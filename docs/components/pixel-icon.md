# PixelIcon

Animated pixelated icon component with canvas rendering and theme support.

## Import

\`\`\`tsx
import { PixelIcon } from '@vercel/geistcn/components/pixel-icon';
\`\`\`

## Props

- `pixelMatrix` - 2D array defining pixel pattern: `number[][]` (1=solid, 2=half-opacity, 3=fill, 0=empty)
- `color` - Primary color (hex or CSS color)
- `colorSecondary` - Secondary color for type 2 pixels
- `active` - Animation active state ref: `React.MutableRefObject<boolean>`
- `useCanvas` - Enable canvas animation (default: `false`)
- `renderScale` - Canvas render quality multiplier (default: `2`)
- `transitionSpeed` - Animation speed multiplier (default: `1`)
- `label` - Accessible label for screen readers
- `className` - Custom CSS class

## Usage

\`\`\`tsx
const matrix = [
  [0, 1, 1, 0],
  [1, 2, 2, 1],
  [1, 1, 1, 1],
  [0, 1, 1, 0]
];

<PixelIcon
  pixelMatrix={matrix}
  color="#0070f3"
  label="Logo"
/>

<PixelIcon
  pixelMatrix={matrix}
  useCanvas={true}
  active={activeRef}
  transitionSpeed={1.5}
/>
\`\`\`

## Notes

- Renders SVG by default, optionally uses canvas for animation
- Canvas mode supports hover/active state transitions
- Pixel types: 1 (solid), 2 (semi-transparent), 3 (white fill on active)
- Theme-aware coloring in canvas mode
- Performance optimized with stutter effect (updates every 100ms)
