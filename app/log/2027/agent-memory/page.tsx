import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Six days with OMP: 256 lessons and a lot of duplicates',
  description:
    'I found three active lessons about one decision. Here’s why I changed when Auto-Learn writes to Mnemopi and how I checked a project for duplicates.',
  url: '/log/2027/agent-memory',
  published: '2027-01-01',
  updated: '2027-01-02',
}
export const metadata = setupMetadata(entry)

export default function AgentMemoryLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        After six days, Oh My Pi (OMP) had saved 256 lessons on my laptop. About
        a quarter had a near-duplicate. Three lessons covered the same decision.
        Two said I hadn’t made up my mind. The third said I had.
      </p>
      <p>
        All three were true when I wrote them. Now I keep reusable lessons
        separate from decisions I’ve confirmed. A note can explain why I
        approved a push last week. It can’t approve another one today.
      </p>
      <JumpLinks>
        <a href="#lessons">Lessons</a>
        <a href="#audit">Audit</a>
        <a href="#second-brain">Second Brain</a>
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
        <h3>Why I turned off background capture</h3>
        <p>
          After five tool calls, OMP used to make up to three more model
          requests to decide what to save. That background task could write a
          lesson, but it couldn’t use <code>recall</code> to see whether the
          project already had one.
        </p>
        <p>
          I kept Auto-Learn on and turned off automatic recall on both machines.
          Automatic recall could put an old lesson in the prompt before my
          extension could filter it. Now the agent calls <code>recall</code>
          during the task. Before it saves a lesson, the extension checks for a
          source and rejects duplicates in the results. A paraphrase can still
          slip through.
        </p>
        <p>
          Suppose a test times out, I edit the code and the next run passes. The
          first run might never have reached the assertion. For a fix to
          qualify, the same check has to finish with a failure before the edit
          and pass afterward. I still want an explanation of the cause.
        </p>
        <p>
          I also removed two skills that gave agents more leeway with
          credentials than I intended. One even told an agent to put a password
          in a shared instruction file. Agents now need a direct request from me
          to create or update a skill.
        </p>
      </section>
      <section>
        <h2 id="audit">What a memory audit can fix</h2>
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
        <h2 id="second-brain">What I share between machines</h2>
        <p>
          I don’t merge the two Mnemopi databases. A lesson about testing an
          empty field might help on either machine, but each project has its own
          rule for what an empty field means. I keep the rules I’ve confirmed in{' '}
          <Link href="/log/2027/second-brain">my Second Brain</Link>, a shared
          Markdown notebook. Saving a lesson doesn’t change that notebook.
        </p>
        <p>
          Both recalled lessons and notes an agent opens can reach a cloud
          model. I keep secrets out of both.
        </p>
      </section>
      <section>
        <h2 id="backup">What comes back after a restore</h2>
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
          After a restore I’d check that automatic recall is still off and
          search for a lesson I retired. If the old claim comes back, I want to
          know before the next coding session uses it.
        </p>
      </section>
    </SetupEntry>
  )
}
