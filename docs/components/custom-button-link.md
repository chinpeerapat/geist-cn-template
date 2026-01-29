# CustomButtonLink

Link styled as a button with custom color styling for normal, hover, and active states.

## Import

\`\`\`tsx
import { CustomButtonLink } from '@vercel/geistcn/components/custom-button-link';
\`\`\`

## Props

Extends all `ButtonLink` props plus:

- `normal` - Normal state styles: `{ foreground?, background?, border? }`
- `hover` - Hover state styles: `{ foreground?, background?, border? }`
- `active` - Active state styles: `{ foreground?, background?, border? }`

## Usage

\`\`\`tsx
<CustomButtonLink
  href="/dashboard"
  normal={{
    foreground: '#000',
    background: '#fff',
    border: '1px solid #ccc',
  }}
  hover={{
    foreground: '#fff',
    background: '#000',
  }}
  active={{
    foreground: '#fff',
    background: '#333',
  }}
>
  Custom Link Button
</CustomButtonLink>

<CustomButtonLink
  href="/signup"
  type="primary"
  normal={{ background: 'linear-gradient(to right, #ff0, #f0f)' }}
>
  Gradient Link
</CustomButtonLink>
\`\`\`

## Notes

- Uses CSS custom properties to apply colors
- All style objects are optional
- Inherits all ButtonLink functionality and props (including Next.js Link props)
