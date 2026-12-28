'use client'

import BackToTop from '@/components/home/back-to-top'
import Link from 'next/link'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import FooterLog from '@/components/home/footer-log'
export default function Log() {
  return (
    <>
      <ToggleDarkMode />
      <section className="relative flex flex-col justify-center items-center lg:pt-12 pt-12 lg:pb-20 pb-12">
        <h1 className="text-3xl sm:text-3xl font-bold mb-8 flex items-center text-blue-500 [text-shadow:_1px_1px_0_rgb(255_255_255_/_100%)]">
          {/*<CableCarIcon className="w-8 h-8 sm:w-10 sm:h-10 mr-4"/>*/}
          Otz's Logs
        </h1>

        <div className="container max-w-[600px]">
          <div>
            <h2>2026</h2>
            <p>
              <Link href="/log/2026/my-coding-workflow-with-orca-and-tailscale">
                🔗 How I Run Orca on My Home Server and Connect with Tailscale{' '}
                <time dateTime="2026-12-25">(2026/12/25)</time>
              </Link>
            </p>
            <p>
              <Link href="/log/2026/qwen4-strata">
                🔗 How I Got Qwen4 Uncensored Running on Windows with Strata and
                a 16 GB GPU <time dateTime="2026-12-23">(2026/12/23)</time>
              </Link>
            </p>
            <p>
              <Link href="/log/2026/windows-home-server">
                🔗 How I Set Up a Windows Home Server for Photos and Files{' '}
                <time dateTime="2026-12-23">(2026/12/23)</time>
              </Link>
            </p>
          </div>
          <div>
            <h2>2025</h2>
            <p>
              <Link href="/log/2025/full-stack-web-performance-optimization-frontend-backend-database-strategies">
                🔗 Full-Stack Web Performance Optimization: Frontend, Backend,
                and Database Strategies{' '}
                <time dateTime="2025-07-14">(2025/07/14)</time>
              </Link>
            </p>
          </div>
          <div>
            <h2>2024</h2>
            <p>
              <Link href="/log/2024/2-weeks-in-new-zealand">
                🔗 2 Weeks in New Zealand (2024/11/30)
              </Link>
            </p>
          </div>
          <div>
            <h2>2023</h2>
            <p>
              <Link href="/log/2023/esl-one-kuala-lumpur">
                🔗 ESL One Kuala Lumpur (2023/12/17)
              </Link>
            </p>
          </div>
        </div>
      </section>

      <BackToTop />
      <FooterLog />
    </>
  )
}
