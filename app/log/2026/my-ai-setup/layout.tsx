import type { Metadata } from 'next'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { orcaArticle } from '../orca'

const { title: headline, url } = orcaArticle
const description =
  'Follow one bug through my Windows home server, coding agents, browser checks, and Second Brain, with links to each part of the setup.'
const datePublished = '2026-12-25'
const dateModified = '2027-01-02'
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
  'Fast Context',
  'Secretctl',
  'Second Brain',
  'local RAG',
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
        dateModified={dateModified}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      {children}
    </>
  )
}
