# SidebarLink

Navigation link component for use within Sidebar.

## Import

\`\`\`tsx
import { SidebarLink } from '@vercel/geistcn/components/sidebar-link';
\`\`\`

## Props

- `href` - Link destination
- `title` - Link text (required for accessibility)
- `children` - Custom content (overrides title display)
- `isActive` - Manually set active state
- `isDisabled` - Disable link
- `badgeCount` - Show badge with count

## Usage

\`\`\`tsx
<SidebarLink href="#introduction" title="Introduction" />

<SidebarLink
  href="#getting-started"
  title="Getting Started"
  isActive={true}
/>

<SidebarLink
  href="#api"
  title="API Reference"
  badgeCount={3}
/>

<SidebarLink href="#custom" title="Custom">
  <Icon />
  <Text>Custom Content</Text>
</SidebarLink>
\`\`\`

## Notes

- Automatically syncs with ScrollToSidebar when used within that context
- Active state determined by ScrollToSidebar context or `isActive` prop
- Title used for screen readers when custom children provided
- Badge shown for counts > 0
- Uses Stack component for layout (row direction, gap 2)
- Disabled links don't render href or onClick
- Auto-subscribes to IntersectionObserver when in ScrollToSidebar
