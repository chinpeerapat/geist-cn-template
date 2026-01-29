# SearchInput

Input field optimized for search with magnifying glass icon and clear button.

## Import

\`\`\`tsx
import { SearchInput } from '@vercel/geistcn/components/search-input';
\`\`\`

## Props

- `clearable` - Show clear button (default: `true`)
- `loading` - Show loading spinner instead of icon
- `prefix` - Custom prefix element (overrides default icon)
- Inherits all `InputProps` (size, width, placeholder, etc.)

## Usage

\`\`\`tsx
<SearchInput
  placeholder="Search..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>

<SearchInput
  clearable={true}
  loading={isSearching}
  size="small"
/>

<SearchInput
  prefix={<CustomIcon />}
  aria-label="Search projects"
/>
\`\`\`

## Notes

- Automatically sets `typeName="search"` for HTML5 search input
- Default prefix: MagnifyingGlass icon (MagnifyingGlassSmall for `size="small"`)
- Loading state replaces icon with Spinner
- Clear button only shown when `clearable={true}` (uses ClearableInput)
- When not clearable, uses standard Input component
- Prefix styling disabled by default
