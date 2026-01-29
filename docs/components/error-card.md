# ErrorCard

Error card with icon, title, message, and optional retry button.

## Import

\`\`\`tsx
import { ErrorCard } from '@vercel/geistcn/components/error-card';
\`\`\`

## Props

- `title` - Error title (required)
- `message` - Error description
- `error` - Error object (logs digest/message in dev)
- `reset` - Retry function (shows Retry button if provided)
- `className` - Custom CSS class
- `children` - Additional content below message

## Usage

\`\`\`tsx
<ErrorCard title="Something went wrong" reset={() => window.location.reload()} />

<ErrorCard
  title="Failed to load data"
  message="Please try again later"
  error={new Error('Network error')}
  reset={handleRetry}
/>

<ErrorCard title="Error occurred">
  <Button onClick={handleAction}>Custom Action</Button>
</ErrorCard>
\`\`\`

## Notes

- Rendered as Card with centered content
- Stop icon displayed above title
- Error message visible only in development mode
- Retry button styled with unstyled variant and red text
- Logs error digest (Next.js) and message to console if provided
