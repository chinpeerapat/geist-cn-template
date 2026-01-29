# ThemeSwitcher

Radio button group for theme selection (system/light/dark).

## Import

\`\`\`tsx
import { ThemeSwitcher } from '@vercel/geistcn/components/theme-switcher';
\`\`\`

## Props

- `onThemeSwitch` - Callback when theme changes: `(theme: string) => void`
- `small` - Use small icon variants
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<ThemeSwitcher />

<ThemeSwitcher small />

<ThemeSwitcher
  onThemeSwitch={(theme) => console.log('Theme:', theme)}
/>
\`\`\`

## Notes

- Uses `useTheme()` hook from Geist core
- Three options: `'system'`, `'light'`, `'dark'`
- Icons: DeviceAlternate (system), Sun (light), Moon (dark)
- Renders as `<fieldset>` with radio inputs
- Client-side only (waits for hydration to prevent mismatches)
- Screen reader accessible with legend and labels
