import { isEmpty, getSize } from '../utils.js';

/**
 * Array validation rules
 */
export const arrayRules = {
  array: (value: any): boolean => {
    return Array.isArray(value);
  },

  between: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    const min = parseInt(parameters[0]);
    const max = parseInt(parameters[1]);
    return value.length >= min && value.length <= max;
  },

  contains: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    return parameters.every(item => value.includes(item));
  },

  doesnt_contain: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    return parameters.every(item => !value.includes(item));
  },

  distinct: (value: any): boolean => {
    if (!Array.isArray(value)) return false;
    const unique = new Set(value);
    return unique.size === value.length;
  },

  in_array: (value: any, parameters: string[]): boolean => {
    return parameters.includes(String(value));
  },

  max: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    const max = parseInt(parameters[0]);
    return value.length <= max;
  },

  min: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    const min = parseInt(parameters[0]);
    return value.length >= min;
  },

  size: (value: any, parameters: string[]): boolean => {
    if (!Array.isArray(value)) return false;
    const expectedSize = parseInt(parameters[0]);
    return value.length === expectedSize;
  }
};
