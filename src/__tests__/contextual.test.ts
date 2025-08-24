import { validate } from '../validator.js';

describe('Contextual Validation Rules', () => {
  describe('min rule - contextual behavior', () => {
    it('should work with strings (character count)', () => {
      const result = validate({ text: 'hello' }, { text: 'min:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ text: 'hi' }, { text: 'min:3' });
      expect(result2.valid).toBe(false);
    });

    it('should work with numbers (value)', () => {
      const result = validate({ age: 25 }, { age: 'numeric|min:18' });
      expect(result.valid).toBe(true);

      const result2 = validate({ age: 15 }, { age: 'numeric|min:18' });
      expect(result2.valid).toBe(false);
    });

    it('should work with arrays (item count)', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|min:2' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1] }, { items: 'array|min:2' });
      expect(result2.valid).toBe(false);
    });

    it('should pass for empty values', () => {
      const result = validate({ text: '' }, { text: 'min:3' });
      expect(result.valid).toBe(true);
    });
  });

  describe('max rule - contextual behavior', () => {
    it('should work with strings (character count)', () => {
      const result = validate({ text: 'hi' }, { text: 'max:5' });
      expect(result.valid).toBe(true);

      const result2 = validate({ text: 'hello world' }, { text: 'max:5' });
      expect(result2.valid).toBe(false);
    });

    it('should work with numbers (value)', () => {
      const result = validate({ score: 85 }, { score: 'numeric|max:100' });
      expect(result.valid).toBe(true);

      const result2 = validate({ score: 150 }, { score: 'numeric|max:100' });
      expect(result2.valid).toBe(false);
    });

    it('should work with arrays (item count)', () => {
      const result = validate({ items: [1, 2] }, { items: 'array|max:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1, 2, 3, 4] }, { items: 'array|max:3' });
      expect(result2.valid).toBe(false);
    });
  });

  describe('between rule - contextual behavior', () => {
    it('should work with strings (character count)', () => {
      const result = validate({ text: 'hello' }, { text: 'between:3,10' });
      expect(result.valid).toBe(true);

      const result2 = validate({ text: 'hi' }, { text: 'between:3,10' });
      expect(result2.valid).toBe(false);
    });

    it('should work with numbers (value)', () => {
      const result = validate({ age: 25 }, { age: 'numeric|between:18,65' });
      expect(result.valid).toBe(true);

      const result2 = validate({ age: 70 }, { age: 'numeric|between:18,65' });
      expect(result2.valid).toBe(false);
    });

    it('should work with arrays (item count)', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|between:2,5' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1] }, { items: 'array|between:2,5' });
      expect(result2.valid).toBe(false);
    });
  });

  describe('size rule - contextual behavior', () => {
    it('should work with strings (character count)', () => {
      const result = validate({ text: 'hello' }, { text: 'size:5' });
      expect(result.valid).toBe(true);

      const result2 = validate({ text: 'hi' }, { text: 'size:5' });
      expect(result2.valid).toBe(false);
    });

    it('should work with numbers (exact value)', () => {
      const result = validate({ count: 10 }, { count: 'numeric|size:10' });
      expect(result.valid).toBe(true);

      const result2 = validate({ count: 15 }, { count: 'numeric|size:10' });
      expect(result2.valid).toBe(false);
    });

    it('should work with arrays (exact item count)', () => {
      const result = validate({ items: [1, 2, 3] }, { items: 'array|size:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ items: [1, 2] }, { items: 'array|size:3' });
      expect(result2.valid).toBe(false);
    });
  });

  describe('same rule - contextual behavior', () => {
    it('should work with any value types', () => {
      const data = { password: 'secret', password_confirmation: 'secret' };
      const result = validate(data, { password_confirmation: 'same:password' });
      expect(result.valid).toBe(true);

      const data2 = { password: 'secret', password_confirmation: 'different' };
      const result2 = validate(data2, { password_confirmation: 'same:password' });
      expect(result2.valid).toBe(false);
    });

    it('should work with numbers', () => {
      const data = { amount1: 100, amount2: 100 };
      const result = validate(data, { amount2: 'same:amount1' });
      expect(result.valid).toBe(true);
    });
  });

  describe('different rule - contextual behavior', () => {
    it('should work with any value types', () => {
      const data = { current_password: 'old', new_password: 'new' };
      const result = validate(data, { new_password: 'different:current_password' });
      expect(result.valid).toBe(true);

      const data2 = { current_password: 'same', new_password: 'same' };
      const result2 = validate(data2, { new_password: 'different:current_password' });
      expect(result2.valid).toBe(false);
    });
  });
});
