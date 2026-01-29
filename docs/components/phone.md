# Phone

iPhone mockup component with physical buttons and browser controls.

## Import

\`\`\`tsx
import { Phone } from '@vercel/geistcn/components/phone';
\`\`\`

## Props

- `address` - Browser address bar URL (shows Safari controls when provided)
- `notch` - Show notch (default: `true`)
- `variant` - Color scheme: `'dark'` | `'light'` (default: `'dark'`)
- Standard div props (className, style, etc.)

## Usage

\`\`\`tsx
<Phone variant="dark">
  <img src="/screenshot.png" alt="App screenshot" />
</Phone>

<Phone address="vercel.com" notch={true} variant="light">
  <iframe src="https://vercel.com" />
</Phone>

<Phone address="example.com">
  <div style={{ width: '100%', height: '100%' }}>
    Content
  </div>
</Phone>
\`\`\`

## Notes

- Container uses inline-size container queries for responsive sizing
- Physical buttons (volume, power) rendered on left and right sides
- Home indicator at bottom
- Address controls show back button, URL, and menu when `address` prop provided
- Gradient overlay at bottom when address is set
- Aspect ratio: 9:19.5 (iPhone proportions)
