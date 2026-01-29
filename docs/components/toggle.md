# Toggle

Checkbox toggle switch component.

## Import

\`\`\`tsx
import { Toggle } from '@vercel/geistcn/components/toggle';
\`\`\`

## Props

- `checked` - Checked state (required)
- `onChange` - Change handler: `(checked: boolean) => void`
- `children` - Label text
- `size` - Size: `'large'` | `'medium'`
- `direction` - Layout: `'label-first'` | `'switch-first'` (default: `'label-first'`)
- `labelCasing` - Label style: `'title'` | `'normal'` (default: `'title'`)
- `disabled` - Disable toggle
- `name` - Form input name
- `icon` - Icon objects for checked/unchecked states: `{ checked: ReactNode, unchecked: ReactNode }`
- `color` - Color variant: `'amber'` | `'red'` | `'amber-inverted'` | `'amber-track-only'`
- `noMargin` - Remove default margin
- `stopPropagation` - Stop event propagation on change
- `className` - Custom CSS class
- Standard label HTML attributes

## Usage

\`\`\`tsx
const [enabled, setEnabled] = useState(false);

<Toggle checked={enabled} onChange={setEnabled}>
  Enable feature
</Toggle>

// Large size
<Toggle checked={enabled} onChange={setEnabled} size="large">
  Large toggle
</Toggle>

// With icons
<Toggle
  checked={enabled}
  onChange={setEnabled}
  icon={{
    checked: <CheckIcon />,
    unchecked: <XIcon />,
  }}
>
  Feature enabled
</Toggle>

// Custom color
<Toggle checked={enabled} onChange={setEnabled} color="amber">
  Amber toggle
</Toggle>

// Switch first
<Toggle checked={enabled} onChange={setEnabled} direction="switch-first">
  Switch before label
</Toggle>
\`\`\`

## Notes

- Renders as `<label>` containing checkbox input
- Enter key triggers toggle
- Color variants customize track and thumb colors
- Uses CSS variables for color overrides
- Disabled state inherits from `useDisabled()` context
