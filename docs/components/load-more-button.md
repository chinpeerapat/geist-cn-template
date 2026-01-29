# LoadMoreButton

Full-width button for loading more content.

## Import

\`\`\`tsx
import { LoadMoreButton } from '@vercel/geistcn/components/load-more-button';
\`\`\`

## Props

- `loading` - Show loading state
- `placeholder` - Render as placeholder div instead of button
- `noGap` - Remove top margin (default: has 4x space)
- `noBorderRadius` - Remove border radius
- `disabled` - Disable button
- `onClick` - Click handler (receives `PressEvent`)
- `children` - Button text (default: "Load More")

## Usage

\`\`\`tsx
<LoadMoreButton onClick={loadMore} />
// Renders: "Load More" button

<LoadMoreButton loading onClick={loadMore}>
  Loading more...
</LoadMoreButton>

<LoadMoreButton onClick={loadMore} noGap noBorderRadius>
  Show More
</LoadMoreButton>

<LoadMoreButton placeholder />
// Renders spacer div for layout preservation
\`\`\`

## Notes

- Full width (`width="100%"`)
- Secondary button type
- Default top margin: `var(--geist-space-4x)` (remove with `noGap`)
- Placeholder mode: renders 32px tall spacer div
- Uses react-aria PressEvent for onClick
- Forwards ref to button element
