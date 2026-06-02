import TabHero from '@/components/TabHero'
import { ArticleCard, type Article } from '@/components/ArticleCard'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NBAI — 100 Doanh Nghiệp AI Tự Kỷ',
  description: 'NBAI: Mô hình doanh nghiệp 1 người tự kỷ, sử dụng 90% Hybrid Teams AI. Giải pháp cho 99% thất nghiệp trưởng thành.',
}

const articles: Article[] = [
  {
    bgColor: '#FF6B6B',
    tags: [{ label: 'NBAI', bg: '#FFF0F0', color: '#c0392b' }, { label: 'Chiến lược', bg: '#F5EEF8', color: '#7d3c98' }],
    title: 'NBAI là gì? Mô hình 100 Công Ty AI Tự Kỷ',
    excerpt: 'NBAI là hệ sinh thái 100 doanh nghiệp 1 người tự kỷ, vận hành bằng Hybrid Teams — con người đảm nhận 10% giá trị sáng tạo độc bản, AI xử lý 90% còn lại.',
    date: '31/05/2026',
    content: `<p>NBAI lấy cảm hứng từ mô hình YC (Y Combinator) — nhưng thay vì rót tiền, NBAI rót <strong>công nghệ AI</strong> và <strong>hệ sinh thái</strong> để người tự kỷ khởi nghiệp độc lập.</p>
<h2>Mô hình hoạt động</h2>
<ul>
<li><strong>Nghệ thuật độc đáo</strong> → AI lo marketing, bán hàng, kế toán</li>
<li><strong>Lập trình tập trung cao</strong> → AI lo giao tiếp khách hàng, quản lý dự án</li>
<li><strong>Phân tích dữ liệu tỉ mỉ</strong> → AI lo presentation, báo cáo, giao nộp</li>
</ul>`,
  },
  {
    bgColor: '#4A90D9',
    tags: [{ label: 'Hybrid Teams', bg: '#EBF5FB', color: '#1a6ebb' }, { label: 'NBAI', bg: '#FFF0F0', color: '#c0392b' }],
    title: 'Hybrid Teams: Người Tự Kỷ + AI Agent',
    excerpt: 'AI Agent đảm nhận giao tiếp khách hàng, kế toán, marketing — giải phóng người tự kỷ để tập trung vào thế mạnh đặc biệt của mình.',
    date: '31/05/2026',
  },
  {
    bgColor: '#9B59B6',
    tags: [{ label: 'Roadmap', bg: '#F5EEF8', color: '#7d3c98' }],
    title: 'Roadmap AI4Autism 2026: 4 Giai Đoạn',
    excerpt: 'Q1: R&D → Q2: Pilot 100 trường → Q3: Tích hợp hướng nghiệp → Q4: Hệ sinh thái tự chủ.',
    date: '31/05/2026',
  },
]

const pillars = [
  { title: 'AI lo giao tiếp',          desc: 'Agent AI chuyển đổi yêu cầu phức tạp thành việc có cấu trúc rõ ràng. Người tự kỷ không cần stress về social interaction.', color: '#4A90D9' },
  { title: 'AI lo vận hành',            desc: 'Tự động hóa hóa đơn, kế toán, đăng bài marketing, báo cáo thuế — toàn bộ back-office chạy tự động.', color: '#2ECC71' },
  { title: 'Người tự kỷ tạo giá trị',  desc: 'Tập trung vào thế mạnh cốt lõi: nghệ thuật độc đáo, lập trình chính xác, phân tích dữ liệu — những thứ AI không thể clone.', color: '#FF6B6B' },
]

const successTypes = [
  { label: 'Nghệ thuật số & Illustration', income: '5–20 tr/tháng', desc: 'Thiết kế flashcard, tranh giáo dục, social story — thị trường toàn cầu qua Etsy, Fiverr.' },
  { label: 'Phát triển ứng dụng No-Code',  income: '15–35 tr/tháng', desc: 'Xây app ASD bằng Bubble, Glide, Cursor AI — không cần học lập trình truyền thống.' },
  { label: 'AI Data Labeling & Annotation', income: '8–25 tr/tháng', desc: 'Công việc có cấu trúc rõ ràng, từ xa hoàn toàn, phù hợp người tự kỷ tập trung cao.' },
  { label: 'Sản xuất nội dung AI',          income: '6–30 tr/tháng', desc: 'Video, audio, animation giáo dục — nhu cầu exploding từ edtech và phụ huynh toàn cầu.' },
]

export default function NBAIPage() {
  return (
    <>
      <TabHero
        badge="Neurodiversity Business AI"
        title="NBAI — 100 Doanh Nghiệp AI Tự Kỷ"
        subtitle="Giải pháp cho 99% thất nghiệp — mô hình kinh doanh 1 người tự kỷ với 90% Hybrid Teams AI"
        gradient="linear-gradient(135deg, #c0392b, #9B59B6)"
      />

      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* 99% context — tại sao NBAI tồn tại */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Left: stat */}
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8">
              <div className="text-[11px] font-bold text-rose-400 uppercase tracking-wider mb-3">Thực trạng hiện tại</div>
              <div className="text-6xl font-black text-rose-500 mb-2 leading-none">99%</div>
              <div className="font-bold text-slate-900 text-lg mb-3">người tự kỷ trưởng thành không có việc làm tại Việt Nam</div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Đây không phải số phận — đây là hệ quả của 18 năm hệ thống giáo dục thiếu thiết kế cho người tự kỷ: không kỹ năng nghề, không bằng chứng nhận, không được doanh nghiệp tiếp nhận.
              </p>
              <div className="flex flex-col gap-2">
                {[
                  'Phụ thuộc hoàn toàn vào gia đình',
                  'Áp lực kinh tế đổ lên cha mẹ suốt đời',
                  'Nhà nước mất lực lượng lao động tiềm năng',
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-rose-400 mt-0.5 shrink-0">✗</span> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: NBAI solution */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8">
              <div className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-3">Giải pháp NBAI</div>
              <div className="text-4xl font-black text-emerald-600 mb-2">100</div>
              <div className="font-bold text-slate-900 text-lg mb-3">doanh nghiệp AI tự kỷ đầu tiên tại Việt Nam</div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                NBAI rót công nghệ AI thay vì tiền mặt — mỗi người tự kỷ khởi nghiệp với 90% vận hành tự động, tập trung vào 10% thế mạnh độc bản không AI nào clone được.
              </p>
              <div className="flex flex-col gap-2">
                {[
                  'Thu nhập 5–100 triệu VNĐ/tháng',
                  'Làm từ xa — không stress môi trường xã hội',
                  'AI lo toàn bộ giao tiếp & vận hành',
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-emerald-500 mt-0.5 shrink-0">✓</span> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Closing the loop */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-12">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">NBAI Đóng Vòng Lặp Hệ Thống</div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-wrap">
            <Link href="/alpha-schools" className="text-xs font-bold px-3 py-1.5 rounded-lg hover:underline" style={{ background: '#9B59B615', color: '#9B59B6' }}>Alpha Schools</Link>
            <span className="text-xs text-slate-400 font-bold">→</span>
            <Link href="/job4autism" className="text-xs font-bold px-3 py-1.5 rounded-lg hover:underline" style={{ background: '#2ECC7115', color: '#2ECC71' }}>Job4Autism</Link>
            <span className="text-xs text-slate-400 font-bold">→</span>
            <span className="text-xs font-bold px-3 py-1.5 rounded-lg" style={{ background: '#FF6B6B15', color: '#FF6B6B' }}>NBAI Startup</span>
            <span className="text-xs text-slate-400 font-bold">→</span>
            <span className="text-xs font-bold px-3 py-1.5 rounded-lg" style={{ background: '#4A90D915', color: '#4A90D9' }}>Thu nhập độc lập</span>
          </div>
          <p className="text-slate-500 text-xs mt-3 leading-relaxed">
            Học sinh tốt nghiệp Alpha Schools → học kỹ năng nghề qua Job4Autism → khởi nghiệp trong hệ sinh thái NBAI với AI hỗ trợ vận hành toàn phần.
          </p>
        </div>

        {/* Success types */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-5">Loại Hình Doanh Nghiệp NBAI</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {successTypes.map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900 mb-1">{s.label}</h3>
                <div className="text-emerald-600 font-bold text-sm mb-2">{s.income}</div>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hybrid Teams model */}
        <h2 className="text-xl font-bold text-slate-900 mb-2">Mô Hình Hybrid Teams</h2>
        <p className="text-slate-500 text-sm mb-5">AI làm 90%, người tự kỷ tập trung vào 10% giá trị không thể thay thế</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white rounded-xl p-5 border border-slate-200" style={{ borderLeft: `3px solid ${p.color}` }}>
              <h3 className="font-semibold text-slate-900 mb-1.5">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Articles */}
        <h2 className="text-xl font-bold text-slate-900 mb-5">Bài Viết & Chiến Lược</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {articles.map((a) => <ArticleCard key={a.title} article={a} />)}
        </div>

        {/* Lead Form */}
        <div className="max-w-lg mx-auto">
          <LeadForm
            tab="nbai"
            tag="nbai-signup"
            title="Đăng ký tham gia hệ sinh thái NBAI"
            subtitle="Gia nhập cộng đồng 100 doanh nghiệp AI tự kỷ"
            cta="Đăng ký gia nhập NBAI"
            accentColor="#FF6B6B"
            fields={[
              { name: 'name',  label: 'Tên',           type: 'text', required: true },
              { name: 'phone', label: 'Số điện thoại', type: 'tel',  required: true },
              { name: 'email', label: 'Email',          type: 'email' },
              { name: 'role',  label: 'Tôi là', type: 'radio', options: ['Người tự kỷ muốn khởi nghiệp', 'Phụ huynh đăng ký cho con', 'Nhà đầu tư / Tổ chức', 'Mentor / Cố vấn'] },
              { name: 'field', label: 'Lĩnh vực muốn khởi nghiệp', type: 'text', placeholder: 'Nghệ thuật, lập trình, thiết kế...' },
            ]}
          />
        </div>
      </div>
    </>
  )
}
