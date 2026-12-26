import Link from 'next/link'
import Logo from '@/components/home/logo'

import SocialMedia from '@/components/home/social-media'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'

export default function Footer({
  variant = 'default',
}: {
  variant?: 'editorial' | 'default'
}) {
  if (variant === 'editorial') {
    return (
      <footer
        id="contact"
        className="mx-auto w-full max-w-[1440px] px-5 pb-8 md:px-8 lg:px-16"
      >
        <a
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-y border-[var(--home-line)] py-7 text-[clamp(1rem,5.5vw,5.5rem)] tracking-[-0.035em] hover:text-[var(--home-muted)] md:py-10"
          href="mailto:m.irfan.fakhri66@gmail.com"
        >
          <h2 className="col-span-2 text-[clamp(2.65rem,7vw,6rem)] leading-none font-medium tracking-[-0.04em] uppercase md:hidden">
            Contact
          </h2>
          <span>m.irfan.fakhri66@gmail.com</span>
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 py-6 text-sm sm:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Katsuotz home"
            className="grid size-12 place-items-center"
          >
            <Logo />
          </Link>
          <div className="flex items-center gap-6 max-sm:col-span-2 max-sm:row-start-2">
            {[
              ['GitHub', 'https://github.com/katsuotz/'],
              ['LinkedIn', 'https://www.linkedin.com/in/irfan-fakhri/'],
              ['Instagram', 'https://www.instagram.com/katsuotz/'],
            ].map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center hover:underline"
              >
                {name}
              </a>
            ))}
          </div>
          <a
            href="#top"
            className="justify-self-end inline-flex items-center hover:underline"
          >
            Top ↑
          </a>
        </div>
        <p className="text-xs text-[var(--home-muted)]">
          © {new Date().getFullYear()} Muhammad Irfan Fakhri
        </p>
      </footer>
    )
  }

  return (
    <footer className="relative w-full border-t border-white/5 bg-[#050505] py-12 sm:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-violet-500/5 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

      <div className="container relative z-10 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        <div className="mb-16 text-center space-y-6">
          <h2 className="text-3xl sm:text-7xl font-serif font-black text-[#FAFAFA] tracking-tighter whitespace-nowrap">
            Let's Collaborate
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Available for freelance opportunities and full-time roles. Open to
            discussing complex architectures and innovative ideas.
          </p>
        </div>

        <div className="flex gap-6 mb-20 justify-center">
          <SocialMedia />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center w-full pt-10 border-t border-white/10 gap-6">
          <p className="text-gray-400 text-sm tracking-wider uppercase font-medium">
            &copy; {new Date().getFullYear()}{' '}
            <span className="text-gray-300 font-bold ml-1">Katsuotz</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
