// Every map route renders the same `readton` map (see maps/show), so after
// sign-in we normalize the URL to /maps/readton unless it is already there.
// Returns the path to redirect to, or null when no redirect is needed.
export function defaultRedirect(path) {
  return path.indexOf('/maps/readton') === -1 ? '/maps/readton' : null;
}
