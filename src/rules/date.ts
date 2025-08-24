import { isEmpty } from '../utils.js';

/**
 * Date validation rules
 */
export const dateRules = {
  after: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    const afterDate = new Date(parameters[0]);

    if (isNaN(date.getTime()) || isNaN(afterDate.getTime())) {
      return false;
    }

    return date > afterDate;
  },

  after_or_equal: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    const afterDate = new Date(parameters[0]);

    if (isNaN(date.getTime()) || isNaN(afterDate.getTime())) {
      return false;
    }

    return date >= afterDate;
  },

  before: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    const beforeDate = new Date(parameters[0]);

    if (isNaN(date.getTime()) || isNaN(beforeDate.getTime())) {
      return false;
    }

    return date < beforeDate;
  },

  before_or_equal: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    const beforeDate = new Date(parameters[0]);

    if (isNaN(date.getTime()) || isNaN(beforeDate.getTime())) {
      return false;
    }

    return date <= beforeDate;
  },

  date: (value: any): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    return !isNaN(date.getTime());
  },

  date_equals: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const date = new Date(value);
    const compareDate = new Date(parameters[0]);

    if (isNaN(date.getTime()) || isNaN(compareDate.getTime())) {
      return false;
    }

    return date.getTime() === compareDate.getTime();
  },

  date_format: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const format = parameters[0];
    const dateStr = String(value);

    // Basic format validation - you might want to use a more sophisticated date parsing library
    const formatPatterns: Record<string, RegExp> = {
      'YYYY-MM-DD': /^\d{4}-\d{2}-\d{2}$/,
      'DD/MM/YYYY': /^\d{2}\/\d{2}\/\d{4}$/,
      'MM/DD/YYYY': /^\d{2}\/\d{2}\/\d{4}$/,
      'YYYY-MM-DD HH:mm:ss': /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,
      'YYYY-MM-DDTHH:mm:ssZ': /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
      'ISO8601': /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/
    };

    const pattern = formatPatterns[format];
    if (!pattern) return false;

    if (!pattern.test(dateStr)) return false;

    // Also verify it's a valid date
    const date = new Date(dateStr);
    return !isNaN(date.getTime());
  },

  timezone: (value: any): boolean => {
    if (isEmpty(value)) return true;

    try {
      Intl.DateTimeFormat(undefined, { timeZone: String(value) });
      return true;
    } catch {
      return false;
    }
  }
};
