// Ejemplo completo combinando todas las características
import { validate, createValidator } from '../dist/index.js';

console.log('🌟 === Ejemplo Completo - Aplicación Real ===\n');

// Simulando un formulario de registro completo de usuario
const registrationForm = {
  // Información personal
  firstName: 'Ana',
  lastName: 'García',               // Mantenemos el acento
  email: 'ana.garcia@example.com',
  phone: '+34666123456',            // Formato completo
  birthDate: '1990-05-15',
  age: 34,

  // Dirección
  address: 'Calle Mayor 123',
  city: 'Madrid',
  postalCode: '28001',
  country: 'Spain',

  // Cuenta
  username: 'ana_garcia',           // Con underscore (alpha_dash)
  password: 'SecurePass123!',
  passwordConfirm: 'SecurePass123!',

  // Preferencias
  newsletter: true,
  terms: true,

  // Archivos
  avatar: {
    // name: 'avatar.jpg',
    type: 'image/jpeg',
    size: 1024 * 500 // 500KB
  },

  // Arrays
  interests: ['tecnología', 'deportes', 'viajes'],
  languages: ['español', 'inglés'],

  // Condicionales
  accountType: 'premium',
  paymentMethod: 'credit_card',
  cardNumber: '4111-1111-1111-1111'
};

// Reglas de validación completas
const registrationRules = {
  // Información personal
  firstName: 'required|string|min:2|max:50',
  lastName: 'required|string|min:2|max:50',
  email: 'required|email',
  phone: 'required|string|min:9',               // Solo validación mínima
  birthDate: 'required|date|before:2020-01-01',
  age: 'required|numeric|min:18|max:120',

  // Dirección
  address: 'required|string|min:5|max:200',
  city: 'required|string|min:2|max:100',
  postalCode: 'required|string|min:5|max:5',    // Exactamente 5 caracteres
  country: 'required|in:Spain,Portugal,France,Italy',

  // Cuenta
  username: 'required|string|alpha_dash|min:3|max:20',    // alpha_dash permite underscores
  password: 'required|string|min:8',
  passwordConfirm: 'required|same:password',

  // Preferencias
  newsletter: 'boolean',
  terms: 'required|boolean',

  // Archivos
  avatar: 'required',  // Validación básica de que el objeto existe
  "avatar.name": 'required|string',
  "avatar.type": 'required|in:image/jpeg,image/png,image/gif',
  "avatar.size": 'required|numeric|max:1048576', // Máximo 1MB

  // Arrays
  interests: 'required|array|min:1|max:5',
  languages: 'required|array|min:1',

  // Condicionales
  accountType: 'required|in:basic,premium,enterprise',
  paymentMethod: 'required_if:accountType,premium',
  cardNumber: 'required_if:paymentMethod,credit_card'
};

console.log('📝 Validando formulario de registro completo...\n');

const result = validate(registrationForm, registrationRules);

console.log('👤 Datos del usuario:');
console.log(`  Nombre: ${registrationForm.firstName} ${registrationForm.lastName}`);
console.log(`  Email: ${registrationForm.email}`);
console.log(`  Teléfono: ${registrationForm.phone}`);
console.log(`  Usuario: ${registrationForm.username}`);
console.log(`  Tipo de cuenta: ${registrationForm.accountType}`);

console.log('\n📍 Dirección:');
console.log(`  ${registrationForm.address}`);
console.log(`  ${registrationForm.city}, ${registrationForm.postalCode}`);
console.log(`  ${registrationForm.country}`);

console.log('\n📊 Resultado de validación:', result.valid ? '✅ REGISTRO VÁLIDO' : '❌ ERRORES ENCONTRADOS');

if (!result.valid) {
  console.log('\n🚨 Errores de validación:');
  result.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n\n--- Probando con datos inválidos ---');

const invalidForm = {
  firstName: 'Ana123',              // Contiene números
  lastName: '',                     // Vacío
  email: 'email-inválido',         // Email inválido
  phone: '123',                     // Teléfono inválido
  birthDate: '2030-01-01',         // Fecha futura
  age: 15,                         // Menor de edad
  address: '123',                   // Muy corto
  city: 'Madrid123',               // Contiene números
  postalCode: '99999',             // Código postal inválido
  country: 'Narnia',               // País no válido
  username: 'ab',                   // Muy corto
  password: '123',                 // Muy corta
  passwordConfirm: '456',          // No coincide
  newsletter: 'maybe',             // No es boolean
  terms: false,                    // Requerido true
  avatar: {
    name: 'doc.txt',
    type: 'text/plain',            // Tipo no permitido
    size: 1024 * 2000             // Muy grande
  },
  interests: [],                   // Array vacío
  languages: 'español',            // No es array
  accountType: 'invalid',          // Tipo inválido
  paymentMethod: 'credit_card',
  cardNumber: ''                   // Vacío pero requerido
};

const invalidResult = validate(invalidForm, registrationRules);

console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');
console.log(`Total de errores: ${invalidResult.errors.length}`);

if (!invalidResult.valid) {
  console.log('\n🚨 Lista de errores:');
  invalidResult.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error.field}: ${error.message}`);
  });
}

// Ejemplo con validador personalizado y mensajes en español
console.log('\n\n--- Validador personalizado con mensajes en español ---');

const spanishValidator = createValidator();

// Añadir regla personalizada para DNI español
spanishValidator.addRule('spanish_dni', (value) => {
  const dniRegex = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/i;
  if (!dniRegex.test(value)) return false;

  const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const number = parseInt(value.slice(0, 8));
  const letter = value.slice(8).toUpperCase();

  return letters[number % 23] === letter;
}, 'El :attribute debe ser un DNI español válido');

// Configurar mensajes en español
spanishValidator.setMessages({
  required: 'El campo :attribute es obligatorio',
  email: 'El campo :attribute debe ser un email válido',
  min: 'El campo :attribute debe tener al menos :param caracteres',
  max: 'El campo :attribute no puede tener más de :param caracteres',
  alpha: 'El campo :attribute solo puede contener letras',
  numeric: 'El campo :attribute debe ser un número'
});

const spanishForm = {
  nombre: '',
  email: 'email-inválido',
  dni: '12345678Z'
};

const spanishRules = {
  nombre: 'required|alpha|min:2',
  email: 'required|email',
  dni: 'required|spanish_dni'
};

const spanishResult = spanishValidator.validate(spanishForm, spanishRules);

console.log('\n📊 Resultado en español:', spanishResult.valid ? '✅ Válido' : '❌ Inválido');

if (!spanishResult.valid) {
  console.log('\n🚨 Errores en español:');
  spanishResult.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error.message}`);
  });
}

console.log('\n🎉 ¡Ejemplo completo finalizado!');
