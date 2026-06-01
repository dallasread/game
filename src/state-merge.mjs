// Deep-merges `value` into `state`, mutating `state` in place. Existing nested
// objects are merged field-by-field so their identity is preserved (the
// `block === app.me` checks in the map depend on this); anything else is
// assigned. This replaces the abandoned `vue-object-merge` dependency: Vue 3's
// proxy reactivity makes plain assignment reactive, so no Vue.set is needed.
// With `ignoreNull` set, null values in `value` are skipped rather than written.
export function stateMerge(state, value, propName, ignoreNull) {
  if (
    isPlainObject(value) &&
    (propName == null || Object.prototype.hasOwnProperty.call(state, propName))
  ) {
    const target = propName == null ? state : state[propName];
    if (target != null) {
      for (const prop in value) {
        stateMerge(target, value[prop], prop, ignoreNull);
      }
      return;
    }
  }
  if (!ignoreNull || value !== null) {
    state[propName] = value;
  }
}

function isPlainObject(v) {
  return Object.prototype.toString.call(v) === '[object Object]';
}

export default stateMerge;
