# Layouts

Page structure, grid system, and layout patterns from vercel-docs.

## Root layout pattern

\`\`\`tsx
// app/layout.tsx
import '@vercel/geistcn/styles.css'
import { GeistProvider } from '@vercel/geistcn/core/provider'
import { Toasts } from '@vercel/geistcn/components/toast'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GeistProvider>
          {children}
          <Toasts />
        </GeistProvider>
      </body>
    </html>
  )
}
\`\`\`

## App layout with header and sidebar

\`\`\`tsx
// app/(app)/layout.tsx
import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
\`\`\`

## Grid system

GeistCN provides a powerful grid system:

\`\`\`tsx
import { Grid, GridCell, GridSystem } from '@vercel/geistcn/components/grid'

export function GridLayout() {
  return (
    <GridSystem>
      <Grid rows={2} columns={12}>
        <GridCell row={1} column="1/-1">
          <h1>Full width header</h1>
        </GridCell>
        <GridCell row={2} column="1/7">
          <div>Left column (6 of 12)</div>
        </GridCell>
        <GridCell row={2} column="7/-1">
          <div>Right column (6 of 12)</div>
        </GridCell>
      </Grid>
    </GridSystem>
  )
}
\`\`\`

### Responsive grid

\`\`\`tsx
<GridSystem className="my-4 md:my-8 lg:my-22.5">
  <Grid rows={2} columns={12}>
    <GridCell row={1} column="1/-1" className="md:col-span-6">
      Content
    </GridCell>
  </Grid>
</GridSystem>
\`\`\`

## Tailwind grid layouts

### Two-column layout

\`\`\`tsx
export function TwoColumnLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>Column 1</div>
      <div>Column 2</div>
    </div>
  )
}
\`\`\`

### Three-column layout

\`\`\`tsx
export function ThreeColumnLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div>Column 1</div>
      <div>Column 2</div>
      <div>Column 3</div>
    </div>
  )
}
\`\`\`

### Sidebar layout

\`\`\`tsx
export function SidebarLayout({ children }) {
  return (
    <div className="flex gap-6">
      <aside className="w-64 flex-shrink-0">
        <Sidebar />
      </aside>
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  )
}
\`\`\`

## Responsive patterns

### Mobile-first approach

\`\`\`tsx
export function ResponsiveLayout() {
  return (
    <div className="px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Cards */}
        </div>
      </div>
    </div>
  )
}
\`\`\`

### Sticky header

\`\`\`tsx
export function StickyHeaderLayout({ children }) {
  return (
    <>
      <header className="sticky top-0 z-50 bg-background-100 border-b">
        <div className="h-16 px-6 flex items-center">
          <h1>App Name</h1>
        </div>
      </header>
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </>
  )
}
\`\`\`

### Sticky sidebar

\`\`\`tsx
export function StickySidebarLayout({ children }) {
  return (
    <div className="flex">
      <aside className="w-64 sticky top-0 h-screen overflow-y-auto">
        <Sidebar />
      </aside>
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
\`\`\`

## Container patterns

### Max-width container

\`\`\`tsx
export function Container({ children }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  )
}
\`\`\`

### Content wrapper

\`\`\`tsx
export function ContentWrapper({ children }) {
  return (
    <div className="max-w-4xl mx-auto py-8">
      {children}
    </div>
  )
}
\`\`\`

## Separator

Add visual dividers:

\`\`\`tsx
import { Separator } from '@vercel/geistcn/components/separator'

export function DividedContent() {
  return (
    <div>
      <section>Section 1</section>
      <Separator />
      <section>Section 2</section>
    </div>
  )
}
\`\`\`

## Fieldset for section grouping

\`\`\`tsx
import { Fieldset, FieldsetTitle } from '@vercel/geistcn/components/fieldset'

export function SettingsPage() {
  return (
    <div className="space-y-8">
      <Fieldset>
        <FieldsetTitle>Account Settings</FieldsetTitle>
        {/* Content */}
      </Fieldset>
      
      <Fieldset>
        <FieldsetTitle>Privacy Settings</FieldsetTitle>
        {/* Content */}
      </Fieldset>
    </div>
  )
}
\`\`\`

## Page layouts from vercel-docs

### Docs page layout

\`\`\`tsx
export default function DocsLayout({ children }) {
  return (
    <div className="flex min-w-0">
      <aside className="w-64 border-r">
        <Sidebar />
      </aside>
      <div className="flex-1 min-w-0">
        <header className="border-b">
          <nav className="h-16 px-6 flex items-center">
            <Breadcrumbs />
          </nav>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
\`\`\`

### Dashboard layout

\`\`\`tsx
export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b">
        <div className="h-16 px-6 flex items-center justify-between">
          <h1>Dashboard</h1>
          <UserMenu />
        </div>
      </header>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
\`\`\`

## Best practices

1. **Use semantic HTML** - `<header>`, `<main>`, `<aside>`, `<footer>`
2. **Mobile-first** - design for small screens first
3. **Flexible layouts** - use flexbox and grid
4. **Max widths** - constrain content width for readability
5. **Consistent spacing** - use design tokens
6. **Sticky elements** - keep navigation accessible
7. **Scroll behavior** - consider overflow on long content

## Common patterns

### Full-height layout

\`\`\`tsx
<div className="min-h-screen flex flex-col">
  <header className="flex-shrink-0">Header</header>
  <main className="flex-1">Content</main>
  <footer className="flex-shrink-0">Footer</footer>
</div>
\`\`\`

### Centered content

\`\`\`tsx
<div className="min-h-screen flex items-center justify-center">
  <div className="max-w-md w-full p-6">
    <Card>Centered content</Card>
  </div>
</div>
\`\`\`

## Next steps

- [Navigation](./navigation.md) - sidebar and navigation
- [Styling](./styling.md) - responsive styling
