const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const validToken = (s) => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s);
export function codeFor(text = '') {
  const code = text
    .trim()
    .toUpperCase()
    .replace(/^([0-9A-Z]{5})-([0-9A-Z]{5})$/, '$1$2');
  if (!/^[A-Z0-9]{10}$/.test(code)) throw Error('invalid_pair');
  return code;
}
export function startLink(loc, history) {
  const u = new URL(loc.href);
  const query = u.searchParams,
    fragment = new URLSearchParams(u.hash.slice(1));
  const action = ['#signup', '#forgot', '#privacy', '#signin', '#pair'].includes(u.hash) ? u.hash.slice(1) : '';
  if (u.search || u.hash) history.replaceState(null, '', u.pathname);
  // Only accept one complete proof. A stale or truncated email link must never
  // silently fall through to a different family's existing browser session.
  const keys = ['code', 'flow', 'token_hash', 'type', 'pair'];
  const locations = [query, fragment];
  const proofs = locations.filter((p) => keys.some((k) => p.has(k)));
  const unsupported = ['access_token', 'refresh_token', 'error', 'error_code', 'error_description', 'token'];
  if (locations.some((p) => unsupported.some((k) => p.has(k))) || proofs.length > 1 || (proofs.length && action))
    throw Error('invalid_link');
  const [params] = proofs;
  if (!params) return { action };
  const fields = keys.filter((k) => params.has(k));
  if (fields.some((k) => params.getAll(k).length !== 1)) throw Error('invalid_link');
  if (params.has('pair') && fields.length === 1) return { action: 'pair', code: codeFor(params.get('pair')) };
  if (fields.length !== 2) throw Error('invalid_link');
  if (params.has('code') && params.has('flow')) {
    const code = params.get('code'),
      flow = params.get('flow');
    if (!/^[A-Za-z0-9_-]{20,256}$/.test(code) || !/^[01][a-f0-9]{63}$/.test(flow)) throw Error('invalid_link');
    return { action: 'confirm', params: { code, flow } };
  }
  if (params.has('token_hash') && params.has('type')) {
    const tokenHash = params.get('token_hash'),
      type = params.get('type');
    if (!['signup', 'recovery'].includes(type) || !/^[A-Za-z0-9_-]{20,256}$/.test(tokenHash || ''))
      throw Error('invalid_link');
    return { action: 'confirm', params: { tokenHash, type } };
  }
  throw Error('invalid_link');
}
export function originFor(config, web) {
  const target = new URL(config || web);
  if (
    target.protocol !== 'https:' &&
    !(target.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(target.hostname))
  )
    throw Error('insecure');
  if (
    target.origin !== web &&
    (!config || (target.protocol !== 'https:' && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(web)))
  )
    throw Error('insecure');
  if (target.username || target.password || target.pathname !== '/' || target.search || target.hash)
    throw Error('insecure');
  return target.origin;
}
function familyOf(f) {
  if (
    !f ||
    !uuid.test(f.id) ||
    typeof f.email !== 'string' ||
    typeof f.name !== 'string' ||
    !Array.isArray(f.learners) ||
    new Set(f.learners.map((x) => x.id)).size !== f.learners.length ||
    !f.learners.every(
      (l) =>
        l && uuid.test(l.id) && typeof l.nickname === 'string' && ['ankur', 'jigyasu', 'khojkar'].includes(l.band),
    )
  )
    throw Error('unavailable');
  return f;
}
export function createClient({ origin, web, send, session }) {
  const api = originFor(origin, web),
    cross = api !== web;
  const slot = 'sutra.parent.session.v1.' + api;
  let token = '';
  if (cross)
    try {
      const saved = session?.getItem(slot);
      if (validToken(saved)) token = saved;
    } catch {}
  function clear() {
    token = '';
    if (cross)
      try {
        session?.removeItem(slot);
      } catch {}
  }
  async function request(path, body, method = body === undefined ? 'GET' : 'POST') {
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 20000);
    const headers = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (cross && token && !['/login', '/forgot', '/confirm', '/signup'].includes(path))
      headers.Authorization = 'Bearer ' + token;
    let response, data;
    try {
      response = await send(api + '/api/v1' + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: cross ? 'omit' : 'same-origin',
        cache: 'no-store',
        redirect: 'error',
        referrerPolicy: 'strict-origin',
        signal: controller.signal,
      });
      if (!response.headers.get('Content-Type')?.includes('application/json')) throw Error('unavailable');
      data = await response.json();
    } catch (e) {
      throw Error(e.message === 'unavailable' ? 'unavailable' : 'network');
    } finally {
      clearTimeout(timer);
    }
    if (!response.ok || data?.error) {
      if (data?.error === 'unauthorized') clear();
      throw Error(typeof data?.error === 'string' ? data.error : 'unavailable');
    }
    if (!data || typeof data !== 'object') throw Error('unavailable');
    if (path === '/confirm' || path === '/login' || path === '/refresh') {
      if (cross && !validToken(data.token)) throw Error('unavailable');
      clear();
      if (cross) {
        token = data.token;
        if (!data.reset)
          try {
            session?.setItem(slot, token);
          } catch {}
      }
    }
    if ((path === '/me' && data.family === null) || ['/logout', '/reset', '/password', '/delete'].includes(path))
      clear();
    if (data.family != null) familyOf(data.family);
    return data;
  }
  async function check(expected) {
    const current = (await request('/me')).family;
    if (!current) throw Error('unauthorized');
    if (expected.id !== current.id) throw Error('session_changed');
    if (JSON.stringify(current.learners) !== JSON.stringify(expected.learners)) throw Error('learners_changed');
    return current;
  }
  return { request, check, clear, cross };
}
