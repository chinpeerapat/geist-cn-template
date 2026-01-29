# Browser

Browser window mockup with address bar, controls, and macOS-style dots.

## Import

\`\`\`tsx
import { Browser } from '@vercel/geistcn/components/browser';
\`\`\`

## Props

- `address` - URL to display in address bar (required)
- `children` - Content to display inside browser window
- `className` - Custom CSS class
- Additional standard div props

## Usage

\`\`\`tsx
<Browser address="https://vercel.com">
  <img src="/screenshot.png" alt="Website preview" />
</Browser>

<Browser address="localhost:3000">
  <div className="p-4">
    <h1>Local Development</h1>
  </div>
</Browser>
\`\`\`

## Subcomponents

**BrowserHeader:**
\`\`\`tsx
<BrowserHeader text="https://example.com" hasCopyButton={false} />
\`\`\`

**BrowserAddressBar:**
\`\`\`tsx
<BrowserAddressBar text="https://example.com" hasCopyButton />
\`\`\`

## Notes

- Automatically displays macOS-style colored dots (red, yellow, green)
- Navigation controls (back, forward, refresh) shown on desktop only
- Address bar includes copy button by default
- URL automatically cleaned/normalized for display
- Responsive rounded corners using container queries
- Material design elevation styling
