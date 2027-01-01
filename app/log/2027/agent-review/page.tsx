import Link from 'next/link'
import { JumpLinks } from '@/app/log/entry'
import { AgentHierarchy } from '@/app/log/2026/my-ai-setup/diagrams'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Switching between Sol and Astra for coding tickets',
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
        <h2 id="model">How I choose a model for each ticket</h2>
        <p>
          I send each ticket directly to Architect. It checks two things: can we
          explain the bug, and how many parts of the app need to change? Then it
          starts a fresh coding agent for that ticket. I call that agent the
          Lead Engineer.
        </p>
        <p>
          Unless I pick the model myself, a local tool called{' '}
          <code>jev_lead</code> uses those two answers to recommend a model and
          how much time it should spend reasoning. It never needs the ticket
          text.
        </p>
        <table className="text-sm leading-relaxed sm:text-base [&_th]:align-top [&_th]:wrap-normal [&_td]:align-top">
          <caption className="sr-only">
            How Architect picks a model for each Lead Engineer
          </caption>
          <thead className="bg-slate-100 dark:bg-white/10">
            <tr>
              <th scope="col">Model and effort</th>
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
          In about a day, my agents used 78% of my weekly Codex limit. To see
          where it went, I priced the tokens from both machines at the API rates
          at the time. Lead sessions accounted for 54% of that estimated cost.
          They all used Astra, then four times the price of Sol per token.
        </p>
        <p>
          For Architect and the Leads, 56% of the cost came from rereading long
          conversations from cache. Each ticket now gets a fresh Lead, so it
          doesn’t carry the last ticket’s history. Revisions still go back to
          the same Lead.
        </p>
        <p>
          Reasoning tokens accounted for only about 2% of the Leads’ estimated
          cost. That’s why I changed which model gets the ticket instead of just
          turning down Astra’s reasoning effort.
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
        <h2 id="review">The Lead fixes the bug. Architect tests it again.</h2>
        <p>
          The Lead decides how to make and test a change within scope. If two
          tasks touch the same code, Architect settles who edits it. The other
          agent can still trace callers or check a separate path.
        </p>
        <AgentHierarchy />
        <p>
          Imagine a form that suggests a quantity of six. I type zero. Saving
          one row works, but saving several at once puts six back. Here’s how
          I’d split the work inside the Lead’s session.
        </p>
        <ol className="list-decimal space-y-3 pl-6 marker:font-bold">
          <li>
            <strong>Find the difference.</strong> An explorer using Terra
            follows the value through both save buttons. The single-row handler
            uses <code>quantity ?? suggested</code>. The bulk handler uses{' '}
            <code>quantity || suggested</code>.
          </li>
          <li>
            <strong>Fix the fallback.</strong> In JavaScript, <code>||</code>{' '}
            treats zero as a reason to use the suggestion. The executor using
            Sol changes the bulk handler to <code>??</code>, which uses the
            suggestion only for <code>null</code> or <code>undefined</code>.
          </li>
          <li>
            <strong>Check both cases.</strong> A read-only reviewer using Sol
            checks that the tests cover an explicit zero and a missing value. A
            test for a single row alone would have passed before the fix.
          </li>
        </ol>
        <h3>What the browser check adds</h3>
        <p>
          The Lead reports which revision it tested and what passed. Architect
          opens that revision in BrowserOS neo, using{' '}
          <Link href="/log/2026/secretctl">Secretctl for sign-in</Link> if
          needed. It saves zero both ways, reloads the page, and checks the
          stored quantity. Seeing zero in the input before saving proves very
          little.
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
          Architect and the Lead work out routine technical questions together.
          If a simulation can’t show what a model will return, the Lead runs a
          small test on a private copy with synthetic data and existing credits.
          The live workflow stays untouched.
        </p>
        <p>
          I decide whether to expand the scope or push the fix. Passing review
          alone doesn’t authorize a push.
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
