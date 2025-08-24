import { isEmpty, isNumeric } from '../utils.js';

/**
 * Number validation rules
 */
export const numberRules = {
  between: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const min = parseFloat(parameters[0]);
    const max = parseFloat(parameters[1]);
    return num >= min && num <= max;
  },

  decimal: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;

    const str = String(value);
    const decimalIndex = str.indexOf('.');

    if (decimalIndex === -1) {
      return parameters[0] === '0';
    }

    const decimalPlaces = str.length - decimalIndex - 1;
    const min = parseInt(parameters[0]);
    const max = parameters[1] ? parseInt(parameters[1]) : min;

    return decimalPlaces >= min && decimalPlaces <= max;
  },

  different: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value !== data[otherField];
  },

  digits: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value).replace(/[^0-9]/g, '');
    const expectedDigits = parseInt(parameters[0]);
    return str.length === expectedDigits;
  },

  digits_between: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value).replace(/[^0-9]/g, '');
    const min = parseInt(parameters[0]);
    const max = parseInt(parameters[1]);
    return str.length >= min && str.length <= max;
  },

  greater_than: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const threshold = parseFloat(parameters[0]);
    return num > threshold;
  },

  greater_than_or_equal: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const threshold = parseFloat(parameters[0]);
    return num >= threshold;
  },

  integer: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return Number.isInteger(Number(value));
  },

  less_than: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const threshold = parseFloat(parameters[0]);
    return num < threshold;
  },

  less_than_or_equal: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const threshold = parseFloat(parameters[0]);
    return num <= threshold;
  },

  max: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const max = parseFloat(parameters[0]);
    return num <= max;
  },

  max_digits: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value).replace(/[^0-9]/g, '');
    const maxDigits = parseInt(parameters[0]);
    return str.length <= maxDigits;
  },

  min: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const min = parseFloat(parameters[0]);
    return num >= min;
  },

  min_digits: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value).replace(/[^0-9]/g, '');
    const minDigits = parseInt(parameters[0]);
    return str.length >= minDigits;
  },

  multiple_of: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    if (!isNumeric(value)) return false;
    const num = parseFloat(value);
    const divisor = parseFloat(parameters[0]);
    return num % divisor === 0;
  },

  numeric: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return isNumeric(value);
  },

  same: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value === data[otherField];
  }
};
