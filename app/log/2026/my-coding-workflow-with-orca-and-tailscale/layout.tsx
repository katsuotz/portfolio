import type { Metadata } from 'next'
import ArticleStructuredData from '@/components/seo/article-structured-data'

const headline = 'How I Run Orca on My Home Server and Connect with Tailscale'
const description =
  'I run Orca and Oh My Pi on my Windows PC, review code over Tailscale, and use local hybrid search to trace my agents’ answers to past decisions.'
const url = '/log/2026/my-coding-workflow-with-orca-and-tailscale'
const datePublished = '2026-12-25'
const dateModified = '2026-12-29'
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
  'Auto-Learn',
  'Second Brain',
  'local RAG',
  'hybrid search',
  'Windows home server',
  'BrowserOS neo',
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
    modifiedTime: dateModified,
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
