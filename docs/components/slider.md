# Slider

Range input slider with single or dual thumbs.

## Import

\`\`\`tsx
import { Slider } from '@vercel/geistcn/components/slider';
\`\`\`

## Props

- `value` - Current value(s) as array (2 values creates range slider)
- `onValueChange` - Handler called when value changes: `(value: number[]) => void`
- `onValueCommit` - Handler called when interaction ends (useful for backend updates)
- `min` - Minimum value (default: `0`)
- `max` - Maximum value (default: `100`)
- `step` - Stepping interval (default: `1`)
- `label` - Label displayed above slider
- `disabled` - Disable slider
- `showStartInput` - Show input for first thumb value
- `showEndInput` - Show input for second thumb value
- `fullWidth` - Take full width of parent container
- `bypassCasing` - Skip auto-casing on label

## Usage

\`\`\`tsx
// Single value slider
<Slider value={[50]} onValueChange={(val) => setValue(val)} />

// Range slider
<Slider
  value={[20, 80]}
  onValueChange={(val) => setRange(val)}
  min={0}
  max={100}
/>

// With label and inputs
<Slider
  label="Price Range"
  value={[100, 500]}
  onValueChange={(val) => setPrice(val)}
  showStartInput
  showEndInput
  min={0}
  max={1000}
  step={10}
/>
\`\`\`

## Notes

- MUST be wrapped in a `<form>` element (enforced in dev/preview)
- Uses Radix UI Slider primitive for accessibility
- Pass 2 values in array to render range slider with dual thumbs
