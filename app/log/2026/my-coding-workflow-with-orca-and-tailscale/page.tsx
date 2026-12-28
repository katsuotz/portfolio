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
            I don’t particularly enjoy writing code on my phone. I do like being
            able to answer a question like{' '}
            <em>
              “Should the UI accept a missing ID, or should the API always
              return one?”
            </em>{' '}
            without walking back to my desk.
          </p>
          <p>
            Orca runs on my everyday Windows PC. It doubles as my{' '}
            <Link href="/log/2026/windows-home-server">home server</Link>, the
            same machine that stores my photos and shares my files. When I open
            Orca on my phone, I’m looking at a session running back home.
          </p>
          <p>
            I used to follow a green test report with one more message:{' '}
            <em>“Did we miss anything?”</em> Sometimes that second look turned
            up a bug. I wanted the agent to take that look before my phone
            buzzed.
          </p>

          <section>
            <h2>What runs on my home server</h2>
            <p>
              I keep the Git checkout on the PC. If I start a build from my
              laptop and check the result on my Android phone, both devices see
              the same files and terminal output. There’s no second checkout to
              keep in sync.
            </p>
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
            <h2>Picking up a session away from my desk</h2>
            <p>
              I start in <a href="https://orca.dev/">Orca</a>. If I need to
              switch branches halfway through a fix, I open a separate Git
              worktree. My unfinished edits stay in the original checkout, and I
              don’t have to make a throwaway commit just to switch tasks.
            </p>
            <p>
              I pair my laptop with the home server in Orca and connect over{' '}
              <a href="https://tailscale.com/">Tailscale</a>. That keeps the
              workspace private. I don’t need to put Orca on a public URL. When
              I need to read a diff on my phone, I open the same workspace in
              Orca’s Android app.
            </p>
            <p>
              For a quick check, I use a private Discord channel. A webhook
              tells me when a worker needs a decision. My Discord bot, KatsuBot,
              handles the other direction. I can type <code>/workers</code> to
              see what’s running or <code>/staff</code> to ask what’s blocked.
              The bot connects out from the PC, so I can still check on it if my
              phone can’t reach the private network.
            </p>
            <p>
              If my phone loses signal, the build keeps running on the PC. If
              the PC goes to sleep, the build pauses and I lose access through
              both Orca and Discord.
            </p>
          </section>

          <section>
            <h2>Who checks the fix?</h2>
            <p>
              I keep five bots in Orca. Each has its own chat, instructions, and
              memory. Two of them handle a coding request before I see the
              result.
            </p>
            <p>
              <strong>Orchestrator</strong> keeps track of what I asked for,
              what I’ve approved, and what would count as fixed. It sends the
              ticket and those checks to <strong>Architect</strong>, which
              starts a separate Oh My Pi session in the right project. I call
              that session the <strong>Lead Engineer</strong>. It lasts for the
              assignment. I don’t keep a sixth bot around between jobs.
            </p>
            <p>
              The Lead can ask Architect a question halfway through a fix. When
              the Lead reports back, Architect opens the diff, follows the
              callers, and tries a case the tests might have missed. If it finds
              a problem, the same Lead gets the failing input and a chance to
              fix it. Architect checks the revision before Orchestrator reports
              back to me.
            </p>

            <AgentHierarchy />
            <h3>Two passing tests and one wrong number</h3>
            <p>
              I gave the bots a small JavaScript example and a fictional report
              from a Lead: the fix was ready and the tests were green. The rule
              was simple. If someone entered a quantity, even <code>0</code>, it
              had to override the suggested value of <code>6</code>.
            </p>
            <p>
              The single-row test used zero. The batch test used two. Both
              passed. Architect tried zero in both paths and got two different
              answers: <strong>0 for a single row, 6 for a batch.</strong> The
              fix used <code>quantity ?? suggested</code> for a single row. The
              batch still used <code>quantity || suggested</code>, which treats
              zero as missing.
            </p>
            <p>
              Architect rejected the change on the first pass. It also pointed
              out that the database test had been skipped. We knew what the
              functions returned, but we hadn’t proved what got saved. That’s
              the distinction I want in the message on my phone.
            </p>

            <h3>What happens when a worker goes quiet</h3>
            <p>
              An Orca automation checks once a minute for workers that exited
              without reporting back. A small script does the check, so an idle
              minute doesn’t cost a model call. If a report is missing, I get an
              alert in Orca and Discord. I don’t automatically retry the job. A
              worker could have finished writing a file before it lost the
              connection.
            </p>
            <p>
              That check runs inside Orca, so it can’t tell me when Orca itself
              is down. I can still run OMP directly in a terminal on the PC.
            </p>
          </section>

          <section>
            <h2>Inside a Lead Engineer session</h2>
            <p>
              The Lead decides whether to do the work directly or split it among
              OMP’s specialist agents. I keep replies short and tool activity
              detailed. On my phone I want the answer first. At my desk I want
              to see which files the agents read and which tests they ran.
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
              Architect can run up to four Leads across independent projects.
              Inside each OMP session I allow up to six concurrent subagents,
              one level deep. If two changes touch the same code, I keep them
              with one Lead. For a one-line fix, I’d rather read the line than
              coordinate a team to change it.
            </p>

            <h3>Which model gets the job?</h3>
            <p>
              Orchestrator runs GPT-6.3 Astra at medium reasoning effort.
              Architect and the Lead both use Astra at high by default. The
              useful difference is that Architect starts from the original
              request and can question the Lead’s assumptions. Inside OMP, I use
              GPT-6.1 Terra for exploration and GPT-6.2 Sol for implementation
              and code review.
            </p>
            <p>
              The other three bots have narrower jobs.{' '}
              <strong>Archivist</strong> uses Terra to look up past decisions
              and Astra for a weekly review. <strong>Treasurer</strong> prepares
              my morning market briefing. <strong>Sentinel</strong> checks
              things like whether a service is reachable from somewhere it
              shouldn’t be.
            </p>
            <p>
              Treasurer and Sentinel run on{' '}
              <Link href="/log/2026/qwen4-strata">Qwen4-35B-A3B in Strata</Link>{' '}
              on my PC. I switched those chats from Muse because picking up a
              long conversation was slow. If either bot needs a code change, it
              sends Orchestrator a stripped-down example. A financial
              calculation, for instance, can be tested with made-up numbers.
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
              OMP sees a short description of each installed skill and opens the
              full instructions when the task calls for them. A bug report calls
              for the debugging skill. A pull request calls for the writing
              guide. I don’t need the publishing checklist in the middle of
              tracing a database query.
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

            <h3>What I share between machines</h3>
            <p>
              A project memory helps the next OMP session. For a decision I want
              to find from either computer, I keep a dated Markdown note with
              the reason and a reference to the evidence. My local search tool
              can point me to a file and line. I still open the source before
              relying on it.
            </p>
            <p>
              The PC holds the main copy. Archivist reviews indexed sessions and
              saved lessons from both machines daily, then checks for duplicates
              and conflicting decisions each week. I mirror the notes to my
              laptop over Tailscale. I keep secrets out of them: even a locally
              stored note can end up in a cloud model’s context when an agent
              recalls it.
            </p>
          </section>

          <section>
            <h2>What survives a fresh install</h2>
            <p>
              I used to run a PowerShell backup by hand. Now Windows Task
              Scheduler checks for changes every hour while I’m signed in and
              takes a full snapshot every afternoon, even if only a memory
              database changed.
            </p>
            <p>
              The recovery scripts live in a private GitHub repository. The
              snapshots go into GitHub Releases as <code>age</code>-encrypted
              archives. They include the five bot profiles, their instructions
              and schedules, my OMP settings, skills, memory databases, and
              shared notes. I keep the recovery key outside Git and download the
              large model weights again on a fresh machine.
            </p>
            <p>
              When I added Architect, I checked the backup script. It still
              listed four bots. Every scheduled run could have succeeded while
              leaving out the one responsible for reviewing my code.
            </p>
            <p>
              I added the fifth bot, downloaded the encrypted release, and
              restored it into a temporary folder. I also tested that the older
              four-bot snapshots still work. That isolated restore now runs once
              a month. It checks the files and databases, but I still have to
              sign in again on a new PC.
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
