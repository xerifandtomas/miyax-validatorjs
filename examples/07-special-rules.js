// Ejemplo de reglas especiales del README
import { validate } from '../dist/index.js';

console.log('🔧 === Reglas Especiales ===\n');

const specialData = {
  isActive: true,
  phone: '+34666123456',
  password: 'MyPassword123',
  passwordConfirm: 'MyPassword123',
  newEmail: 'new@example.com',
  oldEmail: 'old@example.com'
};

const specialRules = {
  isActive: 'boolean',                    // true/false
  phone: 'regex:/^\\+?[1-9]\\d{1,14}$/',  // Expresión regular
  password: 'same:passwordConfirm',       // Igual a otro campo
  newEmail: 'different:oldEmail'          // Diferente a otro campo
};

const result = validate(specialData, specialRules);

console.log('Datos validados:', specialData);
console.log('Reglas aplicadas:', specialRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n--- Probando con datos inválidos ---');

const invalidSpecialData = {
  isActive: 'not-boolean',           // No es boolean
  phone: '123',                      // No cumple regex
  password: 'password1',
  passwordConfirm: 'password2',      // No son iguales
  newEmail: 'same@example.com',
  oldEmail: 'same@example.com'       // Son iguales (deben ser diferentes)
};

const invalidResult = validate(invalidSpecialData, specialRules);
console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo adicional con más expresiones regulares
console.log('\n--- Ejemplo adicional con más regex ---');

const regexData = {
  email: 'user@example.com',
  url: 'https://www.example.com',
  hexColor: '#FF5733',
  ipAddress: '192.168.1.1',
  creditCard: '4111-1111-1111-1111'
};

const regexRules = {
  email: 'regex:/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/',           // Email pattern
  url: 'regex:/^https?:\\/\\/.+/',                           // URL pattern
  hexColor: 'regex:/^#[0-9A-Fa-f]{6}$/',                   // Hex color pattern
  ipAddress: 'regex:/^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$/', // IP pattern
  creditCard: 'regex:/^\\d{4}-\\d{4}-\\d{4}-\\d{4}$/'      // Credit card pattern
};

const regexResult = validate(regexData, regexRules);
console.log('\n📊 Resultado regex:', regexResult.valid ? '✅ Válido' : '❌ Inválido');

if (!regexResult.valid) {
  regexResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con booleans de diferentes tipos
console.log('\n--- Ejemplo con diferentes tipos de boolean ---');

const booleanData = {
  flag1: true,
  flag2: false,
  flag3: 'true',
  flag4: 'false',
  flag5: 1,
  flag6: 0
};

const booleanRules = {
  flag1: 'boolean',
  flag2: 'boolean',
  flag3: 'boolean',
  flag4: 'boolean',
  flag5: 'boolean',
  flag6: 'boolean'
};

const booleanResult = validate(booleanData, booleanRules);
console.log('\nDatos boolean:', booleanData);
console.log('📊 Resultado boolean:', booleanResult.valid ? '✅ Válido' : '❌ Inválido');

if (!booleanResult.valid) {
  booleanResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
