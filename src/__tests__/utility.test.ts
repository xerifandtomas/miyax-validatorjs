import { validate } from '../validator.js';

describe('Utility Validation Rules', () => {
  describe('required rule', () => {
    it('should pass for non-empty values', () => {
      const result = validate({ name: 'John' }, { name: 'required' });
      expect(result.valid).toBe(true);
    });

    it('should fail for empty string', () => {
      const result = validate({ name: '' }, { name: 'required' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('required');
    });

    it('should fail for null', () => {
      const result = validate({ name: null }, { name: 'required' });
      expect(result.valid).toBe(false);
    });

    it('should fail for undefined', () => {
      const result = validate({ name: undefined }, { name: 'required' });
      expect(result.valid).toBe(false);
    });

    it('should fail for empty array', () => {
      const result = validate({ items: [] }, { items: 'required' });
      expect(result.valid).toBe(false);
    });

    it('should fail for empty object', () => {
      const result = validate({ data: {} }, { data: 'required' });
      expect(result.valid).toBe(false);
    });
  });

  describe('filled rule', () => {
    it('should pass for non-empty values', () => {
      const result = validate({ name: 'John' }, { name: 'filled' });
      expect(result.valid).toBe(true);
    });

    it('should fail for empty values when present', () => {
      const result = validate({ name: '' }, { name: 'filled' });
      expect(result.valid).toBe(false);
    });
  });

  describe('nullable rule', () => {
    it('should pass for any value including null', () => {
      const result = validate({ name: null }, { name: 'nullable' });
      expect(result.valid).toBe(true);

      const result2 = validate({ name: 'John' }, { name: 'nullable' });
      expect(result2.valid).toBe(true);
    });
  });

  describe('present rule', () => {
    it('should pass when field is present', () => {
      const result = validate({ name: '' }, { name: 'present' });
      expect(result.valid).toBe(true);
    });

    it('should fail when field is missing', () => {
      const result = validate({}, { name: 'present' });
      expect(result.valid).toBe(false);
    });
  });

  describe('missing rule', () => {
    it('should pass when field is missing', () => {
      const result = validate({}, { name: 'missing' });
      expect(result.valid).toBe(true);
    });

    it('should fail when field is present', () => {
      const result = validate({ name: 'John' }, { name: 'missing' });
      expect(result.valid).toBe(false);
    });
  });

  describe('required_if rule', () => {
    it('should require field when condition is met', () => {
      const data = { type: 'premium', subscription: '' };
      const rules = { subscription: 'required_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });

    it('should not require field when condition is not met', () => {
      const data = { type: 'basic', subscription: '' };
      const rules = { subscription: 'required_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should pass when condition is met and field has value', () => {
      const data = { type: 'premium', subscription: 'gold' };
      const rules = { subscription: 'required_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('present_if rule', () => {
    it('should require field presence when condition is met', () => {
      const data = { type: 'premium' };
      const rules = { subscription: 'present_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });

    it('should not require field presence when condition is not met', () => {
      const data = { type: 'basic' };
      const rules = { subscription: 'present_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should pass when condition is met and field is present', () => {
      const data = { type: 'premium', subscription: '' };
      const rules = { subscription: 'present_if:type,premium' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('missing_if rule', () => {
    it('should require field absence when condition is met', () => {
      const data = { type: 'guest', password: 'secret' };
      const rules = { password: 'missing_if:type,guest' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });

    it('should not require field absence when condition is not met', () => {
      const data = { type: 'user', password: 'secret' };
      const rules = { password: 'missing_if:type,guest' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should pass when condition is met and field is absent', () => {
      const data = { type: 'guest' };
      const rules = { password: 'missing_if:type,guest' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('sometimes rule', () => {
    it('should validate field when present', () => {
      const data = { name: 'Jo' };
      const rules = { name: 'sometimes|min:3' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });

    it('should pass when field is absent', () => {
      const data = {};
      const rules = { name: 'sometimes|min:3' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should pass when field is present and valid', () => {
      const data = { name: 'John' };
      const rules = { name: 'sometimes|min:3' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });
});
