# Data Display

Tables, cards, badges, lists, and data presentation patterns.

## Tables

### Basic table

\`\`\`tsx
import {
  Table,
  TableRoot,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@vercel/geistcn/components/table'

export function UsersTable({ users }) {
  return (
    <TableRoot>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  )
}
\`\`\`

### Table with actions

\`\`\`tsx
import { Button } from '@vercel/geistcn/components/button'
import { DotsMenu } from '@vercel/geistcn/components/dots-menu'
import { Menu, MenuItem } from '@vercel/geistcn/components/menu'

export function DataTable({ items }) {
  return (
    <TableRoot>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>
                <Menu trigger={<DotsMenu />}>
                  <MenuItem>Edit</MenuItem>
                  <MenuItem>Delete</MenuItem>
                </Menu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  )
}
\`\`\`

## Cards

### Basic card

\`\`\`tsx
import { Card } from '@vercel/geistcn/components/card'

export function ProfileCard({ user }) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold">{user.name}</h3>
      <p className="text-gray-900">{user.email}</p>
    </Card>
  )
}
\`\`\`

### Card grid

\`\`\`tsx
export function CardGrid({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id} className="p-6">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </Card>
      ))}
    </div>
  )
}
\`\`\`

## Badges

\`\`\`tsx
import { Badge } from '@vercel/geistcn/components/badge'

export function StatusBadges() {
  return (
    <div className="flex gap-2">
      <Badge type="success">Active</Badge>
      <Badge type="error">Inactive</Badge>
      <Badge type="warning">Pending</Badge>
      <Badge type="default">Draft</Badge>
    </div>
  )
}
\`\`\`

### Badge with icon

\`\`\`tsx
import { Badge } from '@vercel/geistcn/components/badge'
import { Check, X } from '@vercel/geistcn/icons'

export function IconBadges() {
  return (
    <>
      <Badge type="success">
        <Check size={12} />
        Verified
      </Badge>
      <Badge type="error">
        <X size={12} />
        Failed
      </Badge>
    </>
  )
}
\`\`\`

## Status dot

\`\`\`tsx
import { StatusDot } from '@vercel/geistcn/components/status-dot'

export function ServerStatus({ status }) {
  return (
    <div className="flex items-center gap-2">
      <StatusDot type={status === 'online' ? 'success' : 'error'} />
      <span>{status}</span>
    </div>
  )
}
\`\`\`

## Empty states

\`\`\`tsx
import { EmptyState } from '@vercel/geistcn/components/empty-state'
import { Button } from '@vercel/geistcn/components/button'
import { Plus } from '@vercel/geistcn/icons'

export function NoResults() {
  return (
    <EmptyState
      title="No items found"
      description="Get started by creating your first item"
      action={
        <Button prefix={<Plus />}>
          Create Item
        </Button>
      }
    />
  )
}
\`\`\`

## Lists

### Simple list

\`\`\`tsx
export function SimpleList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="p-4 bg-background-100 rounded border">
          {item.name}
        </li>
      ))}
    </ul>
  )
}
\`\`\`

### List with avatars

\`\`\`tsx
import { Avatar } from '@vercel/geistcn/components/avatar'

export function UserList({ users }) {
  return (
    <ul className="divide-y">
      {users.map((user) => (
        <li key={user.id} className="flex items-center gap-3 py-3">
          <Avatar src={user.avatar} size={40} />
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-gray-900">{user.email}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
\`\`\`

## Code display

### Inline code

\`\`\`tsx
import { Code } from '@vercel/geistcn/components/code'

export function InlineCodeExample() {
  return (
    <p>
      Run <Code>npm install</Code> to get started.
    </p>
  )
}
\`\`\`

### Code block

\`\`\`tsx
import { CodeBlock } from '@vercel/geistcn/components/code-block'

export function CodeExample() {
  return (
    <CodeBlock
      language="tsx"
      code={`
function Hello() {
  return <div>Hello World</div>
}
      `}
    />
  )
}
\`\`\`

## Snippet

Copyable code snippet:

\`\`\`tsx
import { Snippet } from '@vercel/geistcn/components/snippet'

export function InstallSnippet() {
  return (
    <Snippet text="npm install @vercel/geistcn">
      npm install @vercel/geistcn
    </Snippet>
  )
}
\`\`\`

## Note/Callout

\`\`\`tsx
import { Note } from '@vercel/geistcn/components/note'

export function ImportantNote() {
  return (
    <>
      <Note type="info">
        This is an informational message.
      </Note>
      
      <Note type="warning">
        Be careful with this action.
      </Note>
      
      <Note type="error">
        Something went wrong.
      </Note>
      
      <Note type="success">
        Operation completed successfully!
      </Note>
    </>
  )
}
\`\`\`

## Description lists

\`\`\`tsx
import { Description } from '@vercel/geistcn/components/description'

export function PropertyList() {
  return (
    <dl className="space-y-2">
      <Description title="Name">John Doe</Description>
      <Description title="Email">john@example.com</Description>
      <Description title="Role">Admin</Description>
    </dl>
  )
}
\`\`\`

## Gauge

Progress indicator:

\`\`\`tsx
import { Gauge } from '@vercel/geistcn/components/gauge'

export function UsageGauge({ usage, limit }) {
  const percentage = (usage / limit) * 100
  
  return (
    <div>
      <Gauge value={percentage} />
      <p className="text-sm text-gray-900">
        {usage} / {limit}
      </p>
    </div>
  )
}
\`\`\`

## Best practices

1. **Use semantic HTML** - proper table markup, lists with `<ul>`/`<ol>`
2. **Show empty states** - don't leave users with blank screens
3. **Add loading states** - use skeletons while fetching data
4. **Make tables responsive** - scroll horizontally on mobile
5. **Use proper badges** - semantic colors for status
6. **Accessible labels** - caption for tables, aria-labels for icons
7. **Consistent spacing** - use design tokens

## Common patterns

### Card with badge

\`\`\`tsx
<Card className="p-6">
  <div className="flex justify-between items-start mb-2">
    <h3>Project Name</h3>
    <Badge type="success">Active</Badge>
  </div>
  <p>Project description</p>
</Card>
\`\`\`

### Table with badges

\`\`\`tsx
<TableCell>
  <Badge type={row.status === 'active' ? 'success' : 'default'}>
    {row.status}
  </Badge>
</TableCell>
\`\`\`

## Next steps

- [Loading feedback](./loading-feedback.md) - skeleton loaders
- [Forms](./forms.md) - form components
- [Layouts](./layouts.md) - page layouts
