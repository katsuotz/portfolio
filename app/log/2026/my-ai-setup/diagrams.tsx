import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'

function Diagram({
  id,
  title,
  description,
  caption,
  height,
  children,
}: {
  id: string
  title: string
  description: string
  caption: string
  height: number
  children: React.ReactNode
}) {
  return (
    <figure className="@container my-7 border-y border-slate-300 py-5 dark:border-slate-700">
      <svg
        data-preserve-strokes=""
        role="img"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-desc`}
        viewBox={`0 0 420 ${height}`}
        className="mx-auto block w-full max-w-[34rem] fill-current text-[18px] text-slate-900 @min-[23rem]:text-[16px] @min-[28rem]:text-[14px] dark:text-slate-100"
        textAnchor="middle"
      >
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        {children}
      </svg>
      <figcaption
        className={cn(
          'mx-auto mt-4 max-w-[54ch] text-center text-balance text-slate-600 dark:text-slate-300',
          editorialType.secondary
        )}
      >
        {caption}
      </figcaption>
    </figure>
  )
}

function Node({
  x,
  y,
  width,
  label,
  detail,
  primary = false,
}: {
  x: number
  y: number
  width: number
  label: string
  detail?: string
  primary?: boolean
}) {
  const height = detail ? 56 : 36
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={primary ? 'text-blue-700 dark:text-blue-300' : undefined}
    >
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        fill="currentColor"
        fillOpacity={primary ? 0.08 : 0}
        stroke="currentColor"
        strokeOpacity={primary ? 1 : 0.48}
      />
      <text y={detail ? -4 : 5} fontWeight="bold">
        {label}
      </text>
      {detail && (
        <text
          y="17"
          fontSize="0.9em"
          className="fill-slate-600 dark:fill-slate-300"
        >
          {detail}
        </text>
      )}
    </g>
  )
}

const wire = 'fill-none stroke-slate-500 dark:stroke-slate-400'
const route = 'fill-none stroke-blue-700 dark:stroke-blue-300'

export function Infrastructure() {
  return (
    <Diagram
      id="infrastructure"
      title="How I reach Orca on my home server"
      description="My Windows PC is the home server. It runs Orca and KatsuBot. My phone and laptop connect to Orca over Tailscale. Discord connects through KatsuBot. My coding agents use Docker, BrowserOS neo, NexusWindows, local Qwen4 through Strata, and cloud models. Encrypted backups go to GitHub Releases."
      caption="Everything inside the dotted line runs on my Windows PC. I can still check on jobs through Discord if I can’t reach the server over Tailscale."
      height={448}
    >
      <g className={wire} strokeWidth="1.6" strokeLinejoin="round">
        <rect x="53" y="3" width="16" height="26" rx="3" />
        <path d="M59 25h4 M170 24V6h32v18 M165 24h42l-4 4h-34z" />
        <path d="M333 59V153 M208 171H263 M208 247H263 M125 265V291H78V315 M125 291H342V315 M198 291V315 M303 373V409" />
        <rect x="2" y="123" width="416" height="250" strokeDasharray="3 4" />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M61 59V74H186V59 M125 74V153 M125 189V229 M42 247H19V390H103V409" />
        <path d="M120 146l5 6 5-6 M120 222l5 6 5-6 M98 402l5 6 5-6" />
      </g>
      <image href="/discord.svg" x="316.75" y="4" width="32.5" height="24" />
      <g fontWeight="bold">
        <text x="61" y="50">
          Android
        </text>
        <text x="186" y="50">
          Laptop
        </text>
        <text x="333" y="50">
          Discord
        </text>
        <text
          x="139"
          y="103"
          textAnchor="start"
          className="fill-blue-700 dark:fill-blue-300"
        >
          Tailscale
        </text>
      </g>
      <rect
        x="212"
        y="119"
        width="114"
        height="9"
        className="fill-background"
      />
      <text x="269" y="129" fontSize="0.9em">
        Home server
      </text>
      <Node x={125} y={171} width={166} label="Orca" primary />
      <Node x={333} y={171} width={140} label="KatsuBot" />
      <Node x={125} y={247} width={166} label="Coding agents" primary />
      <Node x={333} y={247} width={140} label="Strata" detail="Qwen4" />
      <Node x={78} y={333} width={100} label="Docker" />
      <Node x={198} y={333} width={112} label="BrowserOS" />
      <Node x={342} y={333} width={148} label="NexusWindows" />
      <Node x={103} y={427} width={174} label="Cloud models" />
      <Node x={303} y={427} width={194} label="GitHub Releases" />
    </Diagram>
  )
}

export function OpenBaoTopology() {
  return (
    <Diagram
      id="openbao-topology"
      title="Two devices, one OpenBao vault"
      description="The Windows PC and laptop each run a coding agent in Orca, an MCP login tool with its own AppRole, and BrowserOS neo. Both reach OpenBao over private HTTPS through Tailscale Serve on the PC. OpenBao runs in Docker with Raft storage. Either browser can sign in to the demo app."
      caption="The two machines share a vault, but the sign-in session stays in the browser that submitted the form."
      height={406}
    >
      <g className={wire} strokeWidth="1.5">
        <rect x="2" y="80" width="200" height="323" strokeDasharray="3 4" />
        <rect x="218" y="80" width="200" height="174" strokeDasharray="3 4" />
        <path d="M102 121V112 M102 85V59H318V85 M318 112V121 M210 59V40 M205 47l5-6 5 6" />
        <path d="M102 181V157 M97 164l5-6 5 6 M318 181V157 M313 164l5-6 5 6" />
      </g>
      <Node x={210} y={22} width={166} label="Demo app" />
      <g fontWeight="bold">
        <text x="102" y="105">
          Windows PC
        </text>
        <text x="318" y="105">
          Laptop
        </text>
      </g>
      {[102, 318].map((x) => (
        <g key={x}>
          <Node x={x} y={139} width={176} label="BrowserOS neo" />
          <Node
            x={x}
            y={209}
            width={176}
            label="Coding agent"
            detail="MCP · AppRole"
          />
        </g>
      ))}
      <g className={route} strokeWidth="1.8">
        <path d="M102 237V282 M97 275l5 6 5-6 M318 237V265 M318 292V300H190 M197 295l-6 5 6 5" />
        <path d="M102 318V334 M97 327l5 6 5-6" />
      </g>
      <text
        x="318"
        y="285"
        fontSize="0.9em"
        className="fill-blue-700 dark:fill-blue-300"
      >
        Private HTTPS
      </text>
      <Node x={102} y={300} width={176} label="Tailscale Serve" />
      <Node
        x={102}
        y={362}
        width={176}
        label="OpenBao"
        detail="Docker · Raft"
        primary
      />
    </Diagram>
  )
}

export function AgentHierarchy() {
  return (
    <Diagram
      id="agent-hierarchy"
      title="Who delegates and who reviews"
      description="I work directly with Architect, Treasurer, and Archivist. Architect can ask Archivist for a read-only lookup. Sentinel works with Architect on security issues that need code changes. Architect assigns a Lead Engineer, who can use an explorer, executor, and reviewer. Architect reviews the fix and asks me for approval."
      caption="Blue arrows trace a coding request and its return for review. The dotted line is a read-only lookup, not an approval step."
      height={377}
    >
      <g className={wire} strokeWidth="1.5">
        <path d="M146 14H230V112H252 M230 36H252 M208 146H230V216H252" />
        <path d="M208 129H252" strokeDasharray="2 3" />
        <path d="M125 274V298H68V318 M125 298H352V318 M210 298V318" />
        <circle
          cx="230"
          cy="36"
          r="2.5"
          className="fill-slate-500 dark:fill-slate-400"
        />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M125 29V98 M125 154V218 M120 91l5 6 5-6 M120 211l5 6 5-6" />
        <path d="M42 246H13V126H42" strokeDasharray="5 4" />
        <path d="m35 121 6 5-6 5" />
      </g>
      <text x="125" y="20" fontWeight="bold">
        Me
      </text>
      <Node
        x={125}
        y={126}
        width={166}
        label="Architect"
        detail="Astra · Medium"
        primary
      />
      <Node
        x={125}
        y={246}
        width={166}
        label="Lead Engineer"
        detail="Sol or Astra"
        primary
      />
      <Node x={334} y={36} width={164} label="Treasurer" detail="Qwen4" />
      <Node x={334} y={126} width={164} label="Archivist" detail="Terra" />
      <Node x={334} y={216} width={164} label="Sentinel" detail="Qwen4" />
      <Node x={68} y={346} width={128} label="Explorer" detail="Terra" />
      <Node x={210} y={346} width={128} label="Executor" detail="Sol" />
      <Node x={352} y={346} width={128} label="Reviewer" detail="Sol" />
    </Diagram>
  )
}

export function KnowledgeFlow() {
  return (
    <Diagram
      id="knowledge-flow"
      title="From local sessions to shared project notes"
      description="On each machine, Auto-Learn can save lessons in Mnemopi. Archivist reviews selected lessons and indexed chat excerpts from both machines. Architect records accepted decisions directly. Both paths lead to Markdown notes on the PC, mirrored locally and on the laptop over Tailscale."
      caption="The dashed lines carry evidence for review. The blue arrows show who writes to Knowledge and where the Markdown goes."
      height={574}
    >
      <g className={wire} strokeWidth="1.5">
        <path d="M210 58V78H104V98 M210 78H316V188 M104 154V188" />
        <path d="M99 91l5 6 5-6 M99 181l5 6 5-6 M311 181l5 6 5-6" />
        <path d="M104 244V302 M316 244V273H104" strokeDasharray="5 4" />
        <path d="M99 295l5 6 5-6" />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M104 358V382H316V358 M210 382V406 M210 462V486H104V514 M210 486H316V514" />
        <path d="M205 399l5 6 5-6 M99 507l5 6 5-6 M311 507l5 6 5-6" />
      </g>
      <Node
        x={210}
        y={30}
        width={226}
        label="Coding sessions"
        detail="PC or laptop"
      />
      <Node
        x={104}
        y={126}
        width={196}
        label="Auto-Learn"
        detail="5+ tool calls"
      />
      <Node
        x={104}
        y={216}
        width={196}
        label="Mnemopi"
        detail="Project lessons"
      />
      <Node
        x={316}
        y={216}
        width={196}
        label="Orca index"
        detail="Chat excerpts"
      />
      <Node
        x={104}
        y={330}
        width={196}
        label="Archivist"
        detail="Daily + weekly"
        primary
      />
      <Node
        x={316}
        y={330}
        width={196}
        label="Architect"
        detail="Accepted work"
        primary
      />
      <Node
        x={210}
        y={434}
        width={226}
        label="Knowledge"
        detail="Markdown on PC"
        primary
      />
      <Node x={104} y={542} width={196} label="PC mirror" detail="Local copy" />
      <Node
        x={316}
        y={542}
        width={196}
        label="Laptop mirror"
        detail="Via Tailscale"
      />
    </Diagram>
  )
}

export function RetrievalFlow() {
  return (
    <Diagram
      id="retrieval-flow"
      title="How my coding agents look up past decisions"
      description="An Orca bot chat can request a lookup automatically or manually. A Git worktree uses manual lookup. A lookup extension asks the local search service over a Windows named pipe. The service uses the current bot or worktree index, combines keyword and semantic search, reranks the matches, and returns file and line references."
      caption="The search service stays on the PC. Each lookup searches one index: the current bot’s allowed sources or the current worktree."
      height={370}
    >
      <g className={route} strokeWidth="1.8">
        <path d="M104 60V84H316V60 M210 84V112 M205 105l5 6 5-6" />
        <path d="M202 168V210 M197 203l5 6 5-6 M218 210V168 M213 175l5-6 5 6" />
      </g>
      <g className={wire} strokeWidth="1.5">
        <path d="M210 266V292H104V310 M210 292H316V310" />
      </g>
      <Node
        x={104}
        y={32}
        width={196}
        label="Orca bot chat"
        detail="Auto or manual"
      />
      <Node
        x={316}
        y={32}
        width={196}
        label="Git worktree"
        detail="Manual only"
      />
      <Node
        x={210}
        y={140}
        width={284}
        label="Lookup extension"
        detail="local_search"
        primary
      />
      <Node
        x={210}
        y={238}
        width={284}
        label="Local search service"
        detail="BM25 + BGE-M3 → mMARCO"
        primary
      />
      <Node
        x={104}
        y={338}
        width={196}
        label="Bot index"
        detail="Allowed sources"
      />
      <Node
        x={316}
        y={338}
        width={196}
        label="Worktree index"
        detail="Docs + symbols"
      />
    </Diagram>
  )
}
