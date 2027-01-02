import {keepsake} from './places.js?v=3'
import {syncAtlas,legacy,union} from './atlas-store.js?v=atlas17'
import {items as atlasItems} from './atlas-data.js?v=discovery21'
import * as Stars from './star-calendar.js?v=85de247118';
import {
  subjects,
  readLocal,
  available,
  linked,
  groups,
  person,
  connect,
  disconnect,
  activate,
  summary,
  belongsToLibrary,
  hasWork,
  fresh,
} from './sutra-parent-progress-0f10a9483978.js';
import { createClient, codeFor, startLink } from './sutra-parent-client-96650930e03a.js';
import { review, choicesFor, plan, applyPlan } from './sutra-parent-sync-815c63e3b16e.js';
import { preserveDisagreement, lessonRecoveries, recoverLesson, removeLessonRecoveries, enableLessons, enableAdventure, stopAuto, settings as autoSettings, runAutomatic, prefix } from './sutra-parent-automatic-5d1c97abf15e.js';

import { unlinkAdventure, removeAdventureRecoveries, explorers, explorerKey, reviewAdventure, applyAdventure } from './sutra-parent-adventure-b55ce6f7786e.js';

const cleanName = (s) => s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const errors = {
  save_private_copy: 'The online copy includes private writing. Load that copy here first. Your existing work will be kept in a separate browser profile.',
  duplicate: 'Choose a different nickname. Each learner needs a distinct name for the tablet and phone.',
  missing_auto: 'Turn on automatic lesson sync to share observation markers, or leave both options off.',
  close_games:'Close open lessons and adventures, then wait for any sync to finish and try again.',
  bad_adventure: 'This adventure could not be verified. Check the original save before trying again.',
  changed_adventure: 'An explorer changed. Please review the two copies again.',
  adventure_cloud_saved: 'The online copy was saved but this browser could not finish. Check storage, then sync the same explorer again.',
  unavailable: 'Parent accounts are unavailable right now. You can still use the library on this device.',
  insecure: 'Use the secure Kautara website to open a parent account.',
  network:
    'No response from the account service. Check your connection and review the current account before retrying.',
  invalid_email: 'Enter a complete email address.',
  invalid_password: 'Use at least 12 characters and at most 72 UTF-8 bytes.',
  short_password: 'Your password needs at least 12 characters.',
  long_password:
    'Your password exceeds 72 UTF-8 bytes. Shorten it and try again. Some characters take several bytes.',
  same_password: 'Choose a password that differs from your current one.',
  invalid_name: 'Use a parent name of up to 32 characters, without contact details.',
  invalid_nickname: 'Use a short nickname with at least one letter. Leave out phone numbers and personal details.',
  invalid_band: 'Choose a starting level.',
  invalid_request: 'Check the details and try again.',
  invalid_credentials: 'The email or password was not recognised. Check your email confirmation and password.',
  invalid_link:
    'This email link is incomplete, expired or already used. Open the newest email, sign in or request a new recovery link.',
  unauthorized: 'Your session ended. Sign in again to continue.',
  session_changed: 'The signed-in family changed. Reopen the account to continue.',
  learners_changed: 'Someone changed the learner list. Open the account again before making changes.',
  invalid_pair: 'That code is invalid, expired or already used. Request a fresh code in the Sutra app.',
  rate_limited: 'Too many requests. Please wait a few minutes before trying again.',
  learner_limit: 'This account already has six learners.',
  consent_required: 'Confirm each permission before continuing.',
  learner_not_found: 'This learner has changed. Refresh the account before continuing.',
  storage: 'This browser cannot save the change. Make space or allow website storage, then try again.',
  local_data: 'Some local profiles could not be read. Check the library on this device before trying again.',
  bad_progress: 'A learning record could not be verified. Open the original subject and check its progress.',
  conflict: 'Another device updated this progress. Review the latest copies before trying again.',
  changed: 'The browser profiles changed. Review them again before continuing.',
  bound: 'Disconnect this learner’s old link before choosing new profiles.',
  notes_consent:
    'Choose whether to include private writing. A progress-only copy already exists for any subject marked “Notes here”.',
  nothing_selected: 'Choose at least one subject to copy.',
  too_large: 'A subject is too large to sync. Try a progress-only backup without private notes.',
  legacy: 'Open Ganita in the library first to load your earlier records.',
  forbidden: 'This website cannot access the account service. Return to the official Kautara site.',
  mismatch: 'The passwords do not match.',
  choose_profiles: 'Choose an existing profile or a new one for every subject.',
};
const e = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const title = (id) => id[0].toUpperCase() + id.slice(1);
const bandLabel = {
  ankur: 'Ankur · Starting out',
  jigyasu: 'Jigyasu · Exploring',
  khojkar: 'Khojkar · Going deeper',
};
const pictures = {
  ganita: 'sutra-5f56385599-ganita.jpg',
  vigyan: 'sutra-ccef8ee132-vigyan.jpg',
  prakriti: 'sutra-6d0f3dfb3b-prakriti.jpg',
  ghar: 'sutra-f2135f4925-ghar.jpg',
  parampara: 'sutra-e6050d04cb-parampara.jpg',
  itihas: 'sutra-984af7c96a-itihas.jpg',
};
const portrait = (id) => `<img alt="" src="./${pictures[id]}" width="52" height="52">`;
const action = (cmd, label, style = 'link', id = '') =>
  `<button type="button" class="${style}" data-action="${cmd}" data-id="${e(id)}">${e(label)}</button>`;
const submit = (text, cls = 'primary') => `<button class="${cls}" type="submit">${e(text)}</button>`;
const form = (cmd, body) => `<form method="post" data-form="${cmd}" class="form">${body}</form>`;
const check = (name, label, required = true) =>
  `<label class="check"><input type="checkbox" name="${name}" ${required ? 'required' : ''}><span>${e(label)}</span></label>`;
const input = (label, name, type, props = '', value = '') =>
  `<label>${e(label)}<input name="${name}" type="${type}" value="${e(value)}" required ${props}></label>`;
const email = () =>
  input(
    'Parent email',
    'email',
    'email',
    'autocomplete="username" inputmode="email" autocapitalize="none" maxlength="254"',
  );
export function passwordStats(value) {
  const characters = Array.from(value).length;
  const bytes = new TextEncoder().encode(value).length;
  const error =
    bytes > 72
      ? 'long_password'
      : characters < 12
        ? 'short_password'
        : !value.trim() || /[\x00\uD800-\uDFFF]/u.test(value)
          ? 'invalid_password'
          : '';
  return { characters, bytes, error };
}
const password = (name = 'password', label = 'Password', current = true) => {
  const id = 'secret-' + name;
  const hint = !current && name === 'password';
  return `<div class="password-field">
    <label for="${id}">${e(label)}</label>
    <div class="password-entry">
      <input id="${id}" name="${name}" type="password" required autocapitalize="none" spellcheck="false" autocomplete="${current ? 'current-password' : 'new-password'}" ${hint ? 'aria-describedby="password-guide password-count"' : ''}>
      <button type="button" data-reveal="${id}" aria-controls="${id}" aria-label="Show ${e(label.toLowerCase())}">Show</button>
    </div>
    ${hint ? `<small id="password-guide">Use at least 12 characters and up to 72 UTF-8 bytes. Some characters use more than one byte.</small><small id="password-count" hidden></small>` : ''}
  </div>`;
};
const newPasswords = () =>
  password('password', 'New password', false) + password('repeat', 'Confirm new password', false);
const parent = (name) => input('Family name', 'name', 'text', 'maxlength="32" autocomplete="given-name"', name);
const intro = (tag, heading, copy) =>
  `<div class="intro"><p class="eyebrow">${e(tag)}</p><h1 tabindex="-1">${e(heading)}</h1>${copy ? `<p>${e(copy)}</p>` : ''}</div>`;
const privacyText = `<div class="privacy-copy">
<p>Children can use the library without an account. A parent or guardian decides whether to save family information online. Kautara uses no advertising or analytics in this portal.</p>
<h2>What you choose to save</h2>
<p>Your account stores your name, email and consent. Adding a learner saves their nickname and starting level. Leave children’s full names, contact details and schools out of profiles and notes.</p>
<p>You choose which subjects to sync. Progress can include activities, scores, practice dates and maths lab work. Written journal entries, family stories and sightings stay local unless you separately agree to include them in a transfer.</p>
<p>Adventure sync is a separate choice. You can link Sun or Moon to a learner and save their map, answers, hints, play mode, dates, avatar and rewards online. Linked mobile apps may also save their own mysteries, Star practice and quest progress. The browser keeps a link reference and the last shared story. Pair each child separately.</p>
<h2>Automatic sync</h2><p>Set up family sync links one Sun or Moon trail to a learner, six library profiles and River Fort. It includes puzzle stages, moves, attempts, hints and earned lights. Guest saves stay in this browser until a parent approves. Stop automatic sync on the learner’s card to stop transfers. Existing copies remain. Do not approve a shared trail with another child’s answers.</p>
<p>For each learner, you can approve all six lesson profiles together and Sun or Moon separately. This browser remembers the account and learner identifiers. A signed-in tab can send progress after play and load updates when a page opens. That includes work saved offline or while signed out. Anyone who plays on the same profile or explorer can add to that learner’s progress. Automatic sync excludes private writing. A separate optional choice shares only the animal and date of a sighting and the selected outcome of an experiment. Other observations stay local unless you include private notes in a manual transfer. Separate new activities can combine when their common starting point is known. Conflicting changes need your review. This browser can keep up to four earlier lesson records per subject and six adventure records per learner for recovery.</p>
<p>Use <strong>Turn off lesson sync</strong> or <strong>Turn off adventure sync</strong> on the learner’s card to stop one kind of automatic transfer in this browser. If the lesson profiles are connected, <strong>Edit → Disconnect browser</strong> stops both kinds and unlinks those profiles. Saved work stays in place. A linked explorer still belongs to that learner. Other browsers and mobile apps keep their own settings.</p>
<h2>Where information goes</h2>
<p>A Cloudflare Worker handles requests to the account API. Supabase Auth manages sign-in, confirmation and password recovery. The account service uses a Supabase PostgreSQL database in Mumbai for family details and selected backups.</p>
<p>Service providers process technical details such as your IP address to deliver requests and protect accounts. A confirmation or recovery link may send a temporary code to the website host. Keep those links private. A browser cookie or a session key in this tab keeps you signed in.</p>
<h2>Shared devices</h2>
<p>Approve only devices you trust. A paired app can access your learners and saved progress. Use Mobile devices to disconnect linked apps. Sign out after managing your account. Anyone using this browser profile can still see local work.</p>
<h2>Delete data or get help</h2>
<p>To delete a learner’s online records, open Edit and confirm your parent password. For the whole family, choose Account settings, Manage account and Delete account. For local browser copies use Family saves. For device copies use the app’s parent area. Recover any earlier copies you need before deleting a learner. Deletion also clears their private recovery archives here. A browser reset keeps any online copy.</p>
<p>For privacy or deletion help, email <a href="mailto:anirudh@sutra.school">anirudh@sutra.school</a>. Leave out children’s details, passwords and codes.</p>
</div>`;
const details = action('privacy', 'How family information is used', 'link privacy-button');
const auth = (heading, body) => `<div class="auth">
<aside class="art"><div class="stack"><p class="eyebrow">Six subjects · One family</p><h2>Pick up where you left off.</h2><p>Keep a separate trail for each learner and choose which discoveries travel with you.</p></div></aside>
<section class="card stack"><p class="eyebrow">Kautara for parents</p><h1 tabindex="-1">${e(heading)}</h1>${body}</section></div>`;
const narrow = (heading, body, back = 'home', caption = 'Your family') =>
  `<div class="narrow">${action(back, '← Back', 'back')}<section class="card stack"><p class="eyebrow">${e(caption)}</p><h1 tabindex="-1">${e(heading)}</h1>${body}</section></div>`;
const states = {
  same: 'Up to date',
  notes: 'Notes here',
  account: 'In account',
  browser: 'In browser',
  empty: 'Ready to begin',
  different: 'Copies differ',
};
const labels = { push: 'Save to account', pull: 'Load in browser', hold: 'Leave as is' };
const dateText = (p) => (p?.days?.length ? String(p.days.at(-1)) : '');
const names = (items) => items.map((item) => title(item.id || item)).join(', ');
function stats(label, id, p) {
  const day = dateText(p);
  return `<div class="stat"><b>${e(label)}</b>${e(summary(id, p))}${day ? `<small>Last active ${e(day)}</small>` : ''}</div>`;
}
function rows(view) {
  return subjects
    .map((id) => {
      const r = view.rows[id],
        actions = choicesFor(r.state);
      const choice = actions.length
        ? `<label><span class="hint">Copy ${title(id)}</span><select name="${id}">${['hold', ...actions].map((k) => `<option value="${k}">${labels[k]}</option>`).join('')}</select></label>`
        : '<span class="hint">No action needed</span>';
      return `<div class="record" data-state="${r.state}"><div class="identity">${portrait(id)}<div><h3>${title(id)}</h3><p class="state">${states[r.state]}</p></div></div>${stats('Browser · ' + r.nickname, id, r.own)}${stats('Account', id, r.data)}${choice}</div>`;
    })
    .join('');
}
export function mount(win, doc, client, storage) {
  const view = doc.getElementById('view'),
    error = doc.getElementById('error'),
    notice = doc.getElementById('notice');
  const logout = doc.getElementById('signout');
  let family = null,
    code = '',
    token = null,
    privacyReturn = '',
    snapshot = null,
    learner = null,
    comparison = null,
    proposal = null,
    adventure = null,
    explorer = -1,
    busy = false,
    screen = '';
  let running = false;
  let generation = 0, recoveryChoice=null;
  const automaticLessons = () => 'Automatically sync all six subjects for ' + learnerName(learner) +
    ' in this browser while signed in. Include levels, dates, activity results and maths lab work. Keep private writing out. Review conflicting copies separately. Use Turn off lesson sync on the learner’s card to stop.';
  const observations = () => check('observations','Also share recorded animal names and dates and the outcome choices from science experiments, including earlier ones. My written notes stay on this device.',false);
  async function catchUp(only = null, kind = null) {
    if (!family || running || screen !== 'home' || win.navigator?.onLine === false) return;
    const expected = family, starting = generation;
    const alive = () => family === expected && generation === starting && screen === 'home';
    running = true;
    try {
      for(const child of expected.learners)if(alive()&&(!only||child.id===only)&&storage)await syncStars(expected,child,alive)
      const result = await runAutomatic(client, storage, expected, { only, kind, alive });
      if (!alive()) return;
      if (result.sent || result.received) { household(); for(const child of expected.learners)if(alive()&&storage&&Stars.slotFor(storage,expected,child)!==undefined)await syncStars(expected,child,alive) }
      if (result.review || result.waiting)
        message(result.review ? 'A copy needs review. Open Review progress or Sync adventure to compare versions.' : 'Close the other game tabs and reopen your parent account to load the latest work.',true);
      else if (result.sent || result.received) message('Saved to account · '+result.sent+'   Loaded here · '+result.received+'. Check each learner’s progress for details.');
      else if (only) message('Automatic sync is on. No new changes to transfer.');
    } catch (error) {
      if (!alive()) return;
      if (['unauthorized','session_changed','learners_changed'].includes(error.message)) showIssue(error);
      else message('Automatic sync paused. Your browser saves are safe. Return here when you are online to retry.',true);
    } finally {running=false}
  }
  function clearMessages() {
    for (const target of [notice, error]) {
      target.hidden = true;
      target.textContent = '';
    }
  }
  function message(text, bad = false) {
    const target = bad ? error : notice;
    target.textContent = text;
    target.hidden = false;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
  }
  function render(name, html) {
    screen = name;
    if(name!=='recover-list')recoveryChoice=null;
    clearMessages();
    view.innerHTML = html;
    logout.hidden = !family;
    const h = view.querySelector('h1');
    doc.title = (h?.textContent || 'Parent account') + ' · Kautara';
    h?.focus({ preventScroll: true });
    win.scrollTo(0, 0);
  }
  function clearAccount() {
    family = null;
    learner = null;
    snapshot = null;
    comparison = null;
    proposal = null;
    adventure = null;
    explorer = -1;
    token = null;
  }
  function signIn() {
    clearAccount();
    render(
      'login',
      auth(
        'Sign in',
        `${code ? '<p class="fine">Sign in before checking the link code from your mobile app.</p>' : ''}${form('login', email() + password() + submit('Sign in'))}
      <div class="row">${action('forgot', 'Forgot password?')}</div>
      ${doc.getElementById('internal-test') ? '<div class="stack line"><strong>Playing as a family?</strong><p>Use a different explorer for each child. Your saves stay in this browser. Online restore and printing are private trial features.</p><a href="./library.html">Play without signing in →</a></div>' : '<div class="stack line"><p>First visit?</p>'+action('signup', 'Create a parent account', 'soft')+'</div>'}`,
      ),
    );
  }
  function signup() {
    if(doc.getElementById('internal-test'))return signIn();
    render(
      'signup',
      auth(
        'Create an account',
        '<p class="eyebrow">Step 1 of 2</p>' + form(
          'signup',
          parent('') +
            email() +
            password('password', 'Password', false) +
            details +
            check(
              'consent',
              'I am a parent or guardian. I agree to save my account and each learner’s nickname and level. I’ll choose separately what progress to sync.',
            ) +
            submit('Create account'),
        ) + action('login', 'I already have an account'),
      ),
    );
  }
  function forgot() {
    render(
      'forgot',
      auth(
        'Reset your password',
        '<p>Enter your parent email to request a recovery link.</p>' +
          form('forgot', email() + submit('Send recovery link')) +
          action('login', 'Back to sign in'),
      ),
    );
  }
  function mailbox(type) {
    const reset = type === 'forgot';
    render(
      'mail',
      auth(
        'Check your email',
        `<p>${reset ? 'If an account matches, a recovery link will arrive shortly.' : 'Look for a confirmation link in your inbox. If you already have an account, sign in or reset your password.'}</p>
      <p>Check the spam folder too. For your security, open the link yourself and keep it private.</p>${action('login', reset ? 'Back to sign in' : 'I’ve confirmed my email', 'primary')}${action('forgot', 'Request a recovery link')}`,
      ),
    );
  }
  function confirmLink(params) {
    token = params;
    // The service binds each generated flow to its purpose and checks that binding on exchange.
    const reset = params.type === 'recovery' || params.flow?.startsWith('1');
    render(
      'confirm',
      auth(
        reset ? 'Recover your account' : 'Confirm your email',
        `<p>${reset ? 'Continue to choose a new password.' : 'Confirm the parent email you used to create your account.'} Only continue if you requested this link. If someone forwarded it to you, close this page.</p>${form('confirm', submit(reset ? 'Continue to reset' : 'Confirm my email'))}${action('login', 'Cancel and sign in')}`,
      ),
    );
  }
  function reset() {
    render(
      'reset',
      auth(
        'Set a new password',
        form('reset', newPasswords() + submit('Save new password')) +
          action('forgot', 'Request a fresh recovery link') +
          action('login', 'Cancel'),
      ),
    );
  }
  function getLocal() {
    if (!storage) throw Error('storage');
    try {
      return readLocal(storage);
    } catch (err) {
      if (err instanceof SyntaxError) throw Error('local_data');
      throw err;
    }
  }
  function learnerName(l) {
    const ordinal = family.learners.indexOf(l) + 1;
    const duplicate = family.learners.some((x) => x.id !== l.id && cleanName(x.nickname) === cleanName(l.nickname));
    return l.nickname + (duplicate ? ' · ' + ordinal + ' · ' + l.id.slice(-6) : '');
  }
  function adventureSummary(river) {
    if (!river) return 'No shared story yet';
    const n = Object.values(river.books).reduce((count, book) => count + book.answers.length, 0);
    const total = Object.values(river.books).filter((book) => book.answers.length).length;
    const last = river.days?.at(-1);
    return (river.finished ? 'Keeper · ' : '') + n + ' of 18 clues · ' + total + (total===1?' treasure':' treasures') +
      (last ? ' · ' + last : '') + ' · ' + ['Peacock', 'Violet', 'Ruby'][river.tone];
  }
  function chooseExplorer() {
    const options = adventure.options.map((option, i) => {
      const label = explorers[i];
      const note = option.disabled || adventureSummary(option.river);
      return '<div class="line stack"><h3>' + label + (option.linked ? ' · Linked here' : '') + '</h3>' +
        '<p>' + e(note) + '</p>' +
        (option.disabled ? '' : action('explorer-' + i, 'Review ' + label, 'soft')) + '</div>';
    });
    render('explorers', narrow('Which explorer belongs to ' + learnerName(learner) + '?',
      '<p>Choose a different explorer for each child. Compare the saved clues before linking. No changes are made yet.</p>' +
      '<div class="line"><h3>Parent account</h3><p>' + e(adventureSummary(adventure.remote?.river)) +
      '</p></div>' + options.join('') +
      '<p class="hint">Sync only moves The Thirteenth Chime here. Lesson profiles and journal entries are separate. Use Family saves to unlink an explorer without erasing the local adventure.</p>' +
      '<a href="./adventure.html?from=families">Open the adventure report</a>',
      'home', 'Adventure sync · ' + bandLabel[learner.band]));
  }
  function previewExplorer(index) {
    if (screen !== 'explorers' || !adventure || adventure.family !== family || adventure.learner !== learner)
      throw Error('changed_adventure');
    const option = adventure.options[index];
    if (!option?.next) throw Error('changed_adventure');
    explorer = index;
    const label = explorers[index], name = learnerName(learner);
    const actionLabel = option.upload ? 'Sync ' + label + ' with ' + name : 'Load ' + name + ' into ' + label;
    const lines = [
      [label + ' here', option.river],
      [name + ' online', adventure.remote?.river],
      ['After sync', option.next.river],
    ].map(([label, river]) => '<div class="line"><h3>' + e(label) + '</h3><p>' + e(adventureSummary(river)) + '</p></div>');
    render('adventure-confirm', narrow('Check the two copies',
      lines.join('') +
      '<p>The map keeps solved clues from both copies. It also syncs hints, play mode, active days and Bindu’s outfit. No journal text is included. Close other adventure tabs first.</p>' +
      form('sync-adventure',
        check('consent', 'I’m the parent or guardian. ' + label + ' belongs to ' + name +
          '. I agree to sync this adventure between this browser and the parent account. Anyone using this browser can see the local copy.') +
        (option.linked && autoSettings(storage,family,learner).adventure
          ? '<p class="hint">Automatic sync is on for this explorer. You can turn it off on the learner’s card.</p>'
          : check('automatic','Keep this adventure in sync automatically while signed in on this browser. Anyone playing as ' + label + ' can add to this learner’s progress. Use Turn off adventure sync on the learner’s card to stop.',false)) +
        submit(actionLabel)), 'back-explorers', 'The Thirteenth Chime'));
  }
  let starReview=null
  const trailCard=(child,paired)=>{
    if(!storage)return ''
    try{
      const t=Stars.slotFor(storage,family,child)
      const on=t!==undefined&&Stars.grant(storage,t).active&&paired
      const title=on?Stars.names[t]+' · Six lights': 'Connect play across devices'
      return '<div class="line stack"><strong>'+title+'</strong>'+
        (on?'<small data-star="'+e(child.id)+'">Automatic star sync approved · checking saves</small><div class="buttons">'+action('trail-map','Star map','primary',child.id)+action('learn','Library','outline',child.id)+action('trail-fort','River Fort','link',child.id)+'</div>'+action('stop-trail','Stop automatic sync for this child','link',child.id):
        '<p>Choose a trail and approve the library and stories together.</p>'+action('choose-trail','Set up family sync','primary',child.id))+'</div>'
    }catch{return '<p>Check browser storage before linking.</p>'}
  }
  async function chooseTrail(){
    const parent=family,kid=learner
    const river=await reviewAdventure(client,storage,parent,kid)
    if(family!==parent||learner!==kid)throw Error('changed')
    snapshot=getLocal()
    const slot=Stars.slotFor(storage,parent,kid)
    const paired=linked(snapshot,parent.id,kid.id)
    const options=Stars.names.map((name,t)=>{
      const opt=river.options[t]
      if((slot!==undefined&&slot!==t)||(Stars.grant(storage,t)&&slot!==t)||(!opt.next&&opt.disabled!=='No shared adventure here or online yet'))return '<p>'+name+' · unavailable or already linked</p>'
      const count=Object.keys(Stars.collect(storage,t)).length
      return '<label class="check"><input type="radio" required name="trail" value="'+t+'"><span>'+name+' · '+count+' of 6 worlds started here · '+(opt.river?'River Fort in progress':'No local River Fort clues')+'</span></label>'
    }).join('')
    starReview={parent,kid,river,paired,local:[0,1].map(t=>JSON.stringify(Stars.collect(storage,t))),grants:[0,1].map(t=>storage.getItem(Stars.trailKey(t)))}
    const names=paired?subjects.map(w=>e(person(snapshot,paired,w).name)).join(' · '):''
    render('trail-review',narrow('Choose a trail for '+learnerName(kid),
      '<p>Use the same trail each time on this browser. Pick only a trail that belongs to this child. Other people on this device can see and add to it.</p>'+
      (paired?'<p>Linked library profiles in subject order: '+names+'</p>':'<p>Creates six fresh library profiles. Existing profiles stay separate. To keep playing with existing lesson history, link those profiles first.</p>'+action('connect','Choose existing profiles instead','link',kid.id))+
      form('approve-trail',options+'<p>While signed in, we’ll save lesson results, Atlas discoveries and dates, the six lights, puzzle moves, hints and River Fort clues. Journal writing stays here. Offline changes retry on return. Conflicting saves may need review.</p>'+
      password('password','Confirm parent password')+check('consent','I am the parent or guardian. The selected trail and lesson profiles belong to '+learnerName(kid)+'. I approve automatic sync on this browser.')+submit('Approve and sync'))))
  }
  async function syncStars(parent,child,alive){
    const t=Stars.slotFor(storage,parent,child)
    if(t===undefined||!Stars.grant(storage,t).active)return
    const show=text=>{if(alive()){const node=doc.querySelector('[data-star="'+child.id+'"]');if(node)node.textContent=text}}
    try{
      let atlasStatus=' · Atlas sync pending'
      try{atlasStatus=' · '+await syncAtlas(client,storage,parent,child,t,alive,atlasItems)+' Atlas discoveries synced'}catch{}
      const data=await Stars.exchange(client,storage,parent,child,t,alive)
      await Stars.beginRiver(client,storage,parent,child,t,alive)
      show(Stars.names[t]+' · '+Object.values(data).filter(x=>x.round||x.stage===4).length+' of 6 lights · Star map synced'+atlasStatus)
    }catch(err){show(err.message==='different'?'Two puzzle attempts are different. Finish one puzzle and retry.':'Sync paused. Check the connection and your profile links.')}
  }
  const rhythm=l=>'sutra.report.v1.'+family.id+'.'+l.id
  function period(l){try{return storage?.getItem(rhythm(l))==='month'?'month':'week'}catch{return 'week'}}
  function reportCard(l){
    const type=period(l)
    return '<div class="line">'+action('report',type==='month'?'Monthly progress report':'Weekly progress report','outline',l.id)+'</div>'
  }
  async function report(type,offset=0){
    const parent=family,child=learner,when=new Date()
    const monthly=type==='month'
    const first=new Date(when.getFullYear(),when.getMonth()-(monthly?offset:0),monthly?1:when.getDate()-((when.getDay()+6)%7)-offset*7,12)
    const last=new Date(first.getFullYear(),first.getMonth()+(monthly?1:0),monthly?0:first.getDate()+6,12)
    const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
    const within=d=>typeof d==='string'&&d>=day(first)&&d<=day(last)&&d<=day(when)
    const pretty=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})
    const all=[...subjects,'adventure','kautara','atlas','kingdom','river']
    const data=await Promise.all(all.map(async id=>{try{return (await saved(child.id,id)).data}catch{return undefined}}))
    if(family!==parent||learner!==child)throw Error('changed')
    await client.check(parent)
    const discoveries=union(legacy(atlasItems,data[0]?.sessions),data[8]?.wins||[])
    const tomorrow=new Date(when.getFullYear(),when.getMonth(),when.getDate()+1,12)
    const found=discoveries.filter(([,d])=>within(d)||(!offset&&d===day(tomorrow)&&d<=day(last)))
    const reportEnd=offset?last:found.some(([,d])=>d===day(tomorrow))?tomorrow:when
    const atlasDays=new Set(found.map(([,d])=>d))
    const garden=data[9],waterway=data[10],visits=(garden?.log||[]).filter(([,date])=>within(date))
 const actions={water:'guided water downhill',sun:'compared sunlight for flowers',pot:'tested a shelter in a storm',nest:'chose materials for a nest',hush:'observed eggs quietly',feed:'fed the chicks',fly:'gave a fledgling time to fly'}
 const kingdomSummary='<h2>Living Kingdom</h2><p>'+(garden===undefined?'Garden history unavailable.':visits.length?'This period your explorer '+visits.map(([key])=>actions[key]).join(', ')+'.':'No dated garden visits this period.')+'</p><p>All time · Garden '+(garden===undefined?'unavailable':(garden?.beat||0)+'/7')+' · Clock tower '+(garden===undefined?'unavailable':(garden?.tower||0)+'/3')+' · River '+(waterway===undefined?'unavailable':(waterway?.stage||0)+'/6')+'</p>'
 const days=new Set(),lines=[]
    let retry='',example='',math='',success='',practice='',question=''
    subjects.forEach((id,i)=>{
      const p=data[i]
      for(const d of p?.days||[])if(within(d))days.add(d)
      const played=id==='ganita'?p?.sessions?.filter(x=>within(x.day)&&x.mode==='focus'&&x.keys?.some(k=>k.startsWith('atlas.')))||[]:[]
      if(id==='ganita')lines.push('<div class="row"><strong>Played in the Atlas</strong><span>'+(data[8]===undefined?'Atlas unavailable':found.length+(found.length===1?' discovery':' discoveries')+' · '+discoveries.length+' of 211 all time')+'</span></div>')
      const rows=(id==='ganita'?p?.sessions||[]:Object.values(p?.journal||{})).filter(x=>within(x.day)&&!played.includes(x))
      for(const row of rows)days.add(row.day)
      let text=rows.length+' saved '+(id==='ganita'?(rows.length===1?'session':'sessions'):(rows.length===1?'activity':'activities'))
      if(rows.length&&id==='ganita'){
        const skills=["", "Squares ending in 5", "Multiply by 9, 99 or 999", "Divisibility tests", "Multiply near 100", "Two-digit multiplication", "Divide by 9 or 11", "Squares near a base", "Evenly spaced sums", "Check a product", "Multiply near 50", "Common factors", "Solve two equations", "Ratios in equations", "Fraction equations", "Complete the square", "Factor quadratics"];const misses=rows.find(x=>x.total>x.correct)
        const best=rows.find(x=>x.total>0&&x.correct===x.total)
        if(best)math='Answered all '+best.total+' questions correctly in a maths session'+(best.skill?' on '+(skills[best.skill]||'maths'):'')+'.'
        if(misses)practice='Try another question on '+(skills[misses.skill]||'maths')+'. Ask which step felt tricky.'
        text+=' · '+rows.reduce((v,x)=>v+x.correct,0)+' of '+rows.reduce((v,x)=>v+x.total,0)+' correct'
      }else if(rows.length){
        const missed=rows.filter(x=>x.correct===false)
        if(missed.length){text+=' · '+missed.length+' to revisit';retry||=missed[0].title}
        const hit=rows.find(x=>x.correct===true)
        if(hit&&!success){success='Answered correctly in “'+hit.title+'”.';question=hit.prompt||''}
        example||=rows.find(x=>x.correct!==false)?.title||''
      }
      lines.push('<div class="row"><strong>'+title(id)+'</strong><span>'+e(p===undefined?'Could not load':text)+'</span></div>')
    })
    const progress=data[7]===undefined?'Unavailable':Object.values(data[7]||{}).filter(x=>x.round>0||x.stage===4).length+' of 6 lights'
    const river=data[6]===undefined?'Unavailable':clues(data[6]?.river)+' of 18 clues'
    const libraryCount=days.size
    for(const [,d] of visits)days.add(d)
    const riverDates=new Set((data[6]?.river?.days||[]).filter(within))
    const starDates=new Set((data[7]?.starDays||[]).filter(within))
    const syncedStars=starDates.size
    try{
      const t=Stars.slotFor(storage,parent,child),a=t===undefined?null:Stars.grant(storage,t)
      if(a?.active)for(const d of Stars.dates(storage,a))if(within(d))starDates.add(d)
    }catch{}
    for(const d of [...riverDates,...starDates,...atlasDays])days.add(d)
    let fair=''
    try{
      const trail=Stars.slotFor(storage,parent,child),g=trail===undefined?null:Stars.grant(storage,trail)
      if(g?.active&&g.family===parent.id&&g.learner===child.id){
        const history=[]
        for(let i=1;i<=211;i++){
          const raw=storage.getItem('kautara.wonder15.linked-'+g.id+'.'+i)
          if(raw)try{const value=JSON.parse(raw);if(value?.seen)history.push(value)}catch{}
        }
        if(history.length)fair='<p>Book of Wonders · all time on this browser · '+history.length+' explored · '+history.filter(x=>x.independent).length+' solved without help · '+history.filter(x=>x.remembered&&!x.revisit).length+' recalled on a later day · '+history.filter(x=>x.transfer).length+' follow-ups solved without corrections · '+history.filter(x=>x.revisit||x.retry16).length+' worth another look.</p>'
        const skills16=["Count the lamps", "Make ten", "Share the coins", "Missing petals", "Equal rows", "Double the treasure", "Grow a pattern", "Half the necklace", "Reverse the trade", "A quarter of the hoard", "The perimeter walk", "Build a square"]
        for(let band=0;band<3;band++){
          const sets=JSON.parse(storage.getItem('kautara.ganita.practice.v1.linked-'+g.id+'.'+band)||'{}')||{}
          const attempted=skills16.filter((name,i)=>sets[i]?.rounds>0)
          const review=skills16.filter((name,i)=>sets[i]?.clean===false)
          if(attempted.length)fair+='<p>Workshop · ages '+['5–7','8–10','11–14'][band]+' · on this browser · skills tried: '+attempted.join(', ')+'. '+(review.length?'Practise again: '+review.join(', ')+'.':'')+'</p>'
        }
        const rows=Object.values(JSON.parse(storage.getItem('kautara.fair.1.linked-'+g.id)||'{}')).filter(r=>r?.won)
        const titles16={"count": "Lamps by the ghat", "ten": "A string of ten", "share": "Roti for two", "dots": "Petals for Bindu", "length": "Measure the sari", "hour": "Temple clock", "tally": "Bundles at the market", "quarter": "Four friends", "mirror": "A door of flowers", "trade": "The sweet seller", "place": "Aryabhata\u2019s counting room", "change": "The kite stall", "round": "The brass bazaar", "half": "The travelling kitchen", "eighth": "A feast for eight", "symmetry": "Surajkund foldout", "minute": "Meet at the stepwell", "elapsed": "The Jaipur train", "week": "Festival fortnight", "east": "The eastern gate", "groups": "Rows of jasmine", "area": "The courtyard tiles", "balance": "The spice scales", "sequence": "Steps of the baoli", "budget": "A garland and a kite", "virahanka": "Virah\u0101\u1e45ka\u2019s staircase", "parity": "Odd lanterns", "cipher": "One symbol, one digit", "multiples": "Idli and vada", "integer": "Below the stepwell", "decimal": "The silk merchant", "tile": "Stone mosaics", "ratio": "Two scoops of saffron", "square": "Baudh\u0101yana\u2019s courtyard", "profit": "Keeping the accounts", "fraction": "The last roti"}
        const retry16=rows.filter(x=>x.help&&Object.hasOwn(titles16,x.concept)).map(x=>titles16[x.concept])
        if(retry16.length)fair+='<p>Lantern Fair · try together on this browser: '+retry16.join(', ')+'.</p>'
        if(rows.length)fair+='<p>Ganita · Lantern Fair on this browser · '+rows.length+' missions completed, '+rows.filter(r=>r.independent).length+' without a correction.</p>'
      }
    }catch{}
    const which=monthly?'month':'week'
    const prompt=retry?'Try “'+retry+'” again together. Ask what they would do differently.':example?'Ask your child to teach you one idea from “'+example+'”.':'Let your child pick a world. Ask what they expect to happen before trying the first clue.'
    render('report',narrow(learnerName(child)+' · '+(monthly?'Monthly':'Weekly')+' report',
      '<div class="buttons noprint">'+action('report-week','Weekly',monthly?'link':'outline',child.id)+action('report-month','Monthly',monthly?'outline':'link',child.id)+'</div>'+
      '<p>'+pretty(first)+(day(first)===day(reportEnd)?'':' – '+pretty(reportEnd))+'</p><h2>'+(days.size?days.size+' recorded '+(days.size===1?'day':'days'):'No dated activity yet')+'</h2><p>'+libraryCount+' active library '+(libraryCount===1?'day':'days')+' · Atlas days '+atlasDays.size+' · River Fort days '+riverDates.size+' · Star map days '+starDates.size+'</p><small>'+(data[7]===undefined?'Star map offline. Only local dates are available. ':starDates.size>syncedStars?'Some star dates are waiting to sync. ':'')+'A date counts once across all activities. Star dates begin with linked play. Older undated puzzles appear in story totals only.</small>'+lines.join('')+
      (monthly?keepsake(found,discoveries,atlasItems,day(first).slice(0,7)):'')+kingdomSummary+fair+'<p class="hint">Atlas dates follow the device used to play. Journal activities use their latest saved date. Missing data can make totals incomplete.</p><h2>Story so far · all time</h2><p>Star map · '+progress+'<br>River Fort · '+river+'</p><h2>What they learned</h2><p>'+e([math,success].filter(Boolean).join(' ')||(example?'Explored “'+example+'”. Ask them to explain one discovery.':days.size?'Practice was saved. Ask your child to show you one puzzle they solved.':'No dated answers for this period.'))+'</p><h2>Where they may need help</h2><p>'+e([retry?'Revisit “'+retry+'”. Let your child explain their first idea.':'',practice].filter(Boolean).join(' ')||'No specific difficulty appears in the saved answers.')+'</p><h2>Try together this weekend</h2><p>'+e(question||((math||practice)&&!retry?'Make a pretend shop. Take turns choosing two prices, adding them and checking the change from ₹100.':prompt))+'</p>'+
      '<div class="buttons noprint">'+action(offset?'report':'report-previous',(offset?'This ':'Previous ')+which,'outline',child.id)+action('print-report','Print or save PDF','primary',child.id)+'</div><small>Updates when opened. Your preferred period is remembered in this browser when storage is available. No email is sent.</small>'))
  }
  function household() {
    if (!family) return signIn();
    comparison = null;
    proposal = null;
    adventure = null;
    explorer = -1;
    learner = null;
    let issue = '';
    try {
      snapshot = getLocal();
    } catch (err) {
      snapshot = null;
      issue = errors[err.message] || errors.storage;
    }
    const cards = family.learners
      .map((l) => {
        const paired = snapshot && linked(snapshot, family.id, l.id);
        const auto = autoSettings(storage,family,l);
        const stale = snapshot?.bindings.some((b) => b.family === family.id && b.learner === l.id) && !paired;
        let recoverable=false;
        if(paired)try {recoverable=lessonRecoveries(storage,family,l).length>0} catch {issue=errors.storage}
        const active = paired && subjects.every((id) => snapshot.books[id].active === paired[id]);
        return `<article class="panel stack"><div class="row"><div class="identity"><span class="avatar" aria-hidden="true">${e(Array.from(l.nickname)[0].toUpperCase())}</span><div><h3>${e(learnerName(l))}</h3><p class="kind">${bandLabel[l.band]}</p></div></div>${action('edit', 'Edit', 'link', l.id)}</div>
        ${trailCard(l,paired)}${reportCard(l)}<div class="story" data-story="${e(l.id)}"><p>River Fort: checking…</p></div>
        <details class="saving"><summary>More options</summary><div class="stack">
        <p>${active ? 'Selected across all six worlds in this browser.' : paired ? 'Linked to six profiles in this browser.' : stale ? 'A browser profile changed. Disconnect the old link to choose again.' : 'Choose existing profiles or make a fresh set in this browser.'}</p>
        ${
          paired
            ? `<div class="buttons">${action('review', 'Review progress', 'primary', l.id)}${action('learn', 'Open library', 'outline', l.id)}</div>`
            : snapshot
              ? action(
                  stale ? 'unlink' : 'connect',
                  stale ? 'Disconnect old link' : 'Choose browser profiles',
                  'primary',
                  l.id,
                )
              : ''
        }
        ${recoverable ? action('recover-list','Recover an earlier lesson copy','link',l.id):''}
        ${auto.lessons ? '<div class="line stack"><small>Automatic lesson sync is on</small>' + action('stop-lessons','Turn off lesson sync','link',l.id) + '</div>' :
          paired ? action('auto-lessons','Set up automatic lesson sync','link',l.id) : ''}
        <div class="line stack"><p>River Fort · The Thirteenth Chime</p>${action('adventure', 'Sync adventure', 'outline', l.id)}
        ${auto.adventure ? '<small>Automatic adventure sync is on</small>' + action('stop-adventure','Turn off adventure sync','link',l.id) : '<small>Choose an explorer to set up automatic adventure sync.</small>'}</div></div></details></article>`;
      })
      .join('');
    const start = family.learners.length === 0;
    win.queueMicrotask?.(() => { if (screen === 'home') storyProgress(); });
    render(
      'home',
      `<div class="area">
      <section class="banner"><div class="intro"><p class="eyebrow">${e(family.name)}</p><h1 tabindex="-1">Your explorers</h1>
      <p>Approve one trail per child on this browser. Use a different trail for each sibling. Keep this tab signed in for automatic sync.</p><p><a class="primary" href="./adventure.html">River Fort</a> <a class="outline" href="./index.html#worlds">Star map</a></p></div></section>
      ${code ? `<div class="panel row"><p>A mobile app is waiting for you to check its code.</p>${action('pair', 'Check code', 'primary')}</div>` : ''}
      <section class="stack"><div class="head"><h2>Learners</h2>${!start && family.learners.length < 6 ? action('new', '+ Add learner', 'outline') : ''}</div>
      ${
        start
          ? `<div class="card stack"><h2>Add your first learner</h2><div class="tiles" aria-hidden="true">${subjects.map(portrait).join('')}</div>
      <p>Choose a nickname and a starting level. You can connect progress from this browser or a linked phone later.</p><div class="buttons">${action('new', 'Add a learner', 'primary')}</div></div>`
          : `<div class="grid">${cards}</div>`
      }
      ${issue ? `<p role="alert">${e(issue)} ${action('home', 'Try again')}</p>` : ''}
      <p class="hint">Automatic sync runs in a signed-in tab. Open this page after offline play to catch up. People sharing this browser can switch profiles. Sign out when you finish.</p></section>
      <details class="saving"><summary>Family and account options</summary><article class="panel stack"><h3>Family saves</h3><p>Check local copies, manage explorers and review recovered work on this browser.</p><a href="./family-saves.html">Manage family saves</a></article>
      <div class="grid"><article class="panel stack"><h3>Mobile devices</h3><p>Connect a Sutra app using a code from your phone or tablet.</p><div class="buttons">${action('pair', 'Link a device', 'outline')}${action('revoke', 'Disconnect devices')}</div></article>
      <article class="panel stack"><h3>Account settings</h3><p>${e(family.email)}</p><div class="buttons">${action('settings', 'Manage account', 'outline')}${action('change', 'Change password')}</div></article></div></details>
    </div>`,
    );
  }
  const clues = (river) => river ? Object.values(river.books || {}).reduce((n, book) => n + book.answers.length, 0) : 0;
  const saved = (id, subject) => client.request('/sync/' + id + '/' + subject);
  async function storyProgress() {
    const expected = family;
    for (const box of view.querySelectorAll('[data-story]')) {
      let text = 'River Fort: nothing saved online yet', done = 0;
      try {
        const { data } = await saved(box.getAttribute('data-story'), 'adventure');
        if (data?.river) { done = clues(data.river); text = 'River Fort: ' + done + ' of 18 clues saved online'; }
      } catch { text = 'River Fort: could not check just now'; }
      if (family !== expected || screen !== 'home') return;
      box.innerHTML = '<p>' + e(text) + '</p><progress max="18" value="' + done + '" aria-label="Clues saved">' + done + ' of 18</progress>';
    }
  }
  async function childProgress(person) {
    const expected = family, rows = [];
    for (const id of [...subjects, 'adventure']) {
      let text = 'Not yet';
      try {
        const { data } = await saved(person.id, id);
        if (id === 'adventure') { if (data?.river) text = clues(data.river) + ' of 18 clues'; }
        else if (data && hasWork(id, data)) text = summary(id, data);
      } catch { text = 'Could not check'; }
      rows.push('<div class="row"><span>' + e(id === 'adventure' ? 'River Fort' : title(id)) + '</span><b>' + e(text) + '</b></div>');
      if (family !== expected || screen !== 'edit' || learner !== person) return;
    }
    const box = view.querySelector('[data-done]');
    if (box) box.innerHTML = rows.join('');
  }
  async function downloadData() {
    const expected = family;
    const out = { exportedAt: new Date().toISOString(), family: { name: family.name, email: family.email }, learners: [] };
    for (const l of family.learners) {
      const progress = {};
      for (const id of [...subjects, 'adventure','kautara']) progress[id] = (await saved(l.id, id)).data;
      out.learners.push({ nickname: l.nickname, level: l.band, progress });
    }
    if (family !== expected) throw Error('session_changed');
    const url = win.URL.createObjectURL(new win.Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
    const link = doc.createElement('a');
    link.href = url; link.download = 'sutra-family-data.json';
    doc.body.appendChild(link); link.click(); link.remove();
    win.setTimeout?.(() => win.URL.revokeObjectURL(url), 1000);
    message('Downloaded. The file holds your family’s saved online data. Keep it private.');
  }
  function localStory() {
    for (const [index, slot] of explorers.entries()) {
      try {
        const river = JSON.parse(storage.getItem('sutra.chime.v1.' + slot.toLowerCase()));
        if (river && !river._chime && clues(river) > 0) return { index, slot, clues: clues(river) };
      } catch {}
    }
    return null;
  }
  // A retry after a failed save must reuse the child the first try created,
  // including when the server added the child but its reply was lost.
  let importTry = null;
  async function importedLearner(details) {
    const matches = (l, d) => l.nickname === d.nickname && l.band === d.band;
    if (importTry?.family === family.id) {
      const current = (await client.request('/me')).family;
      if (current?.id !== family.id) throw Error('unauthorized');
      family = current;
      const made = family.learners.find((l) => importTry.id ? l.id === importTry.id : !importTry.before.includes(l.id) && matches(l, importTry.details));
      if (made) {
        importTry.id = made.id;
        if (!matches(made, details)) family = (await client.request('/learners', { id: made.id, ...details })).family;
        return family.learners.find((l) => l.id === made.id);
      }
    }
    importTry = { family: family.id, before: family.learners.map((l) => l.id), details, id: null };
    const before = importTry.before;
    family = (await client.request('/learners', details)).family;
    const made = family.learners.find((l) => !before.includes(l.id));
    if (!made) throw Error('learners_changed');
    importTry.id = made.id;
    return made;
  }
  function importScreen(story) {
    render('import', narrow('We found a story on this device',
      '<p>Explorer ' + story.slot + ' · ' + story.clues + ' of 18 clues. Whose is it? Nothing is replaced without asking you.</p>' +
      form('import',
        input('Child’s nickname', 'nickname', 'text', 'maxlength="22" autocomplete="off"') +
        '<p class="hint">Use a nickname, not a full name.</p>' +
        '<label>Level<select name="band">' + Object.keys(bandLabel).map((b) => '<option value="' + b + '"' + (b === 'jigyasu' ? ' selected' : '') + '>' + bandLabel[b] + '</option>').join('') + '</select></label>' +
        check('consent', 'I’m the parent or guardian. Sync this story between this browser and my account.') +
        submit('Save this story')) +
      action('home', 'Don’t bring it in'), 'home', 'First sign-in'));
  }
  function dashboard(data) {
    if (!data.family) throw Error('unauthorized');
    family = data.family;
    if (code) return pair();
    const story = family.learners.length === 0 && localStory();
    if (story) return importScreen(story);
    household();
    return catchUp();
  }
  function settings() {
    render(
      'settings',
      narrow(
        'Account settings',
        `<p>${e(family.email)}</p>${form('rename', parent(family.name) + submit('Save family name'))}
      <div class="line stack">${action('change', 'Change password', 'soft')}${action('pair', 'Link a device', 'soft')}${action('download-data', 'Download my family’s data', 'soft')}${action('revoke', 'Disconnect all mobile apps', 'soft')}${action('erase', 'Delete account', 'destructive')}</div>`,
      ),
    );
  }
  function change() {
    render(
      'change',
      narrow(
        'Change password',
        '<p>Changing your password signs you out on every device.</p>' +
          form(
            'password',
            password('currentPassword', 'Current password') + newPasswords() + submit('Change password'),
          ),
      ),
    );
  }
  function erase() {
    render(
      'erase',
      narrow(
        'Delete your account?',
        `<p>${e(family.email)}</p><p class="caution">This removes all learners and their saved progress from the online account. It ends linked sessions. Browser and mobile profiles remain on each device. Private recovery archives for this account in this browser will be removed. Recover anything you need first.</p>${form('delete', password() + check('consent', 'I understand that I cannot undo this deletion in the portal.') + submit('Delete my account', 'danger'))}`,
        'settings',
      ),
    );
  }
  function revoke() {
    render(
      'revoke',
      narrow(
        'Disconnect mobile apps?',
        `<p>Every paired app will need a fresh code to sync again. Saved work stays on each device and in this account.</p>${form('revoke', submit('Disconnect all mobile apps', 'danger'))}`,
      ),
    );
  }
  function pair() {
    const pretty = code ? code.slice(0, 5) + '-' + code.slice(5) : '';
    render(
      'pair',
      narrow(
        'Link a mobile app',
        `<p>In your Sutra app, open the parent area and request a link code. Codes last five minutes. Check all ten characters before approving.</p>
      ${form(
        'pair',
        input(
          'Code shown in the app',
          'code',
          'text',
          'class="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="11" placeholder="ABCDE-12345"',
          pretty,
        ) +
          '<p class="caution">This device will have access to all learners and their backed-up progress. Approve only a code you requested on a device you trust.</p>' +
          password('password','Confirm your parent password') +
          check('consent', 'The code matches my device and I approve this connection.') +
          submit('Approve device'),
      )}
      ${action('dismiss-pair', 'Cancel linking')}`,
      ),
    );
  }
  function edit() {
    const person = learner;
    render(
      'edit',
      narrow(
        person ? 'Edit learner' : 'Add a learner',
        `
      <p>Give each learner a different nickname. Leave out full names, schools and contact details.</p>
      ${form(
        'learner',
        input('Learner nickname', 'nickname', 'text', 'maxlength="22" autocomplete="off"', person?.nickname) +
          `<label>Starting level<select name="band">${Object.keys(bandLabel)
            .map(
              (b) =>
                `<option value="${b}" ${b === (person?.band || 'jigyasu') ? 'selected' : ''}>${bandLabel[b]}</option>`,
            )
            .join('')}</select></label>` +
          '<p class="hint">The level applies to new profiles. Existing browser names, levels and saved work stay unchanged.</p>' +
          submit(person ? 'Save learner' : 'Add learner'),
      )}
      ${person ? '<div class="line stack"><h2>What ' + e(person.nickname) + ' has done</h2><div class="stack" data-done><p>Checking saved work…</p></div></div>' : ''}
      ${person ? `<div class="line buttons">${snapshot?.bindings.some((b) => b.family === family.id && b.learner === person.id) ? action('unlink', 'Disconnect browser', 'link', person.id) : ''}${action('remove', 'Delete learner', 'destructive', person.id)}</div>` : ''}`,
      ),
    );
  }
  const profileName = (p, id, index) => p.name + ' · ' + summary(id, p) + ' · Profile ' + (index + 1);
  function connectView() {
    snapshot = getLocal();
    const availableGroups = groups(snapshot);
    const options = subjects
      .map((id) => {
        const profiles = available(snapshot, id);
        return `<label>${title(id)}<select name="${id}" required>
        ${profiles.length ? '<option disabled selected value="">Choose a profile</option>' : ''}
        <option value="fresh">Create new profile</option>
        ${profiles.map((p, i) => `<option value="${i}">${e(profileName(p, id, i))}</option>`).join('')}
      </select></label>`;
      })
      .join('');
    const existing = availableGroups
      .map(
        (group, i) => `<div class="panel stack">
      <h3>Browser group ${i + 1}</h3>${subjects.map((id) => `<div class="row"><strong>${title(id)}</strong><span>${e(person(snapshot, group, id).name)}</span></div>`).join('')}
      ${action('group', 'Review this group', 'outline', i)}</div>`,
      )
      .join('');
    render(
      'connect',
      `<div class="narrow stack">${action('home', '← All learners', 'back')}
      ${intro(learner.nickname, 'Choose browser profiles', 'Only link profiles that belong to this learner. Connecting profiles changes who is selected for all six apps in this browser. No activity is uploaded.')}
      ${existing}
      <section class="card stack"><h2>${existing ? 'Or choose separately' : 'A profile for each subject'}</h2>
      <p>Profiles already linked to someone else stay separate. Create new ones to load progress from another device.</p>
      ${form('connect', '<div class="choice-grid">' + options + '</div>' + submit('Review profiles'))}
      ${action('fresh', 'Use six new profiles', 'soft')}</section></div>`,
    );
  }
  let selected = null;
  function confirmProfiles(ids) {
    if (!ids) throw Error('changed');
    selected = ids;
    render(
      'confirm-profiles',
      narrow(
        'Check the six profiles',
        `<p>Close other Kautara tabs before connecting. This selects these profiles for ${e(learner.nickname)}. Linking alone keeps progress here. Choose automatic sync below to exchange work online.</p>
      ${subjects
        .map((id) => {
          const p = ids[id] && person(snapshot, ids, id);
          return `<div class="line"><div class="row"><strong>${title(id)}</strong><span>${p ? e(p.name) : 'New · ' + e(learner.nickname)}</span></div>
        ${p ? `<small>${e(summary(id, p))} · Profile ${snapshot.books[id][id === 'ganita' ? 'profiles' : 'people'].indexOf(p) + 1}</small>` : ''}</div>`;
        })
        .join('')}
      ${form('connect-now', check('consent', 'All six profiles belong to this learner.') + check('automatic', automaticLessons(), false) + observations() + submit('Connect browser profiles'))}`,
        'connect',
        learner.nickname,
      ),
    );
  }
  function unlink() {
    render(
      'unlink',
      narrow(
        'Disconnect ' + learnerName(learner) + ' from this browser?',
        `<p>This stops automatic lesson and adventure sync for this learner in this browser. It unlinks their six lesson profiles.</p>
        <p>All saved work stays in place. A linked Sun or Moon still belongs to this learner. You can sync that explorer manually or approve automatic sync again.</p>
        <p>Other learners, browsers and mobile apps keep their settings. A transfer already sent may finish.</p>${form('unlink', submit('Disconnect browser'))}`,
      ),
    );
  }
  // Coordinate with both the game and the sync controller. A stale parent
  // prompt cannot authorize a different browser copy after the tab changed.
  async function withLocalAccess(locks,run) {
    if(!locks.length || !win.navigator?.locks?.request)return run();
    const [name,...rest]=locks;
    return win.navigator.locks.request(name,{ifAvailable:true},lock=>{
      if(!lock)throw Error('close_games');
      return withLocalAccess(rest,run);
    });
  }
  function recoveryView(){
    const rows=lessonRecoveries(storage,family,learner);
    if(!rows.length)throw Error('changed');
    recoveryChoice={parent:family,target:learner,local:getLocal(),ids:rows.map(row=>row.id)};
    render('recover-list',narrow('Recover a lesson copy',
      '<p>'+e(learnerName(learner))+' · This creates a separate, unlinked profile on this browser. Current work and online copies stay unchanged. Earlier lesson copies exclude private journal text. Close any open lessons first.</p>'+
      form('recover-lesson','<label>Saved before sync<select required name="copy">'+rows.map(row=>
        '<option value="'+e(row.id)+'">'+e(title(row.subject)+' · '+new Date(row.savedAt).toLocaleString()+' · '+row.summary)+'</option>'
      ).join('')+'</select></label>'+password('password','Confirm your parent password')+check('consent','Save this separate, unlinked copy here.')+submit('Recover a copy'))));
  }
  function remove() {
    render(
      'remove',
      narrow(
        'Delete this learner?',
        `<p class="caution">Deleting ${e(learner.nickname)} removes their online progress in all six subjects. Browser and app profiles stay on each device. This also clears this learner’s private recovery archives here. Recover anything you need first.</p>${form('remove', password('password','Confirm your parent password') + check('consent', 'I understand that the online records cannot be recovered.') + submit('Delete learner', 'danger'))}`,
      ),
    );
  }
  function compareScreen() {
    if (!comparison) throw Error('changed');
    const { rows: values } = comparison;
    const choices = subjects.filter((id) => choicesFor(values[id].state).length);
    const upload = subjects.some((id) => values[id].state === 'browser');
    const download = subjects.some((id) => values[id].state === 'account');
    const notes = choices.some((id) => id !== 'ganita' && choicesFor(values[id].state).includes('push'));
    const different = subjects.some((id) => values[id].state === 'different');
    const stored=subjects.filter(id=>values[id].data && hasWork(id,values[id].data)).length;
    const bulk =
      (upload ? action('all-up', 'Select browser-only work', 'soft') : '') +
      (download ? action('all-down', 'Select account-only work', 'soft') : '');
    const table = `${bulk ? `<div class="buttons">${bulk}${action('clear', 'Clear choices')}</div>` : ''}
      <div>${rows(comparison)}</div>
      ${
        choices.length
          ? `${notes ? check('notes', 'Include private journal words, family stories and sightings in the subjects I save. Leave unchecked to keep this writing here.', false) : ''}
      <div class="buttons">${submit('Review changes')}${action('home', 'Cancel')}</div>`
          : '<p>No changes are needed. Return after completing an activity.</p>'
      }`;
    render(
      'review',
      `${action('home', '← All learners', 'back')}
      ${intro(learner.nickname, 'Review progress', 'Compare the two columns for each subject. Leave a choice unchanged until you know which copy to keep.')}
      <section class="card stack">${different ? '<p class="caution">Matching activity totals can hide different answers, starting levels or notes. Review both devices before replacing work.</p>' : ''}
      <p class="hint">${stored?stored+' of 6 subjects saved online.':'No lessons saved online yet.'} River Fort is checked separately.</p>
      <div class="row"><h2>Six subjects</h2>${action('refresh', 'Refresh copies')}</div>${form('review', table)}
      <p class="hint">A browser backup stays here if you load over existing work. Close other Kautara tabs before applying changes. Sync includes levels, activity dates, scores and maths lab work.</p>
      <div class="buttons">${action('learn', 'Open this learner’s library', 'soft', learner.id)}${action('unlink', 'Disconnect browser', 'link', learner.id)}</div></section>`,
    );
  }
  function preview(formData) {
    const notes = formData.has('notes') && subjects.some((id) => id !== 'ganita' && formData.get(id) === 'push');
    proposal = plan(comparison, Object.fromEntries(formData), notes);
    const { pushes, pulls, replace } = proposal;
    const fields = [];
    if (pushes.length) {
      fields.push(
        `<div class="stack"><h3>Save to account</h3><p>${names(pushes)}</p>${check('consent', 'I agree to save this learner’s selected progress online, including levels, activity dates, scores and maths lab work. Linked devices can access it.')}</div>`,
      );
      if (notes)
        fields.push(
          check(
            'include',
            'I also agree to share journal text, family stories and sightings from these subjects with the account and its linked devices.',
          ),
        );
      else if (pushes.some((x) => x.id !== 'ganita'))
        fields.push(
          '<p class="fine">Private journal words will be left out. Synced entries will record that the activity was completed.</p>',
        );
      if (replace.length)
        fields.push(
          `<p class="caution">This will replace the online progress for ${names(replace)}. A recovery copy will stay on this browser. If the online copy includes private writing, load it here first.</p>` +
            password('password','Confirm your parent password') +
            check('replace', 'I have checked the online copies and agree to replace them.'),
        );
    }
    if (pulls.length)
      fields.push(`<div class="stack"><h3>Load into this browser</h3><p>${names(pulls)}</p>
      <p>Anyone using this browser can see the downloaded work. Earlier browser work will remain in separate local profiles marked “backup”.</p>
      ${check('download', 'I agree to store the selected account progress here.')}</div>`);
    render(
      'preview',
      narrow(
        'Check your changes',
        form('apply', fields.join('') + submit('Apply selected changes')),
        'compare',
        learner.nickname,
      ),
    );
  }
  function showIssue(err) {
    const code = err?.message;
    const recovering = screen === 'reset';
    if (['unauthorized', 'session_changed', 'learners_changed', 'learner_not_found'].includes(code)) {
      if (code === 'unauthorized') client.clear();
      signIn();
    } else if (code === 'invalid_link') {
      token = null;
      signIn();
    } else if ((screen === 'preview' && proposal) ||
      (['explorers', 'adventure-confirm'].includes(screen) && code !== 'consent_required')) {
      household();
    }
    let explanation = Object.hasOwn(errors, code)
      ? errors[code]
      : err?.name === 'QuotaExceededError' || err?.name === 'SecurityError'
        ? errors.storage
        : errors.unavailable;
    if (code === 'forbidden' && doc.getElementById('internal-test'))
      explanation = 'The account trial is limited to the project owner. You can still learn without signing in.';
    if (err?.sent)
      explanation =
        err.sent +
        (err.sent === 1 ? ' subject was' : ' subjects were') +
        ' saved before this stopped. Review each subject. ' +
        explanation;
    if (recovering && ['invalid_password', 'unauthorized', 'invalid_link', 'unavailable'].includes(code))
      explanation += ' If the recovery link no longer works, request a fresh one.';
    message(explanation, true);
  }
  async function handle(cmd, id = '', data = null) {
    if (busy) return;
    if (cmd === 'privacy' && doc.getElementById('privacy-dialog')?.showModal) {
      const dialog = doc.getElementById('privacy-dialog');
      doc.getElementById('privacy-body').innerHTML = privacyText;
      dialog.showModal();
      dialog.scrollTop = 0;
      doc.getElementById('privacy-title').focus({ preventScroll: true });
      return;
    }
    const requestEpoch=++generation;
    busy = true;
    clearMessages();
    view.setAttribute('aria-busy', 'true');
    logout.disabled = true;
    const old = view.querySelectorAll('button:not(:disabled)');
    for (const button of old) button.disabled = true;
    try {
      const field = (k) => String(data?.get(k) || '');
      const post = client.request;
      if (data && ['login', 'signup', 'password', 'reset', 'delete','remove','recover-lesson','pair'].includes(cmd)) {
        for (const name of cmd === 'password' ? ['currentPassword', 'password'] : ['password']) {
          const { error } = passwordStats(field(name));
          if (error) throw Error(error);
        }
        if (cmd === 'password' && field('password') === field('currentPassword')) throw Error('same_password');
      }
      const agree = () => {
        if (!data?.has('consent')) throw Error('consent_required');
      };
      if (id !== '' && cmd !== 'group') {
        learner = family?.learners.find((x) => x.id === id);
        if (!learner) throw Error('learners_changed');
      }
      if (!data) {
        switch (cmd) {
          case 'login':
            if (screen === 'reset') {
              await post('/logout', {});
            }
            return signIn();
          case 'signup':
            return signup();
          case 'forgot':
            if (screen === 'reset') await post('/logout', {});
            return forgot();
          case 'privacy':
            if (screen !== 'privacy') privacyReturn = screen;
            return render('privacy', narrow('Account privacy', privacyText, 'back', 'For parents'));
          case 'back':
            if (token) return confirmLink(token);
            if (privacyReturn === 'reset') return reset();
            if (privacyReturn === 'signup') return signup();
            if (privacyReturn === 'forgot') return forgot();
            return family ? household() : signIn();
          case 'logout':
            try {
              await post('/logout', {});
            } catch (err) {
              if (!client.cross) throw err;
              client.clear();
              code = '';
              signIn();
              message('Signed out in this tab. The service could not confirm session expiry.', true);
              return;
            }
            code = '';
            signIn();
            return message('Signed out. Names and progress remain on this browser. Use Browser saves to review or remove local copies.');
          case 'home':
            return household();
          case 'settings':
            return settings();
          case 'change':
            return change();
          case 'erase':
            return erase();
          case 'pair':
            return pair();
          case 'dismiss-pair':
            code = '';
            return household();
          case 'revoke':
            return revoke();
          case 'new':
            learner = null;
            return edit();
          case 'edit':
            edit();
            if (learner) childProgress(learner);
            return;
          case 'download-data':
            return await downloadData();
          case 'connect':
            return connectView();
          case 'fresh':
            return confirmProfiles(Object.fromEntries(subjects.map((x) => [x, null])));
          case 'group':
            return confirmProfiles(groups(snapshot)[Number(id)]);
          case 'unlink':
            return unlink();
          case 'recover-list': return recoveryView();
          case 'remove':
            return remove();
          case 'report':
          case 'report-previous':
          case 'report-week':
          case 'report-month':{
            const type=cmd==='report-week'?'week':cmd==='report-month'?'month':period(learner)
            if(cmd==='report-week'||cmd==='report-month')try{storage.setItem(rhythm(learner),type)}catch{}
            return await report(type,cmd==='report-previous'?1:0)
          }
          case 'print-report':if(screen==='report')win.print();return
          case 'choose-trail':return await chooseTrail();
          case 'stop-trail':{
            Stars.stop(storage,family,learner);
            for(const k of ['adventure','lessons'])stopAuto(storage,family,learner,k);
            household();return message('Automatic sync stopped for this child in this browser. Both copies are kept.');
          }
          case 'trail-map':
          case 'trail-fort':{
            const t=Stars.slotFor(storage,family,learner)
            await client.check(family)
            Stars.select(storage,family,learner,t)
            if(cmd==='trail-fort'){
              storage.setItem('sutra.chime.v1.selected',Stars.names[t].toLowerCase())
              win.location.assign('./adventure.html?trail='+t)
            }else win.location.assign('./index.html?trail='+t+'#worlds')
            return
          }
          case 'learn': {
            await client.check(family);
            const link = linked(snapshot, family.id, learner.id);
            if (!link) throw Error('changed');
            activate(storage, snapshot, link);
            win.location.assign('./library.html');
            return;
          }
          case 'adventure':
            adventure = await reviewAdventure(client, storage, family, learner);
            return chooseExplorer();
          case 'explorer-0':
          case 'explorer-1':
            return previewExplorer(cmd === 'explorer-0' ? 0 : 1);
          case 'back-explorers':
            if (screen !== 'adventure-confirm' || !adventure) throw Error('changed_adventure');
            return chooseExplorer();
          case 'stop-adventure':
          case 'stop-lessons': {
            if(cmd==='stop-adventure'){
              const t=Stars.slotFor(storage,family,learner)
              if(t!==undefined)storage.setItem(Stars.trailKey(t),JSON.stringify({...Stars.grant(storage,t),river:false}))
            }
            stopAuto(storage,family,learner,cmd==='stop-lessons'?'lessons':'adventure');
            household();
            return message((cmd==='stop-lessons' ? 'Automatic lesson sync' : 'Automatic adventure sync') +
              ' is off for this learner in this browser. Other sync settings and saved work are unchanged.');
          }
          case 'auto-lessons': {
            const link = linked(snapshot,family.id,learner.id);
            if(!link) throw Error('changed');
            const rows = subjects.map(subject => '<div class="line">' + title(subject) +
              ' · ' + e(person(snapshot,link,subject).name) + '</div>').join('');
            return render('auto-lessons',narrow('Keep lessons in sync',rows +
              form('auto-lessons',check('consent',automaticLessons())+observations()+submit('Turn on automatic lesson sync')),
              'home',learnerName(learner)));
          }
          case 'review':
          case 'refresh':
            snapshot = getLocal();
            comparison = await review(client, storage, snapshot, family, learner);
            return compareScreen();
          case 'compare':
            return compareScreen();
          case 'all-up':
          case 'all-down':
          case 'clear': {
            for (const select of view.querySelectorAll('select')) {
              const state = comparison.rows[select.name].state;
              if (cmd === 'clear') select.value = 'hold';
              if (cmd === 'all-up' && state === 'browser') select.value = 'push';
              if (cmd === 'all-down' && state === 'account') select.value = 'pull';
            }
            return;
          }
        }
      }
      if (cmd === 'login')
        return dashboard(await post('/login', { email: field('email').trim(), password: field('password') }));
      if (cmd === 'signup' || cmd === 'forgot') {
        const body = { email: field('email').trim() };
        if (cmd === 'signup') {
          agree();
          Object.assign(body, { name: field('name').trim(), password: field('password'), consent: true });
        }
        if (!(await post('/' + cmd, body)).checkEmail) throw Error('unavailable');
        return mailbox(cmd);
      }
      if (cmd === 'confirm') {
        if (!token) throw Error('invalid_link');
        const result = await post('/confirm', token);
        token = null;
        return result.reset ? reset() : dashboard(result);
      }
      if (cmd === 'password' || cmd === 'reset') {
        const password = field('password');
        if (field('repeat') !== password) throw Error('mismatch');
        const body = { password };
        if (cmd === 'password') {
          await client.check(family);
          body.currentPassword = field('currentPassword');
        }
        await post('/' + cmd, body);
        signIn();
        return message('Password saved. Sign in with the new password.');
      }
      if (!family) throw Error('unauthorized');
      if (cmd === 'import') {
        agree();
        const story = localStory();
        if (screen !== 'import' || !story) throw Error('changed_adventure');
        learner = await importedLearner({ nickname: field('nickname').trim(), band: field('band') });
        const found = await reviewAdventure(client, storage, family, learner);
        await applyAdventure(client, storage, found, story.index, true);
        importTry = null;
        const name = learner.nickname;
        household();
        return message('Story saved to ' + name + '.');
      }
      if(cmd==='approve-trail'){
        agree()
        const r=starReview,t=Number(field('trail'))
        const safe=()=>{if(!r||r.parent!==family||r.kid!==learner||generation!==requestEpoch||screen!=='trail-review'||!['0','1'].includes(field('trail'))||r.grants[t]!==storage.getItem(Stars.trailKey(t))||r.local[t]!==JSON.stringify(Stars.collect(storage,t)))throw Error('changed')}
        safe()
        const check=await post('/parent/check',{password:field('password')})
        safe()
        if(!check.verified||check.familyId!==family.id)throw Error('changed')
        const opt=r.river.options[t]
        if(!opt.next&&opt.disabled!=='No shared adventure here or online yet')throw Error('changed')
        await withLocalAccess(['sutra.parent.auto','sutra.play.lessons','sutra.play.adventure','sutra.stars.write'],async()=>{
          safe();fresh(storage,snapshot)
          if(Stars.slotFor(storage,family,learner)!==undefined&&Stars.slotFor(storage,family,learner)!==t)throw Error('changed')
          if(storage.getItem('sutra.chime.v1.'+Stars.names[t].toLowerCase())!==r.river.original[t])throw Error('changed')
          if(!r.paired)snapshot=connect(storage,snapshot,family.id,learner,Object.fromEntries(subjects.map(w=>[w,null])))
          if(!autoSettings(storage,family,learner).lessons)enableLessons(storage,family,learner,snapshot)
          Stars.approve(storage,family,learner,t,true)
        })
        const who=learner.id
        starReview=null;household()
        message('Approved. Use '+Stars.names[t]+' for this child. Repeat for the other learner.')
        return catchUp(who)
      }
      if (cmd === 'auto-lessons') {
        agree();
        if (screen !== 'auto-lessons' || !learner) throw Error('changed');
        await client.check(family);
        enableLessons(storage,family,learner,snapshot,{observations:data.has('observations')});
        const id = learner.id;
        household();
        message('Automatic lesson sync is on.');
        return catchUp(id,'lessons');
      }
      if (cmd === 'sync-adventure') {
        agree();
        if (screen !== 'adventure-confirm' || !adventure ||
            family !== adventure.family || learner !== adventure.learner) throw Error('changed_adventure');
        const result = await applyAdventure(client, storage, adventure, explorer, true);
        if (!adventure.options[explorer].linked) stopAuto(storage,family,learner,'adventure');
        if (data.has('automatic')) enableAdventure(storage,family,learner,adventure,explorer);
        const auto = autoSettings(storage,family,learner).adventure;
        const slot = explorers[explorer];
        const name = learnerName(learner);
        render('adventure-done', narrow('Adventure synced',
          '<p>' + e(name) + ' can continue as ' + slot + ' in this browser. ' +
          (result.selected ? '' : 'Choose ' + slot + ' before playing. ') +
          (auto ? 'Automatic adventure sync is on for this explorer while signed in. Open the parent account to catch up after offline play.' :
            'To move the latest progress, sync after play and again on the next device.') + ' Repeat for the other child.</p>' +
          '<a class="primary" href="./adventure.html">Open the adventure</a>' +
          action('home', 'All learners', 'link'), 'home', 'The Thirteenth Chime'));
        adventure = null;
        return;
      }
      if (cmd === 'review') return preview(data);
      if (cmd === 'apply') {
        if (!proposal || proposal.view !== comparison) throw Error('changed');
        if (proposal.pulls.length && !data.has('download')) throw Error('consent_required');
        if(proposal.replace.length){
          const parent=family,selected=proposal;
          if(!data.has('replace') || !data.has('consent'))throw Error('consent_required');
          const checked=await post('/parent/check',{password:field('password')});
          if(screen!=='preview'||!checked?.verified||checked.familyId!==parent.id||family!==parent||
             requestEpoch!==generation ||selected!==proposal)throw Error('changed');
          preserveDisagreement(storage,proposal.view,proposal.replace);
        }
        const result = await applyPlan(client, storage, proposal, {
          progress: data.has('consent'),
          notes: data.has('include'),
          replace: data.has('replace'),
          download: data.has('download'),
        });
        household();
        return message(
          'Progress updated. ' +
            result.sent +
            ' saved to the account and ' +
            result.received +
            ' loaded here.' +
            (result.backups.length
              ? ' Earlier browser work is saved in backup profiles for ' + names(result.backups) + '.'
              : ''),
        );
      }
      if (cmd === 'connect') {
        const selected = {};
        for (const subject of subjects) {
          const value = field(subject);
          if (value === 'fresh') selected[subject] = null;
          else if (/^\d+$/.test(value) && available(snapshot, subject)[Number(value)])
            selected[subject] = available(snapshot, subject)[Number(value)].id;
          else throw Error('choose_profiles');
        }
        return confirmProfiles(selected);
      }
      await client.check(family);
      if (cmd === 'connect-now') {
        if(data.has('observations')&&!data.has('automatic'))throw Error('missing_auto');
        agree();
        if (screen !== 'confirm-profiles' || !selected) throw Error('changed');
        stopAuto(storage,family,learner,'lessons');
        snapshot = connect(storage, snapshot, family.id, learner, selected);
        const id = learner.id;
        if (data.has('automatic')) enableLessons(storage,family,learner,snapshot,{observations:data.has('observations')});
        selected = null;
        household();
        if (data.has('automatic')) {
          message('Connected. Automatic lesson sync is on.');
          return catchUp(id,'lessons');
        }
        return message('Profiles connected. Use Review progress to choose what to copy.');
      }
      if (cmd === 'unlink') {
        // Withdraw both permissions before editing the lesson bindings. A stale
        // profile or failed storage write must never reinstate an approval.
        Stars.stop(storage,family,learner);let stopped = true;
        for (const kind of ['lessons', 'adventure']) {
          try { stopAuto(storage, family, learner, kind); }
          catch { stopped = false; }
        }
        if (!stopped) {
          household();
          return message('Could not confirm both sync settings. Sign out of all Kautara tabs in this browser and check browser storage before retrying.', true);
        }
        try {
          snapshot = disconnect(storage, snapshot, family.id, learner.id);
        } catch {
          household();
          return message('Automatic lesson and adventure sync are off. Check the lesson profiles and try Disconnect browser again to finish unlinking them.', true);
        }
        household();
        return message('Lesson profiles disconnected. Automatic lesson and adventure sync are off for this learner in this browser. Saved work and explorer ownership are unchanged.');
      }
      if (cmd === 'pair') {
        agree();
        const entered = codeFor(field('code')), parent=family;
        const samePrompt=()=>!id && !!parent && family===parent && screen==='pair' && requestEpoch===generation;
        if(!samePrompt())throw Error('changed');
        const checkResult=await post('/parent/check',{password:field('password')});
        if(!samePrompt() || !checkResult?.verified || checkResult.familyId!==parent.id)throw Error('changed');
        if (!(await post('/pair/approve', { code: entered })).approved) throw Error('invalid_pair');
        code = '';
        household();
        return message(
          'Approved. Return to the app to finish linking.' +
            (family.learners.length ? '' : ' Add a learner here to sync their work.'),
        );
      }
      if (cmd === 'revoke') {
        await post('/pair/revoke', {});
        household();
        return message('Disconnected all linked mobile apps.');
      }
      if (cmd === 'rename') {
        family = (await post('/rename', { name: field('name').trim() })).family;
        household();
        return message('Family name saved.');
      }
      if (cmd === 'learner') {
        const details = { nickname: field('nickname').trim(), band: field('band') };
        const editing = !!learner;
        if(family.learners.some(l=>l.id!==learner?.id && cleanName(l.nickname)===cleanName(details.nickname)))throw Error('duplicate');
        if (editing) details.id = learner.id;
        family = (await post('/learners', details)).family;
        household();
        return message(
          editing
            ? 'Account details updated. Local profiles keep their own settings.'
            : 'Learner added. Choose Set up family sync on their card.',
        );
      }
      if(cmd==='recover-lesson'){
        agree();
        const selected=field('copy'),choice=recoveryChoice,epoch=requestEpoch;
        const valid=()=>!id && screen==='recover-list' && choice && choice===recoveryChoice
          && family===choice.parent && learner===choice.target && epoch===generation
          && choice.ids.includes(selected);
        if(!valid())throw Error('changed');
        fresh(storage,choice.local);
        const checkResult=await post('/parent/check',{password:field('password')});
        if(!valid()||!checkResult?.verified||checkResult.familyId!==family.id)throw Error('changed');
        await withLocalAccess(['sutra.parent.auto','sutra.play.lessons'],async()=>{
          await client.check(choice.parent);
          if(!valid())throw Error('changed');
          fresh(storage,choice.local);
          snapshot=recoverLesson(storage,choice.parent,choice.target,selected);
        });
        recoveryChoice=null;
        household();
        return message('A separate local profile is ready. Your current learner and online copy are unchanged.');
      }
      if (cmd === 'remove' || cmd === 'delete') {
        agree();
        const parent=family,target=learner,epoch=requestEpoch,whole=cmd==='delete';
        const valid=()=>!id && parent && parent===family && target===learner && epoch===generation
          && (whole ? screen==='erase' : screen==='remove' && target);
        if(!valid())throw Error('changed');
        let cleanup=false,result;
        await withLocalAccess(['sutra.parent.auto','sutra.play.lessons','sutra.play.adventure','sutra.chime.sync'],async()=>{
          await client.check(parent);
          if(!valid())throw Error('changed');
          result=await post(
            whole ? '/delete' : '/learners/delete',
            whole ? {password:field('password')} : {id:target.id,password:field('password')},
          );
          // Server deletion succeeded. Attempt every independent cleanup even
          // when a damaged browser record prevents one of them from finishing.
          const clear=async fn=>{try{await fn()}catch{cleanup=true}};
          for(const person of whole ? parent.learners : [target]){
            await clear(()=>storage.removeItem(rhythm(person)));await clear(()=>Stars.stop(storage,parent,person,true));await clear(()=>stopAuto(storage,parent,person,'lessons'));
            await clear(()=>stopAuto(storage,parent,person,'adventure'));
            await clear(()=>unlinkAdventure(storage,parent,person));
            await clear(()=>removeLessonRecoveries(storage,parent,person));
            await clear(()=>removeAdventureRecoveries(storage,parent,person));
            await clear(()=>storage.removeItem('sutra.archived.lessons.v1.'+parent.id+'.'+person.id));
          }
          if(whole)await clear(()=>removeAdventureRecoveries(storage,parent,null));
          await clear(()=>disconnect(storage,getLocal(),parent.id,whole ? null : target.id));
        });
        recoveryChoice=null;
        if (cmd === 'delete') {
          code = '';
          signIn();
        } else {
          family = result.family;
          household();
        }
        return message(
          (cmd === 'delete' ? 'Account' : 'Learner') +
            ' deleted. Local work remains here. Manage local copies from Family saves.' +
            (cleanup ? ' Some local links or recovery records could not be cleared.' : ''),
          cleanup,
        );
      }
      throw Error('invalid_request');
    } catch (err) {
      showIssue(err);
    } finally {
      busy = false;
      view.setAttribute('aria-busy', 'false');
      logout.disabled = false;
      for (const b of old) b.disabled = false;
    }
  }
  async function protectedAction(cmd,id='',payload){
    const mutates=payload?['import','auto-lessons','sync-adventure','apply','connect','connect-now','unlink','revoke','rename','learner'].includes(cmd):['stop-trail','stop-adventure','stop-lessons','download-data'].includes(cmd)
    if(!family||!mutates)return handle(cmd,id,payload)
    const dialog=doc.getElementById('parent-confirm')
    if(!dialog||dialog.open||busy)return
    const field=dialog.querySelector('input'),error=dialog.querySelector('p')
    const parent=family,kid=learner,epoch=generation
    field.value='';error.textContent='Confirm this change with your parent password.'
    dialog.showModal()
    field.focus()
    dialog.onclose=()=>{field.value='';dialog.onsubmit=null}
    dialog.onsubmit=async ev=>{
      ev.preventDefault()
      const key=field.value;field.value=''
      if(!key)return
      const valid=()=>dialog.open&&family===parent&&kid===learner&&generation===epoch
      try{
        const result=await client.request('/parent/check',{password:key})
        if(!valid()||!result.verified||result.familyId!==parent.id)throw Error()
        dialog.close()
        return handle(cmd,id,payload)
      }catch{error.textContent='Could not confirm. Check your password and connection, then try again.'}
    }
  }
  doc.addEventListener('click', (event) => {
    if (event.target.closest?.('[data-close-privacy]')) {
      doc.getElementById('privacy-dialog').close();
      return;
    }
    const reveal = event.target.closest?.('button[data-reveal]');
    if (reveal) {
      const field = doc.getElementById(reveal.dataset.reveal);
      const show = field.type === 'password';
      field.type = show ? 'text' : 'password';
      reveal.textContent = show ? 'Hide' : 'Show';
      reveal.setAttribute('aria-label', reveal.textContent + ' ' + field.labels[0].textContent.toLowerCase());
      return;
    }
    const button = event.target.closest?.('button[data-action]');
    if (button) {
      event.preventDefault();
      void protectedAction(button.dataset.action, button.dataset.id);
    }
  });
  doc.addEventListener('input', (event) => {
    const field = event.target;
    if (!field.id?.startsWith('secret-')) return;
    const { bytes, characters } = passwordStats(field.value);
    const tooLong = bytes > 72;
    field.setAttribute('aria-invalid', String(tooLong));
    if (field.name === 'password') {
      const count = doc.getElementById('password-count');
      if (count) {
        count.hidden = !field.value;
        count.textContent =
          characters +
          (characters === 1 ? ' character' : ' characters') +
          ' · ' +
          bytes +
          ' of 72 bytes' +
          (tooLong ? ' · Shorten this password' : '');
        count.classList.toggle('too-long', tooLong);
      }
    }
  });
  doc.addEventListener('submit', (event) => {
    event.preventDefault();
    const f = event.target;
    if (f.dataset.form) {
      const payload=new FormData(f);
      if (['approve-trail','recover-lesson','remove','delete','pair','apply'].includes(f.dataset.form)) {
        const password=f.querySelector?.('[name="password"]');
        if(password)password.value='';
      }
      void protectedAction(f.dataset.form, '', payload);
    }
  });
  win.addEventListener('online',()=>{if(!busy)void catchUp()});
  win.addEventListener('focus',()=>{if(!busy)void catchUp()});
  win.addEventListener('pagehide',()=>{generation++});
  win.addEventListener('storage', (event) => {
    if (family && event.key?.startsWith(prefix) && !event.key.startsWith(prefix+'base.') && !busy && screen==='home') {
      generation++;
      household();
      return;
    }
    if (family && explorerKey(event.key) && !busy && ['explorers', 'adventure-confirm'].includes(screen)) {
      household();
      message(errors.changed_adventure, true);
      return;
    }
    if (
      family &&
      belongsToLibrary(event.key) &&
      !busy &&
      ['confirm-profiles', 'review', 'connect', 'preview', 'home'].includes(screen)
    ) {
      household();
      message('Browser work changed in another tab. Check the learner and review again.', true);
    }
  });
  win.addEventListener('pageshow', (event) => {
    if (event.persisted) win.location.reload();
  });
  async function initialise() {
    try {
      const link = startLink(win.location, win.history);
      if (link.params) return confirmLink(link.params);
      code = link.code || '';
      if (link.action === 'privacy')
        return render('privacy', narrow('Account privacy', privacyText, 'back', 'For parents'));
      const data = await client.request('/me');
      if (data.family) {
        family = data.family;
        if (link.action === 'pair') pair();
        else {household(); await catchUp()}
      } else if (link.action === 'signup') signup();
      else if (link.action === 'forgot') forgot();
      else signIn();
    } catch (err) {
      signIn();
      showIssue(err);
    } finally {
      view.setAttribute('aria-busy', 'false');
    }
  }
  return { initialise, handle, screen: () => screen };
}
if (typeof document !== 'undefined') {
  const safeStorage = (type) => {
    try {
      return window[type];
    } catch {
      return null;
    }
  };
  try {
    const client = createClient({
      origin: document.querySelector('meta[name="sutra-api-origin"]').content,
      web: location.origin,
      send: window.fetch.bind(window),
      session: safeStorage('sessionStorage'),
    });
    mount(window, document, client, safeStorage('localStorage')).initialise();
  } catch {
    document.getElementById('initial').textContent = errors.insecure;
    document.getElementById('view').setAttribute('aria-busy', 'false');
  }
}
