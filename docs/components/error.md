# Error

Error message component with icon and optional link.

## Import

\`\`\`tsx
import { Error } from '@vercel/geistcn/components/error';
\`\`\`

## Props

- `error` - Error content: `ErrorObject` | `string` | `ReactElement`
- `children` - Alternative to `error` prop
- `label` - Label prefix (e.g., "Error")
- `size` - Size: `'small'` | `'large'`
- `id` - Element ID
- `className` - Custom CSS class
- `style` - Inline styles
- `data-testid` - Test ID

### ErrorObject

- `message` - Error message (string or ReactNode)
- `link` - Link URL
- `action` - Link text (default: "Learn More")
- `code` - Error code (for reference)

## Usage

\`\`\`tsx
<Error error="Something went wrong" />

<Error error="Username is required" label="Error" />

<Error
  error={{
    message: 'Invalid credentials',
    link: 'https://docs.example.com/auth',
    action: 'View Docs',
  }}
/>

<Error size="large">Custom error content</Error>

<Error
  error={{ message: 'Network error', code: 'ERR_NETWORK' }}
  size="small"
/>
\`\`\`

## Notes

- Uses `role="alert"` for accessibility
- Red stop icon (16px) displayed on left
- `aria-atomic="true"` ensures assistive technologies announce errors
- Dev warning if label doesn't include word "Error"
- Link styled with "Learn More" default text
- Icon has automatic vertical alignment based on size
