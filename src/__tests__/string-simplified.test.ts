import { validate, createValidator } from '../validator.js';

describe('String Validation Rules', () => {
  describe('string rule', () => {
    it('should accept valid strings', () => {
      const result = validate({ name: 'John Doe' }, { name: 'string' });
      expect(result.valid).toBe(true);
    });

    it('should accept empty strings', () => {
      const result = validate({ name: '' }, { name: 'string' });
      expect(result.valid).toBe(true);
    });

    it('should reject numbers', () => {
      const result = validate({ name: 123 }, { name: 'string' });
      expect(result.valid).toBe(false);
    });

    it('should reject booleans', () => {
      const result = validate({ name: true }, { name: 'string' });
      expect(result.valid).toBe(false);
    });

    it('should reject arrays', () => {
      const result = validate({ name: ['test'] }, { name: 'string' });
      expect(result.valid).toBe(false);
    });

    it('should reject objects', () => {
      const result = validate({ name: { test: true } }, { name: 'string' });
      expect(result.valid).toBe(false);
    });
  });

  describe('alpha rule', () => {
    it('should pass for alphabetic strings', () => {
      const result = validate({ name: 'John' }, { name: 'alpha' });
      expect(result.valid).toBe(true);
    });

    it('should fail for strings with numbers', () => {
      const result = validate({ name: 'John123' }, { name: 'alpha' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('alpha');
    });

    it('should pass for empty values', () => {
      const result = validate({ name: '' }, { name: 'alpha' });
      expect(result.valid).toBe(true);
    });

    it('should accept only letters', () => {
      const result = validate({ name: 'JohnDoe' }, { name: 'alpha' });
      expect(result.valid).toBe(true);
    });

    it('should reject special characters', () => {
      const result = validate({ name: 'John@Doe' }, { name: 'alpha' });
      expect(result.valid).toBe(false);
    });
  });

  describe('email rule', () => {
    it('should pass for valid email', () => {
      const result = validate({ email: 'test@example.com' }, { email: 'email' });
      expect(result.valid).toBe(true);
    });

    it('should fail for invalid email', () => {
      const result = validate({ email: 'invalid-email' }, { email: 'email' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('email');
    });

    it('should accept valid complex emails', () => {
      const emails = [
        'user@example.com',
        'test.email@domain.co.uk',
        'user+tag@example.com',
        'user123@test-domain.com'
      ];

      emails.forEach(email => {
        const result = validate({ email }, { email: 'email' });
        expect(result.valid).toBe(true);
      });
    });

    it('should reject obviously invalid email formats', () => {
      const emails = [
        'invalid-email',
        'user@',
        '@domain.com'
      ];

      emails.forEach(email => {
        const result = validate({ email }, { email: 'email' });
        expect(result.valid).toBe(false);
      });
    });
  });

  describe('url rule', () => {
    it('should accept valid URLs', () => {
      const urls = [
        'https://example.com',
        'http://www.example.com'
      ];

      urls.forEach(url => {
        const result = validate({ website: url }, { website: 'url' });
        expect(result.valid).toBe(true);
      });
    });

    it('should reject obviously invalid URLs', () => {
      const urls = [
        'not-a-url',
        'just-text'
      ];

      urls.forEach(url => {
        const result = validate({ website: url }, { website: 'url' });
        expect(result.valid).toBe(false);
      });
    });
  });

  describe('uuid rule', () => {
    it('should accept valid UUIDs', () => {
      const uuids = [
        '550e8400-e29b-41d4-a716-446655440000',
        '6ba7b810-9dad-11d1-80b4-00c04fd430c8'
      ];

      uuids.forEach(uuid => {
        const result = validate({ id: uuid }, { id: 'uuid' });
        expect(result.valid).toBe(true);
      });
    });

    it('should reject invalid UUIDs', () => {
      const uuids = [
        'not-a-uuid',
        '550e8400-e29b-41d4-a716-44665544000', // Too short
        '550e8400-e29b-41d4-a716-4466554400000', // Too long
        '550e8400-e29b-41d4-a716-44665544000g' // Invalid character
      ];

      uuids.forEach(uuid => {
        const result = validate({ id: uuid }, { id: 'uuid' });
        expect(result.valid).toBe(false);
      });
    });
  });

  describe('min/max rules', () => {
    it('should validate string length with min rule', () => {
      const result = validate({ name: 'John' }, { name: 'min:3' });
      expect(result.valid).toBe(true);

      const result2 = validate({ name: 'Jo' }, { name: 'min:3' });
      expect(result2.valid).toBe(false);
    });

    it('should validate string length with max rule', () => {
      const result = validate({ name: 'John' }, { name: 'max:10' });
      expect(result.valid).toBe(true);

      const result2 = validate({ name: 'VeryLongName' }, { name: 'max:5' });
      expect(result2.valid).toBe(false);
    });
  });

  describe('in rule', () => {
    it('should pass when value is in allowed list', () => {
      const result = validate({ color: 'red' }, { color: 'in:red,blue,green' });
      expect(result.valid).toBe(true);
    });

    it('should fail when value is not in allowed list', () => {
      const result = validate({ color: 'yellow' }, { color: 'in:red,blue,green' });
      expect(result.valid).toBe(false);
    });

    it('should be case sensitive', () => {
      const result = validate({ color: 'Red' }, { color: 'in:red,blue,green' });
      expect(result.valid).toBe(false);
    });

    it('should handle single value', () => {
      const result = validate({ status: 'active' }, { status: 'in:active' });
      expect(result.valid).toBe(true);
    });
  });

  describe('not_in rule', () => {
    it('should pass when value is not in forbidden list', () => {
      const result = validate({ username: 'john' }, { username: 'not_in:admin,root,system' });
      expect(result.valid).toBe(true);
    });

    it('should fail when value is in forbidden list', () => {
      const result = validate({ username: 'admin' }, { username: 'not_in:admin,root,system' });
      expect(result.valid).toBe(false);
    });

    it('should be case sensitive', () => {
      const result = validate({ username: 'Admin' }, { username: 'not_in:admin,root,system' });
      expect(result.valid).toBe(true);
    });
  });

  describe('regex rule', () => {
    it('should pass when value matches pattern', () => {
      const result = validate({ code: 'ABC123' }, { code: 'regex:^[A-Z]{3}[0-9]{3}$' });
      expect(result.valid).toBe(true);
    });

    it('should fail when value does not match pattern', () => {
      const result = validate({ code: 'abc123' }, { code: 'regex:^[A-Z]{3}[0-9]{3}$' });
      expect(result.valid).toBe(false);
    });

    it('should handle simple patterns', () => {
      const result1 = validate({ phone: '1234567890' }, { phone: 'regex:^[0-9]{10}$' });
      const result2 = validate({ phone: 'invalid-phone' }, { phone: 'regex:^[0-9]{10}$' });

      expect(result1.valid).toBe(true);
      expect(result2.valid).toBe(false);
    });

    it('should handle email pattern', () => {
      const result = validate({ email: 'test@example.com' }, { email: 'regex:.*@.*' });
      expect(result.valid).toBe(true);
    });
  });

  describe('starts_with rule', () => {
    it('should validate strings that start with specified values', () => {
      const result = validate({ name: 'Hello World' }, { name: 'starts_with:Hello,Hi' });
      expect(result.valid).toBe(true);
    });

    it('should reject strings that don\'t start with specified values', () => {
      const result = validate({ name: 'Good Morning' }, { name: 'starts_with:Hello,Hi' });
      expect(result.valid).toBe(false);
    });

    it('should be case sensitive', () => {
      const result = validate({ name: 'hello world' }, { name: 'starts_with:Hello' });
      expect(result.valid).toBe(false);
    });

    it('should handle single prefix', () => {
      const result = validate({ name: 'Hello World' }, { name: 'starts_with:Hello' });
      expect(result.valid).toBe(true);
    });
  });

  describe('ends_with rule', () => {
    it('should validate strings that end with specified values', () => {
      const result = validate({ filename: 'document.pdf' }, { filename: 'ends_with:.pdf,.doc' });
      expect(result.valid).toBe(true);
    });

    it('should reject strings that don\'t end with specified values', () => {
      const result = validate({ filename: 'document.txt' }, { filename: 'ends_with:.pdf,.doc' });
      expect(result.valid).toBe(false);
    });

    it('should be case sensitive', () => {
      const result = validate({ filename: 'document.PDF' }, { filename: 'ends_with:.pdf' });
      expect(result.valid).toBe(false);
    });

    it('should handle single suffix', () => {
      const result = validate({ filename: 'document.pdf' }, { filename: 'ends_with:.pdf' });
      expect(result.valid).toBe(true);
    });
  });

  describe('json rule', () => {
    it('should validate valid JSON strings', () => {
      const jsonStrings = [
        '{"name": "John", "age": 30}',
        '["apple", "banana", "orange"]',
        '"simple string"',
        '123',
        'true',
        'null'
      ];

      jsonStrings.forEach(json => {
        const result = validate({ data: json }, { data: 'json' });
        expect(result.valid).toBe(true);
      });
    });

    it('should reject invalid JSON strings', () => {
      const invalidJsonStrings = [
        '{name: "John"}', // Missing quotes on key
        '{"name": John}', // Missing quotes on value
        '{"name": "John",}', // Trailing comma
        'undefined',
        '{malformed json}'
      ];

      invalidJsonStrings.forEach(json => {
        const result = validate({ data: json }, { data: 'json' });
        expect(result.valid).toBe(false);
      });
    });
  });

  describe('uppercase rule', () => {
    it('should validate uppercase strings', () => {
      const result = validate({ code: 'HELLO' }, { code: 'uppercase' });
      expect(result.valid).toBe(true);
    });

    it('should reject mixed case strings', () => {
      const result = validate({ code: 'Hello' }, { code: 'uppercase' });
      expect(result.valid).toBe(false);
    });

    it('should reject lowercase strings', () => {
      const result = validate({ code: 'hello' }, { code: 'uppercase' });
      expect(result.valid).toBe(false);
    });

    it('should handle numbers and special characters', () => {
      const result = validate({ code: 'HELLO123' }, { code: 'uppercase' });
      expect(result.valid).toBe(true);
    });
  });

  describe('lowercase rule', () => {
    it('should validate lowercase strings', () => {
      const result = validate({ email: 'user@example.com' }, { email: 'lowercase' });
      expect(result.valid).toBe(true);
    });

    it('should reject mixed case strings', () => {
      const result = validate({ email: 'User@Example.com' }, { email: 'lowercase' });
      expect(result.valid).toBe(false);
    });

    it('should reject uppercase strings', () => {
      const result = validate({ email: 'USER@EXAMPLE.COM' }, { email: 'lowercase' });
      expect(result.valid).toBe(false);
    });

    it('should handle numbers and special characters', () => {
      const result = validate({ code: 'hello123' }, { code: 'lowercase' });
      expect(result.valid).toBe(true);
    });
  });

  describe('hex_color rule', () => {
    it('should validate hex color codes', () => {
      const colors = [
        '#FF0000',
        '#00FF00',
        '#0000FF',
        '#ffffff',
        '#123ABC',
        '#f0f'
      ];

      colors.forEach(color => {
        const result = validate({ color }, { color: 'hex_color' });
        expect(result.valid).toBe(true);
      });
    });

    it('should reject invalid hex color codes', () => {
      const colors = [
        'FF0000', // Missing #
        '#GG0000', // Invalid character
        '#12345', // Wrong length
        '#1234567', // Too long
        'red', // Color name
        '#'
      ];

      colors.forEach(color => {
        const result = validate({ color }, { color: 'hex_color' });
        expect(result.valid).toBe(false);
      });
    });
  });

  describe('ascii rule', () => {
    it('should validate ASCII strings', () => {
      const result = validate({ text: 'Hello World 123!' }, { text: 'ascii' });
      expect(result.valid).toBe(true);
    });

    it('should reject non-ASCII strings', () => {
      const result = validate({ text: 'Hëllö Wørld' }, { text: 'ascii' });
      expect(result.valid).toBe(false);
    });

    it('should reject emoji', () => {
      const result = validate({ text: 'Hello 🌍' }, { text: 'ascii' });
      expect(result.valid).toBe(false);
    });

    it('should handle control characters', () => {
      const result = validate({ text: 'Hello\tWorld\n' }, { text: 'ascii' });
      expect(result.valid).toBe(true);
    });
  });
});
