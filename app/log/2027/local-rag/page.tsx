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
          On the PC, an Oh My Pi (OMP) extension talks to a CPU search service
          through a Windows named pipe. It chooses the source before ranking any
          results. A question about a past decision in a standalone OMP session
          can now search my curated Knowledge automatically, even from a Git
          checkout or a folder without Git.
        </p>
        <RetrievalFlow />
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
          The hook gives hosted models references rather than injecting the
          matched passages. If the agent then reads a file, its contents can
          still enter the conversation. I keep secrets out of my notes.
        </p>
      </section>
      <section>
        <h2 id="results">When the right result is nothing</h2>
        <p>
          An older version could return five citations even when none of my
          notes answered the question. I tested a version that could abstain. It
          kept superseded decisions and dated reports out of ordinary lookups
          unless I asked for history.
        </p>
        <p>
          In a separate test, I ran 100 queries in English, Indonesian, or a mix
          of both. Average context fell from 836 to 404 tokens, but p95
          retrieval time rose from 112 to 213 ms. The new search found the
          expected evidence in the first three results for 88 of 89 answerable
          questions and in the first five for all 89.
        </p>
        <p>
          It returned nothing for all 10 unrelated questions, refused the
          out-of-scope request, and surfaced no stale guidance in the
          current-answer checks. I used some holdout cases to tune the search,
          so this is a regression test, not an independent evaluation. It
          measures whether I found the evidence, not whether the model gave a
          good answer.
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
