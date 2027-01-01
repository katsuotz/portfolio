import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { KnowledgeFlow } from '@/app/log/2026/my-ai-setup/diagrams'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Six days with OMP: 256 lessons and a lot of duplicates',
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
        All three were true when I wrote them. Now I keep two kinds of records:
        lessons an agent can reuse and decisions I’ve confirmed. Only the second
        kind tells the next agent which rule applies today.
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
          Mnemopi keeps a separate database of lessons for each project on each
          machine. When I reopen a project, OMP can recall a previous fix. I
          still check it against the code I have open.
        </p>
        <h3>Why I turned off background capture on my PC</h3>
        <p>
          After five tool calls, OMP used to make up to three more model
          requests to decide what to save. That background task could write a
          lesson, but it couldn’t use <code>recall</code> to see whether the
          project already had one.
        </p>
        <p>
          I kept Auto-Learn on. Now the agent checks memory while it’s still
          working on my request. My extension checks for a source and blocks
          matching text in the results. It can still miss two sentences that say
          the same thing in different words.
        </p>
        <p>
          For a bug fix, the extension looks for a failed check, an edit, and a
          pass on the same check. The agent still has to explain why the edit
          fixed the bug. A flaky test can pass on a retry.
        </p>
        <p>
          I also removed two skills that gave agents more leeway with
          credentials than I intended. One even told an agent to put a password
          in a shared instruction file. On my PC, agents now need a direct
          request from me to create or update a skill.
        </p>
        <h3>What a memory audit can fix</h3>
        <p>
          I now have a small skill called <code>memory-audit</code>. I run it in
          a project’s folder. It groups similar lessons, suggests which version
          to keep, and waits for my approval before it retires the rest. If an
          old version has a useful detail, that detail moves to the one I keep.
        </p>
        <p>
          I ran it on this portfolio’s project memory on my PC. One lesson said
          the arrow on my homepage pointed to my projects. The arrow now takes
          you to About. Another lesson still described a blinking animation bug
          I’d already fixed.
        </p>
        <p>
          I went from 20 active lessons to 9. The next scan found no groups of
          similar lessons. That’s a different count from the 256 on my laptop:
          this audit covered one project on one machine.
        </p>
        <p>
          Editing a lesson can leave an old fact that Mnemopi extracted from it.
          When a rule changes, I save the replacement, retire the old source,
          then search for the old claim again to see what comes back.
        </p>
      </section>
      <section>
        <h2 id="second-brain">Where I keep the decisions I’ve made</h2>
        <p>
          My Second Brain is a folder of Markdown notes called{' '}
          <code>Knowledge</code> on my PC. For a quantity field, the testing
          lesson might be “try zero in both save paths.” The decision is more
          specific: “In this app, zero is a valid quantity. Don’t replace it
          with the suggested value.”
        </p>
        <p>
          Two agents maintain these notes. Architect coordinates the coding work
          and records decisions I accept. Archivist checks past sessions for
          anything we missed. I can ask Archivist directly, or Architect can
          request a short answer with a source for one project.
        </p>
        <KnowledgeFlow />
        <h3>What goes into a project note</h3>
        <p>
          The agent that fixed the bug supplies the evidence. Architect adds the
          reason for the rule, the code that preserves zero, and the test that
          covers bulk edits. I don’t need a transcript of every attempt.
        </p>
        <p>
          I start at <code>Knowledge/Index.md</code>. Each decision links back
          to a dated session or lesson. When I change my mind, I mark only the
          old decision as superseded and keep its evidence. That lets me answer
          both “What applies now?” and “Why did we do it that way?”
        </p>
        <h3>What Archivist checks</h3>
        <p>
          One scheduled review finished while older days were still waiting. I
          now check which dates it covered. Archivist starts with yesterday on
          the PC, then goes back to unfinished dates. After a rescan I could
          account for December 24 through 30.
        </p>
        <p>
          <strong>Daily at 08:00 Jakarta time</strong>, Archivist checks
          completed days on both machines. It reads filtered excerpts of user
          and assistant messages from Orca’s search index and lessons saved
          through <code>learn</code>. It skips raw tool output and ordinary
          auto-retained memories. Archivist advances each source’s review
          checkpoint only after saving the review. If my laptop is offline, its
          checkpoint stays put even if the PC review finished.
        </p>
        <p>
          <strong>On Mondays at 09:00 Jakarta time</strong>, Archivist reviews
          the previous week. It merges duplicate reports, checks conflicting
          claims against their sources, and looks for recurring mistakes. The
          same session on two machines counts once. A monthly audit flags
          duplicates and older material for review. It never deletes a memory
          just because it’s old.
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
          for my Orca bots, my settings and skills for both Pi and OMP, my
          memory databases, and my shared notes. An older snapshot can bring
          back a skill I removed, so I check the skills before loading them.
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
