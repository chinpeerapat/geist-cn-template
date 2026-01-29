# DotsMenu

Three-dot menu button that opens a dropdown menu.

## Import

\`\`\`tsx
import { DotsMenu } from '@vercel/geistcn/components/dots-menu';
\`\`\`

## Props

Extends all `Menu` props plus:

- `closeOnSelect` - Close menu when item selected
- `disabled` - Disable menu button
- `iconSize` - Icon size in px (default: `18`)
- `horizontal` - Use horizontal dots icon (default: `true`)
- `menuButtonClassName` - Class for button
- `menuButtonProps` - Props to pass to MenuButton
- `menuListTestId` - Test ID for menu list
- `children` - Menu items

## Usage

\`\`\`tsx
<DotsMenu>
  <MenuItem>Edit</MenuItem>
  <MenuItem>Delete</MenuItem>
  <MenuItem>Share</MenuItem>
</DotsMenu>

<DotsMenu closeOnSelect disabled={isDisabled}>
  <MenuItem>Option 1</MenuItem>
  <MenuItem>Option 2</MenuItem>
</DotsMenu>

<DotsMenu horizontal={false} iconSize={24}>
  <MenuItem>Vertical dots menu</MenuItem>
</DotsMenu>
\`\`\`

## Notes

- Built on Menu/MenuButton components
- Positioned at `bottom-end` by default
- Menu has minimum width of 200px
- Uses tertiary button with square shape
- Icon orientation controlled by `horizontal` prop (horizontal or vertical dots)
