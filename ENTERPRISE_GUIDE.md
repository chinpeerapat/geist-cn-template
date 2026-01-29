# Enterprise Guide: Geist CN Design System Template

A comprehensive guide for enterprise engineering teams to understand, customize, and extend this design system template for v0 compatibility.

## 1. Overview

This template provides a production-ready foundation for building design systems compatible with v0. It combines Next.js 16, React 19, Tailwind CSS 4, and the `@vercel/geistcn` package to deliver 57+ accessible UI components with consistent styling patterns. The architecture enables v0 to understand and generate code that seamlessly integrates with your design system through standardized `data-slot` attributes, variant APIs, and semantic color tokens.

## 2. Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Setup

```bash
# Clone the template
git clone <repository-url> my-design-system
cd my-design-system

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Verify Setup

Open `http://localhost:3000` and confirm:
1. The page renders without console errors
2. Theme switching works (if implemented)
3. Components display correct styling

## 3. Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Geist fonts
│   ├── providers.tsx       # GeistProvider wrapper (client component)
│   ├── globals.css         # Tailwind + @vercel/geistcn imports
│   └── page.tsx            # Entry page
├── components/
│   └── ui/                 # 57 UI components
│       ├── button.tsx      # CVA variant pattern example
│       ├── dialog.tsx      # Radix primitive wrapper example
│       ├── card.tsx        # Composition pattern example
│       └── ...
├── lib/
│   └── utils.ts            # cn() utility function
├── docs/                   # 17 guides + 87 component docs
│   ├── components/         # Per-component documentation
│   ├── accessibility.md
│   ├── forms.md
│   └── ...
├── next.config.mjs         # Build configuration
├── tailwind.config.ts      # Tailwind configuration
└── package.json
```

## 4. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                          │
│                                                                 │
│    app/layout.tsx    app/providers.tsx    Your Pages/Routes    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      COMPONENT LAYER                            │
│                                                                 │
│                    components/ui/*                              │
│                                                                 │
│   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐         │
│   │   Button    │   │   Dialog    │   │    Card     │         │
│   │  (CVA)      │   │  (Radix)    │   │ (Compose)   │         │
│   └─────────────┘   └─────────────┘   └─────────────┘         │
│                                                                 │
│         All components use: data-slot, cn(), variants          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FOUNDATION LAYER                           │
│                                                                 │
│   @vercel/geistcn    Radix UI    CVA    Tailwind CSS 4        │
│   (styles/tokens)   (primitives) (variants) (utilities)        │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Core Integration Points

### 5.1 Provider Setup

The `GeistProvider` must wrap your application to enable theming and design system context.

**`app/providers.tsx`**
```tsx
'use client'

import type React from 'react'
import { GeistProvider } from '@vercel/geistcn/core/provider'

export function Providers({ children }: { children: React.ReactNode }) {
  return <GeistProvider>{children}</GeistProvider>
}
```

**`app/layout.tsx`**
```tsx
import { Providers } from './providers'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased tailwind tailwind-preflight">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

### 5.2 Style Imports

**`app/globals.css`**
```css
@import '@vercel/geistcn/tailwind.css';
@import '@vercel/geistcn/styles.css';

/* Tell Tailwind to scan the geistcn package for class usage */
@source "../node_modules/@vercel/geistcn";
```

The `@source` directive ensures Tailwind includes classes used by `@vercel/geistcn` components in the build output.

### 5.3 Next.js Configuration

**`next.config.mjs`**
```js
const nextConfig = {
  transpilePackages: [
    '@vercel/geistcn',
    '@vercel/geist-test-utils',
    '@vercel/next-themes',
  ],
  experimental: {
    cssChunking: 'strict',
  },
  modularizeImports: {
    '@vercel/geistcn/components': {
      transform: '@vercel/geist/components/{{ kebabCase member }}',
      skipDefaultConversion: true,
    },
    '@vercel/geistcn/logos': {
      transform: '@vercel/geist/logos/{{ kebabCase member }}',
      skipDefaultConversion: true,
    },
  },
}

export default nextConfig
```

**Key configurations:**
- `transpilePackages`: Ensures ESM packages are compiled correctly
- `cssChunking: 'strict'`: Prevents CSS ordering issues
- `modularizeImports`: Enables tree-shaking for smaller bundles

## 6. Component Patterns

This template uses three primary patterns for building components. Understanding these patterns is essential for extending the design system.

### Pattern A: CVA Variants (Button)

The Class Variance Authority (CVA) pattern is used for components with multiple visual variants.

**`components/ui/button.tsx`**
```tsx
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Base styles applied to all variants
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

**Key concepts:**
- **`cva()`**: Defines base styles and variant mappings
- **`data-slot="button"`**: Identifies the component for v0
- **`cn()`**: Merges variant classes with custom className
- **`asChild`**: Enables composition via Radix Slot
- **Export `buttonVariants`**: Allows reuse in related components

### Pattern B: Radix Primitive Wrapper (Dialog)

This pattern wraps Radix UI primitives with consistent styling and accessibility.

**`components/ui/dialog.tsx`** (simplified)
```tsx
'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close data-slot="dialog-close" className="...">
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

// ... DialogHeader, DialogFooter, DialogTitle, DialogDescription

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
```

**Key concepts:**
- **`'use client'`**: Required for interactive Radix components
- **Thin wrappers**: Each primitive gets its own function with `data-slot`
- **Accessibility built-in**: Radix handles focus management, keyboard navigation, ARIA
- **Animation support**: Uses `data-[state=open/closed]` for CSS animations
- **`sr-only`**: Screen reader text for close button

### Pattern C: Simple Composition (Card)

This pattern creates compound components from basic HTML elements.

**`components/ui/card.tsx`**
```tsx
import * as React from 'react'
import { cn } from '@/lib/utils'

function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn('leading-none font-semibold', className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn('px-6', className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center px-6 [.border-t]:pt-6', className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

**Key concepts:**
- **No client directive**: Server component compatible (no interactivity)
- **`data-slot` on every part**: Enables v0 to identify card structure
- **Semantic tokens**: Uses `bg-card`, `text-card-foreground`, `text-muted-foreground`
- **Container queries**: `@container/card-header` for responsive internal layout
- **Parent selectors**: `[.border-b]:pb-6` responds to parent classes

## 7. The cn() Utility

The `cn()` function is the foundation for class merging throughout the template.

**`lib/utils.ts`**
```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**What it does:**
1. **`clsx`**: Handles conditional classes, arrays, and objects
2. **`twMerge`**: Resolves Tailwind conflicts (e.g., `p-4 p-2` → `p-2`)

**Usage examples:**
```tsx
// Conditional classes
cn('base-class', isActive && 'active-class')

// Override component defaults
<Button className={cn('w-full')} />  // Full width button

// Merge with variant output
cn(buttonVariants({ variant: 'outline' }), className)
```

**Why it matters for v0:** Ensures generated code can safely pass additional classes without breaking component styles.

## 8. Customizing for Your Brand

### Override Design Tokens

Add custom CSS variables in `globals.css` after the imports:

```css
@import '@vercel/geistcn/tailwind.css';
@import '@vercel/geistcn/styles.css';
@source "../node_modules/@vercel/geistcn";

/* Your brand customizations */
:root {
  --primary: 220 90% 56%;           /* Amazon blue */
  --primary-foreground: 0 0% 100%;
  --secondary: 35 100% 50%;         /* Amazon orange */
  --radius: 0.25rem;                /* Sharper corners */
}

.dark {
  --primary: 220 90% 66%;
  --secondary: 35 100% 60%;
}
```

### Add Custom Variants

Extend existing components with new variants:

```tsx
// components/ui/button.tsx
const buttonVariants = cva(
  "...",
  {
    variants: {
      variant: {
        // ... existing variants
        amazon: 'bg-[#FF9900] text-black hover:bg-[#FFB84D] font-bold',
      },
      // ... existing sizes
    },
  },
)
```

### Create New Components

Follow the established patterns:

```tsx
import { cn } from '@/lib/utils'

function Banner({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="banner"
      className={cn('bg-accent p-4 rounded-lg', className)}
      {...props}
    />
  )
}

export { Banner }
```

## 9. v0 Compatibility: Key Requirements

For v0 to understand and generate code for your components:

| Requirement | Purpose | Example |
|-------------|---------|---------|
| `data-slot` attribute | Component identification | `data-slot="button"` |
| Consistent prop interface | Predictable API | `variant`, `size`, `className`, `asChild` |
| Semantic color tokens | Theme compatibility | `bg-primary`, `text-muted-foreground` |
| `cn()` for class merging | Safe class overrides | `className={cn(base, className)}` |
| TypeScript props | Type-safe generation | `VariantProps<typeof buttonVariants>` |
| Exported variants | Reusable styling | `export { buttonVariants }` |

**The `data-slot` pattern:**
```tsx
// Every component and sub-component needs data-slot
<div data-slot="card">
  <div data-slot="card-header">
    <h3 data-slot="card-title">Title</h3>
  </div>
</div>
```

## 10. Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| Unstyled components | Missing CSS imports | Add `@import '@vercel/geistcn/styles.css'` to globals.css |
| Theme not working | Missing GeistProvider | Wrap app in `<Providers>` in layout.tsx |
| Hydration errors | Missing 'use client' | Add `'use client'` to interactive components |
| Classes not applied | Tailwind not scanning | Add `@source` directive for @vercel/geistcn |
| Build errors | Package not transpiled | Add to `transpilePackages` in next.config.mjs |
| Icon sizing issues | Missing size class | Icons default to `size-4`, override with `className="size-6"` |
| Dark mode not working | CSS variables missing | Ensure `:root` and `.dark` both define color tokens |

## 11. Reference Documentation

This template includes comprehensive documentation:

### Guides (`/docs/`)
- `accessibility.md` - ARIA patterns, keyboard navigation
- `forms.md` - Form components and validation
- `navigation.md` - Navigation patterns
- `overlays.md` - Dialogs, sheets, popovers
- `styling.md` - Tailwind patterns and theming
- `tokens.md` - Design token reference
- `common-mistakes.md` - Anti-patterns to avoid

### Component Reference (`/docs/components/`)
87 individual component documentation files covering props, usage examples, and accessibility considerations.

### Quick Reference

```tsx
// Import components
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog'

// Import utility
import { cn } from '@/lib/utils'

// Import variants for extension
import { buttonVariants } from '@/components/ui/button'
```

---

## Summary

This template provides enterprise teams with:

1. **57+ accessible components** ready for production
2. **Three proven patterns** (CVA, Radix, Composition) for consistency
3. **v0 compatibility** through `data-slot` and standardized APIs
4. **Customizable theming** via CSS variables
5. **Comprehensive documentation** for onboarding

For questions or issues, consult the `/docs/` folder or open an issue in the repository.
