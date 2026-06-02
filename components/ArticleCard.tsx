'use client'
import { useState } from 'react'

export interface Article {
  bgColor: string
  tags: Array<{ label: string; bg: string; color: string }>
  title: string
  excerpt: string
  date: string
  content?: string
}

export function ArticleCard({ article }: { article: Article }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        onClick={() => article.content && setOpen(true)}
        className={`bg-white rounded-xl overflow-hidden border border-slate-200 transition-all hover:shadow-md ${article.content ? 'cursor-pointer' : ''}`}
      >
        {/* Color bar instead of emoji */}
        <div className="h-2 w-full" style={{ background: article.bgColor }} />

        <div className="p-5">
          <div className="flex gap-1.5 flex-wrap mb-2.5">
            {article.tags.map((t) => (
              <span key={t.label} className="px-2 py-0.5 rounded text-[11px] font-semibold" style={{ background: t.bg, color: t.color }}>
                {t.label}
              </span>
            ))}
          </div>
          <h3 className="font-semibold text-slate-900 text-[15px] mb-1.5 leading-snug">{article.title}</h3>
          <p className="text-slate-500 text-[13px] line-clamp-3 leading-relaxed">{article.excerpt}</p>
        </div>

        <div className="px-5 pb-4 flex justify-between items-center">
          <span className="text-[12px] text-slate-400">{article.date}</span>
          {article.content && <span className="text-sky-500 text-[12px] font-medium">Đọc thêm →</span>}
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full rounded-t-2xl" style={{ background: article.bgColor }} />
            <div className="p-7">
              <div className="flex gap-1.5 flex-wrap mb-3">
                {article.tags.map((t) => (
                  <span key={t.label} className="px-2 py-0.5 rounded text-[11px] font-semibold" style={{ background: t.bg, color: t.color }}>
                    {t.label}
                  </span>
                ))}
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">{article.title}</h2>
              <p className="text-xs text-slate-400 mb-5">{article.date}</p>
              <div
                className="text-slate-600 text-[14px] leading-relaxed space-y-3 [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:font-semibold [&_h3]:text-sky-700 [&_h3]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
                dangerouslySetInnerHTML={{ __html: article.content ?? '' }}
              />
            </div>
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-600 text-sm transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  )
}
