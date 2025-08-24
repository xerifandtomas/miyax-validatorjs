// Ejemplo de reglas de archivos del README
import { validate } from '../dist/index.js';

console.log('📎 === Reglas de Archivos ===\n');

// Simulando objetos File para la demostración
const createMockFile = (name, type, size) => ({
  name,
  type,
  size,
  // Propiedades adicionales que podría tener un archivo
  lastModified: Date.now(),
  webkitRelativePath: ""
});

const fileData = {
  avatar: createMockFile('avatar.jpg', 'image/jpeg', 1024 * 500), // 500KB
  image: createMockFile('photo.png', 'image/png', 1024 * 1024),   // 1MB
  document: createMockFile('doc.pdf', 'application/pdf', 1024 * 1024), // 1MB
  upload: createMockFile('file.txt', 'text/plain', 1024 * 1024) // 1MB
};

const fileRules = {
  avatar: 'file',                           // Debe ser archivo
  image: 'mimes:jpg,jpeg,png,gif',         // Tipos permitidos
  document: 'mimetypes:application/pdf',    // MIME types
  upload: 'max:2048'                       // Máximo 2MB
};

const result = validate(fileData, fileRules);

console.log('Archivos validados:');
Object.entries(fileData).forEach(([key, file]) => {
  console.log(`  ${key}: ${file.name} (${file.type}, ${Math.round(file.size / 1024)}KB)`);
});

console.log('\nReglas aplicadas:', fileRules);
console.log('\n📊 Resultado:', result.valid ? '✅ Válido' : '❌ Inválido');

if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo con archivos inválidos
console.log('\n--- Probando con archivos inválidos ---');

const invalidFileData = {
  avatar: null,                                                    // No es archivo
  image: createMockFile('doc.txt', 'text/plain', 1024),          // Tipo no permitido
  document: createMockFile('image.jpg', 'image/jpeg', 1024),     // MIME type incorrecto
  upload: createMockFile('big.zip', 'application/zip', 1024 * 1024 * 5) // Muy grande (5MB)
};

const invalidResult = validate(invalidFileData, fileRules);
console.log('\n📊 Resultado con archivos inválidos:', invalidResult.valid ? '✅ Válido' : '❌ Inválido');

if (!invalidResult.valid) {
  invalidResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}

// Ejemplo adicional con diferentes tipos de archivos
console.log('\n--- Ejemplo adicional con diferentes tipos ---');

const mixedFileData = {
  profilePic: createMockFile('profile.webp', 'image/webp', 1024 * 200),
  resume: createMockFile('cv.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 1024 * 300),
  video: createMockFile('demo.mp4', 'video/mp4', 1024 * 1024 * 10) // 10MB
};

const mixedFileRules = {
  profilePic: 'file|mimes:jpg,jpeg,png,gif,webp',
  resume: 'file|mimes:pdf,doc,docx',
  video: 'file|max:15360' // Máximo 15MB
};

const mixedResult = validate(mixedFileData, mixedFileRules);
console.log('\n📊 Resultado mixto:', mixedResult.valid ? '✅ Válido' : '❌ Inválido');

if (!mixedResult.valid) {
  mixedResult.errors.forEach(error => {
    console.log(`  • ${error.field}: ${error.message}`);
  });
}
