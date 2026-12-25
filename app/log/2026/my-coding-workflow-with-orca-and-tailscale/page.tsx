import BackToTop from '@/components/home/back-to-top'
import FooterLog from '@/components/home/footer-log'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'

export default function CodingWorkflow() {
  return (
    <>
      <ToggleDarkMode />
      <main className="flex justify-center pt-12 pb-12 lg:pb-20">
        <article className="w-full max-w-[72ch] px-1 sm:px-4 [&_h2]:text-balance [&_h3]:text-balance">
          <header className="mb-8 text-center">
            <h1 className="mb-4 text-3xl font-bold text-balance text-blue-500 [text-shadow:1px_1px_0_rgb(255_255_255/100%)]">
              How I Work Across Devices with Orca and Tailscale
            </h1>
            <time
              dateTime="2026-12-25"
              className={cn(
                'text-slate-600 dark:text-white/80',
                editorialType.secondary
              )}
            >
              2026/12/25
            </time>
          </header>

          <p>
            I don’t particularly enjoy writing code on my phone. I do like being
            able to answer a question like{' '}
            <em>
              “Should the UI accept a missing ID, or should the API always
              return one?”
            </em>{' '}
            without walking back to my desk.
          </p>
          <p>
            To answer that, I need the failing test, the diff, and a few lines
            of context. Here’s how I get those onto my phone, and how I’ve tuned
            my coding agent to give me something worth reviewing.
          </p>

          <section>
            <h2>What runs where</h2>
            <p>
              My Windows PC runs the code, Docker containers, and Chrome.
              Whether I’m at my desk or on my phone, I’m looking at the same
              checkout.
            </p>
            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_th]:wrap-normal [&_td]:align-top">
              <caption className="sr-only">
                Tools in my development workflow
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Tool</th>
                  <th scope="col">What I use it for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Orca</th>
                  <td>Keep the terminal, chat, and diff together.</td>
                </tr>
                <tr>
                  <th scope="row">Tailscale</th>
                  <td>Reach my PC over a private network.</td>
                </tr>
                <tr>
                  <th scope="row">Oh My Pi (OMP)</th>
                  <td>Run agents with skills and project memory.</td>
                </tr>
                <tr>
                  <th scope="row">Linear</th>
                  <td>Read the ticket through OMP’s MCP connection.</td>
                </tr>
                <tr>
                  <th scope="row">Discord</th>
                  <td>Get a message when I need to weigh in.</td>
                </tr>
                <tr>
                  <th scope="row">Phoenix</th>
                  <td>Test web flows in my open Chrome session.</td>
                </tr>
                <tr>
                  <th scope="row">NexusWindows</th>
                  <td>Interact with native Windows dialogs.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2>Picking up a session away from my desk</h2>
            <p>
              I start in <a href="https://orca.dev/">Orca</a>. If I need to
              switch branches halfway through a fix, I open a separate Git
              worktree. My unfinished edits stay in the original checkout, and I
              don’t have to make a throwaway commit just to switch tasks.
            </p>
            <p>
              I pair my other devices with the desktop and use{' '}
              <a href="https://tailscale.com/">Tailscale</a> to reach it away
              from home. When Discord flags a blocker, I open the workspace in
              Orca’s Android app, read the terminal output, and reply to the
              agent that’s waiting.
            </p>
            <p>
              If my phone loses signal during a build, the build keeps running.
              The tradeoff is that my PC has to stay awake and online.
            </p>
          </section>

          <section>
            <h2>How I tune Oh My Pi</h2>
            <p>
              I run OMP in Orca’s terminal. I keep its replies short and its
              tool activity detailed. On my phone I want the answer first. At my
              desk I want to see which files it read and which tests it ran.
            </p>

            <h3>Give each agent a specific question</h3>
            <p>
              Take the missing ID. Making the field optional might satisfy
              TypeScript, but the user still can’t open the record. I want to
              know where the ID disappeared before anyone edits a file.
            </p>
            <ol className="list-decimal space-y-3 pl-6 marker:font-bold">
              <li>
                <strong>Trace the failure.</strong> An <code>explorer</code> can
                find the screens that read the ID while a{' '}
                <code>deep_explorer</code> follows it from the database query to
                the API response. Both have read-only access.
              </li>
              <li>
                <strong>Give the fix one owner.</strong> If the query returns
                the ID but the response drops it, a{' '}
                <code>quality_executor</code> can fix the mapping and add a
                regression test. The frontend still requires the ID.
              </li>
              <li>
                <strong>Check what could break.</strong> For a shared API, I ask
                a read-only reviewer to check the other callers. I want to see
                the failing case pass and a record that already worked still
                open.
              </li>
            </ol>
            <p className="mt-4">
              I use GPT-6.3 Astra for the main session, GPT-6.1 Terra for
              exploration, and GPT-6.2 Sol for implementation and review. I keep
              routine lookups at low reasoning effort and turn it up for changes
              that cross service boundaries.
            </p>
            <p>
              My limit is <strong>six concurrent agents, one level deep</strong>
              . Only the main session delegates. For a one-line fix, I’d rather
              read the line than coordinate a team to change it.
            </p>

            <h3>Keep rules short and load skills on demand</h3>
            <p>
              I put standing instructions in <code>AGENTS.md</code>: preserve
              unrelated edits, fix the component that broke the contract, and
              ask before committing or pushing. A repository can add its own
              rules. This portfolio, for example, uses Bun and has to export as
              a static site.
            </p>
            <p>
              I have over a hundred skills installed. OMP can see a short
              description of each one and open the full instructions when the
              task calls for them. A bug report calls for the debugging skill. A
              pull request calls for the writing guide. I don’t need the
              publishing checklist in the middle of tracing a database query.
            </p>
            <p>
              I use the same idea for command output. My RTK extension condenses
              common Git and test output before it reaches the agent. If a
              failure is unclear, I go back to the raw output for that command.
            </p>
          </section>

          <section>
            <h2>What I want OMP to remember</h2>
            <p>
              My first test with Phoenix’s <code>browser-cli</code> reported
              success. All I saw in Chrome was <code>about:blank</code>. That
              proved it could open a tab. I still had no idea whether it could
              finish a task in the background.
            </p>
            <p>
              Separate commands kept losing the connection and triggering
              Chrome’s permission dialog. I switched to one{' '}
              <code>browser stream</code> process. After one approval, Phoenix
              visited a GitHub repository, Issues, Pull Requests, and Releases
              in the same tab. I checked the URL, title, and visibility after
              each move. Releases finished loading while the tab was hidden.
            </p>
            <p>
              In a separate run, NexusWindows found Chrome’s native dialog and
              clicked Allow without taking focus. I only authorize the local
              connection I just started. A button labeled “Allow” is too little
              information to go on.
            </p>

            <h3>Save the lesson, not the live connection</h3>
            <p>
              This is where I use OMP’s <code>learn</code> tool. The useful
              detail was that the usual discovery request returned a 404 on my
              machine, but the direct browser WebSocket worked. The address can
              change when Chrome restarts. I want the agent to remember how to
              find it, not reuse yesterday’s address.
            </p>
            <dl className="space-y-3">
              <div>
                <dt className="font-bold">Project memory</dt>
                <dd>
                  I use Mnemopi with automatic retention and recall scoped to
                  each project. It can bring back a previous finding when I hit
                  a similar problem. I still check it against the current setup.
                </dd>
              </div>
              <div>
                <dt className="font-bold">Auto-learn</dt>
                <dd>
                  I set the minimum to five tool calls and cap the learning pass
                  at three turns. That gives a longer investigation a chance to
                  leave a useful note without starting another long session.
                </dd>
              </div>
              <div>
                <dt className="font-bold">Reusable skills</dt>
                <dd>
                  If I keep repeating a procedure, I can turn it into a managed
                  skill. For this browser check, I’d include how to attach, what
                  to verify after navigation, and how to close only the test
                  tab.
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h2>What survives a fresh install</h2>
            <p>
              I run a manual PowerShell backup of my agent instructions, skills,
              plugins, MCP settings, and memory databases. The script encrypts
              them with <code>age</code> before they go into a private GitHub
              repository. I keep the recovery key outside Git.
            </p>
            <p>
              I tested the restore in a separate folder. I checked that the
              plugin links resolved, the MCP paths pointed to the new location,
              and the memory databases opened. I still sign in again on a new
              PC.
            </p>
            <p>
              Back to that question on my phone. Once I can see that the query
              returned the ID and the response dropped it, my reply is short:{' '}
              <em>“Keep the ID required. Fix the response.”</em> I’ll review the
              full diff when I’m back at my desk.
            </p>
          </section>
        </article>
      </main>
      <BackToTop />
      <FooterLog />
    </>
  )
}
