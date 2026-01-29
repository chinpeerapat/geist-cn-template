# ProjectBannerLink

Styled link/button component for use within ProjectBanner.

## Import

\`\`\`tsx
import { ProjectBannerLink } from '@vercel/geistcn/components/project-banner-link';
\`\`\`

## Props

- `variant` - Color scheme: `'gray'` | `'warning'` | `'error'` | `'success'` (required)
- `children` - Link text
- Either:
  - `href` - URL for link
  - `onClick` - Click handler for button

## Usage

\`\`\`tsx
<ProjectBannerLink variant="warning" href="/upgrade">
  Upgrade Now
</ProjectBannerLink>

<ProjectBannerLink variant="error" onClick={() => retry()}>
  Retry
</ProjectBannerLink>
\`\`\`

## Notes

- Renders as `<a>` when `href` provided, `<button>` when `onClick` provided
- Underlined text with offset for better readability
- Custom focus ring color based on variant
- Hover state changes text and underline decoration colors
- Minimal height: 24px with -1px vertical margin
