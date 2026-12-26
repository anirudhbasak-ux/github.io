// Automatic transfers belong to one account, one learner and the exact approved
// local identifiers. A profile name, slot name or device selection never grants access.
import { subjects, readLocal, linked, person, project, hasWork, fresh, isSharedProgress, preserveObservations, importProgress, recoverSeparate, summary } from './sutra-parent-progress-0f10a9483978.js';
import { reviewAdventure, applyAdventure, preserveAdventureMerge } from './sutra-parent-adventure-b55ce6f7786e.js';

export const prefix = 'sutra.autosync.v1.';
const key = (family, learner, kind) => prefix + family.id + '.' + learner.id + '.' + kind;
const marker = (id, subject) => prefix + 'base.' + id + '.' + subject;
const member = (family, learner) => !!family?.id && !!learner?.id && family?.learners?.filter(p => p.id === learner.id).length===1;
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
  const k=key(family,learner,kind);
  const raw=store?.getItem(k);
  if(raw===null || raw===undefined)return;
  let selected;
  try { selected=JSON.parse(raw); } catch { /* Clear an unreadable approval too. */ }
  store.removeItem(k);
  expect(!store.getItem(k),'storage');
  if (/^[a-f0-9-]{36}$/.test(selected?.id)) for (const id of subjects) store.removeItem(marker(selected.id,id));
}
function authorise(store,family,learner,kind,info) {
  expect(member(family,learner),'learners_changed');
  const previous=grant(store,family,learner,kind);
  const value=JSON.stringify({v:1,id:crypto.randomUUID(),...info});
  const k=key(family,learner,kind);
  store.setItem(k,value);
  expect(store.getItem(k)===value,'storage');
  if (previous) for (const id of subjects) store.removeItem(marker(previous.id,id));
}
export function enableLessons(store,family,learner,snapshot,{observations=false}={}) {
  const link=linked(snapshot,family.id,learner.id);
  expect(link);
  fresh(store,snapshot);
  authorise(store,family,learner,'lessons',{observations:observations===true,link:Object.fromEntries(subjects.map(id=>[id,link[id]]))});
}
export function enableAdventure(store,family,learner,selection,slot) {
  expect(selection.family===family && selection.learner===learner && [0,1].includes(slot),'changed_adventure');
  const raw=store.getItem('sutra.chime.v1.'+(slot?'moon':'sun'));
  expect(raw && JSON.parse(raw)._chime?.owner===selection.owner,'changed_adventure');
  authorise(store,family,learner,'adventure',{slot});
}
function notes(id,data) {
  return id!=='ganita' && Object.values(data.journal).some(e => e.note && !isSharedProgress(id,e.note));
}
// Mirror the phone's recorded-session replay. A sliding window can retire
// only an acknowledged prefix, never unseen work from the other device.
function appendSessions(base,additions) {
  expect(base.lab && additions.length<=400,'conflict');
  const completed=new Set(base.completed),days=new Set(base.days);
  let earned=base.lab.earned;
  for(const item of additions){
    if(item.mode==='lesson') completed.add(item.skill);
    days.add(item.day);
    earned+=Math.min(120,item.correct);
    expect(Number.isSafeInteger(earned),'conflict');
  }
  expect(days.size<=1500,'conflict');
  return {...base,lab:{...base.lab,earned},completed:[...completed],days:[...days].sort(),
          sessions:[...base.sessions,...additions].slice(-400)};
}
function sessionDelta(base,branch){
  const old=base.sessions.map(stable),next=branch.sessions.map(stable);
  expect(base.lab && branch.lab && next.length<=400 && next.length>=old.length,'conflict');
  const credits=branch.lab.earned-base.lab.earned, suffixCredits=[0];
  for(let k=next.length-1;k>=0;k--)
    suffixCredits.unshift(suffixCredits[0]+Math.min(branch.sessions[k].correct,120));
  let match;
  const expected=stable(branch);
  for(let n=old.length;n>=(next.length===400?1:old.length);n--){
    if(next.length===n || suffixCredits[n]!==credits)continue;
    if(!old.slice(old.length-n).every((entry,i)=>entry===next[i]))continue;
    const added=branch.sessions.slice(n);
    if(stable(appendSessions(base,added))!==expected)continue;
    expect(!match,'conflict');
    match=added;
  }
  expect(match?.length,'conflict');
  return match;
}
// Only disjoint additions proved against the exact acknowledged snapshot may
// combine. A reply can be lost after the server commits a merge. Recognise
// that exact tail so automatic retries cannot give the same credit twice.
function combineAdditions(id,base,mine,remote) {
  const days=[...new Set([...remote.days,...mine.days])].sort();
  if(id==='ganita'){
    const a=sessionDelta(base,mine),b=sessionDelta(base,remote);
    expect(a.every(r=>r.mode==='lesson') && b.every(r=>r.mode==='lesson'),'conflict');
    if(b.length>a.length && stable(b.slice(-a.length))===stable(a) &&
       b.slice(0,-a.length).every(r=>!a.some(l=>l.skill===r.skill))) return remote;
    // New lesson attempts have a stable per-attempt key. Match only that
    // exact identifier on a retry. Never guess about overlapping older saves.
    const attempt=row=>{
      const found=row.keys?.filter(value=>/^lesson-attempt:[a-z0-9-]{16,48}$/.test(value));
      return found?.length===1?found[0]:null;
    };
    const remoteIds=new Map(),known=new Set();
    for(const row of remote.sessions){
      const id=attempt(row);
      if(!id)continue;
      expect(!remoteIds.has(id),'conflict');remoteIds.set(id,row);
    }
    const fresh=a.filter(row=>{
      const id=attempt(row);
      if(id){
        expect(!known.has(id),'conflict');known.add(id);
        if(remoteIds.has(id)){
          expect(stable(remoteIds.get(id))===stable(row),'conflict');return false;
        }
      }
      expect(b.every(other=>row.skill!==other.skill || (id&&attempt(other))),'conflict');
      return true;
    });
    expect(fresh.length+b.length<400,'conflict');
    return fresh.length?appendSessions(remote,fresh):remote;
  }
  expect(days.length<=366,'conflict');
  const added=row=>{
    expect(row.band===base.band && Object.keys(base.journal).every(k=>
      Object.hasOwn(row.journal,k) && stable(row.journal[k])===stable(base.journal[k])),'conflict');
    const keys=Object.keys(row.journal).filter(k=>!Object.hasOwn(base.journal,k));
    expect(keys.length && row.visits===base.visits+keys.length,'conflict');
    const written=[...new Set([...base.days,...keys.map(k=>row.journal[k].day)])].sort();
    expect(stable(written)===stable([...row.days].sort()),'conflict');
    return keys;
  };
  const a=added(mine),b=added(remote);
  if(a.every(k=>b.includes(k) && stable(mine.journal[k])===stable(remote.journal[k])))return remote;
  expect(a.every(k=>!b.includes(k)),'conflict');
  const visits=remote.visits+a.length;
  expect(Number.isSafeInteger(visits),'conflict');
  return {...remote,days,visits,journal:{...remote.journal,...mine.journal}};
}
function rolled(id,before,after) {
  return id==='ganita' && before?.sessions.length && after.sessions.length===400 &&
    before.sessions.some((item,i)=>stable(item)!==stable(after.sessions[i]));
}
function covers(id,before,after) {
  if (!before || !hasWork(id,before)) return true;
  if (!after || !hasWork(id,after)) return false;
  if (!before.days.every(day=>after.days.includes(day)))return false;
  if (rolled(id,before,after))return sessionDelta(before,after).length>0;
  if (id==='ganita') return before.track===after.track &&
    before.completed.every(level=>after.completed.includes(level)) &&
    before.sessions.length<=after.sessions.length &&
    before.sessions.every((s,i)=>stable(s)===stable(after.sessions[i])) &&
    (!before.lab || (after.lab && before.lab.earned<=after.lab.earned && before.lab.total<=after.lab.total));
  return before.band===after.band && before.visits<=after.visits &&
    Object.keys(before.journal).every(chapter=>Object.hasOwn(after.journal,chapter) &&
      after.journal[chapter].day>=before.journal[chapter].day);
}

// Four projected records per learner/subject. Neither journal words nor
// profile names, sibling data, local quests or credentials enter this store.
const recoveryKey=(family,learner,id)=>'sutra.recovery.lessons.v1.'+family.id+'.'+learner.id+'.'+id;
function readRecoveries(store,family,learner,id) {
  const raw=store.getItem(recoveryKey(family,learner,id));
  if(raw===null)return [];
  let rows;
  try { rows=JSON.parse(raw); } catch { throw Error('storage'); }
  expect(Array.isArray(rows) && rows.length<=4,'storage');
  for(const r of rows)expect(r?.family===family.id && r.learner===learner.id &&
    r.subject===id && /^[a-f0-9-]{36}$/.test(r.id) && Number.isSafeInteger(r.savedAt) &&
    ['Browser','Account'].includes(r.source) && stable(r.data)===stable(project(id,r.data,false,'remote')),'storage');
  return rows;
}
function stash(store,family,learner,local,id,mine,online){
  const rows=readRecoveries(store,family,learner,id);
  const copies=[['Browser',mine],['Account',online]]
    .filter(([source,data])=>hasWork(id,data) && !rows.slice(0,2).some(r=>
       r.source===source && r.local===local.id && stable(data)===stable(r.data)))
    .map(([source,data])=>({id:crypto.randomUUID(),local:local.id,family:family.id,
        learner:learner.id,subject:id,savedAt:Date.now(),source,data:project(id,data,false,'remote')}));
  if(!copies.length)return;
  const name=recoveryKey(family,learner,id),text=JSON.stringify([...copies,...rows].slice(0,4));
  try {store.setItem(name,text);expect(store.getItem(name)===text,'storage');}
  catch {throw Error('storage')}
}
export function preserveDisagreement(store,view,ids){
  fresh(store,view.snapshot);
  for(const id of ids){
    const row=view.rows[id];
    expect(row?.state==='different','conflict');
    if(notes(id,row.data))throw Error('save_private_copy');
    stash(store,view.family,view.learner,person(view.snapshot,view.link,id),id,
      project(id,row.own),project(id,row.data,false,'remote'));
  }
}
function availableRecoveries(store,s,family,learner){
  expect(member(family,learner),'learners_changed');
  const link=linked(s,family.id,learner.id);
  if(!link)return [];
  return subjects.flatMap(id=>readRecoveries(store,family,learner,id).filter(row=>
    row.local===link[id] && !(s.books[id].profiles||s.books[id].people).some(p=>p.id===row.id)));
}
export function lessonRecoveries(store,family,learner){
  return availableRecoveries(store,readLocal(store),family,learner)
    .map(({id,subject,source,data,savedAt})=>({id,subject,savedAt,summary:source+' · '+summary(subject,data)}))
    .sort((a,b)=>b.savedAt-a.savedAt);
}
export function recoverLesson(store,family,learner,id){
  const s=readLocal(store), item=availableRecoveries(store,s,family,learner).find(row=>row.id===id);
  expect(item,'changed');
  return recoverSeparate(store,s,linked(s,family.id,learner.id),item.subject,item.id,item.data);
}
export function removeLessonRecoveries(store,family,learner){
  expect(family?.id && learner?.id,'learners_changed');
  for(const id of subjects) {
    const name=recoveryKey(family,learner,id);
    store.removeItem(name);
    expect(store.getItem(name)===null,'storage');
  }
}
// Do not import while any updated game tab holds live records in memory.
function pullWhenIdle(kind,fn){
  const locks=globalThis.navigator?.locks;
  return locks?.request ? locks.request('sutra.play.'+kind,{ifAvailable:true},async lock=>lock?fn():'waiting') : fn();
}
async function lesson(client,store,family,learner,approved,id,guard,allowPull,remote) {
  const ref=marker(approved.id,id),saved=store.getItem(ref);
  let base;
  try {base=JSON.parse(saved);} catch {throw Error('conflict')}
  if(saved!==null) expect(base && /^[a-f0-9]{64}$/.test(base.hash) &&
    Number.isSafeInteger(base.revision)&&base.revision>=0,'conflict');
  const route='/sync/'+encodeURIComponent(learner.id)+'/'+id;
  guard();
  const s=readLocal(store),link=linked(s,family.id,learner.id);
  expect(same(approved.link,link));
  const local=person(s,link,id);
  const {data,revision}=remote;
  expect(Number.isSafeInteger(revision) && revision>=0 && (revision?!!data:data===null),'bad_progress');
  const online=data && project(id,data,false,'remote');
  const mine=project(id,local,false,approved.observations===true);
  preserveObservations(id,mine,base?.data);
  // Avoid treating markers received out of band as newly authored consent.
  if (!base && online) preserveObservations(id,mine,online);
  const hash=await digest(mine);
  const binding=()=>{guard();expect(store.getItem(ref)===saved);};
  const check=()=>{binding();fresh(store,s);};
  check();
  // Legacy hash-only baselines can prove that a side was unchanged, but never
  // justify a three-way merge. Upgrade on the next acknowledged transfer.
  if(base?.data){
    expect(base.local===local.id && base.subject===id &&
      stable(base.data)===stable(project(id,base.data,false,'remote')) && await digest(base.data)===base.hash,'conflict');
    check();
  }
  const remember=(data,hash,revision)=>{
    binding();
    expect(same(approved.link,linked(readLocal(store),family.id,learner.id)));
    const stamp=JSON.stringify({hash,revision,local:local.id,subject:id,data});
    if(saved!==stamp) {
      store.setItem(ref,stamp);
      expect(store.getItem(ref)===stamp,'storage');
    }
  };
  expect(!base || revision>=base.revision,'conflict');
  if(online && stable(mine)===stable(online) || !online && !hasWork(id,mine)){
    remember(mine,hash,revision);
    return 'same';
  }
  // A manual transfer may have included private writing. Never re-send,
  // download or replace it during a background transfer.
  if(data && (notes(id,data) || stable(data)!==stable(project(id,data,true))))return 'review';
  // A parent can add consent to a previously synced copy later. On that
  // first check only add markers to matching records. Never replace a
  // different result, another device's markers or manually shared notes.
  const backfill=!base && approved.observations===true && online &&
    ['vigyan','prakriti'].includes(id) &&
    stable(preserveObservations(id,project(id,local),online))===stable(online) &&
    Object.entries(online.journal).every(([k,e])=>
      e.note===mine.journal[k]?.note || e.note==='Activity completed on another device.');
  const push=backfill || (!online && !base?.revision) || (base?.revision===revision && base.hash!==hash);
  const pull=online && (!hasWork(id,mine) && !base || base?.hash===hash && revision>base.revision);
  if(push && covers(id,online,mine) && hasWork(id,mine)) {
    if(online && !backfill) {
      expect(await digest(online)===base.hash,'conflict');
      check();
      if(rolled(id,online,mine))stash(store,family,learner,local,id,null,online);
    }
    check();
    const result=await client.request(route,{revision,data:mine,consent:true},'PUT');
    expect(result.revision===revision+1 && stable(result.data)===stable(mine),'conflict');
    // An edit made while the upload was in flight remains newer than the
    // acknowledged baseline. Never replace the local record in this branch.
    remember(mine,hash,result.revision);
    return 'sent';
  }
  const combine=online && base?.revision>0 && revision>base.revision && hash!==base.hash && base.data;
  if(!(combine || (pull && covers(id,mine,online))))return 'review';
  if(!allowPull())return 'waiting';
  const next=combine ? combineAdditions(id,base.data,mine,online) : online;
  expect(stable(project(id,next,false,'remote'))===stable(next),'conflict');
  const send=stable(next)!==stable(online);
  const nextHash=await digest(next);
  check();
  if(!allowPull())return 'waiting';
  return pullWhenIdle('lessons',async()=>{
    check();
    if(!allowPull())return 'waiting';
    // The browser and online copies are recoverable before any operation
    // that could replace either. Exhausted storage must block the transfer.
    stash(store,family,learner,local,id,mine,send?online:null);
    check();
    let version=revision;
    if(send) {
      const result=await client.request(route,{revision,data:next,consent:true},'PUT');
      expect(result.revision===revision+1 && stable(result.data)===stable(next),'conflict');
      version=result.revision;
      check();
    }
    if(!allowPull())return 'waiting';
    importProgress(store,s,link,id,next,base?.data);
    remember(next,nextHash,version);
    return send?'sent':'received';
  });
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
    preserveAdventureMerge(store,selection,slot);
    guard();
    const result=await client.request('/sync/'+encodeURIComponent(learner.id)+'/adventure',
      {revision:selection.revision,consent:true,data:option.next},'PUT');
    expect(result.revision===selection.revision+1,'conflict');
    guard();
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
    const hold=new Set();
    for(const {learner,scope,approved} of first) {
      if(hold.has(learner.id)) continue;
      const current=()=>alive() && stable(grant(store,family,learner,scope))===stable(approved);
      const guard=()=>expect(current());
      if(!current()){results.review++;continue;}
      if(scope==='lessons' && !same(approved.link,linked(readLocal(store),family.id,learner.id))) {
        results.review++;
        continue;
      }
      const ids=scope==='lessons'?subjects.filter(id=>filter.includes(id)):['adventure'];
      // A later edit in an open lesson can request only one subject. Until
      // all six have a baseline, inspect the whole link before uploading it.
      const preflight=scope==='lessons' && subjects.some(id=>store.getItem(marker(approved.id,id))===null);
      const requested=preflight?subjects:ids;
      const copies=scope==='lessons'?await Promise.all(requested.map(id=>{
        guard();
        return client.request('/sync/'+encodeURIComponent(learner.id)+'/'+id);
      })):[];
      if(preflight){
        // A newly paired browser must never send the rest of this child's
        // work before the parent sees an ambiguous pre-existing history.
        if(!alive())return results;
        if(!current()){results.review++;continue}
        const view=readLocal(store);
        if(!same(approved.link,linked(view,family.id,learner.id))){results.review++;continue}
        const conflicts=requested.filter((id,i)=>{
          if(store.getItem(marker(approved.id,id))!==null)return false;
          const data=copies[i].data;
          if(!data)return false;
          const mine=project(id,person(view,approved.link,id));
          if(!hasWork(id,mine))return false;
          return stable(preserveObservations(id,mine,data))!==stable(project(id,data,false,'remote'));
        });
        if(conflicts.length){hold.add(learner.id);results.review+=conflicts.length;continue}
      }
      for(const id of ids){
        if(!alive())return results;
        try {
          guard();
          const result=scope==='lessons'
            ? await lesson(client,store,family,learner,approved,id,guard,allowPull,copies[requested.indexOf(id)])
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
