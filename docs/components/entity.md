# Entity

Layout component for two-column content with optional footer.

## Import

\`\`\`tsx
import { Entity } from '@vercel/geistcn/components/entity';
\`\`\`

## Props

- `as` - Polymorphic element type (default: `'li'`, or `'button'` if `onClick` provided)
- `children` - Content for left column (auto-placed)
- `left` - Left column content
- `right` - Right column content
- `rightProps` - Props to pass to right Stack
- `footer` - Footer content
- `padding` - Padding (default: `4`)
- `paddingY` - Vertical padding
- `onClick` - Click handler (renders as button if provided)
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<Entity.List>
  <Entity left={<Text>Project Name</Text>} right={<Button>Edit</Button>} />

  <Entity>
    <Avatar />
    <div>
      <Text>User Name</Text>
      <Text>email@example.com</Text>
    </div>
  </Entity>

  <Entity
    left={<Entity.Content title="Title" description="Description" />}
    right={<DotsMenu><MenuItem>Delete</MenuItem></DotsMenu>}
  />
</Entity.List>

<Entity onClick={() => console.log('Clicked')} padding={6}>
  <Text>Clickable entity (renders as button)</Text>
</Entity>

<Entity footer={<Text>Footer content</Text>}>
  <Text>Entity with footer</Text>
</Entity>
\`\`\`

## Notes

- Polymorphic component (renders as `li` by default, `button` if `onClick` provided)
- Left column is flexible and contains primary content
- Right column typically contains actions/controls
- Built on Stack component
- Includes `Entity.Content` for common title/description pattern
- Includes `Entity.List` wrapper for lists
