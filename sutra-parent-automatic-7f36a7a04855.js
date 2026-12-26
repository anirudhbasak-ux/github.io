// Automatic transfers belong to one account, one learner and the exact approved
// local identifiers. A profile name, slot name or device selection never grants access.
import { subjects, readLocal, linked, person, project, hasWork, fresh, omitted, importProgress } from './sutra-parent-progress-5a709c4d37e1.js';
import { reviewAdventure, applyAdventure } from './sutra-parent-adventure-95486f725063.js';

export const prefix = 'sutra.autosync.v1.';
const key = (family, learner, kind) => prefix + family.id + '.' + learner.id + '.' + kind;
const marker = (id, subject) => prefix + 'base.' + id + '.' + subject;
const member = (family, learner) => family?.learners?.some(p => p.id === learner?.id);
const expect = (ok, code='changed') => { if (!ok) throw Error(code); };
const same = (a,b) => subjects.every(id => typeof a?.[id]==='string' && a[id]===b?.[id]);
const stable = v => JSON.stringify(v,(_,o) => o && typeof o==='object' && !Array.isArray(o)
  ? Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]])) : o);
async function digest(v) {
  const bytes = new TextEncoder().encode(stable(v));
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),n=>n.toString(16).padStart(2,'0')).join('');
}
function grant(store,family,learner,kind) {
  if (!member(family,learner)) return null;
  try {
    const v=JSON.parse(store.getItem(key(family,learner,kind)));
    if (!v || v.v!==1 || typeof v.id!=='string' || !/^[a-f0-9-]{36}$/.test(v.id)) return null;
    if(kind==='lessons' ? !same(v.link,v.link) : ![0,1].includes(v.slot)) return null;
    return v;
  } catch {return null}
}
export function settings(store,family,learner) {
  return {lessons:!!grant(store,family,learner,'lessons'), adventure:!!grant(store,family,learner,'adventure')};
}
export function stopAuto(store,family,learner,kind) {
  const selected=grant(store,family,learner,kind);
  const k=key(family,learner,kind);
  if(!store?.getItem(k))return;
  store.removeItem(k);
  expect(!store.getItem(k),'storage');
  if (selected) for (const id of subjects) store.removeItem(marker(selected.id,id));
}
function authorise(store,family,learner,kind,info) {
  expect(member(family,learner),'learners_changed');
  const value=JSON.stringify({v:1,id:crypto.randomUUID(),...info});
  const k=key(family,learner,kind);
  store.setItem(k,value);
  expect(store.getItem(k)===value,'storage');
}
export function enableLessons(store,family,learner,snapshot) {
  const link=linked(snapshot,family.id,learner.id);
  expect(link);
  fresh(store,snapshot);
  authorise(store,family,learner,'lessons',{link:Object.fromEntries(subjects.map(id=>[id,link[id]]))});
}
export function enableAdventure(store,family,learner,selection,slot) {
  expect(selection.family===family && selection.learner===learner && [0,1].includes(slot),'changed_adventure');
  const raw=store.getItem('sutra.chime.v1.'+(slot?'moon':'sun'));
  expect(raw && JSON.parse(raw)._chime?.owner===selection.owner,'changed_adventure');
  authorise(store,family,learner,'adventure',{slot});
}
function notes(id,data) {
  return id!=='ganita' && Object.values(data.journal).some(e => e.note && e.note!==omitted);
}
// Refuse empty resets, lost history or collateral changes to existing work.
// Concurrent edits are resolved through the manual comparison screen only.
function covers(id,before,after) {
  if (!before || !hasWork(id,before)) return true;
  if (!after || !hasWork(id,after)) return false;
  if (!before.days.every(day=>after.days.includes(day)))return false;
  if (id==='ganita') return before.track===after.track &&
    before.completed.every(level=>after.completed.includes(level)) &&
    before.sessions.length<=after.sessions.length &&
    before.sessions.every((s,i)=>stable(s)===stable(after.sessions[i])) &&
    (!before.lab || (after.lab && before.lab.earned<=after.lab.earned && before.lab.total<=after.lab.total));
  return before.band===after.band && before.visits<=after.visits &&
    Object.keys(before.journal).every(chapter=>Object.hasOwn(after.journal,chapter));
}
// Do not import while any updated game tab holds live records in memory.
function pullWhenIdle(kind,fn){
  const locks=globalThis.navigator?.locks;
  return locks?.request ? locks.request('sutra.play.'+kind,{ifAvailable:true},async lock=>lock?fn():'waiting') : fn();
}
async function lesson(client,store,family,learner,approved,id,guard,allowPull,remote) {
  const ref=marker(approved.id,id), saved=store.getItem(ref), base=JSON.parse(saved);
  if(saved!==null) expect(base && /^[a-f0-9]{64}$/.test(base.hash) &&
    Number.isSafeInteger(base.revision)&&base.revision>=0,'conflict');
  const route='/sync/'+encodeURIComponent(learner.id)+'/'+id;
  guard();
  const s=readLocal(store);
  const link=linked(s,family.id,learner.id);
  expect(same(approved.link,link));
  const local=person(s,link,id), mine=project(id,local);
  const {data,revision}=remote;
  expect(Number.isSafeInteger(revision) && revision>=0 && (revision?!!data:data===null),'bad_progress');
  const online=data && project(id,data);
  const hash=await digest(mine);
  const check=()=>{guard(); fresh(store,s); expect(store.getItem(ref)===saved);};
  check();
  const remember=(hash,revision)=>{
    guard();
    expect(store.getItem(ref)===saved);
    const stamp=JSON.stringify({hash,revision});
    if(saved!==stamp)store.setItem(ref,stamp);
  };
  expect(!base || revision>=base.revision,'conflict');
  if(online && stable(mine)===stable(online) || !online && !hasWork(id,mine)){
    remember(hash,revision);
    return 'same';
  }
  // A manual transfer may have included private writing. Never re-send,
  // download or replace it during a background transfer.
  if(data && notes(id,data))return 'review';
  const push=!online && !base?.revision || base?.revision===revision && base.hash!==hash;
  const pull=online && (!hasWork(id,mine) && !base || base?.hash===hash && revision>base.revision);
  if(push && covers(id,online,mine) && hasWork(id,mine)) {
    const result=await client.request(route,{revision,data:mine,consent:true},'PUT');
    expect(result.revision===revision+1 && stable(result.data)===stable(mine),'conflict');
    guard();
    // If play continued during upload, the uploaded snapshot still represents
    // the exact online revision. The newer local copy is picked up next time.
    remember(hash,result.revision);
    return 'sent';
  }
  if(pull && covers(id,mine,online)) {
    if(!allowPull())return 'waiting';
    const next=await digest(online);
    check();
    if(!allowPull())return 'waiting';
    return pullWhenIdle('lessons',()=>{
      check();
      if(!allowPull())return 'waiting';
      importProgress(store,s,link,id,online);
      remember(next,revision);
      return 'received';
    });
  }
  return 'review';
}
async function story(client,store,family,learner,approved,guard,allowPull) {
  guard();
  const selection=await reviewAdventure(client,store,family,learner);
  guard();
  const slot=approved.slot, option=selection.options[slot];
  if(!option?.linked || option.disabled || !option.next) return 'review';
  const unchanged=stable(option.river)===stable(option.next.river);
  const link=JSON.parse(selection.original[slot])._chime;
  const metadataCurrent=link.revision===selection.revision && stable(link.base)===stable(option.next.river);
  if(!option.upload && unchanged && (metadataCurrent || !allowPull()))return 'same';
  if(!allowPull()) {
    // During a live puzzle we may publish a solved clue, but must not
    // replace the current screen or invalidate the active game's save.
    if(!option.upload) return 'waiting';
    const key='sutra.chime.v1.'+(slot?'moon':'sun');
    expect(store.getItem(key)===selection.original[slot],'changed_adventure');
    const result=await client.request('/sync/'+encodeURIComponent(learner.id)+'/adventure',
      {revision:selection.revision,consent:true,data:option.next},'PUT');
    expect(result.revision===selection.revision+1,'conflict');
    return 'sent';
  }
  return pullWhenIdle('adventure',async()=>{
    await applyAdventure(client,store,selection,slot,true,()=>{guard();expect(allowPull())});
    return option.upload?'sent':unchanged?'same':'received';
  });
}
export async function runAutomatic(client,store,family,{alive=()=>true,allowPull=()=>true,only=null,
    kind=null,filter=subjects}={}) {
  const results={sent:0,received:0,same:0,review:0,waiting:0};
  if(!family || !store)return results;
  const first=[];
  for(const learner of family.learners) for(const scope of ['lessons','adventure']) {
    if(only && learner.id!==only || kind && kind!==scope)continue;
    const approved=grant(store,family,learner,scope);
    if(approved)first.push({learner,scope,approved});
  }
  if(!first.length || !alive())return results;
  const execute=async()=>{
    if(!alive())return results;
    await client.check(family);
    for(const {learner,scope,approved} of first) {
      const guard=()=>expect(alive() && stable(grant(store,family,learner,scope))===stable(approved));
      if(scope==='lessons' && !same(approved.link,linked(readLocal(store),family.id,learner.id))) {
        results.review++;
        continue;
      }
      const ids=scope==='lessons'?subjects.filter(id=>filter.includes(id)):['adventure'];
      const copies=scope==='lessons'?await Promise.all(ids.map(id=>{
        guard();
        return client.request('/sync/'+encodeURIComponent(learner.id)+'/'+id);
      })):[];
      for(const [index,id] of ids.entries()){
        if(!alive())return results;
        try {
          guard();
          const result=scope==='lessons'
            ? await lesson(client,store,family,learner,approved,id,guard,allowPull,copies[index])
            : await story(client,store,family,learner,approved,guard,allowPull);
          results[result]++;
        }catch(err){
          if(['conflict','changed','changed_adventure','bad_adventure','bad_progress','adventure_cloud_saved'].includes(err.message)) {
            results.review++;
            continue;
          }
          throw err;
        }
      }
    }
    return results;
  };
  const locks=globalThis.navigator?.locks;
  return locks?.request?locks.request('sutra.parent.auto',execute):execute();
}
