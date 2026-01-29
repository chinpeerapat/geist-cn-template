# Card

Container component with borders, shadows, and hover effects built on Stack.

## Import

\`\`\`tsx
import { Card } from '@vercel/geistcn/components/card';
\`\`\`

## Props

Extends all Stack props plus:

- `border` - Show border (default: `false`)
- `borderBetween` - Show borders between children (default: `false`)
- `secondary` - Use secondary background color (default: `false`)
- `shadow` - Apply shadow (default: `false`)
- `hoverable` - Highlight on hover (default: `false`)
- `rounded` - Rounded corners (default: `true`)
- `direction` - Flex direction: `'row'` | `'column'` (default: `'column'`)

Also supports all Stack props: `gap`, `align`, `justify`, `as`, etc.

## Usage

\`\`\`tsx
<Card border shadow>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>

<Card secondary hoverable>
  <p>Hoverable card with secondary background</p>
</Card>

<Card direction="row" borderBetween gap={4}>
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</Card>

<Card as="a" href="/link" hoverable border rounded={false}>
  <p>Clickable card</p>
</Card>
\`\`\`

## Notes

- Built on Stack component - inherits all Stack functionality
- Polymorphic component via `as` prop (can render as any element)
- borderBetween adapts to flex direction (horizontal or vertical)
- Rounded corners enabled by default but can be disabled
- Combine props for different effects (e.g., `shadow` + `hoverable`)
