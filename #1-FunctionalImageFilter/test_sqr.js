const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const underscorePath = path.join(__dirname, 'underscore.js');
const functionalPath = path.join(__dirname, 'functional_js.js');

const underscoreCode = fs.readFileSync(underscorePath, 'utf8');
const functionalCode = fs.readFileSync(functionalPath, 'utf8');

describe('sqr function', function() {
    let sandbox;

    beforeEach(function() {
        sandbox = {};
        vm.createContext(sandbox);
        vm.runInContext(underscoreCode, sandbox);
        vm.runInContext(functionalCode, sandbox);
    });

    it('should throw an error if argument is not a number', function() {
        assert.throws(
            () => { vm.runInContext('sqr("string")', sandbox); },
            /arg must be a number/
        );
        assert.throws(
            () => { vm.runInContext('sqr(null)', sandbox); },
            /arg must be a number/
        );
        assert.throws(
            () => { vm.runInContext('sqr(undefined)', sandbox); },
            /arg must be a number/
        );
        assert.throws(
            () => { vm.runInContext('sqr({})', sandbox); },
            /arg must be a number/
        );
        assert.throws(
            () => { vm.runInContext('sqr([])', sandbox); },
            /arg must be a number/
        );
    });

    it('should throw an error if argument is zero', function() {
        assert.throws(
            () => { vm.runInContext('sqr(0)', sandbox); },
            /cannot be zero/
        );
    });

    it('should return the square of a valid number', function() {
        let result = vm.runInContext('sqr(4)', sandbox);
        assert.strictEqual(result, 16);

        result = vm.runInContext('sqr(-3)', sandbox);
        assert.strictEqual(result, 9);

        result = vm.runInContext('sqr(1.5)', sandbox);
        assert.strictEqual(result, 2.25);
    });

    it('should return NaN when passed NaN (due to Underscore.js 1.8.3 _.isNumber behavior)', function() {
        const result = vm.runInContext('sqr(NaN)', sandbox);
        assert.ok(isNaN(result));
    });
});
