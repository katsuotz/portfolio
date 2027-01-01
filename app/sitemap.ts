import type { MetadataRoute } from 'next'
import { orcaArticle } from './log/2026/orca'

export const dynamic = 'force-static'

const siteUrl = 'https://katsuotz.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/projects',
    '/showcase',
    '/photography',
    '/log',
    '/log/2027/second-brain',
    '/log/2027/jev',
    '/log/2027/agent-memory',
    '/log/2027/local-rag',
    '/log/2027/fast-context',
    '/log/2026/secretctl',
    orcaArticle.url,
    '/log/2026/qwen4-strata',
    '/log/2026/windows-home-server',
    '/log/2025/full-stack-web-performance-optimization-frontend-backend-database-strategies',
    '/log/2024/2-weeks-in-new-zealand',
    '/log/2023/esl-one-kuala-lumpur',
  ].map((path) => ({
    url: `${siteUrl}${path}`,
  }))
}
