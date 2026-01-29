# Theme

Configure themes, dark mode, and theme switching.

## GeistProvider

Wrap your app with `GeistProvider` to enable theming:

\`\`\`tsx
// app/layout.tsx
import { GeistProvider } from '@vercel/geistcn/core/provider'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GeistProvider>{children}</GeistProvider>
      </body>
    </html>
  )
}
\`\`\`

## Set default theme

\`\`\`tsx
<GeistProvider theme={{ type: 'dark' }}>
  {children}
</GeistProvider>
\`\`\`

Options:
- `'light'` - force light mode
- `'dark'` - force dark mode
- `'auto'` - use system preference (default)

## Theme switcher

Add a theme toggle button:

\`\`\`tsx
import { ThemeSwitcher } from '@vercel/geistcn/components/theme-switcher'

export function Header() {
  return (
    <header>
      <h1>My App</h1>
      <ThemeSwitcher />
    </header>
  )
}
\`\`\`

## Custom theme variables

Override design tokens in your CSS:

\`\`\`css
/* app/globals.css */
:root {
  --ds-blue-700: oklch(0.6 0.25 250);
  --geist-radius: 8px;
  --geist-gap: 20px;
}

.dark-theme {
  --ds-blue-700: oklch(0.7 0.2 240);
  --ds-background-100: oklch(0.15 0 0);
}
\`\`\`

## Theme-aware Tailwind classes

Use theme variants in Tailwind:

\`\`\`tsx
<div className="bg-white light-theme:shadow-md dark-theme:bg-gray-900 dark-theme:border dark-theme:border-gray-800">
  Content adapts to theme
</div>
\`\`\`

## Persist theme preference

GeistProvider automatically persists the theme:

\`\`\`tsx
<GeistProvider storageKey="my-app-theme">
  {children}
</GeistProvider>
\`\`\`

The theme preference is saved to `localStorage`.

## Read current theme

Use context to read the current theme:

\`\`\`tsx
'use client'
import { useTheme } from '@vercel/geistcn/core/use-theme'

export function ThemeDisplay() {
  const { theme } = useTheme()
  
  return <p>Current theme: {theme}</p>
}
\`\`\`

## Toggle theme programmatically

\`\`\`tsx
'use client'
import { useTheme } from '@vercel/geistcn/core/use-theme'
import { Button } from '@vercel/geistcn/components/button'

export function CustomThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  function toggle() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }
  
  return <Button onClick={toggle}>Toggle Theme</Button>
}
\`\`\`

## CSS custom properties

GeistCN themes use CSS custom properties that automatically update:

\`\`\`tsx
// This color changes with theme
<div style={{ color: 'var(--ds-gray-1000)' }}>
  Text color adapts to theme
</div>
\`\`\`

## Next.js app directory setup

\`\`\`tsx
// app/layout.tsx
import '@vercel/geistcn/styles.css'
import { GeistProvider } from '@vercel/geistcn/core/provider'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GeistProvider theme={{ type: 'auto' }}>
          {children}
        </GeistProvider>
      </body>
    </html>
  )
}
\`\`\`

Note: `suppressHydrationWarning` prevents warnings when theme is applied client-side.

## Best practices

1. **Use `auto` by default** - respect user's system preference
2. **Persist choice** - remember user's theme selection
3. **Avoid flash** - apply theme before render
4. **Test both themes** - ensure components work in light and dark
5. **Use design tokens** - reference CSS variables for automatic theming

## Next steps

- [Styling](./styling.md) - theme-aware styling
- [Tokens](./tokens.md) - design token reference
