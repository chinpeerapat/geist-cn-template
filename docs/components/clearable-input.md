# ClearableInput

Input field with Esc key to clear functionality and optional Command+K indicator.

## Import

\`\`\`tsx
import { ClearableInput } from '@vercel/geistcn/components/clearable-input';
\`\`\`

## Props

Extends all Input props (except `suffixStyling`, `suffixContainer`) plus:

- `scrollOnClear` - Scroll to input on clear (default: `true`)
- `onClear` - Callback when input is cleared
- `cmdk` - Show Command+K indicator instead of Esc button (default: `false`)

Must include one of: `aria-label`, `aria-labelledby`, `label`, `title`, or `id`

## Usage

\`\`\`tsx
<ClearableInput
  label="Search"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

<ClearableInput
  aria-label="Search"
  value={query}
  onChange={handleChange}
  onClear={() => console.log('Cleared!')}
  placeholder="Type to search..."
/>

<ClearableInput
  label="Command Menu"
  value={input}
  onChange={setInput}
  cmdk
/>

<ClearableInput
  aria-label="Filter"
  value={filter}
  onChange={setFilter}
  scrollOnClear={false}
  width={300}
/>
\`\`\`

## Notes

- Press Esc key to clear input and refocus
- Shows Esc kbd button when input has value
- cmdk mode shows animated Command+K indicator when empty, Esc when filled
- Automatically manages input width to prevent jumping when suffix appears
- Clears by setting value to empty string and triggering onChange
- Can combine with custom suffix prop - both will be displayed
- Disabled state prevents clearing
- Uses Input component internally with all its features
