# Separator

Visual divider for separating content sections.

## Import

\`\`\`tsx
import { Separator } from '@vercel/geistcn/components/separator';
\`\`\`

## Props

- `orientation` - Direction: `'horizontal'` | `'vertical'` (default: `'horizontal'`)
- `decorative` - Whether the separator is decorative (default: `true`)
- Standard HTML div attributes

## Usage

\`\`\`tsx
// Horizontal separator (default)
<Separator />

// Vertical separator
<Separator orientation="vertical" />

// Non-decorative separator (announced by screen readers)
<Separator decorative={false} />

// With custom styling
<Separator className="my-4" />
\`\`\`

## Notes

- Built on Radix UI's Separator primitive
- Automatically sets appropriate ARIA attributes
- Decorative separators are hidden from screen readers
- Use `orientation="vertical"` for inline separators

## Example

\`\`\`tsx
<div className="space-y-4">
  <div>Section 1 content</div>
  <Separator />
  <div>Section 2 content</div>
</div>

// Inline vertical separator
<div className="flex items-center gap-4">
  <span>Item 1</span>
  <Separator orientation="vertical" className="h-4" />
  <span>Item 2</span>
</div>
\`\`\`
