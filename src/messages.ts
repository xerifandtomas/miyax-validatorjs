export const defaultMessages: Record<string, string> = {
  // Boolean rules
  boolean: 'The :attribute field must be true or false.',

  // String rules
  alpha: 'The :attribute field must only contain letters.',
  alpha_num: 'The :attribute field must only contain letters and numbers.',
  alpha_dash: 'The :attribute field must only contain letters, numbers, dashes and underscores.',
  ascii: 'The :attribute field must only contain ASCII characters.',
  different: 'The :attribute field must be different from :0.',
  doesnt_start_with: 'The :attribute field must not start with one of the following: :0.',
  doesnt_end_with: 'The :attribute field must not end with one of the following: :0.',
  email: 'The :attribute field must be a valid email address.',
  ends_with: 'The :attribute field must end with one of the following: :0.',
  hex_color: 'The :attribute field must be a valid hexadecimal color.',
  in: 'The selected :attribute is invalid. Must be one of: :0.',
  ip: 'The :attribute field must be a valid IP address.',
  json: 'The :attribute field must be a valid JSON string.',
  lowercase: 'The :attribute field must be lowercase.',
  max: 'The :attribute field must not be greater than :max.',
  min: 'The :attribute field must be at least :min.',
  not_in: 'The selected :attribute is invalid.',
  regex: 'The :attribute field format is invalid.',
  not_regex: 'The :attribute field format is invalid.',
  same: 'The :attribute field must match :0.',
  size: 'The :attribute field must be :0.',
  starts_with: 'The :attribute field must start with one of the following: :0.',
  string: 'The :attribute field must be a string.',
  uppercase: 'The :attribute field must be uppercase.',
  url: 'The :attribute field must be a valid URL.',
  uuid: 'The :attribute field must be a valid UUID.',

  // Number rules
  between: 'The :attribute field must be between :min and :max.',
  decimal: 'The :attribute field must have between :0 and :1 decimal places.',
  digits: 'The :attribute field must be :0 digits.',
  digits_between: 'The :attribute field must be between :0 and :1 digits.',
  greater_than: 'The :attribute field must be greater than :0.',
  greater_than_or_equal: 'The :attribute field must be greater than or equal to :0.',
  integer: 'The :attribute field must be an integer.',
  less_than: 'The :attribute field must be less than :0.',
  less_than_or_equal: 'The :attribute field must be less than or equal to :0.',
  max_digits: 'The :attribute field must not have more than :0 digits.',
  min_digits: 'The :attribute field must have at least :0 digits.',
  multiple_of: 'The :attribute field must be a multiple of :0.',
  numeric: 'The :attribute field must be a number.',

  // Array rules
  array: 'The :attribute field must be an array.',
  contains: 'The :attribute field must contain: :0.',
  doesnt_contain: 'The :attribute field must not contain: :0.',
  distinct: 'The :attribute field has duplicate values.',
  in_array: 'The :attribute field must be one of: :0.',

  // Utility rules
  confirmed: 'The :attribute confirmation does not match.',
  filled: 'The :attribute field must have a value.',
  missing: 'The :attribute field must not be present.',
  missing_if: 'The :attribute field must not be present when :0 is :1.',
  nullable: 'The :attribute field may be null.',
  present: 'The :attribute field must be present.',
  present_if: 'The :attribute field must be present when :0 is :1.',
  present_unless: 'The :attribute field must be present unless :0 is :1.',
  present_with: 'The :attribute field must be present when :values is present.',
  present_without: 'The :attribute field must be present when :values is not present.',
  required: 'The :attribute field is required.',
  required_if: 'The :attribute field is required when :0 is :1.',
  sometimes: 'The :attribute field is sometimes required.',

  // Date rules
  after: 'The :attribute field must be after :0.',
  after_or_equal: 'The :attribute field must be after or equal to :0.',
  before: 'The :attribute field must be before :0.',
  before_or_equal: 'The :attribute field must be before or equal to :0.',
  date: 'The :attribute field must be a valid date.',
  date_equals: 'The :attribute field must be equal to :0.',
  date_format: 'The :attribute field must match the format :0.',
  timezone: 'The :attribute field must be a valid timezone.',

  // File rules
  dimensions: 'The :attribute field has invalid dimensions.',
  extensions: 'The :attribute field must have one of the following extensions: :0.',
  file: 'The :attribute field must be a file.',
  image: 'The :attribute field must be an image.',
  mimes: 'The :attribute field must be a file of type: :0.',
  mimetypes: 'The :attribute field must be a file of type: :0.'
};

/**
 * Get validation message for a rule
 */
export function getMessage(rule: string, customMessages?: Record<string, string> | null): string {
  if (customMessages && customMessages[rule]) {
    return customMessages[rule];
  }

  if (defaultMessages[rule]) {
    return defaultMessages[rule];
  }

  return `Validation error for :attribute field using rule ${rule}.`;
}
