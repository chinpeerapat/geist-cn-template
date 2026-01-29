# ButtonLink

Button component that functions as a Next.js Link with smart prefetching.

## Import

\`\`\`tsx
import { ButtonLink } from '@vercel/geistcn/components/button-link';
\`\`\`

## Props

Extends all Button props plus:

- `href` - Link destination (string or Next.js UrlObject) (required)
- `as` - Next.js Link `as` prop for dynamic routes
- `tab` - Open in new tab (default: `false`)
- `icon` - Show external link icon (default: `false`)
- `download` - Enable download attribute
- `prefetch` - Next.js prefetch behavior
- `prefetchStrategy` - When to prefetch: `'visible'` | `'hover'` (default: `'visible'`)
- `scroll` - Next.js scroll behavior
- `shallow` - Next.js shallow routing
- `isDifferentZone` - Mark as different Next.js zone
- `onNavigate` - Callback on navigation

All Button props: `type`, `variant`, `size`, `shape`, `width`, `disabled`, `loading`, `prefix`, `suffix`, `svgOnly`, etc.

## Usage

\`\`\`tsx
<ButtonLink href="/docs" type="primary">
  Documentation
</ButtonLink>

<ButtonLink href="https://github.com" tab icon type="secondary">
  GitHub
</ButtonLink>

<ButtonLink
  href="/api/download"
  download="file.pdf"
  type="primary"
>
  Download PDF
</ButtonLink>

<ButtonLink
  href="/dashboard"
  prefetchStrategy="hover"
  type="tertiary"
  prefix={<Icon />}
>
  Dashboard
</ButtonLink>
\`\`\`

## Notes

- Automatically detects external links and renders as `<a>` tag
- Internal links use Next.js Link component for client-side navigation
- Disabled/loading state renders regular Button without href
- External links automatically get `rel="noopener"` when `tab={true}`
- Smart prefetching: visible strategy prefetches when in viewport, hover on mouse enter
- Download attribute forces regular `<a>` tag instead of Next.js Link
