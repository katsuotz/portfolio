import Link from 'next/link'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import { orcaArticle } from '../orca'
import { Infrastructure } from './diagrams'

export default function MyAISetup() {
  return (
    <>
      <main id="main-content">
        <article>
          <EntryHeader
            title={orcaArticle.title}
            published="2026-12-25"
            updated="2027-01-02"
            author="Irfan Fakhri"
          />
          <p>
            I can start a build from my laptop, close the lid, and review the
            result on my phone. The build keeps running on my Windows PC at
            home.
          </p>
          <p>
            When I come back, I want to see what changed, whether the fix worked
            in a browser, and why we chose it. Here’s how I follow one bug from
            the first report to a note I can find again next week.
          </p>
          <JumpLinks>
            <a href="#setup">Devices</a>
            <a href="#work">Bug fix</a>
            <a href="#second-brain">Memory</a>
            <a href="#try-it">Sample project</a>
          </JumpLinks>
          <section>
            <h2 id="setup">What runs where</h2>
            <p>
              My{' '}
              <Link href="/log/2026/windows-home-server">
                Windows home server
              </Link>{' '}
              holds my working copies of the code. I use{' '}
              <a href="https://orca.dev/">Orca</a> to keep terminals, agents,
              and code changes together. My laptop and phone reach the PC over a
              private network I set up with{' '}
              <a href="https://tailscale.com/">Tailscale</a>.
            </p>
            <p>
              I can also run Oh My Pi (OMP) on the laptop itself. It has its own
              project memory and a copy of my Second Brain. Before I close the
              lid, I check which machine is running the build.
            </p>
            <Infrastructure />
            <p>
              Pi and OMP give the model tools to read files, edit code, and run
              checks. I use cloud models for much of the coding. On the PC, I
              run{' '}
              <Link href="/log/2026/qwen4-strata">
                Qwen4 on a 16 GB GPU with Strata
              </Link>
              . Code search runs on the CPU, so it doesn’t compete for that GPU
              memory.
            </p>
            <p>
              When I’m away, Discord tells me if a worker needs a decision. I
              can check its status there and open Orca to review the diff. Both
              routes depend on the PC staying awake.
            </p>
          </section>
          <section>
            <h2 id="work">What happens when I report a bug</h2>
            <p>
              Suppose a form suggests six items. I enter zero and save. The
              number stays at zero when I edit one row, but jumps back to six
              when I save several rows together.
            </p>
            <p>
              I send those steps to Architect. It uses local rules to pick a
              model for the Lead Engineer. If I know the field name, the Lead
              can start with a text search. If all I know is that bulk edits
              lose a value,{' '}
              <Link href="/log/2027/fast-context">
                Fast Context searches by behavior
              </Link>{' '}
              and ranks the files locally.
            </p>
            <p>
              If two fixes pass the same tests but make different trade-offs,
              the Lead can{' '}
              <Link href="/log/2027/jev">ask Jev for a second opinion</Link>.
              For that comparison, the router sends categories such as effort
              and impact. The code and the bug report stay out of the request.
            </p>
            <p>
              The Lead fixes the bulk save and runs the tests. Architect then
              tries both kinds of save in a browser and checks that zero
              survives a reload. If the app needs a login,{' '}
              <Link href="/log/2026/secretctl">
                Secretctl signs in through BrowserOS neo
              </Link>{' '}
              without putting the password in the chat.
            </p>
            <p>
              “Commit the bulk fix” leaves it on my machine. “Commit and push
              the bulk fix” covers both steps, even if a different session wrote
              the patch. Neither request includes an unrelated edit in the same
              file.
            </p>
            <p>
              A Lead can finish in a separate Git worktree while my main
              checkout still shows the bug. After a push, Architect checks
              whether the target branch on the remote contains the fix. It
              reports the state of my checkout separately. Before removing a
              worktree, I also want to know who’s using it and what would be
              lost.
            </p>
          </section>
          <section>
            <h2 id="second-brain">What I want to remember next week</h2>
            <p>
              “Try zero in both save paths” is a useful testing tip. “Zero is a
              valid quantity” is a product decision. I want the first one to
              help on another bug without accidentally applying the second one
              to a different project.
            </p>
            <p>
              I audit{' '}
              <Link href="/log/2027/agent-memory">OMP’s project memory</Link> on
              each machine. The decisions I’ve confirmed go into{' '}
              <Link href="/log/2027/second-brain">my Second Brain</Link>, a
              Markdown notebook I can check from either device.
            </p>
            <p>
              When I ask why we kept zero, I want a citation I can open.{' '}
              <Link href="/log/2027/local-rag">
                How my agents search past decisions
              </Link>{' '}
              follows that question from either machine back to the note. Fast
              Context answers a different question: where does the code enforce
              it today?
            </p>
          </section>
          <section>
            <h2 id="try-it">Try it with one decision</h2>
            <p>
              Start with the sample inventory note in my{' '}
              <a href="https://github.com/katsuotz/orca-agent-kit">
                Orca Agent Kit
              </a>
              . Ask why a quantity of zero should stay zero. Open the cited
              lines and see whether they actually answer the question. You can
              do that before setting up a server or a second agent.
            </p>
          </section>
          <EntryFooter />
        </article>
      </main>
    </>
  )
}
