import { isEmpty } from '../utils.js';

/**
 * Utility validation rules
 */
export const utilityRules = {
  filled: (value: any): boolean => {
    return !isEmpty(value);
  },

  missing: (value: any, parameters: string[], data: Record<string, any>, field: string): boolean => {
    return !(field in data);
  },

  missing_if: (value: any, parameters: string[], data: Record<string, any>, field: string): boolean => {
    const otherField = parameters[0];
    const expectedValue = parameters[1];

    if (data[otherField] === expectedValue) {
      return !(field in data);
    }

    return true;
  },

  nullable: (value: any): boolean => {
    return true; // Nullable always passes, it just allows null values
  },

  present: (value: any, parameters: string[], data: Record<string, any>, field: string): boolean => {
    return field in data;
  },

  present_if: (value: any, parameters: string[], data: Record<string, any>, field: string): boolean => {
    const otherField = parameters[0];
    const expectedValue = parameters[1];

    if (data[otherField] === expectedValue) {
      return field in data;
    }

    return true;
  },

  required: (value: any): boolean => {
    return !isEmpty(value);
  },

  required_if: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    const expectedValue = parameters[1];

    if (data[otherField] === expectedValue) {
      return !isEmpty(value);
    }

    return true;
  },

  sometimes: (value: any, parameters: string[], data: Record<string, any>, field: string): boolean => {
    if (field in data) {
      return !isEmpty(value);
    }
    return true;
  }
};
