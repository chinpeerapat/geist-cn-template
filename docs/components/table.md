# Table

Data table component with virtualization support (EXPERIMENTAL).

## Import

\`\`\`tsx
import { Table } from '@vercel/geistcn/components/table';
\`\`\`

## Props

### Table (Root)

- `overflow` - Enable overflow scrolling (default: `true`)
- `containerClassName` - Class for container wrapper
- `className` - Table element class

### Table.Header

- `removeSpacing` - Remove spacing row below header

### Table.Body

- `striped` - Zebra striping for rows
- `interactive` - Hover state on rows
- `bordered` - Border between rows
- `virtualize` - Enable row virtualization for performance (default: `false`)

### Table.Head / Table.Cell

Standard `th` / `td` HTML attributes

### Table.CellLink

Link component props (renders clickable cell)

### Table.Colgroup / Table.Col

Standard `colgroup` / `col` HTML attributes

## Usage

\`\`\`tsx
<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body striped interactive>
    <Table.Row>
      <Table.Cell>Project A</Table.Cell>
      <Table.Cell>Active</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Project B</Table.Cell>
      <Table.Cell>Inactive</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>

// Virtualized table
<Table>
  <Table.Header>...</Table.Header>
  <Table.Body virtualize>
    {largeDataset.map(item => <Table.Row>...</Table.Row>)}
  </Table.Body>
</Table>
\`\`\`

## Notes

- **EXPERIMENTAL**: Under active development
- Virtualization assumes 40px row height
- Virtualization uses IntersectionObserver and scroll events
- Includes responsive styling and Tailwind utilities
- CellLink uses special `data-cell-link` attribute for styling
