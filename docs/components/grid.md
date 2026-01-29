# Grid

Advanced layout system with responsive grid cells and guides.

## Import

\`\`\`tsx
import { Grid } from '@vercel/geistcn/components/grid';
\`\`\`

## Props

### Grid

- `rows` - Number of rows (responsive)
- `columns` - Number of columns (responsive)
- `height` - Grid height: number | `'auto'` | `'fit-content'` | `'preserve-aspect-ratio'` | CSS var (responsive)
- `hideGuides` - Hide guides: `boolean` | `'column'` | `'row'`
- `dashedGuides` - Use dashed guide lines
- `noSystemBorder` - Remove system border
- `as` - Polymorphic element type (default: `'section'`)
- `className` - Custom CSS class
- `style` - Inline styles
- `id` - Element ID

### Grid.Cell

- `row` - Row position: `GridPosition` (responsive)
- `column` - Column position: `GridPosition` (responsive)
- `solid` - Enable solid cell (requires explicit row/column)
- `noPadding` - Remove padding
- `overflow` - Allow overflow
- `behindGrid` - Place behind grid (z-index: 0)
- `hide` - Hide at breakpoint(s): `'xs'` | `'sm'` | `'smd'` | `'md'` | `'lg'` or array
- `as` - Polymorphic element type

### Other Components

- `Grid.System` - Grid system wrapper
- `Grid.Cross` - Cross marker at row/column
- `Grid.Divider` - Horizontal divider
- `Grid.Gap` - Vertical gap between grids
- `Grid.Page` - Page wrapper with padding
- `Grid.Heading` - Auto-sizing heading
- `Grid.FadeCell` - Cell with fade effect

## Usage

\`\`\`tsx
<Grid rows={3} columns={{ sm: 2, lg: 4 }} height="fit-content">
  <Grid.Cell row={[1, 2]} column={[1, 3]}>
    Content spanning rows 1-2, columns 1-3
  </Grid.Cell>
  <Grid.Cell row={3} column={[1, -1]}>
    Full width cell in row 3
  </Grid.Cell>
</Grid>

<Grid rows={2} columns={2} hideGuides>
  <Grid.Cell row={1} column={1}>Cell 1</Grid.Cell>
  <Grid.Cell row={1} column={2}>Cell 2</Grid.Cell>
</Grid>

<Grid rows={4} columns={3} dashedGuides height="auto">
  <Grid.Cell row="auto" column="auto" noPadding>
    Auto-positioned cell without padding
  </Grid.Cell>
</Grid>
\`\`\`

## Notes

- GridPosition: number, `'auto'`, or `[start, end]` tuple
- Responsive props use breakpoints: `xs`, `sm`, `smd`, `md`, `lg`
- Solid cells require explicit row/column positions
- Grid guides help visualize layout structure
- Cells with `solid` prop are used for clipping guide calculations
- Supports Next.js App Router and Server Components
