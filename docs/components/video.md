# Video

Video player with custom controls and lazy loading.

## Import

\`\`\`tsx
import { Video } from '@vercel/geistcn/components/video';
\`\`\`

## Props

- `src` - Video source URL (required)
- `width` - Video width in pixels (required)
- `height` - Video height in pixels (required)
- `lazy` - Lazy load video (default: `true`)
- `controls` - Show custom controls (default: `true`)
- `loop` - Loop video up to 3 times (default: `true`)
- `autoPlay` - Auto-play video (default: respects prefers-reduced-motion)
- `muted` - Mute audio (default: `true`)
- `playsInline` - Play inline on mobile (default: `true`)
- `borderRadius` - Apply border radius
- `oversize` - Allow oversize layout for width > 750px (default: `true`)
- `margin` - Margin in pixels (default: `40`)
- `maxWidth` - Max width constraint
- `preload` - Preload strategy (default: `'auto'`)
- `onPlay` - Callback when video starts: `(src: string) => void`

## Usage

\`\`\`tsx
<Video src="/video.mp4" width={800} height={450} />

// No auto-play
<Video
  src="/video.mp4"
  width={600}
  height={400}
  autoPlay={false}
  loop={false}
/>

// With border radius and custom margin
<Video
  src="/demo.mp4"
  width={1200}
  height={675}
  borderRadius
  margin={20}
/>

// Track play events
<Video
  src="/video.mp4"
  width={800}
  height={450}
  onPlay={(src) => console.log('Playing:', src)}
/>
\`\`\`

## Notes

- Lazy loads when in viewport (20% margin with IntersectionObserver)
- Custom controls include: play/pause, progress bar, timestamps
- Auto-optimizes Vercel asset URLs with `/vc_auto/`
- Progress bar draggable for seeking
- Controls auto-hide after 3s of no mouse movement
- Loops up to 3 times if `loop={true}`, then pauses
- Click video to play/pause
- Respects `prefers-reduced-motion` for autoplay default
- Uses Framer Motion for viewport detection
