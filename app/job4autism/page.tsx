import TabHero from '@/components/TabHero'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Job4Autism — 25 Remote Jobs Cho Người Tự Kỷ',
  description: '25 vị trí Remote Jobs theo 4 giai đoạn phát triển — thu nhập 3 đến 100 triệu VNĐ/tháng. Phù hợp đặc điểm neurodiversity.',
}

const stages = [
  {
    emoji: '🧸', stage: 'GIAI ĐOẠN 1', title: 'Tiền Tiểu Học (3–6 tuổi)',
    desc: 'Tạo học liệu tự kỷ qua Prompt & Kéo thả — Sản xuất flashcard ABA/PECS bằng AI no-code',
    jobs: [
      { num: '#1.1', type: 'edu',      badge: 'Giáo dục',  badgeBg: '#EAFAF1', badgeColor: '#1a9e50', border: '#2ECC71', title: 'Nhà thiết kế Flashcard ABA',                tools: ['Canva AI', 'ChatGPT'],       income: '3 – 6 triệu VNĐ/tháng' },
      { num: '#1.2', type: 'ai',       badge: 'AI',         badgeBg: '#EBF5FB', badgeColor: '#4A90D9', border: '#4A90D9', title: 'Prompt Designer Nội Dung Tự Kỷ',           tools: ['Claude', 'Gemini'],          income: '4 – 8 triệu VNĐ/tháng' },
      { num: '#1.3', type: 'creative', badge: 'Sáng tạo',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Nhà tạo Social Story bằng AI',             tools: ['Ideogram', 'ChatGPT'],       income: '3 – 7 triệu VNĐ/tháng' },
      { num: '#1.4', type: 'edu',      badge: 'Giáo dục',  badgeBg: '#EAFAF1', badgeColor: '#1a9e50', border: '#2ECC71', title: 'Tư vấn No-Code Học Liệu cho Phụ Huynh',   tools: ['Notion AI', 'Gamma'],        income: '5 – 10 triệu VNĐ/tháng' },
      { num: '#1.5', type: 'creative', badge: 'Thiết kế',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Bán Template Drag-&-Drop trên Etsy/Shopee', tools: ['Canva', 'Adobe Firefly'],   income: '5 – 15 triệu VNĐ/tháng' },
    ],
  },
  {
    emoji: '🎬', stage: 'GIAI ĐOẠN 2', title: 'Tiểu Học (6–11 tuổi)',
    desc: 'Text→Image, Audio, Video & Phim hoạt hình AI — sản xuất nội dung đa phương tiện',
    jobs: [
      { num: '#2.1', type: 'creative', badge: 'Sáng tạo',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Nhà tạo Hình Ảnh AI cho Giáo Dục Đặc Biệt', tools: ['Midjourney', 'DALL-E 3'],    income: '5 – 12 triệu VNĐ/tháng' },
      { num: '#2.2', type: 'creative', badge: 'Sáng tạo',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Nhà sản xuất Audio Học Liệu Tự Kỷ',         tools: ['ElevenLabs', 'Suno AI'],    income: '6 – 14 triệu VNĐ/tháng' },
      { num: '#2.3', type: 'creative', badge: 'Sáng tạo',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Video Giáo Dục Ngắn (YouTube Shorts/TikTok)', tools: ['CapCut AI', 'Pictory'],     income: '8 – 20 triệu VNĐ/tháng' },
      { num: '#2.4', type: 'creative', badge: 'Sáng tạo',  badgeBg: '#FFF0F0', badgeColor: '#d44',    border: '#FF6B6B', title: 'Nhà làm Phim Hoạt Hình Giáo Dục 2D',        tools: ['Kling AI', 'Runway'],       income: '10 – 25 triệu VNĐ/tháng' },
      { num: '#2.6', type: 'edu',      badge: 'Giáo dục',  badgeBg: '#EAFAF1', badgeColor: '#1a9e50', border: '#2ECC71', title: 'Nhà thiết kế E-Learning Tương Tác',         tools: ['Gamma', 'Articulate AI'],   income: '12 – 30 triệu VNĐ/tháng' },
    ],
  },
  {
    emoji: '🌿', stage: 'GIAI ĐOẠN 3', title: 'THCS (11–15 tuổi) — Aquaponic & IoT',
    desc: 'Nông nghiệp công nghệ cao, Smart Farm, IoT sensor — kỹ năng thực hành kết hợp số hóa',
    jobs: [
      { num: '#3.1', type: 'tech', badge: 'Công nghệ', badgeBg: '#F5EEF8', badgeColor: '#9B59B6', border: '#9B59B6', title: 'Nhà quản lý Dữ Liệu Aquaponic từ Xa',        tools: ['IoT Dashboard', 'Blynk'],   income: '6 – 15 triệu VNĐ/tháng' },
      { num: '#3.2', type: 'tech', badge: 'Công nghệ', badgeBg: '#F5EEF8', badgeColor: '#9B59B6', border: '#9B59B6', title: 'Chuyên viên Xử Lý Ảnh Nông Nghiệp AI',      tools: ['NDVI', 'Roboflow'],         income: '10 – 22 triệu VNĐ/tháng' },
      { num: '#3.5', type: 'data', badge: 'Dữ liệu',   badgeBg: '#FFFDE7', badgeColor: '#b8860b', border: '#FFD93D', title: 'Nhà phân tích Dữ Liệu Môi Trường Nông Nghiệp', tools: ['Python', 'ChatGPT Code'], income: '10 – 25 triệu VNĐ/tháng' },
    ],
  },
  {
    emoji: '💻', stage: 'GIAI ĐOẠN 4', title: 'THPT + Sự Nghiệp (15–18+ tuổi)',
    desc: 'AI Engineer, Data Analyst, AI Trainer — nghề remote toàn cầu thu nhập cao',
    jobs: [
      { num: '#4.1', type: 'data', badge: 'Dữ liệu',   badgeBg: '#FFFDE7', badgeColor: '#b8860b', border: '#FFD93D', title: 'AI Data Labeler / Annotator (Toàn Cầu)',   tools: ['Scale AI', 'Labelbox'],     income: '8 – 20 triệu VNĐ/tháng' },
      { num: '#4.2', type: 'ai',   badge: 'AI',         badgeBg: '#EBF5FB', badgeColor: '#4A90D9', border: '#4A90D9', title: 'AI Prompt Engineer Chuyên Ngành Giáo Dục', tools: ['Claude', 'GPT-4o'],         income: '12 – 30 triệu VNĐ/tháng' },
      { num: '#4.3', type: 'ai',   badge: 'AI',         badgeBg: '#EBF5FB', badgeColor: '#4A90D9', border: '#4A90D9', title: 'AI Trainer — Huấn Luyện Mô Hình Ngôn Ngữ VN', tools: ['RLHF', 'Hugging Face'],  income: '15 – 40 triệu VNĐ/tháng' },
      { num: '#4.4', type: 'tech', badge: 'Công nghệ', badgeBg: '#F5EEF8', badgeColor: '#9B59B6', border: '#9B59B6', title: 'No-Code App Developer (Ứng Dụng ASD)',      tools: ['Bubble', 'Cursor AI'],      income: '15 – 35 triệu VNĐ/tháng' },
      { num: '#4.7', type: 'ai',   badge: 'AI',         badgeBg: '#EBF5FB', badgeColor: '#4A90D9', border: '#4A90D9', title: 'Nhà phát triển AI Chatbot Hỗ Trợ Phụ Huynh', tools: ['Claude API', 'Voiceflow'], income: '20 – 50 triệu VNĐ/tháng' },
      { num: '#4.8 ⭐', type: 'ai', badge: 'FOUNDER',  badgeBg: '#FFD93D', badgeColor: '#0A2540', border: '#FFD93D', title: 'Founder 1-Person AI Startup (AI4Autism)',   tools: ['Full Stack AI'],            income: '30 – 100+ triệu VNĐ/tháng', highlight: true },
    ],
  },
]

export default function Job4AutismPage() {
  return (
    <>
      <TabHero
        badge="CHUỖI VIỆC LÀM TỪ XA"
        title="Job4Autism"
        subtitle="25 vị trí Remote Jobs — từ tiền tiểu học đến sự nghiệp — thu nhập 3 đến 100 triệu VNĐ/tháng"
        gradient="linear-gradient(135deg, #1a5c2a, #2ECC71)"
        stats={[
          { num: '25',   label: 'Vị trí Remote Jobs' },
          { num: '4',    label: 'Giai đoạn phát triển' },
          { num: '30+',  label: 'Công cụ AI' },
          { num: '100M+', label: 'Thu nhập tối đa' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-5 py-16">
        {stages.map((stage) => (
          <div key={stage.stage} className="mb-14">
            {/* Stage header */}
            <div className="flex items-center gap-5 bg-white rounded-2xl p-6 mb-5 shadow-sm border border-slate-100">
              <span className="text-5xl">{stage.emoji}</span>
              <div>
                <div className="text-xs font-bold text-sky-500 uppercase tracking-wider">{stage.stage}</div>
                <h2 className="text-xl font-extrabold text-[#0A2540]">{stage.title}</h2>
                <p className="text-slate-500 text-sm mt-0.5">{stage.desc}</p>
              </div>
            </div>

            {/* Jobs grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stage.jobs.map((job) => (
                <div
                  key={job.num}
                  className={`bg-white rounded-2xl p-5 shadow-sm border-l-4 border border-slate-100 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                    (job as { highlight?: boolean }).highlight ? 'bg-gradient-to-br from-amber-50 to-white' : ''
                  }`}
                  style={{ borderLeftColor: job.border }}
                >
                  <div className="text-xs text-slate-400 mb-1">{job.num}</div>
                  <span
                    className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-2"
                    style={{ background: job.badgeBg, color: job.badgeColor }}
                  >
                    {job.badge}
                  </span>
                  <h3 className="font-bold text-[#0A2540] text-sm mb-2 leading-snug">{job.title}</h3>
                  <div className="flex gap-1.5 flex-wrap mb-3">
                    {job.tools.map((t) => (
                      <span key={t} className="bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded-lg font-medium">{t}</span>
                    ))}
                  </div>
                  <div className="font-bold text-emerald-600 text-sm">{job.income}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Lead Form */}
        <div className="max-w-2xl mx-auto mt-8">
          <LeadForm
            tab="job4autism"
            tag="job4autism-interest"
            title="Tìm việc làm phù hợp cho con"
            subtitle="Nhận tư vấn lộ trình — chuyên gia liên hệ trong 24 giờ"
            cta="Nhận tư vấn lộ trình →"
            accentColor="#2ECC71"
            fields={[
              { name: 'name',    label: 'Tên phụ huynh / người tự kỷ', type: 'text', required: true },
              { name: 'phone',   label: 'Số điện thoại', type: 'tel', required: true },
              { name: 'age',     label: 'Tuổi của người tự kỷ', type: 'select', options: ['3–6 tuổi', '6–11 tuổi', '11–15 tuổi', '15–18 tuổi', '18+ tuổi'] },
              {
                name: 'interest',
                label: 'Lĩnh vực quan tâm',
                type: 'checkbox',
                options: ['Sáng tạo nội dung AI', 'Lập trình / No-code', 'Phân tích dữ liệu', 'Nông nghiệp công nghệ', 'Khác'],
              },
            ]}
          />
        </div>
      </div>
    </>
  )
}
