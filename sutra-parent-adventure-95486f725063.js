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
async function identity(family, learner) {
  expect(family?.learners?.some((l) => l.id === learner?.id), 'learners_changed');
  const bytes = new TextEncoder().encode('sutra.chime.v1/' + family.id + '/' + learner.id);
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
  const owner = await identity(family, learner);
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
    expect(owner === await identity(family, learner), 'learners_changed');
    await client.check(family);
    const current = await client.request(path(learner.id));
    expect(current.revision === revision && same(current.data, review.remote), 'conflict');
    fresh(store, original);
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
