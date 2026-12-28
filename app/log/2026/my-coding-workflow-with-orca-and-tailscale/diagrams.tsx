import { DiscordLogoIcon } from '@phosphor-icons/react/dist/ssr'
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
      description="My Windows PC is the home server. It runs Orca and KatsuBot. My phone and laptop connect to Orca over Tailscale. Discord connects through KatsuBot. OMP uses Docker, Phoenix, NexusWindows, local Qwen4 through Strata, and cloud models. Encrypted backups go to GitHub Releases."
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
      <DiscordLogoIcon
        x={315}
        y={-2}
        size={36}
        weight="fill"
        className="text-slate-500 dark:text-slate-400"
      />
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
      <Node x={125} y={247} width={166} label="Oh My Pi" primary />
      <Node x={333} y={247} width={140} label="Strata" detail="Qwen4" />
      <Node x={78} y={333} width={100} label="Docker" />
      <Node x={198} y={333} width={112} label="Phoenix" />
      <Node x={342} y={333} width={148} label="NexusWindows" />
      <Node x={103} y={427} width={174} label="Cloud models" />
      <Node x={303} y={427} width={194} label="GitHub Releases" />
    </Diagram>
  )
}

export function AgentHierarchy() {
  return (
    <Diagram
      id="agent-hierarchy"
      title="Who delegates and who reviews"
      description="I ask Orchestrator. It routes engineering to Architect, finance to Treasurer, security to Sentinel, and past decisions to Archivist. Architect assigns a Lead Engineer, who can use an explorer, executor, and reviewer. The Lead returns the work to Architect for independent review."
      caption="The solid blue line follows a coding request. The dashed arrow sends the result back to Architect for an independent check."
      height={428}
    >
      <g className={wire} strokeWidth="1.5">
        <path d="M208 86H252 M230 86V246H252 M230 166H252 M125 325V349H68V369 M125 349H352V369 M210 349V369" />
        <circle
          cx="230"
          cy="166"
          r="2.5"
          className="fill-slate-500 dark:fill-slate-400"
        />
      </g>
      <g className={route} strokeWidth="1.8">
        <path d="M125 29V58 M125 114V162 M125 218V269 M120 51l5 6 5-6 M120 155l5 6 5-6 M120 262l5 6 5-6" />
        <path d="M42 297H13V190H42" strokeDasharray="5 4" />
        <path d="m35 185 6 5-6 5" />
      </g>
      <text x="125" y="20" fontWeight="bold">
        Me
      </text>
      <Node
        x={125}
        y={86}
        width={166}
        label="Orchestrator"
        detail="Astra · Medium"
        primary
      />
      <Node
        x={125}
        y={190}
        width={166}
        label="Architect"
        detail="Astra · High"
        primary
      />
      <Node
        x={125}
        y={297}
        width={166}
        label="Lead Engineer"
        detail="Astra · High"
        primary
      />
      <Node x={334} y={86} width={164} label="Treasurer" detail="Qwen4" />
      <Node x={334} y={166} width={164} label="Sentinel" detail="Qwen4" />
      <Node x={334} y={246} width={164} label="Archivist" detail="Terra" />
      <Node x={68} y={397} width={128} label="Explorer" detail="Terra" />
      <Node x={210} y={397} width={128} label="Executor" detail="Sol" />
      <Node x={352} y={397} width={128} label="Reviewer" detail="Sol" />
    </Diagram>
  )
}
