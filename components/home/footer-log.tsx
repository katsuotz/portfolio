import BackToTop from '@/components/home/back-to-top'
import SocialMedia from '@/components/home/social-media'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

export default function FooterLog() {
  return (
    <footer className="relative mt-12 border-t border-dotted border-slate-400 pt-6 pb-12 text-center dark:border-slate-600">
      <BackToTop />
      <div className="mb-3 flex justify-start gap-2 sm:justify-center sm:gap-3 [&_a:hover]:text-blue-700 dark:[&_a:hover]:text-blue-400">
        <SocialMedia />
      </div>
      <p
        className={cn(
          'text-slate-600 dark:text-slate-400',
          editorialType.secondary
        )}
      >
        &copy; {new Date().getFullYear()}{' '}
        <span className="font-bold text-slate-800 dark:text-slate-200">
          Irfan Fakhri
        </span>
        . katsuotz.com
      </p>
    </footer>
  )
}
