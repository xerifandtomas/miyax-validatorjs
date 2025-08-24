export interface ValidationRule {
  message?: string;
  [key: string]: any;
}

export interface ValidationRules {
  [field: string]: string | string[] | ValidationRule | ValidationRule[] | any;
}

export interface ValidationError {
  field: string;
  rule: string;
  message: string;
  value?: any;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export interface ValidatorInstance {
  validate(data: Record<string, any>, rules: ValidationRules): ValidationResult;
  addRule(name: string, validator: RuleValidator): void;
  setMessages(messages: Record<string, string>): void;
}

export type RuleValidator = (
  value: any,
  parameters: string[],
  data: Record<string, any>,
  field: string
) => boolean | Promise<boolean>;

export interface RuleDefinition {
  validator: RuleValidator;
  message: string;
  requiresValue?: boolean;
}
