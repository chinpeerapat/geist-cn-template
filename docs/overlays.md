# Overlays

Modal dialogs, drawers, sheets, tooltips, and popover patterns.

## Modal dialog

### Basic modal

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Button } from '@vercel/geistcn/components/button'
import { useState } from 'react'

export function BasicModal() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <Modal.Title>Modal Title</Modal.Title>
        <Modal.Body>
          <Modal.P>This is the modal content.</Modal.P>
        </Modal.Body>
        <Modal.Actions>
          <Modal.Action passive onClick={() => setIsOpen(false)}>
            Cancel
          </Modal.Action>
          <Modal.Action onClick={() => setIsOpen(false)}>
            Confirm
          </Modal.Action>
        </Modal.Actions>
      </Modal>
    </>
  )
}
\`\`\`

### Confirmation dialog

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Button } from '@vercel/geistcn/components/button'
import { useState } from 'react'

export function DeleteConfirmation({ onDelete }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleDelete() {
    await onDelete()
    setIsOpen(false)
  }

  return (
    <>
      <Button variant="error" onClick={() => setIsOpen(true)}>
        Delete
      </Button>

      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <Modal.Title>Confirm Deletion</Modal.Title>
        <Modal.Body>
          <Modal.P>
            Are you sure you want to delete this item? This action cannot be undone.
          </Modal.P>
        </Modal.Body>
        <Modal.Actions>
          <Modal.Action passive onClick={() => setIsOpen(false)}>
            Cancel
          </Modal.Action>
          <Modal.Action onClick={handleDelete}>
            Delete
          </Modal.Action>
        </Modal.Actions>
      </Modal>
    </>
  )
}
\`\`\`

### Form modal

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Input } from '@vercel/geistcn/components/input'
import { Button } from '@vercel/geistcn/components/button'
import { useState } from 'react'

export function FormModal({ open, onOpenChange }) {
  const [name, setName] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log({ name })
    onOpenChange(false)
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <Modal.Title>Create Item</Modal.Title>
      <form onSubmit={handleSubmit}>
        <Modal.Body>
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Modal.Body>
        <Modal.ButtonActions>
          <Modal.Action type="button" passive onClick={() => onOpenChange(false)}>
            Cancel
          </Modal.Action>
          <Modal.Action type="submit">
            Create
          </Modal.Action>
        </Modal.ButtonActions>
      </form>
    </Modal>
  )
}
\`\`\`

## Radix Dialog

For more control, use Radix UI Dialog directly:

\`\`\`tsx
'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { Button } from '@vercel/geistcn/components/button'
import { Cross } from '@vercel/geistcn/icons'

export function RadixDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Open</Button>
      </Dialog.Trigger>
      
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-background-100 p-6 rounded-lg shadow-lg max-w-md w-full">
          <Dialog.Title className="text-2xl font-semibold mb-4">
            Dialog Title
          </Dialog.Title>
          <Dialog.Description className="mb-4">
            Dialog content goes here.
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button variant="secondary">Close</Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
\`\`\`

## Drawer

Slide-out panel from the side:

\`\`\`tsx
'use client'
import { Drawer } from '@vercel/geistcn/components/drawer'
import { Button } from '@vercel/geistcn/components/button'

export function SideDrawer() {
  return (
    <Drawer trigger={<Button>Open Drawer</Button>}>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Drawer Content</h2>
        <p>This appears from the side.</p>
      </div>
    </Drawer>
  )
}
\`\`\`

## Sheet

Similar to drawer but with more options:

\`\`\`tsx
import { Sheet } from '@vercel/geistcn/components/sheet'
import { Button } from '@vercel/geistcn/components/button'

export function BottomSheet() {
  return (
    <Sheet trigger={<Button>Open Sheet</Button>} side="bottom">
      <div className="p-6">
        <h2>Bottom Sheet</h2>
        <p>Content</p>
      </div>
    </Sheet>
  )
}
\`\`\`

## Tooltip

Show contextual help on hover:

\`\`\`tsx
import { Tooltip } from '@vercel/geistcn/components/tooltip'
import { Button } from '@vercel/geistcn/components/button'

export function TooltipExample() {
  return (
    <Tooltip content="This is helpful information">
      <Button>Hover me</Button>
    </Tooltip>
  )
}
\`\`\`

### Tooltip with custom trigger

\`\`\`tsx
import { Tooltip } from '@vercel/geistcn/components/tooltip'
import { Info } from '@vercel/geistcn/icons'

export function InfoTooltip() {
  return (
    <Tooltip content="Additional details about this feature">
      <span className="inline-flex items-center cursor-help">
        <Info size={16} />
      </span>
    </Tooltip>
  )
}
\`\`\`

## Popover

For more complex content than tooltips:

\`\`\`tsx
'use client'
import * as Popover from '@radix-ui/react-popover'
import { Button } from '@vercel/geistcn/components/button'

export function PopoverExample() {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="secondary">Options</Button>
      </Popover.Trigger>
      
      <Popover.Portal>
        <Popover.Content
          className="bg-background-100 rounded-lg shadow-lg p-4 w-64 z-50"
          sideOffset={5}
        >
          <div className="space-y-2">
            <h3 className="font-semibold">Options</h3>
            <p className="text-sm text-gray-900">
              Select your preferred settings.
            </p>
          </div>
          <Popover.Arrow className="fill-background-100" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
\`\`\`

## Loading modal

Show loading state in modal:

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Spinner } from '@vercel/geistcn/components/spinner'
import { useState, useEffect } from 'react'

export function LoadingModal({ open, onOpenChange }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (open) {
      setLoading(true)
      fetchData().finally(() => setLoading(false))
    }
  }, [open])

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <Modal.Title>Loading</Modal.Title>
      <Modal.Body>
        {loading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : (
          <Modal.P>Content loaded!</Modal.P>
        )}
      </Modal.Body>
    </Modal>
  )
}
\`\`\`

## Best practices

1. **Close on escape** - all overlays should close with ESC key
2. **Focus management** - trap focus inside modal when open
3. **Backdrop click** - close modal when clicking outside (usually)
4. **Loading states** - show spinner for async operations
5. **Confirmation for destructive actions** - always confirm deletes
6. **Responsive** - adapt to mobile screens
7. **Accessible** - use proper ARIA attributes

## Common patterns

### Multi-step modal

\`\`\`tsx
'use client'
import { Modal } from '@vercel/geistcn/components/modal'
import { Button } from '@vercel/geistcn/components/button'
import { useState } from 'react'

export function MultiStepModal() {
  const [step, setStep] = useState(1)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Modal open={isOpen} onOpenChange={setIsOpen}>
      <Modal.Title>Step {step} of 3</Modal.Title>
      <Modal.Body>
        {step === 1 && <div>First step content</div>}
        {step === 2 && <div>Second step content</div>}
        {step === 3 && <div>Final step content</div>}
      </Modal.Body>
      <Modal.Actions>
        {step > 1 && (
          <Modal.Action passive onClick={() => setStep(step - 1)}>
            Back
          </Modal.Action>
        )}
        {step < 3 ? (
          <Modal.Action onClick={() => setStep(step + 1)}>
            Next
          </Modal.Action>
        ) : (
          <Modal.Action onClick={() => setIsOpen(false)}>
            Finish
          </Modal.Action>
        )}
      </Modal.Actions>
    </Modal>
  )
}
\`\`\`

## Next steps

- [Forms](./forms.md) - form patterns
- [Loading feedback](./loading-feedback.md) - loading states
- [Accessibility](./accessibility.md) - overlay accessibility
