import { validate } from '../validator.js';

describe('Date Validation Rules', () => {
  describe('date rule', () => {
    it('should pass for valid dates', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'date' });
      expect(result.valid).toBe(true);

      const result2 = validate({ date: new Date() }, { date: 'date' });
      expect(result2.valid).toBe(true);
    });

    it('should fail for invalid dates', () => {
      const result = validate({ date: 'invalid-date' }, { date: 'date' });
      expect(result.valid).toBe(false);
      expect(result.errors[0].rule).toBe('date');
    });

    it('should pass for empty values', () => {
      const result = validate({ date: '' }, { date: 'date' });
      expect(result.valid).toBe(true);
    });
  });

  describe('after rule', () => {
    it('should pass when date is after the specified date', () => {
      const result = validate({ date: '2024-12-31' }, { date: 'after:2024-01-01' });
      expect(result.valid).toBe(true);
    });

    it('should fail when date is before the specified date', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'after:2024-12-31' });
      expect(result.valid).toBe(false);
    });

    it('should fail for invalid dates', () => {
      const result = validate({ date: 'invalid' }, { date: 'after:2024-01-01' });
      expect(result.valid).toBe(false);
    });
  });

  describe('after_or_equal rule', () => {
    it('should pass when date is after the specified date', () => {
      const result = validate({ date: '2024-12-31' }, { date: 'after_or_equal:2024-01-01' });
      expect(result.valid).toBe(true);
    });

    it('should pass when date equals the specified date', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'after_or_equal:2024-01-01' });
      expect(result.valid).toBe(true);
    });

    it('should fail when date is before the specified date', () => {
      const result = validate({ date: '2023-12-31' }, { date: 'after_or_equal:2024-01-01' });
      expect(result.valid).toBe(false);
    });
  });

  describe('before rule', () => {
    it('should pass when date is before the specified date', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'before:2024-12-31' });
      expect(result.valid).toBe(true);
    });

    it('should fail when date is after the specified date', () => {
      const result = validate({ date: '2024-12-31' }, { date: 'before:2024-01-01' });
      expect(result.valid).toBe(false);
    });
  });

  describe('before_or_equal rule', () => {
    it('should pass when date is before the specified date', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'before_or_equal:2024-12-31' });
      expect(result.valid).toBe(true);
    });

    it('should pass when date equals the specified date', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'before_or_equal:2024-01-01' });
      expect(result.valid).toBe(true);
    });

    it('should fail when date is after the specified date', () => {
      const result = validate({ date: '2025-01-01' }, { date: 'before_or_equal:2024-12-31' });
      expect(result.valid).toBe(false);
    });
  });

  describe('date_equals rule', () => {
    it('should pass when dates are equal', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'date_equals:2024-01-01' });
      expect(result.valid).toBe(true);
    });

    it('should fail when dates are not equal', () => {
      const result = validate({ date: '2024-01-02' }, { date: 'date_equals:2024-01-01' });
      expect(result.valid).toBe(false);
    });
  });

  describe('date_format rule', () => {
    it('should pass for valid format YYYY-MM-DD', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'date_format:YYYY-MM-DD' });
      expect(result.valid).toBe(true);
    });

    it('should pass for valid format DD/MM/YYYY', () => {
      const result = validate({ date: '01/01/2024' }, { date: 'date_format:DD/MM/YYYY' });
      expect(result.valid).toBe(true);
    });

    it('should fail for invalid format', () => {
      const result = validate({ date: '01-01-2024' }, { date: 'date_format:YYYY-MM-DD' });
      expect(result.valid).toBe(false);
    });

    it('should fail for unknown format', () => {
      const result = validate({ date: '2024-01-01' }, { date: 'date_format:UNKNOWN' });
      expect(result.valid).toBe(false);
    });
  });

  describe('timezone rule', () => {
    it('should pass for valid timezones', () => {
      const result = validate({ tz: 'America/New_York' }, { tz: 'timezone' });
      expect(result.valid).toBe(true);

      const result2 = validate({ tz: 'Europe/London' }, { tz: 'timezone' });
      expect(result2.valid).toBe(true);

      const result3 = validate({ tz: 'UTC' }, { tz: 'timezone' });
      expect(result3.valid).toBe(true);
    });

    it('should fail for invalid timezones', () => {
      const result = validate({ tz: 'Invalid/Timezone' }, { tz: 'timezone' });
      expect(result.valid).toBe(false);
    });

    it('should pass for empty values', () => {
      const result = validate({ tz: '' }, { tz: 'timezone' });
      expect(result.valid).toBe(true);
    });
  });
});
