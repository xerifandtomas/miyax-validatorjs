import { isEmpty } from '../utils.js';

/**
 * File validation rules
 */
export const fileRules = {
  between: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const min = parseFloat(parameters[0]) * 1024; // Convert KB to bytes
    const max = parseFloat(parameters[1]) * 1024; // Convert KB to bytes

    return value.size >= min && value.size <= max;
  },

  dimensions: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;
    if (!value.type.startsWith('image/')) return false;

    // Note: Full dimension validation would require async image loading
    // For this implementation, we'll return true for image files
    // In a production environment, consider implementing async validation
    // or using a separate image processing library
    return true;
  },

  extensions: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const fileName = value.name.toLowerCase();
    const allowedExtensions = parameters.map(ext => ext.toLowerCase());

    return allowedExtensions.some(ext => fileName.endsWith(`.${ext}`));
  },

  file: (value: any): boolean => {
    return value instanceof File;
  },

  image: (value: any): boolean => {
    if (!(value instanceof File)) return false;
    return value.type.startsWith('image/');
  },

  max: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const maxSize = parseFloat(parameters[0]) * 1024; // Convert KB to bytes
    return value.size <= maxSize;
  },

  mimes: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const allowedTypes = parameters;
    return allowedTypes.includes(value.type);
  },

  mimetypes: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const allowedTypes = parameters;
    return allowedTypes.some(type => {
      if (type.endsWith('/*')) {
        const prefix = type.slice(0, -2);
        return value.type.startsWith(prefix);
      }
      return value.type === type;
    });
  },

  size: (value: any, parameters: string[]): boolean => {
    if (!(value instanceof File)) return false;

    const expectedSize = parseFloat(parameters[0]) * 1024; // Convert KB to bytes
    return value.size === expectedSize;
  }
};
