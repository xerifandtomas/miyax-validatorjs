import { isEmpty, isNumeric, getSize } from '../utils.js';

/**
 * Contextual validation rules that work for multiple types
 */
export const contextualRules = {
  min: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const min = parseFloat(parameters[0]);

    // For numbers
    if (isNumeric(value)) {
      const num = parseFloat(value);
      return num >= min;
    }

    // For strings, arrays, and other sized values
    const size = getSize(value);
    return size >= min;
  },

  max: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const max = parseFloat(parameters[0]);

    // For numbers
    if (isNumeric(value)) {
      const num = parseFloat(value);
      return num <= max;
    }

    // For strings, arrays, and other sized values
    const size = getSize(value);
    return size <= max;
  },

  between: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const min = parseFloat(parameters[0]);
    const max = parseFloat(parameters[1]);

    // For numbers
    if (isNumeric(value)) {
      const num = parseFloat(value);
      return num >= min && num <= max;
    }

    // For strings, arrays, and other sized values
    const size = getSize(value);
    return size >= min && size <= max;
  },

  size: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;

    const expectedSize = parseFloat(parameters[0]);

    // For numbers
    if (isNumeric(value)) {
      const num = parseFloat(value);
      return num === expectedSize;
    }

    // For strings, arrays, and other sized values
    const actualSize = getSize(value);
    return actualSize === expectedSize;
  },

  same: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value === data[otherField];
  },

  different: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value !== data[otherField];
  }
};
