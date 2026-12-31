import type { Metadata } from 'next'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { orcaArticle } from '../orca'

const { title: headline, url } = orcaArticle
const description =
  'I use coding agents, local models, and a Second Brain on my Windows home server. Here’s how I work across devices with Orca and Tailscale.'
const datePublished = '2026-12-25'
const dateModified = '2026-12-31'
const image = '/about-finisher.webp'
const keywords = [
  'Orca',
  'Tailscale',
  'coding agents',
  'Pi',
  'Oh My Pi',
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
