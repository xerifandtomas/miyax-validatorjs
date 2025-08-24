# Ejemplos de @miyax/validatorjs

Esta carpeta contiene ejemplos prácticos de cómo usar la librería @miyax/validatorjs.

## 📁 Archivos de ejemplo

### `example.js` - Ejemplo original
Ejemplo principal que demuestra:
- ✅ Validación básica
- ✅ Validador personalizado con reglas custom
- ✅ Validación de arrays
- ✅ Validación condicional
- ✅ Mensajes personalizados en español

### `01-basic-example.js` - Ejemplo básico del README
- ✅ Formulario de registro simple
- ✅ Validación de datos básicos

### `02-text-rules.js` - Reglas de texto
- ✅ required, email, url, alpha, alpha_num
- ✅ min, max, string
- ✅ Casos válidos e inválidos

### `03-numeric-rules.js` - Reglas numéricas
- ✅ numeric, integer, between
- ✅ gt, gte, lt, lte
- ✅ Casos válidos e inválidos

### `04-array-rules.js` - Reglas de arrays
- ✅ array, in, not_in, size
- ✅ min, max, distinct
- ✅ Casos válidos e inválidos

### `05-date-rules.js` - Reglas de fechas
- ✅ date, before, after, dateFormat
- ✅ Fechas dinámicas (today, tomorrow, yesterday)
- ✅ Casos válidos e inválidos

### `06-file-rules.js` - Reglas de archivos
- ✅ file, mimes, mimetypes, max
- ✅ Simulación de objetos File
- ✅ Casos válidos e inválidos

### `07-special-rules.js` - Reglas especiales
- ✅ boolean, regex, same, different
- ✅ Múltiples patrones regex
- ✅ Casos válidos e inválidos

### `08-contextual-rules.js` - Reglas contextuales
- ✅ required_if, same, different
- ✅ Múltiples escenarios contextuales

### `09-custom-validator.js` - Validador personalizado
- ✅ Reglas personalizadas (teléfono español, NIF, contraseñas)
- ✅ Mensajes personalizados
- ✅ Casos de uso reales

### `10-modular-imports.js` - Importación modular
- ✅ Prueba de importaciones modulares
- ✅ Información sobre configuración necesaria

### `11-complete-example.js` - Ejemplo completo
- ✅ Formulario de registro real completo
- ✅ Combina todas las características
- ✅ Validador personalizado con mensajes en español

### `12-object-example.js` - Objetos anidados
- ✅ Validación de objetos anidados usando dot notation
- ✅ Múltiples niveles de anidamiento (user.profile.contact.email)
- ✅ Casos válidos e inválidos con objetos complejos
- ✅ Manejo de propiedades faltantes en objetos anidados

## 🚀 Ejecutar ejemplos

### Ejecutar todos los ejemplos
```bash
# Desde la raíz del proyecto
npm run build

# Ejecutar ejemplo específico
node examples/01-basic-example.js
node examples/02-text-rules.js
node examples/03-numeric-rules.js
# ... etc
```

### Ejecutar el ejemplo principal
```bash
npm run example
```

### Script para ejecutar todos
```bash
# Crear un script para ejecutar todos los ejemplos
for file in examples/*.js; do
  echo "=== Ejecutando $file ==="
  node "$file"
  echo ""
done
```

## 💡 Crear tus propios ejemplos

Puedes crear nuevos archivos de ejemplo en esta carpeta. Asegúrate de:

1. Usar la ruta correcta para importar la librería:
   ```javascript
   import { validate, createValidator } from '../dist/index.js';
   ```

2. Compilar el proyecto antes de ejecutar:
   ```bash
   npm run build
   node examples/tu-ejemplo.js
   ```

## 📖 Más información

Para más detalles sobre las reglas disponibles y opciones de configuración, consulta el [README principal](../README.md).
