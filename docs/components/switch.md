# Switch

Toggle switch component with multiple controls.

## Import

\`\`\`tsx
import { Switch } from '@vercel/geistcn/components/switch';
\`\`\`

## Props

### Switch

- `name` - Name for form group (auto-passed to children)
- `size` - Size: `'small'` | `'large'` (auto-passed to children)
- `hideBorder` - Hide border styling
- `checkedColor` - Custom color for checked state
- `children` - `<Switch.Control>` elements
- `className` - Custom CSS class

### Switch.Control

- `label` - Label text for option
- `value` - Value for option (required)
- `icon` - Icon element (alternative to label)
- `name` - Form input name
- `size` - Size: `'small'` | `'large'`
- `defaultChecked` - Default selected state
- `checkedColor` - Custom color for checked state

## Usage

\`\`\`tsx
// Text switches
<Switch name="view">
  <Switch.Control label="Source" value="source" />
  <Switch.Control label="Output" value="output" />
</Switch>

// Icon switches
<Switch name="layout" size="small">
  <Switch.Control icon={<GridIcon />} value="grid" />
  <Switch.Control icon={<ListIcon />} value="list" />
</Switch>

// With tooltips
<Switch>
  <Tooltip text="View Source">
    <Switch.Control
      label="Source"
      value="source"
      name="view"
      defaultChecked
    />
  </Tooltip>
  <Tooltip text="View Output">
    <Switch.Control label="Output" value="output" name="view" />
  </Tooltip>
</Switch>
\`\`\`

## Notes

- Uses radio inputs internally for form compatibility
- First child is default selected if no `defaultChecked` specified
- Renders as horizontal flex layout (Stack with direction="row")
- Supports both text labels and icon-only modes
