# Common Mistakes

Common errors and how to fix them.

## Button variant vs type confusion

### Problem

In GeistCN, `variant` and `type` props are different from `@vercel/geist`.

\`\`\`tsx
// ❌ Wrong - using type for visual style
<Button type="primary">Click me</Button>

// ❌ Wrong - using variant for HTML type
<Button variant="submit">Submit</Button>
\`\`\`

### Solution

Use `variant` for visual style, `type` for HTML button type:

\`\`\`tsx
// ✅ Correct - variant for visual style
<Button variant="primary">Click me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="error">Delete</Button>

// ✅ Correct - type for HTML button type
<Button type="submit">Submit</Button>
<Button type="button">Cancel</Button>
\`\`\`

## Missing aria-label on icon buttons

### Problem

Icon-only buttons without accessible labels fail in dev mode:

\`\`\`tsx
// ❌ Wrong - no aria-label
<Button svgOnly>
  <Cross />
</Button>
\`\`\`

### Solution

Always include `aria-label` for icon-only buttons:

\`\`\`tsx
// ✅ Correct
<Button svgOnly aria-label="Close">
  <Cross />
</Button>
\`\`\`

## Wrong import paths

### Problem

Importing from wrong paths causes larger bundles:

\`\`\`tsx
// ❌ Suboptimal - imports entire package
import { Button, Input, Select } from '@vercel/geistcn'
\`\`\`

### Solution

Import from specific component paths:

\`\`\`tsx
// ✅ Better - modular imports
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'

// ✅ Also good with Next.js optimization
import { Button, Input } from '@vercel/geistcn/components'
\`\`\`

Ensure your `next.config.js` has:
\`\`\`js
experimental: {
  optimizePackageImports: ['@vercel/geistcn'],
}
\`\`\`

## Missing GeistProvider

### Problem

Theme doesn't work without `GeistProvider`:

\`\`\`tsx
// ❌ Wrong - no provider
export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
\`\`\`

### Solution

Wrap app with `GeistProvider`:

\`\`\`tsx
// ✅ Correct
import { GeistProvider } from '@vercel/geistcn/core/provider'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <GeistProvider>{children}</GeistProvider>
      </body>
    </html>
  )
}
\`\`\`

## Forgetting to import styles

### Problem

Components appear unstyled:

\`\`\`tsx
// ❌ Wrong - missing styles import
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}
\`\`\`

### Solution

Import styles in root layout:

\`\`\`tsx
// ✅ Correct
import '@vercel/geistcn/styles.css'

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}
\`\`\`

## Client/Server component confusion

### Problem

Using hooks in Server Components:

\`\`\`tsx
// ❌ Wrong - using hooks without 'use client'
export default function Page() {
  const [count, setCount] = useState(0) // Error!
  return <Button onClick={() => setCount(count + 1)}>Count: {count}</Button>
}
\`\`\`

### Solution

Add `'use client'` directive:

\`\`\`tsx
// ✅ Correct
'use client'
import { useState } from 'react'

export default function Page() {
  const [count, setCount] = useState(0)
  return <Button onClick={() => setCount(count + 1)}>Count: {count}</Button>
}
\`\`\`

## Missing toast setup

### Problem

`useToasts` throws error:

\`\`\`tsx
// ❌ Wrong - no Toasts component
'use client'
export function MyComponent() {
  const toast = useToasts() // Error: useToasts must be within ToastProvider
  return <Button onClick={() => toast.success({ text: 'Done' })}>Click</Button>
}
\`\`\`

### Solution

Add `Toasts` component to root layout:

\`\`\`tsx
// ✅ Correct - in root layout
import { Toasts } from '@vercel/geistcn/components/toast'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Toasts />
      </body>
    </html>
  )
}
\`\`\`

## Not handling loading states

### Problem

Submitting forms multiple times:

\`\`\`tsx
// ❌ Wrong - no loading state
export function Form() {
  async function handleSubmit() {
    await submitData() // Can click multiple times!
  }
  
  return <Button onClick={handleSubmit}>Submit</Button>
}
\`\`\`

### Solution

Disable button during submission:

\`\`\`tsx
// ✅ Correct
'use client'
export function Form() {
  const [loading, setLoading] = useState(false)
  
  async function handleSubmit() {
    setLoading(true)
    try {
      await submitData()
    } finally {
      setLoading(false)
    }
  }
  
  return <Button onClick={handleSubmit} loading={loading}>Submit</Button>
}
\`\`\`

## Incorrect Input label association

### Problem

Input without proper label:

\`\`\`tsx
// ❌ Wrong - no label or aria-label
<Input placeholder="Email" />
\`\`\`

### Solution

Provide accessible label:

\`\`\`tsx
// ✅ Correct - with label prop
<Input label="Email" placeholder="you@example.com" />

// ✅ Also correct - with aria-label
<Input aria-label="Email" placeholder="you@example.com" />
\`\`\`

## Not using cn utility

### Problem

Tailwind class conflicts:

\`\`\`tsx
// ❌ Wrong - both padding classes apply incorrectly
<div className={`p-4 ${extraPadding ? 'p-8' : ''}`}>
  Content
</div>
\`\`\`

### Solution

Use `cn` utility:

\`\`\`tsx
// ✅ Correct - handles conflicts properly
import { cn } from '@vercel/geistcn/utils/cn'

<div className={cn('p-4', extraPadding && 'p-8')}>
  Content
</div>
\`\`\`

## Modal not closing on backdrop click

### Problem

Modal stays open when clicking outside:

\`\`\`tsx
// ❌ Wrong - missing onOpenChange
<Modal open={isOpen}>
  <Modal.Title>Title</Modal.Title>
</Modal>
\`\`\`

### Solution

Handle `onOpenChange`:

\`\`\`tsx
// ✅ Correct
<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Title>Title</Modal.Title>
  <Modal.Body>Content</Modal.Body>
</Modal>
\`\`\`

## Using wrong HTML types

### Problem

Using button type incorrectly:

\`\`\`tsx
// ❌ Wrong - 'submit' is not a button variant
<Button variant="submit">Submit</Button>
\`\`\`

### Solution

Use correct prop:

\`\`\`tsx
// ✅ Correct - type is for HTML type
<Button type="submit" variant="primary">Submit</Button>
\`\`\`

## Not cleaning up effects

### Problem

Memory leaks from missing cleanup:

\`\`\`tsx
// ❌ Wrong - no cleanup
useEffect(() => {
  window.addEventListener('resize', handleResize)
}, [])
\`\`\`

### Solution

Return cleanup function:

\`\`\`tsx
// ✅ Correct
useEffect(() => {
  window.addEventListener('resize', handleResize)
  return () => window.removeEventListener('resize', handleResize)
}, [])
\`\`\`

## Missing required props

### Problem

TypeScript errors from missing props:

\`\`\`tsx
// ❌ Wrong - Input requires id when label is string
<Input label="Email" />
\`\`\`

### Solution

Provide required prop:

\`\`\`tsx
// ✅ Correct
<Input id="email" label="Email" />
\`\`\`

## Quick checklist

Before shipping:
- [ ] All icon buttons have `aria-label`
- [ ] Styles imported in root layout
- [ ] GeistProvider wraps app
- [ ] Toasts component added if using toasts
- [ ] Client components have `'use client'`
- [ ] Loading states on async operations
- [ ] Effects cleaned up properly
- [ ] Forms have proper validation
- [ ] Button uses `variant` for style, `type` for HTML type
