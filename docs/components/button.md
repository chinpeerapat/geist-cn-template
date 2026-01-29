# Button

Interactive button component with multiple variants, sizes, and states.

## Import

\`\`\`tsx
import { Button } from '@vercel/geistcn/components/button';
\`\`\`

## Props

> **Note:** In GeistCN, the `variant` and `type` props are swapped compared to @vercel/geist.

- `variant` - Visual style: `'primary'` | `'secondary'` | `'tertiary'` | `'error'` | `'warning'` | `'abort'` (excludes success, lite, ghost, violet)
- `type` - Button style: `'shadow'` | `'invert'` | `'unstyled'` (default: `'invert'`)
- `size` - Size: `'tiny'` | `'small'` | `'medium'` | `'large'` or responsive object `{ sm, md, lg }`
- `shape` - Shape: `'square'` | `'circle'` | `'rounded'` (mutually exclusive with `width`)
- `width` - Custom width (mutually exclusive with `shape`)
- `disabled` - Disable button
- `loading` - Show loading spinner in prefix
- `prefix` - Content before button text (e.g., icon)
- `suffix` - Content after button text
- `svgOnly` - Icon-only button (requires `aria-label`)
- `Component` - Custom element type (default: `'button'`)
- `typeName` - HTML type attribute: `'button'` | `'submit'` | `'reset'` (default: `'submit'`)
- `onClick` - Click handler receives `PressEvent` (not native event)

## Usage

\`\`\`tsx
<Button variant="primary" size="medium">
  Click me
</Button>

<Button variant="secondary" loading>
  Loading...
</Button>

<Button variant="error" prefix={<Icon name="warning" />} suffix={<Icon name="chevron-right" />}>
  With icons
</Button>

<Button svgOnly aria-label="Close">
  <Icon name="cross" />
</Button>
\`\`\`

## Styling

GeistCN Button uses Tailwind utility classes directly in the component JSX:

\`\`\`tsx
// The button applies classes like:
'flex',
'text-[var(--themed-fg,_var(--ds-background-100))]',
'bg-[var(--themed-bg,_var(--ds-gray-1000))]',
'font-medium',
// ... and many more for variants, sizes, hover states
\`\`\`

## Notes

- Icon-only buttons MUST include both `svgOnly` and `aria-label` props (enforced in dev/preview)
- Uses react-aria for accessibility and interactions
- Loading state shows spinner in prefix position
- Supports Next.js Link props (`prefetch`, `scroll`, `shallow`, `onNavigate`)
- **Prop naming differs from @vercel/geist:** `variant` is for visual style, `type` is for button behavior
