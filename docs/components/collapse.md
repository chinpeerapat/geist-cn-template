# Collapse

Accessible accordion component with animated expand/collapse.

## Import

\`\`\`tsx
import Collapse from '@vercel/geistcn/components/collapse';
\`\`\`

## Props

- `title` - Collapse title (required)
- `children` - Collapsible content (required)
- `defaultExpanded` - Initially expanded (default: `false`)
- `subtitle` - Optional subtitle text
- `id` - Custom element ID
- `size` - Title size: `'xs'` | `'small'` | `'medium'` (default: `'medium'`)
- `onToggle` - Callback when toggled: `(isOpen: boolean) => void`
- `onExpand` - Callback when expanded
- `card` - Apply card styling (default: `false`)
- `titleSuffix` - Content after title
- `alignChevronLeft` - Align chevron to left (default: `false`)
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Collapse title="Getting Started">
  <p>Collapse content here</p>
</Collapse>

<Collapse
  title="Advanced Options"
  subtitle="Optional configuration"
  defaultExpanded
  size="small"
>
  <div>Advanced settings</div>
</Collapse>

<Collapse
  title="API Reference"
  onToggle={(open) => console.log('Open:', open)}
  onExpand={() => console.log('Expanded!')}
  card
>
  <p>API documentation</p>
</Collapse>

<Collapse
  title="Settings"
  titleSuffix={<Badge>New</Badge>}
  alignChevronLeft
>
  <p>Configuration options</p>
</Collapse>
\`\`\`

## Notes

- Implements WAI-ARIA accordion pattern
- Uses react-use-measure for smooth height animations
- ChevronRight icon rotates 90° when expanded
- Supports CollapseGroup context for accordion behavior
- Content marked `inert` when closed for accessibility
- Size determines title text size and weight (xs: 14/500, small: 16/500, medium: 24/600)
- Button disabled when already expanded if defaultExpanded is true
- Uses awaitPaint for smooth animations before state changes
