# Drawer

Drawer component (wrapper around Dialog with drawer styling).

## Import

\`\`\`tsx
import { Drawer } from '@vercel/geistcn/components/drawer';
\`\`\`

## Props

- `show` - Controls drawer visibility (default: `false`)
- `onDismiss` - Called when drawer is dismissed
- `children` - Drawer content
- `height` - Drawer height (string or number)
- `onAnimationDone` - Called after close animation completes
- `verticalScroll` - Enable vertical scrolling
- `onScroll` - Scroll event handler
- `fixed` - Use fixed positioning
- `resetScroll` - Reset scroll position on change
- `nested` - Enable nested drawer mode
- `container` - Portal container element
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Drawer show={isOpen} onDismiss={() => setIsOpen(false)}>
  <div>Drawer content</div>
</Drawer>

<Drawer show={isOpen} onDismiss={handleClose} height="80vh">
  <h2>Drawer Title</h2>
  <p>Drawer with custom height</p>
</Drawer>

<Drawer
  show={isOpen}
  onDismiss={handleClose}
  onAnimationDone={() => console.log('Closed')}
>
  <div>Content</div>
</Drawer>
\`\`\`

## Notes

- Simplified wrapper around Dialog component
- Always uses drawer styling (`drawer={true}`)
- Inherits Dialog's animation and theme-color management
