# Accessibility

ARIA attributes, keyboard navigation, and accessibility best practices.

## ARIA requirements

### Icon-only buttons

Always include `aria-label` for buttons without text:

\`\`\`tsx
<Button svgOnly aria-label="Close">
  <Cross />
</Button>
\`\`\`

### Input labels

Inputs need accessible labels:

\`\`\`tsx
// With label prop
<Input label="Email" id="email" />

// With aria-label
<Input aria-label="Search" placeholder="Search..." />

// With aria-labelledby
<label id="email-label">Email</label>
<Input aria-labelledby="email-label" />
\`\`\`

### Dialog titles

Dialogs should have titles:

\`\`\`tsx
<Modal open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Title>Confirmation</Modal.Title>
  <Modal.Body>Content</Modal.Body>
</Modal>
\`\`\`

## Keyboard navigation

### Skip navigation

Let users skip repetitive navigation:

\`\`\`tsx
import { SkipNavLink, SkipNavContent } from '@vercel/geistcn/components/skip-nav'

export function Layout({ children }) {
  return (
    <>
      <SkipNavLink />
      <header>
        <nav>{/* Navigation */}</nav>
      </header>
      <main>
        <SkipNavContent />
        {children}
      </main>
    </>
  )
}
\`\`\`

Users press Tab to reveal skip link, Enter to jump to content.

### Focus indicators

Never remove focus outlines:

\`\`\`tsx
// ❌ Bad
<Button className="focus:outline-none">Click</Button>

// ✅ Good - use custom focus ring instead
<Button className="focus:ring-2 focus:ring-blue-500">Click</Button>

// ✅ Better - let component handle it
<Button>Click</Button>
\`\`\`

### Tab order

Ensure logical tab order with proper HTML structure:

\`\`\`tsx
// Correct tab order: Logo -> Nav -> Search -> Menu
<header>
  <Logo /> {/* Tab 1 */}
  <nav>
    <Link href="/docs">Docs</Link> {/* Tab 2 */}
    <Link href="/blog">Blog</Link> {/* Tab 3 */}
  </nav>
  <SearchInput /> {/* Tab 4 */}
  <Menu /> {/* Tab 5 */}
</header>
\`\`\`

### Keyboard shortcuts

Show keyboard shortcuts with `Kbd`:

\`\`\`tsx
import { Kbd } from '@vercel/geistcn/components/kbd'

export function ShortcutHint() {
  return (
    <p>
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open command menu
    </p>
  )
}
\`\`\`

## Focus management

### Auto-focus in modals

Focus first input when modal opens:

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Input } from '@vercel/geistcn/components/input'
import { useEffect, useRef } from 'react'

export function FormModal({ open, onOpenChange }) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <Modal.Title>Create Item</Modal.Title>
      <Modal.Body>
        <Input ref={inputRef} label="Name" />
      </Modal.Body>
    </Modal>
  )
}
\`\`\`

### Focus trap

Radix UI components (Dialog, Modal) automatically trap focus inside overlays.

## Semantic HTML

### Use proper elements

\`\`\`tsx
// ✅ Good - semantic HTML
<nav>
  <ul>
    <li><Link href="/docs">Docs</Link></li>
    <li><Link href="/blog">Blog</Link></li>
  </ul>
</nav>

// ❌ Bad - divs for everything
<div>
  <div onClick={navigate}>Docs</div>
  <div onClick={navigate}>Blog</div>
</div>
\`\`\`

### Heading hierarchy

\`\`\`tsx
// ✅ Good - proper hierarchy
<h1>Page Title</h1>
<section>
  <h2>Section Title</h2>
  <h3>Subsection</h3>
</section>

// ❌ Bad - skipping levels
<h1>Page Title</h1>
<h4>Section Title</h4>
\`\`\`

### Landmark regions

\`\`\`tsx
<body>
  <header>{/* Site header */}</header>
  <nav>{/* Main navigation */}</nav>
  <main>{/* Main content */}</main>
  <aside>{/* Sidebar */}</aside>
  <footer>{/* Site footer */}</footer>
</body>
\`\`\`

## Screen reader support

### Hidden content for screen readers

\`\`\`tsx
<button>
  <Cross />
  <span className="sr-only">Close</span>
</button>
\`\`\`

CSS for `.sr-only`:
\`\`\`css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
\`\`\`

### ARIA live regions

For dynamic content updates:

\`\`\`tsx
<div aria-live="polite" aria-atomic="true">
  {itemsCount} items found
</div>
\`\`\`

### ARIA expanded

For collapsible sections:

\`\`\`tsx
<button
  aria-expanded={isOpen}
  aria-controls="section-1"
  onClick={() => setIsOpen(!isOpen)}
>
  Toggle Section
</button>
<div id="section-1" hidden={!isOpen}>
  Content
</div>
\`\`\`

## Form accessibility

### Associated labels

\`\`\`tsx
// ✅ Explicit association
<label htmlFor="email">Email</label>
<Input id="email" />

// ✅ Implicit association
<label>
  Email
  <Input />
</label>
\`\`\`

### Error messages

Link errors to inputs:

\`\`\`tsx
<Input
  id="email"
  label="Email"
  error="Invalid email"
  aria-describedby="email-error"
  aria-invalid="true"
/>
<p id="email-error" role="alert">Invalid email</p>
\`\`\`

### Required fields

\`\`\`tsx
<Input label="Email" required aria-required="true" />
\`\`\`

## Color contrast

Ensure sufficient contrast:

- Normal text: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- UI components: 3:1 minimum

GeistCN design tokens meet WCAG AA standards.

## Testing

### Keyboard testing

1. Navigate with Tab/Shift+Tab
2. Activate with Enter/Space
3. Close overlays with Escape
4. Navigate menus with arrows

### Screen reader testing

Test with:
- VoiceOver (macOS/iOS)
- NVDA (Windows)
- JAWS (Windows)

### Automated testing

\`\`\`tsx
import { render } from '@testing-library/react'
import { axe } from 'jest-axe'

test('should not have accessibility violations', async () => {
  const { container } = render(<MyComponent />)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
\`\`\`

## Best practices

1. **Use semantic HTML** - buttons, links, headings, landmarks
2. **Provide text alternatives** - alt text, aria-labels
3. **Ensure keyboard access** - all interactive elements
4. **Manage focus** - trap focus in modals, restore on close
5. **Provide feedback** - loading states, error messages
6. **Support screen readers** - ARIA attributes, live regions
7. **Test with real users** - people who use assistive tech

## Resources

- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM](https://webaim.org/)
