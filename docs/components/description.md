# Description

Description list component with title, content, and optional tooltip.

## Import

\`\`\`tsx
import { Description } from '@vercel/geistcn/components/description';
\`\`\`

## Props

- `title` - Title/label (ReactNode)
- `content` - Content/value (ReactNode)
- `tooltip` - Optional tooltip text for info icon
- `tooltipProps` - Props to pass to Tooltip component
- `right` - Right-align content (default: `false`)
- `ellipsis` - Truncate content with ellipsis (default: `false`)
- `className` - Custom CSS class
- `data-testid` - Test ID for testing

## Usage

\`\`\`tsx
<Description title="Status" content="Active" />

<Description
  title="Email"
  content="user@example.com"
  tooltip="Primary email address"
/>

<Description title="Name" content="Very long name that truncates" ellipsis />

<Description
  title="Region"
  content="US East"
  right
  tooltipProps={{ position: 'top' }}
/>
\`\`\`

## Notes

- Renders as semantic `<dl>`, `<dt>`, `<dd>` elements
- Info icon (14px) appears next to title when tooltip is provided
- Memoized for performance
