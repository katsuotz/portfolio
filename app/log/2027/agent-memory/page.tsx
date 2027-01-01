import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { KnowledgeFlow } from '@/app/log/2026/my-ai-setup/diagrams'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Why I Keep Agent Memory Separate from My Second Brain',
  description:
    'I found three active lessons about one decision. Here’s how I review OMP memory, keep a shared Markdown record, and check what reaches my laptop.',
  url: '/log/2027/agent-memory',
}
export const metadata = setupMetadata(entry)

export default function KnowledgeFlowLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        After six days, Oh My Pi (OMP) had saved 256 lessons on my laptop. About
        a quarter had a near-duplicate. Three lessons covered the same decision.
        Two said I hadn’t made up my mind. The third said I had.
      </p>
      <p>
        All three described a real moment. Only one could tell the next agent
        what to do.
      </p>
      <JumpLinks>
        <a href="#lessons">Lessons</a>
        <a href="#second-brain">Decisions</a>
        <a href="#backup">Backup</a>
      </JumpLinks>
      <section>
        <h2 id="lessons">What belongs in project memory</h2>
        <p>
          A screenshot I requested once showed a login page instead of the
          dashboard. “I was signed in yesterday” expires quickly. “Check the
          active account and the page before trusting a screenshot” is a lesson
          I can reuse.
        </p>
        <p>
          I use Mnemopi as OMP’s local memory. Each project gets its own
          database. OMP can retain a completed turn and recall relevant context
          the next time I work in that project. I still check a recalled fix
          against the code I have open.
        </p>
        <p>
          Auto-Learn is a separate step. In my setup, a turn with at least five
          tool calls qualifies for a learning pass. OMP can continue
          automatically for up to three extra model turns to decide what’s worth
          saving. That costs tokens, and crossing the threshold doesn’t
          guarantee a useful lesson.
        </p>
        <p>
          If a check fails, I edit the code, and the same check passes, OMP
          flags a possible lesson. I still need to explain the cause and show
          that the fix worked. A flaky test can pass on a retry.
        </p>
        <p>
          I use <code>learn</code> to save a specific finding. For a repeatable
          procedure, I can turn it into a skill. For example, a BrowserOS neo
          check could verify the account and page, capture the result, and close
          only the tabs it opened.
        </p>
        <h3>What a memory audit can fix</h3>
        <p>
          I now have a small skill called <code>memory-audit</code>. I run it in
          a project’s folder. It groups similar lessons, suggests which version
          to keep, and waits for my approval before it retires the rest. If an
          old version has a useful detail, that detail moves to the one I keep.
        </p>
        <p>
          I tried it on five synthetic lessons. Three survived, and the retired
          versions stopped appearing as lessons. The original chat turns were
          still there, so an old claim could still surface in recall. That’s why
          I don’t use the most frequently repeated memory as the final word.
        </p>
      </section>
      <section>
        {' '}
        <h2 id="second-brain">How my Second Brain works</h2>
        <p>
          Project memory helps an agent pick up where it left off. My Second
          Brain answers a different question: why did I make that decision, and
          does it still apply? I keep the answers in a folder of Markdown files
          called <code>Knowledge</code> on my PC. I ask Archivist about past
          decisions directly. Architect can also ask for a read-only lookup on a
          specific project. It gets a short answer with a source, not my private
          notes.
        </p>
        <KnowledgeFlow />
        <h3>What goes into a project note</h3>
        <p>
          When I accept a lasting change, the coordinator on my PC records the
          decision, the reason, and the evidence in the relevant project note.
          For a quantity field, I’d record why zero is valid, where the API
          preserves it, and which test covers bulk edits. I don’t need a
          transcript of every attempt. The Lead supplies evidence, and one
          coordinator writes the note so two agents don’t overwrite each other.
        </p>
        <p>
          I start at <code>Knowledge/Index.md</code>. Each decision links back
          to a dated session or lesson. When I change my mind, I mark only the
          old decision as superseded and keep its evidence. That lets me answer
          both “What applies now?” and “Why did we do it that way?”
        </p>
        <h3>What Archivist checks</h3>
        <p>
          <strong>Every day at 08:00 WIB</strong>, Archivist checks completed
          days on both machines. It reads filtered excerpts of user and
          assistant messages from Orca’s search index and lessons saved through{' '}
          <code>learn</code>. It skips raw tool output and ordinary
          auto-retained memories. Archivist advances each source’s review
          checkpoint only after saving the review. If my laptop is offline, its
          checkpoint stays put even if the PC review finished.
        </p>
        <p>
          <strong>On Mondays at 09:00 WIB</strong>, Archivist reviews the
          previous week. It merges duplicate reports, checks conflicting claims
          against their sources, and looks for recurring mistakes. The same
          session on two machines counts once. A monthly audit flags duplicates
          and older material for review. It never deletes a memory just because
          it’s old.
        </p>
        <h3>How the notes reach my laptop</h3>
        <p>
          The PC holds the original files. After a change, the sync script
          updates a local mirror, then sends the Markdown over Tailscale and
          checks each file’s hash on my laptop. If I edited a mirror
          independently, the script stops rather than overwrite that edit. If
          the laptop is offline, the next review retries the sync.
        </p>
        <p>
          The laptop sends filtered excerpts back for review. The two machines
          keep separate Mnemopi databases. I leave secrets out of both layers
          because a local note or recalled lesson can still become part of a
          prompt sent to a cloud model.
        </p>
        <p>
          I learned to check the dates covered by a review. One scheduled run
          finished while older days were still waiting. Archivist now starts
          with yesterday on the PC and then goes back to the unfinished dates.
          After a rescan I could account for December 24 through 30.
        </p>
        <p>
          The laptop gets the notes. It doesn’t inherit my PC’s global coding
          instructions. When I want to check an earlier decision from either
          machine,{' '}
          <Link href="/log/2027/local-rag">
            Local RAG points me to the source
          </Link>
          .
        </p>
      </section>
      <section>
        <h2 id="backup">A mirror isn’t a backup</h2>
        <p>
          If I accidentally remove a paragraph from the original and sync it,
          the mirror can faithfully reproduce the mistake. For that I need
          yesterday’s copy.
        </p>{' '}
        <p>
          My encrypted backups include the profiles, instructions, and schedules
          for my four Orca bots, my settings and skills for both Pi and OMP, my
          memory databases, and my shared notes.
        </p>
        <p>
          While I’m signed in, Windows Task Scheduler checks for changes hourly
          and runs a full backup every afternoon. The script encrypts each
          snapshot with <code>age</code> and uploads it to GitHub Releases in a
          private repository. I keep the recovery key outside Git.
        </p>
        <p>
          Once a month, the restore script downloads a snapshot, restores it to
          a temporary folder, and checks the files and databases. On a new PC,
          the script also downloads the model weights. I sign back in and
          reconnect my devices.
        </p>
      </section>
    </SetupEntry>
  )
}
