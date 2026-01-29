# SplitButton

Combined button with primary action and dropdown menu.

## Import

\`\`\`tsx
import { SplitButton, SplitButtonMenuItem } from '@vercel/geistcn/components/split-button';
\`\`\`

## Props

### SplitButton

- `children` - Primary button content
- `menuButtonLabel` - Accessibility label for dropdown trigger (required)
- `menuItems` - `<SplitButtonMenuItem>` elements
- `buttonProps` - Props for primary button (supports `'default'` | `'secondary'` types only)
- `menuProps` - Props for menu container
- `menuAlignment` - Menu position: `'bottom-start'` | `'bottom-end'` (default: `'bottom-start'`)
- `Component` - Custom button component (default: `Button`)
- `className` - Custom CSS class

### SplitButtonMenuItem

- `title` - Menu item title (required)
- `description` - Optional description text
- `icon` - Optional icon element
- `descriptionClassName` - Custom class for description
- `menuItemProps` - Props for MenuItem (excluding `children`)

## Usage

\`\`\`tsx
<SplitButton
  menuButtonLabel="More options"
  buttonProps={{ type: 'primary', onClick: handlePrimary }}
  menuItems={
    <>
      <SplitButtonMenuItem
        title="Save Draft"
        description="Save without publishing"
        icon={<Icon />}
        menuItemProps={{ onClick: handleDraft }}
      />
      <SplitButtonMenuItem
        title="Delete"
        description="Permanently remove"
        menuItemProps={{ onClick: handleDelete }}
      />
    </>
  }
>
  Publish
</SplitButton>
\`\`\`

## Notes

- Primary button type limited to `'default'` or `'secondary'`
- Menu aligns with primary button's left edge when `bottom-start`
- Uses MenuContainer and Menu components internally
