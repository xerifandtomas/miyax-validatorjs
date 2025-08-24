import { RuleDefinition } from '../types.js';
import { booleanRules, stringRules } from './string.js';
import { numberRules } from './numbers.js';
import { arrayRules } from './array.js';
import { utilityRules } from './utility.js';
import { dateRules } from './date.js';
import { fileRules } from './file.js';
import { contextualRules } from './contextual.js';
import { defaultMessages } from '../messages.js';

/**
 * All available validation rules
 */
export const allRules: Record<string, RuleDefinition> = {};

// First add all specific rules
// Boolean rules
Object.entries(booleanRules).forEach(([name, validator]) => {
  allRules[name] = {
    validator,
    message: defaultMessages[name] || `The :attribute field is invalid.`,
    requiresValue: name === 'required'
  };
});

// String rules (excluding contextual ones)
Object.entries(stringRules).forEach(([name, validator]) => {
  if (!['min', 'max', 'between', 'size', 'same', 'different'].includes(name)) {
    allRules[name] = {
      validator,
      message: defaultMessages[name] || `The :attribute field is invalid.`,
      requiresValue: name === 'required'
    };
  }
});

// Number rules (excluding contextual ones)
Object.entries(numberRules).forEach(([name, validator]) => {
  if (!['min', 'max', 'between', 'size', 'same', 'different'].includes(name)) {
    allRules[name] = {
      validator: validator as any,
      message: defaultMessages[name] || `The :attribute field is invalid.`,
      requiresValue: name === 'required'
    };
  }
});

// Array rules (excluding contextual ones)
Object.entries(arrayRules).forEach(([name, validator]) => {
  if (!['min', 'max', 'between', 'size', 'same', 'different'].includes(name)) {
    allRules[name] = {
      validator,
      message: defaultMessages[name] || `The :attribute field is invalid.`,
      requiresValue: name === 'required'
    };
  }
});

// Utility rules
Object.entries(utilityRules).forEach(([name, validator]) => {
  allRules[name] = {
    validator,
    message: defaultMessages[name] || `The :attribute field is invalid.`,
    requiresValue: ['required', 'required_if', 'filled', 'present', 'present_if', 'present_unless', 'present_with', 'present_without', 'missing', 'missing_if'].includes(name)
  };
});

// Date rules (excluding contextual ones)
Object.entries(dateRules).forEach(([name, validator]) => {
  if (!['different'].includes(name)) {
    allRules[name] = {
      validator,
      message: defaultMessages[name] || `The :attribute field is invalid.`,
      requiresValue: name === 'required'
    };
  }
});

// File rules (excluding contextual ones)
Object.entries(fileRules).forEach(([name, validator]) => {
  if (!['min', 'max', 'between', 'size'].includes(name)) {
    allRules[name] = {
      validator,
      message: defaultMessages[name] || `The :attribute field is invalid.`,
      requiresValue: name === 'required'
    };
  }
});

// Finally add contextual rules (these will be the ones used for min, max, etc.)
Object.entries(contextualRules).forEach(([name, validator]) => {
  allRules[name] = {
    validator,
    message: defaultMessages[name] || `The :attribute field is invalid.`,
    requiresValue: name === 'required'
  };
});

export * from './string.js';
export * from './numbers.js';
export * from './array.js';
export * from './utility.js';
export * from './date.js';
export * from './file.js';
export * from './contextual.js';
