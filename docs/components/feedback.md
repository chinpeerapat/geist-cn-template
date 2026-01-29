# Feedback

Feedback form component with emoji rating, text input, and submission.

## Import

\`\`\`tsx
import { Feedback, dispatchShowFeedbackEvent } from '@vercel/geistcn/components/feedback';
\`\`\`

## Props

- `type` - Display type: `'default'` (popover) | `'inline'`
- `siteType` - Site identifier: `'front'` | `'next-site'` | `'flags-sdk-site'`
- `showEmail` - Show email input field
- `email` - Pre-filled email value
- `showTopics` - Show topic selection dropdown
- `label` - Label for feedback submission
- `planName` - Plan name for metadata
- `copy` - Custom button text (default: "Was this helpful?")
- `buttonType` - Button type for default mode (default: `'secondary'`)
- `upwards` - Position inline form upwards
- `fullWidth` - Full width inline form
- `dryRun` - Skip API submission (testing mode)
- `metadata` - Additional metadata object to include in submission
- `onFeedbackSubmit` - Callback after successful submission
- `onFeedbackFormOpen` - Callback when form opens
- `onFeedbackFormClose` - Callback when form closes

## Usage

\`\`\`tsx
<Feedback siteType="front" />

<Feedback
  type="inline"
  showEmail
  showTopics
  copy="How was your experience?"
/>

<Feedback
  siteType="front"
  email="user@example.com"
  onFeedbackSubmit={() => console.log('Submitted')}
/>

<Feedback
  type="inline"
  upwards
  metadata={{ page: 'dashboard', feature: 'analytics' }}
/>

// Trigger inline feedback programmatically
<button onClick={dispatchShowFeedbackEvent}>Give Feedback</button>
\`\`\`

## Notes

- Four emoji ratings: 😭 (Hate it), 😕 (Not great), 🙂 (It's okay), 🤩 (Love it)
- Default mode: Popover with button trigger
- Inline mode: Expandable form with emoji triggers
- Supports keyboard shortcuts: Cmd+Enter to submit, Escape to close
- Auto-closes 4 seconds after successful submission
- Markdown supported in textarea
- Submits to configured API endpoint based on `siteType`
- Topics include: AI, Billing, CI/CD, Domains, Storage, etc.
