// The first sync is manual. A parent reviews one cloud learner and one local explorer.
// Only the selected RiverState crosses the web boundary. Subject quests are
// validated and carried through in the envelope without being written to disk.
import { validateAdventure, mergeAdventure } from './sutra-parent-merge-6c460d71f87b.js';

export const explorers = ['Sun', 'Moon'];
const stem = 'sutra.chime.v1.';
const keys = explorers.map((name) => stem + name.toLowerCase());
export const explorerKey = (key) => key === null || keys.includes(key);
const path = (id) => '/sync/' + encodeURIComponent(id) + '/adventure';
function expect(ok, error = 'bad_adventure') {
  if (!ok) throw Error(error);
}
function checked(value) {
  try {
    return validateAdventure(value);
  } catch {
    throw Error('bad_adventure');
  }
}
// A nickname can change or be duplicated. Do not put a name, session or raw
// family identifier inside a child's browser save.
export async function explorerOwner(family, learner) {
  expect(family?.learners?.some((l) => l.id === learner?.id), 'learners_changed');
  return ownerHash(family,learner);
}
// Historical owners may have been removed from this family. Only an exact
// household / learner hash can detach an existing explorer.
async function ownerHash(family, learner) {
  expect(family?.id && (learner===null || learner?.id), 'learners_changed');
  const bytes = new TextEncoder().encode('sutra.chime.v1/' + family.id + '/' + (learner===null ? 'guest' : learner.id));
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), (x) => x.toString(16).padStart(2, '0')).join('');
}
function read(raw) {
  if (raw === null) return { river: null, link: null };
  const { _chime: link, ...river } = JSON.parse(raw);
  if (link !== undefined) {
    expect(/^[a-f0-9]{64}$/.test(link.owner) && Number.isSafeInteger(link.revision) && link.revision > 0);
    checked({ v: 1, river: link.base });
  }
  // Legacy web saves stored a total per guide, without per-clue flags. The
  // chronological breakdown cannot be recovered. Keep the exact report total.
  if (river.v === undefined) {
    river.v = 1;
    for (const book of Object.values(river.books)) {
      expect(Number.isInteger(book.paired) && book.paired >= 0 && book.paired <= book.answers.length);
      book.paired = book.answers.map((_, i) => i < book.paired);
    }
    if (river.ending) {
      river.wrong = [];
      river.assist = false;
    }
  }
  return { river: checked({ v: 1, river }).river, link };
}
function snapshot(store) {
  try {
    return keys.map((k) => store.getItem(k));
  } catch {
    throw Error('storage');
  }
}
function fresh(store, original) {
  const current = snapshot(store);
  expect(current.every((raw, index) => original[index] === raw), 'changed_adventure');
}
function same(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b))
    return false;
  return Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((key) => Object.hasOwn(b, key) && same(a[key], b[key]));
}
export async function reviewAdventure(client, store, family, learner) {
  const owner = await explorerOwner(family, learner);
  await client.check(family);
  const { data, revision } = await client.request(path(learner.id));
  expect(Number.isSafeInteger(revision) && revision >= 0 && (revision ? !!data : data === null));
  const remote = revision ? checked(data) : null;
  const original = snapshot(store);
  const slots = original.map((raw) => {
    try {
      return read(raw);
    } catch {
      return { damaged: true };
    }
  });
  const bound = slots.findIndex((item) => item.link?.owner === owner);
  const options = slots.map(({ damaged, river, link }, index) => {
    const belongs = link?.owner === owner;
    if (damaged) return { disabled: 'Unreadable save. Check the parent report.' };
    if (link && !belongs) return { disabled: 'Already linked to a different learner' };
    if (bound >= 0 && index !== bound) return { disabled: 'Use the linked explorer' };
    if (belongs) expect(revision >= link.revision && slots.filter((x) => x.link?.owner === owner).length === 1);
    if (!river && !remote?.river) return { disabled: 'No shared adventure here or online yet' };
    const base = belongs ? { v: 1, river: link.base } : null;
    const next = checked(mergeAdventure(river ? { v: 1, river } : null, remote, base));
    expect(next.river && same(next.quests, remote?.quests));
    return { river, linked: belongs, next, upload: !same(next, remote) };
  });
  return { family, learner, owner, original, remote, revision, options };
}
export async function applyAdventure(client, store, review, index, consent, automaticGuard = null) {
  expect(consent === true, 'consent_required');
  const item = review?.options?.[index];
  expect((index === 0 || index === 1) && item?.next && !item.disabled, 'changed_adventure');
  const { original, family, learner, owner, revision } = review;
  const run = async () => {
    fresh(store, original);
    expect(owner === await explorerOwner(family, learner), 'learners_changed');
    await client.check(family);
    const current = await client.request(path(learner.id));
    expect(current.revision === revision && same(current.data, review.remote), 'conflict');
    fresh(store, original);
    automaticGuard?.();
    // Failure to preserve the old version must stop both writes. Do not
    // archive the quest envelope or data belonging to the other explorer.
    preserveAdventureMerge(store,review,index);
    fresh(store,original);
    automaticGuard?.();
    let version = revision;
    if (item.upload) {
      const response = await client.request(path(learner.id),
        { revision, consent: true, data: item.next }, 'PUT');
      expect(response.revision === revision + 1, 'conflict');
      version++;
    }
    // Compare and write synchronously. The association and the agreed base
    // must survive or fail together. Never overwrite another tab's new work.
    const next = JSON.stringify({
      ...item.next.river,
      _chime: { owner, revision: version, base: item.next.river },
    });
    try {
      fresh(store, original);
      automaticGuard?.();
      store.setItem(keys[index], next);
      expect(store.getItem(keys[index]) === next, 'changed_adventure');
    } catch (err) {
      if (item.upload) throw Error('adventure_cloud_saved');
      if (err.message === 'changed_adventure') throw err;
      throw Error('storage');
    }
    if (automaticGuard) return { version, selected: false };
    // Only select this explorer after sync succeeds. A failure here does not
    // roll back the verified save or silently select another child in play.
    try {
      store.setItem(stem + 'selected', explorers[index].toLowerCase());
    } catch {
      return { version, selected: false };
    }
    return { version, selected: true };
  };
  const locks = globalThis.navigator?.locks;
  return locks?.request ? locks.request('sutra.chime.sync', run) : run();
}

// Archives contain only validated, device-local river progress. Keep a bounded
// history per owner for accidental resets, mistaken joins and delayed replies.
const archiveKey = owner => 'sutra.recovery.adventure.v1.'+owner;
function archiveRows(store,owner) {
  const raw=store.getItem(archiveKey(owner));
  if (raw===null) return [];
  let rows;
  try { rows=JSON.parse(raw); } catch { throw Error('storage'); }
  expect(Array.isArray(rows) && rows.length<=6,'storage');
  for (const row of rows) {
    expect(row?.owner===owner && [0,1].includes(row.slot) && ['Account','Browser'].includes(row.source)
      && /^[a-f0-9-]{36}$/.test(row.id) && Number.isSafeInteger(row.savedAt),'storage');
    checked({v:1,river:row.river});
  }
  return rows;
}
function saveRivers(store,owner,slot,copies) {
  const archive=archiveKey(owner), rows=archiveRows(store,owner);
  const additions=copies.filter(copy=>!rows.slice(0,2).some(r=>
    r.slot===slot && r.source===copy.source && same(r.river,copy.river))).map(copy=>({
      id:crypto.randomUUID(),savedAt:Date.now(),owner,slot,source:copy.source,
      river:checked({v:1,river:copy.river}).river,
    }));
  if (!additions.length) return;
  const text=JSON.stringify([...additions,...rows].slice(0,6));
  try {
    store.setItem(archive,text);
    expect(store.getItem(archive)===text,'storage');
  } catch { throw Error('storage'); }
}
const guardCurrent = guard => expect(!guard || guard()!==false,'changed_adventure');
function stopAdventure(store,family,learner) {
  if (!learner) return;
  const marker='sutra.autosync.v1.'+family.id+'.'+learner.id+'.adventure';
  store.removeItem(marker);
  expect(store.getItem(marker)===null,'storage');
}
export async function archiveAdventure(store,family,learner,slot,guard) {
  expect([0,1].includes(slot));
  const original=snapshot(store);
  const owner=await ownerHash(family,learner);
  guardCurrent(guard);
  fresh(store,original);
  const {river,link}=read(original[slot]);
  expect(river && (learner ? link?.owner===owner : !link),'changed_adventure');
  saveRivers(store,owner,slot,[{source:'Browser',river}]);
  guardCurrent(guard);
  fresh(store,original);
  stopAdventure(store,family,learner);
}
export async function adventureRecoveries(store,family,learner) {
  const owner=await ownerHash(family,learner);
  return archiveRows(store,owner).map(({id,slot,savedAt,river,source})=>{
    const count=Object.values(river.books).reduce((n,b)=>n+b.answers.length,0);
    return {id,slot,savedAt,summary:source+' · '+explorers[slot]+' · '+count+' clues'};
  });
}
export async function removeAdventureRecoveries(store,family,learner) {
  const location=archiveKey(await ownerHash(family,learner));
  store.removeItem(location);
  expect(store.getItem(location)===null,'storage');
}
export async function unlinkAdventure(store,family,learner,guard) {
  expect(learner?.id,'learners_changed');
  const original=snapshot(store);
  const owner=await ownerHash(family,learner);
  guardCurrent(guard);
  fresh(store,original);
  const hit=original.flatMap((raw,index)=>{
    // An unrelated damaged sibling save must not block this operation.
    try {return JSON.parse(raw)?._chime?.owner===owner ? [index] : [];} catch {return []}
  });
  expect(hit.length<2,'changed_adventure');
  const slot=hit[0];
  const old=slot===undefined ? null : read(original[slot]);
  stopAdventure(store,family,learner);
  if (!old) return false;
  guardCurrent(guard);
  fresh(store,original);
  const text=JSON.stringify(old.river);
  store.setItem(keys[slot],text);
  expect(store.getItem(keys[slot])===text,'storage');
  return true;
}
export async function recoverAdventure(store,family,learner,id,guard) {
  const original=snapshot(store);
  const owner=await ownerHash(family,learner);
  guardCurrent(guard);
  fresh(store,original);
  const item=archiveRows(store,owner).find(row=>row.id===id);
  expect(item,'changed_adventure');
  const {slot,river}=item;
  const current=read(original[slot]);
  // An empty slot or one still held by the exact same learner is eligible.
  // Never overwrite a new guest, another household or the other child.
  expect(!current.river || current.link?.owner===owner,'changed_adventure');
  if (current.river) saveRivers(store,owner,slot,[{source:'Browser',river:current.river}]);
  guardCurrent(guard);
  fresh(store,original);
  stopAdventure(store,family,learner);
  const text=JSON.stringify(river);
  store.setItem(keys[slot],text);
  expect(store.getItem(keys[slot])===text,'storage');
  return slot;
}

// Active puzzles may publish without replacing their live screen. Apply
// the same preservation rule there as on the parent comparison screen.
export function preserveAdventureMerge(store,review,index) {
  const item=review.options[index];
  fresh(store,review.original);
  if(item?.river && (!item.linked || !same(item.river,item.next.river))) {
    const copies=[{source:'Browser',river:item.river}];
    if(item.upload && review.remote?.river)copies.push({source:'Account',river:review.remote.river});
    saveRivers(store,review.owner,index,copies);
    fresh(store,review.original);
  }
}
