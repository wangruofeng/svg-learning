import { useState } from 'react'
import { Chapter, Sub, Note, Code, SliderField, SelectField, Toggle, DataTable, CodeBlock } from '@/components/lab'

const DASH_PRESETS = [
  { value: 'none', label: '实线' },
  { value: '12 8', label: '12 8' },
  { value: '4 4', label: '4 4' },
  { value: '20 6 4 6', label: '20 6 4 6' },
  { value: '1 8', label: '1 8（点线）' },
]

function StrokeLab() {
  const [width, setWidth] = useState(6)
  const [linecap, setLinecap] = useState('round')
  const [linejoin, setLinejoin] = useState('round')
  const [dash, setDash] = useState('none')
  const [offset, setOffset] = useState(0)
  const [march, setMarch] = useState(false)
  const [strokeOp, setStrokeOp] = useState(1)

  const dasharray = dash === 'none' ? undefined : dash
  const code = `<path
  d="M20 90 L80 30 L140 90 L200 30"
  fill="none"
  stroke="#818cf8"
  stroke-width="${width}"
  stroke-linecap="${linecap}"
  stroke-linejoin="${linejoin}"${dasharray ? `\n  stroke-dasharray="${dasharray}"` : ''}${offset ? `\n  stroke-dashoffset="${offset}"` : ''}${strokeOp < 1 ? `\n  stroke-opacity="${strokeOp.toFixed(2)}"` : ''}
/>`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="checkerboard flex items-center justify-center p-4">
          <svg viewBox="0 0 220 120" className="w-full max-w-lg">
            <path
              d="M20 90 L80 30 L140 90 L200 30"
              fill="none"
              stroke="#818cf8"
              strokeWidth={width}
              strokeLinecap={linecap as never}
              strokeLinejoin={linejoin as never}
              strokeDasharray={dasharray}
              strokeDashoffset={offset}
              strokeOpacity={strokeOp}
              className={march ? 'dash-marching' : undefined}
            />
            {/* linecap 参照 */}
            <line x1="20" y1="112" x2="200" y2="112" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
            <text x="110" y="109" fontSize="8" fill="#64748b" textAnchor="middle">线段端点参照线</text>
          </svg>
        </div>
        <div className="border-t border-slate-800 bg-[#0b101d]">
          <CodeBlock code={code} />
        </div>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="stroke-width" value={width} min={1} max={20} onChange={setWidth} />
        <SelectField
          label="stroke-linecap（端点）"
          value={linecap}
          options={[
            { value: 'butt', label: 'butt（平头）' },
            { value: 'round', label: 'round（圆头）' },
            { value: 'square', label: 'square（方头）' },
          ]}
          onChange={setLinecap}
        />
        <SelectField
          label="stroke-linejoin（拐角）"
          value={linejoin}
          options={[
            { value: 'miter', label: 'miter（尖角）' },
            { value: 'round', label: 'round（圆角）' },
            { value: 'bevel', label: 'bevel（斜切）' },
          ]}
          onChange={setLinejoin}
        />
        <SelectField label="stroke-dasharray（虚线模式）" value={dash} options={DASH_PRESETS} onChange={setDash} />
        <SliderField label="stroke-dashoffset（虚线偏移）" value={offset} min={0} max={60} onChange={setOffset} />
        <SliderField label="stroke-opacity" value={strokeOp} min={0.1} max={1} step={0.05} format={(v) => v.toFixed(2)} onChange={setStrokeOp} />
        <Toggle label="蚂蚁线流动动画" checked={march} onChange={setMarch} />
      </div>
    </div>
  )
}

function CurrentColorLab() {
  const [color, setColor] = useState('#1677ff')
  const Heart = ({ size }: { size: number }) => (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <path
        d="M12 21s-7.5-4.9-10-9.2C.4 8.6 2.4 5 6 5c2.1 0 3.6 1.1 4.5 2.6h3C14.4 6.1 15.9 5 18 5c3.6 0 5.6 3.6 4 6.8C19.5 16.1 12 21 12 21z"
        fill="currentColor"
        transform="scale(0.92) translate(1,0.5)"
      />
    </svg>
  )
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5" style={{ color }}>
        <div className="mb-3 text-xs text-slate-500">父容器 style="color: {color}"</div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="flex items-center gap-2 rounded-lg border border-current px-4 py-2 text-sm font-medium">
            <Heart size={18} /> 按钮
          </button>
          <span className="flex items-center gap-1.5 text-sm">
            <Heart size={16} /> 行内文本图标
          </span>
          <Heart size={36} />
          <Heart size={52} />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <input type="color" className="lab-color" value={color} onChange={(e) => setColor(e.target.value)} />
          <span className="text-xs text-slate-400">改变父元素 color → 所有 currentColor 图标跟随变化</span>
        </div>
      </div>
      <CodeBlock
        lang="html"
        code={`<button style="color: ${color}">
  <svg viewBox="0 0 24 24">
    <path fill="currentColor" d="…" />
  </svg>
  按钮
</button>

<!-- SVG 会继承外部文字颜色，图标组件强烈推荐 -->`}
      />
    </div>
  )
}

function NonScalingStrokeLab() {
  const [scale, setScale] = useState(1)
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="checkerboard flex items-center justify-center rounded-xl border border-slate-800 p-6">
        <svg viewBox="0 0 320 140" className="w-full max-w-xl">
          <g transform="translate(85 70)">
            <g transform={`scale(${scale})`}>
              <path d="M-40 -25 L40 25 M-40 25 L40 -25" stroke="#f472b6" strokeWidth="3" />
              <rect x="-45" y="-30" width="90" height="60" fill="none" stroke="#f472b6" strokeWidth="3" rx="6" />
            </g>
            <text y="55" fontSize="9" fill="#94a3b8" textAnchor="middle" transform={`scale(1)`}>普通描边：随缩放变粗</text>
          </g>
          <g transform="translate(235 70)">
            <g transform={`scale(${scale})`}>
              <path d="M-40 -25 L40 25 M-40 25 L40 -25" stroke="#34d399" strokeWidth="3" vector-effect="non-scaling-stroke" />
              <rect x="-45" y="-30" width="90" height="60" fill="none" stroke="#34d399" strokeWidth="3" rx="6" vector-effect="non-scaling-stroke" />
            </g>
            <text y="55" fontSize="9" fill="#94a3b8" textAnchor="middle">non-scaling-stroke：保持 3px</text>
          </g>
        </svg>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="scale" value={scale} min={0.4} max={2.2} step={0.1} format={(v) => `${v.toFixed(1)}×`} onChange={setScale} />
        <CodeBlock lang="svg" code={`<path …
  vector-effect="non-scaling-stroke"
/>`} />
        <p className="text-[11px] leading-5 text-slate-500">
          图形缩放时描边宽度不跟随缩放，现代浏览器兼容性良好。但规范中的 non-scaling-size、non-rotation、fixed-position 基本没有浏览器实现，不应使用。
        </p>
      </div>
    </div>
  )
}

export default function Paint() {
  return (
    <Chapter
      id="paint"
      no="05"
      title="填充、描边与绘制"
      intro={
        <>
          <Code>fill</Code> 支持纯色（hex / rgb / currentColor / none），也支持渐变和 pattern；
          <Code>stroke</Code> 一族属性控制描边的宽度、端点、拐角和虚线模式。
        </>
      }
    >
      <Sub title="描边实验台" />
      <StrokeLab />

      <Sub title="描边属性速查" />
      <DataTable
        head={['属性', '作用']}
        rows={[
          [<Code key="1">stroke-width</Code>, '描边宽度'],
          [<Code key="2">stroke-linecap</Code>, '线段端点样式（butt / round / square）'],
          [<Code key="3">stroke-linejoin</Code>, '折线拐角样式（miter / round / bevel）'],
          [<Code key="4">stroke-miterlimit</Code>, '尖角限制'],
          [<Code key="5">stroke-dasharray</Code>, '虚线模式'],
          [<Code key="6">stroke-dashoffset</Code>, '虚线偏移（配合 dasharray 可做描边动画）'],
          [<Code key="7">fill-opacity / stroke-opacity</Code>, '填充 / 描边透明度'],
          [<Code key="8">opacity</Code>, '整体透明度'],
        ]}
      />

      <Sub title="currentColor：图标跟随文字颜色" />
      <CurrentColorLab />

      <Sub title="非缩放描边 vector-effect" />
      <NonScalingStrokeLab />

      <Note type="tip">
        <Code>stroke-dasharray</Code> + <Code>stroke-dashoffset</Code> 配合 <Code>path.getTotalLength()</Code> 是「线条描绘动画」的经典实现。
      </Note>
    </Chapter>
  )
}
