# MultiSelect

Advanced multi-select component with keyboard navigation and smart selection actions.

## Import

\`\`\`tsx
import { MultiSelectRoot, MultiSelectTrigger, MultiSelectContent, MultiSelectRow } from '@vercel/geistcn/components/multi-select';
\`\`\`

## Components

- `MultiSelectRoot` - Context provider and Popover root
- `MultiSelectTrigger` - Button to open the dropdown
- `MultiSelectContent` - Dropdown content container
- `MultiSelectRow` - Individual selectable row

## Props

### MultiSelectRow

- `name` - Row identifier and label
- `checkboxName` - Custom checkbox name (optional)
- `checked` - Whether row is checked
- `onChange` - Toggle checked state
- `onSelectOnly` - Select only this row
- `onSelectAll` - Select all in group
- `selectedCount` - Number of selected items in group
- `totalCount` - Total items in group

## Usage

\`\`\`tsx
<MultiSelectRoot>
  <MultiSelectTrigger>
    Select Items
  </MultiSelectTrigger>
  <MultiSelectContent>
    <MultiSelectRow
      name="Item 1"
      checked={selected.includes('item1')}
      onChange={() => toggle('item1')}
      onSelectOnly={() => selectOnly('item1')}
      onSelectAll={() => selectAll()}
      selectedCount={selected.length}
      totalCount={items.length}
    />
  </MultiSelectContent>
</MultiSelectRoot>
\`\`\`

## Notes

- Smart hover labels: "Only", "Check All", "Check", "Uncheck"
- Keyboard navigation: Arrow keys, Enter, Space
- Left/Right arrows switch between checkbox and label focus
- Built on Radix UI Popover
- Context-aware selection actions based on current state
