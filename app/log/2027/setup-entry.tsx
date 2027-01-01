import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { EntryFooter, EntryHeader } from '@/app/log/entry'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { orcaArticle } from '../2026/orca'

type Entry = {
  title: string
  description: string
  url: string
  published: string
  updated?: string
}
const image = '/about-finisher.webp'
const keywords = ['Oh My Pi', 'coding agents', 'Orca']

export function setupMetadata({
  title,
  description,
  url,
  published,
  updated,
}: Entry): Metadata {
  return {
    title: `${title} | Katsuotz`,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      publishedTime: published,
      modifiedTime: updated,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

export function SetupEntry({
  title,
  description,
  url,
  published,
  updated,
  children,
}: Entry & { children: ReactNode }) {
  return (
    <>
      <ArticleStructuredData
        headline={title}
        description={description}
        url={url}
        datePublished={published}
        dateModified={updated}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <main id="main-content">
        <article>
          <EntryHeader
            title={title}
            published={published}
            updated={updated}
            author="Irfan Fakhri"
          />
          {children}
          <EntryFooter related={orcaArticle} />
        </article>
      </main>
    </>
  )
}
