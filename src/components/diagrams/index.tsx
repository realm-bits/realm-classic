import type { ResearchPillarTag } from '@/data/realmData'
import { cn } from '@/lib/utils'

/**
 * One pipeline sketch per research area: four stages left to right and a feedback loop
 * from stage three back to stage two. Each shows how a typical paper in that area works,
 * using the methods from the papers themselves.
 */
type Stage = { kicker: string; title: string; note: string }
type Flow = { label: string; stages: [Stage, Stage, Stage, Stage]; loop: string }

const FLOWS: Record<ResearchPillarTag, Flow> = {
  'Natural language processing': {
    label: 'Suggestion mining in customer reviews',
    stages: [
      { kicker: 'Input', title: 'Reviews', note: '68 industries' },
      { kicker: 'Step 1', title: 'Encoder', note: 'Small classifier' },
      { kicker: 'Step 2', title: 'Triage', note: 'Error guarantee' },
      { kicker: 'Output', title: 'Advice', note: 'Suggestions' },
    ],
    loop: 'Unsure cases go to an LLM',
  },
  'Computer vision and multimodal learning': {
    label: 'Aerial vision in poor visibility',
    stages: [
      { kicker: 'Input', title: 'Drone image', note: 'Haze, rain, dark' },
      { kicker: 'Step 1', title: 'Restore', note: 'Dehaze, enhance' },
      { kicker: 'Step 2', title: 'Understand', note: 'Segment, detect' },
      { kicker: 'Output', title: 'Scene map', note: 'Objects, regions' },
    ],
    loop: 'Self-supervised training',
  },
  'Security and digital forensics': {
    label: 'Federated intrusion detection for vehicles',
    stages: [
      { kicker: 'Input', title: 'CAN bus', note: 'In-vehicle data' },
      { kicker: 'Step 1', title: 'Local model', note: 'Per vehicle' },
      { kicker: 'Step 2', title: 'Aggregate', note: 'Federated' },
      { kicker: 'Output', title: 'Alert', note: 'Attack type' },
    ],
    loop: 'Updated model sent back',
  },
  'Reinforcement learning and trustworthy AI': {
    label: 'Training and auditing models',
    stages: [
      { kicker: 'Input', title: 'Data', note: 'Agents, samples' },
      { kicker: 'Step 1', title: 'Train', note: 'Policies, models' },
      { kicker: 'Step 2', title: 'Evaluate', note: 'Bias, fidelity' },
      { kicker: 'Output', title: 'Final model', note: 'Fair, reliable' },
    ],
    loop: 'Re-weight and retrain',
  },
}

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const BOX_X = [16, 164, 312, 460]
const BOX_W = 124
const BOX_Y = 72
const BOX_H = 96

export function PillarDiagram({ tag, className }: { tag: ResearchPillarTag; className?: string }) {
  const flow = FLOWS[tag]
  const mid = BOX_Y + BOX_H / 2
  const loopFrom = BOX_X[2] + BOX_W / 2
  const loopTo = BOX_X[1] + BOX_W / 2
  const loopMid = (loopFrom + loopTo) / 2
  return (
    <div className={cn('w-full overflow-hidden rounded-xl border bg-[#0d1626]', className)}>
      <svg viewBox="0 0 600 260" className="block h-auto w-full select-none" role="img" aria-label={`${flow.label}: ${flow.stages.map((s) => s.title).join(', then ')}. ${flow.loop}.`}>
        <defs>
          <style>{`
            @keyframes dg-dash { to { stroke-dashoffset: -24; } }
            .dg-flow { stroke-dasharray: 6 6; animation: dg-dash 1.6s linear infinite; }
            @media (prefers-reduced-motion: reduce) { .dg-flow { animation: none; } }
          `}</style>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 1.5 L9 5 L0 8.5z" fill="#7dd3fc" />
          </marker>
          <marker id="dg-arrow-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 1.5 L9 5 L0 8.5z" fill="#E8862C" />
          </marker>
        </defs>

        <text x="16" y="32" fill="#cbd5e1" fontSize="15" fontWeight="500">
          {flow.label}
        </text>
        <line x1="16" y1="46" x2="584" y2="46" stroke="#334155" strokeWidth="1" />

        {[0, 1, 2].map((i) => {
          const x1 = BOX_X[i] + BOX_W
          const x2 = BOX_X[i + 1]
          return (
            <g key={i}>
              <line x1={x1 + 2} y1={mid} x2={x2 - 3} y2={mid} stroke="#7dd3fc" strokeWidth="1.6" className="dg-flow" markerEnd="url(#dg-arrow)" />
            </g>
          )
        })}

        {flow.stages.map((s, i) => {
          const x = BOX_X[i]
          const accent = i === 3 ? '#E8862C' : i === 0 ? '#64748b' : '#7dd3fc'
          return (
            <g key={s.title}>
              <rect x={x} y={BOX_Y} width={BOX_W} height={BOX_H} rx="8" fill="#16213a" stroke={accent} strokeWidth="1.3" />
              <text x={x + 12} y={BOX_Y + 22} fill={i === 0 ? '#94a3b8' : accent} fontFamily={MONO} fontSize="10.5">
                {s.kicker}
              </text>
              <text x={x + 12} y={BOX_Y + 50} fill="#f8fafc" fontSize="15" fontWeight="600">
                {s.title}
              </text>
              <text x={x + 12} y={BOX_Y + 74} fill="#cbd5e1" fontSize="11">
                {s.note}
              </text>
            </g>
          )
        })}

        {/* Feedback loop: stage three back to stage two. */}
        <path
          d={`M ${loopFrom} ${BOX_Y + BOX_H + 2} V 214 H ${loopTo} V ${BOX_Y + BOX_H + 6}`}
          fill="none"
          stroke="#E8862C"
          strokeWidth="1.5"
          className="dg-flow"
          markerEnd="url(#dg-arrow-o)"
        />
        <rect x={loopMid - 100} y="200" width="200" height="28" rx="14" fill="#0d1626" stroke="#E8862C" strokeOpacity="0.8" />
        <text x={loopMid} y="218.5" textAnchor="middle" fill="#f5b27a" fontSize="12">
          {flow.loop}
        </text>
      </svg>
    </div>
  )
}
