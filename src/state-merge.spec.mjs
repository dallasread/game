import assert from 'assert';
import { stateMerge } from './state-merge.mjs';

// Merges nested fields in place, preserving the identity of existing objects.
{
  const state = { title: 'A', blocks: { me: { x: 1, y: 1 } } };
  const meRef = state.blocks.me;
  stateMerge(state, { title: 'B', blocks: { me: { x: 2 } } });
  assert.strictEqual(state.title, 'B');
  assert.strictEqual(state.blocks.me, meRef); // identity preserved
  assert.strictEqual(state.blocks.me.x, 2);
  assert.strictEqual(state.blocks.me.y, 1); // untouched field remains
}

// Adds new keys alongside existing ones.
{
  const state = { blocks: { a: { x: 0 } } };
  stateMerge(state, { blocks: { b: { x: 9 } } });
  assert.deepStrictEqual(state.blocks.b, { x: 9 });
  assert.strictEqual(state.blocks.a.x, 0);
}

// Overwrites a primitive value.
{
  const state = { n: 1 };
  stateMerge(state, { n: 5 });
  assert.strictEqual(state.n, 5);
}

// ignoreNull skips nulls; without it, nulls are written.
{
  const state = { keep: 1 };
  stateMerge(state, { keep: null }, null, true);
  assert.strictEqual(state.keep, 1);
  stateMerge(state, { keep: null });
  assert.strictEqual(state.keep, null);
}

console.log('state-merge: all assertions passed');
