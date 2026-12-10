import type { ReactNode } from 'react'

const svg = (d: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
)

export const icons: Record<string, ReactNode> = {
  about: svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>),
  projects: svg(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /></>),
  certificates: svg(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 21l5-3 5 3-1.500-7" /></>),
  tools: svg(<path d="M14.700 6.300a4 4 0 0 0-5.400 5.400L3 18l3 3 6.300-6.300a4 4 0 0 0 5.400-5.400l-2.600 2.600-2.400-.6-.6-2.400z" />),
  careers: svg(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3M3 13h18" /></>),
  logout: svg(<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M21 12H9" /></>),
}
