// Ejemplo de reglas de fechas del README
import { validate } from '../dist/index.js';

console.log('📅 === Reglas de Fechas ===\n');

const dateData = {
  birthDate: '1990-05-15',
  startDate: '2024-12-25',
  endDate: '2025-01-15',
  eventDate: '2024-08-24'
};

const dateRules = {
  birthDate: 'date',                    // Fecha válida
  startDate: 'before:2025-12-31',       // Antes de una fecha
  endDate: 'after:today',               // Después de hoy
  eventDate: 'date_format:YYYY-MM-DD'    // Formato específico
};

const result = validate(dateData, dateRules);

console.log('Datos validados:', dateData);
console.log('Reglas aplicadas:', dateRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con datos inválidos
console.log('\n--- Probando con datos inválidos ---');

const invalidDateData = {
  birthDate: 'no-es-fecha',        // No es fecha válida
  startDate: '2026-01-01',         // Después de 2025-12-31
  endDate: '2020-01-01',           // Antes de hoy
  eventDate: '24/08/2024'          // Formato incorrecto
};

const invalidResult = validate(invalidDateData, dateRules);
console.log('\n📊 Resultado con datos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo adicional con fechas dinámicas
console.log('\n--- Ejemplo adicional con fechas dinámicas ---');

const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];

console.log(`Fecha de hoy: ${today}`);
console.log(`Fecha de mañana: ${tomorrow}`);
console.log(`Fecha de ayer: ${yesterday}`);

const dynamicDateData = {
  pastDate: yesterday,
  futureDate: tomorrow,
  currentDate: today
};

const dynamicDateRules = {
  pastDate: 'before:today',
  futureDate: 'after:today',
  currentDate: 'date'
};

const dynamicResult = validate(dynamicDateData, dynamicDateRules);
console.log('\n📊 Resultado dinámico:', dynamicResult.valid ? '✅ Válido' : '❌ Inválido');

if (!dynamicResult.valid) {
  dynamicResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
