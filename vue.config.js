// Project pages are served from https://dallasread.github.io/game/, so built
// asset URLs must be prefixed with the repo name in production. Locally
// (serve/build for dev) they stay at the root.
module.exports = {
  publicPath: process.env.NODE_ENV === 'production' ? '/game/' : '/'
};
