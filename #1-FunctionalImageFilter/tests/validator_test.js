const vm = require('vm');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const code = fs.readFileSync(path.join(__dirname, '../functional_js.js'), 'utf8');

describe('validator', function() {
    let sandbox;

    beforeEach(function() {
        sandbox = {
            _: {
                isNumber: function(n) { return typeof n === 'number'; },
                first: function(args) { return args[0]; },
                rest: function(args) { return Array.prototype.slice.call(args, 1); },
                toArray: function(args) { return Array.prototype.slice.call(args); },
                reduce: function(arr, fn, init) { return arr.reduce(fn, init); },
                filter: function(arr, fn) { return arr.filter(fn); }
            },
            console: console
        };
        vm.createContext(sandbox);
        vm.runInContext(code, sandbox);
    });

    it('should return a new function', function() {
        const validator = sandbox.validator;
        const result = validator("error", function() { return true; });
        assert.strictEqual(typeof result, 'function');
    });

    it('should attach the message property to the returned function', function() {
        const validator = sandbox.validator;
        const result = validator("custom error message", function() { return true; });
        assert.strictEqual(result.message, "custom error message");
    });

    it('should forward arguments to the condition function', function() {
        const validator = sandbox.validator;
        let capturedArgs = null;

        const condition = function() {
            capturedArgs = Array.prototype.slice.call(arguments);
            return true;
        };

        const myValidator = validator("error", condition);
        myValidator("arg1", 42, { key: "value" });

        assert.deepStrictEqual(capturedArgs, ["arg1", 42, { key: "value" }]);
    });

    it('should return true if the condition function returns true, and the message if false', function() {
        const validator = sandbox.validator;

        const isEven = validator("must be even", function(n) {
            return n % 2 === 0;
        });

        assert.strictEqual(isEven(2), true);
        assert.strictEqual(isEven(3), "must be even");
    });
});
