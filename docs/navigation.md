# Navigation

Sidebar, breadcrumbs, tabs, menus, and navigation patterns.

## Sidebar navigation

### Basic sidebar

\`\`\`tsx
import {
  Sidebar,
  SidebarLink,
  SidebarSection,
} from '@vercel/geistcn/components/sidebar'
import { Home, Settings, Users } from '@vercel/geistcn/icons'

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarSection>
        <SidebarLink href="/dashboard" icon={<Home />}>
          Dashboard
        </SidebarLink>
        <SidebarLink href="/users" icon={<Users />}>
          Users
        </SidebarLink>
        <SidebarLink href="/settings" icon={<Settings />}>
          Settings
        </SidebarLink>
      </SidebarSection>
    </Sidebar>
  )
}
\`\`\`

### Sidebar with collapsible sections

From vercel-docs pattern:

\`\`\`tsx
'use client'
import { useState, useMemo } from 'react'
import { Sidebar, SidebarSection } from '@vercel/geistcn/components/sidebar'

export function CollapsibleSidebar({ items, pathname }) {
  // Calculate initially open items based on current path
  const itemsToOpen = useMemo(() => {
    return collectOpenItems(items, pathname)
  }, [items, pathname])
  
  const [opened, setOpened] = useState<string[]>(itemsToOpen)
  
  function toggleItem(id: string) {
    setOpened((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }
  
  return (
    <Sidebar>
      {items.map((section) => (
        <SidebarSection
          key={section.id}
          title={section.title}
          open={opened.includes(section.id)}
          onToggle={() => toggleItem(section.id)}
        >
          {section.children.map((item) => (
            <SidebarLink
              key={item.href}
              href={item.href}
              active={pathname === item.href}
            >
              {item.title}
            </SidebarLink>
          ))}
        </SidebarSection>
      ))}
    </Sidebar>
  )
}
\`\`\`

## Breadcrumbs

\`\`\`tsx
import { Breadcrumbs } from '@vercel/geistcn/components/breadcrumbs'
import { Link } from '@vercel/geistcn/components/link'

export function PageBreadcrumbs() {
  return (
    <Breadcrumbs>
      <Link href="/">Home</Link>
      <Link href="/docs">Docs</Link>
      <Link href="/docs/components">Components</Link>
      <span>Button</span>
    </Breadcrumbs>
  )
}
\`\`\`

### Dynamic breadcrumbs

\`\`\`tsx
'use client'
import { Breadcrumbs } from '@vercel/geistcn/components/breadcrumbs'
import { Link } from '@vercel/geistcn/components/link'

export function DynamicBreadcrumbs({ segments }) {
  return (
    <Breadcrumbs>
      <Link href="/">Home</Link>
      {segments.map((segment, i) => {
        const isLast = i === segments.length - 1
        return isLast ? (
          <span key={segment.href}>{segment.label}</span>
        ) : (
          <Link key={segment.href} href={segment.href}>
            {segment.label}
          </Link>
        )
      })}
    </Breadcrumbs>
  )
}
\`\`\`

## Tabs

### Basic tabs

\`\`\`tsx
'use client'
import { Tabs } from '@vercel/geistcn/components/tabs'
import { useState } from 'react'

export function NavigationTabs() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <Tabs value={activeTab} onChange={setActiveTab}>
      <Tabs.Item value="overview">Overview</Tabs.Item>
      <Tabs.Item value="analytics">Analytics</Tabs.Item>
      <Tabs.Item value="settings">Settings</Tabs.Item>
    </Tabs>
  )
}
\`\`\`

### Tabs with router

\`\`\`tsx
'use client'
import { Tabs } from '@vercel/geistcn/components/tabs'
import { usePathname, useRouter } from 'next/navigation'

export function RouterTabs() {
  const pathname = usePathname()
  const router = useRouter()

  const tabs = [
    { label: 'Overview', value: '/dashboard' },
    { label: 'Analytics', value: '/dashboard/analytics' },
    { label: 'Settings', value: '/dashboard/settings' },
  ]

  return (
    <Tabs value={pathname} onChange={(value) => router.push(value)}>
      {tabs.map((tab) => (
        <Tabs.Item key={tab.value} value={tab.value}>
          {tab.label}
        </Tabs.Item>
      ))}
    </Tabs>
  )
}
\`\`\`

## Dropdown menu

\`\`\`tsx
'use client'
import { Menu, MenuItem, MenuDivider } from '@vercel/geistcn/components/menu'
import { Button } from '@vercel/geistcn/components/button'
import { Edit, Trash, Copy } from '@vercel/geistcn/icons'

export function ActionsMenu() {
  return (
    <Menu trigger={<Button>Actions</Button>}>
      <MenuItem onClick={() => console.log('Edit')}>
        <Edit size={16} />
        Edit
      </MenuItem>
      <MenuItem onClick={() => console.log('Duplicate')}>
        <Copy size={16} />
        Duplicate
      </MenuItem>
      <MenuDivider />
      <MenuItem onClick={() => console.log('Delete')} type="error">
        <Trash size={16} />
        Delete
      </MenuItem>
    </Menu>
  )
}
\`\`\`

## Dots menu

Three-dot menu for row actions:

\`\`\`tsx
import { DotsMenu } from '@vercel/geistcn/components/dots-menu'
import { Menu, MenuItem } from '@vercel/geistcn/components/menu'

export function RowActions() {
  return (
    <Menu trigger={<DotsMenu />}>
      <MenuItem>Edit</MenuItem>
      <MenuItem>Delete</MenuItem>
    </Menu>
  )
}
\`\`\`

## Context menu

Right-click menu:

\`\`\`tsx
import { ContextMenu } from '@vercel/geistcn/components/context-menu'

export function FileItem({ file }) {
  return (
    <ContextMenu
      items={[
        { label: 'Open', onClick: () => open(file) },
        { label: 'Rename', onClick: () => rename(file) },
        { type: 'divider' },
        { label: 'Delete', onClick: () => deleteFile(file), type: 'error' },
      ]}
    >
      <div className="file-item">{file.name}</div>
    </ContextMenu>
  )
}
\`\`\`

## Command menu

Global command palette:

\`\`\`tsx
'use client'
import { CommandMenu, useCommandMenu } from '@vercel/geistcn/components/command-menu'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function GlobalCommandMenu() {
  const { isOpen, setIsOpen } = useCommandMenu()
  const router = useRouter()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setIsOpen])

  const items = [
    {
      label: 'Home',
      value: 'home',
      onSelect: () => router.push('/'),
    },
    {
      label: 'Settings',
      value: 'settings',
      onSelect: () => router.push('/settings'),
    },
  ]

  return (
    <CommandMenu
      open={isOpen}
      onOpenChange={setIsOpen}
      items={items}
    />
  )
}
\`\`\`

## Skip navigation

For accessibility:

\`\`\`tsx
import { SkipNavLink, SkipNavContent } from '@vercel/geistcn/components/skip-nav'

export function Layout({ children }) {
  return (
    <>
      <SkipNavLink />
      <header>{/* Navigation */}</header>
      <main>
        <SkipNavContent />
        {children}
      </main>
    </>
  )
}
\`\`\`

## Mobile navigation

Responsive drawer pattern:

\`\`\`tsx
'use client'
import { Drawer } from '@vercel/geistcn/components/drawer'
import { Button } from '@vercel/geistcn/components/button'
import { Menu } from '@vercel/geistcn/icons'
import { useMediaQuery } from '@vercel/geistcn/utils/use-media-query'

export function Navigation() {
  const isMobile = useMediaQuery('(max-width: 768px)')

  if (isMobile) {
    return (
      <Drawer trigger={<Button svgOnly aria-label="Menu"><Menu /></Button>}>
        <NavigationItems />
      </Drawer>
    )
  }

  return <NavigationItems />
}
\`\`\`

## Sidebar context pattern

From vercel-docs:

\`\`\`tsx
'use client'
import { createContext, useContext, useState, useCallback } from 'react'

const SidebarContext = createContext<{
  expanded: boolean
  toggleExpansion: () => void
} | null>(null)

export function SidebarProvider({ children }) {
  const [expanded, setExpanded] = useState(true)
  
  const toggleExpansion = useCallback(() => {
    setExpanded((prev) => !prev)
  }, [])
  
  return (
    <SidebarContext.Provider value={{ expanded, toggleExpansion }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) throw new Error('useSidebar must be within SidebarProvider')
  return context
}
\`\`\`

## Best practices

1. **Highlight active items** - show current page in navigation
2. **Use icons** - add visual cues to navigation items
3. **Make interactive elements obvious** - use hover states
4. **Support keyboard navigation** - ensure tab order is logical
5. **Add skip links** - let users skip repetitive navigation
6. **Use semantic HTML** - `<nav>`, `<ul>`, `<li>` for menus
7. **Show breadcrumbs** - help users understand their location

## Common patterns

### Sidebar with header

\`\`\`tsx
<aside className="w-64 border-r">
  <div className="p-4 border-b">
    <h2>Navigation</h2>
  </div>
  <Sidebar />
</aside>
\`\`\`

### Sticky sidebar

\`\`\`tsx
<aside className="sticky top-0 h-screen overflow-y-auto">
  <Sidebar />
</aside>
\`\`\`

## Next steps

- [Overlays](./overlays.md) - modal and drawer patterns
- [Layouts](./layouts.md) - page layout structure
- [Accessibility](./accessibility.md) - navigation accessibility
