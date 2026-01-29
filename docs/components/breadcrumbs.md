# Breadcrumbs

Navigation breadcrumb trail with text or menu variants.

## Import

\`\`\`tsx
import { Breadcrumbs } from '@vercel/geistcn/components/breadcrumbs';
\`\`\`

## Props

**Root Props:**
- `type` - Display type: `'text'` | `'menu'` (default: `'menu'`)
- `children` - Breadcrumb items
- `className` - Custom CSS class

**Item Props:**
- `children` - Item content (required)
- `active` - Mark as active/current item
- `disabled` - Disable item
- `as` - Polymorphic element type (e.g., `'a'`, `'button'`)
- Additional props passed to underlying element

## Usage

\`\`\`tsx
<Breadcrumbs type="text">
  <Breadcrumbs.Item as="a" href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item as="a" href="/docs">Docs</Breadcrumbs.Item>
  <Breadcrumbs.Item active>Current Page</Breadcrumbs.Item>
</Breadcrumbs>

<Breadcrumbs type="menu">
  <Breadcrumbs.Item onClick={handleClick}>Project</Breadcrumbs.Item>
  <Breadcrumbs.Item active>Settings</Breadcrumbs.Item>
</Breadcrumbs>

<Breadcrumbs>
  <Breadcrumbs.Item disabled>Disabled</Breadcrumbs.Item>
</Breadcrumbs>
\`\`\`

## Notes

- Text variant renders semantic `<nav>` with `<ol>` and `<li>` elements
- Menu variant renders buttons with truncation tooltips
- Tooltips show on desktop only when text is truncated
- ChevronRight icon automatically added between text items
- Polymorphic items support any element type via `as` prop
