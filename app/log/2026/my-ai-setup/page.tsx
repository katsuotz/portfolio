import Link from 'next/link'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import { orcaArticle } from '../orca'
import {
  AgentHierarchy,
  Infrastructure,
  KnowledgeFlow,
  RetrievalFlow,
} from './diagrams'

export default function CodingWorkflow() {
  return (
    <>
      <main id="main-content">
        <article>
          <EntryHeader
            title={orcaArticle.title}
            published="2026-12-25"
            updated="2026-12-31"
          />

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

          <JumpLinks>
            <a href="#setup">What runs where</a>
            <a href="#second-brain">Second Brain</a>
            <a href="#try-it">Try it yourself</a>
          </JumpLinks>

          <section>
            <h2 id="setup">What runs where</h2>
            <p>
              I use Pi and Oh My Pi (OMP) as coding agents, not as models. They
              connect to language models and give them tools to read files, edit
              code, and run checks. All four of my Orca bots currently use OMP.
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
                  <th scope="row">Coding agents</th>
                  <td>
                    Read, edit, and test code using models and project skills.
                  </td>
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
                  <td>
                    Let my coding agents test web flows in background tabs.
                  </td>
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
              <code>/architect</code> to ask what’s blocked. I give approvals in
              Orca, not through Discord. KatsuBot connects to Discord from the
              PC, so my phone can reach it without Tailscale. Both routes go
              offline when the PC sleeps.
            </p>
          </section>

          <section>
            <h2>Who checks the fix?</h2>
            <p>
              I used to send Linear tickets through a separate bot that passed
              them on to Architect. Since Architect already assigns the work and
              reviews the fix, I cut out that extra step. Now I send the ticket
              straight to Architect, who starts a temporary coding agent session
              for the Lead Engineer.
            </p>
            <p>
              The Lead implements and tests the fix. Before I get the result,
              Architect reads the diff, traces the affected callers, and checks
              a case the tests might have missed. If it fails, the same Lead
              gets the failing case and Architect reviews the revision. If the
              same bug fails review twice, a fresh Lead on a stronger model
              takes over.
            </p>

            <p>
              If the Lead asks whether to push a fix, Architect asks me
              directly. The push waits for my approval, even if every test
              passed.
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
                  <th scope="row">Architect</th>
                  <td>
                    Assigns work, flags blockers, and independently checks the
                    fix against my request.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Treasurer</th>
                  <td>Sends my morning market briefing directly to me.</td>
                </tr>
                <tr>
                  <th scope="row">Sentinel</th>
                  <td>
                    Investigates security issues and brings code changes to
                    Architect.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Archivist</th>
                  <td>
                    Maintains my notes and answers my questions about past
                    decisions.
                  </td>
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
              itself goes down, so does the check. I can still run a coding
              agent in a terminal on the PC.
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
              Architect runs on GPT-6.3 Astra at medium effort. For each ticket,
              it picks the Lead’s model and effort level, which sets how much
              the model reasons before it acts:
            </p>
            <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_th]:wrap-normal [&_td]:align-top">
              <caption className="sr-only">
                How Architect picks a model for each Lead Engineer
              </caption>
              <thead className="bg-slate-100 dark:bg-white/10">
                <tr>
                  <th scope="col">Lead</th>
                  <th scope="col">When Architect picks it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">GPT-6.2 Sol, high effort</th>
                  <td>
                    The default. The cause is clear and the fix stays in one
                    module.
                  </td>
                </tr>
                <tr>
                  <th scope="row">GPT-6.3 Astra, medium effort</th>
                  <td>
                    The cause is clear, but the fix crosses modules or services.
                  </td>
                </tr>
                <tr>
                  <th scope="row">GPT-6.3 Astra, high effort</th>
                  <td>
                    The cause is still unclear, the same bug failed review
                    twice, or the change touches permissions, security, or a
                    data migration.
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Architect takes a quick look at the code before choosing. If it
              can’t open the code, it judges by how complex the ticket sounds.
              The Lead starts right after that, and I get a one-line reason for
              each choice.
            </p>
            <p>
              Inside a Lead session, GPT-6.1 Terra handles exploration, and Sol
              handles implementation and review. Archivist uses Terra for
              lookups and Astra for its weekly review.
            </p>
            <p>
              Treasurer and Sentinel run locally on{' '}
              <Link href="/log/2026/qwen4-strata">Qwen4-35B-A3B in Strata</Link>
              . I discuss finances directly with Treasurer. When Sentinel finds
              a security issue that needs a code change, it sends Architect a
              minimal example with sensitive details removed.
            </p>

            <h3>Why I stopped using Astra high for every Lead</h3>
            <p>
              In about a day, my agents used 78% of my weekly Codex limit. The
              token logs from both machines accounted for it. Leads made up 54%
              of the usage at API prices. Every one of them ran on Astra, which
              costs four times as much per token as Sol.
            </p>
            <p>
              For Architect and the Leads, 56% of the cost came from rereading
              long conversations from cache. Each ticket now gets a fresh Lead,
              so it doesn’t carry the last ticket’s history. Revisions still go
              back to the same Lead.
            </p>
            <p>
              Lowering Astra’s effort won’t save much by itself. Reasoning
              tokens were only about 2% of what the Leads cost. I use medium
              when the cause is already known and save high for bugs that need
              more digging.
            </p>
            <p>
              I still need to see whether Sol needs more revisions on real
              tickets, and how much of the weekly limit this saves.
            </p>

            <h3>What my first test missed</h3>
            <p>
              My first version of these rules passed a test on small, made-up
              tickets. Then three real tickets came in, and Architect chose
              Astra high for all of them. Two were recurring or unexplained
              bugs, so that made sense. The third was about date labels on a
              chart.
            </p>
            <p>
              I had saved Astra high for unclear causes, but I never told
              Architect to open the code first. It had only read the tickets.
            </p>
            <p>
              I added the code check and tried three more made-up tickets. A
              leftover date label went to Sol. A discount missing from both the
              API response and the checkout page went to Astra medium. An
              occasional duplicate email went to Astra high. The updated rules
              haven’t been through a batch of real tickets yet.
            </p>

            <h3>Rules, skills, and command output</h3>
            <p>
              My <code>AGENTS.md</code> tells my coding agents to preserve
              unrelated edits, fix the component that broke the contract, and
              ask before a commit or push. This portfolio adds two requirements:
              use Bun and export a static site.
            </p>
            <p>
              My coding agents load full skill instructions only when needed.
              RTK shortens Git and test output. If a failure is unclear, I read
              the raw log.
            </p>

            <h3>What can I check from my phone?</h3>
            <p>
              I asked OMP to open a demo site and send me a screenshot on
              Discord. I got a picture of the sign-in form instead of the
              dashboard. That told me the site was up and the browser needed a
              login before I could check anything behind it.
            </p>
            <p>
              I use{' '}
              <a href="https://docs.browseros.com/neo/mcp">BrowserOS neo</a> for
              these checks. For OMP, I added its local MCP address to{' '}
              <code>~/.omp/agent/mcp.json</code>. You can find the address under{' '}
              <em>Connected agents</em> in BrowserOS. My global{' '}
              <code>AGENTS.md</code> tells my agents to keep related checks in
              one BrowserOS task. They can take a screenshot and close their
              tabs without touching mine.
            </p>
          </section>

          <section>
            <h2>What Auto-Learn remembers</h2>
            <p>
              Yesterday’s successful login tells me very little about today’s
              browser session. The useful lesson is to check which account is
              active and which page loaded before trusting a screenshot.
            </p>
            <p>
              I use Mnemopi as OMP’s local memory. Each project gets its own
              database. OMP can retain a completed turn and recall relevant
              context the next time I work in that project. I still check a
              recalled fix against the code I have open.
            </p>
            <p>
              Auto-Learn is a separate step. In my setup, a turn with at least
              five tool calls qualifies for a learning pass. OMP can continue
              automatically for up to three extra model turns to decide what’s
              worth saving. That costs tokens, and crossing the threshold
              doesn’t guarantee a useful lesson.
            </p>
            <p>
              If a check fails, I edit the code, and the same check passes, OMP
              flags a possible lesson. I still need to explain the cause and
              show that the fix worked. A flaky test can pass on a retry.
            </p>
            <p>
              I use <code>learn</code> to save a specific finding. For a
              repeatable procedure, I can turn it into a skill. For example, a
              BrowserOS neo check could verify the account and page, capture the
              result, and close only the tabs it opened.
            </p>

            <h3>Why I added a memory audit</h3>
            <p>
              A learning pass can’t see the lessons saved by earlier passes, so
              it sometimes saves the same fact again. After six days, OMP on my
              laptop had 256 lessons. About a quarter of them had a near-copy,
              and only one old version had been retired. One topic had three
              active lessons: two said I hadn’t decided yet, and the third
              recorded my decision.
            </p>
            <p>
              I now have a small skill called <code>memory-audit</code>. I run
              it in a project’s folder. It groups similar lessons, suggests
              which version to keep, and waits for my approval before it retires
              the rest. If an old version has a useful detail, that detail moves
              to the one I keep.
            </p>
            <p>
              In a made-up project, it cut five lessons to three, and the
              retired ones stopped coming back as lessons. I haven’t run it on
              my real memory yet. It also leaves saved chat turns alone, so an
              old statement can still be recalled from one.
            </p>
          </section>

          <section>
            <h2 id="second-brain">How my Second Brain works</h2>
            <p>
              Project memory helps an agent pick up where it left off. My Second
              Brain answers a different question: why did I make that decision,
              and does it still apply? I keep the answers in a folder of
              Markdown files called <code>Knowledge</code> on my PC. I ask
              Archivist about past decisions directly. Architect can also ask
              for a read-only lookup on a specific project. It gets a short
              answer with a source, not my private notes.
            </p>

            <KnowledgeFlow />

            <h3>What goes into a project note</h3>
            <p>
              When I accept a change, Architect records the decision, the
              reason, and the evidence in the relevant project note. For the
              missing ID bug, I’d want to know which API dropped the ID and
              which test proved the fix. I don’t need a transcript of every
              attempt. The Lead supplies evidence, and one coordinator writes
              the note so two agents don’t overwrite each other.
            </p>
            <p>
              I start at <code>Knowledge/Index.md</code>. Each decision links
              back to a dated session or lesson. When I change my mind, I mark
              only the old decision as superseded and keep its evidence. That
              lets me answer both “What applies now?” and “Why did we do it that
              way?”
            </p>

            <h3>What Archivist checks</h3>
            <p>
              <strong>Every day at 08:00 WIB</strong>, Archivist checks
              completed days on both machines. It reads filtered excerpts of
              user and assistant messages from Orca’s search index and lessons
              saved through <code>learn</code>. It skips raw tool output and
              ordinary auto-retained memories. Archivist advances each source’s
              review checkpoint only after saving the review. If my laptop is
              offline, its checkpoint stays put even if the PC review finished.
            </p>
            <p>
              <strong>On Mondays at 09:00 WIB</strong>, Archivist reviews the
              previous week. It merges duplicate reports, checks conflicting
              claims against their sources, and looks for recurring mistakes.
              The same session on two machines counts once. A monthly audit
              flags duplicates and older material for review. It never deletes a
              memory just because it’s old.
            </p>

            <h3>How the notes reach my laptop</h3>
            <p>
              The PC holds the original files. After a change, the sync script
              updates a local mirror, then sends the Markdown over Tailscale and
              checks each file’s hash on my laptop. If I edited a mirror
              independently, the script stops rather than overwrite that edit.
              If the laptop is offline, the next review retries the sync.
            </p>
            <p>
              The laptop sends filtered excerpts back for review. The two
              machines keep separate Mnemopi databases. I leave secrets out of
              both layers because a local note or recalled lesson can still
              become part of a prompt sent to a cloud model.
            </p>
          </section>

          <section>
            <h2>How my agents look up past decisions</h2>
            <p>
              Suppose I ask Archivist,{' '}
              <em>
                “What was our previous decision about a quantity of zero?”
              </em>{' '}
              I want the reason we kept zero, not a fresh guess about what
              sounds right. In that bot’s Orca chat, a lookup can run before the
              model answers and return a reference such as{' '}
              <code>inventory.md:12</code>. Archivist can open those lines and
              explain that zero was an explicit choice, not a missing value.
            </p>
            <p>That one bug is a good way to tell the four pieces apart:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Mnemopi memory</strong> stores project experience so the
                agent can pick up where it left off, such as which API path we
                worked on.
              </li>
              <li>
                <strong>Auto-Learn</strong> runs after qualifying work to save a
                reusable lesson, such as testing zero in both save paths.
              </li>
              <li>
                <strong>Knowledge</strong> is my curated Markdown record of the
                decision I accepted: zero must stay zero, and here’s why.
              </li>
              <li>
                <strong>Retrieval-augmented generation (RAG)</strong> searches
                the sources allowed for this chat when I ask. It points me to
                the decision without saving a lesson or editing the note.
              </li>
            </ul>

            <RetrievalFlow />

            <h3>What each bot can search</h3>
            <p>
              In my OMP setup, a lookup extension sends queries over a Windows
              named pipe to a CPU-only service on my PC. The service uses the
              current bot home or Git worktree to choose one in-memory SQLite
              index before it searches. There’s no shared index across all my
              chats.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Archivist</strong> searches the curated{' '}
                <code>Knowledge</code> Markdown on the PC.
              </li>
              <li>
                <strong>Architect and Sentinel</strong> each search their own
                Markdown memory, not each other’s.
              </li>
              <li>
                <strong>Treasurer</strong> searches its own memory and completed
                market briefings. Those reports are dated evidence, not live
                prices.
              </li>
              <li>
                <strong>A Git worktree</strong> can be searched manually for
                tracked Markdown and source-code declarations. The index keeps
                symbol names and locations, not function bodies.
              </li>
            </ul>

            <h3>How it finds a useful source</h3>
            <p>
              SQLite full-text search ranks keyword matches with BM25, so terms
              like <em>quantity</em> still count. BGE-M3 embeddings look for
              similar meaning even if the note says <em>amount</em> instead. The
              service combines the two rankings, then an mMARCO model reranks a
              short list against the full query.
            </p>
            <p>
              A citation tells me where to look, not what to believe. I open the
              permitted original at the cited lines and follow its source if
              needed. For the zero example, I’d check the current save paths and
              the regression test before claiming the fix still holds. If the
              index is partial or unavailable, I check a known source directly
              or say I couldn’t verify the answer.
            </p>

            <h3>When it runs and what leaves the PC</h3>
            <p>
              Automatic lookup is limited to new, short history questions in the
              four main bot chats. It looks for cues like <em>previous</em> or{' '}
              <em>keputusan</em> and skips prompts over 360 characters, prompts
              with images, and certain sensitive or no-search requests. For a
              narrower follow-up, I can use <code>local_search</code>. Explicit
              search returns up to five results.
            </p>
            <p>
              The index uses selected sources, not full chat transcripts, and
              filters likely secrets in searchable text. I still leave secrets
              out of notes. Only my local Qwen endpoint gets temporary passages.
              Hosted models get references, though an authorized file they
              explicitly open can still enter their prompt.
            </p>

            <h3>When search should return nothing</h3>
            <p>
              The old search could return five references to a question my notes
              couldn’t answer. I’m testing a version that can return none. It
              leaves superseded decisions and daily and weekly reports out of
              routine searches, but I can still ask for their history. Automatic
              lookup gets at most three documents and 600 tokens.
            </p>
            <p>
              For 14 days, both versions run on the same queries. Only the
              original results reach the chat. I’ll review the comparison before
              deciding whether to switch.
            </p>
            <p>
              In a separate test, I ran 100 queries in English, Indonesian, or a
              mix of both. Average context fell from 836 to 404 tokens, but p95
              retrieval time rose from 112 to 213 ms. The new search found the
              expected evidence in the first three results for 88 of 89
              answerable questions and in the first five for all 89.
            </p>
            <p>
              It returned nothing for all 10 unrelated questions, refused the
              out-of-scope request, and surfaced no stale guidance in the
              current-answer checks. I used some holdout cases to tune the
              search, so this is a regression test, not an independent
              evaluation. It measures whether I found the evidence, not whether
              the model gave a good answer.
            </p>
          </section>

          <section>
            <h2 id="try-it">Try it with your own project</h2>
            <p>
              I put the four <code>SOUL.md</code> templates, the Auto-Learn
              settings, the memory audit skill, and the review prompts in the{' '}
              <a href="https://github.com/katsuotz/orca-agent-kit">
                Orca Agent Kit
              </a>
              . You can start with Archivist and the sample inventory note. Ask
              why a quantity of zero should stay zero, then open the cited lines
              and check the reason for yourself.
            </p>
            <p>
              The kit also has an optional, runnable example of local hybrid
              search over Markdown. It lets you try keyword and semantic search
              on sample notes without installing my private service or accessing
              any of my bot memories or reports.
            </p>
          </section>

          <section>
            <h2>How I back up and restore the setup</h2>
            <p>
              My encrypted backups include the profiles, instructions, and
              schedules for my four Orca bots, my settings and skills for both
              Pi and OMP, my memory databases, and my shared notes.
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
      <EntryFooter
        related={{
          url: '/log/2026/qwen4-strata',
          title:
            'How I Got Qwen4 Uncensored Running on Windows with Strata and a 16 GB GPU',
        }}
      />
    </>
  )
}
