# Contributing to Miyax Validator JS

Thank you for considering contributing to Miyax Validator JS! This document will help you get started.

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Run tests: `npm test`
4. Build the project: `npm run build`

## Available Scripts

- `npm run build` - Build the project for distribution
- `npm run clean` - Clean the dist directory
- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run dev` - Build in watch mode for development

## Project Structure

```
src/
├── rules/          # Validation rule implementations
│   ├── string.ts   # String-specific rules
│   ├── numbers.ts  # Number-specific rules
│   ├── array.ts    # Array-specific rules
│   ├── utility.ts  # Utility rules (required, nullable, etc.)
│   ├── date.ts     # Date-specific rules
│   ├── file.ts     # File-specific rules
│   ├── contextual.ts # Smart contextual rules (min, max, etc.)
│   └── index.ts    # Rule registry
├── __tests__/      # Test files
│   ├── array.test.ts
│   ├── contextual.test.ts
│   ├── date.test.ts
│   ├── file.test.ts
│   ├── messages.test.ts
│   ├── nested-objects.test.ts
│   ├── number.test.ts
│   ├── string.test.ts
│   ├── types.test.ts
│   ├── utility.test.ts
│   ├── utils.test.ts
│   └── validator.test.ts
├── types.ts        # TypeScript type definitions
├── utils.ts        # Utility functions
├── messages.ts     # Default error messages
├── validator.ts    # Main validator class
└── index.ts        # Main export file

examples/           # Usage examples
├── 01-basic-example.js
├── 02-text-rules.js
├── 03-numeric-rules.js
├── 04-array-rules.js
├── 05-date-rules.js
├── 06-file-rules.js
├── 07-special-rules.js
├── 08-contextual-rules.js
├── 09-custom-validator.js
├── 10-modular-imports.js
├── 11-complete-example.js
├── 12-object-example.js
├── 13-async-validation.js
└── README.md

Configuration files:
├── jest.config.js   # Jest testing configuration
├── tsconfig.json    # TypeScript configuration
├── tsconfig.types.json # TypeScript types configuration
└── package.json     # Package configuration and scripts
```

## Adding New Rules

1. Add your rule to the appropriate file in `src/rules/`
2. Add default error message to `src/messages.ts`
3. Register the rule in `src/rules/index.ts`
4. Add tests in `src/__tests__/`
5. Update documentation

Example:
```typescript
// In src/rules/string.ts
export const stringRules = {
  // ... existing rules ...

  custom_rule: {
    validator: (value: any, parameters: string[]): boolean => {
      // Your validation logic here
      return true;
    },
    message: 'The :attribute field is invalid.',
    requiresValue: false
  }
};

// In src/messages.ts
export const defaultMessages = {
  // ... existing messages ...
  custom_rule: 'The :attribute field is invalid.'
};

// In src/rules/index.ts
import { stringRules } from './string.js';
// ... other imports ...

export const allRules = {
  ...stringRules,
  // ... other rules ...
};
```

## Testing

- Run all tests: `npm test`
- Run tests in watch mode: `npm run test:watch`
- Run tests with coverage: `npm run test:coverage`
- Run development build: `npm run dev` (watch mode)

### Testing Guidelines

- Write tests for all new features and rules
- Follow existing test patterns in `src/__tests__/`
- Test both positive and negative cases
- Include edge cases and error conditions
- Maintain test coverage above 95%

### Running Examples

- Run specific example: `npm run example:basic`
- Build and test example: `npm run example`

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following the code style guidelines
4. Add tests for new functionality
5. Ensure all tests pass: `npm test`
6. Build the project: `npm run build`
7. Test your changes with examples: `npm run examples`
8. Update documentation if needed (README, JSDoc comments)
9. Commit your changes with clear, descriptive messages
10. Push to your fork: `git push origin feature/your-feature-name`
11. Submit a pull request with a clear description of changes

### PR Requirements

- All tests must pass
- Code coverage should not decrease
- Include relevant tests for new features
- Update documentation for public API changes
- Follow the existing code style and patterns
- Include example usage if adding new validation rules

## Bug Reports

When reporting bugs, please include:
- Node.js version (minimum required: 14.0.0)
- Package version (`@miyax/validatorjs`)
- Operating system and version
- Minimal reproduction case (code snippet)
- Expected vs actual behavior
- Error messages (if any)
- Steps to reproduce the issue

### Creating Good Bug Reports

1. Search existing issues first
2. Use a clear and descriptive title
3. Provide a minimal, complete, and reproducible example
4. Include relevant configuration files if applicable
5. Mention if the issue is a regression (worked in a previous version)

## Feature Requests

Feature requests are welcome! Please:
- Check if the feature already exists or is planned
- Search existing issues and discussions
- Explain the use case and business need
- Consider if it fits the Laravel validation philosophy
- Provide examples of how the feature would be used
- Consider backwards compatibility implications

## Getting Help

- Check the [README.md](./README.md) for usage examples
- Browse the [examples/](./examples/) directory
- Look through existing issues and discussions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
