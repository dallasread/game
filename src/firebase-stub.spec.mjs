import assert from 'assert';
import { createFirebase } from './firebase-stub.mjs';

// Fresh in-memory backend per case so state never leaks between assertions.
function backend() {
  const data = {};
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); }
  };
}

function db() {
  return createFirebase(backend()).initializeApp().database();
}

// Reading an unwritten path yields null (so callers fall back to a default).
{
  const snap = await db().ref('maps/readton').once('value');
  assert.strictEqual(snap.val(), null);
}

// set then once round-trips the stored value.
{
  const d = db();
  await d.ref('maps/readton').set({ title: 'Readton' });
  const snap = await d.ref('maps/readton').once('value');
  assert.deepStrictEqual(snap.val(), { title: 'Readton' });
}

// on('value') fires immediately and again when a descendant changes.
{
  const d = db();
  await d.ref('maps/readton').set({ blocks: {} });
  const seen = [];
  d.ref('maps/readton').on('value', (s) => seen.push(s.val()));
  assert.strictEqual(seen.length, 1);
  await d.ref('maps/readton/blocks/u1').set({ x: 1 });
  assert.strictEqual(seen.length, 2);
  assert.deepStrictEqual(seen[1].blocks.u1, { x: 1 });
}

// remove deletes a child without disturbing its siblings' container.
{
  const d = db();
  await d.ref('maps/m/blocks/a').set({ x: 1 });
  await d.ref('maps/m/blocks/a').remove();
  const snap = await d.ref('maps/m/blocks').once('value');
  assert.deepStrictEqual(snap.val(), {});
}

// off stops a listener from receiving further notifications.
{
  const d = db();
  await d.ref('maps/m').set({});
  let count = 0;
  const cb = () => { count += 1; };
  d.ref('maps/m').on('value', cb); // immediate fire -> count 1
  d.ref('maps/m').off('value', cb);
  await d.ref('maps/m/x').set(1);
  assert.strictEqual(count, 1);
}

// Auth: the persistence enum exists and anonymous sign-in is stable.
{
  const lib = createFirebase(backend());
  assert.strictEqual(lib.auth.Auth.Persistence.LOCAL, 'local');
  const fb = lib.initializeApp();
  await fb.auth().setPersistence(lib.auth.Auth.Persistence.LOCAL);
  const a = await fb.auth().signInAnonymously();
  const b = await fb.auth().signInAnonymously();
  assert.ok(a.user.uid);
  assert.strictEqual(a.user.uid, b.user.uid);
}

console.log('firebase-stub: all assertions passed');
