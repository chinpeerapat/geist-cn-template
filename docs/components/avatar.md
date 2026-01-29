# Avatar

User or team profile image with fallback support and letter initials.

## Import

\`\`\`tsx
import { Avatar } from '@vercel/geistcn/components/avatar';
\`\`\`

## Props

- `size` - Avatar size in pixels (default: `80`)
- `username` - Username for fetching avatar from API
- `teamId` - Team ID for fetching team avatar
- `uid` - User ID for direct avatar lookup
- `hash` - SHA hash (40 chars) for avatar lookup
- `url` - Custom avatar URL (overrides username/teamId/uid)
- `src` - Direct image source URL
- `title` - Alt text (auto-generated from username if not provided)
- `placeholder` - Show placeholder avatar without image
- `letter` - Display letter initials overlay
- `letterStyles` - Custom styles for letter display
- `mask` - Apply circular mask (default: `true`)
- `className` - Custom CSS class for wrapper
- `imageClassName` - Custom CSS class for image
- `priority` - Next.js image priority loading
- `lazy` - Lazy load image (default: `false`)
- `ariaHidden` - Hide from screen readers
- `onLoadingComplete` - Callback when image loads
- `onError` - Callback on image error

## Usage

\`\`\`tsx
<Avatar username="vercel" size={40} />

<Avatar teamId="team_abc123" size={60} />

<Avatar uid="user_xyz789" size={80} />

<Avatar
  url="https://example.com/avatar.jpg"
  title="Custom Avatar"
  size={100}
/>

<Avatar
  letter="AB"
  size={40}
  placeholder
/>

<Avatar
  hash="a1b2c3d4e5f6..."
  size={50}
  mask={false}
/>
\`\`\`

## Notes

- Automatically fetches avatars from `/api/www/avatar` endpoint
- Supports blur placeholder with hash prop
- Letter initials displayed over image when provided
- Falls back gracefully on image load errors
- Retina support: requests 2x size for sharper images
