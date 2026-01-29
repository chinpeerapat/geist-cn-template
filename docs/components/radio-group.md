# RadioGroup

Controlled radio group component with labeled options.

## Import

\`\`\`tsx
import { RadioGroup } from '@vercel/geistcn/components/radio-group';
\`\`\`

## Props

### RadioGroup

- `value` - Selected value
- `onChange` - Change handler: `(value: string) => void`
- `name` - Group name (auto-generated if omitted)
- `label` - Accessible group label (visually hidden)
- `disabled` - Disable entire group
- `required` - Mark group as required
- `children` - `RadioGroup.Item` components

### RadioGroup.Item

- `value` - Radio value (required)
- `children` - Label text
- `label` - Show label wrapper (default: `true`)
- `disabled` - Disable this item
- `fullWidth` - Full width label
- `noMarginLeft` - Remove left margin

## Usage

\`\`\`tsx
<RadioGroup
  value={selected}
  onChange={setSelected}
  label="Choose an option"
>
  <RadioGroup.Item value="option1">
    Option 1
  </RadioGroup.Item>
  <RadioGroup.Item value="option2">
    Option 2
  </RadioGroup.Item>
  <RadioGroup.Item value="option3" disabled>
    Disabled Option
  </RadioGroup.Item>
</RadioGroup>
\`\`\`

## Notes

- Auto-generates unique IDs for name if not provided
- Context-based state management via `useRadioContext`
- `useRadio` hook available for custom radio implementations
- Respects parent DisabledContext
- Label is visually hidden but available to screen readers
