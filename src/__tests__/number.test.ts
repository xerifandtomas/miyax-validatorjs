import { validate } from '../validator.js';

describe('Number Validation Rules', () => {
  describe('numeric rule', () => {
    it('should pass for valid numbers', () => {
      const result = validate({ age: 25 }, { age: 'numeric' });
      expect(result.valid).toBe(true);

      const result2 = validate({ price: '19.99' }, { price: 'numeric' });
      expect(result2.valid).toBe(true);
    });

    it('should fail for non-numeric values', () => {
      const result = validate({ age: 'abc' }, { age: 'numeric' });
      expect(result.valid).toBe(false);
    });

    it('should accept negative numbers', () => {
      const result = validate({ temp: -10 }, { temp: 'numeric' });
      expect(result.valid).toBe(true);
    });

    it('should accept zero', () => {
      const result = validate({ count: 0 }, { count: 'numeric' });
      expect(result.valid).toBe(true);
    });

    it('should handle empty values gracefully', () => {
      const result = validate({ count: null }, { count: 'numeric' });
      expect(result.valid).toBe(true);
    });
  });

  describe('integer rule', () => {
    it('should pass for integers', () => {
      const result = validate({ count: 5 }, { count: 'integer' });
      expect(result.valid).toBe(true);
    });

    it('should fail for decimals', () => {
      const result = validate({ count: 5.5 }, { count: 'integer' });
      expect(result.valid).toBe(false);
    });

    it('should accept negative integers', () => {
      const result = validate({ count: -5 }, { count: 'integer' });
      expect(result.valid).toBe(true);
    });

    it('should accept zero', () => {
      const result = validate({ count: 0 }, { count: 'integer' });
      expect(result.valid).toBe(true);
    });

    it('should accept integer strings', () => {
      const result = validate({ count: '123' }, { count: 'integer' });
      expect(result.valid).toBe(true);
    });

    it('should reject decimal strings', () => {
      const result = validate({ count: '123.45' }, { count: 'integer' });
      expect(result.valid).toBe(false);
    });

    it('should reject non-numeric strings', () => {
      const result = validate({ count: 'abc' }, { count: 'integer' });
      expect(result.valid).toBe(false);
    });
  });

  describe('decimal rule', () => {
    it('should validate exact decimal places', () => {
      const result = validate({ price: 19.99 }, { price: 'decimal:2' });
      expect(result.valid).toBe(true);
    });

    it('should validate decimal range', () => {
      const result1 = validate({ price: 19.9 }, { price: 'decimal:1,3' });
      const result2 = validate({ price: 19.999 }, { price: 'decimal:1,3' });
      expect(result1.valid).toBe(true);
      expect(result2.valid).toBe(true);
    });

    it('should pass for empty values', () => {
      const result = validate({ price: null }, { price: 'decimal:2' });
      expect(result.valid).toBe(true);
    });

    it('should pass for undefined values', () => {
      const result = validate({ price: undefined }, { price: 'decimal:2' });
      expect(result.valid).toBe(true);
    });

    it('should pass for empty strings', () => {
      const result = validate({ price: '' }, { price: 'decimal:2' });
      expect(result.valid).toBe(true);
    });

    it('should reject wrong decimal places', () => {
      const result = validate({ price: 19.999 }, { price: 'decimal:2' });
      expect(result.valid).toBe(false);
    });

    it('should validate zero decimal places', () => {
      const result = validate({ price: 19 }, { price: 'decimal:0' });
      expect(result.valid).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const result = validate({ price: 'abc' }, { price: 'decimal:2' });
      expect(result.valid).toBe(false);
    });

    it('should handle empty values', () => {
      const result = validate({ price: '' }, { price: 'decimal:2' });
      expect(result.valid).toBe(true);
    });
  });

  describe('between rule', () => {
    it('should pass when number is in range', () => {
      const result = validate({ score: 75 }, { score: 'between:0,100' });
      expect(result.valid).toBe(true);
    });

    it('should pass for empty values', () => {
      const result = validate({ score: null }, { score: 'between:0,100' });
      expect(result.valid).toBe(true);
    });

    it('should pass for undefined values', () => {
      const result = validate({ score: undefined }, { score: 'between:0,100' });
      expect(result.valid).toBe(true);
    });

    it('should pass for empty strings', () => {
      const result = validate({ score: '' }, { score: 'between:0,100' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is out of range', () => {
      const result = validate({ score: 150 }, { score: 'between:0,100' });
      expect(result.valid).toBe(false);
    });

    it('should validate boundary values', () => {
      const result1 = validate({ score: 0 }, { score: 'between:0,100' });
      const result2 = validate({ score: 100 }, { score: 'between:0,100' });
      expect(result1.valid).toBe(true);
      expect(result2.valid).toBe(true);
    });

    it('should handle string numbers', () => {
      const result = validate({ score: '50' }, { score: 'between:0,100' });
      expect(result.valid).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const result = validate({ score: 'high' }, { score: 'numeric|between:0,100' });
      expect(result.valid).toBe(false);
    });
  });

  describe('greater_than rule', () => {
    it('should pass when number is greater', () => {
      const result = validate({ age: 25 }, { age: 'greater_than:18' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is not greater', () => {
      const result = validate({ age: 15 }, { age: 'greater_than:18' });
      expect(result.valid).toBe(false);
    });

    it('should fail when numbers are equal', () => {
      const result = validate({ age: 18 }, { age: 'greater_than:18' });
      expect(result.valid).toBe(false);
    });

    it('should handle negative numbers', () => {
      const result = validate({ temp: -5 }, { temp: 'greater_than:-10' });
      expect(result.valid).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const result = validate({ age: 'old' }, { age: 'greater_than:18' });
      expect(result.valid).toBe(false);
    });
  });

  describe('greater_than_or_equal rule', () => {
    it('should pass when number is greater', () => {
      const result = validate({ age: 25 }, { age: 'greater_than_or_equal:18' });
      expect(result.valid).toBe(true);
    });

    it('should pass when numbers are equal', () => {
      const result = validate({ age: 18 }, { age: 'greater_than_or_equal:18' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is less', () => {
      const result = validate({ age: 15 }, { age: 'greater_than_or_equal:18' });
      expect(result.valid).toBe(false);
    });
  });

  describe('less_than rule', () => {
    it('should pass when number is less', () => {
      const result = validate({ age: 15 }, { age: 'less_than:18' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is greater', () => {
      const result = validate({ age: 25 }, { age: 'less_than:18' });
      expect(result.valid).toBe(false);
    });

    it('should fail when numbers are equal', () => {
      const result = validate({ age: 18 }, { age: 'less_than:18' });
      expect(result.valid).toBe(false);
    });
  });

  describe('less_than_or_equal rule', () => {
    it('should pass when number is less', () => {
      const result = validate({ age: 15 }, { age: 'less_than_or_equal:18' });
      expect(result.valid).toBe(true);
    });

    it('should pass when numbers are equal', () => {
      const result = validate({ age: 18 }, { age: 'less_than_or_equal:18' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is greater', () => {
      const result = validate({ age: 25 }, { age: 'less_than_or_equal:18' });
      expect(result.valid).toBe(false);
    });
  });

  describe('digits rule', () => {
    it('should validate exact digit count', () => {
      const result = validate({ code: '12345' }, { code: 'digits:5' });
      expect(result.valid).toBe(true);
    });

    it('should reject wrong digit count', () => {
      const result = validate({ code: '1234' }, { code: 'digits:5' });
      expect(result.valid).toBe(false);
    });

    it('should ignore non-digit characters', () => {
      const result = validate({ code: 'abc123def' }, { code: 'digits:3' });
      expect(result.valid).toBe(true);
    });

    it('should handle numbers', () => {
      const result = validate({ code: 12345 }, { code: 'digits:5' });
      expect(result.valid).toBe(true);
    });
  });

  describe('digits_between rule', () => {
    it('should validate digit count within range', () => {
      const result = validate({ code: '1234' }, { code: 'digits_between:3,5' });
      expect(result.valid).toBe(true);
    });

    it('should validate boundary values', () => {
      const result1 = validate({ code: '123' }, { code: 'digits_between:3,5' });
      const result2 = validate({ code: '12345' }, { code: 'digits_between:3,5' });
      expect(result1.valid).toBe(true);
      expect(result2.valid).toBe(true);
    });

    it('should reject out of range values', () => {
      const result1 = validate({ code: '12' }, { code: 'digits_between:3,5' });
      const result2 = validate({ code: '123456' }, { code: 'digits_between:3,5' });
      expect(result1.valid).toBe(false);
      expect(result2.valid).toBe(false);
    });
  });

  describe('max_digits rule', () => {
    it('should validate within maximum digits', () => {
      const result = validate({ code: '123' }, { code: 'max_digits:5' });
      expect(result.valid).toBe(true);
    });

    it('should validate exact maximum digits', () => {
      const result = validate({ code: '12345' }, { code: 'max_digits:5' });
      expect(result.valid).toBe(true);
    });

    it('should reject exceeding maximum digits', () => {
      const result = validate({ code: '123456' }, { code: 'max_digits:5' });
      expect(result.valid).toBe(false);
    });
  });

  describe('min_digits rule', () => {
    it('should validate above minimum digits', () => {
      const result = validate({ code: '12345' }, { code: 'min_digits:3' });
      expect(result.valid).toBe(true);
    });

    it('should validate exact minimum digits', () => {
      const result = validate({ code: '123' }, { code: 'min_digits:3' });
      expect(result.valid).toBe(true);
    });

    it('should reject below minimum digits', () => {
      const result = validate({ code: '12' }, { code: 'min_digits:3' });
      expect(result.valid).toBe(false);
    });
  });

  describe('multiple_of rule', () => {
    it('should pass when number is multiple of given value', () => {
      const result = validate({ number: 15 }, { number: 'multiple_of:5' });
      expect(result.valid).toBe(true);
    });

    it('should fail when number is not multiple of given value', () => {
      const result = validate({ number: 13 }, { number: 'multiple_of:5' });
      expect(result.valid).toBe(false);
    });

    it('should handle zero as multiple of any number', () => {
      const result = validate({ number: 0 }, { number: 'multiple_of:5' });
      expect(result.valid).toBe(true);
    });

    it('should handle decimal multiples', () => {
      const result = validate({ number: 7.5 }, { number: 'multiple_of:2.5' });
      expect(result.valid).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const result = validate({ number: 'fifteen' }, { number: 'multiple_of:5' });
      expect(result.valid).toBe(false);
    });
  });

  describe('same rule for numbers', () => {
    it('should validate same numeric values', () => {
      const result = validate({ amount: 100, confirm_amount: 100 }, { confirm_amount: 'same:amount' });
      expect(result.valid).toBe(true);
    });

    it('should reject different numeric values', () => {
      const result = validate({ amount: 100, confirm_amount: 200 }, { confirm_amount: 'same:amount' });
      expect(result.valid).toBe(false);
    });

    it('should handle string and number comparison', () => {
      const result = validate({ amount: '100', confirm_amount: 100 }, { confirm_amount: 'same:amount' });
      expect(result.valid).toBe(false); // Strict equality
    });
  });

  describe('different rule for numbers', () => {
    it('should validate different numeric values', () => {
      const result = validate({ old_amount: 100, new_amount: 200 }, { new_amount: 'different:old_amount' });
      expect(result.valid).toBe(true);
    });

    it('should reject same numeric values', () => {
      const result = validate({ old_amount: 100, new_amount: 100 }, { new_amount: 'different:old_amount' });
      expect(result.valid).toBe(false);
    });

    it('should handle zero values', () => {
      const result = validate({ old_amount: 0, new_amount: 1 }, { new_amount: 'different:old_amount' });
      expect(result.valid).toBe(true);
    });
  });

  describe('min rule (number-specific)', () => {
    it('should pass when number meets minimum', () => {
      // Test the specific number rule directly
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.min(25, ['18']);
      expect(result).toBe(true);
    });

    it('should pass for empty values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result1 = numberRules.min(null, ['18']);
      const result2 = numberRules.min(undefined, ['18']);
      const result3 = numberRules.min('', ['18']);
      expect(result1).toBe(true);
      expect(result2).toBe(true);
      expect(result3).toBe(true);
    });

    it('should fail when number is below minimum', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.min(15, ['18']);
      expect(result).toBe(false);
    });

    it('should handle string numbers', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.min('25', ['18']);
      expect(result).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.min('abc', ['18']);
      expect(result).toBe(false);
    });
  });

  describe('max rule (number-specific)', () => {
    it('should pass when number is below maximum', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.max(65, ['70']);
      expect(result).toBe(true);
    });

    it('should pass for empty values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result1 = numberRules.max(null, ['70']);
      const result2 = numberRules.max(undefined, ['70']);
      const result3 = numberRules.max('', ['70']);
      expect(result1).toBe(true);
      expect(result2).toBe(true);
      expect(result3).toBe(true);
    });

    it('should fail when number exceeds maximum', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.max(75, ['70']);
      expect(result).toBe(false);
    });

    it('should handle string numbers', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.max('65', ['70']);
      expect(result).toBe(true);
    });

    it('should reject non-numeric values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.max('abc', ['70']);
      expect(result).toBe(false);
    });
  });

  describe('same rule (number-specific)', () => {
    it('should pass when values are identical', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { password: 123, password_confirmation: 123 };
      const result = numberRules.same(123, ['password_confirmation'], data);
      expect(result).toBe(true);
    });

    it('should pass with string and number equality', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: '123', field2: '123' };
      const result = numberRules.same('123', ['field2'], data);
      expect(result).toBe(true);
    });

    it('should fail when values are different', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { password: 123, password_confirmation: 456 };
      const result = numberRules.same(123, ['password_confirmation'], data);
      expect(result).toBe(false);
    });

    it('should handle null values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: null, field2: null };
      const result = numberRules.same(null, ['field2'], data);
      expect(result).toBe(true);
    });

    it('should handle zero values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: 0, field2: 0 };
      const result = numberRules.same(0, ['field2'], data);
      expect(result).toBe(true);
    });
  });

  describe('different rule (number-specific)', () => {
    it('should pass when values are different', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { username: 'john', password: 'secret123' };
      const result = numberRules.different('john', ['password'], data);
      expect(result).toBe(true);
    });

    it('should pass with different numbers', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { min_value: 10, max_value: 100 };
      const result = numberRules.different(10, ['max_value'], data);
      expect(result).toBe(true);
    });

    it('should fail when values are identical', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: 123, field2: 123 };
      const result = numberRules.different(123, ['field2'], data);
      expect(result).toBe(false);
    });

    it('should handle null and undefined', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: null, field2: undefined };
      const result = numberRules.different(null, ['field2'], data);
      expect(result).toBe(true);
    });

    it('should handle zero comparison', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const data = { field1: 0, field2: 1 };
      const result = numberRules.different(0, ['field2'], data);
      expect(result).toBe(true);
    });
  });

  describe('between rule (number-specific direct)', () => {
    it('should pass for empty null values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between(null, ['0', '100']);
      expect(result).toBe(true);
    });

    it('should pass for empty undefined values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between(undefined, ['0', '100']);
      expect(result).toBe(true);
    });

    it('should pass for empty string values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between('', ['0', '100']);
      expect(result).toBe(true);
    });

    it('should pass for empty array values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between([], ['0', '100']);
      expect(result).toBe(true);
    });

    it('should pass for empty object values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between({}, ['0', '100']);
      expect(result).toBe(true);
    });

    it('should pass when number is in range', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between(50, ['0', '100']);
      expect(result).toBe(true);
    });

    it('should fail when number is out of range', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between(150, ['0', '100']);
      expect(result).toBe(false);
    });

    it('should fail for non-numeric values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.between('abc', ['0', '100']);
      expect(result).toBe(false);
    });
  });

  describe('decimal rule (number-specific direct)', () => {
    it('should pass for empty null values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal(null, ['2']);
      expect(result).toBe(true);
    });

    it('should pass for empty undefined values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal(undefined, ['2']);
      expect(result).toBe(true);
    });

    it('should pass for empty string values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal('', ['2']);
      expect(result).toBe(true);
    });

    it('should pass for empty array values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal([], ['2']);
      expect(result).toBe(true);
    });

    it('should pass for empty object values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal({}, ['2']);
      expect(result).toBe(true);
    });

    it('should pass for valid decimal values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal(19.99, ['2']);
      expect(result).toBe(true);
    });

    it('should fail for wrong decimal places', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal(19.999, ['2']);
      expect(result).toBe(false);
    });

    it('should fail for non-numeric values', () => {
      const numberRules = require('../rules/numbers').numberRules;
      const result = numberRules.decimal('abc', ['2']);
      expect(result).toBe(false);
    });
  });
});
