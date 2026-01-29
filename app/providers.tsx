'use client'

import type React from 'react'

// ts-ignore-next-line
import { GeistProvider } from '@vercel/geistcn/core/provider'

export function Providers({ children }: { children: React.ReactNode }) {
  return <GeistProvider>{children}</GeistProvider>
}
