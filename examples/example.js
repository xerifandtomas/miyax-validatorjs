import { validate, createValidator } from '../dist/index.js';

// Example 1: Basic validation
console.log('=== Basic Validation ===');

const userData = {
  name: 'John Doe',
  email: 'john@example.com',
  age: 25,
  website: 'https://johndoe.com'
};

const userRules = {
  name: 'required|string|min:2|max:50',
  email: 'required|email',
  age: 'required|numeric|min:18|max:120',
  website: 'url'
};

const result = validate(userData, userRules);
console.log('Valid:', result.valid);
if (!result.valid) {
  result.errors.forEach(error => {
    console.log(`Error: ${error.field} - ${error.message}`);
  });
}

// Example 2: Custom validator with custom rules
console.log('\n=== Custom Validator ===');

const validator = createValidator();

// Add custom rule for strong password
validator.addRule('strong_password', (value) => {
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return strongPasswordRegex.test(value);
}, 'The :attribute must contain at least 8 characters with uppercase, lowercase, number and special character.');

const passwordData = {
  password: 'MyPassword123!',
  confirmPassword: 'MyPassword123!'
};

const passwordRules = {
  password: 'required|strong_password',
  confirmPassword: 'required|same:password'
};

const passwordResult = validator.validate(passwordData, passwordRules);
console.log('Password valid:', passwordResult.valid);

// Example 3: Array validation
console.log('\n=== Array Validation ===');

const blogData = {
  title: 'My Blog Post',
  tags: ['javascript', 'typescript', 'validation'],
  categories: ['tech', 'programming']
};

const blogRules = {
  title: 'required|string|min:5',
  tags: 'required|array|min:1|max:10',
  categories: 'required|array|distinct'
};

const blogResult = validate(blogData, blogRules);
console.log('Blog data valid:', blogResult.valid);

// Example 4: Conditional validation
console.log('\n=== Conditional Validation ===');

const orderData = {
  paymentMethod: 'credit_card',
  creditCardNumber: '1234-5678-9012-3456',
  billingAddress: '123 Main St'
};

const orderRules = {
  paymentMethod: 'required|in:cash,credit_card,paypal',
  creditCardNumber: 'required_if:paymentMethod,credit_card',
  billingAddress: 'required_if:paymentMethod,credit_card'
};

const orderResult = validate(orderData, orderRules);
console.log('Order valid:', orderResult.valid);

// Example 5: Custom messages
console.log('\n=== Custom Messages ===');

const spanishValidator = createValidator();
spanishValidator.setMessages({
  required: 'El campo :attribute es obligatorio.',
  email: 'El campo :attribute debe ser un email válido.',
  min: 'El campo :attribute debe tener al menos :0 caracteres.',
  max: 'El campo :attribute no puede tener más de :0 caracteres.'
});

const spanishData = {
  nombre: '',
  email: 'correo-invalido'
};

const spanishRules = {
  nombre: 'required|min:2',
  email: 'required|email'
};

const spanishResult = spanishValidator.validate(spanishData, spanishRules);
console.log('Spanish validation valid:', spanishResult.valid);
spanishResult.errors.forEach(error => {
  console.log(`Error: ${error.message}`);
});

console.log('\n=== All Examples Completed ===');
