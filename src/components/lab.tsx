import { useState } from 'react'
import type { ReactNode } from 'react'

/* ---------- 轻量代码高亮 ---------- */
export function highlight(code: string): string {
  let s = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  // 属性="值"
  s = s.replace(/([\w-]+)="([^"\n]*)"/g, '<span class="tok-attr">$1</span><span class="tok-punct">=</span><span class="tok-str">"$2"</span>')
  // 单引号字符串
  s = s.replace(/('[^'\n]*')/g, '<span class="tok-str">$1</span>')
  // 标签名
  s = s.replace(/(&lt;\/?)([a-zA-Z][\w.-]*)/g, '$1<span class="tok-tag">$2</span>')
  // JS/CSS 关键字
  s = s.replace(/\b(const|let|var|function|return|new|document|window|@keyframes|@media|from|to|import|export|default)\b/g, '<span class="tok-kw">$1</span>')
  // 数字
  s = s.replace(/(?<![\w#-])(\d+\.?\d*(?:s|ms|px|deg|%)?)(?![\w;])/g, '<span class="tok-num">$1</span>')
  // 注释放最后，避免高亮 span 插入注释内部时被破坏
  s = s.replace(/(&lt;!--[\s\S]*?--&gt;|(?<!:)\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, (m) => `<span class="tok-com">${m.replace(/<[^>]+>/g, '')}</span>`)
  return s
}

export function CodeBlock({ code, title, lang }: { code: string; title?: string; lang?: string }) {
  return (
    <div className="code-block">
      {(title || lang) && (
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
          <span className="text-xs text-slate-400">{title}</span>
          {lang && <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-slate-400">{lang}</span>}
        </div>
      )}
      <pre dangerouslySetInnerHTML={{ __html: highlight(code.trim()) }} />
    </div>
  )
}

/* ---------- 章节容器 ---------- */
export function Chapter({
  id,
  no,
  title,
  intro,
  children,
}: {
  id: string
  no: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="chapter border-t border-slate-800/60 py-14 first:border-t-0">
      <div className="mb-2 flex items-baseline gap-3">
        <span className="font-mono text-sm font-semibold text-indigo-400">{no}</span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-100">{title}</h2>
      </div>
      {intro && <div className="mb-8 max-w-3xl text-[15px] leading-7 text-slate-400">{intro}</div>}
      {!intro && <div className="mb-8" />}
      {children}
    </section>
  )
}

export function Sub({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <h3 className="mb-3 mt-10 flex items-center gap-2 text-base font-semibold text-slate-200 first:mt-0">
      <span className="h-3.5 w-1 rounded-full bg-indigo-500/70" />
      {title}
      {children}
    </h3>
  )
}

/* ---------- 演示卡片 ---------- */
export function DemoCard({
  title,
  desc,
  children,
  controls,
  code,
}: {
  title?: string
  desc?: ReactNode
  children: ReactNode
  controls?: ReactNode
  code?: string
}) {
  const [showCode, setShowCode] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d1321]/60">
      {(title || code) && (
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2.5">
          <span className="text-sm font-medium text-slate-300">{title}</span>
          {code && (
            <button
              onClick={() => setShowCode((v) => !v)}
              className="rounded-md border border-slate-700 px-2 py-0.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
            >
              {showCode ? '隐藏代码' : '</> 代码'}
            </button>
          )}
        </div>
      )}
      {desc && <div className="border-b border-slate-800/60 px-4 py-2.5 text-[13px] leading-6 text-slate-400">{desc}</div>}
      <div className="checkerboard flex min-h-[120px] items-center justify-center p-4">{children}</div>
      {controls && <div className="border-t border-slate-800/80 bg-[#0b101d] px-4 py-3">{controls}</div>}
      {showCode && code && (
        <div className="border-t border-slate-800/80">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  )
}

/* ---------- 控件 ---------- */
export function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  format,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (v: number) => void
  format?: (v: number) => string
}) {
  return (
    <label className="block">
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-mono text-slate-400">{label}</span>
        <span className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[11px] text-indigo-300">
          {format ? format(value) : `${value}${unit}`}
        </span>
      </div>
      <input
        type="range"
        className="lab-range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-mono text-slate-400">{label}</div>
      <select className="lab-select w-full" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function SegControl({
  value,
  options,
  onChange,
}: {
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  return (
    <div className="inline-flex overflow-hidden rounded-lg border border-slate-700">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`px-3 py-1.5 text-xs transition-colors ${
            value === o.value ? 'bg-indigo-500/90 text-white' : 'bg-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: ReactNode
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button onClick={() => onChange(!checked)} className="flex items-center gap-2 text-xs text-slate-300">
      <span
        className={`relative inline-flex h-4.5 h-[18px] w-8 items-center rounded-full transition-colors ${
          checked ? 'bg-indigo-500' : 'bg-slate-700'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-[16px]' : 'translate-x-[2px]'
          }`}
        />
      </span>
      <span className="font-mono">{label}</span>
    </button>
  )
}

/* ---------- 提示框 ---------- */
export function Note({
  type = 'info',
  children,
}: {
  type?: 'info' | 'warn' | 'tip' | 'quote'
  children: ReactNode
}) {
  const styles = {
    info: 'border-sky-500/30 bg-sky-500/5 text-sky-200/90',
    warn: 'border-amber-500/30 bg-amber-500/5 text-amber-200/90',
    tip: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-200/90',
    quote: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-200/90',
  }
  const icons = { info: 'ℹ', warn: '⚠', tip: '✓', quote: '❝' }
  return (
    <div className={`my-4 flex gap-3 rounded-lg border px-4 py-3 text-[13.5px] leading-6 ${styles[type]}`}>
      <span className="mt-0.5 shrink-0 opacity-70">{icons[type]}</span>
      <div>{children}</div>
    </div>
  )
}

/* ---------- 表格 ---------- */
export function DataTable({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full text-left text-[13px]">
        <thead>
          <tr className="border-b border-slate-800 bg-[#0d1321]">
            {head.map((h, i) => (
              <th key={i} className="whitespace-nowrap px-4 py-2.5 font-medium text-slate-300">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-800/60 last:border-b-0 hover:bg-slate-800/20">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-2.5 text-slate-400">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-300">{children}</code>
)
