// Ejemplo completo combinando todas las características
import { validate, createValidator } from '../dist/index.js';

console.log('🌟 === Ejemplo con objetos anidados ===\n');

// Simulando un formulario de registro completo de usuario
const registrationForm = {
  user: {
    name: 'Juan',
    type: 'admin',
    age: 30
  },
  profile: {
    email: 'juan@example.com',
    phone: '123456789',
    address: {
      street: 'Calle Principal 123',
      city: 'Madrid',
      zipCode: '28001'
    }
  }
};

// Reglas de validación completas para objetos anidados
const registrationRules = {
  // Usuario básico
  "user": 'required',
  "user.name": 'required|string|min:2',
  "user.type": 'required|in:admin,basic,guest',
  "user.age": 'required|numeric|min:18',

  // Perfil del usuario
  "profile": 'required',
  "profile.email": 'required|email',
  "profile.phone": 'required|string|min:9',

  // Dirección anidada
  "profile.address": 'required',
  "profile.address.street": 'required|string|min:5',
  "profile.address.city": 'required|string|min:2',
  "profile.address.zipCode": 'required|string|min:5'
};

console.log('📝 Validando formulario de registro completo...\n');

const result = validate(registrationForm, registrationRules);

console.log('👤 Datos del usuario:');
console.log('Usuario:', registrationForm.user);
console.log('Perfil:', registrationForm.profile);

console.log('\n📊 Resultado de validación:', result.valid ? '✅ REGISTRO VÁLIDO' : '❌ ERRORES ENCONTRADOS');

if (!result.valid) {
  console.log('\n🚨 Errores de validación:');
  result.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error.field}: ${error.message}`);
  });
}

// Ahora probemos con datos inválidos
console.log('\n' + '='.repeat(50));
console.log('🚨 === Probando con datos inválidos ===\n');

const invalidForm = {
  user: {
    name: 'J', // Muy corto
    type: 'invalid', // Tipo no válido
    age: 15 // Menor de edad
  },
  profile: {
    email: 'email-invalido', // Email inválido
    phone: '123', // Teléfono muy corto
    address: {
      street: 'A', // Muy corto
      city: 'M', // Muy corto
      zipCode: '123' // Muy corto
    }
  }
};

const invalidResult = validate(invalidForm, registrationRules);

console.log('📊 Resultado de validación:', invalidResult.valid ? '✅ VÁLIDO' : '❌ ERRORES ENCONTRADOS');

if (!invalidResult.valid) {
  console.log('\n🚨 Errores de validación encontrados:');
  invalidResult.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error.field}: ${error.message}`);
  });
}
