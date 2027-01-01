import type { Metadata } from 'next'
import { EntryFooter, EntryHeader, JumpLinks } from '@/app/log/entry'
import ArticleStructuredData from '@/components/seo/article-structured-data'
import { orcaArticle } from '../../2026/orca'

const headline = 'How I Made Code Search Faster in Oh My Pi Without a GPU'
const description =
  'I built a local search tool for Oh My Pi and tested it on 7,410 indexed files. The biggest win was knowing when to skip work.'
const url = '/log/2027/fast-context'
const published = '2027-01-01'
const image = '/about-finisher.webp'
const keywords = [
  'Oh My Pi',
  'Fast Context',
  'ColGrep',
  'ripgrep',
  'code search',
]

export const metadata: Metadata = {
  title: `${headline} | Katsuotz`,
  description,
  keywords,
  alternates: { canonical: url },
  openGraph: {
    type: 'article',
    title: headline,
    description,
    url,
    publishedTime: published,
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [image],
  },
}

function SearchTopology() {
  return (
    <figure className="my-7 border-y border-slate-300 py-5 dark:border-slate-700">
      <svg
        data-preserve-strokes=""
        viewBox="0 0 400 438"
        role="img"
        aria-labelledby="search-title"
        aria-describedby="search-desc"
        textAnchor="middle"
        className="mx-auto block w-full max-w-[32rem] fill-current text-[16px] text-slate-900 dark:text-slate-100"
      >
        <title id="search-title">Fast Context topology on my Windows PC</title>
        <desc id="search-desc">
          For a feature search, Oh My Pi runs ripgrep, a CPU worker reading the
          project index, and Git history in parallel. Their results feed a local
          ranker. For tracing requests, TypeScript references from the leading
          candidates feed back into the ranking. The agent reads the shortlisted
          files.
        </desc>
        <defs>
          <marker
            id="search-arrow"
            viewBox="0 0 8 8"
            markerWidth="6"
            markerHeight="6"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0 0 8 4 0 8Z" fill="currentColor" />
          </marker>
        </defs>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          markerEnd="url(#search-arrow)"
        >
          <path d="M200 46V70H64V94" />
          <path d="M200 46V94" />
          <path d="M200 70H336V94" />
          <path d="M64 155V267" />
          <path d="M170 155V176H96V267" />
          <path d="M336 155V248H132V267" />
          <path d="M89 330V376" />
          <path d="M176 286H224" strokeDasharray="4 3" />
          <path d="M224 312H176" strokeDasharray="4 3" />
        </g>
        <g stroke="currentColor" fill="none" strokeWidth="1.5">
          <rect x="4" y="96" width="120" height="59" />
          <rect x="140" y="96" width="120" height="59" />
          <rect x="276" y="96" width="120" height="59" />
          <rect x="226" y="269" width="170" height="61" strokeDasharray="4 3" />
        </g>
        <g className="text-blue-700 dark:text-blue-300" fontWeight="bold">
          <g stroke="currentColor" fill="none" strokeWidth="1.75">
            <rect x="78" y="4" width="244" height="42" />
            <rect x="4" y="269" width="170" height="61" />
            <rect x="4" y="378" width="392" height="54" />
          </g>
          <text x="200" y="31">
            OMP · Fast Context
          </text>
          <text x="89" y="294">
            Local ranking
          </text>
          <text x="200" y="411">
            Agent reads the source files
          </text>
        </g>
        <text x="64" y="120">
          ripgrep
        </text>
        <text x="64" y="142">
          Text
        </text>
        <text x="200" y="120">
          ColGrep
        </text>
        <text x="200" y="142">
          CPU worker
        </text>
        <text x="336" y="120">
          Git
        </text>
        <text x="336" y="142">
          History
        </text>
        <path
          d="M200 195V158"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          markerEnd="url(#search-arrow)"
        />
        <rect
          x="112"
          y="195"
          width="176"
          height="35"
          rx="17"
          fill="none"
          stroke="currentColor"
        />
        <text x="200" y="218">
          Project index
        </text>
        <text x="89" y="316">
          Merge by file
        </text>
        <text x="311" y="294">
          TypeScript
        </text>
        <text x="311" y="316">
          References
        </text>
      </svg>
      <figcaption className="mx-auto mt-4 max-w-[54ch] text-center text-sm text-balance text-slate-600 dark:text-slate-300">
        The dashed loop runs for questions about callers and control flow. An
        exact name can skip this entire diagram.
      </figcaption>
    </figure>
  )
}

export default function FastContextLog() {
  return (
    <>
      <ArticleStructuredData
        headline={headline}
        description={description}
        url={url}
        datePublished={published}
        image={image}
        articleSection="Software engineering"
        keywords={keywords}
      />
      <main id="main-content">
        <article>
          <EntryHeader
            title={headline}
            published={published}
            author="Irfan Fakhri"
          />
          <p>
            I asked my coding agent how the eyes on this homepage follow the
            cursor and how the rain works. Then I asked it again, this time
            telling it to use the faster search tool I’d just set up.
          </p>
          <p>The first answer took 85 seconds. The “faster” one took 116.</p>
          <p>
            In the second run, the first search actually found all three files I
            wanted. The agent still made seven rounds of tool calls instead of
            three. I’d been measuring how quickly a tool could find a file. What
            I cared about was how soon I could get an answer.
          </p>
          <JumpLinks>
            <a href="#topology">Topology</a>
            <a href="#cost">CPU and RAM</a>
            <a href="#benchmark">Benchmark</a>
          </JumpLinks>
          <section>
            <h2 id="topology">Three ways to ask about the same code</h2>
            <p>
              I liked the idea behind Windsurf’s Fast Context, so I built my own
              version for Oh My Pi (OMP). I wanted to keep the GPU free for
              other work. I started with a question I could phrase three ways.
            </p>
            <p>
              <strong>“Where is useDebounce?”</strong> I already know the
              spelling. I use ripgrep, which searches the files for that text.
              My extension skips the background search when it recognizes a
              simple lookup like this.
            </p>
            <p>
              <strong>“What delays an update until I stop typing?”</strong> The
              word “typing” might never appear in the function. I use{' '}
              <code>semantic_grep</code> to look for code with a similar
              meaning. ColGrep runs{' '}
              <a href="https://huggingface.co/lightonai/LateOn-Code">
                lightonai/LateOn-Code
              </a>{' '}
              on my CPU to turn the question into a vector representation it can
              compare against the code indexed for this checkout.
            </p>
            <p>
              <strong>“Which screens call that hook?”</strong> Now I need to
              follow the code across files. My <code>fast_context</code> tool
              combines several searches and asks TypeScript for references to
              the best candidates.
            </p>
            <SearchTopology />
            <p>
              I give a file more weight when several searches agree on it. I
              also keep the best text match per file. Otherwise a dozen lines
              from one busy file can crowd out the other places worth reading.
            </p>
            <h2>How a better first match can save a round trip</h2>
            <p>
              Say I want to change how long the app waits after I stop typing.
              If the first result is a screen that calls the hook, I might find
              a delay there. If the screen uses the default, I still have to
              follow the import to see what that default is. Put the hook and
              its caller side by side and the agent can read both in one round.
            </p>
            <p>
              That’s why I tested Fast Context against semantic search alone.
              Across 12 questions, semantic search put the file I expected in
              the top five four times. Fast Context did it seven times. That
              gave the agent three more chances to start with the right file
              instead of trying another search.
            </p>
          </section>
          <section>
            <h2 id="cost">Two hours to build the first index</h2>
            <p>
              This portfolio has 109 indexed files. The first pass took 78
              seconds. On a larger project, indexing 7,410 files took 2 hours, 7
              minutes and 32 seconds on my Ryzen 9 9950X3D with 64 GB of RAM.
              CPU usage averaged 41% across 32 logical processors. I saw memory
              use reach 14.6 GiB.
            </p>
            <p>
              ColGrep stores the index on disk, outside the checkout. Editing a
              file doesn’t retrain the model. My extension watches for changes
              in an active project and refreshes an existing index in the
              background.
            </p>
            <p>
              Starting a new ColGrep process for every question cost more than I
              expected. Keeping the query model loaded cut a batch of 12
              searches from 16.95 to 7.90 seconds, with the same files in the
              same order. The worker held about 228 MiB while idle. I let it
              exit after five minutes without a query.
            </p>
          </section>
          <section>
            <h2 id="benchmark">What I could safely skip</h2>
            <p>
              My first version asked TypeScript for references whenever it found
              a promising line. That made sense for “Who calls this?” It did
              nothing useful when I just wanted to find the code that splits a
              PDF.
            </p>
            <p>
              I made that step conditional and adjusted how I ranked filenames,
              symbols and text matches. I ran the old and new versions on the
              same 12 questions, alternating which went first. For each question
              I had picked one file I expected to see.
            </p>
            <table className="text-sm tabular-nums sm:text-base">
              <caption className="sr-only">
                Fast Context retrieval on the same 7,410 indexed files
              </caption>
              <thead>
                <tr>
                  <th scope="col">Fast Context</th>
                  <th scope="col">Before</th>
                  <th scope="col">After</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Median search</th>
                  <td>596 ms</td>
                  <td>254 ms</td>
                </tr>
                <tr>
                  <th scope="row">All 12 searches</th>
                  <td>6.76 s</td>
                  <td>3.69 s</td>
                </tr>
                <tr>
                  <th scope="row">Target ranked first</th>
                  <td>2 of 12</td>
                  <td>3 of 12</td>
                </tr>
                <tr>
                  <th scope="row">Target in top five</th>
                  <td>7 of 12</td>
                  <td>7 of 12</td>
                </tr>
              </tbody>
            </table>
            <p>
              Fast Context returned results in 57% less time at the median. The
              same seven targets made the top five, but one moved from third to
              first. It was the question about restoring a browser tab’s title
              when leaving a page. An agent reading results in order could skip
              two files on that question.
            </p>
            <p>
              I measured the search time and the ranking separately. The clock
              stopped when Fast Context returned the file locations. Whether the
              agent actually skips those extra reads is what I’d need to measure
              in a full coding session.
            </p>
            <p>
              One question exposed a flaw in my scorecard. I asked where a UTC
              offset becomes an IANA time zone. I’d marked a React hook as the
              answer. Search found the conversion function in a separate
              utility. If I wanted to change the conversion, I’d open the
              utility first.
            </p>
            <p>
              I kept the original targets for both runs. Next time I’d score
              whether the agent found enough evidence to explain the behavior.
              For the eyes on this page, that means it can tell me what happens
              when I turn on reduced motion, not just where the animation lives.
            </p>
          </section>
          <EntryFooter related={orcaArticle} />
        </article>
      </main>
    </>
  )
}
