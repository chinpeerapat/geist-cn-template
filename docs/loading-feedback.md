# Loading & Feedback

Loading states, skeletons, spinners, toasts, and error handling.

## Skeleton loaders

### Basic skeleton

\`\`\`tsx
import { Skeleton } from '@vercel/geistcn/components/skeleton'

export function LoadingCard() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton width="60%" height={24} />
      <Skeleton width="100%" height={16} />
      <Skeleton width="100%" height={16} />
      <Skeleton width="80%" height={16} />
    </div>
  )
}
\`\`\`

### List skeleton

\`\`\`tsx
export function LoadingList() {
  return (
    <ul className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="flex items-center gap-3">
          <Skeleton width={40} height={40} circle />
          <div className="flex-1 space-y-2">
            <Skeleton width="30%" height={16} />
            <Skeleton width="50%" height={14} />
          </div>
        </li>
      ))}
    </ul>
  )
}
\`\`\`

### Table skeleton

\`\`\`tsx
export function LoadingTable() {
  return (
    <TableRoot>
      <Table>
        <TableBody>
          {Array.from({ length: 5 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell><Skeleton width="80%" /></TableCell>
              <TableCell><Skeleton width="60%" /></TableCell>
              <TableCell><Skeleton width="40%" /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  )
}
\`\`\`

## Suspense boundaries

Use React Suspense with skeleton fallbacks:

\`\`\`tsx
import { Suspense } from 'react'

export default function Page() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <AsyncContent />
    </Suspense>
  )
}
\`\`\`

## Spinner

### Basic spinner

\`\`\`tsx
import { Spinner } from '@vercel/geistcn/components/spinner'

export function LoadingState() {
  return (
    <div className="flex justify-center py-8">
      <Spinner />
    </div>
  )
}
\`\`\`

### Inline spinner

\`\`\`tsx
export function InlineLoading() {
  return (
    <div className="flex items-center gap-2">
      <Spinner size={16} />
      <span>Loading...</span>
    </div>
  )
}
\`\`\`

## Loading dots

\`\`\`tsx
import { LoadingDots } from '@vercel/geistcn/components/loading-dots'

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <span>Typing</span>
      <LoadingDots />
    </div>
  )
}
\`\`\`

## Button loading states

\`\`\`tsx
'use client'
import { Button } from '@vercel/geistcn/components/button'
import { useState } from 'react'

export function AsyncButton() {
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    await performAction()
    setLoading(false)
  }

  return (
    <Button onClick={handleClick} loading={loading}>
      Submit
    </Button>
  )
}
\`\`\`

## Toast notifications

### Success toast

\`\`\`tsx
'use client'
import { useToasts } from '@vercel/geistcn/components/toast'
import { Button } from '@vercel/geistcn/components/button'

export function SuccessButton() {
  const toast = useToasts()

  function handleClick() {
    toast.success({ text: 'Operation completed successfully!' })
  }

  return <Button onClick={handleClick}>Complete</Button>
}
\`\`\`

### Error toast

\`\`\`tsx
export function ErrorButton() {
  const toast = useToasts()

  async function handleClick() {
    try {
      await dangerousOperation()
    } catch (error) {
      toast.error({ text: error.message })
    }
  }

  return <Button onClick={handleClick}>Try Action</Button>
}
\`\`\`

### Toast with action

\`\`\`tsx
export function UndoableAction() {
  const toast = useToasts()

  function handleDelete(id: string) {
    deleteItem(id)
    
    toast.message({
      text: 'Item deleted',
      actions: [
        {
          label: 'Undo',
          onClick: () => restoreItem(id),
        },
      ],
    })
  }

  return <Button onClick={() => handleDelete('123')}>Delete</Button>
}
\`\`\`

### Custom toast content

\`\`\`tsx
export function CustomToast() {
  const toast = useToasts()

  function showCustomToast() {
    toast.message({
      text: (
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Upload Complete</p>
          <p className="text-sm">3 files uploaded successfully</p>
        </div>
      ),
    })
  }

  return <Button onClick={showCustomToast}>Upload</Button>
}
\`\`\`

## Error states

### Error component

\`\`\`tsx
import { Error } from '@vercel/geistcn/components/error'

export function ErrorDisplay({ error }) {
  return (
    <Error>
      <Error.Title>Something went wrong</Error.Title>
      <Error.Message>{error.message}</Error.Message>
    </Error>
  )
}
\`\`\`

### Error card

\`\`\`tsx
import { ErrorCard } from '@vercel/geistcn/components/error-card'

export function ErrorState({ error, onRetry }) {
  return (
    <ErrorCard
      title="Failed to load data"
      description={error.message}
      action={
        <Button onClick={onRetry}>Try Again</Button>
      }
    />
  )
}
\`\`\`

### Input errors

\`\`\`tsx
import { Input } from '@vercel/geistcn/components/input'

export function ValidatedInput({ value, onChange, error }) {
  return (
    <Input
      label="Email"
      value={value}
      onChange={onChange}
      error={error}
      type={error ? 'error' : 'default'}
    />
  )
}
\`\`\`

## Loading overlay

\`\`\`tsx
export function LoadingOverlay({ isLoading, children }) {
  return (
    <div className="relative">
      {children}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
          <Spinner />
        </div>
      )}
    </div>
  )
}
\`\`\`

## Progress indicator

\`\`\`tsx
export function ProgressBar({ progress }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="bg-blue-700 h-2 rounded-full transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
\`\`\`

## Feedback component

\`\`\`tsx
import { Feedback } from '@vercel/geistcn/components/feedback'

export function FeedbackWidget() {
  return (
    <Feedback>
      Was this helpful?
    </Feedback>
  )
}
\`\`\`

## Best practices

1. **Show immediate feedback** - don't leave users wondering
2. **Use skeletons for predictable layouts** - maintain layout stability
3. **Disable during loading** - prevent duplicate submissions
4. **Show specific errors** - tell users what went wrong
5. **Provide recovery actions** - retry buttons, undo options
6. **Keep toasts brief** - 3-5 seconds for info, longer for errors
7. **Position toasts consistently** - usually top-right or bottom-center

## Common patterns

### Async form submission

\`\`\`tsx
'use client'
import { useState } from 'react'
import { useToasts } from '@vercel/geistcn/components/toast'

export function AsyncForm() {
  const [loading, setLoading] = useState(false)
  const toast = useToasts()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    
    try {
      await submitForm()
      toast.success({ text: 'Saved!' })
    } catch (error) {
      toast.error({ text: 'Failed to save' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input disabled={loading} />
      <Button type="submit" loading={loading}>
        Save
      </Button>
    </form>
  )
}
\`\`\`

### Data fetching with Suspense

\`\`\`tsx
import { Suspense } from 'react'

export default function Page() {
  return (
    <div>
      <h1>My Page</h1>
      <Suspense fallback={<LoadingSkeleton />}>
        <DataList />
      </Suspense>
    </div>
  )
}
\`\`\`

### Optimistic updates with rollback

\`\`\`tsx
'use client'
import { useToasts } from '@vercel/geistcn/components/toast'
import { useState } from 'react'

export function OptimisticUpdate({ item }) {
  const [deleted, setDeleted] = useState(false)
  const toast = useToasts()

  async function handleDelete() {
    setDeleted(true)
    
    try {
      await deleteItem(item.id)
      toast.success({ text: 'Deleted' })
    } catch (error) {
      setDeleted(false)
      toast.error({ text: 'Failed to delete' })
    }
  }

  if (deleted) return null

  return (
    <div>
      <p>{item.name}</p>
      <Button onClick={handleDelete}>Delete</Button>
    </div>
  )
}
\`\`\`

## Next steps

- [Forms](./forms.md) - form validation and feedback
- [Data display](./data-display.md) - data presentation
- [Overlays](./overlays.md) - loading modals
