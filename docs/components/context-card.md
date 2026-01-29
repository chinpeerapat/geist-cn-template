# ContextCard

Hover-triggered popover card with smart positioning and smooth transitions.

## Import

\`\`\`tsx
import { ContextCard } from '@vercel/geistcn/components/context-card';
\`\`\`

## Props

**ContextCard.Provider Props:**
- `children` - App content with ContextCard.Trigger components (required)

**ContextCard.Trigger Props:**
- `content` - Card content to display (required)
- `children` - Trigger element (required)
- `side` - Placement side: `'top'` | `'bottom'` | `'left'` | `'right'` (default: `'right'`)
- `align` - Alignment: `'start'` | `'center'` | `'end'` (default: `'center'`)
- `sideOffset` - Distance from trigger in pixels (default: `16`)
- `alignOffset` - Alignment offset in pixels (default: `0`)
- `ignoreCardPointerEvents` - Disable card interaction (default: `false`)
- `noPadding` - Remove card padding (default: `false`)
- `asChild` - Merge props into child element (default: `false`)
- `hide` - Force hide card
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<ContextCard.Provider>
  <ContextCard.Trigger
    content={
      <div>
        <h3>Details</h3>
        <p>More information here</p>
      </div>
    }
  >
    <button>Hover me</button>
  </ContextCard.Trigger>
  
  <ContextCard.Trigger
    content={<UserProfile user={user} />}
    side="bottom"
    align="start"
  >
    <Avatar src={user.avatar} />
  </ContextCard.Trigger>
</ContextCard.Provider>
\`\`\`

## Notes

- Portal-based rendering to document.body
- Smart collision detection: auto-flips to prevent overflow
- Smooth transitions between adjacent cards when moving mouse
- 150ms delay on first open, instant thereafter
- 250ms delay before deactivating
- 1000ms persistence after mouse leave
- Skips transitions when: distance > 150px, overlap > 100%, scrolling, or no previous card
- Respects prefers-reduced-motion
- Auto-closes on link clicks inside card
- Updates position on scroll/resize
- Arrow tip rotates based on side
- Uses react-use-measure for content dimensions
