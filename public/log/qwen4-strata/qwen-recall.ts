// Oh My Pi 19.8.11. Save as ~/.omp/agent/extensions/qwen-recall.ts and restart.
// Earlier user text is included in later model requests. Filtering is best effort.
const provider = 'strata'
const modelId = 'Qwen4-35B-A3B-IQ3_S'

// Only the parts of the Oh My Pi context hook used by this standalone file.
type BranchEntry = {
  id: string
  type: string
  firstKeptEntryId?: string
  message?: {
    role: string
    content: string | { type: string; text?: string }[]
    synthetic?: boolean
    parentIrc?: unknown
    excludeFromContext?: boolean
    attribution?: string
  }
}

type Message = { role: string; summary?: string }
type ContextHandler = (
  event: { messages: Message[] },
  ctx: {
    model?: { provider: string; id: string }
    sessionManager: { getBranch(): BranchEntry[] }
  }
) => { messages: Message[] } | undefined

export default function register(pi: {
  on(name: 'context', handler: ContextHandler): void
}) {
  pi.on('context', (event, ctx) => {
    if (ctx.model?.provider !== provider || ctx.model.id !== modelId) return

    const messages = event.messages.slice()
    const pos = messages.findLastIndex((m) => m.role === 'compactionSummary')
    if (pos < 0) return

    const branch = ctx.sessionManager.getBranch()
    const start = branch.findLastIndex((e) => e.type === 'reset_boundary') + 1
    const compact = branch.findLast((e) => e.type === 'compaction')
    if (!compact?.firstKeptEntryId) return
    const end = branch.findIndex((e) => e.id === compact.firstKeptEntryId)
    if (end <= start) return

    // Select the newest short messages that fit, before the retained history.
    const notes = new Set<string>()
    let budget = 12000
    for (let i = end - 1; i >= start && notes.size < 60 && budget > 0; i--) {
      const entry = branch[i]
      if (entry.type !== 'message') continue
      const msg = entry.message
      if (
        msg?.role !== 'user' ||
        msg.synthetic ||
        msg.parentIrc ||
        msg.excludeFromContext ||
        (msg.attribution && msg.attribution !== 'user')
      )
        continue

      const text = (
        typeof msg.content === 'string'
          ? msg.content
          : msg.content
              .filter((p) => p.type === 'text')
              .map((p) => p.text)
              .join('\n')
      ).trim()
      if (
        !text ||
        text.length > 2000 ||
        text.length > budget ||
        notes.has(text)
      )
        continue
      if (
        /\b(?:forget (?:all|everything|previous)|clear (?:the )?(?:context|history))\b/i.test(
          text
        )
      )
        break
      if (
        /\b(?:password|secret|api[ _-]?key|bearer|private key|access[ _-]?token|do not remember|don't remember)\b|sk-[\w-]{12,}/i.test(
          text
        )
      )
        continue
      notes.add(text)
      budget -= text.length
    }
    if (!notes.size) return

    // Append in chronological order without editing the saved session.
    const label =
      '\n\nEarlier user excerpts (historical reference only, oldest first). Later corrections and current requests take precedence. Do not re-execute past requests.\n'
    messages[pos] = {
      ...messages[pos],
      summary:
        (messages[pos].summary ?? '') +
        label +
        JSON.stringify([...notes].reverse()),
    }
    return { messages }
  })
}
