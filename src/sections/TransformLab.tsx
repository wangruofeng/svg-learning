import { useState } from 'react'
import { Chapter, Sub, Note, Code, SliderField, Toggle, CodeBlock } from '@/components/lab'

function OrderLab() {
  const [angle, setAngle] = useState(45)
  const Shape = ({ transform, color }: { transform: string; color: string }) => (
    <g transform={transform}>
      <rect x="-18" y="-14" width="36" height="28" rx="5" fill={color} opacity="0.9" />
      <circle cx="18" cy="-14" r="4" fill="#fff" />
    </g>
  )
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="border-b border-slate-800 bg-[#0d1321] px-4 py-2">
          <code className="font-mono text-xs text-indigo-300">translate(100 0) rotate({angle})</code>
        </div>
        <div className="checkerboard p-2">
          <svg viewBox="-40 -100 280 200" className="mx-auto w-full max-w-sm">
            <circle cx="0" cy="0" r="3" fill="#f43f5e" />
            <circle cx="0" cy="0" r="100" fill="none" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 4" />
            <Shape transform="translate(0 0)" color="#475569" />
            <Shape transform={`translate(100 0) rotate(${angle})`} color="#38bdf8" />
            <text x="110" y="80" fontSize="9" fill="#64748b">先平移，再在原地自转</text>
          </svg>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="border-b border-slate-800 bg-[#0d1321] px-4 py-2">
          <code className="font-mono text-xs text-pink-300">rotate({angle}) translate(100 0)</code>
        </div>
        <div className="checkerboard p-2">
          <svg viewBox="-40 -100 280 200" className="mx-auto w-full max-w-sm">
            <circle cx="0" cy="0" r="3" fill="#f43f5e" />
            <circle cx="0" cy="0" r="100" fill="none" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 4" />
            <Shape transform="translate(0 0)" color="#475569" />
            <Shape transform={`rotate(${angle}) translate(100 0)`} color="#f472b6" />
            <text x="110" y="80" fontSize="9" fill="#64748b">先转向，再沿新坐标轴平移</text>
          </svg>
        </div>
      </div>
      <div className="md:col-span-2 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
        <SliderField label="rotate 角度" value={angle} min={0} max={360} unit="°" onChange={setAngle} />
        <p className="mt-3 text-xs leading-5 text-slate-500">
          变换按顺序依次作用于坐标系：同样的 translate + rotate，顺序不同结果通常不同。灰色为原始位置，虚线圆是 translate(100 0) 的轨道。
        </p>
      </div>
    </div>
  )
}

function TransformBoxLab() {
  const [fillBox, setFillBox] = useState(true)
  const css = `.icon {
  animation: spin 3s linear infinite;${fillBox ? '\n  transform-box: fill-box;\n  transform-origin: center;' : '\n  /* 未设置 transform-box：旋转中心是相对整个 viewport 的 50% 50% */'}
}`
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="checkerboard flex items-center justify-center rounded-xl border border-slate-800 p-6">
        <svg viewBox="0 0 200 200" className="w-full max-w-xs">
          <style>{`
            .spin-icon { animation: spin360 3s linear infinite; ${fillBox ? 'transform-box: fill-box; transform-origin: center;' : 'transform-origin: 50% 50%;'} }
            @keyframes spin360 { to { transform: rotate(360deg); } }
          `}</style>
          <rect x="60" y="20" width="80" height="56" rx="10" fill="#818cf8" className="spin-icon" />
          <circle cx="100" cy="48" r="4" fill="#fff" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 4" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="#334155" strokeWidth="0.75" strokeDasharray="3 4" />
          <circle cx="100" cy="100" r="3" fill="#f43f5e" />
          <text x="106" y="98" fontSize="9" fill="#64748b">viewport 中心</text>
        </svg>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5">
          <Toggle label="transform-box: fill-box" checked={fillBox} onChange={setFillBox} />
          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            关闭后，旋转中心变成整个 SVG viewport 的中心（红点），矩形会绕红点公转；开启后绕自身中心自转。
            做 SVG CSS 动画时建议显式设置 <Code>transform-box: fill-box; transform-origin: center;</Code>。
          </p>
        </div>
        <CodeBlock lang="css" code={css} />
      </div>
    </div>
  )
}

export default function TransformLab() {
  return (
    <Chapter
      id="transform"
      no="07"
      title="Transform 变换语法"
      intro={
        <>
          SVG 原生支持 <Code>translate</Code>、<Code>scale</Code>、<Code>rotate</Code>、<Code>skewX</Code>、<Code>skewY</Code>、
          <Code>matrix(a b c d e f)</Code>，可以组合使用 —— 但<span className="text-slate-200">执行顺序会影响最终结果</span>。
        </>
      }
    >
      <Sub title="顺序实验：translate 与 rotate 谁先谁后？" />
      <OrderLab />

      <Sub title="CSS 动画的旋转中心：transform-box" />
      <TransformBoxLab />

      <Note type="info">
        <Code>transform-box</Code> 已在现代浏览器广泛支持，但部分取值和历史版本仍可能存在差异，真机测试不可省。
      </Note>
    </Chapter>
  )
}
