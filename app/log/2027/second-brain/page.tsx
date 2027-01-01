import Link from 'next/link'
import { KnowledgeFlow } from '@/app/log/2026/my-ai-setup/diagrams'
import { JumpLinks } from '@/app/log/entry'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'My Second Brain on two machines',
  description:
    'My laptop matched all 22 Markdown files on my PC. Here’s how I check which decisions my coding agents actually recorded, reviewed and backed up.',
  url: '/log/2027/second-brain',
  published: '2027-01-02',
}
export const metadata = setupMetadata(entry)

export default function SecondBrainLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        On January 1, I changed four Markdown files on my PC. My laptop checked
        all 22 files in the folder. Every copy matched.
      </p>
      <p>
        The day before, I’d found a gap that no file comparison could catch. A
        scheduled review had finished, but my agent still had days of work to
        read. Both machines could have identical copies of an incomplete
        notebook.
      </p>
      <JumpLinks>
        <a href="#decisions">Decisions</a>
        <a href="#coverage">Missed days</a>
        <a href="#sync">Sync</a>
        <a href="#backup">Backup</a>
      </JumpLinks>
      <section>
        <h2 id="decisions">What earns a line in the notebook</h2>
        <p>
          My Second Brain is a folder called <code>Knowledge</code> on my
          Windows PC. I start at <code>Index.md</code>. Each project has a note
          I can read without opening the chat where we made the decision.
        </p>
        <p>
          Take the fictional inventory app in my{' '}
          <a href="https://github.com/katsuotz/orca-agent-kit/blob/main/bots/archivist/Knowledge/Projects/Inventory.md">
            Orca Agent Kit
          </a>
          . The prototype suggested six items and saved six even when I typed
          zero. The reason for changing it fits in one sentence: zero means the
          shelf is empty, and saving six invents stock.
        </p>
        <p>
          “Test zero and an empty field separately” belongs in{' '}
          <Link href="/log/2027/agent-memory">the coding agent’s memory</Link>.
          The project note says which value to save in each case, why, and which
          test covered both single and batch edits. I keep the old rule under a{' '}
          <code>superseded</code> marker so I can still explain the prototype.
        </p>
        <KnowledgeFlow />
        <p>
          In Orca, Architect coordinates the fix. Once I accept it, Architect
          records the decision and links back to the dated evidence. Archivist
          goes through past sessions for anything we missed. Only one of them
          edits a given note at a time.
        </p>
      </section>
      <section>
        <h2 id="coverage">How I found the missing days</h2>
        <p>
          I used to check whether the scheduled job had finished. When I opened
          the daily records, I found older dates still waiting for review. I
          rescanned the PC and checked coverage for December 24 through 30. That
          told me nothing about the laptop’s sessions.
        </p>
        <p>
          Now, at 08:00 Jakarta time, Archivist starts with yesterday on the PC
          and works back through unfinished dates. It reads selected chat
          excerpts and saved lessons, skipping raw tool output. It records how
          far it got for each source only after saving the findings. If my
          laptop is offline, its place in the queue stays put.
        </p>
        <p>
          On Mondays at 09:00, Archivist reconciles the previous week. A session
          visible on both machines counts once. If two notes disagree, I want
          the source behind each claim before either becomes current guidance.
        </p>
      </section>
      <section>
        <h2 id="sync">Four files changed, 22 checked</h2>
        <p>
          The PC updates a local mirror, then sends the notes to my laptop over
          Tailscale. The laptop compares a hash for every file and reports what
          changed. If I’ve edited a copy independently, the sync stops rather
          than overwrite my work.
        </p>
        <p>
          I keep the search index on the PC. When I ask a question on the
          laptop, <Link href="/log/2027/local-rag">Local RAG</Link> has to
          account for a gap between a note changing and the next sync. A line
          number can still exist and point at the wrong decision.
        </p>
        <p>
          The agents keep separate memory databases. I also sync shared coding
          instructions and extensions separately, then check a fresh session on
          each machine. Matching notes tell me nothing about which rules an open
          chat has loaded.
        </p>
      </section>
      <section>
        <h2 id="backup">What if I delete the wrong paragraph?</h2>
        <p>
          Sync would copy my mistake. I keep encrypted snapshots in a private
          GitHub repository and the recovery key outside Git. Once a month I
          test a restore in a temporary folder.
        </p>
        <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top">
          <caption className="sr-only">How I check the notebook</caption>
          <thead className="bg-slate-100 dark:bg-white/10">
            <tr>
              <th scope="col">Question</th>
              <th scope="col">What I check</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Did we review yesterday?</th>
              <td>Saved coverage for each machine and source.</td>
            </tr>
            <tr>
              <th scope="row">Is my laptop up to date?</th>
              <td>The file hashes from the last sync.</td>
            </tr>
            <tr>
              <th scope="row">Can I undo a bad edit?</th>
              <td>A snapshot from before the edit that I can restore.</td>
            </tr>
          </tbody>
        </table>
        <p>
          For the inventory bug, I’d open the note and follow the test it cites.
          If I can’t tell why six was wrong, having 22 matching files doesn’t
          help me much.
        </p>
      </section>
    </SetupEntry>
  )
}
