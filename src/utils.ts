/**
 * Check if a value is empty
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/**
 * Check if a value is numeric
 */
export function isNumeric(value: any): boolean {
  return !isNaN(parseFloat(value)) && isFinite(value);
}

/**
 * Get the size of a value
 */
export function getSize(value: any): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'string') return value.length;
  if (Array.isArray(value)) return value.length;
  if (typeof value === 'number') return value;
  if (value instanceof File) return Math.round(value.size / 1024); // Convert bytes to KB
  if (typeof value === 'object') return Object.keys(value).length;
  return 0;
}

/**
 * Convert value to array
 */
export function toArray(value: any): any[] {
  if (Array.isArray(value)) return value;
  return [value];
}

/**
 * Parse rule string into name and parameters
 */
export function parseRule(rule: string): { name: string; parameters: string[] } {
  const colonIndex = rule.indexOf(':');

  if (colonIndex === -1) {
    return { name: rule, parameters: [] };
  }

  const name = rule.substring(0, colonIndex);
  const paramString = rule.substring(colonIndex + 1);
  const parameters = paramString.split(',');

  return { name, parameters };
}

/**
 * Parse parameters from a rule string
 */
export function parseParameters(rule: string): string[] {
  const colonIndex = rule.indexOf(':');

  if (colonIndex === -1) {
    return [];
  }

  const paramString = rule.substring(colonIndex + 1);
  return paramString.split(',');
}

/**
 * Get nested property from object
 */
export function getNestedValue(obj: Record<string, any>, path: string): any {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined;
  }, obj);
}

/**
 * Format validation message
 */
export function formatMessage(template: string, field: string, parameters: string[] = []): string {
  let message = template
    .replace(/:attribute/g, field)  // Replace all occurrences
    .replace(/:field/g, field);

  // Replace common named parameters
  if (parameters.length > 0) {
    message = message.replace(/:min/g, parameters[0] || ':min');
    message = message.replace(/:max/g, parameters[1] || ':max');
    message = message.replace(/:values/g, parameters[0] || ':values');
    message = message.replace(/:0/g, parameters[0] || ':0');
    message = message.replace(/:1/g, parameters[1] || ':1');
    message = message.replace(/:2/g, parameters[2] || ':2');
  }

  return message;
}
