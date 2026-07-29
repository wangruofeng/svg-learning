import { useState } from 'react'
import { Chapter, Sub, Note, Code, SliderField, Toggle, CodeBlock, DataTable, SegControl } from '@/components/lab'

function SceneContent() {
  return (
    <>
      <rect x="10" y="10" width="200" height="110" fill="#6366f1" />
      <circle cx="70" cy="65" r="38" fill="#facc15" />
      <rect x="120" y="35" width="70" height="60" rx="8" fill="#f472b6" />
      <path d="M30 100 L70 40 L110 100 Z" fill="#34d399" opacity="0.85" />
    </>
  )
}

function ClipLab() {
  const [on, setOn] = useState(true)
  const [r, setR] = useState(45)
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="checkerboard flex items-center justify-center rounded-xl border border-slate-800 p-6">
        <svg viewBox="0 0 220 130" className="w-full max-w-md">
          <defs>
            <clipPath id="clip-c">
              <circle cx="110" cy="65" r={r} />
            </clipPath>
          </defs>
          <g clipPath={on ? 'url(#clip-c)' : undefined}>
            <SceneContent />
          </g>
          {on && <circle cx="110" cy="65" r={r} fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 3" />}
        </svg>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <Toggle label="clip-path: url(#clip)" checked={on} onChange={setOn} />
        <SliderField label="裁剪圆半径" value={r} min={15} max={85} onChange={setR} />
        <CodeBlock
          lang="svg"
          code={`<defs>
  <clipPath id="clip">
    <circle cx="110" cy="65" r="${r}" />
  </clipPath>
</defs>

<g clip-path="url(#clip)">…</g>`}
        />
        <p className="text-[11px] leading-5 text-slate-500">裁剪是硬边界，像「剪刀」：边界外完全不可见。</p>
      </div>
    </div>
  )
}

function MaskLab() {
  const [on, setOn] = useState(true)
  const [dir, setDir] = useState('h')
  const horizontal = dir === 'h'
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="checkerboard flex items-center justify-center rounded-xl border border-slate-800 p-6">
        <svg viewBox="0 0 220 130" className="w-full max-w-md">
          <defs>
            <linearGradient id="mask-g" x1="0" y1="0" x2={horizontal ? '1' : '0'} y2={horizontal ? '0' : '1'}>
              <stop offset="0%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>
            <mask id="fade-m">
              <rect x="10" y="10" width="200" height="110" fill="url(#mask-g)" />
            </mask>
          </defs>
          <g mask={on ? 'url(#fade-m)' : undefined}>
            <SceneContent />
          </g>
          {/* 遮罩灰度预览 */}
          <g transform="translate(150 92)">
            <rect x="0" y="0" width="62" height="30" rx="4" fill="url(#mask-g)" stroke="#475569" strokeWidth="0.5"
              transform={horizontal ? '' : 'rotate(90 31 15)'} />
            <text x="31" y="-4" fontSize="7" fill="#94a3b8" textAnchor="middle">遮罩灰度</text>
          </g>
        </svg>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <Toggle label="mask: url(#fade)" checked={on} onChange={setOn} />
        <SegControl
          value={dir}
          options={[
            { value: 'h', label: '水平渐变' },
            { value: 'v', label: '垂直渐变' },
          ]}
          onChange={setDir}
        />
        <div className="space-y-1.5 text-[12px] text-slate-400">
          <div className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-sm bg-white" /> 白色 = 完全显示</div>
          <div className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-sm bg-slate-500" /> 灰色 = 部分透明</div>
          <div className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-sm bg-black" /> 黑色 = 完全隐藏</div>
        </div>
        <p className="text-[11px] leading-5 text-slate-500">遮罩支持透明度和灰度过渡，可以实现柔和的渐隐效果。</p>
      </div>
    </div>
  )
}

function FilterLab() {
  const [blur, setBlur] = useState(0)
  const [dx, setDx] = useState(0)
  const [dy, setDy] = useState(6)
  const [dev, setDev] = useState(6)
  const [expand, setExpand] = useState(true)

  const region = expand ? 'x="-50%" y="-50%" width="200%" height="200%"' : ''
  const code = `<filter id="shadow" ${region}>
  <feDropShadow dx="${dx}" dy="${dy}" stdDeviation="${dev}" flood-opacity="0.5" />
</filter>${blur > 0 ? `

<filter id="blur">
  <feGaussianBlur stdDeviation="${blur}" />
</filter>` : ''}`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="checkerboard flex items-center justify-center p-6">
          <svg viewBox="0 0 240 150" className="w-full max-w-md">
            <defs>
              <filter id="ds" {...(expand ? { x: '-50%', y: '-50%', width: '200%', height: '200%' } : {})}>
                <feDropShadow dx={dx} dy={dy} stdDeviation={dev} floodOpacity="0.5" floodColor="#6366f1" />
              </filter>
              <filter id="gb">
                <feGaussianBlur stdDeviation={blur} />
              </filter>
            </defs>
            <rect x="50" y="35" width="140" height="70" rx="10" fill="#818cf8" filter="url(#ds)" />
            <circle cx="120" cy="70" r="22" fill="#facc15" filter="url(#gb)" />
          </svg>
        </div>
        <div className="border-t border-slate-800 bg-[#0b101d]">
          <CodeBlock code={code} />
        </div>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="feDropShadow dx" value={dx} min={-20} max={20} onChange={setDx} />
        <SliderField label="feDropShadow dy" value={dy} min={-20} max={20} onChange={setDy} />
        <SliderField label="stdDeviation（阴影柔化）" value={dev} min={0} max={16} onChange={setDev} />
        <SliderField label="feGaussianBlur（圆形）" value={blur} min={0} max={10} step={0.5} onChange={setBlur} />
        <Toggle label="扩大 filter 区域（防裁切）" checked={expand} onChange={setExpand} />
        <p className="text-[11px] leading-5 text-slate-500">
          关闭「扩大 filter 区域」并把 dy 调大：阴影会被默认的 filter 区域边界裁掉。常见修法是
          <Code>x="-50%" y="-50%" width="200%" height="200%"</Code>。
        </p>
      </div>
    </div>
  )
}

export default function ClipMaskFilter() {
  return (
    <Chapter
      id="clipmask"
      no="08"
      title="裁剪、遮罩与滤镜"
      intro={
        <>
          <Code>clipPath</Code> 是硬边界的「剪刀」；<Code>mask</Code> 用灰度控制透明度，支持柔和过渡；
          <Code>filter</Code> 则是一整条图像合成管线，由滤镜原语串联而成。
        </>
      }
    >
      <Sub title="clipPath：硬边界裁剪" />
      <ClipLab />

      <Sub title="mask：灰度渐隐" />
      <MaskLab />

      <Sub title="filter 滤镜实验台" />
      <FilterLab />

      <Sub title="常用滤镜原语" />
      <DataTable
        head={['元素', '作用', '元素', '作用']}
        rows={[
          [<Code key="1">feGaussianBlur</Code>, '高斯模糊', <Code key="2">feOffset</Code>, '偏移'],
          [<Code key="3">feDropShadow</Code>, '阴影', <Code key="4">feTurbulence</Code>, '噪声'],
          [<Code key="5">feColorMatrix</Code>, '颜色矩阵', <Code key="6">feDisplacementMap</Code>, '位移扭曲'],
          [<Code key="7">feBlend</Code>, '图层混合', <Code key="8">feMorphology</Code>, '膨胀、腐蚀'],
          [<Code key="9">feComposite</Code>, '图像合成', <Code key="10">feMerge</Code>, '合并结果'],
          [<Code key="11">feFlood</Code>, '纯色图层', '', ''],
        ]}
      />

      <Note type="warn">
        SVG filter 整体已广泛支持，但不同滤镜原语、色彩空间、边缘裁切和 GPU 性能可能存在差异；大范围 blur 在低端设备上开销不小，复杂组合务必真机测试。
      </Note>
    </Chapter>
  )
}
