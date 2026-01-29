# SkipNavContent

Target container for skip navigation link.

## Import

\`\`\`tsx
import { SkipNavContent } from '@vercel/geistcn/components/skip-nav-content';
\`\`\`

## Props

- `id` - Element ID to link to (default: `'geist-skip-nav'`)
- Standard `div` HTML attributes

## Usage

\`\`\`tsx
<SkipNavLink>Skip to main content</SkipNavLink>

<SkipNavContent>
  <main>
    {/* Your main content */}
  </main>
</SkipNavContent>
\`\`\`

## Notes

- Must be used with `SkipNavLink` component
- Sets `tabIndex={-1}` to allow focus without affecting tab order
- Uses `gridRow: '1 / 1'` inline style for positioning
- Place above the main content block
