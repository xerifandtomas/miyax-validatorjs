// Ejemplo de reglas contextuales del README
import { validate } from '../dist/index.js';

console.log('🎯 === Reglas Contextuales ===\n');

const contextualData = {
  paymentMethod: 'credit_card',
  cardNumber: '1234-5678-9012-3456',
  status: 'pending',
  reason: 'Processing payment',
  city: 'Madrid',
  state: 'Madrid',
  zip: '28001',
  phone: '+34666123456'
};

const contextualRules = {
  // Requerido si otro campo tiene valor específico
  cardNumber: 'required_if:paymentMethod,credit_card'
};

const result = validate(contextualData, contextualRules);

console.log('Datos validados:', contextualData);
console.log('Reglas aplicadas:', contextualRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo 1: Pago en efectivo (no requiere tarjeta)
console.log('\n--- Ejemplo 1: Pago en efectivo ---');

const cashData = {
  paymentMethod: 'cash',
  status: 'approved'
  // No se requiere cardNumber ni reason
};

const cashResult = validate(cashData, contextualRules);
console.log('Datos efectivo:', cashData);
console.log('📊 Resultado efectivo:', cashResult.valid ? '✅ Válido' : '❌ Inválido');

if (!cashResult.valid) {
  cashResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo 2: Estado aprobado (no requiere razón)
console.log('\n--- Ejemplo 2: Estado aprobado ---');

const approvedData = {
  paymentMethod: 'paypal',
  status: 'approved',
  email: 'user@example.com'
};

const approvedResult = validate(approvedData, contextualRules);
console.log('Datos aprobado:', approvedData);
console.log('📊 Resultado aprobado:', approvedResult.valid ? '✅ Válido' : '❌ Inválido');

if (!approvedResult.valid) {
  approvedResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo 3: Datos completos de dirección
console.log('\n--- Ejemplo 3: Dirección completa ---');

const completeAddressData = {
  paymentMethod: 'credit_card',
  cardNumber: '4111-1111-1111-1111',
  status: 'pending',
  reason: 'Verifying address',
  city: 'Barcelona',
  state: 'Cataluña',
  zip: '08001',
  address: 'Calle Mayor 123',
  email: 'user@example.com'
};

const completeResult = validate(completeAddressData, contextualRules);
console.log('Datos completos:', completeAddressData);
console.log('📊 Resultado completo:', completeResult.valid ? '✅ Válido' : '❌ Inválido');

if (!completeResult.valid) {
  completeResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo 4: Reglas contextuales adicionales
console.log('\n--- Ejemplo 4: Reglas adicionales ---');

const additionalData = {
  userType: 'premium',
  subscription: 'monthly',
  age: 17,
  country: 'Spain'
};

const additionalRules = {
  subscription: 'required_if:userType,premium',
  parentalConsent: 'required_if:age,<,18',
  vatNumber: 'required_if:country,Spain'
};

const additionalResult = validate(additionalData, additionalRules);
console.log('Datos adicionales:', additionalData);
console.log('📊 Resultado adicional:', additionalResult.valid ? '✅ Válido' : '❌ Inválido');

if (!additionalResult.valid) {
  additionalResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
