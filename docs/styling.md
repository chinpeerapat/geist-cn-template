# Styling

How to style GeistCN components with Tailwind, CSS modules, and design tokens.

## Styling methods

### 1. Tailwind classes (recommended)

\`\`\`tsx
<Button className="mt-4 px-6">Click me</Button>
<Card className="p-6 shadow-lg hover:shadow-xl transition-shadow">Content</Card>
\`\`\`

### 2. CSS modules

\`\`\`css
/* button.module.css */
.customButton {
  padding: 12px 24px;
  border-radius: 8px;
}
\`\`\`

\`\`\`tsx
import styles from './button.module.css'

<Button className={styles.customButton}>Styled</Button>
\`\`\`

### 3. Inline styles

\`\`\`tsx
<Button style={{ marginTop: 20 }}>Click me</Button>
\`\`\`

### 4. Component variants

Use built-in variant props when available:

\`\`\`tsx
// Button variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="error">Error</Button>

// Badge types
<Badge type="success">Success</Badge>
<Badge type="error">Error</Badge>

// Text sizes
<Text size={14}>Body text</Text>
<Text size={12}>Small text</Text>
\`\`\`

## Using the `cn` utility

The `cn` utility merges Tailwind classes and resolves conflicts:

\`\`\`tsx
import { cn } from '@vercel/geistcn/utils/cn'

<Button className={cn(
  'base-styles',
  isActive && 'bg-blue-500',
  isDisabled && 'opacity-50 cursor-not-allowed'
)}>
  Button
</Button>
\`\`\`

It combines `clsx` (conditional classes) + `tailwind-merge` (conflict resolution):

\`\`\`tsx
// Without cn - both padding classes apply
<div className="p-4 p-6" /> // Results in conflicting styles

// With cn - only p-6 applies
<div className={cn('p-4', 'p-6')} /> // p-6 wins
\`\`\`

## Tailwind integration

GeistCN uses Tailwind v4 with CSS-first configuration.

### Import Tailwind config

\`\`\`tsx
// app/layout.tsx
import '@vercel/geistcn/tailwind.css'
import '@vercel/geistcn/styles.css'
\`\`\`

### Extend Tailwind config (optional)

\`\`\`js
// tailwind.config.js
import geistConfig from '@vercel/geistcn/config/tailwindcss'

export default {
  ...geistConfig,
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './node_modules/@vercel/geistcn/**/*.{js,ts,jsx,tsx}',
  ],
}
\`\`\`

## OKLCH color system

GeistCN uses OKLCH colors for P3 wide gamut displays.

### Gray scale (theme-aware)

\`\`\`tsx
<div className="text-gray-900">Secondary text</div>
<div className="text-gray-1000">Primary text</div>
<div className="bg-gray-100">Light background</div>
<div className="border-gray-200">Border</div>
\`\`\`

### Background colors

\`\`\`tsx
<div className="bg-background-100">Primary background</div>
<div className="bg-background-200">Secondary background</div>
\`\`\`

### Semantic colors

\`\`\`tsx
<div className="bg-blue-700 text-white">Primary</div>
<div className="bg-red-700 text-white">Error</div>
<div className="bg-green-700 text-white">Success</div>
\`\`\`

### Alpha borders (transparency)

\`\`\`tsx
<div className="border border-gray-alpha-200">Subtle border</div>
<div className="border border-gray-alpha-400">Medium border</div>
\`\`\`

## Design tokens

Access CSS custom properties directly:

\`\`\`tsx
<div className="text-[var(--ds-gray-900)]">Custom color</div>
<div style={{ color: 'var(--ds-blue-700)' }}>Inline token</div>
\`\`\`

See [tokens.md](./tokens.md) for full list of design tokens.

## Typography classes

\`\`\`tsx
// Headings
<h1 className="text-heading-72">72px heading</h1>
<h2 className="text-heading-32">32px heading</h2>

// Body text
<p className="text-copy-16">16px body</p>
<p className="text-copy-14">14px body</p>

// Labels
<label className="text-label-14">14px label</label>
<span className="text-label-12">12px label</span>
\`\`\`

## Material utility classes

Pre-built card surfaces with shadows:

\`\`\`tsx
<div className="material-small">Small card</div>
<div className="material-medium">Medium card</div>
<div className="material-large">Large card</div>
<div className="material-modal">Modal surface</div>
\`\`\`

## Responsive styling

### Breakpoint classes

\`\`\`tsx
<div className="p-4 md:p-6 lg:p-8">Responsive padding</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive grid
</div>
\`\`\`

### Theme variants

GeistCN provides custom variants for theme-specific styles:

\`\`\`tsx
// Dark theme only
<div className="dark-theme:bg-gray-900 dark-theme:text-white">
  Dark mode styles
</div>

// Light theme only
<div className="light-theme:bg-white light-theme:text-gray-900">
  Light mode styles
</div>
\`\`\`

### Media query hook

\`\`\`tsx
'use client'
import { useMediaQuery } from '@vercel/geistcn/utils/use-media-query'

export function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  
  return isMobile ? <MobileView /> : <DesktopView />
}
\`\`\`

## Custom component wrappers

Create styled wrappers for reusable patterns:

\`\`\`tsx
import { Button } from '@vercel/geistcn/components/button'
import { cn } from '@vercel/geistcn/utils/cn'

export function PrimaryButton({ className, ...props }) {
  return (
    <Button
      variant="primary"
      className={cn('px-6 py-3 text-16', className)}
      {...props}
    />
  )
}
\`\`\`

With `forwardRef` for proper ref handling:

\`\`\`tsx
import { forwardRef } from 'react'
import { Button } from '@vercel/geistcn/components/button'
import { cn } from '@vercel/geistcn/utils/cn'

export const PrimaryButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <Button
      ref={ref}
      variant="primary"
      className={cn('px-6 py-3', className)}
      {...props}
    />
  )
)
\`\`\`

## Button variants

In GeistCN, use `variant` for visual style and `type` for HTML type:

\`\`\`tsx
// Visual styles (use variant prop)
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="error">Error</Button>

// Sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

// HTML type (use type prop, not variant)
<Button type="submit">Submit</Button>
<Button type="button">Button</Button>
\`\`\`

**Note:** This differs from `@vercel/geist` where `type` was used for visual style.

## Best practices

1. **Use variants first** - leverage built-in component variants before custom styling
2. **Use `cn` for conditionals** - handles Tailwind conflicts properly
3. **Keep styles maintainable** - extract repeated patterns into custom components
4. **Respect accessibility** - don't remove focus indicators
5. **Use design tokens** - reference CSS custom properties for consistency

## Examples

### Conditional styling

\`\`\`tsx
<Button
  className={cn(
    'w-full',
    isPrimary ? 'bg-blue-700' : 'bg-gray-200',
    isDisabled && 'opacity-50 pointer-events-none'
  )}
>
  Button
</Button>
\`\`\`

### Composition

\`\`\`tsx
const cardStyles = cn(
  'p-6 rounded-lg',
  'bg-background-100 border border-gray-200',
  'hover:border-gray-300 transition-colors'
)

<div className={cardStyles}>Card content</div>
\`\`\`

### Theme-aware

\`\`\`tsx
<div className={cn(
  'p-4 rounded',
  'bg-white light-theme:shadow-md',
  'dark-theme:bg-gray-900 dark-theme:border dark-theme:border-gray-800'
)}>
  Theme-aware card
</div>
\`\`\`

## Next steps

- [Tokens](./tokens.md) - design token reference
- [Theme](./theme.md) - configure themes
- [Forms](./forms.md) - style form components
