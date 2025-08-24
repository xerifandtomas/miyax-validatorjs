import { defaultMessages, getMessage } from '../messages.js';

describe('Messages System', () => {
  describe('defaultMessages', () => {
    it('should contain all basic validation rules', () => {
      expect(defaultMessages.required).toBeDefined();
      expect(defaultMessages.email).toBeDefined();
      expect(defaultMessages.numeric).toBeDefined();
      expect(defaultMessages.string).toBeDefined();
      expect(defaultMessages.boolean).toBeDefined();
      expect(defaultMessages.array).toBeDefined();
    });

    it('should contain contextual rules', () => {
      expect(defaultMessages.min).toBeDefined();
      expect(defaultMessages.max).toBeDefined();
      expect(defaultMessages.between).toBeDefined();
      expect(defaultMessages.size).toBeDefined();
      expect(defaultMessages.same).toBeDefined();
      expect(defaultMessages.different).toBeDefined();
    });

    it('should contain string-specific rules', () => {
      expect(defaultMessages.alpha).toBeDefined();
      expect(defaultMessages.alpha_dash).toBeDefined();
      expect(defaultMessages.alpha_num).toBeDefined();
      expect(defaultMessages.starts_with).toBeDefined();
      expect(defaultMessages.ends_with).toBeDefined();
      expect(defaultMessages.contains).toBeDefined();
      expect(defaultMessages.regex).toBeDefined();
      expect(defaultMessages.url).toBeDefined();
      expect(defaultMessages.uuid).toBeDefined();
      expect(defaultMessages.ip).toBeDefined();
      expect(defaultMessages.json).toBeDefined();
    });

    it('should contain array-specific rules', () => {
      expect(defaultMessages.in).toBeDefined();
      expect(defaultMessages.not_in).toBeDefined();
      expect(defaultMessages.distinct).toBeDefined();
    });

    it('should contain utility rules', () => {
      expect(defaultMessages.nullable).toBeDefined();
      expect(defaultMessages.present).toBeDefined();
      expect(defaultMessages.required_if).toBeDefined();
      expect(defaultMessages.present_if).toBeDefined();
      expect(defaultMessages.filled).toBeDefined();
      expect(defaultMessages.missing).toBeDefined();
      expect(defaultMessages.missing_if).toBeDefined();
      expect(defaultMessages.sometimes).toBeDefined();
    });

    it('should contain date rules', () => {
      expect(defaultMessages.date).toBeDefined();
      expect(defaultMessages.before).toBeDefined();
      expect(defaultMessages.after).toBeDefined();
      expect(defaultMessages.before_or_equal).toBeDefined();
      expect(defaultMessages.after_or_equal).toBeDefined();
      expect(defaultMessages.date_format).toBeDefined();
      expect(defaultMessages.timezone).toBeDefined();
    });

    it('should contain file rules', () => {
      expect(defaultMessages.file).toBeDefined();
      expect(defaultMessages.image).toBeDefined();
      expect(defaultMessages.mimes).toBeDefined();
      expect(defaultMessages.mimetypes).toBeDefined();
      expect(defaultMessages.extensions).toBeDefined();
      expect(defaultMessages.dimensions).toBeDefined();
    });

    it('should have proper message format with placeholders', () => {
      expect(defaultMessages.required).toContain(':attribute');
      expect(defaultMessages.min).toContain(':attribute');
      expect(defaultMessages.min).toContain(':min');
      expect(defaultMessages.between).toContain(':min');
      expect(defaultMessages.between).toContain(':max');
      expect(defaultMessages.in).toContain(':0');
    });
  });

  describe('getMessage', () => {
    it('should return default message for known rules', () => {
      const message = getMessage('required');
      expect(message).toBe(defaultMessages.required);
      expect(message).toContain(':attribute');
    });

    it('should return custom message when provided', () => {
      const customMessages = {
        required: 'El campo :attribute es obligatorio.'
      };
      const message = getMessage('required', customMessages);
      expect(message).toBe('El campo :attribute es obligatorio.');
    });

    it('should fallback to default when custom message not found', () => {
      const customMessages = {
        email: 'Custom email message'
      };
      const message = getMessage('required', customMessages);
      expect(message).toBe(defaultMessages.required);
    });

    it('should return generic message for unknown rules', () => {
      const message = getMessage('unknown_rule');
      expect(message).toContain('Validation error');
      expect(message).toContain(':attribute');
    });

    it('should handle empty custom messages object', () => {
      const message = getMessage('required', {});
      expect(message).toBe(defaultMessages.required);
    });

    it('should handle null custom messages', () => {
      const message = getMessage('required', null);
      expect(message).toBe(defaultMessages.required);
    });

    it('should handle undefined custom messages', () => {
      const message = getMessage('required', undefined);
      expect(message).toBe(defaultMessages.required);
    });

    it('should prioritize custom messages over defaults', () => {
      const customMessages = {
        required: 'Custom required message',
        email: 'Custom email message',
        min: 'Custom min message'
      };

      expect(getMessage('required', customMessages)).toBe('Custom required message');
      expect(getMessage('email', customMessages)).toBe('Custom email message');
      expect(getMessage('min', customMessages)).toBe('Custom min message');
    });

    it('should handle all default rule types', () => {
      const ruleTypes = [
        'required', 'email', 'numeric', 'string', 'boolean', 'array',
        'min', 'max', 'between', 'size', 'same', 'different',
        'alpha', 'alpha_dash', 'alpha_num', 'regex', 'url', 'uuid',
        'in', 'not_in', 'distinct', 'nullable', 'present',
        'date', 'before', 'after', 'file', 'image', 'required_if',
        'present_if', 'filled', 'missing', 'missing_if', 'sometimes'
      ];

      ruleTypes.forEach(rule => {
        const message = getMessage(rule);
        expect(typeof message).toBe('string');
        expect(message.length).toBeGreaterThan(0);
        expect(message).toContain(':attribute');
      });
    });

    it('should preserve case and special characters in rule names', () => {
      const message = getMessage('REQUIRED');
      expect(message).toContain('Validation error');
      expect(message).toContain('REQUIRED');
    });

    it('should handle empty rule names', () => {
      const message = getMessage('');
      expect(message).toContain('Validation error');
    });

    it('should handle rule names with special characters', () => {
      const message = getMessage('custom-rule_with.special@chars');
      expect(message).toContain('Validation error');
      expect(message).toContain('custom-rule_with.special@chars');
    });
  });
});
