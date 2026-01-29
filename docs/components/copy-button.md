# CopyButton

Button that copies text to clipboard with visual feedback and toast notifications.

## Import

\`\`\`tsx
import { CopyButton } from '@vercel/geistcn/components/copy-button';
\`\`\`

## Props

- `textToCopy` - Text to copy to clipboard (required)
- `label` - Accessibility label (required)
- `title` - Button title attribute
- `type` - Button type: `'primary'` | `'secondary'` | `'tertiary'` | `'error'` | `'warning'` | `'abort'` (default: `'secondary'`)
- `variant` - Button variant: `'shadow'` | `'invert'` | `'unstyled'`
- `shape` - Button shape: `'square'` | `'circle'` | `'rounded'` (default: `'square'`)
- `size` - Button size: `'tiny'` | `'small'` | `'medium'` | `'large'`
- `icon` - Custom copy icon (default: Copy icon)
- `iconSize` - Icon size in pixels
- `disabled` - Disable button
- `onClick` - Additional click handler
- `className` - Custom CSS class
- `style` - Custom inline styles

CustomButton-specific props (creates CustomButton instead of Button):
- `normal` - Normal state colors
- `hover` - Hover state colors
- `active` - Active state colors

## Usage

\`\`\`tsx
<CopyButton
  textToCopy="npm install @vercel/geistcn"
  label="Copy install command"
/>

<CopyButton
  textToCopy={code}
  label="Copy code"
  type="primary"
  size="small"
  title="Copy to clipboard"
/>

<CopyButton
  textToCopy={apiKey}
  label="Copy API key"
  icon={<KeyIcon />}
  onClick={(e) => analytics.track('key_copied')}
/>

<CopyButton
  textToCopy={text}
  label="Copy"
  normal={{ background: 'blue', color: 'white' }}
  hover={{ background: 'darkblue' }}
/>
\`\`\`

## Notes

- Shows check icon for 1 second after successful copy
- Animated icon transition (fade in/out)
- Toast error notification on copy failure
- Uses Clipboard API (navigator.clipboard)
- Screen reader announcement: "Copied!" when successful
- Icon-only button (uses `svgOnly` prop)
- Initial state shows no transition, subsequent copies animate
- CustomButton variant when normal/hover/active props provided
- Automatically clears timeout on unmount
