import { validate, createValidator } from '../validator.js';

describe('Array Validation Rules', () => {
  describe('array rule', () => {
    it('should pass for arrays', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array' });
      expect(result.valid).toBe(true);
    });

    it('should pass for empty arrays', () => {
      const result = validate({ items: [] }, { items: 'array' });
      expect(result.valid).toBe(true);
    });

    it('should pass for nested arrays', () => {
      const result = validate({ items: [[1, 2], [3, 4]] }, { items: 'array' });
      expect(result.valid).toBe(true);
    });

    it('should pass for arrays with mixed types', () => {
      const result = validate({ items: [1, 'string', true, null] }, { items: 'array' });
      expect(result.valid).toBe(true);
    });

    it('should fail for non-arrays', () => {
      const result = validate({ items: 'not an array' }, { items: 'array' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('array');
    });

    it('should fail for objects', () => {
      const result = validate({ items: { length: 3 } }, { items: 'array' });
      expect(result.valid).toBe(false);
    });

    it('should fail for numbers', () => {
      const result = validate({ items: 123 }, { items: 'array' });
      expect(result.valid).toBe(false);
    });

    it('should fail for null when required', () => {
      const result = validate({ items: null }, { items: 'required|array' });
      expect(result.valid).toBe(false);
    });

    it('should fail for undefined when required', () => {
      const result = validate({ items: undefined }, { items: 'required|array' });
      expect(result.valid).toBe(false);
    });
  });

  describe('contains rule', () => {
    it('should pass when array contains all specified values', () => {
      const result = validate({ tags: ['red', 'blue', 'green'] }, { tags: 'contains:red,blue' });
      expect(result.valid).toBe(true);
    });

    it('should pass when array contains values in different order', () => {
      const result = validate({ tags: ['blue', 'red', 'green'] }, { tags: 'contains:red,blue' });
      expect(result.valid).toBe(true);
    });

    it('should pass with single value', () => {
      const result = validate({ tags: ['red', 'blue'] }, { tags: 'contains:red' });
      expect(result.valid).toBe(true);
    });

    it('should pass with duplicate values in array', () => {
      const result = validate({ tags: ['red', 'red', 'blue'] }, { tags: 'contains:red,blue' });
      expect(result.valid).toBe(true);
    });

    it('should pass with numeric values as strings', () => {
      const result = validate({ numbers: ['1', '2', '3', '4'] }, { numbers: 'contains:1,3' });
      expect(result.valid).toBe(true);
    });

    it('should pass with mixed string types', () => {
      const result = validate({ mixed: ['1', 'hello', 'true'] }, { mixed: 'contains:1,hello' });
      expect(result.valid).toBe(true);
    });

    it('should fail when array does not contain all specified values', () => {
      const result = validate({ tags: ['red', 'green'] }, { tags: 'contains:red,blue' });
      expect(result.valid).toBe(false);
    });

    it('should fail when array is missing one required value', () => {
      const result = validate({ tags: ['red'] }, { tags: 'contains:red,blue,green' });
      expect(result.valid).toBe(false);
    });

    it('should fail for empty array with required values when required', () => {
      const result = validate({ tags: [] }, { tags: 'required|contains:red' });
      expect(result.valid).toBe(false);
    });

    it('should fail for non-arrays', () => {
      const result = validate({ tags: 'not an array' }, { tags: 'contains:red' });
      expect(result.valid).toBe(false);
    });

    it('should fail for objects', () => {
      const result = validate({ tags: { red: true } }, { tags: 'contains:red' });
      expect(result.valid).toBe(false);
    });

    it('should fail for null when required', () => {
      const result = validate({ tags: null }, { tags: 'required|contains:red' });
      expect(result.valid).toBe(false);
    });
  });

  describe('doesnt_contain rule', () => {
    it('should pass when array does not contain any specified values', () => {
      const result = validate({ tags: ['green', 'yellow'] }, { tags: 'doesnt_contain:red,blue' });
      expect(result.valid).toBe(true);
    });

    it('should pass with empty array', () => {
      const result = validate({ tags: [] }, { tags: 'doesnt_contain:red,blue' });
      expect(result.valid).toBe(true);
    });

    it('should pass with single forbidden value not present', () => {
      const result = validate({ tags: ['green', 'yellow'] }, { tags: 'doesnt_contain:red' });
      expect(result.valid).toBe(true);
    });

    it('should pass with numeric values', () => {
      const result = validate({ numbers: [5, 6, 7] }, { numbers: 'doesnt_contain:1,2' });
      expect(result.valid).toBe(true);
    });

    it('should pass with mixed types', () => {
      const result = validate({ mixed: ['hello', 2, false] }, { mixed: 'doesnt_contain:world,1' });
      expect(result.valid).toBe(true);
    });

    it('should fail when array contains any specified values', () => {
      const result = validate({ tags: ['red', 'green'] }, { tags: 'doesnt_contain:red,blue' });
      expect(result.valid).toBe(false);
    });

    it('should fail when array contains one forbidden value', () => {
      const result = validate({ tags: ['green', 'blue'] }, { tags: 'doesnt_contain:red,blue' });
      expect(result.valid).toBe(false);
    });

    it('should fail when array contains all forbidden values', () => {
      const result = validate({ tags: ['red', 'blue'] }, { tags: 'doesnt_contain:red,blue' });
      expect(result.valid).toBe(false);
    });

    it('should fail for non-arrays', () => {
      const result = validate({ tags: 'not an array' }, { tags: 'doesnt_contain:red' });
      expect(result.valid).toBe(false);
    });

    it('should fail for objects', () => {
      const result = validate({ tags: { red: true } }, { tags: 'doesnt_contain:red' });
      expect(result.valid).toBe(false);
    });

    it('should fail for null when required', () => {
      const result = validate({ tags: null }, { tags: 'required|doesnt_contain:red' });
      expect(result.valid).toBe(false);
    });
  });

  describe('distinct rule', () => {
    it('should pass for arrays with unique values', () => {
      const result = validate({ items: [1, 2, 3, 4] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should pass for empty arrays', () => {
      const result = validate({ items: [] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should pass for single element arrays', () => {
      const result = validate({ items: [1] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should pass for arrays with unique strings', () => {
      const result = validate({ items: ['apple', 'banana', 'orange'] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should pass for arrays with unique mixed types', () => {
      const result = validate({ items: [1, 'hello', true, null] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should pass for arrays with unique objects', () => {
      const result = validate({ items: [{ id: 1 }, { id: 2 }] }, { items: 'distinct' });
      expect(result.valid).toBe(true);
    });

    it('should fail for arrays with duplicate values', () => {
      const result = validate({ items: [1, 2, 2, 3] }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for arrays with duplicate strings', () => {
      const result = validate({ items: ['apple', 'banana', 'apple'] }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for arrays with multiple duplicates', () => {
      const result = validate({ items: [1, 1, 2, 2, 3] }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for arrays with duplicate booleans', () => {
      const result = validate({ items: [true, false, true] }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for non-arrays', () => {
      const result = validate({ items: 'not an array' }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for objects', () => {
      const result = validate({ items: { length: 3 } }, { items: 'distinct' });
      expect(result.valid).toBe(false);
    });

    it('should fail for null when required', () => {
      const result = validate({ items: null }, { items: 'required|distinct' });
      expect(result.valid).toBe(false);
    });
  });

  describe('in_array rule', () => {
    it('should pass when value is in the allowed list', () => {
      const result = validate({ color: 'red' }, { color: 'in_array:red,blue,green' });
      expect(result.valid).toBe(true);
    });

    it('should pass when numeric value is in the allowed list', () => {
      const result = validate({ number: 5 }, { number: 'in_array:1,5,10' });
      expect(result.valid).toBe(true);
    });

    it('should pass when boolean value is in the allowed list', () => {
      const result = validate({ flag: true }, { flag: 'in_array:true,false' });
      expect(result.valid).toBe(true);
    });

    it('should pass with single allowed value', () => {
      const result = validate({ status: 'active' }, { status: 'in_array:active' });
      expect(result.valid).toBe(true);
    });

    it('should pass when value matches exactly', () => {
      const result = validate({ code: 'ABC123' }, { code: 'in_array:ABC123,DEF456' });
      expect(result.valid).toBe(true);
    });

    it('should fail when value is not in the allowed list', () => {
      const result = validate({ color: 'purple' }, { color: 'in_array:red,blue,green' });
      expect(result.valid).toBe(false);
    });

    it('should fail when numeric value is not in the allowed list', () => {
      const result = validate({ number: 7 }, { number: 'in_array:1,5,10' });
      expect(result.valid).toBe(false);
    });

    it('should fail when case does not match', () => {
      const result = validate({ color: 'Red' }, { color: 'in_array:red,blue,green' });
      expect(result.valid).toBe(false);
    });

    it('should be case sensitive for strings', () => {
      const result = validate({ name: 'JOHN' }, { name: 'in_array:john,jane' });
      expect(result.valid).toBe(false);
    });

    it('should handle null values', () => {
      const result = validate({ value: null }, { value: 'in_array:null,undefined' });
      expect(result.valid).toBe(true);
    });

    it('should handle undefined values', () => {
      const result = validate({ value: undefined }, { value: 'in_array:null,undefined' });
      expect(result.valid).toBe(true);
    });

    it('should convert values to strings for comparison', () => {
      const result = validate({ number: 123 }, { number: 'in_array:123,456' });
      expect(result.valid).toBe(true);
    });
  });

  describe('Array-specific length rules', () => {
    describe('between rule (array-specific)', () => {
      it('should pass when array length is within range', () => {
        // Note: We need to use array validation specifically, not contextual
        const result = validate({ items: [1, 2, 3] }, { items: 'array' });
        // Manually test the array between rule
        const arrayRules = require('../rules/array').arrayRules;
        const betweenResult = arrayRules.between([1, 2, 3], ['2', '5']);
        expect(betweenResult).toBe(true);
      });

      it('should pass when array length equals minimum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between([1, 2], ['2', '5']);
        expect(result).toBe(true);
      });

      it('should pass when array length equals maximum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between([1, 2, 3, 4, 5], ['2', '5']);
        expect(result).toBe(true);
      });

      it('should fail when array length is below minimum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between([1], ['2', '5']);
        expect(result).toBe(false);
      });

      it('should fail when array length is above maximum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between([1, 2, 3, 4, 5, 6], ['2', '5']);
        expect(result).toBe(false);
      });

      it('should fail for non-arrays', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between('not an array', ['2', '5']);
        expect(result).toBe(false);
      });

      it('should fail for objects', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between({ length: 3 }, ['2', '5']);
        expect(result).toBe(false);
      });

      it('should fail for null', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.between(null, ['2', '5']);
        expect(result).toBe(false);
      });
    });

    describe('min rule (array-specific)', () => {
      it('should pass when array length meets minimum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([1, 2, 3], ['2']);
        expect(result).toBe(true);
      });

      it('should pass when array length exceeds minimum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([1, 2, 3, 4], ['2']);
        expect(result).toBe(true);
      });

      it('should pass when array length equals minimum exactly', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([1, 2], ['2']);
        expect(result).toBe(true);
      });

      it('should fail when array length is below minimum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([1], ['2']);
        expect(result).toBe(false);
      });

      it('should fail for empty array when minimum is greater than 0', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([], ['1']);
        expect(result).toBe(false);
      });

      it('should pass for empty array when minimum is 0', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min([], ['0']);
        expect(result).toBe(true);
      });

      it('should fail for non-arrays', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min('not an array', ['2']);
        expect(result).toBe(false);
      });

      it('should fail for objects', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min({ length: 3 }, ['2']);
        expect(result).toBe(false);
      });

      it('should fail for null', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.min(null, ['2']);
        expect(result).toBe(false);
      });
    });

    describe('max rule (array-specific)', () => {
      it('should pass when array length is below maximum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max([1, 2], ['3']);
        expect(result).toBe(true);
      });

      it('should pass when array length equals maximum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max([1, 2, 3], ['3']);
        expect(result).toBe(true);
      });

      it('should pass for empty array', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max([], ['3']);
        expect(result).toBe(true);
      });

      it('should fail when array length exceeds maximum', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max([1, 2, 3, 4], ['3']);
        expect(result).toBe(false);
      });

      it('should fail for non-arrays', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max('not an array', ['3']);
        expect(result).toBe(false);
      });

      it('should fail for objects', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max({ length: 3 }, ['3']);
        expect(result).toBe(false);
      });

      it('should fail for null', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.max(null, ['3']);
        expect(result).toBe(false);
      });
    });

    describe('size rule (array-specific)', () => {
      it('should pass when array length matches expected size', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size([1, 2, 3], ['3']);
        expect(result).toBe(true);
      });

      it('should pass for empty array with size 0', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size([], ['0']);
        expect(result).toBe(true);
      });

      it('should pass for single element array with size 1', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size([1], ['1']);
        expect(result).toBe(true);
      });

      it('should fail when array length is smaller than expected', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size([1, 2], ['3']);
        expect(result).toBe(false);
      });

      it('should fail when array length is larger than expected', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size([1, 2, 3, 4], ['3']);
        expect(result).toBe(false);
      });

      it('should fail for non-arrays', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size('not an array', ['3']);
        expect(result).toBe(false);
      });

      it('should fail for objects', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size({ length: 3 }, ['3']);
        expect(result).toBe(false);
      });

      it('should fail for null', () => {
        const arrayRules = require('../rules/array').arrayRules;
        const result = arrayRules.size(null, ['3']);
        expect(result).toBe(false);
      });
    });
  });

  describe('contextual rules for arrays', () => {
    it('should validate array min length', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|min:2' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1] }, { items: 'array|min:2' });
      expect(result2.valid).toBe(false);
    });

    it('should validate array max length', () => {
      const result = validate({ items: [1, 2] }, { items: 'array|max:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1, 2, 3, 4] }, { items: 'array|max:3' });
      expect(result2.valid).toBe(false);
    });

    it('should validate array exact size', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|size:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1, 2] }, { items: 'array|size:3' });
      expect(result2.valid).toBe(false);
    });

    it('should validate array between lengths', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|between:2,5' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1] }, { items: 'array|between:2,5' });
      expect(result2.valid).toBe(false);
    });
  });
});
