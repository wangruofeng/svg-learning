import { useState } from 'react'
import { Chapter, Sub, CodeBlock, Note, Code, SliderField, SelectField, SegControl, DataTable } from '@/components/lab'

const PAR_OPTIONS = [
  { value: 'xMidYMid meet', label: 'xMidYMid meet（保持比例，完整显示）' },
  { value: 'xMidYMid slice', label: 'xMidYMid slice（保持比例，铺满裁切）' },
  { value: 'none', label: 'none（不保持比例，强制拉伸）' },
  { value: 'xMinYMin meet', label: 'xMinYMin meet（左上对齐）' },
  { value: 'xMaxYMax meet', label: 'xMaxYMax meet（右下对齐）' },
]

const VIEWPORTS = [
  { value: 'wide', label: '横向视口', w: 340, h: 190 },
  { value: 'square', label: '方形视口', w: 240, h: 240 },
  { value: 'tall', label: '竖向视口', w: 190, h: 320 },
]

function Scene() {
  return (
    <>
      <defs>
        <pattern id="coord-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#334155" strokeWidth="0.5" />
        </pattern>
        <linearGradient id="coord-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      {/* 无限延伸的网格背景 */}
      <rect x="-400" y="-400" width="800" height="800" fill="url(#coord-grid)" />
      {/* 坐标轴 */}
      <line x1="-400" y1="0" x2="400" y2="0" stroke="#475569" strokeWidth="1" />
      <line x1="0" y1="-400" x2="0" y2="400" stroke="#475569" strokeWidth="1" />
      {/* 原点标记 */}
      <circle cx="0" cy="0" r="3" fill="#f43f5e" />
      <text x="6" y="-6" fontSize="10" fill="#94a3b8">(0,0)</text>
      {/* 场景内容：固定在逻辑坐标中 */}
      <rect x="20" y="20" width="100" height="70" rx="10" fill="url(#coord-grad)" opacity="0.85" />
      <circle cx="70" cy="55" r="22" fill="#facc15" opacity="0.85" />
      <text x="70" y="115" fontSize="11" fill="#cbd5e1" textAnchor="middle">viewBox 内的内容</text>
    </>
  )
}

export default function Coordinates() {
  const [minX, setMinX] = useState(0)
  const [minY, setMinY] = useState(0)
  const [vbW, setVbW] = useState(200)
  const [vbH, setVbH] = useState(150)
  const [par, setPar] = useState('xMidYMid meet')
  const [vp, setVp] = useState('wide')

  const viewport = VIEWPORTS.find((v) => v.value === vp)!
  const viewBox = `${minX} ${minY} ${vbW} ${vbH}`

  return (
    <Chapter
      id="coords"
      no="02"
      title="坐标系统与响应式语法"
      intro={
        <>
          <Code>width</Code> / <Code>height</Code> 描述的是外部 viewport（显示尺寸），而 <Code>viewBox</Code> 定义内部逻辑坐标范围
          <Code>minX minY width height</Code>。即使最终显示为 24×24 或全屏，内部仍然按照同一套坐标绘制 —— 这就是 SVG「矢量可缩放」的来源。
          <Code>preserveAspectRatio</Code> 则控制 viewBox 如何适配 viewport。
        </>
      }
    >
      <Sub title="viewBox 实验台：拖一拖，看内容如何平移与缩放" />
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="overflow-hidden rounded-xl border border-slate-800">
          <div className="checkerboard flex items-center justify-center p-6">
            <svg
              viewBox={viewBox}
              width={viewport.w}
              height={viewport.h}
              preserveAspectRatio={par}
              className="max-w-full rounded-lg border-2 border-dashed border-indigo-500/50 bg-[#0b101d]"
              style={{ width: viewport.w, height: viewport.h }}
            >
              <Scene />
            </svg>
          </div>
          <div className="border-t border-slate-800 bg-[#0b101d] px-4 py-2.5">
            <code className="font-mono text-xs text-indigo-300">
              {`<svg viewBox="${viewBox}" width="${viewport.w}" height="${viewport.h}" preserveAspectRatio="${par}">`}
            </code>
          </div>
        </div>
        <div className="space-y-5 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
          <SliderField label="minX（水平平移）" value={minX} min={-120} max={120} onChange={setMinX} />
          <SliderField label="minY（垂直平移）" value={minY} min={-100} max={100} onChange={setMinY} />
          <SliderField label="viewBox width（越小越放大）" value={vbW} min={60} max={400} onChange={setVbW} />
          <SliderField label="viewBox height" value={vbH} min={50} max={320} onChange={setVbH} />
          <SelectField label="preserveAspectRatio" value={par} options={PAR_OPTIONS} onChange={setPar} />
          <div>
            <div className="mb-1.5 text-xs font-mono text-slate-400">viewport 形状</div>
            <SegControl value={vp} options={VIEWPORTS.map((v) => ({ value: v.value, label: v.label }))} onChange={setVp} />
          </div>
          <button
            onClick={() => { setMinX(0); setMinY(0); setVbW(200); setVbH(150); setPar('xMidYMid meet') }}
            className="w-full rounded-lg border border-slate-700 py-1.5 text-xs text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
          >
            重置参数
          </button>
        </div>
      </div>
      <Note type="info">
        把 <Code>preserveAspectRatio</Code> 切成 <Code>none</Code>，再调整 viewBox 宽高比例 —— 圆形会被拉成椭圆。
        浏览器会根据 viewBox、viewport 尺寸和 preserveAspectRatio 计算出平移及缩放矩阵；百分比通常相对于最近的 SVG viewport 计算。
      </Note>

      <Sub title="同一套内部坐标，任意显示尺寸" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="checkerboard flex items-end justify-center gap-8 rounded-xl border border-slate-800 p-6">
          {[24, 56, 120].map((s) => (
            <div key={s} className="text-center">
              <svg viewBox="0 0 100 100" width={s} height={s}>
                <rect x="8" y="8" width="84" height="84" rx="18" fill="#6366f1" />
                <circle cx="50" cy="50" r="26" fill="#f8fafc" />
                <circle cx="50" cy="50" r="12" fill="#6366f1" />
              </svg>
              <div className="mt-2 font-mono text-[11px] text-slate-500">{s}×{s}</div>
            </div>
          ))}
        </div>
        <div>
          <CodeBlock lang="svg" code={`<svg viewBox="0 0 100 100" width="24" height="24">…</svg>
<svg viewBox="0 0 100 100" width="56" height="56">…</svg>
<svg viewBox="0 0 100 100" width="120" height="120">…</svg>

<!-- 内部逻辑坐标范围始终是 x: 0～100, y: 0～100 -->`} />
        </div>
      </div>

      <Sub title="preserveAspectRatio 常见取值" />
      <DataTable
        head={['值', '作用']}
        rows={[
          [<Code key="1">xMidYMid meet</Code>, '保持比例，完整显示，可能留白'],
          [<Code key="2">xMidYMid slice</Code>, '保持比例，铺满区域，可能裁切'],
          [<Code key="3">none</Code>, '不保持比例，强制拉伸'],
          [<Code key="4">xMinYMin meet</Code>, '左上对齐，完整显示'],
        ]}
      />
    </Chapter>
  )
}
