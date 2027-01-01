import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { RetrievalFlow } from '@/app/log/2026/my-ai-setup/diagrams'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'How My Coding Agents Find the Reason Behind a Decision',
  description:
    'A local search service on my Windows PC finds citations in project notes. I tested what it should return when the notes have no answer.',
  url: '/log/2027/local-rag',
}
export const metadata = setupMetadata(entry)

export default function RetrievalFlowLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        “Where does the app set a default quantity?” and “Why did we decide zero
        was valid?” sound almost identical. I’d look for the first answer in
        code with <Link href="/log/2027/fast-context">Fast Context</Link>. For
        the second, I want the note I wrote when I made the decision.
      </p>
      <p>
        That’s the job of my local retrieval-augmented generation (RAG) service.
        It can point the agent to a line like <code>inventory.md:12</code> in{' '}
        <Link href="/log/2027/agent-memory">my Second Brain</Link>. I can open
        it myself and check the reasoning.
      </p>
      <JumpLinks>
        <a href="#scope">Sources</a>
        <a href="#laptop">Laptop</a>
        <a href="#results">100 queries</a>
      </JumpLinks>
      <section>
        <h2 id="scope">Which notes can this chat search?</h2>
        <p>
          I keep the decisions I’ve confirmed in a folder called{' '}
          <code>Knowledge</code>. When I ask Oh My Pi (OMP) about a past
          decision outside a bot chat, it can search those notes automatically.
          That works even if I’m currently in a folder full of source code.
        </p>
        <p>
          In a bot chat, the bot’s role determines which files it can search.
          The search service picks one collection before it looks for matches.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Archivist</strong> searches the curated{' '}
            <code>Knowledge</code> Markdown on the PC.
          </li>
          <li>
            <strong>Architect and Sentinel</strong> each search their own
            Markdown memory, not each other’s.
          </li>
          <li>
            <strong>Treasurer</strong> searches its own memory and completed
            market briefings. Those reports are dated evidence, not live prices.
          </li>
          <li>
            <strong>A Git worktree</strong> can be searched manually for tracked
            Markdown and source-code declarations. The index keeps symbol names
            and locations, not function bodies.
          </li>
        </ul>

        <h3>How it finds a useful source</h3>
        <p>
          SQLite full-text search ranks keyword matches with BM25, so terms like{' '}
          <em>quantity</em> still count. BGE-M3 embeddings look for similar
          meaning even if the note says <em>amount</em> instead. The service
          combines the two rankings, then an mMARCO model reranks a short list
          against the full query.
        </p>
        <p>
          A citation tells me where to look, not what to believe. I open the
          permitted original at the cited lines and follow its source if needed.
          For the zero example, I’d check the current save paths and the
          regression test before claiming the fix still holds. If the index is
          partial or unavailable, I check a known source directly or say I
          couldn’t verify the answer.
        </p>
      </section>
      <section>
        <h2 id="laptop">What changes when I ask from my laptop</h2>
        <RetrievalFlow />
        <p>
          The laptop has a copy of the Markdown, but it doesn’t run a second
          search engine. A client sends the query over Tailscale to a bridge on
          my PC. The bridge accepts the paired laptop and returns Knowledge
          citations only. The indexes, embedding model, and other bots’ private
          search scopes stay on the PC.
        </p>
        <p>
          I tested both automatic lookup and an explicit search. Each returned
          three references that I could open in the laptop mirror. If the mirror
          is behind, the line numbers can move. I check the text before quoting
          it.
        </p>
        <p>
          The automatic lookup looks for history cues like <em>previous</em> or{' '}
          <em>keputusan</em>. It skips prompts over 360 characters, prompts with
          images, and certain sensitive or no-search requests. I can ask a
          narrower question with <code>local_search</code>.
        </p>
        <p>
          The search extension sends cloud models file names and line numbers,
          not the matching paragraphs. If the agent opens a file, the text it
          reads can still enter the conversation. I keep secrets out of my
          notes.
        </p>
      </section>
      <section>
        <h2 id="results">When the right result is nothing</h2>
        <p>
          An older version could give me five citations even when none of my
          notes answered the question. I tested a version that could return no
          matches. It left outdated decisions and old reports out unless I
          specifically asked about the past.
        </p>
        <p>
          I tried 100 questions in English, Indonesian, and a mix of both.
          Here’s how the new search handled each group.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>89 with an answer:</strong> the right source appeared in the
            first three results for 88 questions and in the first five for all
            89.
          </li>
          <li>
            <strong>10 unrelated questions:</strong> all ten came back without a
            match.
          </li>
          <li>
            <strong>One request outside the allowed collection:</strong> the
            service refused it.
          </li>
        </ul>
        <p>
          The tradeoff was speed. The average amount of text returned fell from
          836 to 404 tokens. But the time needed to finish 95% of searches rose
          from 112 to 213 milliseconds.
        </p>
        <p>
          I used some of these questions to tune the search. Repeating them
          helps me spot regressions, but it doesn’t tell me how well the system
          handles new questions or whether the model answers correctly.
        </p>
        <p>
          To try the idea without my private notes, the{' '}
          <a href="https://github.com/katsuotz/orca-agent-kit">
            Orca Agent Kit
          </a>{' '}
          includes a small hybrid search example. I’d try two questions: one the
          sample note answers, and one about a decision nobody recorded.
        </p>
      </section>
    </SetupEntry>
  )
}
