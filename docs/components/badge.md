# Badge

Small label component for status, tags, or counts.

## Import

\`\`\`tsx
import { Badge } from '@vercel/geistcn/components/badge';
\`\`\`

## Props

- `as` - Polymorphic element type (default: `'span'`)
- `variant` - Color variant (default: `'gray'`):
  - Base: `'pill'` | `'gray'` | `'inverted'`
  - Colors: `'amber'` | `'blue'` | `'pink'` | `'purple'` | `'red'` | `'teal'` | `'green'`
  - Subtle versions: `'amber-subtle'` | `'blue-subtle'` | `'pink-subtle'` | `'purple-subtle'` | `'red-subtle'` | `'teal-subtle'` | `'green-subtle'` | `'gray-subtle'`
  - Special: `'trial'` | `'turbo'`
- `size` - Size: `'sm'` | `'md'` | `'lg'` (default: `'md'`)
- `capitalize` - Auto-capitalize text (default: `true`)
- `icon` - Icon element to display before text
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Badge variant="gray">Default</Badge>

<Badge variant="blue" size="lg">
  Large Badge
</Badge>

<Badge variant="red-subtle" icon={<Icon />}>
  With Icon
</Badge>

<Badge variant="green" capitalize={false}>
  no caps
</Badge>

<Badge as="a" href="/link" variant="amber">
  Link Badge
</Badge>

<Badge variant="gray">{42}</Badge>
\`\`\`

## Notes

- Numerical children get special styling
- Polymorphic component - can render as any element via `as` prop
- Capitalize is applied via CSS class
