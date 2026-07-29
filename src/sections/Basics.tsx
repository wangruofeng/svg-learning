import { Chapter, Sub, CodeBlock, Note, Code } from '@/components/lab'
import LiveEditor from '@/components/LiveEditor'

const MINIMAL = `<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 200 100"
  width="200"
  height="100"
>
  <rect
    x="10"
    y="10"
    width="180"
    height="80"
    rx="16"
    fill="#1677ff"
  />
</svg>`

const XML_RULES = [
  { rule: '元素和属性区分大小写', detail: '<viewBox> 是错误的，应该是 viewBox' },
  { rule: '属性值通常需要引号', detail: 'width="200" 而不是 width=200' },
  { rule: '标签必须正确闭合', detail: '支持自闭合元素，如 <path />' },
  { rule: '独立 .svg 文件的根节点通常需要 xmlns', detail: '内联在 HTML 中的 SVG 一般可以省略' },
  { rule: 'SVG 元素拥有独立的 XML 命名空间', detail: 'JS 创建元素需要用 createElementNS' },
]

export default function Basics() {
  return (
    <Chapter
      id="basics"
      no="01"
      title="基础语法规则"
      intro={
        <>
          SVG 基于 XML，因此继承了 XML 的严格语法。<Code>&lt;svg&gt;</Code> 本身既定义可见视口，也可以建立新的坐标系统。
          SVG 中的尺寸通常使用抽象的 <span className="text-slate-200">user unit</span>，<Code>viewBox</Code> 决定内部坐标如何映射到实际显示区域。
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <Sub title="一个最小 SVG" />
          <CodeBlock code={MINIMAL} lang="svg" />
          <div className="checkerboard mt-4 flex items-center justify-center rounded-xl border border-slate-800 p-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" width="200" height="100">
              <rect x="10" y="10" width="180" height="80" rx="16" fill="#1677ff" />
            </svg>
          </div>
        </div>
        <div>
          <Sub title="XML 语法约束" />
          <div className="space-y-2.5">
            {XML_RULES.map((r, i) => (
              <div key={i} className="flex gap-3 rounded-lg border border-slate-800 bg-[#0d1321]/60 px-4 py-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 font-mono text-[11px] text-indigo-300">
                  {i + 1}
                </span>
                <div>
                  <div className="text-[13.5px] font-medium text-slate-200">{r.rule}</div>
                  <div className="mt-0.5 font-mono text-xs text-slate-500">{r.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <Note type="tip">
            修改下面的代码试试：把 <Code>rx</Code> 改成 40、把 <Code>fill</Code> 换成 <Code>#7c3aed</Code>，或者加一个新的 <Code>&lt;circle&gt;</Code> 元素。
          </Note>
        </div>
      </div>

      <div className="mt-8">
        <LiveEditor />
      </div>
    </Chapter>
  )
}
