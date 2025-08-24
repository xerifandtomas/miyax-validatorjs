// Ejemplo de reglas numéricas del README
import { validate } from '../dist/index.js';

console.log('🔢 === Reglas Numéricas ===\n');

const numericData = {
  age: 25,
  count: 10,
  price: 499.99,
  rating: 4,
  discount: 15
};

const numericRules = {
  age: 'numeric',             // Número válido
  count: 'integer',           // Número entero
  price: 'between:0,1000',    // Entre dos valores
  rating: 'min:1|max:5',      // Mínimo y máximo
  discount: 'max:99'          // Máximo valor
};

const result = validate(numericData, numericRules);

console.log('Datos validados:', numericData);
console.log('Reglas aplicadas:', numericRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n--- Probando con datos inválidos ---');

const invalidNumericData = {
  age: 'no-es-numero',       // No es número
  count: 10.5,               // No es entero
  price: 1500,               // Fuera del rango
  rating: 6,                 // Fuera del rango máximo
  discount: 150              // Excede el máximo
};

const invalidResult = validate(invalidNumericData, numericRules);
console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
