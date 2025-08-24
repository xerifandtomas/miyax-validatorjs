// Ejemplo básico del README - Formulario de registro
import { validate } from '../dist/index.js';

console.log('🚀 === Ejemplo Básico del README ===\n');

// Datos del formulario de registro
const userData = {
  name: 'Juan Pérez',
  email: 'juan@example.com',
  age: 28,
  password: 'miPassword123'
};

// Reglas de validación
const rules = {
  name: 'required|string|min:2|max:50',
  email: 'required|email',
  age: 'required|numeric|min:18|max:99',
  password: 'required|string|min:8'
};

// Validar
const result = validate(userData, rules);

if (result.valid) {
  console.log('✅ Usuario válido - proceder con registro');
} else {
  console.log('❌ Errores encontrados:');
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

console.log('\n📊 Resultado completo:', result);
