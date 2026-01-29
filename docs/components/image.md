# Image

Theme-aware image wrapper around next/image with light/dark mode support.

## Import

\`\`\`tsx
import { Image } from '@vercel/geistcn/components/image';
\`\`\`

## Props

Extends `next/image` props except:

- `srcLight` - Light mode image source (required)
- `srcDark` - Dark mode image source (required)
- `alt` - Alt text (required)
- `onLoad` - Load callback with theme: `(theme?: 'dark' | 'light') => void`
- `onError` - Error callback with theme: `(theme?: 'dark' | 'light') => void`
- `layout` - Legacy layout: `'intrinsic'` | `'responsive'` | `'fill'`

## Usage

\`\`\`tsx
<Image
  srcLight="/images/logo-light.png"
  srcDark="/images/logo-dark.png"
  alt="Logo"
  width={200}
  height={100}
/>

<Image
  srcLight="/hero-light.jpg"
  srcDark="/hero-dark.jpg"
  alt="Hero"
  layout="responsive"
  width={1200}
  height={630}
/>

<Image
  srcLight="/icon.svg"
  srcDark="/icon.svg"
  alt="Icon"
  width={24}
  height={24}
  onLoad={(theme) => console.log(`Loaded ${theme} image`)}
/>
\`\`\`

## Notes

- Requires both `srcLight` and `srcDark` (can be identical)
- If sources match, renders single image; otherwise both (only one visible)
- Prevents hydration issues when switching themes
- Automatic Cloudinary loader for relative paths starting with `/`
- Supports blur placeholders via BlurBase64Context
- Legacy layout props converted to modern next/image API
- Images marked lazy by next/image, browser only loads visible one
