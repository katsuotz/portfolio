'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useEffect, useId, useRef, useState } from 'react'
import CodeBlock from '@/components/ui/code-block'
import { editorialType } from '@/lib/editorial-typography'

export interface ShowcaseType {
  name: string
  image?: string
  url?: string
  src?: string | ShowcaseSource[]
  highlight?: boolean
  livePreview?: boolean
  className?: string
  cardClassName?: string
  iframeClassName?: string
}

interface ShowcaseSource {
  type: string
  src: string
}

type CodeView = { source: ShowcaseSource } & (
  { status: 'loading' | 'error' } | { status: 'ready'; code: string }
)

const controlClassName = `inline-flex min-h-11 items-center justify-center border border-[var(--home-line)] bg-[var(--home-surface-raised)] px-4 font-[family-name:var(--font-home-mono)] uppercase tracking-[0.11em] text-[var(--home-ink)] transition-colors hover:border-[var(--home-accent)] hover:text-[var(--home-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-accent)] motion-reduce:transition-none ${editorialType.micro}`

const activeControlClassName =
  'border-[var(--home-accent)] bg-[var(--home-accent)] text-[var(--home-on-accent)] hover:bg-[var(--home-accent-hover)] hover:text-[var(--home-on-accent)]'

export default function ShowcaseItem({ showcase }: { showcase: ShowcaseType }) {
  const [codeView, setCodeView] = useState<CodeView | null>(null)
  const requestRef = useRef<AbortController | null>(null)
  const codePanelRef = useRef<HTMLDivElement>(null)
  const statusId = useId()
  const showCode = codeView !== null
  const sourceType = codeView?.source.type.toUpperCase()

  useEffect(() => () => requestRef.current?.abort(), [])

  useEffect(() => {
    if (showCode) codePanelRef.current?.focus()
  }, [showCode])

  const loadCode = async (
    source: ShowcaseSource,
    cache: RequestCache = 'default'
  ) => {
    requestRef.current?.abort()
    const request = new AbortController()
    requestRef.current = request
    setCodeView({ source, status: 'loading' })

    const code = await fetch(source.src, { signal: request.signal, cache })
      .then((response) => (response.ok ? response.text() : null))
      .catch(() => null)

    if (request.signal.aborted) return

    requestRef.current = null
    setCodeView(
      code === null
        ? { source, status: 'error' }
        : { source, status: 'ready', code }
    )
  }

  const showPreview = () => {
    requestRef.current?.abort()
    requestRef.current = null
    setCodeView(null)
  }

  return (
    <div
      className={cn(
        'group/showcase col col-span-12 min-w-0 cursor-auto',
        showcase.className
      )}
    >
      <div
        className={cn(
          'relative flex flex-col justify-center overflow-hidden border border-[var(--home-line)] bg-[var(--home-surface-raised)] transition-[border-color,background-color] duration-200 hover:border-[var(--home-accent)] motion-reduce:transition-none',
          showcase.cardClassName
        )}
      >
        {Array.isArray(showcase.src) &&
          showcase.livePreview &&
          (codeView ? (
            <div
              ref={codePanelRef}
              role="region"
              tabIndex={-1}
              aria-label={`${showcase.name} source code`}
              aria-describedby={statusId}
              className="w-full p-4 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--home-accent)] sm:p-5"
            >
              {showcase.src.length > 1 && (
                <div
                  role="group"
                  aria-label="Source files"
                  className="mb-4 flex flex-wrap gap-2"
                >
                  {showcase.src.map((source) => {
                    const active = codeView.source.src === source.src

                    return (
                      <button
                        type="button"
                        key={source.src}
                        className={cn(
                          controlClassName,
                          'grow',
                          active && activeControlClassName
                        )}
                        aria-pressed={active}
                        onClick={() => {
                          if (!active) void loadCode(source)
                        }}
                      >
                        {source.type}
                      </button>
                    )
                  })}
                </div>
              )}
              <p
                id={statusId}
                role="status"
                className={
                  codeView.status === 'ready'
                    ? 'sr-only'
                    : cn(editorialType.card, 'text-[var(--home-ink)]')
                }
              >
                {codeView.status === 'loading'
                  ? `Loading ${sourceType} source…`
                  : codeView.status === 'error'
                    ? `Could not load ${sourceType} source.`
                    : `${sourceType} source loaded.`}
              </p>
              {codeView.status === 'error' && (
                <button
                  type="button"
                  className={cn(controlClassName, 'mt-3')}
                  aria-label={`Retry loading ${sourceType} source`}
                  onClick={() => {
                    codePanelRef.current?.focus()
                    void loadCode(codeView.source, 'reload')
                  }}
                >
                  Retry
                </button>
              )}
              {codeView.status === 'ready' && (
                <CodeBlock
                  key={codeView.source.src}
                  code={codeView.code}
                  language={codeView.source.type}
                />
              )}
            </div>
          ) : (
            <iframe
              src={showcase.src[0].src}
              title={`${showcase.name} interactive preview`}
              loading="lazy"
              className={cn(
                'border-0 bg-white focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--home-accent)]',
                showcase.iframeClassName
              )}
            />
          ))}
        {!showcase.livePreview && showcase.image && (
          <Image
            loading="eager"
            src={showcase.image}
            alt={showcase.name}
            width={2800}
            height={1260}
            unoptimized={true}
            className="h-auto w-full object-contain transition-transform duration-500 md:group-hover/showcase:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
          />
        )}

        <div
          className={cn(
            showcase.image
              ? 'w-full border-t border-[var(--home-line)] bg-[var(--home-canvas)] px-1 py-4 text-[var(--home-ink)]'
              : 'w-full border-t border-[var(--home-line)] bg-[var(--home-canvas)] p-4 sm:p-5'
          )}
        >
          <p
            className={cn(
              'text-balance text-center font-[family-name:var(--font-home-sans)] text-lg font-medium tracking-[-0.02em] xl:text-xl',
              'text-[var(--home-ink)]'
            )}
          >
            {showcase.name}
          </p>
          <div className="flex w-full flex-wrap justify-center gap-2 pt-4">
            {showcase.livePreview && (
              <>
                <button
                  type="button"
                  className={cn(
                    controlClassName,
                    'grow',
                    !showCode && activeControlClassName
                  )}
                  aria-pressed={!showCode}
                  onClick={showPreview}
                >
                  Preview
                </button>
                <button
                  type="button"
                  className={cn(
                    controlClassName,
                    'grow',
                    showCode && activeControlClassName
                  )}
                  aria-pressed={showCode}
                  onClick={() => {
                    if (!showCode && Array.isArray(showcase.src)) {
                      void loadCode(showcase.src[0])
                    }
                  }}
                >
                  Code
                </button>
              </>
            )}
            {showcase.url && (
              <>
                <a
                  className={cn(controlClassName, activeControlClassName)}
                  href={showcase.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Try it now!
                </a>
                <a
                  className={cn(controlClassName, activeControlClassName)}
                  href={typeof showcase.src === 'string' ? showcase.src : '#'}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source Code
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
