# ChoiceboxGroup

Group of styled radio or checkbox options with title, description, and expandable content.

## Import

\`\`\`tsx
import { ChoiceboxGroup } from '@vercel/geistcn/components/choicebox-group';
\`\`\`

## Props

**ChoiceboxGroup Props:**
- `type` - Input type: `'radio'` | `'checkbox'` (required)
- `value` - Selected value (string for radio, string[] for checkbox) (required)
- `onChange` - Change handler (required)
- `label` - Accessible label for group (required)
- `children` - ChoiceboxGroup.Item components
- `showLabel` - Display label visibly (default: `false`, hidden but accessible)
- `name` - Input name (auto-generated if not provided)
- `direction` - Layout direction: `'row'` | `'column'` (default: `'column'`)
- `gap` - Gap between items (default: `3`)
- `disabled` - Disable entire group
- `required` - Mark group as required
- `className` - Custom CSS class

**ChoiceboxGroup.Item Props:**
- `value` - Item value (required)
- `title` - Item title (required)
- `description` - Optional description text
- `children` - Expandable content shown when selected
- `disabled` - Disable individual item
- `className` - Custom CSS class for wrapper
- `contentClassName` - Custom CSS class for expandable content
- `data-testid` - Test ID

## Usage

\`\`\`tsx
<ChoiceboxGroup
  type="radio"
  label="Select option"
  value={selected}
  onChange={setSelected}
>
  <ChoiceboxGroup.Item value="option1" title="Option 1" />
  <ChoiceboxGroup.Item
    value="option2"
    title="Option 2"
    description="Additional details"
  />
</ChoiceboxGroup>

<ChoiceboxGroup
  type="checkbox"
  label="Select features"
  value={features}
  onChange={setFeatures}
  showLabel
  direction="row"
>
  <ChoiceboxGroup.Item value="feat1" title="Feature 1">
    <p>Extra configuration options appear here</p>
  </ChoiceboxGroup.Item>
  <ChoiceboxGroup.Item value="feat2" title="Feature 2" />
</ChoiceboxGroup>

<ChoiceboxGroup
  type="radio"
  label="Plan"
  value={plan}
  onChange={setPlan}
  required
>
  <ChoiceboxGroup.Item
    value="free"
    title="Free"
    description="For individuals"
  />
  <ChoiceboxGroup.Item
    value="pro"
    title="Pro"
    description="For professionals"
  />
</ChoiceboxGroup>
\`\`\`

## Notes

- Uses context to manage shared state across items
- Radio type accepts string value, checkbox accepts string array
- Expandable content only shown when item is selected
- Automatically generates unique names if not provided
- Respects disabled state from context
- Accessible with proper ARIA attributes (radiogroup/group, aria-required, aria-multiselectable)
- Visual styling includes borders, hover states, and selected indicators
