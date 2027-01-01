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
            updated="2027-01-01"
            author="Irfan Fakhri"
          />
          <p>
            I can start a build from my laptop, close the lid, and review the
            result on my phone. The build keeps running on my Windows PC at
            home.
          </p>
          <p>
            The part I care about is what happens when I come back. Can I see
            what the agent changed? Did anyone try the fix in a browser? And if
            I ask about it next week, can I find the reason we chose that fix?
          </p>
          <JumpLinks>
            <a href="#setup">The setup</a>
            <a href="#work">One bug</a>
            <a href="#second-brain">Memory</a>
            <a href="#try-it">Try it</a>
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
              and diffs together. My laptop and phone connect over{' '}
              <a href="https://tailscale.com/">Tailscale</a>.
            </p>
            <Infrastructure />
            <p>
              Pi and Oh My Pi (OMP) are the programs that give a model tools to
              read files, edit code, and run checks. I use cloud models for much
              of the coding. For local inference I run{' '}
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
              Suppose I enter a quantity of zero and the app saves six. I send
              the example straight to Architect, the agent that coordinates my
              coding work. It checks the code and picks a Lead Engineer for that
              ticket.
            </p>
            <p>
              If I know the field name, a text search is a good start. If all I
              know is that bulk edits lose a value,{' '}
              <Link href="/log/2027/fast-context">
                Fast Context searches by behavior
              </Link>{' '}
              and returns a short list of files to read.
            </p>
            <p>
              The Lead can fix and test the problem within scope. Architect then
              tries the change independently, including the path through the
              browser. If that needs a login,{' '}
              <Link href="/log/2026/secretctl">
                Secretctl signs in through BrowserOS neo
              </Link>{' '}
              without putting the password in the chat.
            </p>
            <p>
              I still decide whether to commit or push. I wrote up{' '}
              <Link href="/log/2027/agent-review">
                how I choose a model for the ticket and what the second check
                catches
              </Link>
              , including a case where a passing test would miss the bug.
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
              OMP keeps project memory on each machine. I keep accepted
              decisions in a separate set of Markdown notes on the PC.{' '}
              <Link href="/log/2027/agent-memory">
                How I maintain my Second Brain
              </Link>{' '}
              covers the audit, the laptop mirror, and what I back up.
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
