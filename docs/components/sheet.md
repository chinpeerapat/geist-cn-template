# Sheet

Slide-in panel component based on shadcn/ui (Radix Dialog).

## Import

\`\`\`tsx
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose
} from '@vercel/geistcn/components/sheet';
\`\`\`

## Components

- `Sheet` - Root component (Radix Dialog.Root)
- `SheetTrigger` - Trigger button
- `SheetContent` - Panel content with animation
- `SheetHeader` - Header section
- `SheetFooter` - Footer section
- `SheetTitle` - Title element
- `SheetDescription` - Description element
- `SheetClose` - Close button
- `SheetOverlay` - Backdrop overlay
- `SheetPortal` - Portal container

## Props

### SheetContent

- `side` - Panel side: `'top'` | `'right'` | `'bottom'` | `'left'` (default: `'right'`)
- `noOverlay` - Disable backdrop overlay
- Standard Radix Dialog.Content props

## Usage

\`\`\`tsx
<Sheet>
  <SheetTrigger asChild>
    <Button>Open Panel</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Settings</SheetTitle>
      <SheetDescription>
        Configure your preferences
      </SheetDescription>
    </SheetHeader>
    <div>Content here</div>
    <SheetFooter>
      <SheetClose asChild>
        <Button>Close</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
\`\`\`

## Notes

- Based on shadcn/ui Sheet component with modifications
- z-index 100 to stay above tabs bar
- No border styles (dialogs use shadow borders)
- Smooth animations (200ms duration)
- Right side default for consistency
- Custom overlay with backdrop blur available
