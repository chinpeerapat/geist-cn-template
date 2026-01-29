# Skeleton

Loading placeholder component with customizable shapes and animations.

## Import

\`\`\`tsx
import { Skeleton } from '@vercel/geistcn/components/skeleton';
\`\`\`

## Props

- `as` - Element type: `'span'` | `'dd'` (default: `'span'`)
- `width` - Width (default: `24`)
- `height` - Height (default: `24`)
- `boxHeight` - Container height (defaults to height)
- `pill` - Pill shape (fully rounded)
- `rounded` - Rounded corners
- `squared` - Square corners
- `button` - Button-specific styling
- `show` - Show skeleton (default: `true`)
- `block` - Block display (default: `true`)
- `vcenter` - Vertically center in container
- `autoSize` - Calculate size from children
- `animated` - Enable animation (default: `true`)
- `children` - Content (skeleton becomes loaded when present)
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Skeleton width={200} height={24} />

<Skeleton pill width={100} height={32} />

<Skeleton rounded width={300} height={16} animated={false} />

<Skeleton autoSize>
  {data ? <Text>{data.name}</Text> : null}
</Skeleton>

<Skeleton button width={120} height={40} />
\`\`\`

## Notes

- Auto-size mode calculates dimensions from children
- Skeleton hides when children present (unless fixed size)
- Vertical centering adjusts margin top/bottom
- Default animation: pulsing effect
- Block mode renders as block element
- Pill, rounded, and squared are mutually exclusive shapes
