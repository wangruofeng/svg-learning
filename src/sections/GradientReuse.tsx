import { useState } from 'react'
import { Chapter, Sub, Note, Code, SliderField, CodeBlock, SegControl, DemoCard } from '@/components/lab'

function GradientLab() {
  const [type, setType] = useState('linear')
  const [angle, setAngle] = useState(0)
  const [c1, setC1] = useState('#1677ff')
  const [c2, setC2] = useState('#7c3aed')
  const [off2, setOff2] = useState(100)

  const rad = ((angle - 90) * Math.PI) / 180
  const x2 = Math.round(50 + 50 * Math.cos(rad))
  const y2 = Math.round(50 + 50 * Math.sin(rad))
  const x1 = Math.round(50 - 50 * Math.cos(rad))
  const y1 = Math.round(50 - 50 * Math.sin(rad))

  const code =
    type === 'linear'
      ? `<linearGradient id="gradient" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
  <stop offset="0%" stop-color="${c1}" />
  <stop offset="${off2}%" stop-color="${c2}" />
</linearGradient>

<rect width="200" height="100" fill="url(#gradient)" />`
      : `<radialGradient id="light">
  <stop offset="0%" stop-color="${c1}" />
  <stop offset="${off2}%" stop-color="${c2}" />
</radialGradient>

<rect width="200" height="100" fill="url(#light)" />`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="checkerboard flex items-center justify-center p-6">
          <svg viewBox="0 0 220 140" className="w-full max-w-lg">
            <defs>
              {type === 'linear' ? (
                <linearGradient id="gl" x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}>
                  <stop offset="0%" stopColor={c1} />
                  <stop offset={`${off2}%`} stopColor={c2} />
                </linearGradient>
              ) : (
                <radialGradient id="gr">
                  <stop offset="0%" stopColor={c1} />
                  <stop offset={`${off2}%`} stopColor={c2} />
                </radialGradient>
              )}
            </defs>
            <rect x="10" y="10" width="200" height="90" rx="10" fill={type === 'linear' ? 'url(#gl)' : 'url(#gr)'} />
            <text x="110" y="125" fontSize="10" fill="#64748b" textAnchor="middle">
              fill="url(#id)" 引用内部渐变资源
            </text>
          </svg>
        </div>
        <div className="border-t border-slate-800 bg-[#0b101d]">
          <CodeBlock code={code} />
        </div>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SegControl
          value={type}
          options={[
            { value: 'linear', label: '线性渐变' },
            { value: 'radial', label: '径向渐变' },
          ]}
          onChange={setType}
        />
        {type === 'linear' && <SliderField label="渐变方向" value={angle} min={0} max={360} unit="°" onChange={setAngle} />}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-slate-400">stop-color 0%</span>
          <input type="color" className="lab-color" value={c1} onChange={(e) => setC1(e.target.value)} />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-slate-400">stop-color end</span>
          <input type="color" className="lab-color" value={c2} onChange={(e) => setC2(e.target.value)} />
        </div>
        <SliderField label="终点 offset" value={off2} min={20} max={100} unit="%" onChange={setOff2} />
      </div>
    </div>
  )
}

function PatternLab() {
  const [cell, setCell] = useState(20)
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="checkerboard flex items-center justify-center p-6">
          <svg viewBox="0 0 220 130" className="w-full max-w-lg">
            <defs>
              <pattern id="grid-p" width={cell} height={cell} patternUnits="userSpaceOnUse">
                <path d={`M${cell} 0 H0 V${cell}`} fill="none" stroke="#6366f1" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="10" y="10" width="200" height="110" rx="8" fill="url(#grid-p)" stroke="#334155" />
          </svg>
        </div>
        <div className="border-t border-slate-800 bg-[#0b101d]">
          <CodeBlock
            lang="svg"
            code={`<pattern id="grid" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
  <path d="M${cell} 0 H0 V${cell}" fill="none" stroke="#6366f1" />
</pattern>

<rect width="100%" height="100%" fill="url(#grid)" />`}
          />
        </div>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="单元格尺寸" value={cell} min={8} max={44} onChange={setCell} />
        <p className="text-[11px] leading-5 text-slate-500">
          <Code>url(#id)</Code> 是 SVG 中引用内部资源的核心方式，用于渐变、pattern、filter、mask、clipPath、marker。
        </p>
      </div>
    </div>
  )
}

function UseLab() {
  const sizes = [16, 24, 40, 64]
  const colors = ['#38bdf8', '#818cf8', '#f472b6', '#facc15']
  return (
    <DemoCard
      title="symbol + use：一次定义，处处复用"
      desc={
        <>
          <Code>&lt;symbol&gt;</Code> 定义模板（自带 viewBox），<Code>&lt;use href="#id"&gt;</Code> 把目标节点深拷贝进一棵不可直接访问的内部
          DOM。旧语法 <Code>xlink:href</Code> 已废弃，SVG 2 推荐直接使用 <Code>href</Code>。
        </>
      }
      code={`<defs>
  <symbol id="icon-star" viewBox="0 0 24 24">
    <path d="M12 2 L15 9 L22 9.3 L16.8 14 L18.5 21 L12 17 L5.5 21 L7.2 14 L2 9.3 L9 9 Z" />
  </symbol>
</defs>

<use href="#icon-star" width="24" height="24" fill="#38bdf8" />
<!-- 外部 Sprite：<use href="/icons.svg#icon-star" /> -->`}
    >
      <svg viewBox="0 0 320 110" className="w-full max-w-2xl">
        <defs>
          <symbol id="icon-star" viewBox="0 0 24 24">
            <path d="M12 2 L15 9 L22 9.3 L16.8 14 L18.5 21 L12 17 L5.5 21 L7.2 14 L2 9.3 L9 9 Z" strokeLinejoin="round" />
          </symbol>
        </defs>
        {sizes.map((s, i) => (
          <g key={s} transform={`translate(${45 + i * 75 - s / 2} ${55 - s / 2})`}>
            <use href="#icon-star" width={s} height={s} fill={colors[i]} />
          </g>
        ))}
        {sizes.map((s, i) => (
          <text key={s} x={45 + i * 75} y="100" fontSize="9" fill="#64748b" textAnchor="middle">
            {s}px
          </text>
        ))}
      </svg>
    </DemoCard>
  )
}

export default function GradientReuse() {
  return (
    <Chapter
      id="gradient"
      no="06"
      title="渐变、图案与复用"
      intro={
        <>
          渐变和图案都通过 <Code>&lt;defs&gt;</Code> 定义、<Code>url(#id)</Code> 引用 —— defs 中的对象默认不直接显示。
          <Code>&lt;g&gt;</Code> 分组用于批量应用样式与变换；<Code>&lt;symbol&gt;</Code> + <Code>&lt;use&gt;</Code> 则是图标系统的基石。
        </>
      }
    >
      <Sub title="渐变编辑器" />
      <GradientLab />

      <Sub title="图案 pattern" />
      <PatternLab />

      <Sub title="分组 g / 定义 defs / 复用 use" />
      <div className="mb-5 grid gap-5 md:grid-cols-3">
        {[
          { tag: '<g>', desc: '本身不绘制内容：批量应用样式、批量变换、组织图层、绑定事件' },
          { tag: '<defs>', desc: '存放渐变、滤镜、模板等定义，默认不直接显示，由其他元素引用' },
          { tag: '<symbol>+<use>', desc: 'symbol 定义可复用模板，use 深拷贝实例；支持外部 Sprite 文件' },
        ].map((c) => (
          <div key={c.tag} className="rounded-xl border border-slate-800 bg-[#0d1321]/60 p-4">
            <code className="text-sm font-semibold text-sky-300">{c.tag}</code>
            <p className="mt-2 text-[12.5px] leading-5 text-slate-400">{c.desc}</p>
          </div>
        ))}
      </div>
      <UseLab />

      <Note type="warn">
        <Code>&lt;use&gt;</Code> 的内部节点被拷贝进不可直接访问的 shadow DOM，对内部子节点做 CSS 覆盖存在限制。
        只有需要兼容非常老的浏览器、旧版 WebView 或第三方渲染器时，才考虑同时输出 <Code>href</Code> 与 <Code>xlink:href</Code>。
      </Note>
    </Chapter>
  )
}
