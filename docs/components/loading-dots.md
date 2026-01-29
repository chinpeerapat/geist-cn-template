# LoadingDots

Animated loading indicator with three dots.

## Import

\`\`\`tsx
import { LoadingDots } from '@vercel/geistcn/components/loading-dots';
\`\`\`

## Props

- `size` - Dot size in px (default: `2`)
- `height` - Container height (number or string)
- `children` - Content to display before dots

## Usage

\`\`\`tsx
<LoadingDots />

<LoadingDots size={4} />

<LoadingDots height={24}>
  Loading
</LoadingDots>

<LoadingDots size={3} height="20px" />
\`\`\`

## Notes

- Renders three animated dots: `<span /><span /><span />`
- Children displayed in spacer before dots
- Uses CSS animations for dot animation
- Default dot size: 2px
- Height can be number (px) or string (e.g., "24px")
