# Kbd

Keyboard shortcut display component.

## Import

\`\`\`tsx
import { Kbd } from '@vercel/geistcn/components/kbd';
\`\`\`

## Props

- `meta` - Show meta key (⌘ on Mac, Ctrl on Windows/Linux)
- `shift` - Show shift key (⇧)
- `alt` - Show alt/option key (⌥)
- `ctrl` - Show control key (⌃)
- `small` - Small size variant
- `type` - Visual type (from theme)
- `children` - Key text/label
- `className` - Custom CSS class
- `style` - Inline styles

## Usage

\`\`\`tsx
<Kbd meta>K</Kbd>
// Mac: ⌘ K
// Windows/Linux: Ctrl K

<Kbd meta shift>P</Kbd>
// Mac: ⌘ ⇧ P

<Kbd ctrl alt>Delete</Kbd>
// ⌃ ⌥ Delete

<Kbd>Escape</Kbd>
// Escape

<Kbd small>Enter</Kbd>
// Smaller size
\`\`\`

## Notes

- Meta key automatically adapts: ⌘ (Mac) or "Ctrl" (Windows/Linux)
- Uses client-side detection for platform-specific symbols
- "Ctrl" spelled out on Windows/Linux (not ⌃ symbol)
- Displays &nbsp; during hydration before detecting platform
- Combines modifier keys with children text
- Follows platform conventions for keyboard shortcut display
