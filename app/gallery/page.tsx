import type { Metadata } from 'next'
import Link from 'next/link'
import { Filter, ShoppingCart, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Art Gallery — AI4Autism | Tác Phẩm Trẻ Tự Kỷ',
  description: 'Bộ sưu tập tranh, handmade và digital art được sáng tác bởi trẻ tự kỷ tài năng. Mua để ủng hộ hành trình của các em.',
}

const filters = ['Tất cả', 'Tranh vẽ', 'Handmade', 'Digital Art']

const artworks = [
  { id: 1,  artist: 'Bé An, 8 tuổi',    title: 'Rừng Xanh',          type: 'Tranh vẽ',   price: 450000,  forSale: true,  sold: false,  bg: 'from-green-400 to-teal-500',   emoji: '🌳', cols: 'row-span-2' },
  { id: 2,  artist: 'Bé Minh, 11 tuổi', title: 'Bầu Trời Đêm',      type: 'Digital Art', price: 280000,  forSale: true,  sold: false,  bg: 'from-indigo-500 to-purple-600', emoji: '🌌', cols: '' },
  { id: 3,  artist: 'Bé Hoa, 9 tuổi',   title: 'Cá Màu',             type: 'Tranh vẽ',   price: 0,       forSale: false, sold: false,  bg: 'from-orange-400 to-pink-500',  emoji: '🐠', cols: '' },
  { id: 4,  artist: 'Bé Khang, 13 tuổi', title: 'Robot Bạn Bè',      type: 'Digital Art', price: 350000,  forSale: true,  sold: true,   bg: 'from-blue-500 to-cyan-400',    emoji: '🤖', cols: '' },
  { id: 5,  artist: 'Bé Lan, 10 tuổi',  title: 'Vườn Hoa Xuân',      type: 'Handmade',   price: 600000,  forSale: true,  sold: false,  bg: 'from-pink-400 to-rose-500',    emoji: '🌸', cols: 'row-span-2' },
  { id: 6,  artist: 'Bé Tuấn, 12 tuổi', title: 'Thành Phố Tương Lai', type: 'Digital Art', price: 500000, forSale: true,  sold: false,  bg: 'from-slate-600 to-blue-700',   emoji: '🌆', cols: '' },
  { id: 7,  artist: 'Bé Mai, 7 tuổi',   title: 'Mặt Trời Cười',      type: 'Tranh vẽ',   price: 0,       forSale: false, sold: false,  bg: 'from-yellow-400 to-orange-400', emoji: '☀️', cols: '' },
  { id: 8,  artist: 'Bé Đức, 14 tuổi',  title: 'Đại Dương Sâu',      type: 'Handmade',   price: 750000,  forSale: true,  sold: false,  bg: 'from-teal-500 to-blue-600',    emoji: '🌊', cols: '' },
  { id: 9,  artist: 'Bé Thảo, 9 tuổi',  title: 'Cánh Bướm Bay',      type: 'Tranh vẽ',   price: 320000,  forSale: true,  sold: false,  bg: 'from-purple-400 to-pink-400',  emoji: '🦋', cols: '' },
]

function formatVND(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price) + '₫'
}

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A2540] to-[#9B59B6] text-white py-16 px-5 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-white/20 border border-white/25 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            Art Gallery
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-4">Tác Phẩm Của Các Em</h1>
          <p className="text-white/80 text-sm leading-relaxed">
            Mỗi tác phẩm là một câu chuyện — được sáng tác bởi trẻ tự kỷ tài năng.<br />
            Mua để ủng hộ hành trình phát triển của các em.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-6 py-12">
        {/* Filter bar */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          <Filter size={16} className="text-slate-400" />
          {filters.map((f) => (
            <button
              key={f}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors cursor-pointer
                ${f === 'Tất cả'
                  ? 'bg-[#0A2540] text-white border-[#0A2540]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-400">{artworks.length} tác phẩm</span>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
          {artworks.map((art) => (
            <div
              key={art.id}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${art.cols}`}
            >
              {/* Art background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${art.bg} flex items-center justify-center`}>
                <span className="text-6xl opacity-80">{art.emoji}</span>
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex flex-col justify-between p-4">
                {/* Top badges */}
                <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {art.type}
                  </span>
                  {art.sold && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Đã bán
                    </span>
                  )}
                </div>

                {/* Bottom info */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-[11px] opacity-70 mb-0.5">{art.artist}</p>
                  <h3 className="text-white font-bold text-sm mb-2">{art.title}</h3>
                  <div className="flex items-center gap-2">
                    {art.forSale && !art.sold ? (
                      <>
                        <span className="text-[#FFD93D] font-bold text-sm">{formatVND(art.price)}</span>
                        <button className="ml-auto bg-white text-[#0A2540] text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-amber-300 transition-colors">
                          <ShoppingCart size={12} />
                          Đặt mua
                        </button>
                      </>
                    ) : (
                      <button className="bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1">
                        <Eye size={12} />
                        Xem
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit artwork CTA */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 text-center border border-purple-100">
          <h3 className="text-xl font-extrabold text-[#0A2540] mb-2">Muốn Trưng Bày Tác Phẩm?</h3>
          <p className="text-slate-500 text-sm mb-5">
            Phụ huynh hoặc giáo viên có thể submit tác phẩm của trẻ — miễn phí, có thể bán hoặc chỉ trưng bày.
          </p>
          <Link
            href="/dang-ky"
            className="inline-flex items-center gap-2 bg-[#9B59B6] text-white font-bold px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors text-sm"
          >
            Submit Tác Phẩm →
          </Link>
        </div>
      </div>
    </>
  )
}
