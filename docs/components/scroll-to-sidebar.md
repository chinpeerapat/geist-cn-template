# ScrollToSidebar

Sidebar with scroll-synced active states and smooth scroll navigation.

## Import

\`\`\`tsx
import { ScrollToSidebar } from '@vercel/geistcn/components/scroll-to-sidebar';
\`\`\`

## Props

- `top` - Top offset for sticky positioning (optional)
- `className` - Custom CSS class
- `children` - Sidebar content (typically SidebarLink components)

## Usage

\`\`\`tsx
<ScrollToSidebar top="64px">
  <SidebarLink href="#introduction" title="Introduction" />
  <SidebarLink href="#getting-started" title="Getting Started" />
  <SidebarLink href="#advanced" title="Advanced" />
</ScrollToSidebar>
\`\`\`

## Notes

- Uses IntersectionObserver to track visible sections
- Auto-highlights active section based on scroll position
- Provides smooth scroll on link click
- Context available via `ScrollToSidebarContext`
- SidebarLink components automatically sync with observer
- Handles manual scrolling vs programmatic scrolling differently
- Uses scrollend event for better manual scroll detection
- Wraps standard Sidebar component with scroll behavior
