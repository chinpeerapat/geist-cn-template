# Spinner

Loading spinner indicator.

## Import

\`\`\`tsx
import { Spinner } from '@vercel/geistcn/components/spinner';
\`\`\`

## Props

- `size` - Size in pixels: `number` | `` `${number}px` `` (default: `20`)
- `color` - Custom color (default: `'var(--ds-gray-700)'`)
- `className` - Custom CSS class for inner element
- `wrapperClassName` - Custom CSS class for wrapper
- `style` - Custom styles

## Usage

\`\`\`tsx
<Spinner />

<Spinner size={40} />

<Spinner size="32px" color="blue" />

<Spinner size={24} wrapperClassName="my-wrapper" />
\`\`\`

## Notes

- Automatically adjusts animation based on size:
  - ≤12px: 8 lines, 1000ms duration
  - ≤16px: 10 lines, 1000ms duration
  - >16px: 12 lines, 1200ms duration
- Uses rotating line elements for animation
- Color applied via CSS `currentColor`
