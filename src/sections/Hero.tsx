const PILLARS = [
  { label: 'XML 语法', color: '#38bdf8' },
  { label: '矢量图元', color: '#818cf8' },
  { label: '坐标系统', color: '#a78bfa' },
  { label: 'CSS', color: '#f472b6' },
  { label: 'DOM', color: '#fb923c' },
  { label: '动画', color: '#facc15' },
  { label: '图像合成管线', color: '#34d399' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden py-16 md:py-24">
      {/* 背景装饰 SVG */}
      <svg className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] opacity-20" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="hero-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="none" stroke="url(#hero-g)" strokeWidth="1" strokeDasharray="6 6" className="dash-marching" />
        <circle cx="100" cy="100" r="55" fill="none" stroke="url(#hero-g)" strokeWidth="0.75" opacity="0.6" />
        <path d="M100 40 L152 130 L48 130 Z" fill="none" stroke="url(#hero-g)" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="100" cy="100" r="8" fill="url(#hero-g)" />
      </svg>

      <div className="relative">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
          交互式可视化学习指南
        </div>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-50 md:text-5xl">
          一句话理解 <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">SVG</span>
        </h1>
        <p className="mt-5 max-w-3xl text-[16px] leading-8 text-slate-400">
          SVG 不只是「矢量图片格式」，而是一套基于 XML 的二维图形描述语言。浏览器会把它解析成一棵
          <span className="text-slate-200">可操作的 DOM 场景树</span> —— 其中的图形可以被 CSS 设置样式、被
          JavaScript 修改、响应事件，也可以执行声明式动画。
        </p>

        <div className="mt-8 max-w-3xl">
          <div className="mb-3 text-xs font-medium uppercase tracking-widest text-slate-500">从技术能力上，SVG =</div>
          <div className="flex flex-wrap items-center gap-2">
            {PILLARS.map((p, i) => (
              <div key={p.label} className="flex items-center gap-2">
                <span
                  className="rounded-lg border px-3 py-1.5 text-sm font-medium"
                  style={{ borderColor: `${p.color}55`, backgroundColor: `${p.color}14`, color: p.color }}
                >
                  {p.label}
                </span>
                {i < PILLARS.length - 1 && <span className="text-slate-600">+</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#basics"
            className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
          >
            开始学习 ↓
          </a>
          <a
            href="#path"
            className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
          >
            直达 Path 实验台
          </a>
        </div>

        <p className="mt-12 text-xs text-slate-600">
          本站所有演示均为真实渲染的 SVG —— 拖动滑杆、拖拽控制点、修改代码，所见即所得。
        </p>
      </div>
    </section>
  )
}
