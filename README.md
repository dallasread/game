# game

## Project setup
```
npm install
```

### Data backend
There is **no live backend**. `src/firebase-stub.mjs` is a local stand-in for the
slice of the Firebase SDK the app uses; it stores the game state in the browser's
`localStorage`, so the game runs with no server and edits persist across reloads.
Multiplayer sync is not available with the stub.

The Firebase config plumbing is kept for a future real backend: env vars (prefixed
`VUE_APP_`) are still read and passed to `initializeApp`, but the stub ignores them.
To restore the structure, copy the example file:
```
cp .env.example .env.local
```
`.env.local` is git-ignored. See [`.env.example`](.env.example) for the variables.

### Tests
```
npm test
```
Runs the `firebase-stub` spec (plain Node, no extra dependencies).

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
