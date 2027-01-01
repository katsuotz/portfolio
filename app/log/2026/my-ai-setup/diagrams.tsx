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
      title="What runs on my laptop and what stays on my PC"
      description="My laptop runs OMP and keeps a copy of my Second Brain. Both my laptop and phone reach Orca on the PC over Tailscale. Discord connects through KatsuBot. On the PC, Fast Context uses LateOn-Code for semantic code search. Local RAG searches my Second Brain. Agents use Secretctl, BrowserOS neo, Docker, NexusWindows, Qwen4 through Strata and cloud models. The Jev Router checks decisions locally before optionally consulting the Jev API. Encrypted backups go to GitHub Releases."
      caption="The dotted box is my PC. The dashed blue arrow is optional: the Jev Router can settle a choice locally without contacting the Jev API."
      height={600}
    >
      <g className={wire} strokeWidth="1.6" strokeLinejoin="round">
        <rect x="53" y="3" width="16" height="26" rx="3" />
        <path d="M59 25h4 M170 24V6h32v18 M165 24h42l-4 4h-34z" />
        <path d="M333 59V170 M198 188H222 M198 255H222" />
        <path d="M115 283V297H210V441 M198 337H222 M198 405H222" />
        <path d="M72 459V441H316V459 M179 441V449" />
        <rect x="2" y="143" width="416" height="376" strokeDasharray="3 4" />
        <path d="M215 519V540 M210 533l5 6 5-6" />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M61 59V94H186V81 M115 94V170 M115 206V227 M32 255H16V529H62V540" />
        <path d="M388 255H404V529H365V540" strokeDasharray="5 4" />
        <path d="M110 163l5 6 5-6 M110 220l5 6 5-6 M57 533l5 6 5-6 M360 533l5 6 5-6" />
      </g>
      <image href="/discord.svg" x="316.75" y="4" width="32.5" height="24" />
      <g fontWeight="bold">
        <text x="61" y="50">
          Android
        </text>
        <text x="186" y="50">
          Laptop
        </text>
        <text
          x="186"
          y="72"
          fontWeight="normal"
          fontSize="0.9em"
          className="fill-slate-600 dark:fill-slate-300"
        >
          OMP + note mirror
        </text>
        <text x="333" y="50">
          Discord
        </text>
        <text
          x="136"
          y="121"
          textAnchor="start"
          className="fill-blue-700 dark:fill-blue-300"
        >
          Tailscale
        </text>
      </g>
      <rect
        x="205"
        y="135"
        width="114"
        height="16"
        className="fill-background"
      />
      <text x="262" y="148" fontSize="0.9em">
        Windows PC
      </text>
      <Node x={115} y={188} width={166} label="Orca" primary />
      <Node x={305} y={188} width={166} label="KatsuBot" />
      <Node
        x={115}
        y={255}
        width={166}
        label="Coding agents"
        detail="Pi and OMP"
        primary
      />
      <Node
        x={305}
        y={255}
        width={166}
        label="Jev Router"
        detail="Local rules"
      />
      <Node
        x={115}
        y={337}
        width={166}
        label="Fast Context"
        detail="LateOn-Code"
      />
      <Node
        x={305}
        y={337}
        width={166}
        label="Local RAG"
        detail="Second Brain"
      />
      <Node x={115} y={405} width={166} label="Secretctl" detail="Vault" />
      <Node
        x={305}
        y={405}
        width={166}
        label="BrowserOS neo"
        detail="Browser tests"
      />
      <Node x={72} y={477} width={80} label="Docker" />
      <Node x={179} y={477} width={114} label="Local LLM" detail="Qwen4" />
      <Node x={316} y={477} width={144} label="NexusWindows" />
      <Node x={62} y={568} width={120} label="Cloud LLMs" detail="Coding" />
      <Node
        x={215}
        y={568}
        width={174}
        label="GitHub Releases"
        detail="Encrypted backup"
      />
      <Node x={365} y={568} width={106} label="Jev API" detail="Advice" />
    </Diagram>
  )
}

export function SecretctlTopology() {
  return (
    <Diagram
      id="secretctl-topology"
      title="Two devices, one Secretctl vault"
      description="The coding agent on the Windows PC talks to Secretctl directly. The agent on the laptop reaches it over Tailscale through a gateway on the PC that checks which device is calling. Secretctl can sign in through BrowserOS neo or pass a secret to an approved command, both on the PC."
      caption="Requests can come from either device, but the vault, the browser login, and the commands all stay on the PC."
      height={388}
    >
      <g className={wire} strokeWidth="1.5">
        <rect x="218" y="2" width="200" height="98" strokeDasharray="3 4" />
        <rect x="2" y="134" width="416" height="250" strokeDasharray="3 4" />
        <path d="M144 302V332 M139 325l5 6 5-6 M276 302V332 M271 325l5 6 5-6" />
      </g>
      <g fontWeight="bold">
        <text x="318" y="25">
          Laptop
        </text>
        <text x="102" y="156">
          Windows PC
        </text>
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M318 90V162 M313 155l5 6 5-6" />
        <path d="M144 218V246 M139 239l5 6 5-6 M276 218V246 M271 239l5 6 5-6" />
      </g>
      <text
        x="366"
        y="122"
        fontSize="0.9em"
        className="fill-blue-700 dark:fill-blue-300"
      >
        Tailscale
      </text>
      <Node x={318} y={62} width={176} label="Coding agent" detail="MCP" />
      <Node x={102} y={190} width={176} label="Coding agent" detail="MCP" />
      <Node
        x={318}
        y={190}
        width={176}
        label="Gateway"
        detail="Checks the device"
      />
      <Node
        x={210}
        y={274}
        width={226}
        label="Secretctl"
        detail="Encrypted vault"
        primary
      />
      <Node x={102} y={350} width={176} label="BrowserOS neo" />
      <Node x={318} y={350} width={176} label="Approved command" />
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
        detail="Check recall first"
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

export function JevTopology() {
  return (
    <Diagram
      id="jev-topology"
      title="Which decisions reach the Jev provider?"
      description="The Architect selects a Lead locally. The coding agent ranks passages locally and compares options with jev_decide. Clear choices, missing facts and approvals stay local. Only equally supported options with competing advantages can reach Jev."
      caption="Only the blue branch can send a request. Jev sees categories, not the task, code or test results. Approval stays with me."
      height={350}
    >
      <g className={wire} strokeWidth="1.6">
        <path d="M178 32H240 M90 50V100 M178 118H240 M90 136V182" />
        <path d="M233 27l6 5-6 5 M85 93l5 6 5-6 M233 113l6 5-6 5 M85 175l5 6 5-6" />
        <path d="M210 218V246H100V280 M95 273l5 6 5-6" />
      </g>
      <Node x={90} y={32} width={176} label="Architect" />
      <Node
        x={329}
        y={32}
        width={178}
        label="jev_lead"
        detail="Local dispatch"
      />
      <Node x={90} y={118} width={176} label="Coding agent" />
      <Node
        x={329}
        y={118}
        width={178}
        label="jev_rerank"
        detail="Local ranking"
      />
      <Node x={210} y={200} width={416} label="jev_decide" />
      <g className={route} strokeWidth="1.6">
        <path d="M210 246H320V280 M315 273l5 6 5-6" />
      </g>
      <Node
        x={100}
        y={308}
        width={196}
        label="Local rules"
        detail="Pick, inspect, hold"
      />
      <Node
        x={320}
        y={308}
        width={196}
        label="Jev provider"
        detail="Trade-offs only"
        primary
      />
    </Diagram>
  )
}

export function RetrievalFlow() {
  return (
    <Diagram
      id="retrieval-flow"
      title="How my laptop finds a decision stored on my PC"
      description="The laptop sends a question to the PC over Tailscale. The bridge searches Knowledge. The laptop checks the returned note hash against its local copy before showing a line number."
      caption="The notes and search results travel separately. A line number is only useful if both machines have the same version of the note."
      height={380}
    >
      <g className={wire} strokeWidth="1.5">
        <rect x="3" y="181" width="414" height="196" strokeDasharray="4 4" />
        <path d="M200 270V304 M195 297l5 6 5-6 M220 304V270 M215 277l5-6 5 6" />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M104 84V192H167V213 M162 206l5 6 5-6" />
        <path d="M253 213V192H316V84 M311 91l5-6 5 6" />
      </g>
      <text x="210" y="18" fontWeight="bold">
        Laptop
      </text>
      <Node x={104} y={55} width={196} label="OMP" detail="Ask a question" />
      <Node
        x={316}
        y={55}
        width={196}
        label="Local notes"
        detail="Check the hash"
      />
      <text x="53" y="125">
        Query
      </text>
      <text x="210" y="125" fontWeight="bold">
        Tailscale
      </text>
      <text x="368" y="125">
        Citation
      </text>
      <text x="210" y="171" fontWeight="bold">
        Windows PC
      </text>
      <Node
        x={210}
        y={242}
        width={300}
        label="Search bridge"
        detail="Paired laptop only"
        primary
      />
      <Node
        x={210}
        y={334}
        width={300}
        label="Local search service"
        detail="Knowledge notes only"
        primary
      />
    </Diagram>
  )
}
