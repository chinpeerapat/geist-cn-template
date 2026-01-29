# Gauge

Circular progress gauge with customizable colors and sizes.

## Import

\`\`\`tsx
import { Gauge } from '@vercel/geistcn/components/gauge';
\`\`\`

## Props

- `value` - Progress value: 0-100 (required)
- `size` - Size: `'tiny'` (20px) | `'small'` (32px) | `'medium'` (64px) | `'large'` (128px)
- `showValue` - Display value as text inside gauge
- `colors` - Color configuration: color stops object or `{ primary, secondary? }`
- `arcPriority` - Arc sizing: `'primary'` (default) | `'equal'`
- `indeterminate` - Show indeterminate state with icon
- `placeholder` - Disable animations
- `className` - Custom CSS class
- `style` - Inline styles
- `children` - Custom content inside gauge
- `deprecatedSize` - Custom size in px (deprecated)

### Default Colors

\`\`\`tsx
{
  0: 'red-800',    // Poor (0-32%)
  33: 'amber-700', // Okay (33-65%)
  66: 'green-700'  // Good (66-100%)
}
\`\`\`

## Usage

\`\`\`tsx
<Gauge value={75} size="medium" />

<Gauge value={45} size="large" showValue />

<Gauge
  value={80}
  size="medium"
  colors={{ primary: '#00ff00', secondary: '#cccccc' }}
/>

<Gauge
  value={60}
  size="small"
  colors={{
    0: 'red',
    50: 'yellow',
    80: 'green',
  }}
/>

<Gauge value={50} size="medium" arcPriority="equal" />

<Gauge indeterminate size="small" />

<Gauge value={90} size="large">
  <Text>90%</Text>
</Gauge>
\`\`\`

## Notes

- Uses SVG circle with stroke-dasharray for arc rendering
- Arc gap automatically adjusts based on size
- `arcPriority='equal'` makes both arcs same size at 50%
- `arcPriority='primary'` prioritizes primary arc alignment
- Indeterminate mode shows chart activity icon
- ARIA progressbar role for accessibility
- Gap closes at 0% and 100% for seamless circle
