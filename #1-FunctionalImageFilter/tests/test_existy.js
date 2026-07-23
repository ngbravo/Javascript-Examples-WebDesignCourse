const fs = require('fs');
const vm = require('vm');
const path = require('path');
const assert = require('assert');

// Path to the source file
const sourceFile = path.resolve(__dirname, '../functional_js.js');

// Read the source code
const code = fs.readFileSync(sourceFile, 'utf-8');

// Create a mock underscore object since functional_js relies on it
const sandbox = {
    _: {
        isNumber: function(n) { return typeof n === 'number' && !isNaN(n); },
        first: function(args) { return args[0]; },
        rest: function(args) { return Array.prototype.slice.call(args, 1); },
        toArray: function(args) { return Array.prototype.slice.call(args); },
        reduce: function(arr, fn, init) { return arr.reduce(fn, init); },
        filter: function(arr, fn) { return arr.filter(fn); }
    },
    console: console,
    Error: Error
};

// Create the VM context
vm.createContext(sandbox);

// Execute the code in the sandbox
vm.runInContext(code, sandbox);

// Tests
try {
    // Access the existy function from the sandbox
    const existy = sandbox.existy;

    if (!existy) {
        throw new Error("existy function not found in sandbox");
    }

    console.log("Running tests for existy()...");

    // Test for null
    assert.strictEqual(existy(null), false, "existy(null) should return false");
    console.log("✓ existy(null) returns false");

    // Test for undefined
    assert.strictEqual(existy(undefined), false, "existy(undefined) should return false");
    console.log("✓ existy(undefined) returns false");

    // Test for 0 (falsy but exists)
    assert.strictEqual(existy(0), true, "existy(0) should return true");
    console.log("✓ existy(0) returns true");

    // Test for false (falsy but exists)
    assert.strictEqual(existy(false), true, "existy(false) should return true");
    console.log("✓ existy(false) returns true");

    // Test for empty string (falsy but exists)
    assert.strictEqual(existy(""), true, "existy('') should return true");
    console.log("✓ existy('') returns true");

    // Test for object
    assert.strictEqual(existy({}), true, "existy({}) should return true");
    console.log("✓ existy({}) returns true");

    // Test for array
    assert.strictEqual(existy([]), true, "existy([]) should return true");
    console.log("✓ existy([]) returns true");

    // Test for a number
    assert.strictEqual(existy(42), true, "existy(42) should return true");
    console.log("✓ existy(42) returns true");

    console.log("All tests passed successfully!");
} catch (error) {
    console.error("Test failed:", error.message);
    process.exit(1);
}
