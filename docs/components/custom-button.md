# CustomButton

Button with custom color styling for normal, hover, and active states.

## Import

\`\`\`tsx
import { CustomButton } from '@vercel/geistcn/components/custom-button';
\`\`\`

## Props

Extends all `Button` props plus:

- `normal` - Normal state styles: `{ foreground?, background?, border? }`
- `hover` - Hover state styles: `{ foreground?, background?, border? }`
- `active` - Active state styles: `{ foreground?, background?, border? }`

## Usage

\`\`\`tsx
<CustomButton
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
  Custom Styled Button
</CustomButton>

<CustomButton
  type="primary"
  normal={{ background: 'linear-gradient(to right, #ff0, #f0f)' }}
>
  Gradient Button
</CustomButton>
\`\`\`

## Notes

- Uses CSS custom properties to apply colors
- All style objects are optional
- Inherits all Button functionality and props
