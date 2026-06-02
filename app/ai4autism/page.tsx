import TabHero from '@/components/TabHero'
import { ArticleCard, type Article } from '@/components/ArticleCard'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI4Autism Platform — Video Modeling Cá Nhân Hóa Bằng AI',
  description: 'Nền tảng AI tự động chọn 3–5 video phù hợp nhất cho từng trẻ mỗi ngày dựa trên hồ sơ DSM-5. Tích hợp VST "Rô" — giáo viên bóng ảo 24/7.',
}

const articles: Article[] = [
  {
    bgColor: '#4A90D9',
    tags: [
      { label: 'AI4Autism', bg: '#EBF5FB', color: '#1a6ebb' },
      { label: 'VST', bg: '#e8f0fe', color: '#4285f4' },
    ],
    title: 'Video Modeling Cá Nhân Hóa Bằng AI',
    excerpt: 'Mỗi ngày, hệ thống tự động phân tích hồ sơ trẻ (tuổi, mức độ DSM-5, tags kỹ năng) và chọn 3–5 video phù hợp nhất. Phụ huynh xem cùng con → phản hồi → AI học và cải thiện.',
    date: '28/05/2026',
    content: `<p>Video Modeling là phương pháp can thiệp được chứng minh hiệu quả nhất cho trẻ tự kỷ theo nghiên cứu ABA. AI4Autism nâng cấp phương pháp này lên cấp độ cá nhân hóa hoàn toàn.</p>
<h2>Cách hoạt động</h2>
<p>Hệ thống phân tích <strong>hồ sơ DSM-5</strong> của từng trẻ, bao gồm tuổi phát triển, mức độ (1-3), và các kỹ năng cần rèn luyện. Mỗi ngày, AI chọn 3–5 video phù hợp từ thư viện 20.000+ video được phân loại theo tag.</p>
<h2>Vòng phản hồi thông minh</h2>
<p>Sau mỗi buổi, phụ huynh ghi nhận phản ứng của con (thích/không thích, tập trung/mất tập trung). AI học từ phản hồi này để chọn video tốt hơn cho ngày hôm sau.</p>`,
  },
  {
    bgColor: '#4285f4',
    tags: [
      { label: 'VST', bg: '#e8f0fe', color: '#4285f4' },
      { label: 'Đột phá', bg: '#EAFAF1', color: '#1a9e50' },
    ],
    title: 'VST — Virtual Shadow Teacher "Rô"',
    excerpt: 'Trợ lý ảo VST đồng hành cùng phụ huynh tại nhà — hướng dẫn từng bước thực hành bằng giọng nói thân thiện, gợi ý xử lý hành vi theo thời gian thực.',
    date: '31/05/2026',
    content: `<p>VST (Virtual Shadow Teacher) "Rô" là AI agent được thiết kế đặc biệt để hỗ trợ phụ huynh can thiệp tại nhà — không cần có chuyên môn.</p>
<h2>Rô làm gì?</h2>
<ul>
<li>Hướng dẫn từng bước thực hiện session can thiệp tại nhà</li>
<li>Gợi ý xử lý hành vi khi trẻ có phản ứng bất thường</li>
<li>Nhắc nhở lịch luyện tập và theo dõi tiến độ</li>
<li>Giải đáp câu hỏi của phụ huynh 24/7 bằng tiếng Việt</li>
</ul>`,
  },
  {
    bgColor: '#FFD93D',
    tags: [
      { label: 'PWA', bg: '#FFFDE7', color: '#b8860b' },
      { label: 'Công nghệ', bg: '#EBF5FB', color: '#1a6ebb' },
    ],
    title: 'App PWA — Dùng Offline, Cài Như App Thật',
    excerpt: 'Ứng dụng PWA hoạt động không cần internet — phụ huynh cài lên điện thoại, mở là dùng. Hệ thống lọc theo tuổi (0–36 tháng) và mức độ DSM-5 (Mức 1–3).',
    date: '31/05/2026',
  },
  {
    bgColor: '#2ECC71',
    tags: [{ label: 'AI4Autism', bg: '#EAFAF1', color: '#1a9e50' }],
    title: 'Dashboard 31 Kỹ Năng — Theo Dõi Tiến Độ',
    excerpt: 'Hệ thống theo dõi 31 kỹ năng phát triển của trẻ — từ giao tiếp mắt, bắt chước đến kỹ năng xã hội. Biểu đồ trực quan giúp phụ huynh và giáo viên đồng bộ.',
    date: '30/05/2026',
  },
]

const features = [
  { title: 'Can Thiệp Sớm 0–3 Tuổi', desc: 'Chương trình can thiệp tại nhà dành cho phụ huynh — không cần chuyên môn. VST hướng dẫn từng bước, phụ huynh chỉ cần làm theo.', color: '#4A90D9' },
  { title: 'IEP Cá Nhân Hóa',         desc: 'AI tự thiết kế Chương trình Giáo dục Cá nhân (IEP) chi tiết theo từng ngày — phù hợp đúng với hồ sơ của từng trẻ.',         color: '#2ECC71' },
  { title: 'Bảo Mật Dữ Liệu Trẻ',    desc: 'Dữ liệu sức khỏe và hành vi của trẻ được lưu trữ bảo mật trong container biệt lập — không chia sẻ với bên thứ ba.',          color: '#FF6B6B' },
]

export default function AI4AutismPage() {
  return (
    <>
      <TabHero
        badge="Nền Tảng Công Nghệ"
        title="AI4Autism Platform"
        subtitle="Nền tảng Video Modeling cá nhân hóa — AI tự chọn video phù hợp nhất cho từng trẻ mỗi ngày dựa trên hồ sơ DSM-5"
        gradient="linear-gradient(135deg, #0A2540, #1B6CA8)"
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-xl font-bold text-slate-900 mb-5">Bài Viết & Nghiên Cứu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {articles.map((a) => <ArticleCard key={a.title} article={a} />)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-5 border border-slate-200" style={{ borderLeft: `4px solid ${f.color}` }}>
              <h3 className="font-semibold text-slate-900 mb-1.5">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-lg mx-auto">
          <LeadForm
            tab="ai4autism"
            tag="ai4autism-platform"
            title="Đăng ký dùng thử AI4Autism Platform"
            subtitle="Nhận demo miễn phí — chuyên gia liên hệ trong 24 giờ"
            cta="Nhận demo miễn phí"
            accentColor="#4A90D9"
            fields={[
              { name: 'name',   label: 'Tên phụ huynh', type: 'text',   required: true, placeholder: 'Nguyễn Thị A' },
              { name: 'phone',  label: 'Số điện thoại', type: 'tel',    required: true, placeholder: '0901234567' },
              { name: 'email',  label: 'Email',          type: 'email',  placeholder: 'email@example.com' },
              { name: 'age',    label: 'Tuổi của con',   type: 'select', options: ['Dưới 3 tuổi', '3–6 tuổi', '6–11 tuổi', '11–15 tuổi', '15+ tuổi'] },
              { name: 'center', label: 'Trung tâm đang dùng (nếu có)', type: 'text', placeholder: 'Tên trung tâm' },
            ]}
          />
        </div>
      </div>
    </>
  )
}
