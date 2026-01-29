# Sidebar

Simple sticky sidebar container for navigation.

## Import

\`\`\`tsx
import { Sidebar } from '@vercel/geistcn/components/sidebar';
\`\`\`

## Props

- `top` - Top offset for sticky positioning (default: `'50px'`)
- `className` - Custom CSS class
- `children` - Sidebar content

## Usage

\`\`\`tsx
<Sidebar top="64px">
  <nav>
    <a href="#section-1">Section 1</a>
    <a href="#section-2">Section 2</a>
  </nav>
</Sidebar>

<Sidebar>
  <SidebarSection title="Getting Started">
    <SidebarLink href="#intro" title="Introduction" />
    <SidebarLink href="#setup" title="Setup" />
  </SidebarSection>
</Sidebar>
\`\`\`

## Notes

- Renders as `<aside>` with `<nav>` wrapper
- Sticky positioned at specified top offset
- Typically used with SidebarSection and SidebarLink components
- Can also be wrapped by ScrollToSidebar for scroll-sync behavior
