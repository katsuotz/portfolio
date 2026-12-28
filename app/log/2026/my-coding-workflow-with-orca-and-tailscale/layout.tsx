import type { Metadata } from 'next'
import ArticleStructuredData from '@/components/seo/article-structured-data'

const headline = 'How I Work Across Devices with Orca and Tailscale'
const description =
  'How I use Orca, Tailscale, and Oh My Pi to review code from my phone, run local and cloud models, and recover my Windows setup from encrypted backups.'
const url = '/log/2026/my-coding-workflow-with-orca-and-tailscale'
const datePublished = '2026-12-25'
const image = '/about-finisher.webp'
const keywords = [
  'Orca',
  'Tailscale',
  'Oh My Pi',
  'coding agents',
  'code review',
  'Qwen4',
  'Strata',
  'Discord',
  'agent skills',
  'Mnemopi',
  'Windows',
  'browser automation',
]

export const metadata: Metadata = {
  title: `${headline} | Katsuotz`,
  description,
  keywords,
  authors: [{ name: 'Muhammad Irfan Fakhri' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article',
    title: headline,
    description,
    url,
    publishedTime: datePublished,
    modifiedTime: '2026-12-28',
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [image],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ArticleStructuredData
        headline={headline}
        description={description}
        url={`https://katsuotz.com${url}`}
        datePublished={datePublished}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      {children}
    </>
  )
}
