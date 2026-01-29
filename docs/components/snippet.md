# Snippet

Code snippet display with copy functionality.

## Import

\`\`\`tsx
import { Snippet } from '@vercel/geistcn/components/snippet';
\`\`\`

## Props

- `text` - Content to display: `string` | `string[]` | `ReactNode`
- `copyText` - Custom text to copy (if different from display)
- `onCopy` - Callback fired on copy
- `width` - Custom width
- `prompt` - Show prompt symbol (default: `true`)
- `icon` - Show copy button (default: `true`)
- `compact` - Match geist input height (36px)
- `dark` - Dark variant
- `type` - Visual style (uses `UseTypeProps`)
- `fill` - Fill style
- `variant` - Style variant
- `placeholder` - Show when text is empty
- `notFocusable` - Disable copy button for focus
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Snippet text="npm install @vercel/geistcn" />

// Multiple lines
<Snippet text={['npm install', 'npm run dev']} />

// Without prompt
<Snippet text="console.log('hello')" prompt={false} />

// Compact mode
<Snippet text="git clone repo" compact />

// Custom copy text
<Snippet text={<b>npm install</b>} copyText="npm install" />
\`\`\`

## Notes

- Automatically adds copy button (disable with `icon={false}`)
- Array values joined with newlines for copying
- Uses `<pre>` elements for text rendering
- Scrollable for overflow content
