// Run: node src/highlight.check.mjs
import assert from 'node:assert/strict';
import { highlight } from './highlight.js';

const kinds = (code) => highlight(code).filter(([k]) => k).map(([k, t]) => `${k}:${t}`);

assert.equal(highlight('a <b c="d"> // e').map(([, t]) => t).join(''), 'a <b c="d"> // e');
assert.deepEqual(kinds(`import { HomeIcon } from 'dafyn';`), ['k:import', 't:HomeIcon', 'k:from', "s:'dafyn'"]);
assert.deepEqual(kinds('<HomeIcon size={20} /> // hi'), ['tag:HomeIcon', 'a:size', 'n:20', 'c:// hi']);
assert.deepEqual(kinds('  url: https://github.com/x'), ['a:url']);
assert.deepEqual(kinds('Color(0xFFF59E0B), // the line\'s colour'), ['t:Color', 'n:0xFFF59E0B', "c:// the line's colour"]);
assert.deepEqual(kinds('val x = a => b'), ['k:val', 'a:x']);
assert.deepEqual(kinds('  --dafyn-secondary: #f59e0b;'), ['a:--dafyn-secondary']);
console.log('highlight ok');
