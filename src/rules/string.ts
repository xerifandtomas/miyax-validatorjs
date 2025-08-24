import { isEmpty, isNumeric, getSize } from '../utils.js';

/**
 * Boolean validation rules
 */
export const booleanRules = {
  boolean: (value: any): boolean => {
    return typeof value === 'boolean' ||
           value === 'true' ||
           value === 'false' ||
           value === 1 ||
           value === 0 ||
           value === '1' ||
           value === '0';
  }
};

/**
 * String validation rules
 */
export const stringRules = {
  alpha: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return /^[a-zA-Z]+$/.test(String(value));
  },

  alpha_num: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return /^[a-zA-Z0-9]+$/.test(String(value));
  },

  alpha_dash: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return /^[a-zA-Z0-9_-]+$/.test(String(value));
  },

  ascii: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return /^[\x00-\x7F]*$/.test(String(value));
  },

  different: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value !== data[otherField];
  },

  doesnt_start_with: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return !parameters.some(prefix => str.startsWith(prefix));
  },

  doesnt_end_with: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return !parameters.some(suffix => str.endsWith(suffix));
  },

  email: (value: any): boolean => {
    if (isEmpty(value)) return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(String(value));
  },

  ends_with: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return parameters.some(suffix => str.endsWith(suffix));
  },

  hex_color: (value: any): boolean => {
    if (isEmpty(value)) return true;
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(String(value));
  },

  in: (value: any, parameters: string[]): boolean => {
    return parameters.includes(String(value));
  },

  json: (value: any): boolean => {
    if (isEmpty(value)) return true;
    try {
      JSON.parse(String(value));
      return true;
    } catch {
      return false;
    }
  },

  lowercase: (value: any): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return str === str.toLowerCase();
  },

  max: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const max = parseFloat(parameters[0]);
    const size = getSize(value);
    return size <= max;
  },

  min: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const min = parseFloat(parameters[0]);
    const size = getSize(value);
    return size >= min;
  },

  not_in: (value: any, parameters: string[]): boolean => {
    return !parameters.includes(String(value));
  },

  regex: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const pattern = new RegExp(parameters[0]);
    return pattern.test(String(value));
  },

  not_regex: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const pattern = new RegExp(parameters[0]);
    return !pattern.test(String(value));
  },

  same: (value: any, parameters: string[], data: Record<string, any>): boolean => {
    const otherField = parameters[0];
    return value === data[otherField];
  },

  size: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const expectedSize = parseFloat(parameters[0]);
    const actualSize = getSize(value);
    return actualSize === expectedSize;
  },

  starts_with: (value: any, parameters: string[]): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return parameters.some(prefix => str.startsWith(prefix));
  },

  string: (value: any): boolean => {
    return typeof value === 'string';
  },

  uppercase: (value: any): boolean => {
    if (isEmpty(value)) return true;
    const str = String(value);
    return str === str.toUpperCase();
  },

  url: (value: any): boolean => {
    if (isEmpty(value)) return true;
    try {
      new URL(String(value));
      return true;
    } catch {
      return false;
    }
  },

  uuid: (value: any): boolean => {
    if (isEmpty(value)) return true;
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(String(value));
  }
};
