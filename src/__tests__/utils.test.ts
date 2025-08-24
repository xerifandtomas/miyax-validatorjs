import {
  isNumeric,
  isEmpty,
  getSize,
  parseParameters,
  formatMessage
} from '../utils.js';

describe('Utility Functions', () => {
  describe('isNumeric', () => {
    it('should return true for numeric values', () => {
      expect(isNumeric(123)).toBe(true);
      expect(isNumeric('123')).toBe(true);
      expect(isNumeric('123.45')).toBe(true);
      expect(isNumeric(-123)).toBe(true);
      expect(isNumeric('-123')).toBe(true);
      expect(isNumeric(0)).toBe(true);
      expect(isNumeric('0')).toBe(true);
      expect(isNumeric('0.0')).toBe(true);
    });

    it('should return false for non-numeric values', () => {
      expect(isNumeric('abc')).toBe(false);
      expect(isNumeric('')).toBe(false);
      expect(isNumeric('123abc')).toBe(false);
      expect(isNumeric(null)).toBe(false);
      expect(isNumeric(undefined)).toBe(false);
      expect(isNumeric({})).toBe(false);
      expect(isNumeric([])).toBe(false);
      expect(isNumeric(true)).toBe(false);
      expect(isNumeric(false)).toBe(false);
      expect(isNumeric('  ')).toBe(false);
      expect(isNumeric(NaN)).toBe(false);
      expect(isNumeric(Infinity)).toBe(false);
    });
  });

  describe('isEmpty', () => {
    it('should return true for empty values', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty('')).toBe(true);
      expect(isEmpty('   ')).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
    });

    it('should return false for non-empty values', () => {
      expect(isEmpty('hello')).toBe(false);
      expect(isEmpty('  hello  ')).toBe(false);
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
      expect(isEmpty([1, 2, 3])).toBe(false);
      expect(isEmpty({ key: 'value' })).toBe(false);
      expect(isEmpty(123)).toBe(false);
      expect(isEmpty(-1)).toBe(false);
    });

    it('should handle special cases correctly', () => {
      expect(isEmpty(0)).toBe(false); // Zero is not empty
      expect(isEmpty(false)).toBe(false); // False is not empty
      expect(isEmpty('0')).toBe(false); // String zero is not empty
      expect(isEmpty([null])).toBe(false); // Array with null is not empty
      expect(isEmpty({ length: 0 })).toBe(false); // Object with length property is not empty
    });
  });

  describe('getSize', () => {
    it('should return correct size for strings', () => {
      expect(getSize('hello')).toBe(5);
      expect(getSize('')).toBe(0);
      expect(getSize('  test  ')).toBe(8);
      expect(getSize('unicode: 🚀')).toBe(11); // Emoji takes 2 characters
    });

    it('should return correct size for arrays', () => {
      expect(getSize([1, 2, 3])).toBe(3);
      expect(getSize([])).toBe(0);
      expect(getSize(['a', 'b', 'c', 'd'])).toBe(4);
      expect(getSize([null, undefined, false])).toBe(3);
    });

    it('should return correct size for numbers', () => {
      expect(getSize(123)).toBe(123);
      expect(getSize(0)).toBe(0);
      expect(getSize(-5)).toBe(-5);
      expect(getSize(3.14)).toBe(3.14);
    });

    it('should return correct size for objects', () => {
      expect(getSize({})).toBe(0);
      expect(getSize({ a: 1 })).toBe(1);
      expect(getSize({ a: 1, b: 2, c: 3 })).toBe(3);
      expect(getSize({ name: 'test', age: 25, active: true })).toBe(3);
    });

    it('should handle null and undefined', () => {
      expect(getSize(null)).toBe(0);
      expect(getSize(undefined)).toBe(0);
    });

    it('should handle boolean values', () => {
      expect(getSize(true)).toBe(0);
      expect(getSize(false)).toBe(0);
    });
  });

  describe('parseParameters', () => {
    it('should parse single parameter', () => {
      expect(parseParameters('min:5')).toEqual(['5']);
      expect(parseParameters('max:100')).toEqual(['100']);
      expect(parseParameters('regex:^[a-z]+$')).toEqual(['^[a-z]+$']);
    });

    it('should parse multiple parameters', () => {
      expect(parseParameters('between:5,10')).toEqual(['5', '10']);
      expect(parseParameters('in:apple,banana,orange')).toEqual(['apple', 'banana', 'orange']);
      expect(parseParameters('required_if:type,premium,status,active')).toEqual(['type', 'premium', 'status', 'active']);
    });

    it('should handle rules without parameters', () => {
      expect(parseParameters('required')).toEqual([]);
      expect(parseParameters('email')).toEqual([]);
      expect(parseParameters('numeric')).toEqual([]);
    });

    it('should handle empty parameters', () => {
      expect(parseParameters('test:')).toEqual(['']);
      expect(parseParameters('rule:,')).toEqual(['', '']);
      expect(parseParameters('multi:a,,c')).toEqual(['a', '', 'c']);
    });

    it('should handle special characters in parameters', () => {
      expect(parseParameters('regex:[a-zA-Z0-9@._-]+')).toEqual(['[a-zA-Z0-9@._-]+']);
      expect(parseParameters('contains: hello world ')).toEqual([' hello world ']);
      expect(parseParameters('custom:test,with:colon')).toEqual(['test', 'with:colon']);
    });

    it('should preserve whitespace in parameters', () => {
      expect(parseParameters('message: This is a message ')).toEqual([' This is a message ']);
      expect(parseParameters('between: 5 , 10 ')).toEqual([' 5 ', ' 10 ']);
    });
  });

  describe('formatMessage', () => {
    it('should replace :attribute placeholder', () => {
      const message = 'The :attribute field is required.';
      const formatted = formatMessage(message, 'email');
      expect(formatted).toBe('The email field is required.');
    });

    it('should replace multiple :attribute placeholders', () => {
      const message = 'The :attribute field must be a valid :attribute.';
      const formatted = formatMessage(message, 'email');
      expect(formatted).toBe('The email field must be a valid email.');
    });

    it('should replace parameter placeholders', () => {
      const message = 'The :attribute field must be at least :min characters.';
      const formatted = formatMessage(message, 'password', ['8']);
      expect(formatted).toBe('The password field must be at least 8 characters.');
    });

    it('should replace multiple parameter placeholders', () => {
      const message = 'The :attribute field must be between :min and :max characters.';
      const formatted = formatMessage(message, 'username', ['3', '20']);
      expect(formatted).toBe('The username field must be between 3 and 20 characters.');
    });

    it('should handle missing parameters gracefully', () => {
      const message = 'The :attribute field must be at least :min characters.';
      const formatted = formatMessage(message, 'password');
      expect(formatted).toBe('The password field must be at least :min characters.');
    });

    it('should handle excess parameters', () => {
      const message = 'The :attribute field is required.';
      const formatted = formatMessage(message, 'email', ['extra', 'params']);
      expect(formatted).toBe('The email field is required.');
    });

    it('should handle empty attribute name', () => {
      const message = 'The :attribute field is required.';
      const formatted = formatMessage(message, '');
      expect(formatted).toBe('The  field is required.');
    });

    it('should handle message without placeholders', () => {
      const message = 'This field is invalid.';
      const formatted = formatMessage(message, 'test', ['param']);
      expect(formatted).toBe('This field is invalid.');
    });

    it('should handle complex parameter patterns', () => {
      const message = 'The :attribute must be one of: :values.';
      const formatted = formatMessage(message, 'status', ['active,inactive,pending']);
      expect(formatted).toBe('The status must be one of: active,inactive,pending.');
    });

    it('should handle special characters in attribute names', () => {
      const message = 'The :attribute field is invalid.';
      const formatted = formatMessage(message, 'user_email');
      expect(formatted).toBe('The user_email field is invalid.');
    });
  });
});
