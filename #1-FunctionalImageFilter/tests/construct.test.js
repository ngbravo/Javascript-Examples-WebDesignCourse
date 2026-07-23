const fs = require('fs');
const vm = require('vm');
const path = require('path');
const assert = require('assert');
const _ = require('../underscore.js');

const code = fs.readFileSync(path.join(__dirname, '../functional_js.js'), 'utf8');

const sandbox = {
    _: _,
    console: console,
};
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const construct = sandbox.construct;

let passed = 0;
let failed = 0;

function runTest(name, fn) {
    try {
        fn();
        console.log(`✅ ${name}`);
        passed++;
    } catch (e) {
        console.error(`❌ ${name}`);
        console.error(e);
        failed++;
    }
}

// Convert arrays from VM context for comparison, or use JSON.stringify
function check(actual, expected) {
    assert.strictEqual(JSON.stringify(actual), JSON.stringify(expected));
}

runTest('construct concatenates head element and tail array', () => {
    check(construct(1, [2, 3]), [1, 2, 3]);
});

runTest('construct handles empty tail array', () => {
    check(construct(1, []), [1]);
});

runTest('construct handles undefined tail', () => {
    check(construct(1), [1]);
});

runTest('construct handles null tail', () => {
    check(construct(1, null), [1]);
});

runTest('construct handles string as tail (which _.toArray converts to char array)', () => {
    check(construct(1, 'abc'), [1, 'a', 'b', 'c']);
});

runTest('construct handles object as tail (which _.toArray converts to values)', () => {
    const result = construct(1, {a: 2, b: 3});
    // _.toArray({a: 2, b: 3}) -> [2, 3] or [3, 2] depending on order
    // In underscore, _.values iterates over _.keys which is Object.keys, usually deterministic
    assert.strictEqual(result[0], 1);
    assert.strictEqual(result.length, 3);
    assert.ok(result.includes(2));
    assert.ok(result.includes(3));
});

console.log(`\nTests completed: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
