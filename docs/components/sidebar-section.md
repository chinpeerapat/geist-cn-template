# SidebarSection

Grouped section of sidebar links with a title.

## Import

\`\`\`tsx
import { SidebarSection } from '@vercel/geistcn/components/sidebar-section';
\`\`\`

## Props

- `title` - Section heading text (required)
- `children` - Section content (typically SidebarLink components)

## Usage

\`\`\`tsx
<SidebarSection title="Getting Started">
  <SidebarLink href="#intro" title="Introduction" />
  <SidebarLink href="#setup" title="Setup" />
  <SidebarLink href="#config" title="Configuration" />
</SidebarSection>

<SidebarSection title="API">
  <SidebarLink href="#methods" title="Methods" />
  <SidebarLink href="#props" title="Props" />
</SidebarSection>
\`\`\`

## Notes

- Title renders as h2 with gray-900 color
- Auto-generates unique ID for title
- Children wrapped in Stack as ul (list) element
- Proper ARIA labeling with aria-labelledby linking to title
- Title has font-weight 600
