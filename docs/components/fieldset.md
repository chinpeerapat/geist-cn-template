# Fieldset

Container for form fields with optional border, shadow, and disabled state.

## Import

\`\`\`tsx
import { Fieldset } from '@vercel/geistcn/components/fieldset';
\`\`\`

## Props

- `children` - Form fields (required)
- `disabled` - Disable all child fields
- `type` - Visual style: `'default'` | `'error'` | `'warning'`
- `hasShadow` - Add shadow effect
- `borderlessTabs` - Remove border (for tab layouts)
- `highlight` - Add blue ring highlight
- `className` - Custom CSS class
- `data-testid` - Test ID

## Usage

\`\`\`tsx
<Fieldset>
  <Input label="Name" />
  <Input label="Email" />
</Fieldset>

<Fieldset type="error" hasShadow>
  <Input label="Username" error="Required" />
</Fieldset>

<Fieldset disabled>
  <Input label="Disabled Field" />
  <Button>Disabled Button</Button>
</Fieldset>

<Fieldset highlight borderlessTabs>
  <Tabs>...</Tabs>
</Fieldset>
\`\`\`

## Notes

- Provides DisabledContext to all children
- Error type shows red border
- Warning type shows yellow/amber border
- Highlight adds blue ring (ring-2 ring-blue-500)
- Borderless mode removes default border for tab integration
