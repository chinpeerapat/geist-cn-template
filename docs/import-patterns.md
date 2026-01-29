# Import Patterns

How to import components, icons, logos, and utilities from GeistCN.

## Component imports

\`\`\`tsx
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'
import { Card } from '@vercel/geistcn/components/card'
\`\`\`

Use this for smaller bundle sizes without Next.js optimization.

## Icon imports

Always use modular imports for icons:

\`\`\`tsx
import { ArrowRight, Check, X } from '@vercel/geistcn/icons'
\`\`\`

Icons support these props:
\`\`\`tsx
<ArrowRight size={24} />
<Check color="var(--ds-green-700)" />
<X className="text-red-500" />
\`\`\`

## Logo imports

\`\`\`tsx
import { VercelLogo, NextjsLogo, TurboLogo } from '@vercel/geistcn/logos'
\`\`\`

Logos have `height` and `width` props:
\`\`\`tsx
<VercelLogo height={32} />
<NextjsLogo height={24} width={120} />
\`\`\`

## Provider imports

\`\`\`tsx
import { GeistProvider } from '@vercel/geistcn/core/provider'
\`\`\`

## Style imports

\`\`\`tsx
// Base styles (required)
import '@vercel/geistcn/styles.css'

// Tailwind v4 config (optional)
import '@vercel/geistcn/tailwind.css'

// Design system styles (optional)
import '@vercel/geistcn/styles/design-system.css'
\`\`\`

Always import styles in your root layout file.

## Utility imports

\`\`\`tsx
// Class name utility (clsx + tailwind-merge)
import { cn } from '@vercel/geistcn/utils/cn'

// Media query hook
import { useMediaQuery } from '@vercel/geistcn/utils/use-media-query'

// Forward ref utility
import { forwardRef } from '@vercel/geistcn/utils/forward-ref'
\`\`\`

## Type imports

\`\`\`tsx
import type { ButtonProps } from '@vercel/geistcn/types'
import type { InputProps } from '@vercel/geistcn/types'
\`\`\`

Or import from component files:
\`\`\`tsx
import type { ButtonProps } from '@vercel/geistcn/components/button'
\`\`\`

## Hook imports

\`\`\`tsx
import { useToasts } from '@vercel/geistcn/components/toast'
import { useRadio } from '@vercel/geistcn/components/radio-group'
import { useMenu } from '@vercel/geistcn/components/menu'
import { useCommandMenu } from '@vercel/geistcn/components/command-menu'
import { useCollapse } from '@vercel/geistcn/components/collapse'
\`\`\`

## Config imports

\`\`\`tsx
// Tailwind config (for extending)
import geistConfig from '@vercel/geistcn/config/tailwindcss'
import geistPlugins from '@vercel/geistcn/config/tailwindcss-plugins'

// PostCSS config
import postcssConfig from '@vercel/geistcn/config/postcss'
\`\`\`


## Import tips

- Use modular imports always
- Import styles only once in root layout
- Import hooks from their component paths
- Use type imports for props to avoid runtime bloat
