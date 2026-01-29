# Forms

Form patterns with validation, fieldsets, and toast feedback.

## Basic form

\`\`\`tsx
'use client'
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'
import { useState } from 'react'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log({ name, email })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}
\`\`\`

## Form with validation

\`\`\`tsx
'use client'
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'
import { useToasts } from '@vercel/geistcn/components/toast'
import { useState } from 'react'

export function ValidatedForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const toast = useToasts()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    if (!email.includes('@')) {
      setError('Invalid email address')
      return
    }
    
    setError(undefined)
    toast.success({ text: 'Form submitted!' })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}
\`\`\`

## Fieldset pattern

Use fieldsets to group related form fields:

\`\`\`tsx
import {
  Fieldset,
  FieldsetTitle,
  FieldsetContent,
  FieldsetFooter,
} from '@vercel/geistcn/components/fieldset'
import { Input } from '@vercel/geistcn/components/input'
import { Button } from '@vercel/geistcn/components/button'

export function SettingsForm() {
  return (
    <form>
      <Fieldset>
        <FieldsetTitle>Personal Information</FieldsetTitle>
        <FieldsetContent>
          <Input label="First Name" />
          <Input label="Last Name" />
          <Input label="Email" type="email" />
        </FieldsetContent>
        <FieldsetFooter>
          <Button type="submit">Save</Button>
        </FieldsetFooter>
      </Fieldset>
    </form>
  )
}
\`\`\`

## Loading states

Show loading state while submitting:

\`\`\`tsx
'use client'
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'
import { useState } from 'react'

export function AsyncForm() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    
    try {
      await fetch('/api/submit', { method: 'POST' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Name" disabled={loading} />
      <Button type="submit" loading={loading}>
        Submit
      </Button>
    </form>
  )
}
\`\`\`

## Select and checkbox

\`\`\`tsx
import { Select } from '@vercel/geistcn/components/select'
import { Checkbox } from '@vercel/geistcn/components/checkbox'

export function FormControls() {
  return (
    <form>
      <Select label="Country">
        <option value="us">United States</option>
        <option value="ca">Canada</option>
      </Select>
      
      <Checkbox>Accept terms and conditions</Checkbox>
      
      <Button type="submit">Submit</Button>
    </form>
  )
}
\`\`\`

## Radio group

\`\`\`tsx
import { Radio, RadioGroup, useRadio } from '@vercel/geistcn/components/radio-group'

export function RadioForm() {
  const { state, setState } = useRadio('option1')

  return (
    <RadioGroup value={state} onChange={setState}>
      <Radio value="option1">Option 1</Radio>
      <Radio value="option2">Option 2</Radio>
      <Radio value="option3">Option 3</Radio>
    </RadioGroup>
  )
}
\`\`\`

## Textarea

\`\`\`tsx
import { Textarea } from '@vercel/geistcn/components/textarea'

export function CommentForm() {
  return (
    <form>
      <Textarea
        label="Comment"
        placeholder="Enter your comment..."
        rows={4}
      />
      <Button type="submit">Post Comment</Button>
    </form>
  )
}
\`\`\`

## Toast feedback pattern

Show success/error messages with toasts:

\`\`\`tsx
'use client'
import { Button } from '@vercel/geistcn/components/button'
import { Input } from '@vercel/geistcn/components/input'
import { useToasts } from '@vercel/geistcn/components/toast'
import { useState } from 'react'

export function FormWithToasts() {
  const [input, setInput] = useState('')
  const toast = useToasts()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      await fetch('/api/submit', {
        method: 'POST',
        body: JSON.stringify({ input }),
      })
      toast.success({ text: 'Saved successfully!' })
      setInput('')
    } catch (error) {
      toast.error({ text: 'Failed to save' })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <Button type="submit">Save</Button>
    </form>
  )
}
\`\`\`

## Form with multiple fieldsets

\`\`\`tsx
import {
  Fieldset,
  FieldsetTitle,
  FieldsetContent,
} from '@vercel/geistcn/components/fieldset'
import { Input } from '@vercel/geistcn/components/input'
import { Select } from '@vercel/geistcn/components/select'
import { Checkbox } from '@vercel/geistcn/components/checkbox'
import { Button } from '@vercel/geistcn/components/button'

export function MultiSectionForm() {
  return (
    <form>
      <Fieldset>
        <FieldsetTitle>Account</FieldsetTitle>
        <FieldsetContent>
          <Input label="Username" />
          <Input label="Email" type="email" />
        </FieldsetContent>
      </Fieldset>

      <Fieldset>
        <FieldsetTitle>Preferences</FieldsetTitle>
        <FieldsetContent>
          <Select label="Language">
            <option value="en">English</option>
            <option value="es">Spanish</option>
          </Select>
          <Checkbox>Enable notifications</Checkbox>
        </FieldsetContent>
      </Fieldset>

      <Button type="submit">Save Settings</Button>
    </form>
  )
}
\`\`\`

## Disabled state

Disable entire fieldset:

\`\`\`tsx
import { Fieldset, FieldsetContent } from '@vercel/geistcn/components/fieldset'
import { Input } from '@vercel/geistcn/components/input'
import { Button } from '@vercel/geistcn/components/button'

export function DisabledFieldset() {
  return (
    <Fieldset disabled>
      <FieldsetContent>
        <Input label="Name" />
        <Input label="Email" />
        <Button type="submit">Submit</Button>
      </FieldsetContent>
    </Fieldset>
  )
}
\`\`\`

## Form input prefixes and suffixes

\`\`\`tsx
import { Input } from '@vercel/geistcn/components/input'
import { Search, Check } from '@vercel/geistcn/icons'

export function InputWithIcons() {
  return (
    <>
      <Input
        label="Search"
        prefix={<Search size={16} />}
        placeholder="Search..."
      />
      
      <Input
        label="Username"
        suffix={<Check size={16} color="green" />}
      />
    </>
  )
}
\`\`\`

## Best practices

1. **Use controlled inputs** - manage state with `useState`
2. **Show validation errors** - use the `error` prop on inputs
3. **Disable during submit** - set `loading` on buttons, `disabled` on inputs
4. **Group related fields** - use `Fieldset` for organization
5. **Provide feedback** - use toasts for success/error messages
6. **Use proper types** - `type="email"`, `type="password"`, etc.
7. **Make fields required** - add `required` prop for validation

## Common patterns

### Inline form

\`\`\`tsx
<form className="flex gap-2">
  <Input label="Email" className="flex-1" />
  <Button type="submit">Subscribe</Button>
</form>
\`\`\`

### Two-column form

\`\`\`tsx
<form className="grid grid-cols-2 gap-4">
  <Input label="First Name" />
  <Input label="Last Name" />
  <Input label="Email" className="col-span-2" />
  <Button type="submit" className="col-span-2">Submit</Button>
</form>
\`\`\`

## Next steps

- [Loading feedback](./loading-feedback.md) - loading states and toasts
- [Overlays](./overlays.md) - modal forms
- [Accessibility](./accessibility.md) - form accessibility
