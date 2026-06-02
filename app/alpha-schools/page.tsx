import TabHero from '@/components/TabHero'
import { ArticleCard, type Article } from '@/components/ArticleCard'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Alpha Schools — Mạng Lưới 100 Trường Chuyên Biệt AI',
  description: 'Hệ thống trường chuyên biệt & hòa nhập được hỗ trợ bởi AI Agent — cá nhân hóa IEP cho từng học sinh.',
}

const journey = [
  {
    stage: '01', age: '0 – 3 tuổi · Giai đoạn Vàng',
    title: 'Can thiệp sớm bị bỏ lỡ',
    body: 'Não bộ trẻ 0–3 tuổi có độ dẻo thần kinh cao nhất. Đây là "cửa sổ vàng" để can thiệp ABA, ESDM, PRT hiệu quả nhất. Thế nhưng tỷ lệ trẻ Việt Nam được sàng lọc và can thiệp trước 3 tuổi cực kỳ thấp — phần lớn do thiếu nhận thức, thiếu cơ sở y tế chuyên sâu và chi phí cao.',
    tags: ['Cửa sổ Vàng đang đóng lại', 'Tỷ lệ can thiệp sớm < 5%'],
    borderColor: '#FFD93D', tagColor: '#b8860b', tagBg: '#FFFDE7',
  },
  {
    stage: '02', age: '3 – 6 tuổi · Mầm non & Tiền tiểu học',
    title: 'Thiếu lớp chuyển tiếp',
    body: 'Trẻ không qua can thiệp sớm được đưa thẳng vào trường mầm non thường hoặc trung tâm chuyên biệt riêng lẻ. Không có lớp đệm "Transition" để chuẩn bị kỹ năng xếp hàng, lắng nghe, tập trung — các kỹ năng nền tảng để hòa nhập. Gia đình hoang mang, chọn trường sai, lãng phí 2–3 năm quan trọng.',
    tags: ['Thiếu lớp Transition 5–6 tuổi'],
    borderColor: '#4A90D9', tagColor: '#1a6ebb', tagBg: '#EBF5FB',
  },
  {
    stage: '03', age: '6 – 12 tuổi · Tiểu học',
    title: 'Hòa nhập không có hạ tầng',
    body: 'Trẻ được đưa vào trường công lập theo chính sách hòa nhập, nhưng: không có giáo viên bóng (shadow teacher), không có IEP cá nhân hóa, lớp 35–40 học sinh, giáo viên không được đào tạo về ASD. Trẻ bị áp lực, dễ bị bắt nạt. Sau 1–2 năm bị "văng" khỏi hệ thống hoặc chuyển về trung tâm chuyên biệt.',
    tags: ['Không IEP', 'Không Shadow Teacher'],
    borderColor: '#FF6B6B', tagColor: '#c0392b', tagBg: '#FFF0F0',
  },
  {
    stage: '04', age: '12 – 18 tuổi · Trung học & Hướng nghiệp',
    title: 'Cánh cửa khép lại',
    body: 'Không có chương trình K-12 dành riêng cho người tự kỷ. Hướng nghiệp đặc thù gần như không tồn tại. Người tự kỷ chức năng cao có khả năng về IT, dữ liệu, âm nhạc — nhưng không được phát triển định hướng. Người tự kỷ chức năng thấp không có xưởng nghề phù hợp. Kết quả: toàn bộ nhóm dậm chân tại chỗ.',
    tags: ['Không hướng nghiệp đặc thù'],
    borderColor: '#9B59B6', tagColor: '#7d3c98', tagBg: '#F5EEF8',
  },
]

const breakdowns = [
  { pct: '95%',  title: 'Bỏ lỡ can thiệp sớm',         desc: '~95% trẻ tự kỷ Việt Nam không được can thiệp trước 3 tuổi — giai đoạn tạo ra tác động lớn nhất trên não bộ.',                                           bar: 95,  color: '#FFD93D', solution: 'Alpha Schools triển khai sàng lọc sớm tại 100 trường đối tác' },
  { pct: '~0%',  title: 'Trường có IEP chuẩn',           desc: 'Hầu như không có trường hòa nhập nào triển khai Chương trình Giáo dục Cá nhân hóa đúng chuẩn cho học sinh ASD.',                                          bar: 3,   color: '#4A90D9', solution: 'AI Architect Agent tạo IEP cá nhân hóa cho 100% học sinh trong hệ thống' },
  { pct: '1:40', title: 'Tỉ lệ giáo viên — học sinh',   desc: 'Lớp học hòa nhập điển hình: 1 giáo viên phổ thông cho 35–40 học sinh, không có giáo viên bóng hay trợ giảng ASD.',                                      bar: 80,  color: '#9B59B6', solution: 'VST "Rô" hỗ trợ giáo viên bóng ảo 24/7 — không giới hạn số học sinh' },
  { pct: '99%',  title: 'Thất nghiệp trưởng thành',      desc: 'Kết quả cuối cùng của toàn bộ chuỗi đứt gãy — 99% người tự kỷ trưởng thành tại Việt Nam không có việc làm ổn định.',                                    bar: 99,  color: '#FF6B6B', solution: 'Kết nối trực tiếp Alpha Schools → Job4Autism → NBAI' },
]

const articles: Article[] = [
  {
    bgColor: '#9B59B6',
    tags: [{ label: 'Alpha Schools', bg: '#F5EEF8', color: '#7d3c98' }, { label: 'Tiên phong', bg: '#EBF5FB', color: '#1a6ebb' }],
    title: 'Bi Center — Mô Hình Trường Chuyên Biệt Tiên Phong',
    excerpt: 'Bi Center là trung tâm đầu tiên trong hệ sinh thái Alpha Schools — tích hợp AI4Autism platform, VST "Rô" và quy trình IEP cá nhân hóa hoàn toàn.',
    date: '01/06/2026',
    content: `<p>Bi Center ra đời từ nhu cầu thực tế: phụ huynh cần một trung tâm vừa có chuyên môn cao, vừa ứng dụng công nghệ AI để cá nhân hóa từng trẻ.</p>
<h2>Điểm khác biệt</h2>
<ul>
<li><strong>IEP được AI thiết kế:</strong> Mỗi học sinh có giáo án riêng, cập nhật hàng tuần</li>
<li><strong>VST hỗ trợ giáo viên:</strong> AI agent gợi ý xử lý hành vi real-time</li>
<li><strong>Dashboard phụ huynh:</strong> Theo dõi tiến độ 31 kỹ năng mỗi ngày</li>
</ul>`,
  },
  {
    bgColor: '#4A90D9',
    tags: [{ label: 'AI Agent', bg: '#EBF5FB', color: '#1a6ebb' }],
    title: 'AI Agent Trong Trường Chuyên Biệt',
    excerpt: 'AI Agent tự động hóa 80% công việc hành chính — từ lập lịch học, báo cáo tiến độ đến giao tiếp với phụ huynh — để giáo viên tập trung 100% vào trẻ.',
    date: '28/05/2026',
  },
  {
    bgColor: '#2ECC71',
    tags: [{ label: 'IEP', bg: '#EAFAF1', color: '#1a9e50' }],
    title: 'IEP Cá Nhân Hóa Bằng AI',
    excerpt: 'Chương trình Giáo dục Cá nhân (IEP) được AI Architect Agent thiết kế — phân tích hồ sơ DSM-5, đề xuất mục tiêu tuần/tháng, điều chỉnh theo phản hồi thực tế.',
    date: '30/05/2026',
  },
]

const audience = [
  { title: 'Phụ huynh tìm trường',     desc: 'Tìm trường chuyên biệt hoặc hòa nhập phù hợp cho con — được tư vấn và kết nối với trường gần nhất.', color: '#9B59B6' },
  { title: 'Giáo viên / Chuyên gia',   desc: 'Giáo viên ABA, chuyên gia tâm lý muốn join hệ thống — được hỗ trợ công cụ AI và training.',          color: '#4A90D9' },
  { title: 'Chủ trường muốn tích hợp', desc: 'Trường chuyên biệt muốn tích hợp AI4Autism platform — nâng cao chất lượng và thu hút thêm học sinh.', color: '#2ECC71' },
  { title: 'Nhà đầu tư',               desc: 'Mở trường trong hệ sinh thái Alpha Schools — được hỗ trợ mô hình kinh doanh và công nghệ.',           color: '#FF6B6B' },
]

export default function AlphaSchoolsPage() {
  return (
    <>
      <TabHero
        badge="Mạng Lưới Trường Chuyên Biệt"
        title="Alpha Schools"
        subtitle="100 trường chuyên biệt & hòa nhập được hỗ trợ bởi AI Agent — cá nhân hóa IEP cho từng học sinh, đóng vòng lặp giáo dục đứt gãy"
        gradient="linear-gradient(135deg, #4a1a72, #9B59B6)"
      />

      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* JOURNEY — 5 giai đoạn đứt gãy */}
        <div className="mb-14">
          <div className="mb-8">
            <span className="inline-block bg-rose-50 text-rose-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">Vấn đề chúng tôi giải quyết</span>
            <h2 className="text-xl font-bold text-slate-900 mb-1">Con Đường Đứt Gãy Của Mỗi Đứa Trẻ</h2>
            <p className="text-slate-500 text-sm">Mỗi giai đoạn là một cơ hội bị bỏ lỡ — tích lũy thành thảm kịch thất nghiệp ở tuổi trưởng thành.</p>
          </div>

          <div className="flex flex-col gap-0">
            {journey.map((j, idx) => (
              <div key={j.stage} className="flex gap-4">
                {/* Left — number + line */}
                <div className="flex flex-col items-center shrink-0 w-10">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0 bg-white"
                    style={{ borderColor: j.borderColor, color: j.borderColor }}
                  >
                    {j.stage}
                  </div>
                  {idx < journey.length - 1 && (
                    <div className="w-px flex-1 my-1" style={{ background: `${j.borderColor}40`, minHeight: '20px' }} />
                  )}
                </div>

                {/* Right — card */}
                <div
                  className="bg-white rounded-xl border border-slate-200 p-5 mb-3 flex-1"
                  style={{ borderLeft: `3px solid ${j.borderColor}` }}
                >
                  <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider mb-1">{j.age}</div>
                  <h3 className="font-bold text-slate-900 mb-1.5">{j.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{j.body}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {j.tags.map(t => (
                      <span key={t} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full" style={{ background: j.tagBg, color: j.tagColor }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Stage 5 — kết cục */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center shrink-0 w-10">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 bg-rose-50 border-rose-500 text-rose-500 shrink-0">05</div>
              </div>
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 mb-3 flex-1">
                <div className="text-[11px] text-rose-400 font-medium uppercase tracking-wider mb-1">18+ tuổi · Trưởng thành</div>
                <h3 className="font-bold text-rose-600 text-lg mb-1.5">99% Thất nghiệp</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">Hệ quả của 18 năm đứt gãy: người tự kỷ trưởng thành không có kỹ năng nghề, không có bằng chứng nhận, không được doanh nghiệp tiếp nhận. Phụ thuộc hoàn toàn vào gia đình — áp lực kinh tế và tâm lý đổ lên cha mẹ suốt đời.</p>
                <div className="flex gap-1.5 flex-wrap">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-600">99% không có việc làm</span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700">Gánh nặng gia đình suốt đời</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 ĐIỂM GÃY */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="inline-block bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">Phân Tích</span>
            <h2 className="text-xl font-bold text-slate-900 mb-1">4 Điểm Gãy Cốt Lõi</h2>
            <p className="text-slate-500 text-sm">Bốn lỗ hổng hệ thống tạo ra vòng lặp mở — và giải pháp Alpha Schools cho từng điểm.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {breakdowns.map((b) => (
              <div key={b.title} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="text-3xl font-black mb-1" style={{ color: b.color }}>{b.pct}</div>
                <div className="font-bold text-slate-900 text-sm mb-1">{b.title}</div>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">{b.desc}</p>
                {/* Progress bar */}
                <div className="h-1.5 bg-slate-100 rounded-full mb-3 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${b.bar}%`, background: b.color }} />
                </div>
                {/* Solution */}
                <div className="text-[11px] font-semibold rounded-lg px-3 py-2" style={{ background: `${b.color}12`, color: b.color }}>
                  ✓ {b.solution}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Articles */}
        <h2 className="text-xl font-bold text-slate-900 mb-5">Bài Viết & Tin Tức</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {articles.map((a) => <ArticleCard key={a.title} article={a} />)}
        </div>

        {/* Audience */}
        <h2 className="text-xl font-bold text-slate-900 mb-5">Dành Cho Ai?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {audience.map((a) => (
            <div key={a.title} className="bg-white rounded-xl p-5 border border-slate-200" style={{ borderLeft: `3px solid ${a.color}` }}>
              <h3 className="font-semibold text-slate-900 mb-1">{a.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA link to NBAI */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-10 text-center">
          <p className="text-slate-600 text-sm mb-3">Học sinh tốt nghiệp Alpha Schools được kết nối thẳng với lộ trình việc làm</p>
          <Link href="/job4autism" className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:underline">
            Xem Job4Autism → 25 Remote Jobs →
          </Link>
        </div>

        {/* Lead Form */}
        <div className="max-w-lg mx-auto">
          <LeadForm
            tab="alpha-schools"
            tag="alpha-schools-contact"
            title="Kết nối với Alpha Schools Network"
            subtitle="Gửi yêu cầu — chuyên gia liên hệ trong 24 giờ"
            cta="Gửi yêu cầu kết nối"
            accentColor="#9B59B6"
            fields={[
              { name: 'name',     label: 'Tên',             type: 'text',     required: true },
              { name: 'phone',    label: 'Số điện thoại',   type: 'tel',      required: true },
              { name: 'email',    label: 'Email',            type: 'email' },
              { name: 'role',     label: 'Tôi là',           type: 'radio',    options: ['Phụ huynh tìm trường', 'Giáo viên / chuyên gia ABA', 'Chủ trường muốn tích hợp', 'Nhà đầu tư'] },
              { name: 'location', label: 'Tỉnh/Thành phố',  type: 'text',     placeholder: 'TP.HCM' },
              { name: 'note',     label: 'Mô tả nhu cầu',   type: 'textarea', placeholder: 'Cho chúng tôi biết thêm...' },
            ]}
          />
        </div>
      </div>
    </>
  )
}
