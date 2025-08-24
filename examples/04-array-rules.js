// Ejemplo de reglas de arrays del README
import { validate } from '../dist/index.js';

console.log('📊 === Reglas de Arrays ===\n');

const arrayData = {
  tags: ['javascript', 'typescript', 'validation'],
  category: 'tech',
  forbidden: 'clean',
  items: [1, 2, 3, 4, 5]
};

const arrayRules = {
  tags: 'array',                    // Debe ser array
  category: 'in:tech,sports,news',  // Debe estar en la lista
  forbidden: 'not_in:spam,adult',    // No debe estar en la lista
  items: 'size:5'                   // Exactamente 5 elementos
};

const result = validate(arrayData, arrayRules);

console.log('Datos validados:', arrayData);
console.log('Reglas aplicadas:', arrayRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n--- Probando con datos inválidos ---');

const invalidArrayData = {
  tags: 'no-es-array',          // No es array
  category: 'invalid',          // No está en la lista
  forbidden: 'spam',            // Está en la lista prohibida
  items: [1, 2, 3]             // No tiene exactamente 5 elementos
};

const invalidResult = validate(invalidArrayData, arrayRules);
console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo adicional con arrays más complejos
console.log('\n--- Ejemplo adicional con arrays ---');

const complexArrayData = {
  colors: ['red', 'blue', 'green'],
  numbers: [1, 2, 3, 4],
  uniqueItems: [1, 2, 3, 4, 5]
};

const complexArrayRules = {
  colors: 'array|min:2|max:5',
  numbers: 'array|size:4',
  uniqueItems: 'array|distinct'
};

const complexResult = validate(complexArrayData, complexArrayRules);
console.log('\n📊 Resultado complejo:', complexResult.valid ? '✅ Válido' : '❌ Inválido');

if (!complexResult.valid) {
  complexResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
