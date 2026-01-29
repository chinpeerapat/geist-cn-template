# Text

Typography component with customizable styling (DEPRECATED).

## Import

\`\`\`tsx
import { Text } from '@vercel/geistcn/components/text';
\`\`\`

## Props

- `as` - Element type (default: `'p'`)
- `size` - Font size in pixels (default: `14`)
- `lineHeight` - Line height
- `weight` - Font weight
- `color` - Color token (default: `'gray-1000'`) or `'inherit'`
- `variant` - Preset style from Geist spec
- `transform` - Text transform: `'uppercase'` | `'lowercase'` | `'capitalize'`
- `align` - Text alignment: `'left'` | `'center'` | `'right'`
- `truncate` - Truncate text: `boolean` (single line) or `number` (lines)
- `wrap` - Allow text wrapping (default: `true`)
- `monospace` - Use monospace font (default: `false`)
- `className` - Custom CSS class
- `style` - Inline styles
- `htmlFor` - For label elements
- `dangerouslySetInnerHTML` - Set HTML (use with caution)

## Usage

\`\`\`tsx
<Text>Default text</Text>

<Text size={16} weight={600} color="gray-900">
  Large bold text
</Text>

<Text as="span" truncate>
  Very long text that will be truncated...
</Text>

<Text truncate={3}>
  Multi-line text that will be clamped to 3 lines...
</Text>

<Text monospace color="blue-700">
  Code snippet
</Text>

<Text variant="copy-14" color="gray-900">
  Using preset variant
</Text>
\`\`\`

## Notes

**DEPRECATED**: Replace with Tailwind text utilities. Use [Vercel Geist typography](https://vercel.com/geist/typography).

**Migration**: `<Text color="gray-900" variant="copy-14">` → `<p className="text-copy-14 text-gray-900">`

Codemod available: [instructions](https://github.com/vercel/front/pull/50434)

- Polymorphic via `as` prop
- Color uses CSS variables: `var(--ds-{color})`
- Truncation uses CSS clamp for multi-line
