# Modal

Dialog modal with overlay, focus management, and mobile drawer support.

## Import

\`\`\`tsx
import { Modal } from '@vercel/geistcn/components/modal';
\`\`\`

## Props

- `active` - Whether modal is open
- `onClickOutside` - Handler for outside clicks/Escape key
- `onEnterKeyPress` - Handler for Enter key
- `width` - Modal width (default: `540`)
- `sticky` - Keep modal at top of viewport
- `drawer` - Use drawer on mobile (default: `true`)
- `drawerHeight` - Height: `number` | `'auto'` | `'expand'` | `'max'`
- `allowOverflow` - Allow content to overflow
- `disableFocusTrap` - Disable focus trap
- `overlayClassname` - Custom overlay class
- `containerRef` - Portal container ref
- `initialFocusRef` - Element to focus on open

## Subcomponents

- `Modal.Header` - Modal header section
- `Modal.Body` - Modal body content
- `Modal.Title` - Modal title
- `Modal.Subtitle` - Modal subtitle
- `Modal.Actions` - Action buttons container
- `Modal.Action` - Single action button
- `Modal.P` - Paragraph with modal styling
- `Modal.Error` - Error message display

## Usage

\`\`\`tsx
<Modal active={isOpen} onClickOutside={() => setOpen(false)} width={600}>
  <Modal.Header>
    <Modal.Title>Confirm Action</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Modal.P>Are you sure you want to proceed?</Modal.P>
  </Modal.Body>
  <Modal.Actions>
    <Modal.Action onClick={() => setOpen(false)}>Cancel</Modal.Action>
    <Modal.Action onClick={handleConfirm}>Confirm</Modal.Action>
  </Modal.Actions>
</Modal>
\`\`\`

## Notes

- Automatically uses drawer on mobile when `drawer={true}`
- Focus trap prevents tab navigation outside modal
- Handles Escape key and outside clicks
- Checks for expanded elements (like combobox) before closing
