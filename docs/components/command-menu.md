# CommandMenu

Keyboard-driven command palette with search, breadcrumb navigation, and infinite scroll.

## Import

\`\`\`tsx
import { CommandMenu, useCommandMenu } from '@vercel/geistcn/components/command-menu';
\`\`\`

## Props

**CommandMenu.Root Props:**
- `open` - Open state (required)
- `setOpen` - Open state setter (required)
- `children` - CommandMenu components (required)
- `label` - Accessibility label
- `pages` - Breadcrumb navigation pages array
- `setPages` - Pages state setter
- `onSelect` - Callback when item selected
- `onClose` - Callback when closed (after animation)
- `value` - Controlled search value
- `onValueChange` - Search value change handler
- `shouldFilter` - Enable/disable filtering (default: `true`)
- `infiniteScrollingCb` - Async callback for loading more items
- `infiniteScrollingThreshold` - Distance from bottom to trigger load (px)
- `container` - Portal container element
- `withPortal` - Use portal for body locking (default: `true`)

**CommandMenu.Input Props:**
- `placeholder` - Input placeholder
- `customBreadcrumbs` - Custom breadcrumb element
- Standard input props: `onKeyDown`, `onValueChange`, etc.

**CommandMenu.Item Props:**
- `callback` - Function called on selection: `(value: string) => void` (required)
- `children` - Item content (required)
- `value` - Item value (string or string[] for multiple matches)
- `closeOnCallback` - Close menu after selection (default: `true`)
- `prefix` - Icon or content before label
- `suffix` - Content after label
- `keybind` - Keyboard shortcut display (e.g., `['Meta', 'K']`)
- `isStatic` - Static item (not filtered)
- `className` - Custom CSS class

**CommandMenu.Group Props:**
- `heading` - Group heading text (required)
- `children` - CommandMenu.Item components

## Usage

\`\`\`tsx
const [open, setOpen] = useState(false);
const [pages, setPages] = useState([{ label: 'Home', placeholder: 'Search...' }]);

<CommandMenu.Root
  open={open}
  setOpen={setOpen}
  pages={pages}
  setPages={setPages}
  label="Command Menu"
>
  <CommandMenu.Input placeholder="Type a command..." />
  <CommandMenu.List>
    <CommandMenu.Group heading="Actions">
      <CommandMenu.Item
        callback={() => console.log('New file')}
        prefix={<Icon />}
        keybind={['Meta', 'N']}
      >
        New File
      </CommandMenu.Item>
      <CommandMenu.Item
        callback={() => setPages([...pages, { label: 'Settings' }])}
      >
        Settings
      </CommandMenu.Item>
    </CommandMenu.Group>
    <CommandMenu.Divider />
    <CommandMenu.Group heading="Recent">
      <CommandMenu.Item callback={handleRecent}>
        Recent Project
      </CommandMenu.Item>
    </CommandMenu.Group>
  </CommandMenu.List>
</CommandMenu.Root>
\`\`\`

## useCommandMenu Hook

\`\`\`tsx
const {
  activePage,
  addPage,
  setOpen,
  pages,
  setPages,
  loading,
  setLoading,
  inputValue,
  setInputValue,
  onSelect
} = useCommandMenu();
\`\`\`

## Notes

- Mobile renders as drawer, desktop as dialog
- Breadcrumb navigation: Click to go back, Backspace on empty input
- Backspace page removal delayed 500ms after typing to prevent accidents
- Esc key closes menu
- Input auto-focuses on desktop, manual focus on mobile
- Infinite scroll support for both mobile and desktop
- Loading indicator shown in header
- Scale animation on page transitions
- Body scroll locked when open (with portal)
- Custom keyboard shortcuts displayed with platform-specific symbols (⌘, ⇧)
- Based on cmdk library
