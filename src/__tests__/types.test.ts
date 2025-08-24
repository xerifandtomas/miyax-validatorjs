import { ValidationError, ValidationResult } from '../types.js';

describe('Type Definitions', () => {
  describe('ValidationError', () => {
    it('should have correct error structure', () => {
      const error: ValidationError = {
        field: 'email',
        rule: 'email',
        value: 'invalid-email',
        message: 'The email field must be a valid email address.'
      };

      expect(error.field).toBe('email');
      expect(error.rule).toBe('email');
      expect(error.value).toBe('invalid-email');
      expect(error.message).toContain('valid email');
    });

    it('should allow optional value', () => {
      const error: ValidationError = {
        field: 'name',
        rule: 'required',
        message: 'The name field is required.'
      };

      expect(error.field).toBe('name');
      expect(error.rule).toBe('required');
      expect(error.value).toBeUndefined();
      expect(error.message).toContain('required');
    });
  });

  describe('ValidationResult', () => {
    it('should have correct result structure for valid data', () => {
      const result: ValidationResult = {
        valid: true,
        errors: []
      };

      expect(result.valid).toBe(true);
      expect(Array.isArray(result.errors)).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should have correct result structure for invalid data', () => {
      const result: ValidationResult = {
        valid: false,
        errors: [
          {
            field: 'email',
            rule: 'email',
            value: 'invalid',
            message: 'Invalid email'
          }
        ]
      };

      expect(result.valid).toBe(false);
      expect(Array.isArray(result.errors)).toBe(true);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].field).toBe('email');
    });
  });
});
