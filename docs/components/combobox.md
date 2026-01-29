# Combobox

Autocomplete select input with filtering, keyboard navigation, and accessibility.

## Import

\`\`\`tsx
import { CompoundedCombobox as Combobox } from '@vercel/geistcn/components/combobox';
\`\`\`

## Props

**Combobox Props:**
- `children` - Combobox.Input and Combobox.List (required)
- `value` - Controlled selected value
- `onChange` - Callback when value changes: `(value: string | null) => void`
- `disabled` - Disable combobox
- `placeholder` - Input placeholder text
- `name` - Form field name
- `clearable` - Show clear button (default: `true`)
- `errored` - Error state styling
- `size` - Size: `'small'` | `'large'`
- `width` - Custom width (number or string)
- `filter` - Custom filter function
- `loading` - Show loading spinner
- `noInputPrefix` - Hide prefix icon (default: `false`)
- `prefixIcon` - Custom prefix icon
- `showMenuButton` - Show chevron menu button (default: `true`)
- `displaySelectedSuffix` - Show selected option suffix (default: `false`)
- `noRawSelectedValue` - Don't display raw value before label loads
- `allowTab` - Allow Tab key selection
- `shouldContinue` - Keep open after selection
- `noNegativeIndex` - Disable -1 index
- `noTextSelection` - Disable auto text selection on open
- `aria-label` - Accessibility label
- `id` - Input ID

**Combobox.List Props:**
- `children` - Combobox.Option components
- `emptyMessage` - Message when no results (default: `'No results'`)
- `hideOnEmpty` - Hide when empty (default: `false`)
- `ListFooterComponent` - Footer component
- `maxVisibleOptions` - Options before scrolling (default: `5`)
- `align`, `side`, `alignOffset` - Radix Popover positioning
- `width`, `maxWidth` - List dimensions
- `avoidCollisions`, `hideWhenDetached`, `collisionPadding` - Popover behavior

**Combobox.Option Props:**
- `value` - Option value (required)
- `children` - Option label (required)
- `prefix` - Icon or content before label
- `suffix` - Icon or content after label
- `disabled` - Disable option
- `displayValue` - Show value instead of label when selected
- `label` - Alternative label for matching
- `onCustomSelect` - Custom select handler
- `truncatePrefix`, `truncateSuffix` - Enable truncation

## Usage

\`\`\`tsx
<Combobox
  value={selected}
  onChange={setSelected}
  placeholder="Select option"
>
  <Combobox.Input />
  <Combobox.List>
    <Combobox.Option value="option1">Option 1</Combobox.Option>
    <Combobox.Option value="option2" prefix={<Icon />}>
      Option 2
    </Combobox.Option>
  </Combobox.List>
</Combobox>

<Combobox
  value={value}
  onChange={setValue}
  clearable
  size="small"
  errored={error}
  loading={isLoading}
>
  <Combobox.Input placeholder="Search..." />
  <Combobox.List emptyMessage="No items found" maxVisibleOptions={10}>
    {items.map(item => (
      <Combobox.Option
        key={item.id}
        value={item.id}
        prefix={<Avatar src={item.avatar} />}
        disabled={item.disabled}
      >
        {item.name}
      </Combobox.Option>
    ))}
  </Combobox.List>
</Combobox>
\`\`\`

## Notes

- Uses match-sorter for fuzzy filtering by default
- Mobile renders full-screen drawer, desktop uses popover
- Keyboard navigation: Arrow keys, Enter, Esc, Tab (optional)
- Automatically displays option label in input instead of value
- Clear button with smooth transition
- Chevron rotates when open
- Animated list height based on filtered results
- Supports form integration with name prop
- Screen reader announcements for results count
- List scrolls active option into view
- Uses descendants pattern for option management
- Options ordered by data-order attribute
