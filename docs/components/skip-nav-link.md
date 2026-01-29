# SkipNavLink

Accessible skip navigation link for keyboard users.

## Import

\`\`\`tsx
import { SkipNavLink } from '@vercel/geistcn/components/skip-nav-link';
\`\`\`

## Props

- `id` - Element ID to link to (default: `'geist-skip-nav'`)
- Standard `a` HTML attributes

## Usage

\`\`\`tsx
<SkipNavLink>Skip to content</SkipNavLink>

<SkipNavContent id="geist-skip-nav">
  <main>{/* Content */}</main>
</SkipNavContent>

// Custom ID
<SkipNavLink id="custom-nav">Skip to custom section</SkipNavLink>
<SkipNavContent id="custom-nav">{/* Content */}</SkipNavContent>
\`\`\`

## Notes

- Hidden visually but visible to screen readers
- Programmatically focuses target element on click
- Default text is "Skip to content" if no children provided
- Must match `id` with corresponding `SkipNavContent`
