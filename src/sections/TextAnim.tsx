import { useRef, useState } from 'react'
import { Chapter, Sub, Note, Code, SliderField, SelectField, DemoCard, DataTable } from '@/components/lab'

function TextLab() {
  const [anchor, setAnchor] = useState('start')
  const [size, setSize] = useState(22)
  const x = anchor === 'start' ? 20 : anchor === 'middle' ? 110 : 200
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="checkerboard flex items-center justify-center rounded-xl border border-slate-800 p-6">
        <svg viewBox="0 0 220 120" className="w-full max-w-md">
          <line x1={x} y1="10" x2={x} y2="110" stroke="#f43f5e" strokeWidth="0.75" strokeDasharray="3 3" />
          <text x={x} y="50" fontSize={size} fill="#e2e8f0" textAnchor={anchor as never}>
            Hello SVG
          </text>
          <text x="20" y="95" fontSize="16">
            <tspan fill="#f472b6">tspan</tspan>
            <tspan dx="8" fill="#38bdf8">分段</tspan>
            <tspan dx="8" dy="4" fill="#34d399" fontWeight="bold">上色</tspan>
          </text>
        </svg>
      </div>
      <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SelectField
          label="text-anchor（对齐锚点）"
          value={anchor}
          options={[
            { value: 'start', label: 'start（红线左侧起排）' },
            { value: 'middle', label: 'middle（以红线居中）' },
            { value: 'end', label: 'end（红线右侧结束）' },
          ]}
          onChange={setAnchor}
        />
        <SliderField label="font-size" value={size} min={12} max={40} onChange={setSize} />
        <p className="text-[11px] leading-5 text-slate-500">
          tspan 可控制 x / y / dx / dy / text-anchor / dominant-baseline / letter-spacing / font 系列属性。
          注意：SVG 的 text 默认不会像 HTML 段落一样自动换行。
        </p>
      </div>
    </div>
  )
}

function TextPathLab() {
  const [offset, setOffset] = useState(10)
  const [showPath, setShowPath] = useState(true)
  const d = 'M10 90 Q110 10 210 90'
  return (
    <DemoCard
      title="textPath：文字沿路径排版"
      controls={
        <div className="flex flex-wrap items-center gap-6">
          <div className="min-w-48 flex-1">
            <SliderField label="startOffset" value={offset} min={0} max={85} unit="%" onChange={setOffset} />
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={showPath} onChange={(e) => setShowPath(e.target.checked)} className="accent-indigo-500" />
            显示路径
          </label>
        </div>
      }
      code={`<defs>
  <path id="curve" d="M10 90 Q110 10 210 90" />
</defs>

<text>
  <textPath href="#curve" startOffset="${offset}%">
    文字沿着曲线排排坐
  </textPath>
</text>`}
    >
      <svg viewBox="0 0 220 120" className="w-full max-w-md">
        <defs>
          <path id="tp-curve" d={d} fill="none" />
        </defs>
        {showPath && <path d={d} fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="4 3" />}
        <text fontSize="14" fill="#a5b4fc">
          <textPath href="#tp-curve" startOffset={`${offset}%`}>
            文字沿着曲线排排坐 →
          </textPath>
        </text>
      </svg>
    </DemoCard>
  )
}

function ForeignObjectDemo() {
  return (
    <DemoCard
      title="foreignObject：在 SVG 中嵌入 HTML"
      desc={
        <>
          可以嵌入 HTML、使用 Flexbox 和普通 CSS，现代浏览器均已支持 —— 但邮件客户端、公众号 SVG 白名单、服务端转
          PNG、Figma 导入等环境经常不完整支持。「浏览器支持」≠「所有 SVG 消费端都支持」。
        </>
      }
      code={`<foreignObject x="10" y="10" width="200" height="100">
  <div xmlns="http://www.w3.org/1999/xhtml">
    <h2>HTML inside SVG</h2>
    <p>支持自动换行、Flexbox 和 CSS。</p>
  </div>
</foreignObject>`}
    >
      <svg viewBox="0 0 220 130" className="w-full max-w-md">
        <rect x="10" y="10" width="200" height="110" rx="10" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="5 4" />
        <foreignObject x="18" y="16" width="184" height="100">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              fontFamily: 'inherit',
              color: '#e2e8f0',
              fontSize: '11px',
              lineHeight: 1.5,
            }}
          >
            <strong style={{ color: '#818cf8', fontSize: '13px' }}>HTML inside SVG</strong>
            <span>这是一段可以自动换行的 HTML 文本，支持 Flexbox 布局。</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              <span style={{ background: '#6366f1', borderRadius: '4px', padding: '1px 6px', fontSize: '10px' }}>flex</span>
              <span style={{ background: '#0ea5e9', borderRadius: '4px', padding: '1px 6px', fontSize: '10px' }}>css</span>
              <span style={{ background: '#a855f7', borderRadius: '4px', padding: '1px 6px', fontSize: '10px' }}>html</span>
            </div>
          </div>
        </foreignObject>
      </svg>
    </DemoCard>
  )
}

/* ---------------- 动画 ---------------- */
function SmilDemos() {
  const [key, setKey] = useState(0)
  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setKey((k) => k + 1)}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
        >
          ↻ 重播有限次数动画
        </button>
      </div>
      <div className="grid gap-5 md:grid-cols-3" key={key}>
        <DemoCard
          title="animate：属性动画"
          code={`<circle cx="20" cy="50" r="10">
  <animate attributeName="cx"
    from="20" to="180" dur="2s"
    repeatCount="indefinite" />
</circle>`}
        >
          <svg viewBox="0 0 200 100" className="w-full">
            <line x1="20" y1="50" x2="180" y2="50" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="20" cy="50" r="10" fill="#818cf8">
              <animate attributeName="cx" from="20" to="180" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </DemoCard>

        <DemoCard
          title="animateTransform：旋转变换"
          code={`<rect x="40" y="40" width="20" height="20">
  <animateTransform attributeName="transform"
    type="rotate" from="0 50 50" to="360 50 50"
    dur="2s" repeatCount="indefinite" />
</rect>`}
        >
          <svg viewBox="0 0 100 100" className="w-full max-h-40">
            <circle cx="50" cy="50" r="2.5" fill="#f43f5e" />
            <rect x="35" y="40" width="30" height="20" rx="4" fill="#38bdf8">
              <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="2s" repeatCount="indefinite" />
            </rect>
          </svg>
        </DemoCard>

        <DemoCard
          title="animateMotion：路径运动"
          code={`<circle r="6">
  <animateMotion dur="4s"
    repeatCount="indefinite"
    path="M10 50 C50 0 150 100 190 50" />
</circle>`}
        >
          <svg viewBox="0 0 200 100" className="w-full">
            <path d="M10 50 C50 0 150 100 190 50" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
            <circle r="6" fill="#f472b6">
              <animateMotion dur="4s" repeatCount="indefinite" path="M10 50 C50 0 150 100 190 50" />
            </circle>
          </svg>
        </DemoCard>
      </div>
    </div>
  )
}

function JsAnimDemo() {
  const iconRef = useRef<SVGRectElement>(null)
  const [running, setRunning] = useState(false)
  const spin = () => {
    const el = iconRef.current
    if (!el) return
    setRunning(true)
    el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
      duration: 1000,
      iterations: 1,
      easing: 'cubic-bezier(.4,0,.2,1)',
    })
    setTimeout(() => setRunning(false), 1000)
  }
  return (
    <DemoCard
      title="JavaScript / WAAPI：命令式动画"
      controls={
        <button
          onClick={spin}
          disabled={running}
          className="rounded-lg bg-indigo-500 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-400 disabled:opacity-50"
        >
          {running ? '播放中…' : '▶ element.animate()'}
        </button>
      }
      code={`const icon = document.querySelector('.icon');

icon.animate(
  [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
  { duration: 1000, iterations: 1 }
);`}
    >
      <svg viewBox="0 0 120 120" className="h-36">
        <rect
          ref={iconRef}
          x="35"
          y="35"
          width="50"
          height="50"
          rx="10"
          fill="#a78bfa"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
        <circle cx="85" cy="35" r="5" fill="#fff" />
      </svg>
    </DemoCard>
  )
}

export default function TextAnim() {
  return (
    <>
      <Chapter
        id="text"
        no="09"
        title="文本语法"
        intro={
          <>
            <Code>&lt;text&gt;</Code> 绘制文本，<Code>&lt;tspan&gt;</Code> 分段控制样式与偏移，<Code>&lt;textPath&gt;</Code> 让文字沿路径排版；
            复杂排版还可以用 <Code>&lt;foreignObject&gt;</Code> 嵌入 HTML。三种换行方案：手动拆 tspan、JS 测量换行、foreignObject。
          </>
        }
      >
        <Sub title="text 与 tspan" />
        <TextLab />

        <Sub title="textPath 沿路径排版" />
        <TextPathLab />

        <Sub title="foreignObject 嵌入 HTML" />
        <ForeignObjectDemo />

        <Note type="warn">
          textPath 已广泛支持，但字体度量、基线和字符间距仍可能因浏览器和字体文件不同而产生视觉差异。
          需要跨设计工具、公众号和服务端渲染时，建议将文字转成 <Code>&lt;text&gt;</Code> 或 path。
        </Note>
      </Chapter>

      <Chapter
        id="animation"
        no="10"
        title="SVG 动画支持"
        intro={
          <>
            SVG 支持四种主要动画方案：SMIL 声明式动画（<Code>animate</Code> / <Code>animateTransform</Code> / <Code>animateMotion</Code>）、CSS
            Animation、JavaScript / Web Animations API。下面的演示都是真实运行的 SMIL 与 WAAPI。
          </>
        }
      >
        <Sub title="SMIL 声明式动画（真实运行中）" />
        <SmilDemos />

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <JsAnimDemo />
          <DemoCard
            title="CSS Animation"
            code={`.icon {
  transform-box: fill-box;
  transform-origin: center;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`}
          >
            <svg viewBox="0 0 120 120" className="h-36">
              <path
                d="M60 20 L95 90 L25 90 Z"
                fill="none"
                stroke="#34d399"
                strokeWidth="4"
                strokeLinejoin="round"
                className="css-spin"
              />
            </svg>
          </DemoCard>
        </div>

        <Sub title="工程选择建议" />
        <DataTable
          head={['场景', '推荐方案']}
          rows={[
            ['SVG 文件独立播放', <Code key="1">SMIL</Code>],
            ['Web UI 简单动画', <Code key="2">CSS Animation</Code>],
            ['手势驱动、状态驱动动画', <Code key="3">JavaScript / WAAPI</Code>],
            ['路径运动', <Code key="4">animateMotion 或 JS</Code>],
            ['React / Vue 复杂交互', <Code key="5">CSS + JS</Code>],
            ['公众号内联 SVG', '根据平台白名单裁剪 SMIL 能力'],
          ]}
        />

        <Note type="tip">
          性能优先级：transform / opacity ＞ stroke-dashoffset ＞ 简单 SMIL ＞ JS/WAAPI ＞ 大范围 blur、displacement、turbulence。
          并始终处理 <Code>@media (prefers-reduced-motion: reduce)</Code> 减少动态效果。
        </Note>
      </Chapter>
    </>
  )
}
