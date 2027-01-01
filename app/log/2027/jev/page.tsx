import Link from 'next/link'
import { JevTopology } from '@/app/log/2026/my-ai-setup/diagrams'
import { JumpLinks } from '@/app/log/entry'
import { SetupEntry, setupMetadata } from '../setup-entry'

const entry = {
  title: 'Jev and the limits of delegated decisions',
  description:
    'Three requests in my usage log led me to trace which coding decisions Jev could actually change. I tested the revised rules across 2,304 synthetic comparisons.',
  url: '/log/2027/jev',
  published: '2027-01-01',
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
        I built a few tools so my coding agents in Oh My Pi (OMP) could ask Jev
        for a second opinion. I thought they were consulting it throughout the
        day. When I checked the usage log, I could account for every request
        with the experiments I’d run for this article.
      </p>
      <JumpLinks>
        <a href="#comparison">Three runs</a>
        <a href="#usage">Usage</a>
        <a href="#evidence">Evidence</a>
        <a href="#routing">Model selection</a>
        <a href="#advice">Trade-offs</a>
        <a href="#measurements">Results</a>
      </JumpLinks>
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
        <h2 id="usage">The usage numbers didn’t add up</h2>
        <p>
          By 16:02 UTC on January 1, my PC had logged three successful requests
          to Jev that day, totaling 1,165 input tokens. All three landed within
          two seconds. I’d run the comparison above, ranked two passages and
          asked for a model recommendation twice. Six tool calls, three
          requests.
        </p>
        <p>
          Of the three comparisons, only the routine one reached Jev. The other
          two stopped at local checks. Ranking also ran locally. Both model
          selection calls reached Jev, even though one result was labeled{' '}
          <code>local policy</code>.
        </p>
        <p>
          I’d also missed a gap in the other direction. OMP gave the agent a
          specific reminder to compare options when I wrote “Option A:” and
          “Option B:”. I usually just ask it to fix a bug. The interesting
          choices turn up later, while it’s reading the code.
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
        <h2 id="routing">Decisions that never needed inference</h2>
        <p>
          In <Link href="/log/2026/my-ai-setup">my agent setup</Link>, the
          Architect triages a task before assigning it to a new Lead. I called{' '}
          <code>jev_lead</code> twice for work in one module. A known cause
          returned GPT-6.2 Sol at high effort, labeled “local policy”. An
          unexplained cause returned GPT-6.3 Astra at high effort, credited to
          Jev.
        </p>
        <p>
          When I traced the code, the dispatch table had already picked both
          models before either request went out. If Jev agreed with enough
          confidence, it got the credit. If it disagreed, the table still won. I
          removed the request and kept the table. All 36 combinations of Lead
          state, finding and scope passed the routing checks.
        </p>
      </section>
      <section>
        <h2 id="advice">When a second opinion matters</h2>
        <p>
          Suppose two parser fixes pass the same tests. Reusing the standard
          helper means changing several modules. A new helper keeps the patch in
          one file but introduces a second convention. I’d normally favor reuse.
          Here I’d consider changing my mind.
        </p>
        <p>
          OMP now asks the agent to call <code>jev_decide</code> when it finds
          that kind of reversible trade-off, even if I never named the options.
          The agent still has to recognize it. The tool only consults Jev when
          the evidence is equally strong and each option has an advantage. My
          original uneven comparison now returns “Choose A” locally.
        </p>
        <JevTopology />
        <p>
          I accept a recommendation only with at least 95% confidence and a lead
          of at least 20 percentage points over the runner-up. Otherwise, or if
          the service is offline, the local rules decide. Identical comparisons
          made in parallel share a request. The agent can reuse an accepted
          answer until the end of that turn.
        </p>
        <p>
          I tested the parser example in a fresh OMP session with the adviser
          offline. The agent called the tool without A/B labels and got a local
          answer. When I gave it a verified helper that was also cheaper and
          narrower than the alternative, it skipped the tool entirely.
        </p>
      </section>
      <section>
        <h2 id="measurements">Measuring the overhead</h2>
        <p>
          Each option has 24 possible combinations of evidence, fit, impact and
          effort. I paired every option with every other option, including
          itself, across four decision types. That gave me 2,304 synthetic
          comparisons. I counted when each version would consult the provider,
          without sending the cases to Jev.
        </p>
        <p>
          The old rules would have sent 1,472 requests. The new rules would send
          144, a <strong>90.2% reduction</strong> on this matrix. I gave every
          combination equal weight. My daily work almost certainly doesn’t, so I
          can’t translate that percentage into a bill estimate.
        </p>
        <p>
          Across 50 local decisions on my PC, the median was 1.85 ms and the
          95th percentile was 2.34 ms, including the statistics write. Those
          timings exclude the coding agent’s own reasoning and any network call.
          The experiment tested when advice could change the result, not whether
          Jev would pick the better patch.
        </p>
        <p>
          <code>/jev stats</code> tells me when advice changed the local choice.
          I added <code>/turbo outcomes</code> to my copy of OMP Turbo to see
          what happened next. It groups turns by the model that answered and
          whether the agent used Jev. I can compare time, tokens, checks and
          corrections without saving the prompts in that report.
        </p>
        <p>
          One test caught an easy way to fool myself. An agent could write
          “Accepted” in an example review. I now count my verdict separately
          from what the agent reports. If I don’t give a verdict, the outcome
          stays unknown. Harder tasks may also draw more requests for advice, so
          a slower group alone wouldn’t tell me that Jev caused the delay.
        </p>
      </section>
    </SetupEntry>
  )
}
