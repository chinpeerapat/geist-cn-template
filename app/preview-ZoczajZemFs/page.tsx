"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@vercel/geistcn/components/button"
import { Input } from "@vercel/geistcn/components/input"
import { Badge } from "@vercel/geistcn/components/badge"
import { Card } from "@vercel/geistcn/components/card"
import { Tabs } from "@vercel/geistcn/components/tabs"
import { Avatar } from "@vercel/geistcn/components/avatar"
import { Toggle } from "@vercel/geistcn/components/toggle"
import { Checkbox } from "@vercel/geistcn/components/checkbox"
import { Select } from "@vercel/geistcn/components/select"
import { Textarea } from "@vercel/geistcn/components/textarea"
import { Note } from "@vercel/geistcn/components/note"
import { Spinner } from "@vercel/geistcn/components/spinner"
import { Skeleton } from "@vercel/geistcn/components/skeleton"
import { Snippet } from "@vercel/geistcn/components/snippet"
import { Gauge } from "@vercel/geistcn/components/gauge"
import { StatusDot } from "@vercel/geistcn/components/status-dot"
import { LoadingDots } from "@vercel/geistcn/components/loading-dots"
import { Tooltip } from "@vercel/geistcn/components/tooltip"
import { Switch } from "@vercel/geistcn/components/switch"
import {
  LogoVercel,
  Sparkles,
  ArrowRight,
  MagnifyingGlass,
  Bell,
  SettingsGear,
  Code,
  Lightning,
  Globe,
} from "@vercel/geistcn/icons"

export default function ShowcasePage() {
  const [selectedTab, setSelectedTab] = useState("components")
  const [toggleEnabled, setToggleEnabled] = useState(true)
  const [checkbox1, setCheckbox1] = useState(true)
  const [checkbox2, setCheckbox2] = useState(false)

  const tabs = [
    { title: "Components", value: "components" },
    { title: "Forms", value: "forms" },
    { title: "Feedback", value: "feedback" },
    { title: "Data Display", value: "data" },
  ]

  return (
    <main className="min-h-screen bg-background-100">
      {/* Hero Section */}
      <section className="border-b border-gray-alpha-200 bg-background-100 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <LogoVercel size={40} />
            <h1 className="text-heading-48 text-gray-1000">Geistcn</h1>
          </div>
          <p className="text-copy-18 mx-auto max-w-2xl text-gray-900 text-balance">
            A beautiful design system built for the modern web. Explore the components that power Vercel's products.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button variant="primary" size="medium" suffix={<ArrowRight />}>
              Get Started
            </Button>
            <Button variant="secondary" size="medium">
              Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="border-b border-gray-alpha-200 bg-background-100 px-6">
        <div className="mx-auto max-w-5xl">
          <Tabs tabs={tabs} selected={selectedTab} setSelected={setSelectedTab} />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Components Section */}
        {selectedTab === "components" && (
          <div className="space-y-12">
            {/* Buttons */}
            <ShowcaseSection title="Buttons" description="Interactive buttons with multiple variants and states.">
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="medium">
                  Primary
                </Button>
                <Button variant="secondary" size="medium">
                  Secondary
                </Button>
                <Button variant="tertiary" size="medium">
                  Tertiary
                </Button>
                <Button variant="error" size="medium">
                  Error
                </Button>
                <Button variant="warning" size="medium">
                  Warning
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="small">
                  Small
                </Button>
                <Button variant="primary" size="medium">
                  Medium
                </Button>
                <Button variant="primary" size="large">
                  Large
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="medium" loading>
                  Loading
                </Button>
                <Button variant="primary" size="medium" disabled>
                  Disabled
                </Button>
                <Button variant="primary" size="medium" prefix={<Sparkles size={16} />}>
                  With Icon
                </Button>
                <Button variant="secondary" size="medium" svgOnly aria-label="SettingsGear">
                  <SettingsGear size={16} />
                </Button>
              </div>
            </ShowcaseSection>

            {/* Badges */}
            <ShowcaseSection title="Badges" description="Small labels for status, tags, or counts.">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gray">Default</Badge>
                <Badge variant="blue">Blue</Badge>
                <Badge variant="green">Success</Badge>
                <Badge variant="amber">Warning</Badge>
                <Badge variant="red">Error</Badge>
                <Badge variant="purple">Purple</Badge>
                <Badge variant="teal">Teal</Badge>
                <Badge variant="pink">Pink</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gray-subtle">Gray Subtle</Badge>
                <Badge variant="blue-subtle">Blue Subtle</Badge>
                <Badge variant="green-subtle">Green Subtle</Badge>
                <Badge variant="amber-subtle">Amber Subtle</Badge>
                <Badge variant="red-subtle">Red Subtle</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gray" size="sm">
                  Small
                </Badge>
                <Badge variant="gray" size="md">
                  Medium
                </Badge>
                <Badge variant="gray" size="lg">
                  Large
                </Badge>
                <Badge variant="turbo">Turbo</Badge>
                <Badge variant="trial">Trial</Badge>
              </div>
            </ShowcaseSection>

            {/* Cards */}
            <ShowcaseSection title="Cards" description="Container components with borders, shadows, and hover effects.">
              <div className="grid gap-6 md:grid-cols-3">
                <Card border className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Code size={20} className="text-blue-700" />
                    <h3 className="text-label-16 text-gray-1000">Code First</h3>
                  </div>
                  <p className="text-copy-14 text-gray-900">Build with the tools you know and love.</p>
                </Card>
                <Card border shadow className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Lightning size={20} className="text-amber-700" />
                    <h3 className="text-label-16 text-gray-1000">Fast</h3>
                  </div>
                  <p className="text-copy-14 text-gray-900">Optimized for performance out of the box.</p>
                </Card>
                <Card border hoverable className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Globe size={20} className="text-green-700" />
                    <h3 className="text-label-16 text-gray-1000">Global</h3>
                  </div>
                  <p className="text-copy-14 text-gray-900">Deploy anywhere in seconds.</p>
                </Card>
              </div>
            </ShowcaseSection>

            {/* Avatars */}
            <ShowcaseSection title="Avatars" description="User profile images with fallback support.">
              <div className="flex items-center gap-4">
                <Avatar letter="V" size={32} placeholder />
                <Avatar letter="AB" size={40} placeholder />
                <Avatar letter="JD" size={48} placeholder />
                <Avatar letter="M" size={56} placeholder />
                <Avatar letter="XY" size={64} placeholder />
              </div>
            </ShowcaseSection>

            {/* Switch */}
            <ShowcaseSection title="Switch" description="Toggle switch component for multi-option selection.">
              <div className="flex flex-wrap items-center gap-6">
                <Switch name="view">
                  <Switch.Control label="Source" value="source" defaultChecked />
                  <Switch.Control label="Output" value="output" />
                </Switch>
                <Switch name="mode" size="small">
                  <Switch.Control label="Light" value="light" />
                  <Switch.Control label="Dark" value="dark" defaultChecked />
                  <Switch.Control label="System" value="system" />
                </Switch>
              </div>
            </ShowcaseSection>
          </div>
        )}

        {/* Forms Section */}
        {selectedTab === "forms" && (
          <div className="space-y-12">
            {/* Inputs */}
            <ShowcaseSection title="Inputs" description="Text input fields with label and validation support.">
              <div className="grid gap-6 md:grid-cols-2">
                <Input id="name" label="Name" placeholder="Enter your name" />
                <Input id="email" label="Email" typeName="email" placeholder="you@example.com" />
                <Input id="search" label="Search" placeholder="Search..." prefix={<MagnifyingGlass size={16} />} />
                <Input
                  id="error-field"
                  label="With Error"
                  error="This field is required"
                  type="error"
                  placeholder="Error state"
                />
              </div>
            </ShowcaseSection>

            {/* Textarea */}
            <ShowcaseSection title="Textarea" description="Multi-line text input for longer content.">
              <div className="max-w-xl">
                <Textarea label="Description" placeholder="Enter a detailed description..." rows={4} />
              </div>
            </ShowcaseSection>

            {/* Select */}
            <ShowcaseSection title="Select" description="Dropdown selection component.">
              <div className="grid gap-6 md:grid-cols-2">
                <Select label="Framework" placeholder="Select framework...">
                  <option value="next">Next.js</option>
                  <option value="remix">Remix</option>
                  <option value="nuxt">Nuxt</option>
                  <option value="svelte">SvelteKit</option>
                </Select>
                <Select label="Region" placeholder="Select region...">
                  <option value="us">United States</option>
                  <option value="eu">Europe</option>
                  <option value="ap">Asia Pacific</option>
                </Select>
              </div>
            </ShowcaseSection>

            {/* Toggle & Checkbox */}
            <ShowcaseSection title="Toggle & Checkbox" description="Binary selection controls.">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-8">
                  <Toggle checked={toggleEnabled} onChange={setToggleEnabled}>
                    Enable Notifications
                  </Toggle>
                  <Toggle checked={!toggleEnabled} onChange={(v) => setToggleEnabled(!v)} size="large">
                    Dark Mode
                  </Toggle>
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <Checkbox checked={checkbox1} onChange={() => setCheckbox1(!checkbox1)}>
                    Accept terms and conditions
                  </Checkbox>
                  <Checkbox checked={checkbox2} onChange={() => setCheckbox2(!checkbox2)}>
                    Subscribe to newsletter
                  </Checkbox>
                  <Checkbox indeterminate>Select all</Checkbox>
                </div>
              </div>
            </ShowcaseSection>
          </div>
        )}

        {/* Feedback Section */}
        {selectedTab === "feedback" && (
          <div className="space-y-12">
            {/* Notes */}
            <ShowcaseSection title="Notes" description="Callout components for displaying messages.">
              <div className="space-y-4">
                <Note>This is a default informational note with helpful context.</Note>
                <Note type="success">Your changes have been saved successfully.</Note>
                <Note type="warning">Please review your settings before continuing.</Note>
                <Note type="error">An error occurred while processing your request.</Note>
              </div>
            </ShowcaseSection>

            {/* Loading States */}
            <ShowcaseSection title="Loading States" description="Visual indicators for loading content.">
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex flex-col items-center gap-2">
                  <Spinner size={24} />
                  <span className="text-copy-13 text-gray-900">Spinner</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size={32} />
                  <span className="text-copy-13 text-gray-900">Medium</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size={40} />
                  <span className="text-copy-13 text-gray-900">Large</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <LoadingDots size={4} />
                  <span className="text-copy-13 text-gray-900">Loading Dots</span>
                </div>
              </div>
            </ShowcaseSection>

            {/* Skeleton */}
            <ShowcaseSection title="Skeleton" description="Placeholder loading states for content.">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton rounded width={48} height={48} />
                  <div className="space-y-2">
                    <Skeleton width={200} height={16} />
                    <Skeleton width={150} height={12} />
                  </div>
                </div>
                <Skeleton width="100%" height={100} rounded />
                <div className="flex gap-4">
                  <Skeleton width={120} height={32} pill />
                  <Skeleton width={120} height={32} pill />
                </div>
              </div>
            </ShowcaseSection>

            {/* Tooltips */}
            <ShowcaseSection title="Tooltips" description="Helpful hints on hover.">
              <div className="flex flex-wrap items-center gap-6">
                <Tooltip text="This is a tooltip">
                  <Button variant="secondary" size="small">
                    Hover Me
                  </Button>
                </Tooltip>
                <Tooltip text="Settings and preferences" position="bottom">
                  <Button variant="secondary" size="small" svgOnly aria-label="Settings">
                    <SettingsGear size={16} />
                  </Button>
                </Tooltip>
                <Tooltip text="View notifications" position="right">
                  <Button variant="secondary" size="small" svgOnly aria-label="Notifications">
                    <Bell size={16} />
                  </Button>
                </Tooltip>
              </div>
            </ShowcaseSection>
          </div>
        )}

        {/* Data Display Section */}
        {selectedTab === "data" && (
          <div className="space-y-12">
            {/* Gauges */}
            <ShowcaseSection title="Gauges" description="Circular progress indicators.">
              <div className="flex flex-wrap items-end gap-8">
                <div className="flex flex-col items-center gap-2">
                  <Gauge value={25} size="medium" />
                  <span className="text-copy-13 text-gray-900">25%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Gauge value={50} size="medium" />
                  <span className="text-copy-13 text-gray-900">50%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Gauge value={75} size="medium" />
                  <span className="text-copy-13 text-gray-900">75%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Gauge value={95} size="medium" />
                  <span className="text-copy-13 text-gray-900">95%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Gauge value={85} size="large" showValue />
                  <span className="text-copy-13 text-gray-900">With Value</span>
                </div>
              </div>
            </ShowcaseSection>

            {/* Status Dots */}
            <ShowcaseSection title="Status Dots" description="Deployment status indicators.">
              <div className="flex flex-wrap items-center gap-6">
                <StatusDot state="READY" label />
                <StatusDot state="BUILDING" label />
                <StatusDot state="QUEUED" label />
                <StatusDot state="ERROR" label />
                <StatusDot state="CANCELED" label />
              </div>
            </ShowcaseSection>

            {/* Snippets */}
            <ShowcaseSection title="Snippets" description="Code snippets with copy functionality.">
              <div className="space-y-4 max-w-2xl">
                <Snippet text="npm install @vercel/geistcn" />
                <Snippet text="npx create-next-app@latest" />
                <Snippet text={["git clone https://github.com/vercel/next.js", "cd next.js", "npm install"]} />
              </div>
            </ShowcaseSection>

            {/* Combined Example */}
            <ShowcaseSection title="Combined Example" description="A real-world card combining multiple components.">
              <Card border className="max-w-md p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar letter="PR" size={40} placeholder />
                    <div>
                      <h3 className="text-label-14 text-gray-1000">Production</h3>
                      <p className="text-copy-13 text-gray-900">main branch</p>
                    </div>
                  </div>
                  <Badge variant="green">Live</Badge>
                </div>
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <StatusDot state="READY" />
                    <span className="text-copy-13 text-gray-900">Deployed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge value={92} size="tiny" />
                    <span className="text-copy-13 text-gray-900">Performance</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="primary" size="small">
                    Visit
                  </Button>
                  <Button variant="secondary" size="small">
                    Logs
                  </Button>
                </div>
              </Card>
            </ShowcaseSection>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-alpha-200 bg-background-100 px-6 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoVercel size={20} />
            <span className="text-copy-14 text-gray-900">Geistcn Design System</span>
          </div>
          <p className="text-copy-13 text-gray-900">Built with Next.js and Tailwind CSS</p>
        </div>
      </footer>
    </main>
  )
}

function ShowcaseSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-heading-24 mb-1 text-gray-1000">{title}</h2>
        <p className="text-copy-14 text-gray-900">{description}</p>
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  )
}
