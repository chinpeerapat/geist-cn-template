# ClickOutside

Utility component that detects clicks outside a wrapped element.

## Import

\`\`\`tsx
import { ClickOutside } from '@vercel/geistcn/components/click-outside';
\`\`\`

## Props

- `render` - Render prop function (required)
  - Receives: `{ innerRef, onPointerDownCapture }`
  - Returns: React element
- `onClick` - Callback when click outside occurs
- `active` - Enable detection (default: `true`)
- `root` - Custom root element or ShadowRoot (default: `document`)
- `additionalConditionals` - Function to add custom conditions: `(element: HTMLElement) => boolean`

## Usage

\`\`\`tsx
<ClickOutside
  onClick={() => setOpen(false)}
  render={({ innerRef, onPointerDownCapture }) => (
    <div ref={innerRef} onPointerDownCapture={onPointerDownCapture}>
      <p>Click outside to close</p>
    </div>
  )}
/>

<ClickOutside
  active={isOpen}
  onClick={handleClose}
  render={({ innerRef, onPointerDownCapture }) => (
    <Modal ref={innerRef} onPointerDownCapture={onPointerDownCapture}>
      Modal content
    </Modal>
  )}
/>

<ClickOutside
  onClick={() => console.log('Clicked outside')}
  additionalConditionals={(el) => el.hasAttribute('data-ignore')}
  render={({ innerRef, onPointerDownCapture }) => (
    <div ref={innerRef} onPointerDownCapture={onPointerDownCapture}>
      Protected area
    </div>
  )}
/>
\`\`\`

## Notes

- Uses visual bounds detection (not just DOM structure) for click detection
- Handles browser extension portals (e.g., password managers) correctly
- Works across React Portals using capture phase events
- Must pass both `innerRef` and `onPointerDownCapture` to rendered element
- Uses pointerdown events for better touch/mouse compatibility
- Active prop allows toggling detection without unmounting
- additionalConditionals can skip clicks on specific elements
- Automatically cleans up event listeners on unmount
