// Ejemplo de importación modular del README
import { validate, createValidator } from '../dist/index.js';

// Intentar importaciones modulares (estas pueden fallar si no están configuradas)
console.log('🚀 === Importación Modular ===\n');

console.log('✅ Importación principal funciona correctamente');
console.log('Funciones disponibles:', { validate: typeof validate, createValidator: typeof createValidator });

// Ejemplo básico con importación principal
const basicData = {
  name: 'Juan',
  email: 'juan@example.com',
  age: 25
};

const basicRules = {
  name: 'required|string|min:2',
  email: 'required|email',
  age: 'required|numeric|min:18'
};

const result = validate(basicData, basicRules);
console.log('\n📊 Validación básica:', result.valid ? '✅ Válida' : '❌ Inválida');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Probar acceso a reglas específicas desde el validador
const validator = createValidator();
console.log('\n🔧 Validador creado exitosamente');

// Ejemplo de uso modular interno
const modularData = {
  text: 'Hola mundo',
  number: 42,
  array: [1, 2, 3],
  isActive: true
};

const modularRules = {
  text: 'required|string|min:5',
  number: 'required|numeric|between:1,100',
  array: 'required|array|size:3',
  isActive: 'required|boolean'
};

const modularResult = validator.validate(modularData, modularRules);
console.log('\n📊 Validación modular:', modularResult.valid ? '✅ Válida' : '❌ Inválida');

if (!modularResult.valid) {
  modularResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Información sobre las importaciones modulares
console.log('\n📝 Nota sobre importaciones modulares:');
console.log('Las siguientes importaciones están documentadas pero requieren configuración en package.json:');
console.log('  - import { stringRules } from "@miyax/validatorjs/string"');
console.log('  - import { numberRules } from "@miyax/validatorjs/number"');
console.log('  - import { arrayRules } from "@miyax/validatorjs/array"');
console.log('  - import { dateRules } from "@miyax/validatorjs/date"');
console.log('  - import { fileRules } from "@miyax/validatorjs/file"');
console.log('  - import { contextualRules } from "@miyax/validatorjs/contextual"');
console.log('  - import { utilityRules } from "@miyax/validatorjs/utility"');
console.log('  - import { Validator } from "@miyax/validatorjs/core"');

console.log('\n✅ Por ahora, usa la importación principal que funciona perfectamente:');
console.log('import { validate, createValidator, Validator } from "@miyax/validatorjs";');
