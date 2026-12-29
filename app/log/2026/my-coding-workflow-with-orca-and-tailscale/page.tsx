import Link from 'next/link'
import BackToTop from '@/components/home/back-to-top'
import FooterLog from '@/components/home/footer-log'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'
import { AgentHierarchy, Infrastructure } from './diagrams'

export default function CodingWorkflow() {
  return (
    <>
      <ToggleDarkMode />
      <main className="flex justify-center pt-12 pb-12 lg:pb-20">
        <article className="w-full max-w-[72ch] px-1 sm:px-4 [&_h2]:text-balance [&_h3]:text-balance">
          <header className="mb-8 text-center">
            <h1 className="mb-4 text-3xl font-bold text-balance text-blue-500 [text-shadow:1px_1px_0_rgb(255_255_255/100%)]">
              How I Run Orca on My Home Server and Connect with Tailscale
            </h1>
            <div
              className={cn(
                'text-slate-600 dark:text-white/80',
                editorialType.secondary
              )}
            >
              <time dateTime="2026-12-25">2026/12/25</time> · Updated{' '}
              <time dateTime="2026-12-29">2026/12/29</time>
            </div>
          </header>

          <p>
            I can start a build from my laptop, close the lid, and review the
            result on my phone. The build keeps running on my Windows PC at
            home.
          </p>
          <p>
            That PC doubles as my{' '}
            <Link href="/log/2026/windows-home-server">home server</Link>. It
            runs <a href="https://orca.dev/">Orca</a> and keeps my projects in
            one place. I use <a href="https://tailscale.com/">Tailscale</a> to
            open the same workspace from my laptop or Android phone.
          </p>

          <section>
            <h2>What runs where</h2>
            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_th]:wrap-normal [&_td]:align-top">
              <caption className="sr-only">
                My home server and the tools I use to work remotely
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Component</th>
                  <th scope="col">What I use it for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Home server (Windows PC)</th>
                  <td>
                    Host Orca and run builds, Docker containers, BrowserOS neo,
                    and a local language model.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Orca</th>
                  <td>
                    Keep chats, worktrees, diffs, and scheduled jobs together.
                  </td>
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
                  <td>Read tickets directly in Orca.</td>
                </tr>
                <tr>
                  <th scope="row">Discord</th>
                  <td>Get alerts and check on workers through KatsuBot.</td>
                </tr>
                <tr>
                  <th scope="row">Strata</th>
                  <td>Run Qwen4 locally for two of my bots.</td>
                </tr>
                <tr>
                  <th scope="row">BrowserOS neo</th>
                  <td>Let OMP test web flows in its own background tabs.</td>
                </tr>
                <tr>
                  <th scope="row">NexusWindows</th>
                  <td>Interact with native Windows dialogs.</td>
                </tr>
                <tr>
                  <th scope="row">GitHub Releases</th>
                  <td>Store encrypted backups of my setup.</td>
                </tr>
              </tbody>
            </table>
            <Infrastructure />
          </section>

          <section>
            <h2>Working away from my desk</h2>
            <p>
              On my laptop, I review diffs and switch between Git worktrees
              without disturbing unfinished edits. On my phone, I mostly answer
              questions like{' '}
              <em>
                “Should the UI accept a missing ID, or should the API return
                one?”
              </em>
            </p>
            <p>
              Discord alerts me when a worker needs a decision. In my private
              channel, I use <code>/workers</code> to see what’s running and{' '}
              <code>/staff</code> to ask what’s blocked. KatsuBot connects to
              Discord from the PC, so my phone can reach it without Tailscale.
              Both routes go offline when the PC sleeps.
            </p>
          </section>

          <section>
            <h2>Who checks the fix?</h2>
            <p>
              I send a Linear ticket to Orchestrator. It hands the engineering
              work to Architect, who starts a temporary OMP session for the Lead
              Engineer.
            </p>
            <p>
              The Lead implements and tests the fix. Before I get the result,
              Architect reads the diff, traces the affected callers, and checks
              a case the tests might have missed. If it fails, the same Lead
              gets the failing case and Architect reviews the revision.
            </p>

            <AgentHierarchy />

            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_th]:wrap-normal [&_td]:align-top">
              <caption className="sr-only">
                Responsibilities of each role in the diagram
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Role</th>
                  <th scope="col">What they do</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Me</th>
                  <td>I set goals and approve changes.</td>
                </tr>
                <tr>
                  <th scope="row">Orchestrator</th>
                  <td>
                    Routes requests, tracks approvals, and flags blockers.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Architect</th>
                  <td>Independently checks the fix against my request.</td>
                </tr>
                <tr>
                  <th scope="row">Treasurer</th>
                  <td>Prepares my morning market briefing.</td>
                </tr>
                <tr>
                  <th scope="row">Sentinel</th>
                  <td>Reviews security settings and investigates incidents.</td>
                </tr>
                <tr>
                  <th scope="row">Archivist</th>
                  <td>Finds past decisions and reviews my notes.</td>
                </tr>
                <tr>
                  <th scope="row">Lead Engineer</th>
                  <td>Coordinates the fix and reports test results.</td>
                </tr>
                <tr>
                  <th scope="row">Explorer</th>
                  <td>Traces the failure to its source.</td>
                </tr>
                <tr>
                  <th scope="row">Executor</th>
                  <td>Implements the fix and adds a regression test.</td>
                </tr>
                <tr>
                  <th scope="row">Reviewer</th>
                  <td>Flags regressions and missing tests for the Lead.</td>
                </tr>
              </tbody>
            </table>

            <h3>What an independent review catches</h3>
            <p>
              Say a form suggests a quantity of <code>6</code> and I enter{' '}
              <code>0</code>. Saving one row with{' '}
              <code>quantity ?? suggested</code> keeps my zero. Saving a batch
              with <code>quantity || suggested</code> replaces it with six.
            </p>
            <p>
              A test that uses zero only for single rows misses the bug.
              Architect checks the same input in both paths and asks for
              evidence of what the database actually stores.
            </p>

            <h3>When a worker goes quiet</h3>
            <p>
              Every minute, a script in Orca checks for workers that exited
              without reporting back. It alerts me in Orca and Discord instead
              of retrying a job that may have already changed files. If Orca
              itself goes down, so does the check. I can still run OMP in a
              terminal on the PC.
            </p>
          </section>

          <section>
            <h2>Inside a Lead Engineer session</h2>
            <p>
              I answer the question on my phone:{' '}
              <em>“Keep the ID required. Fix the API response.”</em> Making the
              ID optional would silence TypeScript, but the user still couldn’t
              open the record.
            </p>
            <ol className="list-decimal space-y-3 pl-6 marker:font-bold">
              <li>
                <strong>Trace it.</strong> An <code>explorer</code> finds the
                screens that need the ID. A <code>deep_explorer</code> follows
                it from the database query to the API response.
              </li>
              <li>
                <strong>Fix it.</strong> If the query returns the ID but the
                response drops it, a <code>quality_executor</code> fixes the
                mapping and adds a regression test.
              </li>
              <li>
                <strong>Check it.</strong> A read-only reviewer checks other API
                callers and verifies that previously working records still open.
              </li>
            </ol>
            <p className="mt-4">
              I run up to four Leads across independent projects. Each Lead can
              use up to six subagents, one level deep. Changes to the same code
              stay with one Lead.
            </p>

            <h3>Which model gets the job?</h3>
            <p>
              Orchestrator and Architect use GPT-6.3 Astra at medium effort. The
              Lead uses Astra at high effort. GPT-6.1 Terra handles exploration,
              and GPT-6.2 Sol handles implementation and review. Archivist uses
              Terra for lookups and Astra for its weekly review.
            </p>
            <p>
              Treasurer and Sentinel run locally on{' '}
              <Link href="/log/2026/qwen4-strata">Qwen4-35B-A3B in Strata</Link>
              . When a task needs a code change, they send Orchestrator a
              minimal example with sensitive details removed.
            </p>

            <h3>Rules, skills, and command output</h3>
            <p>
              My <code>AGENTS.md</code> tells OMP to preserve unrelated edits,
              fix the component that broke the contract, and ask before a commit
              or push. This portfolio adds two requirements: use Bun and export
              a static site.
            </p>
            <p>
              OMP loads full skill instructions only when needed. RTK shortens
              Git and test output. If a failure is unclear, I read the raw log.
            </p>

            <h3>What can I check from my phone?</h3>
            <p>
              I asked OMP to open a demo site and send me a screenshot on
              Discord. I got a picture of the sign-in form instead of the
              dashboard. That told me the site was up and the browser needed
              a login before I could check anything behind it.
            </p>
            <p>
              I use{' '}
              <a href="https://docs.browseros.com/neo/mcp">BrowserOS neo</a>{' '}
              for these checks. I added its local MCP address to{' '}
              <code>~/.omp/agent/mcp.json</code>. You can find the address
              under <em>Connected agents</em> in BrowserOS. My global{' '}
              <code>AGENTS.md</code> tells OMP and its subagents to keep related
              checks in one BrowserOS task. They can take a screenshot and
              close their tabs without touching mine.
            </p>
          </section>

          <section>
            <h2>What OMP remembers</h2>
            <dl className="space-y-3">
              <div>
                <dt className="font-bold">Project memory</dt>
                <dd>
                  Mnemopi automatically saves and recalls findings per project.
                  I verify them against the current code.
                </dd>
              </div>
              <div>
                <dt className="font-bold">Auto-learn</dt>
                <dd>
                  I require at least five tool calls and cap the learning pass
                  at three turns.
                </dd>
              </div>
              <div>
                <dt className="font-bold">Reusable skills</dt>
                <dd>
                  I use OMP’s <code>learn</code> tool to save steps I can repeat.
                  For a browser check, I want the agent to verify the account
                  and page each time, even if I was signed in yesterday.
                </dd>
              </div>
            </dl>

            <h3>What I share between machines</h3>
            <p>
              I keep dated Markdown notes on the PC with the reason for each
              decision and a link to the evidence. I mirror them to my laptop
              over Tailscale. Archivist reviews sessions and lessons from both
              machines daily and checks for conflicting or duplicate notes
              weekly.
            </p>
            <p>
              I leave secrets out. Even a local note can reach a cloud model
              when an agent recalls it.
            </p>
          </section>

          <section>
            <h2>How I back up and restore the setup</h2>
            <p>
              Each snapshot includes all five Orca bot profiles, their
              instructions and schedules, my OMP settings and skills, memory
              databases, and shared notes.
            </p>
            <p>
              While I’m signed in, Windows Task Scheduler checks for changes
              hourly and runs a full backup every afternoon. The script encrypts
              each snapshot with <code>age</code> and uploads it to GitHub
              Releases in a private repository. I keep the recovery key outside
              Git.
            </p>
            <p>
              Once a month, the restore script downloads a snapshot, restores it
              to a temporary folder, and checks the files and databases. On a
              new PC, the script also downloads the model weights. I sign back
              in and reconnect my devices.
            </p>
          </section>
        </article>
      </main>
      <BackToTop />
      <FooterLog />
    </>
  )
}
