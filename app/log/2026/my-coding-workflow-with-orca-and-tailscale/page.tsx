import type { Metadata } from 'next'
import Link from 'next/link'
import { orcaArticle } from '../orca'

export const metadata: Metadata = {
  title: `${orcaArticle.title} | Katsuotz`,
  alternates: { canonical: orcaArticle.url },
  openGraph: orcaArticle,
  twitter: { title: orcaArticle.title },
}

export default function MovedArticle() {
  return (
    <main id="main-content">
      <meta httpEquiv="refresh" content={`0;url=${orcaArticle.url}`} />
      <p>
        This article has moved to{' '}
        <Link href={orcaArticle.url}>{orcaArticle.title}</Link>.
      </p>
    </main>
  )
}
