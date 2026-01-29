# FileTree

Display file and folder structures with collapsible folders.

## Import

\`\`\`tsx
import { Tree, Folder, File } from '@vercel/geistcn/components/file-tree';
\`\`\`

## Components

- `Tree` - Root container for the file tree
- `Folder` - Collapsible folder with name
- `File` - File item with name

## Usage

\`\`\`tsx
<Tree>
  <Folder name="src" defaultOpen>
    <Folder name="components">
      <File name="Button.tsx" />
      <File name="Input.tsx" />
    </Folder>
    <Folder name="utils">
      <File name="helpers.ts" />
    </Folder>
    <File name="index.ts" />
  </Folder>
  <File name="package.json" />
  <File name="tsconfig.json" />
</Tree>
\`\`\`

## Props

### Tree

- `children` - Tree content (Folder and File components)

### Folder

- `name` - Folder name to display
- `defaultOpen` - Whether folder is expanded by default
- `children` - Folder contents (nested Folders and Files)

### File

- `name` - File name to display

## Notes

- Uses indentation context for proper nesting
- Folders can be collapsed/expanded
- Supports arbitrary nesting depth
