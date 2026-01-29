# Tooltip

Hover/focus tooltip with positioning and auto-alignment.

## Import

\`\`\`tsx
import { Tooltip } from '@vercel/geistcn/components/tooltip';
\`\`\`

## Props

- `text` - Tooltip content (required)
- `children` - Trigger element
- `position` - Position: `'top'` | `'bottom'` | `'left'` | `'right'` (default: `'top'`)
- `boxAlign` - Caret alignment: `'auto'` | `'center'` | `'left'` | `'right'` (default: `'auto'`)
- `as` - Element type: `'span'` | `'div'` (default: `'span'`)
- `delay` - Delay on show (default: `true`)
- `delayTime` - Delay duration in ms (default: `0`)
- `tip` - Show arrow/caret (default: `true`)
- `maxWidth` - Max width (default: `'250px'`)
- `padding` - Custom padding
- `desktopOnly` - Only show on desktop (hide on touch)
- `disableTriggers` - Disable tooltip triggers
- `hideOnClick` - Hide on click
- `sticky` - Keep tooltip visible on focus
- `wrap` - Allow text wrapping (default: `true`)
- `center` - Center text (default: `true`)
- `invertTheme` - Invert theme for tooltip (default: `true`)
- `className` - Trigger element class
- `tooltipClassName` - Tooltip class
- `style` - Trigger element styles
- `tooltipStyle` - Tooltip styles

## Usage

\`\`\`tsx
<Tooltip text="This is a helpful tooltip">
  <button>Hover me</button>
</Tooltip>

// Bottom position
<Tooltip text="Details here" position="bottom">
  <span>Info</span>
</Tooltip>

// Desktop only
<Tooltip text="Hover for info" desktopOnly>
  <button>Desktop only</button>
</Tooltip>

// Custom styling
<Tooltip
  text="Custom tooltip"
  maxWidth="400px"
  boxAlign="left"
  delay={false}
>
  <span>Hover</span>
</Tooltip>
\`\`\`

## Notes

- Prevents text widows (single words on last line) for strings
- Closes on Escape key
- Touch devices require tap outside to dismiss
- Auto-alignment adjusts based on viewport edges (100px margin)
- Uses Portal for rendering
- Keyboard accessible (Enter/Space to show, Escape to hide)
- Development error if interactive elements inside (use `desktopOnly` or Popover)
- Uses `TooltipContext` for global force-show state
