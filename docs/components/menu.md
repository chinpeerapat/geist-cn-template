# Menu

Dropdown menu component with keyboard navigation and mobile drawer support.

## Import

\`\`\`tsx
import { Menu, MenuItem, MenuButton, MenuContainer, MenuDivider, MenuSection, MenuLink } from '@vercel/geistcn/components/menu';
\`\`\`

## Components

- `Menu` - Main menu container with positioning
- `MenuButton` - Trigger button for the menu
- `MenuItem` - Interactive menu item
- `MenuLink` - Link variant of menu item
- `MenuItemLocked` - Disabled/locked menu item
- `MenuDivider` - Visual separator
- `MenuSection` - Grouped menu items with label
- `MenuContainer` - Wrapper for menu context

## Usage

\`\`\`tsx
<MenuContainer>
  <MenuButton>Open Menu</MenuButton>
  <Menu>
    <MenuItem onClick={() => console.log('clicked')}>
      Action
    </MenuItem>
    <MenuLink href="/settings">
      Settings
    </MenuLink>
    <MenuDivider />
    <MenuItem>Another Action</MenuItem>
  </Menu>
</MenuContainer>
\`\`\`

## Notes

- Automatically switches to drawer on mobile devices
- Supports keyboard navigation (Arrow keys, Enter, Escape)
- Uses Popper.js for positioning
- Context-based state management via `useMenu` hook
