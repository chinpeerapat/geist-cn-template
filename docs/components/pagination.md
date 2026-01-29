# Pagination

Navigation component for previous/next page links.

## Import

\`\`\`tsx
import { Pagination } from '@vercel/geistcn/components/pagination';
\`\`\`

## Props

- `previous` - Previous page config: `{ title: string; href: string }` (optional)
- `next` - Next page config: `{ title: string; href: string }` (optional)
- `className` - Custom CSS class
- `children` - Optional center content

## Usage

\`\`\`tsx
<Pagination
  previous={{ title: 'Getting Started', href: '/docs/getting-started' }}
  next={{ title: 'Configuration', href: '/docs/configuration' }}
/>

<Pagination
  next={{ title: 'Next Page', href: '/page-2' }}
/>

<Pagination
  previous={{ title: 'Prev', href: '/page-1' }}
  next={{ title: 'Next', href: '/page-3' }}
>
  <span>Page 2 of 10</span>
</Pagination>
\`\`\`

## Notes

- Uses Next.js Link component for navigation
- Shows chevron icons (left for previous, right for next)
- Includes proper ARIA labels for accessibility
- Optional children rendered in center between prev/next
