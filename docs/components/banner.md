# Banner

Promotional banner with text and call-to-action button, responsive for mobile/desktop.

## Import

\`\`\`tsx
import { Banner } from '@vercel/geistcn/components/banner';
\`\`\`

## Props

- `children` - Banner content text
- `button` - Button config object: `{ href: string, content: string }`
- `prefix` - Optional icon or content before text
- `mobileCopy` - Alternative text for mobile view (defaults to children)
- `className` - Custom CSS class for desktop banner
- `mobileClassName` - Custom CSS class for mobile banner

## Usage

\`\`\`tsx
<Banner
  button={{ href: '/launch', content: 'Learn More' }}
>
  New feature available now
</Banner>

<Banner
  prefix={<Icon />}
  button={{ href: '/docs', content: 'Get Started' }}
  mobileCopy="New!"
>
  Introducing our latest product update
</Banner>

<Banner
  button={{ href: 'https://example.com', content: 'Visit' }}
>
  External link opens in new tab
</Banner>
\`\`\`

## Notes

- Automatically opens external links (starting with `http`) in new tab
- Mobile view shows as button-like component with chevron
- Desktop view shows as horizontal banner with text and button
- ButtonLink component used for both mobile and desktop rendering
