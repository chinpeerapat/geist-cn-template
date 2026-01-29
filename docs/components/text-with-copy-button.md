# TextWithCopyButton

Text with animated copy button and toast feedback.

## Import

\`\`\`tsx
import { TextWithCopyButton } from '@vercel/geistcn/components/text-with-copy-button';
\`\`\`

## Props

- `textLabel` - Display text (required)
- `textToCopy` - Text to copy to clipboard
- `successMessage` - Toast message on successful copy (required)
- `as` - Element type for text
- `ellipsis` - Truncate text with ellipsis
- `showTooltip` - Show tooltip with `textToCopy` on hover
- `style` - Text styles
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<TextWithCopyButton
  textLabel="npm install"
  textToCopy="npm install @vercel/geistcn"
  successMessage="Copied to clipboard"
/>

// With ellipsis
<TextWithCopyButton
  textLabel="very-long-id-here"
  textToCopy="very-long-id-here"
  successMessage="ID copied"
  ellipsis
/>

// With tooltip
<TextWithCopyButton
  textLabel="Click to copy"
  textToCopy="full-text-to-copy"
  successMessage="Copied!"
  showTooltip
/>
\`\`\`

## Notes

- Returns `null` if `textToCopy` is not provided
- Uses Framer Motion for icon transitions (Copy ↔ Check)
- Shows check icon for 1 second after copying
- Triggers toast notification on copy success/failure
- Renders as a `<button>` element
- Uses `navigator.clipboard` API
