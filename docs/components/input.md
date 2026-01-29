# Input

Text input field with label, validation, and icon support.

## Import

\`\`\`tsx
import { Input } from '@vercel/geistcn/components/input';
\`\`\`

## Props

- `label` - Label for input (if string, must provide `id`)
- `id` - Input ID (required if label is string)
- `explicitId` - Override generated ID
- `type` - Visual style: `'default'` | `'secondary'` | `'success'` | `'warning'` | `'error'`
- `typeName` - HTML input type (default: `'text'`)
- `size` - Size: `'xSmall'` | `'small'` | `'mediumSmall'` | `'large'`
- `width` - Custom width
- `rounded` - Rounded corners
- `disabled` - Disable input
- `error` - Error object, string, or JSX (shows error styling + message)
- `showErrorMessage` - Show error message (default: `true`)
- `prefix` - Content before input (e.g., icon)
- `suffix` - Content after input
- `prefixStyling` - Apply prefix styling (default: `true`)
- `suffixStyling` - Apply suffix styling (default: `true`)
- `prefixContainer` - Wrap prefix in label (default: `true`)
- `suffixContainer` - Wrap suffix in label (default: `true`)
- `wrapperClassName` - Class for outer wrapper
- `innerWrapperClassName` - Class for input container

Must include one of: `aria-label` | `aria-labelledby` | `title` | `id` (unless label is provided)

## Usage

\`\`\`tsx
<Input id="email" label="Email" placeholder="you@example.com" />

<Input
  id="search"
  label="Search"
  prefix={<Icon />}
  suffix={<Icon />}
/>

<Input
  id="username"
  label="Username"
  error="Username is required"
  type="error"
/>

<Input
  aria-label="Password"
  typeName="password"
  size="large"
  width="100%"
/>
\`\`\`

## Notes

- Autocomplete/autocorrect/spellcheck disabled by default
- Uses react-aria for focus management
- Error prop shows both error styling and message (unless `showErrorMessage={false}`)
- Prefix/suffix wrapped in label elements for click-to-focus
- Auto-generates unique IDs if not provided
