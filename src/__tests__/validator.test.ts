import { validate, createValidator } from '../validator.js';

describe('Validator Class', () => {
  describe('basic validation', () => {
    it('should validate simple rules', () => {
      const data = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25
      };

      const rules = {
        name: 'required|string|min:2',
        email: 'required|email',
        age: 'required|numeric|min:18'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return errors for invalid data', () => {
      const data = {
        name: '',
        email: 'invalid-email',
        age: 15
      };

      const rules = {
        name: 'required|string|min:2',
        email: 'required|email',
        age: 'required|numeric|min:18'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should handle empty rules', () => {
      const data = { name: 'John' };
      const rules = {};
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should handle missing fields gracefully', () => {
      const data = {};
      const rules = { name: 'string|min:2' }; // No required rule
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('rule parsing', () => {
    it('should handle array of rules', () => {
      const data = { name: 'John' };
      const rules = { name: ['required', 'string', 'min:2'] };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should handle mixed rule formats', () => {
      const data = { name: 'John', email: 'john@example.com' };
      const rules = {
        name: ['required', 'string|min:2'],
        email: 'required|email'
      };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should handle rule objects with custom messages', () => {
      const data = { name: '' };
      const rules = {
        name: [
          { rule: 'required', message: 'Custom required message' },
          'string'
        ]
      };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toBe('Custom required message');
    });
  });

  describe('custom rules', () => {
    it('should allow adding custom rules', () => {
      const validator = createValidator();

      validator.addRule('custom_even', (value: any) => {
        return parseInt(value) % 2 === 0;
      }, 'The :attribute must be an even number.');

      const result = validator.validate({ number: 4 }, { number: 'custom_even' });
      expect(result.valid).toBe(true);

      const result2 = validator.validate({ number: 5 }, { number: 'custom_even' });
      expect(result2.valid).toBe(false);
      expect(result2.errors[0].message).toContain('even number');
    });

    it('should allow adding custom rules without custom messages', () => {
      const validator = createValidator();

      validator.addRule('always_pass', () => true);

      const result = validator.validate({ field: 'anything' }, { field: 'always_pass' });
      expect(result.valid).toBe(true);
    });

    it('should handle custom rule errors gracefully', () => {
      const validator = createValidator();

      validator.addRule('error_rule', () => {
        throw new Error('Custom error');
      });

      const result = validator.validate({ field: 'test' }, { field: 'error_rule' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain('Validation error');
    });
  });

  describe('custom messages', () => {
    it('should allow custom validation messages', () => {
      const validator = createValidator();

      validator.setMessages({
        required: 'El campo :attribute es obligatorio.',
        email: 'El campo :attribute debe ser un email válido.'
      });

      const result = validator.validate(
        { email: 'invalid' },
        { email: 'required|email' }
      );

      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain('email válido');
    });

    it('should preserve existing messages when setting new ones', () => {
      const validator = createValidator();

      validator.setMessages({
        required: 'Custom required message'
      });

      const result = validator.validate(
        { email: '' },  // Empty email triggers both required and email rules
        { email: 'required|email' }
      );

      expect(result.valid).toBe(false);
      const messages = result.errors.map(e => e.message);
      expect(messages.some(m => m.includes('Custom required message'))).toBe(true);
    });
  });

  describe('array rules', () => {
    it('should validate arrays', () => {
      const data = {
        tags: ['javascript', 'validation', 'npm']
      };

      const rules = {
        tags: ['required', 'array', 'min:2']
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should handle empty arrays with required rule', () => {
      const data = { tags: [] };
      const rules = { tags: 'required|array' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });
  });

  describe('utility rules', () => {
    it('should handle required_if rule', () => {
      const data = {
        type: 'premium',
        credit_card: '1234-5678-9012-3456'
      };

      const rules = {
        credit_card: 'required_if:type,premium'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);

      const data2 = {
        type: 'premium',
        credit_card: ''
      };

      const result2 = validate(data2, rules);
      expect(result2.valid).toBe(false);
    });

    it('should handle nullable fields correctly', () => {
      const data = { optional_field: null };
      const rules = { optional_field: 'nullable|string' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('validator instance methods', () => {
    it('should return available rules', () => {
      const validator = createValidator();
      const rules = validator.getAvailableRules();
      expect(Array.isArray(rules)).toBe(true);
      expect(rules.length).toBeGreaterThan(0);
      expect(rules).toContain('required');
      expect(rules).toContain('email');
      expect(rules).toContain('numeric');
    });

    it('should check if rule exists', () => {
      const validator = createValidator();
      expect(validator.hasRule('required')).toBe(true);
      expect(validator.hasRule('email')).toBe(true);
      expect(validator.hasRule('nonexistent_rule')).toBe(false);
    });

    it('should handle unknown rules gracefully', () => {
      const data = { field: 'value' };
      const rules = { field: 'nonexistent_rule' };

      expect(() => {
        validate(data, rules);
      }).toThrow('Unknown validation rule: nonexistent_rule');
    });
  });

  describe('error handling', () => {
    it('should provide detailed error information', () => {
      const data = {
        name: '',
        email: 'invalid',
        age: 'not-a-number'
      };

      const rules = {
        name: 'required',
        email: 'email',
        age: 'numeric'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors).toHaveLength(3);

      const nameError = result.errors.find(e => e.field === 'name');
      expect(nameError).toBeDefined();
      expect(nameError?.rule).toBe('required');
      expect(nameError?.value).toBe('');

      const emailError = result.errors.find(e => e.field === 'email');
      expect(emailError).toBeDefined();
      expect(emailError?.rule).toBe('email');

      const ageError = result.errors.find(e => e.field === 'age');
      expect(ageError).toBeDefined();
      expect(ageError?.rule).toBe('numeric');
    });

    it('should handle multiple rules on single field', () => {
      const data = { password: '' }; // Empty password triggers required rule
      const rules = { password: 'required|string|min:8' };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('edge cases', () => {
    it('should handle boolean values correctly', () => {
      const data = {
        active: true,
        disabled: false,
        maybe: 'true'
      };

      const rules = {
        active: 'boolean',
        disabled: 'boolean',
        maybe: 'boolean'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should handle zero values', () => {
      const data = { count: 0 };
      const rules = { count: 'numeric|min:0' };
      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should handle whitespace-only strings', () => {
      const data = { name: '   ' };
      const rules = { name: 'required' };
      const result = validate(data, rules);
      expect(result.valid).toBe(false);
    });
  });
});
