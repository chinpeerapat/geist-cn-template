# CodeBlock

Feature-rich code block with copy button, filename, tabs, and v0 integration.

## Import

\`\`\`tsx
import { Wrapper as CodeBlock, FileIcon } from '@vercel/geistcn/components/code-block';
\`\`\`

## Props

- `children` - Code content (required)
- `textToCopy` - Text for copy button (defaults to children content)
- `filename` - Display filename in header
- `fileType` - Language/file type for icon (auto-detected from filename)
- `tabs` - Tab switcher configuration object
- `switcher` - Additional switcher configuration
- `custom` - Apply custom styling (default: `false`)
- `hideLineNumbers` - Hide line numbers (default: `false`)
- `as` - Wrapper element: `'div'` | `'aside'` | `'section'` (default: `'div'`)
- `className` - Custom CSS class
- `aria-label` - Accessibility label
- `trackCopy` - Callback when copy is triggered
- `v0` - v0 integration: `'ask'` | `'build'`

## Usage

\`\`\`tsx
<CodeBlock textToCopy={code}>
  <pre>{code}</pre>
</CodeBlock>

<CodeBlock
  filename="config.json"
  textToCopy={jsonCode}
>
  <pre>{jsonCode}</pre>
</CodeBlock>

<CodeBlock
  filename="app.tsx"
  fileType="tsx"
  tabs={{
    options: [
      { label: 'TypeScript', value: 'ts' },
      { label: 'JavaScript', value: 'js' }
    ],
    selected: 'ts',
    onChange: handleTabChange
  }}
  textToCopy={code}
>
  <pre>{code}</pre>
</CodeBlock>

<CodeBlock
  textToCopy={code}
  v0="build"
  trackCopy={() => analytics.track('code_copied')}
>
  <pre>{code}</pre>
</CodeBlock>
\`\`\`

## FileIcon Component

\`\`\`tsx
<FileIcon lang="tsx" />
<FileIcon lang="python" />
<FileIcon lang="bash" />
\`\`\`

Supports: tsx, ts, typescript, js, javascript, jsx, json, python, bash, shell, svelte, vue, astro, lua, tailwind, next

## Notes

- Automatically extracts code from children for copy functionality
- Copy button shows check icon for 1.4s after copying
- Tabs shown inline if ≤4 options, otherwise in dropdown switcher
- File type auto-detected from filename (e.g., `tailwind.config.js` → tailwind icon)
- v0 integration adds footer with "Ask v0" or "Build with v0" buttons
- Uses screen reader announcements for copy confirmations
- Floating copy button when no filename/tabs present
