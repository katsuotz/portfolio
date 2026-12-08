import type { Metadata } from 'next'
import EditorialShell from '@/components/home/editorial-shell'
import Showcase from '@/components/home/showcase'

export const metadata: Metadata = {
  title: 'Showcase | Katsuotz',
  description:
    'A collection of projects Muhammad Irfan Fakhri crafted from scratch during his competitive journey between 2018 and 2020.',
  alternates: {
    canonical: '/showcase',
  },
}

export default function Showcases() {
  return (
    <EditorialShell route="showcase" showBackToTop>
      <Showcase />
    </EditorialShell>
  )
}
