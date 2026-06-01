# game

A tile-based exploration game built with Vue 3 + Vite, deployed to GitHub Pages
at https://dallasread.github.io/game/.

## Project setup
```
yarn install
```

### Develop (hot-reload dev server)
```
yarn dev
```

### Build for production
```
yarn build
```

### Preview the production build locally
```
yarn preview
```

### Tests
```
yarn test
```
Runs the `firebase-stub` and `state-merge` specs (plain Node, no test framework).

### Data backend
There is **no live backend**. `src/firebase-stub.mjs` is a local stand-in for the
slice of the Firebase SDK the app uses; it stores the game state in the browser's
`localStorage`, so the game runs with no server and edits persist across reloads.
Multiplayer sync is not available with the stub.

The Firebase config plumbing is kept for a future real backend: env vars (prefixed
`VITE_`) are still read and passed to `initializeApp`, but the stub ignores them.
To restore the structure, copy the example file:
```
cp .env.example .env.local
```
`.env.local` is git-ignored. See [`.env.example`](.env.example) for the variables.

### PWA
The app is a Progressive Web App (via `vite-plugin-pwa`): the production build
generates a service worker that precaches assets for offline use and makes the
game installable. The service worker only runs in the built/previewed app, not
the dev server.
