# Checkbox

Accessible checkbox input with label, indeterminate state, and custom styling.

## Import

\`\`\`tsx
import { Checkbox, useCheckbox } from '@vercel/geistcn/components/checkbox';
\`\`\`

## Props

- `children` - Label text content
- `label` - Alternative label (wrapped in Label component)
- `checked` - Controlled checked state
- `indeterminate` - Show indeterminate state (dash icon)
- `disabled` - Disable checkbox
- `fullWidth` - Expand to full width
- `inverted` - Inverted color scheme
- `textOverflow` - Enable text overflow (default: `true`)
- `className` - Custom CSS class for wrapper
- `containerClassName` - Custom CSS class for container
- `labelClassName` - Custom CSS class for label text
- `iconClassName` - Custom CSS class for checkbox icon
- `style` - Custom inline styles
- Additional standard input props: `onChange`, `value`, `name`, etc.

## Usage

\`\`\`tsx
<Checkbox checked={true} onChange={handleChange}>
  Accept terms
</Checkbox>

<Checkbox indeterminate>
  Select all
</Checkbox>

<Checkbox label="Required Field" disabled>
  This option is disabled
</Checkbox>

<Checkbox fullWidth inverted checked={checked} onChange={setChecked}>
  Full width checkbox
</Checkbox>
\`\`\`

## Helper Hook

\`\`\`tsx
const [checked, toggle] = useCheckbox(false);

<Checkbox checked={checked} onChange={toggle}>
  Toggle me
</Checkbox>
\`\`\`

## Notes

- Automatically generates unique ID if not provided
- Uses visually hidden native input for accessibility
- Custom SVG icon for visual checkbox rendering
- Indeterminate state shows dash icon (when `checked` is undefined)
- Zero-width space character used for text alignment
- Respects disabled context from parent components
- useCheckbox hook provides convenient state management
