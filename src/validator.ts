import {
  ValidationRules,
  ValidationResult,
  ValidationError,
  ValidatorInstance,
  RuleValidator,
  RuleDefinition
} from './types.js';
import { allRules } from './rules/index.js';
import { defaultMessages } from './messages.js';
import { parseRule, formatMessage, isEmpty, toArray, getNestedValue } from './utils.js';

export class Validator implements ValidatorInstance {
  private rules: Record<string, RuleDefinition> = { ...allRules };
  private messages: Record<string, string> = { ...defaultMessages };

  /**
   * Validate data against rules
   */
  validate(data: Record<string, any>, rules: ValidationRules): ValidationResult {
    const errors: ValidationError[] = [];

    for (const [field, fieldRules] of Object.entries(rules)) {
      // Use getNestedValue to support dot notation for nested objects
      const fieldValue = getNestedValue(data, field);
      const fieldErrors = this.validateField(field, fieldValue, fieldRules, data);
      errors.push(...fieldErrors);
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Validate a single field
   */
  private validateField(
    field: string,
    value: any,
    fieldRules: string | string[] | any,
    data: Record<string, any>
  ): ValidationError[] {
    const errors: ValidationError[] = [];
    let rulesToApply: string[] = [];

    if (typeof fieldRules === 'string') {
      // Handle pipe-separated rules like "required|string|min:2"
      rulesToApply = fieldRules.split('|').map(rule => rule.trim());
    } else if (Array.isArray(fieldRules)) {
      // Handle array of rules
      rulesToApply = fieldRules.flatMap(rule => {
        if (typeof rule === 'string') {
          return rule.split('|').map(r => r.trim());
        }
        return rule;
      });
    } else {
      // Handle single rule object
      rulesToApply = [fieldRules];
    }

    for (const rule of rulesToApply) {
      if (typeof rule === 'string') {
        const error = this.validateRule(field, value, rule, data);
        if (error) errors.push(error);
      } else if (typeof rule === 'object' && rule && 'rule' in rule) {
        // Custom rule object with message
        const ruleObj = rule as { rule: string; message?: string };
        const error = this.validateRule(field, value, ruleObj.rule, data, ruleObj.message);
        if (error) errors.push(error);
      }
    }

    return errors;
  }

  /**
   * Validate a single rule
   */
  private validateRule(
    field: string,
    value: any,
    ruleString: string,
    data: Record<string, any>,
    customMessage?: string
  ): ValidationError | null {
    const { name, parameters } = parseRule(ruleString);
    const ruleDefinition = this.rules[name];

    if (!ruleDefinition) {
      throw new Error(`Unknown validation rule: ${name} in field ${field}|${ruleString}`);
    }

    // Skip validation if value is empty and rule doesn't require a value
    if (isEmpty(value) && !ruleDefinition.requiresValue && name !== 'nullable') {
      return null;
    }

    try {
      const isValid = ruleDefinition.validator(value, parameters, data, field);

      if (isValid instanceof Promise) {
        // Handle async validation (for file dimensions, etc.)
        // Note: This would require making the validation method async
        // For now, we'll treat promises as valid
        return null;
      }

      if (!isValid) {
        const message = customMessage ||
                       this.messages[name] ||
                       ruleDefinition.message;

        return {
          field,
          rule: name,
          message: formatMessage(message, field, parameters),
          value
        };
      }
    } catch (error) {
      return {
        field,
        rule: name,
        message: `Validation error for rule ${name}: ${error}`,
        value
      };
    }

    return null;
  }

  /**
   * Add a custom validation rule
   */
  addRule(name: string, validator: RuleValidator, message?: string): void {
    this.rules[name] = {
      validator,
      message: message || `The :attribute field is invalid.`,
      requiresValue: false
    };
  }

  /**
   * Set custom messages
   */
  setMessages(messages: Record<string, string>): void {
    this.messages = { ...this.messages, ...messages };
  }

  /**
   * Get all available rules
   */
  getAvailableRules(): string[] {
    return Object.keys(this.rules);
  }

  /**
   * Check if a rule exists
   */
  hasRule(name: string): boolean {
    return name in this.rules;
  }
}

/**
 * Create a new validator instance
 */
export function createValidator(): Validator {
  return new Validator();
}

/**
 * Quick validation function
 */
export function validate(data: Record<string, any>, rules: ValidationRules): ValidationResult {
  const validator = new Validator();
  return validator.validate(data, rules);
}
