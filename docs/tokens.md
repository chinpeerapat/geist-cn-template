# Design Tokens

CSS custom properties (variables) for colors, spacing, typography, and more.

## Typography

Use these classes instead of font-size/line-height/letter-spacing/font-weight. DO NOT SET LATTER

### Headers

`text-heading-{72|64|56|48|40|32|24|20|16|14}`

- 72: Marketing heroes
- 32: Marketing subheadings, dashboard headings

### Labels

`text-label-{20|18|16|14|13|12}[-mono]`

- 20: Marketing
- 16: Titles (differentiate from regular)
- 14: Most common, menus
- 13: Secondary line, tabular for numbers
- 13-mono: Pairs with 14
- 12: Tertiary (comments, calendars)

### Copy

`text-copy-{24|20|18|16|14|13}[-mono]`

- 24/20: Marketing heroes
- 18: Marketing, quotes
- 16: Modals, spacious views
- 14: Most common
- 13: Secondary, space-constrained
- 13-mono: Inline code

## Content

- Title Case for titles & buttons
- Curly quotes not straight
- Tabular nums for comparisons: `font-variant-numeric: tabular-nums` or Geist Mono
- Ellipsis char not three periods

## Materials

Use `<Material>` instead of radii/fills/strokes/shadows.

`material-{base|small|medium|large|tooltip|menu|modal|fullscreen}`

- base: Most common
- small→large: Increasing elevation
- tooltip: Small floating elements
- menu: Higher elevation

## Colors

Scales: gray, blue, red, amber, green (100-1000)

### Backgrounds

- `bg-background-100`: Primary (default)
- `bg-background-200`: Subtle differentiation (use sparingly)

### Component States

- `bg-color-{100|200|300}`: Default/Hover/Active backgrounds
- `border-color-{400|500|600}`: Default/Hover/Active borders

### High Contrast

- `bg-color-{700|800}`: High contrast default/hover

### Text

- `text-color-900`: Secondary text/icons
- `text-color-1000`: Primary text/icons


## Additional Info

### Gray scale (100-1000)

\`\`\`css
--ds-gray-100   /* Lightest gray */
--ds-gray-200
--ds-gray-300
--ds-gray-400
--ds-gray-500
--ds-gray-600
--ds-gray-700
--ds-gray-800
--ds-gray-900
--ds-gray-1000  /* Darkest gray / near black */
\`\`\`

### Blue

\`\`\`css
--ds-blue-700   /* Primary blue */
--ds-blue-900   /* Dark mode primary blue */
\`\`\`

### Red

\`\`\`css
--ds-red-700    /* Error red */
\`\`\`

### Green

\`\`\`css
--ds-green-700  /* Success green */
\`\`\`

### Gray alpha (with transparency)

\`\`\`css
--ds-gray-alpha-100  /* Subtle transparent */
--ds-gray-alpha-200
--ds-gray-alpha-400  /* Medium transparent */
\`\`\`

### Usage

\`\`\`tsx
// In CSS
.element {
  color: var(--ds-gray-900);
  background: var(--ds-background-100);
  border-color: var(--ds-gray-alpha-200);
}

// In Tailwind
<div className="text-gray-900" />

// Inline
<div style={{ color: 'var(--ds-blue-700)' }} />
\`\`\`


## Border radius

\`\`\`css
--geist-radius: 6px
--geist-marketing-radius: 8px
\`\`\`

## Shadows

### Design system shadows

\`\`\`css
--ds-shadow-small          /* Subtle elevation */
--ds-shadow-medium         /* Medium elevation */
--ds-shadow-large          /* Large elevation */
--ds-shadow-menu           /* Menu/dropdown */
--ds-shadow-modal          /* Modal dialog */
--ds-focus-ring            /* Focus outline */
\`\`\`

### Usage

\`\`\`css
.card {
  box-shadow: var(--ds-shadow-small);
}

.button:focus-visible {
  box-shadow: var(--ds-focus-ring);
}
\`\`\`

## Layout

\`\`\`css
--geist-page-width: 1200px
--geist-page-margin: 24px
--header-height: 64px
\`\`\`

## Overriding tokens

\`\`\`css
/* globals.css */
:root {
  --geist-gap: 20px;
  --geist-radius: 8px;
}

.dark-theme {
  --ds-blue-700: oklch(0.7 0.2 240);
}
\`\`\`
