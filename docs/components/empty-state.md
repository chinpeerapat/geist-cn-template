# EmptyState

Empty state component with icon, title, description, and optional actions.

## Import

\`\`\`tsx
import { EmptyState } from '@vercel/geistcn/components/empty-state';
\`\`\`

## Props

### EmptyState.Root

- `title` - Title text or element
- `description` - Description text or element
- `icon` - Icon element (use `EmptyState.Icon` or custom)
- `children` - Action buttons or additional content
- `paddingX` - Horizontal padding in px (default: `70`)
- `paddingY` - Vertical padding in px (default: `48`)
- `gap` - Gap between elements (default: `6`)
- `border` - Show border (default: `true`)
- `secondary` - Use smaller text sizes
- `className` - Custom CSS class
- `titleClassName` - Title class
- `descriptionClassName` - Description class
- `style` - Inline styles

### EmptyState.Icon

Icon wrapper component for consistent styling.

## Usage

\`\`\`tsx
<EmptyState.Root
  icon={<EmptyState.Icon />}
  title="No projects found"
  description="Create your first project to get started"
>
  <Button type="primary">Create Project</Button>
</EmptyState.Root>

<EmptyState.Root
  icon={<CustomIcon />}
  title="Empty"
  description="Nothing to see here"
  secondary
  paddingY={32}
/>

<EmptyState.Root
  title="No results"
  description="Try adjusting your filters"
  border={false}
/>
\`\`\`

## Notes

- Centered layout with vertical stack
- Uses Stack component for layout
- Default padding creates spacious appearance
- Secondary mode uses smaller text (14px title vs 16px)
- Icon, title, and description are all optional
