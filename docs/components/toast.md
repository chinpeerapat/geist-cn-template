# Toast

Notification toast with actions and auto-dismiss.

## Import

\`\`\`tsx
import { useToasts } from '@vercel/geistcn/components/toast';
\`\`\`

## Usage

\`\`\`tsx
function MyComponent() {
  const toasts = useToasts();

  return (
    <button onClick={() => toasts.message('Task completed')}>
      Show Toast
    </button>
  );
}

// Toast types
toasts.message('Info message');
toasts.error('Something went wrong');
toasts.success('Success!');
toasts.warning('Warning message');

// With action
toasts.message('File deleted', {
  action: 'Undo',
  onAction: () => console.log('Undo clicked'),
});

// With custom timeout
toasts.message('Quick message', { timeout: 1000 });

// Preserved (no auto-dismiss)
toasts.message('Important', { preserve: true });
\`\`\`

## Toast Options

- `action` - Action button text
- `actionHref` - Action button link
- `onAction` - Action button handler
- `cancelAction` - Cancel button text (default: `'Dismiss'`)
- `onCancelAction` - Cancel button handler
- `onUndoAction` - Undo button handler (shows undo icon)
- `timeout` - Auto-dismiss duration in ms (default: `3500`)
- `preserve` - Prevent auto-dismiss (default: `false`)
- `autoFocus` - Focus action button on mount
- `hideX` - Hide dismiss button
- `fullWidth` - Force text to full width
- `visual` - Visual element at top (can include height)
- `fullBleed` - Remove padding
- `overflowHidden` - Hide overflow
- `containerClassName` - Container class

## Notes

- Auto-dismisses after 3.5s (unless `preserve` or `action` set)
- Pauses auto-dismiss on hover
- Toasts stack vertically with scaling effect
- Uses `role="status"` or `role="alertdialog"` for accessibility
- Animation durations: 10ms in, 160ms out
- Class-based component for toast lifecycle management
