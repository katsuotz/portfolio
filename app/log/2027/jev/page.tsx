import Link from 'next/link'
import { JevTopology } from '@/app/log/2026/my-ai-setup/diagrams'
import { JumpLinks } from '@/app/log/entry'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Jev and the limits of delegated decisions',
  description:
    'I gave Jev the same two implementation options three times. Changing only the scope made my coding agent choose, inspect, or wait for approval.',
  url: '/log/2027/jev',
}
export const metadata = setupMetadata(entry)

export default function JevLog() {
  return (
    <SetupEntry {...entry}>
      <p>
        I’m happy to let a coding agent pick a validation helper. I still want a
        say in whether a customer can order zero units. Both choices can fit on
        the same line of code.
      </p>
      <p>
        That distinction got me interested in what I was delegating to Jev, a
        set of local tools I use with Oh My Pi. I ran a small experiment with
        the tool that compares two technical options. The most useful result was
        the one where it declined to pick a winner.
      </p>
      <JumpLinks>
        <a href="#comparison">Three runs</a>
        <a href="#evidence">Evidence</a>
        <a href="#routing">Model selection</a>
      </JumpLinks>
      <JevTopology />
      <section>
        <h2 id="comparison">Two options, three different answers</h2>
        <p>
          I deliberately made the comparison uneven. Option A used an existing
          approach I’d marked as verified, with a narrow impact and low effort.
          B was an untested alternative with a wider impact and more work. Those
          labels are all <code>jev_decide</code> gets about the options. It
          never saw a diff or a test result.
        </p>
        <p>
          I kept the decision type at <code>implementation</code> and changed
          one input: the scope of the decision.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <code>routine</code> returned <strong>Choose A</strong>. The agent
            could proceed and still had to verify the change.
          </li>
          <li>
            <code>missing_facts</code> returned <strong>INSPECT first</strong>.
            The next step was a read-only check to fill the gap.
          </li>
          <li>
            <code>owner_required</code> returned <strong>HOLD</strong>. The
            agent could continue independent work while waiting for approval.
          </li>
        </ul>
        <p>
          The first run printed <code>Jev 100.0%</code>. I could have called a
          broken implementation “verified” and sent exactly the same inputs.
          That percentage tells me nothing about whether the code passes.
        </p>
      </section>
      <section>
        <h2 id="evidence">What would settle the question?</h2>
        <p>
          Take the quantity example from my{' '}
          <Link href="/log/2027/local-rag">project notes experiment</Link>.
          Suppose the app replaces zero with a default on save. Before asking me
          anything, the agent can find the save handler, read the tests and look
          for an earlier decision about zero.
        </p>
        <p>
          I tried a smaller version of that search with <code>jev_rerank</code>.
          I asked “Where does the app set a default quantity?” and supplied two
          short passages, in this order:
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>“We agreed that zero is valid.”</li>
          <li>
            “The save handler sets a default quantity when the field is absent.”
          </li>
        </ol>
        <p>
          It returned position 2. That’s where I’d start reading for a bug in
          the save path. If I were reviewing the proposed behavior, I’d want the
          source behind passage 1. Keeping only the top hit would lose the one
          piece of evidence that could settle the product question.
        </p>
        <p>
          This is where I draw the line between inspecting and waiting. If the
          rule is already documented, the agent can check that it still applies
          and test zero alongside an omitted quantity. If nobody has decided
          what zero means, another search through the handler can only tell me
          what the app happens to do today.
        </p>
      </section>
      <section>
        <h2 id="routing">The same distinction showed up in model selection</h2>
        <p>
          In <Link href="/log/2026/my-ai-setup">my agent setup</Link>, the
          Architect triages a task before assigning it to a new Lead. I tried
          two calls to <code>jev_lead</code> for work confined to one module.
          With the cause marked as settled, local policy picked GPT-6.2 Sol at
          high effort. With the cause unexplained, Jev picked GPT-6.3 Astra at
          high effort.
        </p>
        <p>
          The module count stayed the same. What changed was how much the Lead
          had to figure out. The tool returned a model and an effort setting; it
          didn’t start a worker or switch a running session. I haven’t compared
          the two models on the same bug, so these runs tell me how the routing
          works, not which model would fix it faster.
        </p>
        <p>
          The part I’d review first now is the label the agent chose before
          calling Jev. If it marks a new business rule as routine, the
          comparison can work exactly as designed and still give me the wrong
          outcome. For the quantity bug, I’d rather see a link to the decision
          about zero than a perfect score for the patch.
        </p>
      </section>
    </SetupEntry>
  )
}
