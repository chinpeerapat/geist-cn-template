# ShowMore

Toggle button with animated line separators for expand/collapse actions.

## Import

\`\`\`tsx
import { ShowMore } from '@vercel/geistcn/components/show-more';
\`\`\`

## Props

- `expanded` - Whether content is expanded
- `onClick` - Click handler
- `loading` - Show loading spinner when expanded
- `noBorder` - Hide border lines
- `label` - Custom label (overrides default "Show More/Less")
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<ShowMore
  expanded={isExpanded}
  onClick={() => setExpanded(!isExpanded)}
/>

<ShowMore
  expanded={showAll}
  onClick={handleToggle}
  loading={isFetching}
  label="Load More Items"
/>

<ShowMore
  expanded={open}
  onClick={() => setOpen(!open)}
  noBorder
/>
\`\`\`

## Notes

- Default label: "Show More" when collapsed, "Show Less" when expanded
- Chevron icon rotates based on expanded state
- Loading spinner shown when expanded and loading
- Horizontal lines on left and right of button
- Lines animate on expand/collapse
- Button uses secondary type with small rounded shape
