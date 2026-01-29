# Select

Styled select dropdown with label, validation, and icon support.

## Import

\`\`\`tsx
import { Select } from '@vercel/geistcn/components/select';
\`\`\`

## Props

- `label` - Label text or React node
- `withLabel` - Show label wrapper (default: `true`)
- `type` - Visual style: `'default'` | `'secondary'` (also supports error state)
- `size` - Size: `'xsmall'` | `'small'` | `'large'`
- `width` - Custom width
- `disabled` - Disable select
- `error` - Error object, string, or JSX (shows error styling + message)
- `placeholder` - Placeholder option (disabled by default)
- `prefix` - Icon or content before select
- `suffix` - Icon or content after select (default: ChevronDown)
- `prefixContainerClassName` - Prefix wrapper class
- `selectClassName` - Select element class
- `bypassCasing` - Bypass label casing transformation
- Standard select props (value, onChange, children, etc.)

## Usage

\`\`\`tsx
<Select label="Country" placeholder="Select...">
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
  <option value="ca">Canada</option>
</Select>

<Select
  label="Size"
  value={size}
  onChange={(e) => setSize(e.target.value)}
  size="large"
>
  <option value="s">Small</option>
  <option value="m">Medium</option>
  <option value="l">Large</option>
</Select>

<Select
  label="Status"
  error="Please select a status"
  type="error"
>
  <option value="">Select status</option>
  <option value="active">Active</option>
  <option value="inactive">Inactive</option>
</Select>
\`\`\`

## Notes

- Auto-generates unique ID if not provided
- Placeholder option is disabled and selected by default
- Error prop shows both error styling and message
- Suffix defaults to ChevronDown icon (can be overridden or set to `null`)
- Uses Label component when label provided
- Respects DisabledContext from parent
