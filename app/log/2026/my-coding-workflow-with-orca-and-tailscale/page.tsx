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
              <time dateTime="2026-12-28">2026/12/28</time>
            </div>
          </header>

          <p>
            I rarely write code on my phone. I use it to answer questions like{' '}
            <em>
              “Should the UI accept a missing ID, or should the API return one?”
            </em>
          </p>
          <p>
            Orca runs on my everyday Windows PC, the same{' '}
            <Link href="/log/2026/windows-home-server">home server</Link> I use
            for photos and files. I can start a build from my laptop, close the
            lid, and check the result on my phone. The build runs on the PC.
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
                    Host Orca and run builds, Docker containers, Chrome, and a
                    local language model.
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
                  <td>Read the ticket through Orca’s built-in integration.</td>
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
                  <th scope="row">Phoenix</th>
                  <td>Test web flows in my open Chrome session.</td>
                </tr>
                <tr>
                  <th scope="row">NexusWindows</th>
                  <td>Interact with native Windows dialogs.</td>
                </tr>
                <tr>
                  <th scope="row">GitHub Releases</th>
                  <td>
                    Store encrypted snapshots I can test on a fresh profile.
                  </td>
                </tr>
              </tbody>
            </table>
            <Infrastructure />
          </section>

          <section>
            <h2>Working away from my desk</h2>
            <p>
              I pair my laptop with the PC in{' '}
              <a href="https://orca.dev/">Orca</a> over{' '}
              <a href="https://tailscale.com/">Tailscale</a>. Orca’s Android app
              opens the same workspace without a public URL. I use separate Git
              worktrees on the PC to switch tasks without disturbing unfinished
              edits.
            </p>
            <p>
              A Discord webhook alerts me when a worker needs a decision. In my
              private channel, I type <code>/workers</code> to see what’s
              running or <code>/staff</code> to ask what’s blocked. KatsuBot
              connects out from the PC, so this works even if my phone loses
              Tailscale. If the PC sleeps, both routes go offline.
            </p>
          </section>

          <section>
            <h2>Who checks the fix?</h2>
            <p>
              I used to ask “Did we miss anything?” after the tests passed.
              Sometimes that uncovered a bug. Now Architect, one of my five Orca
              bots, checks the code before I get the report.
            </p>
            <p>
              For each task, Architect starts a temporary OMP session called the
              Lead Engineer. If a check fails, Architect sends the failing case
              back to that Lead and checks the revision.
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
                  <td>Checks for exposed services and other security risks.</td>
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

            <h3>Two passing tests and one wrong number</h3>
            <p>
              I gave Architect a JavaScript example and a mock report saying
              both tests passed. A manual quantity of <code>0</code> should
              override the suggested <code>6</code>. The single-row test used
              zero. The batch test used two.
            </p>
            <p>
              Architect tried zero in both paths. The single row returned{' '}
              <strong>0</strong> with <code>quantity ?? suggested</code>. The
              batch returned <strong>6</strong> because{' '}
              <code>quantity || suggested</code> treats zero as missing.
            </p>
            <p>
              Architect rejected the fix and flagged a skipped database test. We
              still didn’t know which value got saved.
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
              Take the missing ID. Making it optional would satisfy TypeScript,
              but the user still couldn’t open the record. Here’s how I’d split
              the work:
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
              That’s enough for me to reply from my phone:{' '}
              <em>“Keep the ID required. Fix the response.”</em>
            </p>
            <p>
              I allow up to four Leads across independent projects and six
              subagents per Lead, one level deep. Changes to the same code stay
              with one Lead.
            </p>

            <h3>Which model gets the job?</h3>
            <p>
              I use GPT-6.3 Astra at medium effort for Orchestrator and high for
              Architect and the Lead. GPT-6.1 Terra handles exploration; GPT-6.2
              Sol handles implementation and review. Archivist uses Terra for
              lookups and Astra for its weekly review.
            </p>
            <p>
              Treasurer and Sentinel run locally on{' '}
              <Link href="/log/2026/qwen4-strata">Qwen4-35B-A3B in Strata</Link>
              . I switched from Muse because long chats were slow to resume. For
              code changes, these bots send Orchestrator a stripped-down
              example, such as a financial calculation with made-up numbers.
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
          </section>

          <section>
            <h2>What OMP remembers</h2>
            <p>
              My first Phoenix test reported success, but Chrome showed{' '}
              <code>about:blank</code>. Separate commands kept losing the
              connection. With one <code>browser stream</code> process, I
              verified that GitHub Releases loaded in a background tab.
            </p>
            <p>
              Browser discovery returned a 404 on my PC, but a direct WebSocket
              worked. Since the address can change when Chrome restarts, I used
              OMP’s <code>learn</code> tool to save how to find it. NexusWindows
              only approves a new prompt for the local connection I just
              started.
            </p>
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
                  I turn repeatable procedures into skills, like attaching to
                  Chrome, checking navigation, and closing only the test tab.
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
            <h2>What survives a fresh install</h2>
            <p>
              When I added Architect, my backup script still listed four bots.
              Every backup could succeed and still leave out my code reviewer.
            </p>
            <p>
              Windows Task Scheduler checks for changes hourly while I’m signed
              in and takes a full snapshot each afternoon. I store the recovery
              scripts in a private GitHub repo and the <code>age</code>
              -encrypted snapshots in GitHub Releases.
            </p>
            <p>
              Each snapshot includes all five bot profiles, instructions,
              schedules, OMP settings, skills, memory databases, and shared
              notes. I keep the recovery key outside Git. On a new PC, I sign in
              again and download the model weights separately.
            </p>
            <p>
              I tested the fix by restoring both four- and five-bot snapshots.
              Once a month, I restore a snapshot to a temporary folder and check
              the files and databases.
            </p>
          </section>
        </article>
      </main>
      <BackToTop />
      <FooterLog />
    </>
  )
}
