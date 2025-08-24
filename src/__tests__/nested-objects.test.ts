import { validate, createValidator } from '../validator';

describe('Nested Objects Validation', () => {

  describe('Dot notation field access', () => {
    it('should validate nested object properties', () => {
      const data = {
        user: {
          name: 'John',
          age: 25,
          email: 'john@example.com'
        }
      };

      const rules = {
        'user.name': 'required|string|min:2',
        'user.age': 'required|numeric|min:18',
        'user.email': 'required|email'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should validate deeply nested object properties', () => {
      const data = {
        user: {
          profile: {
            personal: {
              name: 'John',
              age: 25
            },
            contact: {
              email: 'john@example.com',
              phone: '123456789'
            }
          }
        }
      };

      const rules = {
        'user.profile.personal.name': 'required|string|min:2',
        'user.profile.personal.age': 'required|numeric|min:18',
        'user.profile.contact.email': 'required|email',
        'user.profile.contact.phone': 'required|string|min:9'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return errors for invalid nested properties', () => {
      const data = {
        user: {
          name: 'J', // Too short
          age: 15,   // Too young
          email: 'invalid-email'
        }
      };

      const rules = {
        'user.name': 'required|string|min:2',
        'user.age': 'required|numeric|min:18',
        'user.email': 'required|email'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors).toHaveLength(3);

      const fieldNames = result.errors.map(e => e.field);
      expect(fieldNames).toContain('user.name');
      expect(fieldNames).toContain('user.age');
      expect(fieldNames).toContain('user.email');
    });

    it('should handle missing nested properties', () => {
      const data = {
        user: {
          name: 'John'
          // age and email are missing
        }
      };

      const rules = {
        'user.name': 'required|string',
        'user.age': 'required|numeric',
        'user.email': 'required|email'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors).toHaveLength(2);

      const fieldNames = result.errors.map(e => e.field);
      expect(fieldNames).toContain('user.age');
      expect(fieldNames).toContain('user.email');
    });

    it('should handle missing intermediate objects', () => {
      const data = {
        // user object is completely missing
      };

      const rules = {
        'user.name': 'required|string',
        'user.age': 'required|numeric'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(false);
      expect(result.errors).toHaveLength(2);
    });

    it('should validate arrays within nested objects', () => {
      const data = {
        user: {
          name: 'John',
          hobbies: ['reading', 'swimming', 'coding']
        }
      };

      const rules = {
        'user.name': 'required|string',
        'user.hobbies': 'required|array|min:2'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });

    it('should validate with mixed flat and nested fields', () => {
      const data = {
        username: 'johndoe',
        user: {
          name: 'John',
          age: 25
        },
        active: true
      };

      const rules = {
        'username': 'required|string|min:3',
        'user.name': 'required|string',
        'user.age': 'required|numeric|min:18',
        'active': 'required|boolean'
      };

      const result = validate(data, rules);
      expect(result.valid).toBe(true);
    });
  });

  describe('Complex nested validation scenarios', () => {
    it('should validate form-like nested structure', () => {
      const formData = {
        personal: {
          firstName: 'John',
          lastName: 'Doe',
          age: 30
        },
        contact: {
          email: 'john.doe@example.com',
          phone: '1234567890',
          address: {
            street: '123 Main St',
            city: 'Anytown',
            zipCode: '12345',
            country: 'USA'
          }
        },
        preferences: {
          newsletter: true,
          notifications: false
        }
      };

      const rules = {
        'personal.firstName': 'required|string|min:2',
        'personal.lastName': 'required|string|min:2',
        'personal.age': 'required|numeric|min:18|max:120',
        'contact.email': 'required|email',
        'contact.phone': 'required|string|min:10',
        'contact.address.street': 'required|string|min:5',
        'contact.address.city': 'required|string|min:2',
        'contact.address.zipCode': 'required|string|min:5',
        'contact.address.country': 'required|string|min:2',
        'preferences.newsletter': 'required|boolean',
        'preferences.notifications': 'required|boolean'
      };

      const result = validate(formData, rules);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });
});
