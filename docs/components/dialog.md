# Dialog

Modal dialog/drawer component with overlay and animations.

## Import

\`\`\`tsx
import { Dialog } from '@vercel/geistcn/components/dialog';
\`\`\`

## Props

- `active` - Controls dialog visibility
- `onClickOutside` - Called when clicking outside or dismissing
- `children` - Dialog content
- `drawer` - Use drawer style (default: `true`)
- `height` - Dialog height: string, number, or `'max'`
- `width` - Dialog width
- `allowOverflow` - Allow content to overflow
- `verticalScroll` - Enable vertical scrolling (default: `true`)
- `onAnimationDone` - Called after close animation completes
- `onEnterKeyPress` - Enter key handler
- `onScroll` - Scroll event handler
- `enableSkip` - Prevent dismissal on outside click
- `fixed` - Use fixed positioning
- `resetScroll` - Reset scroll position on change
- `nested` - Enable nested dialog mode
- `container` - Portal container element
- `className` - Dialog content class
- `overlayClassname` - Overlay class
- `drawerClassname` - Drawer class
- `style` - Inline styles
- `data-testid` - Test ID

## Usage

\`\`\`tsx
<Dialog active={isOpen} onClickOutside={() => setIsOpen(false)}>
  <div>Dialog content</div>
</Dialog>

<Dialog
  active={isOpen}
  onClickOutside={handleClose}
  height="max"
  enableSkip
>
  <h2>Modal Title</h2>
  <p>Content that cannot be dismissed by clicking outside</p>
</Dialog>

<Dialog active={isOpen} onClickOutside={handleClose} drawer={false}>
  <div>Custom modal without drawer styling</div>
</Dialog>
\`\`\`

## Notes

- Built on vaul drawer library
- Automatically manages theme-color meta tag on Safari
- Resets scroll position when opened
- Provides DialogContext for nested components
- Smooth overlay transitions with cubic-bezier easing
