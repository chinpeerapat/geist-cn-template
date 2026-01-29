# ContextMenu

Right-click context menu built on Radix UI primitives.

## Import

\`\`\`tsx
import { ContextMenu } from '@vercel/geistcn/components/context-menu';
\`\`\`

## Props

**ContextMenu Props:**
- `children` - ContextMenu components (required)
- `onOpenChange` - Callback when menu opens/closes: `(open: boolean) => void`

**ContextMenu.Item Props:**
- `children` - Item content (required)
- `onClick` - Click handler: `(value?: string) => void`
- `href` - Link destination (renders as Next.js Link)
- `value` - Value passed to onClick
- `prefix` - Content before label
- `suffix` - Content after label
- `disabled` - Disable item

**ContextMenu.Content Props:**
- `width` - Menu width in pixels (default: `160`)
- Standard Radix ContextMenu.Content props

## Usage

\`\`\`tsx
<ContextMenu>
  <ContextMenu.Trigger>
    <div>Right-click me</div>
  </ContextMenu.Trigger>
  
  <ContextMenu.Content>
    <ContextMenu.Item onClick={() => console.log('Copy')}>
      Copy
    </ContextMenu.Item>
    <ContextMenu.Item href="/settings" prefix={<Icon />}>
      Settings
    </ContextMenu.Item>
    <ContextMenu.Item
      onClick={handleDelete}
      suffix={<Kbd>⌘⌫</Kbd>}
      disabled={!canDelete}
    >
      Delete
    </ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu>

<ContextMenu onOpenChange={(open) => setMenuOpen(open)}>
  <ContextMenu.Trigger>
    <Card>Context menu enabled</Card>
  </ContextMenu.Trigger>
  <ContextMenu.Content width={200}>
    {menuItems.map(item => (
      <ContextMenu.Item
        key={item.id}
        onClick={() => handleAction(item.value)}
        value={item.value}
      >
        {item.label}
      </ContextMenu.Item>
    ))}
  </ContextMenu.Content>
</ContextMenu>
\`\`\`

## Notes

- Built on @radix-ui/react-context-menu
- Uses shared menu styles with Menu component
- Items can be links (href) or buttons (onClick)
- Portal rendering for proper z-index stacking
- Fade-out animation on close
- Automatically closes on selection
- Supports keyboard navigation via Radix
- Disabled items are not interactive
