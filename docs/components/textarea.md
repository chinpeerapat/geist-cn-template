# Textarea

Multi-line text input with label and validation.

## Import

\`\`\`tsx
import { Textarea } from '@vercel/geistcn/components/textarea';
\`\`\`

## Props

- `label` - Label text
- `type` - Visual style: `'default'` | `'secondary'` | `'success'` | `'warning'` | `'error'`
- `size` - Size: `'xSmall'` | `'small'` | `'mediumSmall'` | `'large'`
- `error` - Error object, string, or JSX (shows error styling + message)
- `resize` - CSS resize behavior: `'none'` | `'both'` | `'horizontal'` | `'vertical'`
- `width` - Custom width
- `rounded` - Rounded corners
- `disabled` - Disable textarea
- `bypassLabelCasing` - Skip auto-casing on label
- `wrapperClassName` - Class for wrapper element
- `showOutline` - Show focus outline (default: `true`)
- `explicitId` - Override generated ID
- Standard textarea HTML attributes

## Usage

\`\`\`tsx
<Textarea label="Description" placeholder="Enter description..." />

<Textarea
  label="Bio"
  error="Bio is required"
  type="error"
  resize="vertical"
/>

<Textarea
  label="Comments"
  size="large"
  width="100%"
  rounded
/>

<Textarea
  label="Notes"
  resize="none"
  rows={5}
/>
\`\`\`

## Notes

- Autocomplete/autocorrect/spellcheck disabled by default (can override)
- Uses react-aria for focus ring management
- Error prop shows both error styling and message below
- Auto-generates unique IDs if not provided
- Label wraps textarea for click-to-focus
