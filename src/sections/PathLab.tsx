import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Chapter, Sub, Note, Code, SliderField, Toggle, DataTable, SegControl } from '@/components/lab'

type Pt = { x: number; y: number }

/* 把指针事件换算成 SVG 内部坐标 */
function useSvgCoords(vbW: number, vbH: number) {
  const svgRef = useRef<SVGSVGElement>(null)
  const toSvg = (e: PointerEvent): Pt => {
    const rect = svgRef.current!.getBoundingClientRect()
    return {
      x: Math.round(((e.clientX - rect.left) / rect.width) * vbW),
      y: Math.round(((e.clientY - rect.top) / rect.height) * vbH),
    }
  }
  return { svgRef, toSvg }
}

function Handle({ p, color, onDown }: { p: Pt; color: string; onDown: (e: PointerEvent) => void }) {
  return (
    <circle
      cx={p.x}
      cy={p.y}
      r="6"
      fill={color}
      stroke="#0a0e17"
      strokeWidth="2"
      style={{ cursor: 'grab', touchAction: 'none' }}
      onPointerDown={onDown}
    />
  )
}

/* ---------------- 三次贝塞尔 ---------------- */
function CubicLab() {
  const { svgRef, toSvg } = useSvgCoords(240, 140)
  const [p0, setP0] = useState<Pt>({ x: 25, y: 110 })
  const [c1, setC1] = useState<Pt>({ x: 70, y: 20 })
  const [c2, setC2] = useState<Pt>({ x: 170, y: 20 })
  const [p1, setP1] = useState<Pt>({ x: 215, y: 110 })
  const drag = useRef<string | null>(null)

  const setters: Record<string, (p: Pt) => void> = { p0: setP0, c1: setC1, c2: setC2, p1: setP1 }
  const onMove = (e: PointerEvent) => {
    if (drag.current && e.buttons) setters[drag.current](toSvg(e))
  }

  const d = `M${p0.x} ${p0.y} C${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p1.x} ${p1.y}`

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <div className="checkerboard p-2">
        <svg ref={svgRef} viewBox="0 0 240 140" className="mx-auto w-full max-w-xl select-none" onPointerMove={onMove} onPointerUp={() => (drag.current = null)}>
          <path d={d} fill="none" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
          {/* 控制臂 */}
          <line x1={p0.x} y1={p0.y} x2={c1.x} y2={c1.y} stroke="#f472b6" strokeWidth="1" strokeDasharray="4 3" />
          <line x1={p1.x} y1={p1.y} x2={c2.x} y2={c2.y} stroke="#f472b6" strokeWidth="1" strokeDasharray="4 3" />
          <line x1={c1.x} y1={c1.y} x2={c2.x} y2={c2.y} stroke="#475569" strokeWidth="0.75" strokeDasharray="2 3" />
          <Handle p={c1} color="#f472b6" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'c1' }} />
          <Handle p={c2} color="#f472b6" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'c2' }} />
          <Handle p={p0} color="#34d399" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'p0' }} />
          <Handle p={p1} color="#34d399" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'p1' }} />
        </svg>
      </div>
      <div className="border-t border-slate-800 bg-[#0b101d] px-4 py-2.5">
        <code className="font-mono text-xs text-indigo-300">{`<path d="${d}" />`}</code>
        <div className="mt-1 text-[11px] text-slate-500">
          <span className="text-emerald-400">● 端点</span>（可拖）　<span className="text-pink-400">● 控制点</span>（可拖）　C 控制点1 控制点2 终点
        </div>
      </div>
    </div>
  )
}

/* ---------------- 二次贝塞尔 ---------------- */
function QuadraticLab() {
  const { svgRef, toSvg } = useSvgCoords(240, 140)
  const [p0, setP0] = useState<Pt>({ x: 25, y: 105 })
  const [c, setC] = useState<Pt>({ x: 120, y: 15 })
  const [p1, setP1] = useState<Pt>({ x: 215, y: 105 })
  const drag = useRef<string | null>(null)
  const setters: Record<string, (p: Pt) => void> = { p0: setP0, c: setC, p1: setP1 }
  const onMove = (e: PointerEvent) => {
    if (drag.current && e.buttons) setters[drag.current](toSvg(e))
  }
  // T 的镜像控制点
  const t = { x: 2 * p1.x - c.x, y: 2 * p1.y - c.y }
  const d = `M${p0.x} ${p0.y} Q${c.x} ${c.y}, ${p1.x} ${p1.y}`

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <div className="checkerboard p-2">
        <svg ref={svgRef} viewBox="0 0 240 140" className="mx-auto w-full max-w-xl select-none" onPointerMove={onMove} onPointerUp={() => (drag.current = null)}>
          <path d={d} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <line x1={p0.x} y1={p0.y} x2={c.x} y2={c.y} stroke="#f472b6" strokeWidth="1" strokeDasharray="4 3" />
          <line x1={c.x} y1={c.y} x2={p1.x} y2={p1.y} stroke="#f472b6" strokeWidth="1" strokeDasharray="4 3" />
          {/* T 平滑二次贝塞尔预览 */}
          <path d={`M${p1.x} ${p1.y} T${t.x} ${t.y}`} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.55" transform={`translate(0 0)`} />
          <line x1={p1.x} y1={p1.y} x2={t.x} y2={t.y} stroke="#64748b" strokeWidth="0.75" strokeDasharray="2 3" />
          <circle cx={t.x} cy={t.y} r="4" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
          <Handle p={c} color="#f472b6" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'c' }} />
          <Handle p={p0} color="#34d399" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'p0' }} />
          <Handle p={p1} color="#34d399" onDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag.current = 'p1' }} />
        </svg>
      </div>
      <div className="border-t border-slate-800 bg-[#0b101d] px-4 py-2.5">
        <code className="font-mono text-xs text-indigo-300">{`<path d="${d}" />`}</code>
        <div className="mt-1 text-[11px] text-slate-500">虚线圆弧 = 从终点继续一个 <Code>T</Code> 命令的效果：控制点自动取前一点的镜像</div>
      </div>
    </div>
  )
}

/* ---------------- 椭圆弧 ---------------- */
function ArcLab() {
  const [rx, setRx] = useState(70)
  const [ry, setRy] = useState(40)
  const [rot, setRot] = useState(0)
  const [large, setLarge] = useState(1)
  const [sweep, setSweep] = useState(1)

  const p0 = { x: 60, y: 80 }
  const p1 = { x: 180, y: 80 }
  const combos = [
    { l: 0, s: 0 }, { l: 0, s: 1 }, { l: 1, s: 0 }, { l: 1, s: 1 },
  ]
  const d = `M${p0.x} ${p0.y} A${rx} ${ry} ${rot} ${large} ${sweep} ${p1.x} ${p1.y}`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="checkerboard p-2">
          <svg viewBox="0 0 240 160" className="mx-auto w-full max-w-xl">
            {/* 四个候选弧 */}
            {combos.map(({ l, s }) => (
              <path
                key={`${l}${s}`}
                d={`M${p0.x} ${p0.y} A${rx} ${ry} ${rot} ${l} ${s} ${p1.x} ${p1.y}`}
                fill="none"
                stroke={l === large && s === sweep ? '#818cf8' : '#475569'}
                strokeWidth={l === large && s === sweep ? 3.5 : 1.2}
                strokeDasharray={l === large && s === sweep ? undefined : '4 3'}
                strokeLinecap="round"
              />
            ))}
            <circle cx={p0.x} cy={p0.y} r="4" fill="#34d399" />
            <circle cx={p1.x} cy={p1.y} r="4" fill="#f472b6" />
            <text x={p0.x - 8} y={p0.y + 16} fontSize="9" fill="#34d399">起点</text>
            <text x={p1.x - 8} y={p1.y + 16} fontSize="9" fill="#f472b6">终点</text>
          </svg>
        </div>
        <div className="border-t border-slate-800 bg-[#0b101d] px-4 py-2.5">
          <code className="font-mono text-xs text-indigo-300">{`<path d="${d}" />`}</code>
        </div>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="rx（X 半径）" value={rx} min={20} max={110} onChange={setRx} />
        <SliderField label="ry（Y 半径）" value={ry} min={15} max={80} onChange={setRy} />
        <SliderField label="x-axis-rotation" value={rot} min={0} max={180} unit="°" onChange={setRot} />
        <div className="flex items-center justify-between">
          <Toggle label={`large-arc-flag = ${large}`} checked={large === 1} onChange={(v) => setLarge(v ? 1 : 0)} />
        </div>
        <div className="flex items-center justify-between">
          <Toggle label={`sweep-flag = ${sweep}`} checked={sweep === 1} onChange={(v) => setSweep(v ? 1 : 0)} />
        </div>
        <p className="text-[11px] leading-5 text-slate-500">
          两点之间同一个椭圆可以画出 4 条弧（虚线为其余候选）：large-arc 选大弧还是小弧，sweep 选顺时针还是逆时针。两个 flag 只能是 0 或 1。
        </p>
      </div>
    </div>
  )
}

/* ---------------- 绝对 vs 相对 ---------------- */
function AbsRelLab() {
  const [mode, setMode] = useState('abs')
  const abs = 'M40 100 L120 30 L200 100 Z'
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0d1321] px-4 py-2.5">
        <span className="text-sm font-medium text-slate-300">大写 = 绝对坐标，小写 = 相对当前点</span>
        <SegControl
          value={mode}
          options={[
            { value: 'abs', label: '绝对 M L Z' },
            { value: 'rel', label: '相对 m l z' },
          ]}
          onChange={setMode}
        />
      </div>
      <div className="grid md:grid-cols-2">
        <div className="checkerboard flex items-center justify-center border-b border-slate-800 p-4 md:border-b-0 md:border-r">
          <svg viewBox="0 0 240 140" className="w-full max-w-sm">
            {[40, 120, 200].map((x) => (
              <g key={x}>
                <circle cx={x} cy={x === 120 ? 30 : 100} r="3.5" fill="#f472b6" />
                <text x={x + 6} y={(x === 120 ? 30 : 100) + 4} fontSize="9" fill="#94a3b8">
                  ({x},{x === 120 ? 30 : 100})
                </text>
              </g>
            ))}
            <path d={abs} fill="#6366f133" stroke="#818cf8" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="bg-[#0b101d] p-4">
          <pre
            className="font-mono text-[13px] leading-7 text-slate-300"
            dangerouslySetInnerHTML={{
              __html:
                mode === 'abs'
                  ? `<span class="tok-kw">M</span> 40 100   <span class="tok-com">// 移到绝对坐标 (40,100)</span>\n<span class="tok-kw">L</span> 120 30  <span class="tok-com">// 直线到绝对坐标 (120,30)</span>\n<span class="tok-kw">L</span> 200 100\n<span class="tok-kw">Z</span>          <span class="tok-com">// 闭合回起点</span>`
                  : `<span class="tok-kw">m</span> 40 100   <span class="tok-com">// 相对 (0,0) 移动 (40,100)</span>\n<span class="tok-kw">l</span> 80 -70   <span class="tok-com">// 相对当前点 +80, -70</span>\n<span class="tok-kw">l</span> 80 70    <span class="tok-com">// 相对当前点 +80, +70</span>\n<span class="tok-kw">z</span>`,
            }}
          />
          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            两种写法画出完全相同的三角形。相对坐标在图标位移、生成式 path 中更常用：整体平移只需要改 m 的起点。
          </p>
        </div>
      </div>
    </div>
  )
}

export default function PathLab() {
  return (
    <Chapter
      id="path"
      no="04"
      title="Path 路径语法"
      intro={
        <>
          <Code>&lt;path&gt;</Code> 的 <Code>d</Code> 属性是一组路径命令，是 SVG 最核心的能力。
          下面每个实验台都可以直接拖拽控制点，实时观察 <Code>d</Code> 的变化。
        </>
      }
    >
      <Sub title="常用命令速查" />
      <DataTable
        head={['命令', '含义', '参数示例']}
        rows={[
          [<Code key="1">M</Code>, 'Move To，移动起点', <Code key="1">M 10 10</Code>],
          [<Code key="2">L</Code>, 'Line To，直线', <Code key="2">L 100 50</Code>],
          [<Code key="3">H</Code>, '水平线', <Code key="3">H 100</Code>],
          [<Code key="4">V</Code>, '垂直线', <Code key="4">V 50</Code>],
          [<Code key="5">C</Code>, '三次贝塞尔曲线', <Code key="5">C x1 y1  x2 y2  x y</Code>],
          [<Code key="6">S</Code>, '平滑三次贝塞尔', <Code key="6">S x2 y2  x y</Code>],
          [<Code key="7">Q</Code>, '二次贝塞尔曲线', <Code key="7">Q x1 y1  x y</Code>],
          [<Code key="8">T</Code>, '平滑二次贝塞尔', <Code key="8">T x y</Code>],
          [<Code key="9">A</Code>, '椭圆弧', <Code key="9">A rx ry rotate largeArc sweep x y</Code>],
          [<Code key="10">Z</Code>, '闭合路径', <Code key="10">Z</Code>],
        ]}
      />

      <Sub title="绝对坐标 vs 相对坐标" />
      <AbsRelLab />

      <Sub title="三次贝塞尔曲线 C —— 拖拽控制点" />
      <CubicLab />

      <Sub title="二次贝塞尔曲线 Q 与平滑 T" />
      <QuadraticLab />

      <Sub title="椭圆弧 A —— 两个 flag 决定四选一" />
      <ArcLab />

      <Note type="tip">
        记忆法：<Code>C</Code> 有两个控制点（参数是「控制点1 控制点2 终点」），<Code>Q</Code> 只有一个（「控制点 终点」）；
        <Code>S</Code> / <Code>T</Code> 是对应的「平滑续接」版本，控制点自动取前一段的镜像。
      </Note>
    </Chapter>
  )
}
