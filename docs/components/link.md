# Link

Link component with Next.js integration and external link support.

## Import

\`\`\`tsx
import { Link } from '@vercel/geistcn/components/link';
\`\`\`

## Props

- `href` - Link destination
- `type` / `variant` - Style variant: `'primary'` | `'highlight'` | `'secondary'` | `'underline'` | `'blend'` | `'unset'`
- `external` - External link (opens in new tab with icon)
- `icon` - Show external icon (default: `true` for external links)
- `tab` - Force opening in new tab
- `underline` - Always show underline
- `prefetchStrategy` - Prefetch strategy: `'visible'` | `'hover'` (default: `'visible'`)
- `canPrefetch` - Function to determine if URL should prefetch
- `isDifferentZone` - Link to different zone (prevents prefetch)
- `onClick` - Click handler
- `className` - Custom CSS class

Extends Next.js Link props: `prefetch`, `scroll`, `shallow`, `replace`, etc.

## Usage

\`\`\`tsx
<Link href="/dashboard">Dashboard</Link>

<Link href="https://vercel.com" external>
  Vercel
</Link>

<Link href="/docs" variant="highlight" underline>
  Documentation
</Link>

<Link href="/api" external icon={false}>
  API (no icon)
</Link>

<Link onClick={() => console.log('Clicked')} variant="primary">
  Clickable span (no href)
</Link>

<Link href="#section" variant="unset">
  No styling
</Link>
\`\`\`

## Notes

- External links automatically open in new tab with `rel="noopener"`
- External links show small external icon by default
- Links without `href` or `onClick` render as disabled span
- Links with only `onClick` render as accessible span with `role="link"`
- Supports Next.js prefetch strategies
- `variant="unset"` removes default styling
- Fragment links (starting with #) don't open in new tab
- Auto-detects external URLs using `canPrefetch` function
