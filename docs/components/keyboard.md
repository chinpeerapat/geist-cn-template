# Keyboard

Higher-order component for keyboard event handling.

## Import

\`\`\`tsx
import { Keyboard, withKeys } from '@vercel/geistcn/components/keyboard';
\`\`\`

## Usage

\`\`\`tsx
// Simple wrapper for keyboard-accessible content
<Keyboard>
  <div>Content with keyboard handling</div>
</Keyboard>

// Create custom keyboard-aware component
const MyComponent = withKeys()(({ children }) => (
  <div>{children}</div>
));
\`\`\`

## Notes

- `Keyboard` is a component created with `withKeys()` HOC
- Provides keyboard event handling utilities
- Use `withKeys()` to create custom components with keyboard support
- See `withKeys` implementation for advanced usage patterns
