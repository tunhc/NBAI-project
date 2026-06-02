import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Mua Sách — AI4Autism | Học Liệu Can Thiệp Sớm Trẻ Tự Kỷ',
  description: 'Bộ sách hướng dẫn can thiệp sớm cho phụ huynh — dựa trên phương pháp ABA, Video Modeling và VST. Đặt hàng trực tuyến, giao toàn quốc.',
}

const variants = [
  {
    id: 'TAP1-PDF',
    tag: 'Phổ biến nhất',
    tagBg: '#EBF5FB', tagColor: '#4A90D9',
    emoji: '📱',
    title: 'Tập 1 — Bản PDF',
    price: 'Liên hệ',
    originalPrice: '',
    desc: 'Đọc trên điện thoại, máy tính. Tải về ngay sau khi thanh toán.',
    features: ['14 chương can thiệp sớm 0–3 tuổi', 'File PDF chất lượng cao', 'Tải về vĩnh viễn', 'Cập nhật miễn phí'],
    border: '#4A90D9',
  },
  {
    id: 'TAP1-PRINT',
    tag: 'Bán chạy',
    tagBg: '#FFFDE7', tagColor: '#b8860b',
    emoji: '📖',
    title: 'Tập 1 — Sách In',
    price: 'Liên hệ',
    originalPrice: '',
    desc: 'Sách in màu chất lượng cao. Giao hàng toàn quốc 3–5 ngày.',
    features: ['14 chương can thiệp sớm 0–3 tuổi', 'In màu, bìa cứng', 'Giao hàng toàn quốc', 'Kèm PDF miễn phí'],
    border: '#FFD93D',
    highlight: true,
  },
  {
    id: 'TAP1-COMBO',
    tag: 'Tiết kiệm nhất',
    tagBg: '#EAFAF1', tagColor: '#1a9e50',
    emoji: '🎁',
    title: 'Combo Tập 1 + Demo VST',
    price: 'Liên hệ',
    originalPrice: '',
    desc: 'Sách in + PDF + 30 ngày dùng thử VST "Rô" miễn phí.',
    features: ['Tất cả trong bản Sách In', '30 ngày VST "Rô" miễn phí', 'Tư vấn 1-1 với chuyên gia', 'Ưu tiên nhận Tập 2'],
    border: '#2ECC71',
  },
]

const chapters = [
  { num: 1,  title: 'Hiểu về Rối loạn Phổ Tự Kỷ (ASD)' },
  { num: 2,  title: 'Nhận biết sớm — Dấu hiệu từ 6 tháng tuổi' },
  { num: 3,  title: 'DSM-5 và cách đọc hồ sơ chẩn đoán' },
  { num: 4,  title: 'ABA — Nền tảng can thiệp hành vi ứng dụng' },
  { num: 5,  title: 'Video Modeling — Học qua quan sát' },
  { num: 6,  title: 'PECS và Flashcard — Giao tiếp bằng hình ảnh' },
  { num: 7,  title: 'Social Stories — Kỹ năng xã hội qua câu chuyện' },
  { num: 8,  title: 'Sensory Integration — Tích hợp cảm giác' },
  { num: 9,  title: 'Lộ trình can thiệp tại nhà — Tuần 1–4' },
  { num: 10, title: 'Làm việc cùng trường học và giáo viên' },
  { num: 11, title: 'IEP — Thiết kế chương trình giáo dục cá nhân' },
  { num: 12, title: 'Xử lý các hành vi khó — Meltdown và Shutdown' },
  { num: 13, title: 'Chăm sóc sức khỏe tinh thần cho phụ huynh' },
  { num: 14, title: 'Tài nguyên và cộng đồng hỗ trợ tại Việt Nam' },
]

export default function MuaSachPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A2540] to-[#1B6CA8] text-white py-16 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-amber-400 text-[#0A2540] text-xs font-black px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            📚 Học Liệu Can Thiệp Sớm
          </span>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4">
            Sách Hướng Dẫn<br />
            <span className="text-[#FFD93D]">Can Thiệp Tự Kỷ Tại Nhà</span>
          </h1>
          <p className="text-lg opacity-90 max-w-xl mx-auto mb-6">
            Bộ sách thực hành dành cho phụ huynh — không cần chuyên môn, chỉ cần tình yêu thương và hướng dẫn đúng.
          </p>
          <div className="flex gap-6 justify-center">
            <div className="text-center"><div className="text-3xl font-black text-[#FFD93D]">14</div><div className="text-xs opacity-75">Chương</div></div>
            <div className="text-center"><div className="text-3xl font-black text-[#FFD93D]">200+</div><div className="text-xs opacity-75">Trang</div></div>
            <div className="text-center"><div className="text-3xl font-black text-[#FFD93D]">5★</div><div className="text-xs opacity-75">Đánh giá</div></div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 py-16">
        {/* Variants */}
        <h2 className="text-2xl font-extrabold text-[#0A2540] text-center mb-10">Chọn Gói Phù Hợp</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {variants.map((v) => (
            <div
              key={v.id}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg ${v.highlight ? 'ring-2 ring-amber-400' : ''}`}
              style={{ borderTop: `4px solid ${v.border}` }}
            >
              <div className="p-6 flex-1">
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: v.tagBg, color: v.tagColor }}>
                  {v.tag}
                </span>
                <div className="text-5xl mb-4">{v.emoji}</div>
                <h3 className="font-extrabold text-[#0A2540] text-xl mb-1">{v.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{v.desc}</p>
                <ul className="space-y-2 mb-5">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="text-emerald-500 font-bold mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="text-2xl font-black text-[#0A2540] mb-3">{v.price}</div>
                <Link
                  href="/dang-ky"
                  className="block text-center text-white font-bold py-3 rounded-xl transition-opacity hover:opacity-90"
                  style={{ background: v.border }}
                >
                  Đặt hàng ngay →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Chapters */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-16">
          <h2 className="text-2xl font-extrabold text-[#0A2540] mb-6">14 Chương Nội Dung</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {chapters.map((c) => (
              <div key={c.num} className="flex items-start gap-3 p-3 rounded-xl hover:bg-sky-50 transition-colors">
                <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-600 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  {c.num}
                </span>
                <span className="text-sm text-slate-700 font-medium leading-snug">{c.title}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-amber-800 text-sm font-semibold">📦 Tập 2–20 đang được biên soạn — đặt trước để nhận ưu đãi sớm nhất.</p>
          </div>
        </div>

        {/* Order Form */}
        <div className="max-w-xl mx-auto">
          <LeadForm
            tab="ai4autism"
            tag="mua-sach-inquiry"
            title="Đặt hàng / Hỏi thêm"
            subtitle="Điền thông tin — chúng tôi liên hệ xác nhận đơn và hướng dẫn thanh toán"
            cta="Gửi đơn đặt hàng →"
            accentColor="#4A90D9"
            fields={[
              { name: 'name',    label: 'Tên',           type: 'text',  required: true },
              { name: 'phone',   label: 'Số điện thoại', type: 'tel',   required: true },
              { name: 'email',   label: 'Email',          type: 'email' },
              { name: 'variant', label: 'Gói muốn đặt',  type: 'radio', options: ['Bản PDF', 'Sách In', 'Combo Sách + VST'] },
              { name: 'address', label: 'Địa chỉ giao hàng (nếu đặt sách in)', type: 'textarea', placeholder: 'Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành' },
            ]}
          />
        </div>
      </div>
    </>
  )
}
