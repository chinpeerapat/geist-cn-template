# Radio

Standalone radio input icon for custom radio UI.

## Import

\`\`\`tsx
import { Radio } from '@vercel/geistcn/components/radio';
\`\`\`

## Props

- `checked` - Whether radio is checked
- `value` - Radio value
- `onChange` - Change handler
- `disabled` - Disabled state
- `alignRadioToText` - Align radio with text baseline
- `className` - Container CSS class
- `iconClassName` - Icon CSS class
- `inputClassName` - Input element CSS class
- Standard input props (name, required, etc.)

## Usage

\`\`\`tsx
<Radio
  checked={selected === 'option1'}
  value="option1"
  onChange={() => setSelected('option1')}
/>

<label>
  <Radio
    checked={selected === 'option2'}
    value="option2"
    onChange={() => setSelected('option2')}
    alignRadioToText
  />
  Option Text
</label>
\`\`\`

## Notes

- For labeled radio groups, use RadioGroup component instead
- Respects DisabledContext from parent
- Uses zero-width space for text alignment when `alignRadioToText={true}`
- Visual icon hidden from screen readers (input is announced)
- Icon-only buttons require both `svgOnly` and `aria-label` (enforced in dev)
