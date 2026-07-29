import { useState } from 'react'
import type { ReactNode } from 'react'
import { Chapter, Note, Code, SliderField, CodeBlock } from '@/components/lab'

function ShapeCard({
  name,
  syntax,
  note,
  children,
  controls,
  code,
}: {
  name: string
  syntax: string
  note?: string
  children: ReactNode
  controls: ReactNode
  code: string
}) {
  const [showCode, setShowCode] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d1321]/60">
      <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2.5">
        <code className="text-sm font-semibold text-sky-300">{name}</code>
        <button
          onClick={() => setShowCode((v) => !v)}
          className="rounded-md border border-slate-700 px-2 py-0.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
        >
          {showCode ? '隐藏' : '</>'}
        </button>
      </div>
      <div className="checkerboard flex h-40 items-center justify-center p-3">{children}</div>
      <div className="space-y-3 border-t border-slate-800/80 bg-[#0b101d] px-4 py-3">{controls}</div>
      <div className="border-t border-slate-800/60 px-4 py-2 font-mono text-[11px] text-slate-500">
        {syntax}
        {note && <span className="ml-2 text-slate-600">{note}</span>}
      </div>
      {showCode && (
        <div className="border-t border-slate-800/80">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  )
}

const svgProps = { viewBox: '0 0 200 120', className: 'h-full max-h-36' }

export default function Shapes() {
  // rect
  const [rx, setRx] = useState(12)
  const [rectW, setRectW] = useState(140)
  // circle
  const [r, setR] = useState(40)
  // ellipse
  const [erx, setErx] = useState(80)
  const [ery, setEry] = useState(30)
  // line
  const [x2, setX2] = useState(170)
  const [y2, setY2] = useState(30)
  const [lineW, setLineW] = useState(3)
  // polygon
  const [sides, setSides] = useState(3)
  // polyline
  const [close, setClose] = useState(false)

  const polyPoints = (n: number) => {
    const cx = 100, cy = 60, rad = 48
    return Array.from({ length: Math.max(3, n) }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / Math.max(3, n)
      return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`
    }).join(' ')
  }

  return (
    <Chapter
      id="shapes"
      no="03"
      title="基础图形元素"
      intro={
        <>
          SVG 提供了一组基础图元：<Code>&lt;rect&gt;</Code>、<Code>&lt;circle&gt;</Code>、<Code>&lt;ellipse&gt;</Code>、
          <Code>&lt;line&gt;</Code>、<Code>&lt;polyline&gt;</Code>、<Code>&lt;polygon&gt;</Code>，以及表达能力最强的 <Code>&lt;path&gt;</Code>。
          所有基础图形理论上都可以转换成 path。
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <ShapeCard
          name="<rect>"
          syntax="x y width height rx ry"
          note="rx/ry：圆角半径"
          code={`<rect x="30" y="${60 - 40}" width="${rectW}" height="80" rx="${rx}" ry="${rx}" fill="#6366f1" />`}
          controls={
            <>
              <SliderField label="width" value={rectW} min={40} max={180} onChange={setRectW} />
              <SliderField label="rx / ry（圆角）" value={rx} min={0} max={40} onChange={setRx} />
            </>
          }
        >
          <svg {...svgProps}>
            <rect x={(200 - rectW) / 2} y="20" width={rectW} height="80" rx={rx} ry={rx} fill="#6366f1" />
          </svg>
        </ShapeCard>

        <ShapeCard
          name="<circle>"
          syntax="cx cy r"
          note="圆心 + 半径"
          code={`<circle cx="100" cy="60" r="${r}" fill="#f472b6" />`}
          controls={<SliderField label="r（半径）" value={r} min={8} max={55} onChange={setR} />}
        >
          <svg {...svgProps}>
            <circle cx="100" cy="60" r={r} fill="#f472b6" />
            <circle cx="100" cy="60" r="2.5" fill="#fff" />
            <line x1="100" y1="60" x2={100 + r * 0.7071} y2={60 - r * 0.7071} stroke="#fff" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        </ShapeCard>

        <ShapeCard
          name="<ellipse>"
          syntax="cx cy rx ry"
          note="两个方向独立半径"
          code={`<ellipse cx="100" cy="60" rx="${erx}" ry="${ery}" fill="#34d399" />`}
          controls={
            <>
              <SliderField label="rx" value={erx} min={15} max={95} onChange={setErx} />
              <SliderField label="ry" value={ery} min={10} max={55} onChange={setEry} />
            </>
          }
        >
          <svg {...svgProps}>
            <ellipse cx="100" cy="60" rx={erx} ry={ery} fill="#34d399" />
          </svg>
        </ShapeCard>

        <ShapeCard
          name="<line>"
          syntax="x1 y1 x2 y2"
          note="必须设置 stroke 才可见"
          code={`<line x1="30" y1="90" x2="${x2}" y2="${y2}" stroke="#facc15" stroke-width="${lineW}" />`}
          controls={
            <>
              <SliderField label="x2" value={x2} min={40} max={190} onChange={setX2} />
              <SliderField label="y2" value={y2} min={10} max={110} onChange={setY2} />
              <SliderField label="stroke-width" value={lineW} min={1} max={10} onChange={setLineW} />
            </>
          }
        >
          <svg {...svgProps}>
            <circle cx="30" cy="90" r="3" fill="#94a3b8" />
            <circle cx={x2} cy={y2} r="3" fill="#facc15" />
            <line x1="30" y1="90" x2={x2} y2={y2} stroke="#facc15" strokeWidth={lineW} strokeLinecap="round" />
          </svg>
        </ShapeCard>

        <ShapeCard
          name="<polyline>"
          syntax='points="x1,y1 x2,y2 …"'
          note="默认不自动闭合"
          code={`<polyline points="20,90 60,30 100,80 140,25 180,70" fill="${close ? '#38bdf8' : 'none'}" stroke="#38bdf8" stroke-width="2" />`}
          controls={
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" checked={close} onChange={(e) => setClose(e.target.checked)} className="accent-indigo-500" />
              填充颜色（观察：不闭合的填充会「脑补」闭合区域）
            </label>
          }
        >
          <svg {...svgProps}>
            <polyline
              points="20,90 60,30 100,80 140,25 180,70"
              fill={close ? '#38bdf8' : 'none'}
              fillOpacity={close ? 0.35 : 1}
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </ShapeCard>

        <ShapeCard
          name="<polygon>"
          syntax='points="x1,y1 x2,y2 …"'
          note="自动连接首尾点"
          code={`<polygon points="${polyPoints(sides)}" fill="#a78bfa" />`}
          controls={<SliderField label="边数" value={sides} min={3} max={8} onChange={setSides} />}
        >
          <svg {...svgProps}>
            <polygon points={polyPoints(sides)} fill="#a78bfa" stroke="#c4b5fd" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </ShapeCard>
      </div>

      <Note type="quote">
        <Code>&lt;path&gt;</Code> 是 SVG 最核心、表达能力最强的图形元素 —— 上面的每一种图形都只是 path 的「语法糖」。下一节进入 path 的世界。
      </Note>
    </Chapter>
  )
}
