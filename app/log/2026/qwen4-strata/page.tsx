import type { Metadata } from 'next'
import Image from 'next/image'
import type { ReactNode } from 'react'
import BackToTop from '@/components/home/back-to-top'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'
import styles from './benchmarks.module.css'

const headline =
  'How I Got Qwen4 Uncensored Running on Windows with Strata and a 16 GB GPU'
const description =
  'I reused the Qwen4 35B A3B model I had in Atomic Chat, got it running in Strata on an RTX 4080 SUPER, and tested it with Pi and Oh My Pi.'
const path = '/log/2026/qwen4-strata'
const published = '2026-12-23'
const image = '/log/qwen4-strata/drafting.png'
const imageAlt =
  'Qwen4 averaged 175.2 tokens per second with MTP and 206.6 with DFlash2 on the same rendering prompt.'
const keywords = [
  'Qwen4',
  'Strata',
  'Atomic Chat',
  'RTX 4080 SUPER',
  'DFlash2',
  'Oh My Pi',
]
const snippet =
  'mb-4 border-l-2 border-blue-500 bg-slate-100 p-4 text-sm leading-6 whitespace-pre-wrap dark:bg-slate-900'

type BenchmarkRow = [string, ...ReactNode[]]

function comparisonRow(
  test: string,
  unit: 's' | 'ms' | 'tokens/s',
  before: number,
  after: number,
  digits = { s: 3, ms: 0, 'tokens/s': 1 }[unit]
): BenchmarkRow {
  const format = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  const change = (after / before - 1) * 100
  const improved = unit === 'tokens/s' ? change > 0 : change < 0
  return [
    `${test} (${unit})`,
    format.format(before),
    format.format(after),
    change === 0 ? (
      '0.0%'
    ) : (
      <span
        className={
          improved
            ? 'text-green-700 dark:text-green-400'
            : 'text-red-700 dark:text-red-400'
        }
      >
        <span className="sr-only">
          {improved ? 'Improved by ' : 'Regressed by '}
        </span>
        <span aria-hidden="true">{change > 0 ? '+' : '−'}</span>
        {Math.abs(change).toFixed(1)}%
      </span>
    ),
  ]
}

function BenchmarkTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: string[]
  rows: BenchmarkRow[]
}) {
  return (
    <table
      className={cn(
        styles.benchmark,
        'text-sm tabular-nums sm:text-base [&_td]:text-right [&_td]:whitespace-nowrap [&_th]:wrap-normal [&_thead_th:not(:first-child)]:text-right'
      )}
    >
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...values]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {values.map((value, i) => (
              <td key={columns[i + 1]}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export const metadata: Metadata = {
  title: `${headline} | Katsuotz`,
  description,
  keywords,
  alternates: { canonical: path },
  openGraph: {
    type: 'article',
    title: headline,
    description,
    url: path,
    publishedTime: published,
    images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [image],
  },
}

export default function QwenStrataLog() {
  return (
    <>
      <ArticleStructuredData
        headline={headline}
        description={description}
        url={path}
        datePublished={published}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <ToggleDarkMode />
      <main className="mx-auto max-w-[820px] px-2 pt-12 pb-20 sm:px-8">
        <article className="[&_p_code]:bg-slate-100 [&_p_code]:px-1 [&_p_code]:text-[0.94em] dark:[&_p_code]:bg-slate-800 [&_a]:underline [&_a]:underline-offset-4">
          <header className="mb-7 text-center">
            <h1 className="text-balance text-3xl leading-tight font-bold text-blue-700 dark:text-blue-400">
              {headline}
            </h1>
            <p
              className={cn(
                'mt-3 text-slate-600 dark:text-slate-300',
                editorialType.secondary
              )}
            >
              Irfan Fakhri · <time dateTime={published}>2026/12/23</time>
            </p>
          </header>
          <p>
            I asked Qwen4 to count from 1 to 200. Twice. Both times I ran out of
            tokens while it was still thinking.
          </p>
          <p>
            That was my first speed test. On December 19 I already had Qwen4 35B
            A3B running in Atomic Chat on my Windows PC. I wanted to use it as a
            coding assistant, and I wanted to see how much faster I could make
            the copy I’d already downloaded. I had an RTX 4080 SUPER with 16 GB
            of VRAM and 64 GB of system RAM to work with.
          </p>
          <p>
            <a href="#benchmarks">Jump to the speed benchmarks</a> or{' '}
            <a href="#recall">see what Qwen remembered after compaction</a>.
          </p>

          <section>
            <h2>1. Find out what’s in the two files</h2>
            <p>
              I started with{' '}
              <a href="https://gist.github.com/eSPiYa/b6f9f476c60d1abb4d6f4ab3f113b6fd">
                eSPiYa’s Strata walkthrough
              </a>
              . The guide used IQ4_XS. My copy was{' '}
              <code>Qwen4-35B-A3B-Uncensored-AD-IQ3_S</code>, a different
              quantization split across two GGUF files. I needed to know which
              parts of the model each file held.
            </p>
            <p>
              The first file held all 40 main layers and an extra layer for
              multi-token prediction (MTP). The second held the per-layer
              embedding table in Q4_0 format. Strata could read that table
              directly. That saved me a conversion and gave me a good reason to
              leave the original download exactly where it was.
            </p>
            <p>
              I unpacked the Windows x86-64 Control bundle from{' '}
              <a href="https://github.com/Niko1221/Strata/releases/tag/v0.2.34">
                Strata v0.2.34
              </a>{' '}
              into a separate folder. It came with Python and the conversion
              tools. I saved <code>mtp_rt_from_gguf.py</code> from the
              walkthrough as <code>mtp.py</code> in that folder. In PowerShell,
              I set <code>$src</code> to the full path of the first GGUF file
              and ran these commands from the Strata folder.
            </p>
            <pre className={snippet}>
              <code>{String.raw`$py = '.\python\python.exe'

& $py tools/qwen4_split_gguf.py --gguf $src --out trunk.gguf
& $py tools/iq_pack.py --gguf trunk.gguf --out pack --compat-bf16
& $py mtp.py --tools tools --gguf $src --out mtp-rt
& $py -c "from pathlib import Path; from strata_control import qwen4_family as q; q.write_uniform_profile(Path('profile.bin'))"`}</code>
            </pre>
            <p>
              The first command separated the main network into{' '}
              <code>trunk.gguf</code>. The next two prepared the expert weights
              and the MTP layer. The last one gave Strata a starting profile for
              deciding which experts to keep on the GPU.
            </p>
          </section>

          <section>
            <h2>2. Get the right engine to load the model</h2>
            <p>
              I unloaded Qwen in Atomic Chat to free up the GPU. My first Strata
              launch failed anyway. The general CUDA engine stopped at{' '}
              <code>native experts: expert geometry is not whole blocks</code>.
              I downloaded the Windows CUDA 13 build of{' '}
              <code>strata-q4-lite</code> from the same release, checked its
              SHA-256 digest and unpacked it into a folder called{' '}
              <code>q4</code>.
            </p>
            <p>
              In <code>config.json</code> I pointed <code>exe</code> at{' '}
              <code>q4\strata.exe</code> and set <code>arch</code> to{' '}
              <code>qwen4exp_q4_lite</code>. These were the file arguments for
              that first working setup, shown relative to my Strata folder.
            </p>
            <pre className={snippet}>
              <code>{`--pack pack
--native trunk.gguf
--native-dense-gguf trunk.gguf
--ple-gguf <path to the second GGUF file>
--expert-profile profile.bin
--expert-cache auto
--mtp mtp-rt
--spec 3`}</code>
            </pre>
            <p>
              I used the tokenizer in <code>pack\tokenizer</code> and kept the
              vision encoder on the CPU. I used <code>strata-vision.exe</code>{' '}
              from the main CUDA bundle with Atomic Chat’s{' '}
              <code>mmproj.gguf</code>. The engine log showed the 10.7 GiB
              embedding table loading into system RAM. Only a subset of the
              experts had to fit on the GPU.
            </p>
            <p>
              Here’s my{' '}
              <a href="/log/qwen4-strata/mtp-128k.json" download="config.json">
                first working 128K configuration
              </a>
              . I’ve replaced my paths with <code>C:\QwenStrata</code> for the
              runtime and <code>C:\Models\Qwen4</code> for the downloads. With
              those paths adjusted, I started the server on loopback and waited
              for <code>ready</code>.
            </p>
            <pre className={snippet}>
              <code>{String.raw`.\python\python.exe -m serve.server --engine strata --config config.json --host 127.0.0.1 --port 8095 --offline`}</code>
            </pre>
            <p>
              In a second PowerShell window I checked the model ID, then asked
              for a reply. Listing a loaded model and getting it to generate a
              token are two separate checks.
            </p>
            <pre className={snippet}>
              <code>{`$api = 'http://127.0.0.1:8095/v1'
(Invoke-RestMethod "$api/models").data.id

$body = @{
  model = 'Qwen4-35B-A3B-IQ3_S'
  messages = @(@{role='user'; content='Reply only with OK'})
  chat_template_kwargs = @{enable_thinking=$false}
  max_tokens = 32
} | ConvertTo-Json -Depth 5

$request = @{
  Uri = "$api/chat/completions"
  Method = 'Post'
  ContentType = 'application/json'
  Body = $body
}
(Invoke-RestMethod @request).choices[0].message.content`}</code>
            </pre>
            <p>
              Once I got <code>OK</code>, I added the same URL and model ID to
              Pi’s <code>models.json</code> as an OpenAI-compatible provider
              called <code>strata</code>. I could now run{' '}
              <code>pi --model strata/Qwen4-35B-A3B-IQ3_S</code>. I also set
              Windows to launch the server at sign-in, with a check for an
              existing process so I wouldn’t load the model twice.
            </p>
          </section>

          <section>
            <h2>3. Check which drafter actually ran</h2>
            <p>
              Back to counting. With a 256-token limit, Atomic Chat’s llama.cpp
              backend averaged 74.4 tokens per second. Strata with MTP reached
              208.5 on the same prompt. Both stopped during reasoning. I’d
              measured how quickly each could produce 512 tokens across two
              runs. I still hadn’t seen either one count to 200.
            </p>
            <p>
              I raised the context limit in Strata and Pi to 262,144 tokens and
              tried a different test. I turned thinking off, allowed 512 output
              tokens and asked how a computer renders a 3D scene. This time I
              was comparing two ways to propose the next few tokens for Qwen to
              verify.
            </p>
            <p>
              I downloaded and converted the{' '}
              <a href="https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2">
                RadixArk DFlash2 drafter
              </a>
              . The server announced DFlash2 at startup, but the engine log
              didn’t show it running. I removed the MTP arguments, passed{' '}
              <code>--draft dflash2</code> and <code>--draft-model</code> with
              the path to the converted pack, and restarted. This was the line
              I’d been looking for.
            </p>
            <pre className={snippet}>
              <code>strata serve: DFlash2 drafter on</code>
            </pre>
            <figure className="my-6">
              <Image
                src={image}
                width={1200}
                height={630}
                alt={imageAlt}
                className="h-auto w-full"
              />
              <figcaption
                className={cn(
                  'text-center text-slate-600 dark:text-slate-300',
                  editorialType.secondary
                )}
              >
                Same 3D rendering prompt, two runs each. DFlash2 was about 18%
                faster. The prompt itself was short.
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 id="benchmarks" className="scroll-mt-6">
              4. Benchmarks on the RTX 4080 SUPER
            </h2>
            <p>
              On December 23 I timed a task I’d actually give Pi. I had it read
              two configuration files, compare four settings and tell me which
              one changed. The timer included launching Pi, calling the tools
              and writing the answer.
            </p>
            <p>
              I also timed 15 requests directly against Strata, five each for
              coding, writing and analyzing a 3,500-token inventory. After one
              warmup I streamed the replies with thinking off, temperature zero
              and a 192-token output limit. I report medians except for the
              total time across all 15 calls.
            </p>
            <h3>Before and after tuning</h3>
            <p>
              Both runs used Strata Control 0.1.92, Q4 Lite 0.1.89 and DFlash2
              at width seven. I changed two settings. I raised prefill from the
              automatic 8,192 tokens to 16,384 and lowered the VRAM reserve from
              768 to 640 MiB. The 15 calls finished <strong>7% sooner</strong>.
              Coding speed fell 2.7%.
            </p>
            <BenchmarkTable
              caption="Qwen4 throughput and elapsed time before and after tuning Strata"
              columns={['Test', 'Before', 'After', 'Change']}
              rows={[
                comparisonRow('15 calls', 's', 15.265, 14.197),
                comparisonRow('Code', 'tokens/s', 394.4, 383.9),
                comparisonRow('Writing', 'tokens/s', 205.4, 214.4),
                comparisonRow('Inventory', 'tokens/s', 237.7, 284.0),
                comparisonRow('First token at 16.7K', 'ms', 2151, 2020),
                comparisonRow('First token at 36.3K', 'ms', 4258, 4227),
                comparisonRow('Pi task', 'ms', 2106, 2076),
                comparisonRow('Pi reply', 'tokens/s', 310.4, 299.8),
              ]}
            />
            <p>
              I timed the first visible token twice at each longer input size,
              16,747 and 36,255 tokens. The 262,144-token setting is the context
              limit. I didn’t time a full window.
            </p>
            <p>
              Pi read both files and reported the correct values in all seven
              trials per setup. The 30 ms difference was small enough to get
              lost in the variation between runs. A separate test with a fixed
              expert cache hit 411.3 tokens per second on code, but Pi took 2.30
              seconds to finish.
            </p>
            <h3>Why I picked a 16,384-token prefill</h3>
            <p>
              Prefill is the work Strata does to read a prompt before it can
              reply. In an earlier pass I tried four batch sizes and two draft
              widths. Here’s how long I waited for the first visible token on
              the same 16,747-token prompt, once per combination.
            </p>
            <BenchmarkTable
              caption="Time to first visible token by prefill batch size and DFlash2 draft width"
              columns={['Prefill', 'Width 6', 'Width 7']}
              rows={[
                ['2,048', '2,781 ms', '2,734 ms'],
                ['4,096', '2,464 ms', '2,524 ms'],
                ['8,192', '2,108 ms', '2,102 ms'],
                ['16,384', '2,014 ms', '2,012 ms'],
              ]}
            />
            <p>
              The larger batch cut the wait at both widths. Changing the width
              at 16,384 made just 2 ms of difference, so I left it at seven. I
              then varied the GPU memory available to experts and the key and
              value cache. My{' '}
              <a href="/log/qwen4-strata/benchmarks.csv" download>
                benchmark data (CSV)
              </a>{' '}
              covers all 14 initial runs and four extended runs. Pi passed all
              70 file checks across those runs.
            </p>
            <details className="my-5">
              <summary className="cursor-pointer font-bold underline underline-offset-4">
                Separate benchmark for the Strata Control upgrade
              </summary>
              <p className="mt-3">
                Before tuning, I compared two versions of Control with the same
                Q4 Lite 0.1.89 engine and automatic prefill. The older server
                had been running for hours. I’d just restarted the newer one, so
                cache state and background load could account for some of the
                difference.
              </p>
              <BenchmarkTable
                caption="Qwen4 benchmark across two Strata Control versions"
                columns={['Test', '0.1.91', '0.1.92', 'Change']}
                rows={[
                  comparisonRow('15 calls', 's', 19.27, 15.34, 2),
                  comparisonRow('Code', 'tokens/s', 393.0, 384.7),
                  comparisonRow('Writing', 'tokens/s', 132.4, 200.5),
                  comparisonRow('Inventory', 'tokens/s', 172.8, 236.1),
                  comparisonRow('First token at 16.7K', 'ms', 2145.31, 2140.99),
                  comparisonRow('Pi task', 'ms', 2733, 2115),
                  ['Pi checks passed', '7/7', '7/7', '0.0%'],
                ]}
              />
            </details>
            <h3>The settings I kept</h3>
            <p>
              I use Qwen for all three tasks, so I picked the fastest setup
              across the 15 calls. Here are the settings I saved in my{' '}
              <a
                href="/log/qwen4-strata/dflash2-256k.json"
                download="config.json"
              >
                256K DFlash2 configuration
              </a>
              .
            </p>
            <pre className={snippet}>
              <code>{`--prefill 16384
--spec 7
--draft-conf 0.25
--expert-cache auto
--vram-reserve-mib 640
--kv int8
--kv-resident 32768
--max-context 262144`}</code>
            </pre>
          </section>

          <section>
            <h2>5. Check that Qwen can see an attachment</h2>
            <p>
              The vision encoder showed up in the startup log. After my
              experience with DFlash2, I wanted to see what made it all the way
              through a client. I added the same local model to Oh My Pi,
              enabled text and image input in <code>models.yml</code> and named
              the preset <code>qwen</code>.
            </p>
            <p>
              I made a plain white image with a blue circle above five digits. I
              called it <code>sample.png</code> so the filename wouldn’t give
              anything away.
            </p>
            <pre className={snippet}>
              <code>{`omp --preset qwen --no-session --no-tools -p '@sample.png' 'Read the number and identify the shape and color. One line.'`}</code>
            </pre>
            <p>
              It came back with <strong>73952, blue circle.</strong> That was
              enough to confirm the local image path worked.
            </p>
          </section>

          <section>
            <h2 id="recall" className="scroll-mt-6">
              What survived a long conversation?
            </h2>
            <p>
              My fictional project, Orion, had a cluster called{' '}
              <code>C5C808</code>. Near the end of a 200K-token conversation, I
              asked Qwen for the cluster again. With the full conversation it
              gave me the right answer. After Oh My Pi summarized the
              conversation, I got <code>null</code>.
            </p>
            <h3>How I tested recall</h3>
            <p>
              I ran six rounds. In each one I sent five made-up deployment
              identifiers, then pasted 2,330 rows of inventory data. Qwen only
              had to reply <code>ACK</code> after each message. Then I changed
              three values. For example, the owner changed from{' '}
              <code>9D055F</code> to <code>037266</code>.
            </p>
            <p>
              For the final turn I supplied all 30 labels and asked for one JSON
              object with their current values. I asked Qwen to use{' '}
              <code>null</code> for anything it couldn’t find. My script checked
              each value for an exact match. An old value counted as a miss.
              With the conversation intact, Qwen scored <strong>30/30</strong>.
            </p>
            <h3>Where the summary lost details</h3>
            <p>
              At the 196,608-token threshold, Qwen got all five identifiers from
              the first group and all five from the last. Of the 20 in between,
              it got just two. Both were values I’d repeated in the correction,{' '}
              <code>router</code> and <code>mirror</code>. The other 18 came
              back as <code>null</code>.
            </p>
            <p>
              I wrote a small <a href="#qwen-recall">extension for Oh My Pi</a>{' '}
              that adds short user messages back alongside the summary. With the
              same threshold and identifiers, Qwen’s score went from{' '}
              <strong>40% to 100%</strong>. This time it returned{' '}
              <code>C5C808</code> for the cluster and used all three corrected
              values.
            </p>
            <BenchmarkTable
              caption="Exact recall of 30 identifiers after Oh My Pi compacted the conversation"
              columns={['Threshold', 'Summary only', 'With excerpts', 'Gain']}
              rows={[
                [
                  '98,304',
                  '17/30',
                  '30/30',
                  <span className="text-green-700 dark:text-green-400">
                    +13
                  </span>,
                ],
                [
                  '196,608',
                  '12/30',
                  '30/30',
                  <span className="text-green-700 dark:text-green-400">
                    +18
                  </span>,
                ],
              ]}
            />
            <p>
              Gain counts additional correct answers. At 98,304 tokens, Oh My Pi
              compacted twice. I used a fresh set of identifiers for the run
              with excerpts at that threshold. The other four runs used the same
              values.
            </p>
            <details className="my-5">
              <summary className="cursor-pointer font-bold underline underline-offset-4">
                See the scores for each group of five
              </summary>
              <p className="mt-3">
                The two middle columns show recall with the summary alone. With
                excerpts, both thresholds gave the same scores.
              </p>
              <BenchmarkTable
                caption="Correct identifiers by position in the conversation, out of five per group"
                columns={['Group', '98,304', '196,608', 'With excerpts']}
                rows={[
                  ['1', '5/5', '5/5', '5/5'],
                  ['2', '0/5', '0/5', '5/5'],
                  ['3', '2/5', '2/5', '5/5'],
                  ['4', '0/5', '0/5', '5/5'],
                  ['5', '5/5', '0/5', '5/5'],
                  ['6', '5/5', '5/5', '5/5'],
                ]}
              />
              <p>
                Group five accounts for the entire five-answer gap between the
                two summary-only runs. It contained the parser, storage, proxy,
                index and shard identifiers.
              </p>
              <p>
                <a href="/log/qwen4-strata/recall.csv" download>
                  Download the results for all 30 labels across five runs (CSV)
                </a>
              </p>
            </details>
            <h3>Why I kept the 196,608-token threshold</h3>
            <p>
              With excerpts, both settings scored 30/30. At 196,608 tokens I
              only needed one compaction instead of two, and I still had 65,536
              tokens left in Qwen’s 262,144-token window at the trigger point.
              Here’s the setting I kept in Oh My Pi 19.8.11’s{' '}
              <code>config.yml</code>.
            </p>
            <pre className={snippet}>
              <code>{`compaction:
  modelThresholds:
    "strata/Qwen4-35B-A3B-IQ3_S": "f196608"`}</code>
            </pre>
            <p>
              Oh My Pi counts the incoming message too. In the summary-only run,
              it logged 167,545 tokens just before compaction. The next
              inventory export would have pushed the total past 196,608.
            </p>
            <h3 id="qwen-recall" className="scroll-mt-6">
              Download the Oh My Pi recall extension
            </h3>
            <p>
              <a
                href="/log/qwen4-strata/qwen-recall.ts"
                download="qwen-recall.ts"
              >
                Download qwen-recall.ts
              </a>{' '}
              and save it in <code>~/.omp/agent/extensions/</code>. Restart Oh
              My Pi with extensions enabled. The file targets the local{' '}
              <code>strata/Qwen4-35B-A3B-IQ3_S</code> model. If your names
              differ, edit <code>provider</code> and <code>modelId</code> at the
              top of the file.
            </p>
            <p>
              The extension looks back through the compacted part of the current
              conversation, stopping at the last reset. It picks up to 60
              distinct user messages, newest first, and skips anything over
              2,000 characters. That kept the short deployment notes and left
              out the inventory dumps. I capped the excerpts at 12,000
              characters total and put them back in chronological order so
              corrections follow the values they replace.
            </p>
            <p>
              Those excerpts go to the model again. The filter skips some common
              credential patterns, but it can miss sensitive text. To remove the
              extension, move the file out of the extensions folder and restart
              Oh My Pi.
            </p>
            <p>
              I ran each condition once. The 30/30 result tells me that Qwen
              could use the exact notes I put back in front of it. A design
              decision buried in a long code review could still disappear
              because the extension skips long messages.
            </p>
          </section>
        </article>
      </main>
      <BackToTop />
    </>
  )
}
