// Demo rápido de objetos anidados
import { validate } from '../dist/index.js';

console.log('🔍 === Test rápido de objetos anidados ===\n');

const testData = {
  level1: {
    level2: {
      level3: {
        deepValue: 'Esto está muy profundo',
        number: 42
      }
    },
    simpleValue: 'nivel 2'
  },
  topLevel: 'raíz'
};

const testRules = {
  'topLevel': 'required|string',
  'level1.simpleValue': 'required|string|min:5',
  'level1.level2.level3.deepValue': 'required|string|min:10',
  'level1.level2.level3.number': 'required|numeric|min:1|max:100'
};

const result = validate(testData, testRules);

console.log('📊 Resultado:', result.valid ? '✅ VÁLIDO' : '❌ INVÁLIDO');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`Error: ${error.field} - ${error.message}`);
  });
} else {
  console.log('🎉 ¡Todos los objetos anidados fueron validados correctamente!');
  console.log('📍 Campos validados:');
  Object.keys(testRules).forEach(field => {
    console.log(`   - ${field}`);
  });
}
