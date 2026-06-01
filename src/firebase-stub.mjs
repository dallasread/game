// A local, backend-free stand-in for the slice of the Firebase web SDK this
// app actually uses (initializeApp, anonymous auth, and the realtime database
// ref/set/once/on/off/remove surface). The real project was shut down, so this
// keeps the game playable with no server: the database tree is held as JSON in
// a key/value backend (localStorage in the browser, in-memory elsewhere).

const STORE_KEY = 'game:store';
const UID_KEY = 'game:uid';

function memoryBackend() {
  const data = {};
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); }
  };
}

function pathParts(path) {
  return String(path).split('/').filter(Boolean);
}

function getPath(root, path) {
  let node = root;
  for (const part of pathParts(path)) {
    if (node == null) return null;
    node = node[part];
  }
  return node === undefined ? null : node;
}

function setPath(root, path, value) {
  const parts = pathParts(path);
  let node = root;
  for (let i = 0; i < parts.length - 1; i++) {
    if (typeof node[parts[i]] !== 'object' || node[parts[i]] === null) {
      node[parts[i]] = {};
    }
    node = node[parts[i]];
  }
  node[parts[parts.length - 1]] = value;
}

function removePath(root, path) {
  const parts = pathParts(path);
  let node = root;
  for (let i = 0; i < parts.length - 1; i++) {
    if (node == null) return;
    node = node[parts[i]];
  }
  if (node) delete node[parts[parts.length - 1]];
}

// A 'value' listener fires when its own location, an ancestor, or a descendant
// changes — i.e. whenever the two paths share their full common prefix.
function overlaps(a, b) {
  const pa = pathParts(a);
  const pb = pathParts(b);
  const len = Math.min(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    if (pa[i] !== pb[i]) return false;
  }
  return true;
}

export function createFirebase(backend) {
  const store = backend ||
    (typeof localStorage !== 'undefined' ? localStorage : memoryBackend());

  let root;
  try {
    root = JSON.parse(store.getItem(STORE_KEY)) || {};
  } catch (e) {
    root = {};
  }

  const listeners = [];

  function persist() {
    store.setItem(STORE_KEY, JSON.stringify(root));
  }

  function snapshot(path) {
    return { val: () => getPath(root, path) };
  }

  function notify(changedPath) {
    listeners.forEach((l) => {
      if (l.event === 'value' && overlaps(l.path, changedPath)) {
        l.cb(snapshot(l.path));
      }
    });
  }

  function ref(path) {
    return {
      set(value) {
        setPath(root, path, value);
        persist();
        notify(path);
        return Promise.resolve();
      },
      remove() {
        removePath(root, path);
        persist();
        notify(path);
        return Promise.resolve();
      },
      once() {
        return Promise.resolve(snapshot(path));
      },
      on(event, cb) {
        listeners.push({ path, event, cb });
        cb(snapshot(path));
        return cb;
      },
      off(event, cb) {
        for (let i = listeners.length - 1; i >= 0; i--) {
          if (listeners[i].event === event && listeners[i].cb === cb) {
            listeners.splice(i, 1);
          }
        }
      }
    };
  }

  function uid() {
    let id = store.getItem(UID_KEY);
    if (!id) {
      id = 'anon-' + Math.random().toString(36).slice(2);
      store.setItem(UID_KEY, id);
    }
    return id;
  }

  const app = {
    database: () => ({ ref }),
    auth: () => ({
      setPersistence: () => Promise.resolve(),
      signInAnonymously: () => Promise.resolve({ user: { uid: uid() } })
    })
  };

  return {
    initializeApp: () => app,
    auth: { Auth: { Persistence: { LOCAL: 'local' } } }
  };
}

const firebase = createFirebase();

export default firebase;
