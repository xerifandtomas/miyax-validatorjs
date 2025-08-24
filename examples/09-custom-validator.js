// Ejemplo de validador personalizado del README
import { createValidator } from '../dist/index.js';

console.log('🔧 === Validador Personalizado ===\n');

const customValidator = createValidator();

// Agregar regla personalizada para teléfono español
customValidator.addRule('spanish_phone', (value) => {
  const phoneRegex = /^(\+34|0034|34)?[6789]\d{8}$/;
  return phoneRegex.test(value);
}, 'El :attribute debe ser un teléfono español válido');

// Agregar regla para NIF español
customValidator.addRule('spanish_nif', (value) => {
  const nifRegex = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/i;
  if (!nifRegex.test(value)) return false;

  const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const number = parseInt(value.slice(0, 8));
  const letter = value.slice(8).toUpperCase();

  return letters[number % 23] === letter;
}, 'El :attribute debe ser un NIF español válido');

// Agregar regla para código postal español
customValidator.addRule('spanish_postal', (value) => {
  return /^[0-5][0-9]{4}$/.test(value);
}, 'El :attribute debe ser un código postal español válido');

// Usar el validador personalizado
const spanishData = {
  phone: '+34666123456',
  nif: '12345678Z',
  postal: '28001'
};

const spanishRules = {
  phone: 'required|spanish_phone',
  nif: 'required|spanish_nif',
  postal: 'required|spanish_postal'
};

const result = customValidator.validate(spanishData, spanishRules);
console.log('Datos españoles:', spanishData);
console.log('Reglas personalizadas:', spanishRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Datos españoles válidos' : '❌ Datos inválidos');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n--- Probando con datos españoles inválidos ---');

const invalidSpanishData = {
  phone: '123456789',      // No es formato español
  nif: '12345678A',        // Letra incorrecta
  postal: '60001'          // Código postal inválido (España: 01000-52999)
};

const invalidResult = customValidator.validate(invalidSpanishData, spanishRules);
console.log('\n📊 Resultado inválido:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo adicional: Validador para contraseñas seguras
console.log('\n--- Ejemplo adicional: Contraseñas seguras ---');

customValidator.addRule('secure_password', (value) => {
  if (!value || value.length < 8) return false;

  const hasLower = /[a-z]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);

  return hasLower && hasUpper && hasNumber && hasSpecial;
}, 'El :attribute debe contener al menos 8 caracteres con mayúsculas, minúsculas, números y símbolos');

customValidator.addRule('no_common_passwords', (value) => {
  const commonPasswords = ['password', '123456', 'qwerty', 'abc123', 'password123'];
  return !commonPasswords.includes(value.toLowerCase());
}, 'El :attribute no puede ser una contraseña común');

const passwordData = {
  password: 'MySecure123!',
  weakPassword: 'password'
};

const passwordRules = {
  password: 'required|secure_password|no_common_passwords',
  weakPassword: 'required|secure_password|no_common_passwords'
};

const passwordResult = customValidator.validate(passwordData, passwordRules);
console.log('\nDatos contraseñas:', passwordData);
console.log('📊 Resultado contraseñas:', passwordResult.valid ? '✅ Válido' : '❌ Inválido');

if (!passwordResult.valid) {
  passwordResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con mensajes personalizados
console.log('\n--- Ejemplo con mensajes personalizados ---');

customValidator.setMessages({
  required: 'El campo :attribute es obligatorio',
  spanish_phone: 'El :attribute debe ser un teléfono móvil español válido (+34 6XX XXX XXX)',
  spanish_nif: 'El :attribute debe ser un NIF español válido (8 dígitos + letra de control)',
  spanish_postal: 'El :attribute debe ser un código postal español válido (01000-52999)'
});

const finalData = {
  phone: '',
  nif: '12345678Z',
  postal: '28001'
};

const finalResult = customValidator.validate(finalData, spanishRules);
console.log('\n📊 Resultado final con mensajes personalizados:', finalResult.valid ? '✅ Válido' : '❌ Inválido');

if (!finalResult.valid) {
  finalResult.errors.forEach(error => {
    console.log(`  • ${error.message}`);
  });
}
