import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { AgentHierarchy } from '@/app/log/2026/my-ai-setup/diagrams'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'How I Pick a Coding Agent and Check Its Work',
  description:
    'A ticket about a date label taught me to look at the code before choosing a model. Here’s how my Lead Engineer and Architect test a fix independently.',
  url: '/log/2027/agent-review',
}
export const metadata = setupMetadata(entry)

export default function AgentHierarchyLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        Three tickets came in. My agent picked GPT-6.3 Astra at high effort for
        all three. Two bugs were hard to pin down. The third was a date label on
        a chart.
      </p>
      <p>
        I’d given Architect, my coding coordinator in Orca, a rule for handling
        unclear bugs. I’d forgotten to tell it to open the code before deciding
        what was unclear.
      </p>
      <JumpLinks>
        <a href="#model">Model choice</a>
        <a href="#review">Review</a>
        <a href="#approval">Approval</a>
      </JumpLinks>
      <section>
        <h2 id="model">What I check before starting a Lead</h2>
        <p>
          I used to pass tickets through another bot on the way to Architect.
          Now I send them directly. Architect checks the likely source of the
          bug and how far the fix reaches. Unless I’ve picked a model myself, a
          small local tool called <code>jev_lead</code> takes those categories,
          without the ticket text, and returns a model and effort level for a
          fresh Lead Engineer session.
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
                The default. The cause is clear and the fix stays in one module.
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
                The cause is still unclear, the same bug failed review twice, or
                the change touches permissions, security, or a data migration.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          A reopened ticket can still go to Sol if all that’s left is a label in
          one component. If I’m tuning a local tool or benchmarking a model, Sol
          is also the default. Architect checks that the session actually
          started with the requested settings and tells me why it picked them.
        </p>
        <h3>Why I care about the cost of an old conversation</h3>
        <p>
          In about a day, my agents used 78% of my weekly Codex limit. The token
          logs from both machines accounted for it. Leads made up 54% of the
          usage at API prices. Every one of them ran on Astra, which at the
          rates I used cost four times as much per token as Sol.
        </p>
        <p>
          For Architect and the Leads, 56% of the cost came from rereading long
          conversations from cache. Each ticket now gets a fresh Lead, so it
          doesn’t carry the last ticket’s history. Revisions still go back to
          the same Lead.
        </p>
        <p>
          Lowering Astra’s effort won’t save much by itself. Reasoning tokens
          were only about 2% of what the Leads cost. I use medium when the cause
          is already known and save high for bugs that need more digging.
        </p>
        <p>
          After adding the code check, I tried three synthetic tickets. The
          leftover label went to Sol, a missing discount across the API and
          checkout page went to Astra medium, and an intermittent duplicate
          email went to Astra high. That showed the rule could distinguish the
          cases. It didn’t tell me how often a cheaper Lead would need a second
          attempt.
        </p>
      </section>
      <section>
        <h2 id="review">
          One person owns the edit. Someone else tries the fix.
        </h2>
        <p>
          The Lead decides how to make and test a change within scope. If two
          tasks touch the same code, Architect settles who edits it. The other
          agent can still trace callers or check a separate path.
        </p>
        <AgentHierarchy />
        <p>
          Take a record that won’t open because its ID is missing. Making the ID
          optional would silence TypeScript. It wouldn’t let me open the record.
        </p>
        <ol className="list-decimal space-y-3 pl-6 marker:font-bold">
          <li>
            <strong>Trace it.</strong> An <code>explorer</code> finds the
            screens that need the ID. A <code>deep_explorer</code> follows it
            from the database query to the API response.
          </li>
          <li>
            <strong>Fix it.</strong> If the query returns the ID but the
            response drops it, a <code>quality_executor</code> fixes the mapping
            and adds a regression test.
          </li>
          <li>
            <strong>Check it.</strong> A read-only reviewer checks other API
            callers and verifies that previously working records still open.
          </li>
        </ol>
        <p>
          Inside a Lead session, I use Terra to explore and Sol to implement or
          review. The Lead reports the revision, the checks, and what happened.
          Architect reads the diff and tests the behavior independently. For a
          web flow, that means opening the matching revision in BrowserOS neo
          and starting where a user would. If the check requires a login, I use{' '}
          <Link href="/log/2026/secretctl">Secretctl</Link>.
        </p>
        <h3>What an independent review catches</h3>
        <p>
          Say a form suggests a quantity of <code>6</code> and I enter{' '}
          <code>0</code>. Saving one row with <code>quantity ?? suggested</code>{' '}
          keeps my zero. Saving a batch with <code>quantity || suggested</code>{' '}
          replaces it with six.
        </p>
        <p>
          A test that uses zero only for single rows misses the bug. Architect
          checks the same input in both paths and asks for evidence of what the
          database actually stores.
        </p>
        <p>
          When the check fails, the same Lead gets the failing case. If the same
          defect comes back for a second revision, I start a fresh Lead on Astra
          high. If Architect can’t run a required check, the task stays blocked.
        </p>
      </section>
      <section>
        <h2 id="approval">What still needs me</h2>
        <p>
          I don’t want a message asking whether to run the next test. I do want
          one if the correct behavior is undecided. Should an empty quantity and
          a zero mean the same thing? That’s my call. Once I decide, the team
          can test both paths and record the reason in{' '}
          <Link href="/log/2027/agent-memory">my Second Brain</Link>.
        </p>
        <p>
          Passing review doesn’t authorize a commit or a push. I can approve
          both together, but approving a commit alone leaves it on the PC.
        </p>
        <h3>When a worker goes quiet</h3>
        <p>
          Every minute, a script in Orca checks for workers that exited without
          reporting back. It alerts me in Orca and Discord instead of retrying a
          job that may have already changed files. If Orca itself goes down, so
          does the check. I can still run a coding agent in a terminal on the
          PC.
        </p>
      </section>
    </SetupEntry>
  )
}
