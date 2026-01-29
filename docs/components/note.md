# Note

Callout component for displaying informational messages with icons and actions.

## Import

\`\`\`tsx
import { Note } from '@vercel/geistcn/components/note';
\`\`\`

## Props

- `type` - Visual style: `'default'` | `'success'` | `'warning'` | `'error'` (auto icon)
- `fill` - Fill variant styling
- `variant` - Additional variant styling
- `label` - Custom text label (shows before content)
- `icon` - Custom icon (overrides default type icon)
- `size` - Size: `'small'` | `'large'`
- `center` - Center align content
- `action` - Action element (e.g., button)
- `disabled` - Disabled state
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Note type="success">
  Operation completed successfully
</Note>

<Note type="warning" label="Warning">
  This action cannot be undone
</Note>

<Note
  type="error"
  action={<Button size="small">Retry</Button>}
>
  Failed to load data
</Note>

<Note icon={<CustomIcon />} label={false}>
  Custom note without default icon
</Note>
\`\`\`

## Notes

- Default icons: success (CheckCircle), error (Stop), warning (Warning), default (Information)
- Custom icon overrides type-based icon
- Label text is bold with colon separator
- Action rendered on the right side
