import assert from 'assert';
import { defaultRedirect } from './default-redirect.mjs';

// Already on the readton map: no redirect.
assert.strictEqual(defaultRedirect('/maps/readton'), null);

// Any other map route normalizes to readton.
assert.strictEqual(defaultRedirect('/maps/starter'), '/maps/readton');

// The root path normalizes to readton.
assert.strictEqual(defaultRedirect('/'), '/maps/readton');

console.log('default-redirect: all assertions passed');
