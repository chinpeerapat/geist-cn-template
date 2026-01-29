# Tabs

Tab navigation component with keyboard support.

## Import

\`\`\`tsx
import { Tabs } from '@vercel/geistcn/components/tabs';
\`\`\`

## Props

- `tabs` - Array of tab objects (required)
  - `title` - Tab label content
  - `value` - Unique tab identifier
  - `icon` - Optional icon element
  - `disabled` - Disable individual tab
  - `tooltip` - Tooltip text or element
  - `data-testid` - Test ID
- `selected` - Controlled selected value
- `setSelected` - Controlled setter: `(value: T) => void`
- `variant` - Visual style: `'primary'` | `'secondary'`
- `disabled` - Disable all tabs
- `border` - Show bottom border (default: `true`)
- `tabClassName` - Class for individual tabs
- `className` - Class for container
- `style` - Inline styles

## Usage

\`\`\`tsx
const tabs = [
  { title: 'Overview', value: 'overview' },
  { title: 'Settings', value: 'settings' },
  { title: 'Logs', value: 'logs', disabled: true },
];

// Uncontrolled
<Tabs tabs={tabs} />

// Controlled
const [selected, setSelected] = useState('overview');
<Tabs tabs={tabs} selected={selected} setSelected={setSelected} />

// With icons and tooltips
const tabs = [
  { title: 'Home', icon: <HomeIcon />, value: 'home', tooltip: 'Go home' },
  { title: 'Profile', icon: <UserIcon />, value: 'profile' },
];
<Tabs tabs={tabs} variant="primary" />
\`\`\`

## Notes

- Arrow keys navigate between tabs (Left/Right)
- First tab selected by default if uncontrolled
- Uses `role="tablist"` and `role="tab"` for accessibility
- Disabled tabs skip keyboard navigation
- Focus ring hidden when navigating with arrow keys, shown when tabbing in
