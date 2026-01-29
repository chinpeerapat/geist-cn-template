# Calendar

Date range picker with preset options, time input, and timezone support.

## Import

\`\`\`tsx
import { Calendar } from '@vercel/geistcn/components/calendar';
\`\`\`

## Props

- `value` - Current date range value (required)
- `onChange` - Callback when date range changes: `(value, period?) => void` (required)
- `minValue` - Minimum allowed date
- `maxValue` - Maximum allowed date
- `maxDuration` - Maximum allowed duration for custom ranges (does not affect presets)
- `presets` - Predefined date range presets (object or grouped presets)
- `allowClear` - Show clear button (default: `false`)
- `size` - Size: `'small'` | `'large'`
- `width` - Custom width (default: `'250px'`, `'180px'` if compact)
- `compact` - Compact layout mode (default: `false`)
- `horizontalLayout` - Horizontal layout for inputs and calendar (default: `false`)
- `showTimeInput` - Show time picker inputs (default: `true`)
- `pinnedTimezone` - Lock timezone selection
- `popoverAlignment` - Popover position: `'start'` | `'center'` | `'end'` (default: `'start'`)
- `disabled` - Disable calendar
- `stacked` - Stacked layout
- `hideDateButton` - Hide date selection button (default: `false`)
- `skeleton` - Show skeleton loading state (default: `false`)
- `autoFocus` - Auto-focus on open (default: `false`)
- `buttonClassName` - Custom class for trigger button
- `buttonTypeName` - Button type attribute
- `buttonSuffix` - Custom suffix for button
- `onClick` - Click handler for button
- `onLockedClick` - Callback when locked preset is clicked
- `defaultOpen` - Open by default (default: `false`)
- `dataTestId` - Test ID attribute
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Calendar
  value={{ start: new Date(), end: new Date() }}
  onChange={(range) => console.log(range)}
/>

<Calendar
  value={dateRange}
  onChange={setDateRange}
  presets={{
    'Last 7 days': { start: /* ... */, end: /* ... */ },
    'Last 30 days': { start: /* ... */, end: /* ... */ }
  }}
  allowClear
  size="small"
/>

<Calendar
  value={dateRange}
  onChange={setDateRange}
  minValue={new Date('2024-01-01')}
  maxValue={new Date()}
  maxDuration={{ days: 90 }}
  showTimeInput
  pinnedTimezone="America/New_York"
/>

<Calendar
  value={dateRange}
  onChange={setDateRange}
  compact
  horizontalLayout
  width="100%"
/>
\`\`\`

## Notes

- Uses react-aria for accessible calendar interactions
- Mobile renders as full-screen modal, desktop as popover
- Presets can be customized with grouped options
- Supports keyboard navigation (arrow keys, Esc, Tab)
- Auto-detects and matches preset ranges
- Time input uses timezone-aware DateTime (Luxon)
- Custom ranges respect maxDuration by clamping changed side
- Closes on scroll (desktop only)
- Animated month transitions (can be disabled with `isDocsPage`)
