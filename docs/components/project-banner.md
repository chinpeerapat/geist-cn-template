# ProjectBanner

Full-width banner component for project-level notifications with call-to-action.

## Import

\`\`\`tsx
import { ProjectBanner } from '@vercel/geistcn/components/project-banner';
\`\`\`

## Props

- `variant` - Color scheme (default: `'gray'`):
  - `'gray'` | `'warning'` | `'error'` | `'success'`
- `icon` - Icon element to display
- `label` - Text or React node for message
- `callToAction` - Optional action (one of):
  - `{ label: string; onClick: () => void }` - Button action
  - `{ label: string; href: string }` - Link action

## Usage

\`\`\`tsx
<ProjectBanner
  variant="warning"
  icon={<WarningIcon />}
  label="Your trial expires in 3 days"
  callToAction={{ label: 'Upgrade', href: '/upgrade' }}
/>

<ProjectBanner
  variant="error"
  icon={<ErrorIcon />}
  label="Build failed"
  callToAction={{ label: 'View Logs', onClick: () => openLogs() }}
/>

<ProjectBanner
  variant="success"
  icon={<CheckIcon />}
  label="Deployment successful"
/>
\`\`\`

## Notes

- Fixed z-index (z-30) for consistent layering
- Responsive layout: stacks on mobile, horizontal on desktop
- Variant determines text, background, and border colors
- Uses ProjectBannerLink component for call-to-action
- Min height: 40px
