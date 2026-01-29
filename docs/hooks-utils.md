# Hooks & Utilities

Common hooks and utility functions.

## Hooks

### useToasts

Show toast notifications:

\`\`\`tsx
'use client'
import { useToasts } from '@vercel/geistcn/components/toast'

export function MyComponent() {
  const toast = useToasts()

  function showSuccess() {
    toast.success({ text: 'Success!' })
  }

  function showError() {
    toast.error({ text: 'Error occurred' })
  }

  function showMessage() {
    toast.message({ text: 'Info message' })
  }

  return <Button onClick={showSuccess}>Show Toast</Button>
}
\`\`\`

### useMediaQuery

Detect viewport size:

\`\`\`tsx
'use client'
import { useMediaQuery } from '@vercel/geistcn/utils/use-media-query'

export function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
  const isDesktop = useMediaQuery('(min-width: 1025px)')

  return isMobile ? <MobileView /> : <DesktopView />
}
\`\`\`

### useRadio

Manage radio group state:

\`\`\`tsx
'use client'
import { Radio, RadioGroup, useRadio } from '@vercel/geistcn/components/radio-group'

export function RadioForm() {
  const { state, setState } = useRadio('option1')

  return (
    <RadioGroup value={state} onChange={setState}>
      <Radio value="option1">Option 1</Radio>
      <Radio value="option2">Option 2</Radio>
    </RadioGroup>
  )
}
\`\`\`

### useCollapse

Control collapsible content:

\`\`\`tsx
'use client'
import { Collapse, useCollapse } from '@vercel/geistcn/components/collapse'

export function CollapsibleSection() {
  const { open, setOpen, bindings } = useCollapse(false)

  return (
    <>
      <Button onClick={() => setOpen(!open)}>
        Toggle
      </Button>
      <Collapse {...bindings}>
        <div>Collapsible content</div>
      </Collapse>
    </>
  )
}
\`\`\`

### useMenu

Control menu state:

\`\`\`tsx
'use client'
import { Menu, useMenu } from '@vercel/geistcn/components/menu'

export function CustomMenu() {
  const { isOpen, setIsOpen } = useMenu()

  return (
    <Menu open={isOpen} onOpenChange={setIsOpen}>
      {/* Menu items */}
    </Menu>
  )
}
\`\`\`

### useCommandMenu

Control command menu:

\`\`\`tsx
'use client'
import { useCommandMenu } from '@vercel/geistcn/components/command-menu'
import { useEffect } from 'react'

export function useCommandMenuShortcut() {
  const { setIsOpen } = useCommandMenu()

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
}
\`\`\`

## Utility functions

### cn

Merge class names with Tailwind conflict resolution:

\`\`\`tsx
import { cn } from '@vercel/geistcn/utils/cn'

export function MyComponent({ className, active }) {
  return (
    <div className={cn(
      'base-class p-4',
      active && 'bg-blue-500',
      className
    )}>
      Content
    </div>
  )
}
\`\`\`

### forwardRef

Enhanced forwardRef utility:

\`\`\`tsx
import { forwardRef } from '@vercel/geistcn/utils/forward-ref'

export const CustomButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <button
      ref={ref}
      className={cn('custom-styles', className)}
      {...props}
    />
  )
)
\`\`\`

### Unit conversion

\`\`\`tsx
import { toEm, toPixels } from '@vercel/geistcn/utils'

const emValue = toEm(16) // 1em
const pxValue = toPixels(1) // 16px
\`\`\`

## Custom hook patterns

### useDebounce

\`\`\`tsx
'use client'
import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}
\`\`\`

### useLocalStorage

\`\`\`tsx
'use client'
import { useState, useEffect } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue
    
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  })

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}
\`\`\`

### useOnClickOutside

\`\`\`tsx
'use client'
import { useEffect, RefObject } from 'react'

export function useOnClickOutside(
  ref: RefObject<HTMLElement>,
  handler: (event: MouseEvent | TouchEvent) => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return
      }
      handler(event)
    }

    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)

    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}
\`\`\`

## Patterns from vercel-docs

### useRootlessPathname

Remove root params from pathname:

\`\`\`tsx
'use client'
import { usePathname } from 'next/navigation'

export function useRootlessPathname() {
  const pathname = usePathname()
  
  // Remove root flags code: /rf_abc123/docs -> /docs
  return pathname.replace(/^\/[^/]+/, '') || '/'
}
\`\`\`

### useIsDesktop

\`\`\`tsx
'use client'
import { useMediaQuery } from '@vercel/geistcn/utils/use-media-query'

export function useIsDesktop() {
  return useMediaQuery('(min-width: 961px)')
}
\`\`\`

## Best practices

1. **Custom hooks start with `use`** - follow React conventions
2. **Clean up effects** - return cleanup functions
3. **Memoize callbacks** - use `useCallback` for event handlers
4. **Memoize expensive calculations** - use `useMemo`
5. **Handle SSR** - check `typeof window !== 'undefined'`
6. **Type your hooks** - provide TypeScript types
7. **Extract common logic** - reuse hooks across components

## Next steps

- [Forms](./forms.md) - form hooks and patterns
- [Navigation](./navigation.md) - navigation hooks
- [TypeScript](./typescript.md) - type definitions
