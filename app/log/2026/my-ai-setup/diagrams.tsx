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
      caption="The dotted box is my Windows PC. Orca lets me work on it remotely. KatsuBot sends status updates to Discord even when my phone is off Tailscale."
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

export function AgentHierarchy() {
  return (
    <Diagram
      id="agent-hierarchy"
      title="Who delegates and who reviews"
      description="Architect assigns a Lead Engineer, who can use an explorer, executor, and reviewer. The Lead fixes and tests within scope. Architect independently verifies the result. I approve scope changes and pushes. Archivist can supply evidence, Sentinel reports security issues, and Treasurer works separately."
      caption="Follow the arrows from me to Architect to the Lead. The dashed arrow brings the fix back for review. The dotted line lets Architect ask Archivist about past decisions."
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
      title="How my laptop finds a decision stored on my PC"
      description="The laptop sends a question over Tailscale to a bridge on the PC. The bridge limits searches to Knowledge. The PC returns file names and line numbers. I open the cited lines in the laptop’s copy of the notes."
      caption="The laptop sends a question and gets a citation back. The notes arrive separately when I sync them. The search index stays on the PC."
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
        detail="Open the citation"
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
