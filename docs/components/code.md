# Code

Syntax-highlighted code block with pre and code elements.

## Import

\`\`\`tsx
import { Code } from '@vercel/geistcn/components/code';
\`\`\`

## Props

- `syntax` - Language class name for syntax highlighting (required)
- `children` - Code content (required)
- `lite` - Use lighter styling (default: `false`)
- `style` - Custom inline styles

## Usage

\`\`\`tsx
<Code syntax="language-javascript">
  const hello = "world";
</Code>

<Code syntax="language-typescript" lite>
  {`function greet(name: string) {
    return \`Hello, \${name}!\`;
  }`}
</Code>

<Code syntax="language-bash">
  npm install @vercel/geistcn
</Code>

<Code
  syntax="language-python"
  style={{ maxHeight: '300px', overflow: 'auto' }}
>
  {pythonCode}
</Code>
\`\`\`

## Notes

- Renders semantic `<pre><code>` structure
- Syntax class applied to pre element for styling
- Uses syntax-theme CSS module for color scheme
- Lite variant provides alternative styling
- No client-side highlighting - expects pre-rendered or server-rendered syntax
