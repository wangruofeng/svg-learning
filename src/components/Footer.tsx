import { useEffect, useState } from 'react'

/**
 * 二维码卡片：点击可在遮罩层中放大预览，Esc 关闭。
 */
function QrBox({ title, note, src }: { title: string; note: string; src?: string }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <div className="flex items-center gap-3">
      {src ? (
        <>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`放大查看${title}二维码`}
            className="shrink-0 cursor-zoom-in rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <img src={src} alt={title} className="h-20 w-20 rounded-md border border-slate-800 object-cover" />
          </button>
          {isOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${title}二维码`}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
            >
              <div className="relative" onClick={(event) => event.stopPropagation()}>
                <img src={src} alt={title} className="max-h-[80vh] max-w-[80vw] rounded-lg bg-white shadow-2xl" />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="关闭二维码预览"
                  className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg text-slate-900 shadow-md"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border border-dashed border-slate-800 bg-slate-900 text-[9px] uppercase tracking-wider text-slate-500">
          QR
        </div>
      )}
      <div>
        <div className="text-[13px] font-medium text-slate-200">{title}</div>
        <div className="text-[11px] text-slate-500">{note}</div>
      </div>
    </div>
  )
}

const REPO_URL = 'https://github.com/wangruofeng/svg-learning'

const BASE = import.meta.env.BASE_URL

/**
 * 公共页脚：品牌行 · 关注与支持 · 版权条
 * 由 ruofeng-site-footer skill 生成，颜色已适配本站深色 slate 配色。
 */
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800">
      <div className="mx-auto max-w-6xl py-14">
        {/* 品牌行 */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-8">
          <div>
            <div className="text-[28px] font-bold leading-none tracking-tight text-slate-200">
              SVG <span className="text-indigo-400">互动</span>学习指南
            </div>
            <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-slate-500">
              Scalable Vector Graphics
            </p>
          </div>
        </div>

        {/* 关注与支持 */}
        <div className="grid gap-10 py-10 md:grid-cols-[140px_1fr]">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            关注与支持
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-4">
              <QrBox title="微信" note="关注公众号" src={`${BASE}wechat-qr.png`} />
              <QrBox title="请作者喝杯咖啡" note="打赏支持" src={`${BASE}reward-qr.png`} />
            </div>
            {/* 社交与订阅 */}
            <div className="space-y-2 text-[12px] text-slate-500">
              <a
                href="https://x.com/oneruofeng"
                target="_blank"
                rel="noreferrer"
                className="block underline decoration-dotted underline-offset-4 hover:text-slate-200"
              >
                X · @oneruofeng
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="block underline decoration-dotted underline-offset-4 hover:text-slate-200"
              >
                GitHub · wangruofeng
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 版权条 */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 py-5 text-[11px] leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-dotted underline-offset-4 text-slate-300"
            >
              GitHub
            </a>{' '}
            · Powered by{' '}
            <a
              href="https://wangruofeng007.com/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-dotted underline-offset-4 text-slate-300"
            >
              王若风
            </a>
          </span>
          <span>所有演示均为真实渲染的 SVG</span>
        </div>
      </div>
    </footer>
  )
}
