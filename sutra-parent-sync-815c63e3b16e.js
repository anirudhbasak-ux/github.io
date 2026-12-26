import { subjects, linked, person, compare, project, preserveObservations, fresh, restore } from './sutra-parent-progress-0f10a9483978.js';
const path = (learner, id) => '/sync/' + encodeURIComponent(learner.id) + '/' + id;
const require = (value, error) => {
  if (!value) throw Error(error);
};
export async function review(client, store, snapshot, family, learner) {
  await client.check(family);
  const link = linked(snapshot, family.id, learner.id);
  require(link, 'changed');
  fresh(store, snapshot);
  const rows = await Promise.all(
    subjects.map(async (id) => {
      const p = person(snapshot, link, id),
        remote = await client.request(path(learner, id));
      return [id, { ...compare(id, p, remote), nickname: p.name }];
    }),
  );
  fresh(store, snapshot);
  return { snapshot, family, learner, link, rows: Object.fromEntries(rows) };
}
export function choicesFor(state) {
  return { browser: ['push'], account: ['pull'], different: ['pull', 'push'], notes: ['push'] }[state] || [];
}
// Build the exact payload before asking the parent to approve it.
// Each write carries the reviewed server revision, including the first upload.
export function plan(view, selected, notes = false) {
  const pushes = [],
    pulls = [],
    replace = [];
  for (const id of subjects) {
    const row = view.rows[id],
      choice = selected[id];
    if (!choice || choice === 'hold') continue;
    require(choicesFor(row.state).includes(choice), 'invalid_request');
    if (choice === 'push') {
      require(row.state !== 'notes' || notes, 'notes_consent');
      const data = project(id, row.own, notes);
      if(!notes) preserveObservations(id,data,row.data);
      require(new TextEncoder().encode(JSON.stringify(data)).length <= 1048576, 'too_large');
      pushes.push({ id, data, revision: row.revision });
      if (row.state === 'different') replace.push(id);
    } else pulls.push({ id, data: row.data, revision: row.revision });
  }
  require(pushes.length + pulls.length > 0, 'nothing_selected');
  return { view, pushes, pulls, replace, notes };
}
export async function applyPlan(client, store, action, consent) {
  const { view, pushes, pulls, replace, notes } = action;
  const { family, learner, snapshot, link } = view;
  require(!pulls.length || consent.download === true, 'consent_required');
  require(!pushes.length || consent.progress === true, 'consent_required');
  require(!replace.length || consent.replace === true, 'consent_required');
  require(!notes || consent.notes === true, 'notes_consent');
  fresh(store, snapshot);
  await client.check(family);
  // Recheck every selected copy before making any change. PUT also enforces
  // compare-and-swap on the server in case another device raced this check.
  await Promise.all(
    [...pushes, ...pulls].map(async (item) => {
      const current = await client.request(path(learner, item.id));
      require(current.revision === item.revision, 'conflict');
    }),
  );
  let sent = 0;
  try {
    for (const { id, revision, data } of pushes) {
      fresh(store, snapshot);
      const result = await client.request(path(learner, id), { revision, data, consent: true }, 'PUT');
      require(result.revision === revision + 1, 'conflict');
      sent++;
    }
    fresh(store, snapshot);
    const imports = Object.fromEntries(pulls.map(({ id, data }) => [id, data]));
    const backups = pulls.length ? restore(store, snapshot, link, imports).previous : [];
    return { sent, received: pulls.length, backups };
  } catch (error) {
    if (sent) error.sent = sent;
    throw error;
  }
}
