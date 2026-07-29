import { useRef, useState } from 'react'
import { Chapter, Sub, Note, Code, CodeBlock, DataTable, DemoCard } from '@/components/lab'

/* ---------------- DOM 交互 ---------------- */
function DomLab() {
  const [count, setCount] = useState(0)
  const colors = ['#6366f1', '#f472b6', '#34d399', '#facc15', '#38bdf8']
  const pathRef = useRef<SVGPathElement>(null)
  const [len, setLen] = useState<number | null>(null)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DemoCard
        title="内联 SVG 是 HTML DOM 的一部分"
        desc={<>点击圆形：直接通过事件监听修改属性（fill 随点击次数变化）。</>}
        code={`const button = document.querySelector("#button");

button.addEventListener("click", () => {
  button.setAttribute("fill", "red");
});`}
      >
        <svg viewBox="0 0 200 120" className="w-full max-w-xs">
          <circle
            cx="100"
            cy="60"
            r="40"
            fill={colors[count % colors.length]}
            style={{ cursor: 'pointer', transition: 'fill 0.25s' }}
            onClick={() => setCount((c) => c + 1)}
          />
          <text x="100" y="64" fontSize="13" fill="#fff" textAnchor="middle" pointerEvents="none">
            点击 {count}
          </text>
        </svg>
      </DemoCard>

      <DemoCard
        title="常用 DOM API：getTotalLength()"
        desc={<>点击按钮，在真实路径上调用 <Code>path.getTotalLength()</Code> 测量长度。</>}
        code={`path.getTotalLength();
path.getPointAtLength(100);
element.getBBox();
element.getCTM();
element.getScreenCTM();
svg.createSVGPoint();`}
        controls={
          <button
            onClick={() => pathRef.current && setLen(Math.round(pathRef.current.getTotalLength()))}
            className="rounded-lg bg-indigo-500 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
          >
            测量路径长度
          </button>
        }
      >
        <svg viewBox="0 0 200 120" className="w-full max-w-xs">
          <path
            ref={pathRef}
            d="M20 90 C50 10 150 10 180 90"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {len !== null && (
            <text x="100" y="70" fontSize="13" fill="#facc15" textAnchor="middle">
              长度 = {len} user units
            </text>
          )}
        </svg>
      </DemoCard>
    </div>
  )
}

/* ---------------- 嵌入方式能力矩阵 ---------------- */
function EmbedMatrix() {
  const Yes = () => <span className="font-medium text-emerald-400">✓</span>
  const No = () => <span className="text-rose-400/80">✗</span>
  const Part = () => <span className="text-amber-400">△</span>
  return (
    <>
      <DataTable
        head={['嵌入方式', '页面 CSS 控制内部', 'JS 操作内部 DOM', 'SVG 内脚本', '交互/事件', '文件缓存', '适用场景']}
        rows={[
          [<Code key="1">&lt;img src="icon.svg"&gt;</Code>, <No key="1" />, <No key="2" />, <No key="3" />, <No key="4" />, <Yes key="5" />, '静态图片，最简单安全'],
          [<Code key="2">CSS background-image</Code>, <No key="1" />, <No key="2" />, <No key="3" />, <No key="4" />, <Yes key="5" />, '装饰性背景'],
          [<Code key="3">内联 &lt;svg&gt;</Code>, <Yes key="1" />, <Yes key="2" />, <Part key="3" />, <Yes key="4" />, <No key="5" />, '图标组件、复杂交互，能力最完整'],
          [<Code key="4">&lt;object&gt;</Code>, <No key="1" />, <Part key="2" />, <Yes key="3" />, <Yes key="4" />, <Yes key="5" />, '独立交互 SVG 文档（有文档边界）'],
          [<Code key="5">&lt;iframe&gt;</Code>, <No key="1" />, <Part key="2" />, <Yes key="3" />, <Yes key="4" />, <Yes key="5" />, '完整 SVG 应用，不适合普通图标'],
        ]}
      />
      <Note type="info">
        当 SVG 通过 <Code>&lt;img&gt;</Code> 或 CSS 背景使用时，会进入「图片上下文」：JavaScript 被禁用、外部样式和图片可能无法加载、
        内部不能正常交互、<Code>:visited</Code> 样式不可用。<Code>&lt;object&gt;</Code> / <Code>&lt;iframe&gt;</Code> 中 SVG 是独立文档，允许脚本，但与父页面之间存在文档边界和同源限制。
      </Note>
    </>
  )
}

/* ---------------- 兼容性表 ---------------- */
function CompatTable() {
  const badge = (level: 'good' | 'ok' | 'diff' | 'limited' | 'partial') => {
    const map = {
      good: 'bg-emerald-500/15 text-emerald-300',
      ok: 'bg-sky-500/15 text-sky-300',
      diff: 'bg-amber-500/15 text-amber-300',
      limited: 'bg-orange-500/15 text-orange-300',
      partial: 'bg-rose-500/15 text-rose-300',
    }
    const text = { good: '很好', ok: '较好', diff: '有差异', limited: '有限', partial: '不完整' }
    return <span className={`rounded px-1.5 py-0.5 text-[11px] ${map[level]}`}>{text[level]}</span>
  }
  const rows: [string, ReturnType<typeof badge>, string][] = [
    ['svg、path、基础图形', badge('good'), '可放心使用'],
    ['viewBox、响应式缩放', badge('good'), '可放心使用'],
    ['fill、stroke、渐变', badge('good'), '可放心使用'],
    ['transform', badge('good'), 'CSS 动画加 transform-box'],
    ['clipPath', badge('good'), '可使用'],
    ['mask', badge('good'), '复杂效果需测试'],
    ['基础 filter', badge('good'), '注意性能和裁切'],
    ['复杂 filter 组合', badge('diff'), '真机测试'],
    ['<use> 内部复用', badge('good'), '推荐'],
    ['外部 <use> Sprite', badge('ok'), '注意 CORS 和样式'],
    ['SMIL 动画', badge('good'), 'Web 可用'],
    ['<foreignObject>', badge('good'), '非浏览器环境慎用'],
    ['currentColor', badge('good'), '强烈推荐'],
    ['non-scaling-stroke', badge('good'), '可使用'],
    ['CSS paint-order', badge('ok'), '旧设备测试'],
    ['CSS d 属性', badge('limited'), '暂不作为核心方案'],
    ['SVG 2 全部语法', badge('partial'), '不可假定完整支持'],
  ]
  return (
    <DataTable
      head={['SVG 能力', '现代浏览器（Chrome / Firefox / Safari）', '建议']}
      rows={rows.map(([a, b, c], i) => [<span key={i} className="font-mono text-slate-300">{a}</span>, b, c])}
    />
  )
}

export default function EmbedCompat() {
  return (
    <>
      <Chapter
        id="dom"
        no="11"
        title="交互与 DOM API"
        intro={
          <>
            内联 SVG 是 HTML DOM 的一部分，可以直接绑定事件。用 JS 创建 SVG 元素时必须使用命名空间：
            <Code>document.createElementNS("http://www.w3.org/2000/svg", "circle")</Code>。
            注意：部分旧 SVGPathSeg API 已从 SVG 2 中删除，不应继续依赖。
          </>
        }
      >
        <DomLab />
      </Chapter>

      <Chapter
        id="embed"
        no="12"
        title="嵌入方式决定能力边界"
        intro={
          <>
            这是 SVG 兼容性中最容易被忽略的一点：<span className="text-slate-200">同一个 SVG 文件，嵌入方式不同，能力完全不同</span>。
          </>
        }
      >
        <EmbedMatrix />
      </Chapter>

      <Chapter
        id="compat"
        no="13"
        title="兼容性总结与生产建议"
        intro={
          <>
            核心图形和 path 已属于广泛可用能力；滤镜、textPath、use 等高级功能总体成熟，但具体子特性仍可能存在差异。
            最常见的视觉差异来自：字体与文字布局、filter 渲染、CSS transform-origin / transform-box、细线（0.5px）渲染、外部资源策略。
          </>
        }
      >
        <Sub title="现代浏览器兼容性速查" />
        <CompatTable />

        <Sub title="推荐的生产环境安全子集" />
        <div className="grid gap-5 md:grid-cols-3">
          <CodeBlock
            title="元素"
            code={`svg, g, defs, symbol, use,
path, rect, circle, ellipse,
line, polyline, polygon,
linearGradient, radialGradient,
stop, clipPath, mask,
title, desc`}
          />
          <CodeBlock
            title="属性"
            code={`viewBox, width, height,
fill, stroke, stroke-width,
stroke-linecap, stroke-linejoin,
stroke-dasharray, opacity,
transform, href, currentColor`}
          />
          <CodeBlock
            title="谨慎使用"
            code={`foreignObject, script,
复杂 filter, 外部字体,
外部图片, 外部 CSS,
CSS d 属性, 复杂 SVG 2 几何属性,
非标准 vector-effect 值`}
          />
        </div>

        <Sub title="图标模板（推荐）" />
        <CodeBlock
          lang="svg"
          code={`<svg
  viewBox="0 0 24 24"
  width="24"
  height="24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="…"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>`}
        />

        <Sub title="响应式插图模板" />
        <CodeBlock
          lang="svg"
          code={`<svg
  viewBox="0 0 1200 600"
  width="100%"
  height="auto"
  preserveAspectRatio="xMidYMid meet"
>`}
        />

        <Note type="quote">
          SVG 的兼容性本质上是：SVG 语法兼容性 × 嵌入上下文 × 安全策略 × 渲染引擎 × 内容平台白名单。
          不要只问「SVG 支不支持」，而要明确检查：具体元素 + 具体属性 + 嵌入方式 + 浏览器内核 + WebView 版本 + 是否经过第三方转换。
        </Note>

        <div className="mt-8 rounded-xl border border-slate-800 bg-[#0d1321]/60 p-5 text-[13px] leading-6 text-slate-400">
          <div className="mb-2 font-semibold text-slate-200">组件库实践清单</div>
          <ul className="list-inside list-disc space-y-1">
            <li>使用 <Code>symbol + use</Code> Sprite 管理图标</li>
            <li>使用 <Code>currentColor</Code>，不在 SVG 中写死业务颜色</li>
            <li>固定 <Code>viewBox</Code>，用 SVGO 清理冗余代码</li>
            <li>为复杂 SVG 增加 <Code>&lt;title&gt;</Code> 和 <Code>&lt;desc&gt;</Code> 提升可访问性</li>
            <li>细线图标对齐像素网格，在 1× / 2× / 3× DPR 下测试</li>
          </ul>
        </div>
      </Chapter>
    </>
  )
}
