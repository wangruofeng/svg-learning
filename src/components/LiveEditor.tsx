import { useMemo, useState } from 'react'
import { highlight } from './lab'

const DEFAULT_CODE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" width="200" height="100">
  <rect x="10" y="10" width="180" height="80" rx="16" fill="#1677ff" />
  <circle cx="100" cy="50" r="24" fill="#ffffff" opacity="0.9" />
</svg>`

/**
 * SVG 实时编辑器：左边改代码，右边立即渲染。
 */
export default function LiveEditor({ initial = DEFAULT_CODE }: { initial?: string }) {
  const [code, setCode] = useState(initial)
  const highlighted = useMemo(() => highlight(code), [code])

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0d1321] px-4 py-2.5">
        <span className="text-sm font-medium text-slate-300">试一试：实时 SVG 编辑器</span>
        <button
          onClick={() => setCode(initial)}
          className="rounded-md border border-slate-700 px-2 py-0.5 text-[11px] text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
        >
          重置
        </button>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="relative border-b border-slate-800 md:border-b-0 md:border-r">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="h-64 w-full resize-none bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-indigo-400 outline-none selection:bg-indigo-500/30"
            aria-label="SVG 代码编辑"
          />
          <pre
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden p-4 font-mono text-[13px] leading-6"
            dangerouslySetInnerHTML={{ __html: highlighted + '\n' }}
          />
        </div>
        <div className="checkerboard flex h-64 items-center justify-center overflow-auto p-4">
          <div dangerouslySetInnerHTML={{ __html: code }} />
        </div>
      </div>
      <div className="border-t border-slate-800 bg-[#0b101d] px-4 py-2 text-[11px] text-slate-500">
        浏览器会把这段 XML 解析成一棵可操作的 DOM 场景树 —— 改属性、删元素，右侧立即更新。
      </div>
    </div>
  )
}
