# RelativeTimeCard

Context card showing relative time with timezone details on hover.

## Import

\`\`\`tsx
import { RelativeTimeCard } from '@vercel/geistcn/components/relative-time-card';
\`\`\`

## Props

- `date` - Timestamp in milliseconds (optional)
- `children` - Custom content (default: relative time text)
- Inherits `ContextCardTriggerProps` (placement, delay, etc.)

## Usage

\`\`\`tsx
<RelativeTimeCard date={Date.now() - 3600000} />

<RelativeTimeCard date={timestamp}>
  <Text>Custom time display</Text>
</RelativeTimeCard>

<RelativeTimeCard date={createdAt} placement="top" />
\`\`\`

## Notes

- Default children: gray label text showing "X days/hours/minutes ago"
- Context card shows:
  - Full relative time (e.g., "3 hours, 24 minutes, 15 seconds ago")
  - UTC date and time
  - Local timezone date and time
- Auto-updates every second for relative time
- Short time updates every minute
- Returns children without card if date is null/undefined
- Built on ContextCard.Trigger component
