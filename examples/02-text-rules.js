// Ejemplo de reglas de texto del README
import { validate } from '../dist/index.js';

console.log('📝 === Reglas de Texto ===\n');

const textData = {
  name: 'Juan',
  email: 'juan@example.com',
  website: 'https://example.com',
  firstName: 'Maria',           // Sin acento para pasar validación alpha
  username: 'user123',
  bio: 'Esta es una biografía de ejemplo con más de 10 caracteres.',
  slug: 'mi-articulo'
};

const textRules = {
  name: 'required',           // Campo obligatorio
  email: 'email',             // Email válido
  website: 'url',             // URL válida
  firstName: 'alpha',         // Solo letras básicas (a-zA-Z)
  username: 'alpha_num',      // Letras y números básicos
  bio: 'min:10|max:500',     // Longitud mínima y máxima
  slug: 'string'              // Debe ser string
};

const result = validate(textData, textRules);

console.log('Datos validados:', textData);
console.log('Reglas aplicadas:', textRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos para ver errores
console.log('\n--- Probando con datos inválidos ---');

const invalidTextData = {
  name: '',                   // Falta required
  email: 'email-inválido',    // Email inválido
  website: 'no-es-url',       // URL inválida
  firstName: 'María123',      // Contiene números
  username: 'user@#$',        // Caracteres especiales
  bio: 'Corto',              // Muy corto
  slug: 123                   // No es string
};

const invalidResult = validate(invalidTextData, textRules);
console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
