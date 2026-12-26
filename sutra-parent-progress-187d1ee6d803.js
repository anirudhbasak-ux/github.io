import { chapters } from './sutra-parent-catalog-1020a8e8fe8e.js';
// Web AsyncStorage and the six-subject FamilySelection link format.
export const subjects = ['ganita', 'vigyan', 'prakriti', 'ghar', 'parampara', 'itihas'];
export const tracks = { ankur: 'start', jigyasu: 'core', khojkar: 'advanced' };
export const omitted = 'Activity completed on another device.';
const key = (id) => (id === 'ganita' ? 'sutra.family.v2' : 'sutra.' + id + '.v1');
const list = (id) => (id === 'ganita' ? 'profiles' : 'people');
const familyKey = 'sutra.library.learners.v1',
  bindingsKey = 'sutra.account.links.v1';
const keys = [familyKey, bindingsKey, ...subjects.map(key), 'childName', 'masteredIds'];
export const belongsToLibrary = (name) => name === null || keys.includes(name);
const bySubject = (fn) => Object.fromEntries(subjects.map((id) => [id, fn(id)]));
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const str = (v) => typeof v === 'string';
const n = (v, min = 0, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= min && v <= max;
const date = (v) =>
  str(v) &&
  /^\d{4}-\d\d-\d\d$/.test(v) &&
  Number.isFinite(Date.parse(v)) &&
  new Date(v).toISOString().slice(0, 10) === v;
const require = (ok, code = 'bad_progress') => {
  if (!ok) throw Error(code);
};
const makeId = () => crypto.randomUUID();
const textKeys = ['keys', 'missed'];
function validateLab(l) {
  require(
    object(l) &&
      n(l.earned) &&
      n(l.level, 1, 5) &&
      n(l.high, 0, 120) &&
      (l.week === undefined || n(l.week, -200000, 500000)) &&
      Array.isArray(l.palette) &&
      new Set(l.palette).size === l.palette.length &&
      l.palette.every((p) => n(p, 4, 7)) &&
      l.palette.length * 5 <= l.earned &&
      ['Mirror', 'Quarter turn', 'Eight ways'].includes(l.symmetry) &&
      Array.isArray(l.art) &&
      l.art.length === 49 &&
      Array.isArray(l.sets) &&
      l.sets.length === 7 &&
      l.sets.every((x) => n(x)) &&
      n(l.total) &&
      n(l.correct, 0, l.total),
  );
  for (let i = 0; i < 49; i++) {
    const x = i % 7,
      y = Math.floor(i / 7),
      p = l.art[i];
    require(n(p, 0, 3) || l.palette.includes(p));
    if (l.symmetry !== 'Quarter turn') require(l.art[y * 7 + 6 - x] === p);
    if (l.symmetry !== 'Mirror') require(l.art[x * 7 + 6 - y] === p);
  }
  return pick(l, ['earned', 'level', 'high', 'week', 'palette', 'art', 'sets', 'symmetry', 'correct', 'total']);
}
function pick(item, fields) {
  return Object.fromEntries(fields.filter((k) => item[k] !== undefined).map((k) => [k, item[k]]));
}
// Only synchronise the subject state, never local identifiers, nicknames or other profiles.
export function project(id, p, includeNotes = false) {
  require(subjects.includes(id) && object(p) && Array.isArray(p.days) && p.days.every(date));
  const days = p.days.slice();
  if (id === 'ganita') {
    require(
      Object.values(tracks).includes(p.track) &&
        Array.isArray(p.completed) &&
        p.completed.every((x) => n(x, 1, 16)) &&
        Array.isArray(p.sessions),
    );
    const sessions = p.sessions.map((s) => {
      require(
        object(s) &&
          date(s.day) &&
          ['lesson', 'daily', 'focus', 'sprint'].includes(s.mode) &&
          n(s.skill, s.mode === 'lesson' ? 1 : 0, 16) &&
          n(s.level, 1, 3) &&
          n(s.total, 1) &&
          n(s.correct, 0, s.total) &&
          Number.isFinite(s.seconds) &&
          s.seconds >= 0 &&
          (s.duration === undefined || n(s.duration)) &&
          (s.helped === undefined || n(s.helped, 0, s.total)) &&
          textKeys.every((k) => s[k] === undefined || (Array.isArray(s[k]) && s[k].every(str))),
      );
      return pick(s, [
        'day',
        'mode',
        'skill',
        'level',
        'total',
        'correct',
        'seconds',
        'duration',
        'helped',
        ...textKeys,
      ]);
    });
    const payload = { track: p.track, completed: p.completed.slice(), sessions, days };
    if (p.lab !== undefined) payload.lab = validateLab(p.lab);
    return payload;
  }
  require(Object.hasOwn(tracks, p.band) && n(p.visits) && object(p.journal));
  const journal = {};
  for (const [chapter, e] of Object.entries(p.journal)) {
    require(
      /^[a-zA-Z0-9_-]{1,100}$/.test(chapter) &&
        !Object.hasOwn(Object.prototype, chapter) &&
        object(e) &&
        date(e.day) &&
        str(e.title) &&
        str(e.prompt) &&
        str(e.note) &&
        (e.correct === undefined || typeof e.correct === 'boolean'),
    );
    require(Object.hasOwn(chapters[id], chapter) && e.note.length <= 1200);
    const [title, prompt] = chapters[id][chapter];
    journal[chapter] = { ...pick(e, ['day', 'correct']), title, prompt, note: includeNotes ? e.note : omitted };
  }
  return { band: p.band, days, journal, visits: p.visits };
}
export function hasWork(id, p) {
  return (
    !!p &&
    (id === 'ganita'
      ? !!(p.completed.length || p.sessions.length || p.lab || p.days.length)
      : !!(p.visits || Object.keys(p.journal).length || p.days.length))
  );
}
export function summary(id, p) {
  if (!p || !hasWork(id, p)) return 'No activity yet';
  if (id === 'ganita') return p.completed.length + ' lessons · ' + p.sessions.length + ' sessions';
  const count = Object.keys(p.journal).length;
  return (
    count +
    ' ' +
    (count === 1 ? 'activity' : 'activities') +
    ' · ' +
    p.visits +
    ' ' +
    (p.visits === 1 ? 'visit' : 'visits')
  );
}
const sameLink = (a, b) => subjects.every((id) => a?.[id] === b?.[id]);
export function linked(s, family, learner) {
  const binding = s.bindings.find((b) => b.family === family && b.learner === learner);
  return binding && s.links.find((l) => sameLink(l, binding.ids));
}
export function person(s, link, id) {
  return s.books[id][list(id)].find((p) => p.id === link[id]);
}
export const available = (s, id) =>
  s.books[id][list(id)].filter(
    (p) => !s.links.some((l) => l[id] === p.id) && !s.bindings.some((b) => b.ids[id] === p.id),
  );
export const groups = (s) =>
  s.links.filter((l) => !s.bindings.some((b) => subjects.some((id) => b.ids[id] === l[id])));
export function readLocal(store) {
  const raw = new Map(keys.map((k) => [k, store.getItem(k)]));
  require(raw.get(key('ganita')) !== null || !(raw.get('childName') || raw.get('masteredIds')), 'legacy');
  const parse = (k, fallback) => (raw.get(k) === null ? fallback : JSON.parse(raw.get(k)));
  const books = bySubject((id) => {
    const book = parse(key(id), { active: '', [list(id)]: [] });
    const people = book?.[list(id)];
    require(Array.isArray(people) &&
      new Set(people.map((p) => p.id)).size === people.length &&
      (people.length ? people.some((p) => p.id === book.active) : book.active === ''), 'local_data');
    for (const p of people) {
      require(str(p.id) && !!p.id && str(p.name) && p.name.trim(), 'local_data');
      project(id, p);
    }
    return book;
  });
  const valid = (l) => object(l) && subjects.every((id) => str(l[id]) && l[id]);
  const rawLinks = parse(familyKey, []),
    bindings = parse(bindingsKey, []);
  require(Array.isArray(rawLinks) &&
    rawLinks.every(valid) &&
    Array.isArray(bindings) &&
    bindings.every((b) => object(b) && str(b.family) && str(b.learner) && valid(b.ids)), 'local_data');
  const links = rawLinks.filter((l) => subjects.every((id) => books[id][list(id)].some((p) => p.id === l[id])));
  for (const id of subjects) {
    require(new Set(links.map((l) => l[id])).size === links.length &&
      new Set(bindings.map((b) => b.ids[id])).size === bindings.length, 'local_data');
  }
  require(new Set(bindings.map((b) => JSON.stringify([b.family, b.learner]))).size ===
    bindings.length, 'local_data');
  return { raw, books, links, bindings };
}
export function fresh(store, s) {
  for (const [k, v] of s.raw) require(store.getItem(k) === v, 'changed');
}
function commit(store, s, changes) {
  const writes = [...changes].map(([k, v]) => [k, JSON.stringify(v)]).filter(([k, v]) => v !== s.raw.get(k));
  const written = [];
  fresh(store, s);
  try {
    for (const [k, v] of writes) {
      require(store.getItem(k) === s.raw.get(k), 'changed');
      store.setItem(k, v);
      written.push([k, v]);
    }
    const next = readLocal(store);
    for (const [k, v] of s.raw)
      require(next.raw.get(k) === (changes.has(k) ? JSON.stringify(changes.get(k)) : v), 'changed');
    return next;
  } catch (error) {
    for (const [k, v] of written.reverse())
      try {
        if (store.getItem(k) !== v) continue;
        if (s.raw.get(k) === null) store.removeItem(k);
        else store.setItem(k, s.raw.get(k));
      } catch {}
    throw error;
  }
}
function createLocal(id, learner) {
  const base = { id: makeId(), name: learner.nickname.trim().slice(0, 22), days: [] };
  return id === 'ganita'
    ? { ...base, track: tracks[learner.band], completed: [], sessions: [] }
    : { ...base, band: learner.band, visits: 0, journal: {} };
}
export function connect(store, s, family, learner, choices) {
  require(!s.bindings.some((b) => b.family === family && b.learner === learner.id), 'bound');
  const group = groups(s).find((row) => sameLink(row, choices));
  const plan = new Map();
  const ids = bySubject((id) => {
    const b = s.books[id],
      k = list(id);
    const pid = choices[id];
    const created = pid === null ? createLocal(id, learner) : null;
    require(created || group || available(s, id).some((p) => p.id === pid), 'changed');
    const active = created ? created.id : pid;
    plan.set(key(id), { ...b, active, [k]: created ? [...b[k], created] : b[k] });
    return active;
  });
  if (!group) plan.set(familyKey, [...s.links, ids]);
  plan.set(bindingsKey, [...s.bindings, { family, learner: learner.id, ids }]);
  return commit(store, s, plan);
}
export function disconnect(store, s, family, learner) {
  const remaining = s.bindings.filter((b) => b.family !== family || (learner && b.learner !== learner));
  if (remaining.length === s.bindings.length) return s;
  return commit(store, s, new Map([[bindingsKey, remaining]]));
}
export function activate(store, s, link) {
  require(s.links.some((row) => sameLink(row, link)), 'changed');
  return commit(store, s, new Map(subjects.map((id) => [key(id), { ...s.books[id], active: link[id] }])));
}
function protectedNotes(id, local, next) {
  if (id === 'ganita') return;
  for (const [chapter, e] of Object.entries(next.journal)) {
    const original = local.journal[chapter]?.note;
    if (e.note === omitted && original) e.note = original;
  }
}
// Restore into the selected identity only. When the device already has work,
// keep its full previous record as a separate, unlinked local profile.
export function restore(store, s, link, imports) {
  require(s.links.some((row) => sameLink(row, link)), 'changed');
  const plan = new Map();
  const previous = [];
  for (const [id, data] of Object.entries(imports)) {
    require(subjects.includes(id) && data, 'bad_progress');
    const local = person(s, link, id),
      b = s.books[id],
      k = list(id);
    const projected = project(id, data, true);
    protectedNotes(id, local, projected);
    // A remote lesson backup never contains this device's local story.
    // Preserve only the selected learner’s existing quest across a restore.
    const updated = { ...projected, id: local.id, name: local.name,
      ...(local.quest === undefined ? {} : { quest: local.quest }) };
    const people = b[k].map((p) => (p === local ? updated : p));
    if (hasWork(id, local)) {
      people.push({ ...local, id: makeId(), name: local.name.slice(0, 13) + ' · backup' });
      previous.push(id);
    }
    plan.set(key(id), { ...b, [k]: people });
  }
  return { snapshot: commit(store, s, plan), previous };
}
export function compare(id, local, remote) {
  require(
    object(remote) && n(remote.revision) && (remote.revision === 0 ? remote.data === null : object(remote.data)),
  );
  const data = remote.data && project(id, remote.data, true);
  const own = project(id, local, true);
  const stable = (v) =>
    JSON.stringify(v, (_, value) =>
      object(value)
        ? Object.fromEntries(
            Object.keys(value)
              .sort()
              .map((k) => [k, value[k]]),
          )
        : value,
    );
  const matches = data && stable(data) === stable(own);
  const localNotes = data && !matches && stable(data) === stable(project(id, local));
  const state = matches
    ? 'same'
    : localNotes
      ? 'notes'
      : !data
        ? hasWork(id, own)
          ? 'browser'
          : 'empty'
        : !hasWork(id, own)
          ? 'account'
          : 'different';
  return { state, revision: remote.revision, data, own };
}

// Only called after a baseline comparison and a check that the remote copy
// extends the saved history. Preserve the actual profile, notes and local story.
export function importProgress(store,s,link,id,data) {
  require(subjects.includes(id) && s.links.some(row=>sameLink(row,link)),'changed');
  const local=person(s,link,id), b=s.books[id], k=list(id);
  const projected=project(id,data);
  protectedNotes(id,local,projected);
  const updated={...local,...projected};
  commit(store,s,new Map([[key(id),{...b,[k]:b[k].map(p=>p===local?updated:p)}]]));
}

// Recovery is an additive operation. Leave the current learner, every linked
// profile, and the selected subject unchanged, just as for a manual restore.
export function recoverSeparate(store,s,link,id,copyId,payload) {
  require(subjects.includes(id) && s.links.some(row=>sameLink(row,link)),'changed');
  require(str(copyId) && /^[a-f0-9-]{36}$/.test(copyId),'changed');
  const source=person(s,link,id), book=s.books[id], field=list(id);
  require(source && !book[field].some(row=>row.id===copyId),'changed');
  const recovered={...project(id,payload),id:copyId,name:source.name.slice(0,13)+' · backup'};
  return commit(store,s,new Map([[key(id),{...book,[field]:[...book[field],recovered]}]]));
}
