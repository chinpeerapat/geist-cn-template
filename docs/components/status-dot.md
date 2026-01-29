# StatusDot

Colored dot indicator for deployment status.

## Import

\`\`\`tsx
import { StatusDot } from '@vercel/geistcn/components/status-dot';
\`\`\`

## Props

- `state` - Deployment status: `DeploymentStatus | null | undefined`
  - Valid states: `'QUEUED'` | `'BUILDING'` | `'READY'` | `'ERROR'` | `'CANCELED'` | `'DELETED'`
  - Legacy: `'INITIALIZING'` | `'UPLOADING'` | `'DEPLOYING'`
- `label` - Show text label with status (default: `false`)
- `titlePrefix` - Text prefix for title attribute (default: `'This deployment'`)
- `className` - Custom CSS class

## Usage

\`\`\`tsx
<StatusDot state="READY" />

<StatusDot state="BUILDING" label />

<StatusDot state="ERROR" titlePrefix="Your project" />

<StatusDot state="QUEUED" label className="my-dot" />
\`\`\`

## Notes

- Color coding:
  - Green: `READY`
  - Red: `ERROR`
  - Animated: `BUILDING`, `INITIALIZING`, `UPLOADING`, `DEPLOYING`
  - Gray: All other states
- Includes `aria-label` and `title` for accessibility
- Label displays sentence-cased state (e.g., "Queued")
