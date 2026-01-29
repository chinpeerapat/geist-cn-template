# Label

Form label component with optional capitalization.

## Import

\`\`\`tsx
import { Label } from '@vercel/geistcn/components/label';
\`\`\`

## Props

- `value` - Label text or content (required)
- `id` - Input ID (required if `withInput={true}`)
- `withInput` - Label is separate from input (requires `id`)
- `bypassCasing` - Disable auto-capitalization (default: `false`)
- `children` - Child input/content
- `className` - Label text class
- `wrapperClassName` - Wrapper label element class
- `style` - Inline styles

## Usage

\`\`\`tsx
<Label id="username" value="Username" withInput />
<input id="username" type="text" />

<Label value="Email">
  <input type="email" />
</Label>

<Label value="name" bypassCasing>
  <input type="text" />
</Label>

<Label value={<span>Custom <b>Label</b></span>}>
  <input type="text" />
</Label>
\`\`\`

## Notes

- When `withInput={true}`, label is separate and requires `id` prop
- When input is child, `id` is optional
- Auto-capitalizes label by default (override with `bypassCasing`)
- `className` applies to label text div, `wrapperClassName` to `<label>` element
- Supports ReactNode as value for custom formatting
