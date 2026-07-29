import { useEffect, useState } from 'react'
import Hero from '@/sections/Hero'
import Basics from '@/sections/Basics'
import Coordinates from '@/sections/Coordinates'
import Shapes from '@/sections/Shapes'
import PathLab from '@/sections/PathLab'
import Paint from '@/sections/Paint'
import GradientReuse from '@/sections/GradientReuse'
import TransformLab from '@/sections/TransformLab'
import ClipMaskFilter from '@/sections/ClipMaskFilter'
import TextAnim from '@/sections/TextAnim'
import EmbedCompat from '@/sections/EmbedCompat'
import Footer from '@/components/Footer'

const NAV = [
  { id: 'basics', no: '01', label: '基础语法规则' },
  { id: 'coords', no: '02', label: '坐标系统与 viewBox' },
  { id: 'shapes', no: '03', label: '基础图形元素' },
  { id: 'path', no: '04', label: 'Path 路径语法' },
  { id: 'paint', no: '05', label: '填充、描边与绘制' },
  { id: 'gradient', no: '06', label: '渐变、图案与复用' },
  { id: 'transform', no: '07', label: 'Transform 变换' },
  { id: 'clipmask', no: '08', label: '裁剪、遮罩与滤镜' },
  { id: 'text', no: '09', label: '文本语法' },
  { id: 'animation', no: '10', label: 'SVG 动画' },
  { id: 'dom', no: '11', label: '交互与 DOM API' },
  { id: 'embed', no: '12', label: '嵌入方式' },
  { id: 'compat', no: '13', label: '兼容性与生产建议' },
]

function Logo() {
  return (
    <a href="#hero" className="flex items-center gap-2.5 px-2">
      <svg viewBox="0 0 32 32" className="h-8 w-8">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="8" fill="none" stroke="url(#logo-g)" strokeWidth="2" />
        <path d="M9 20 C9 11 23 11 23 20" fill="none" stroke="url(#logo-g)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="16" cy="22.5" r="2" fill="url(#logo-g)" />
      </svg>
      <div>
        <div className="text-sm font-bold text-slate-100">SVG 互动指南</div>
        <div className="text-[10px] text-slate-500">Scalable Vector Graphics</div>
      </div>
    </a>
  )
}

export default function Home() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      {/* 移动端顶部栏 */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0a0e17]/90 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs ${
                active === n.id ? 'bg-indigo-500/15 text-indigo-300' : 'text-slate-400'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="mx-auto flex max-w-[1400px]">
        {/* 桌面端侧边栏 */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-y-auto border-r border-slate-800/80 py-6 pl-6 pr-3 lg:flex">
          <Logo />
          <nav className="mt-8 flex-1 space-y-0.5">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={`nav-link ${active === n.id ? 'active' : ''}`}>
                <span className="mr-2 font-mono text-[10px] text-slate-600">{n.no}</span>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 rounded-lg border border-slate-800 bg-[#0d1321]/60 p-3 text-[11px] leading-5 text-slate-500">
            基于 W3C SVG 2 规范与 MDN Web Docs 整理，全部演示均可交互。
          </div>
        </aside>

        {/* 主内容 */}
        <main className="min-w-0 flex-1 px-5 pb-24 md:px-10 lg:px-12">
          <Hero />
          <Basics />
          <Coordinates />
          <Shapes />
          <PathLab />
          <Paint />
          <GradientReuse />
          <TransformLab />
          <ClipMaskFilter />
          <TextAnim />
          <EmbedCompat />

          <Footer />
        </main>
      </div>
    </div>
  )
}
