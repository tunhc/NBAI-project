import Link from 'next/link'
import {
  Bot, Briefcase, Leaf, School, Globe, BookOpen,
  Brain, Video, Target, Rocket,
  Palette, Mic, Film, Cpu, Database,
  Heart, ArrowRight,
} from 'lucide-react'

const ecosystems = [
  { href: '/ai4autism',     Icon: Bot,      badge: 'AI4Autism',     borderColor: '#4A90D9', iconBg: '#EBF5FB', iconColor: '#4A90D9', badgeBg: '#EBF5FB', badgeColor: '#1a6ebb', title: 'Nền Tảng Video Modeling AI',       desc: 'AI tự động chọn 3–5 video phù hợp nhất cho từng trẻ mỗi ngày dựa trên hồ sơ DSM-5.' },
  { href: '/job4autism',    Icon: Briefcase,badge: 'Job4Autism',     borderColor: '#2ECC71', iconBg: '#EAFAF1', iconColor: '#2ECC71', badgeBg: '#EAFAF1', badgeColor: '#1a9e50', title: '25 Remote Jobs Theo Lộ Trình',     desc: 'Từ thiết kế flashcard ABA đến Founder AI Startup — 4 giai đoạn phát triển.' },
  { href: '/aquaponic',     Icon: Leaf,     badge: 'Aquaponic',      borderColor: '#27ae60', iconBg: '#e8f8f0', iconColor: '#27ae60', badgeBg: '#e8f8f0', badgeColor: '#1a6e3c', title: 'Nông Nghiệp Trị Liệu',             desc: 'Aquaponics, Smart Farm và IoT — liệu pháp tự nhiên cho trẻ THCS.' },
  { href: '/alpha-schools', Icon: School,   badge: 'Alpha Schools',  borderColor: '#9B59B6', iconBg: '#F5EEF8', iconColor: '#9B59B6', badgeBg: '#F5EEF8', badgeColor: '#7d3c98', title: 'Mạng Lưới 100 Trường Chuyên Biệt', desc: 'Trường chuyên biệt & hòa nhập hỗ trợ bởi AI Agent, tự động hóa IEP.' },
  { href: '/nbai',          Icon: Globe,    badge: 'NBAI',           borderColor: '#FF6B6B', iconBg: '#FFF0F0', iconColor: '#FF6B6B', badgeBg: '#FFF0F0', badgeColor: '#c0392b', title: '100 Công Ty AI Tự Kỷ',            desc: 'Doanh nghiệp 1 người tự kỷ — 90% Hybrid Teams AI, thu nhập bền vững.' },
  { href: '/mua-sach',      Icon: BookOpen, badge: 'Học Liệu',       borderColor: '#FFD93D', iconBg: '#FFFDE7', iconColor: '#b8860b', badgeBg: '#FFFDE7', badgeColor: '#b8860b', title: 'Sách & Khóa Học PWA',             desc: 'Học liệu can thiệp sớm 0–3 tuổi đến Video Modeling và VST.' },
]

const timeline = [
  { Icon: Heart,    label: 'Can Thiệp Sớm',    age: '0–3 tuổi',   bg: '#EBF5FB', color: '#4A90D9' },
  { Icon: Palette,  label: 'Tiền Tiểu Học',    age: '3–6 tuổi',   bg: '#FFF0F0', color: '#FF6B6B' },
  { Icon: Video,    label: 'Tiểu Học',          age: '6–11 tuổi',  bg: '#EAFAF1', color: '#2ECC71' },
  { Icon: Leaf,     label: 'THCS + Aquaponic',  age: '11–15 tuổi', bg: '#F5EEF8', color: '#9B59B6' },
  { Icon: Cpu,      label: 'THPT + AI Jobs',    age: '15–18 tuổi', bg: '#FFFDE7', color: '#b8860b' },
  { Icon: Rocket,   label: 'Sự Nghiệp',         age: '18+ tuổi',   bg: '#EBF5FB', color: '#4A90D9' },
]

const features = [
  { Icon: Brain,   title: 'AI Cá Nhân Hóa',      desc: 'Phân tích hồ sơ DSM-5 và tự chọn nội dung phù hợp nhất cho từng trẻ mỗi ngày.' },
  { Icon: Heart,   title: 'Đồng Hành Gia Đình',  desc: 'VST "Rô" hướng dẫn phụ huynh can thiệp tại nhà — không cần chuyên môn.' },
  { Icon: Target,  title: '31 Kỹ Năng Theo Dõi', desc: 'Dashboard tiến độ phát triển trực quan — phụ huynh và giáo viên đồng bộ.' },
  { Icon: Video,   title: '20.000+ Video',        desc: 'Thư viện video phân loại theo tuổi, mức DSM-5, và kỹ năng cụ thể.' },
]

const jobs = [
  { Icon: Palette,  label: 'Flashcard ABA',     income: '3–6 tr',    color: '#2ECC71' },
  { Icon: Mic,      label: 'Audio Học Liệu',    income: '6–14 tr',   color: '#4A90D9' },
  { Icon: Film,     label: 'Phim Hoạt Hình 2D', income: '10–25 tr',  color: '#FF6B6B' },
  { Icon: Cpu,      label: 'No-Code Developer', income: '15–35 tr',  color: '#9B59B6' },
  { Icon: Database, label: 'AI Data Labeler',   income: '8–20 tr',   color: '#b8860b' },
  { Icon: Rocket,   label: 'AI Startup Founder', income: '30–100 tr', color: '#FF6B6B' },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#1B6CA8] to-[#2ECC71] text-white py-20 md:py-28 px-4">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#2ECC71]/10 blur-3xl" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center bg-white/15 border border-white/25 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            🌟 NBAI · AI4Autism · Job4Autism · 2026
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] mb-5 tracking-tight">
            Trao Quyền Cho<br />
            <span className="text-[#FFD93D]">Trẻ Tự Kỷ</span><br />
            Bằng Công Nghệ AI
          </h1>
          <p className="text-base md:text-lg opacity-85 max-w-lg mx-auto mb-8 leading-relaxed">
            Hệ sinh thái công nghệ nhân văn tiên phong — kết hợp AI, giáo dục đặc biệt và hướng nghiệp để mỗi trẻ tự kỷ sống trọn vẹn và tự lập.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/dang-ky" className="inline-flex items-center gap-2 bg-[#FFD93D] text-[#0A2540] font-bold px-6 py-3 rounded-xl hover:bg-amber-300 transition-colors text-sm">
              Đăng Ký Tư Vấn Miễn Phí <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
            <Link href="/ai4autism" className="inline-flex items-center bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors text-sm">
              Tìm Hiểu Thêm
            </Link>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-12 pt-10 border-t border-white/15">
            {[
              { num: '100',  label: 'Trường Đối Tác' },
              { num: '20K+', label: 'Video Học Liệu'  },
              { num: '25',   label: 'Remote Jobs'     },
              { num: '31',   label: 'Kỹ Năng'         },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-[#FFD93D]">{s.num}</div>
                <div className="text-[11px] opacity-70 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THỰC TRẠNG ── */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block bg-rose-50 text-rose-600 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-3">Thực Trạng Việt Nam</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mb-2">Tại Sao AI4Autism Cần Tồn Tại?</h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">Hệ thống giáo dục đặc biệt đang đứt gãy ở mọi giai đoạn — từ sàng lọc đến hướng nghiệp</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { num: '~1%', label: 'Tỷ lệ mắc ASD toàn cầu', desc: 'Khoảng 200.000+ trẻ tự kỷ tại Việt Nam — con số thực tế cao hơn do tỷ lệ chẩn đoán thấp.', color: '#4A90D9' },
              { num: '<5%', label: 'Được can thiệp trước 3 tuổi', desc: '95% trẻ bỏ lỡ "cửa sổ vàng" 0–3 tuổi — giai đoạn não bộ dẻo nhất, can thiệp hiệu quả nhất.', color: '#FF6B6B' },
              { num: '99%', label: 'Người tự kỷ trưởng thành thất nghiệp', desc: 'Hệ quả của 18 năm thiếu hỗ trợ — không kỹ năng nghề, không bằng chứng nhận, không được tiếp nhận.', color: '#9B59B6' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl p-5 border border-slate-100 shadow-sm" style={{ borderTop: `3px solid ${s.color}` }}>
                <div className="text-4xl font-black mb-1" style={{ color: s.color }}>{s.num}</div>
                <div className="font-bold text-slate-900 text-sm mb-1.5">{s.label}</div>
                <div className="text-slate-500 text-xs leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-5">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Vòng lặp đứt gãy — Hệ thống hiện tại</div>
            <div className="flex items-start overflow-x-auto pb-1">
              {[
                { label: 'Sàng lọc Y tế',  sub: 'Không bắt buộc', bad: 'THIẾU',          last: false },
                { label: 'Can thiệp sớm',   sub: 'Phủ sóng thấp',  bad: 'QUÁ THẤP',       last: false },
                { label: 'Hòa nhập',        sub: 'Không IEP',       bad: 'THIẾU NỀN',      last: false },
                { label: 'Hướng nghiệp',    sub: 'Gần như không có', bad: 'KHÔNG TỒN TẠI', last: false },
                { label: '99% Thất nghiệp', sub: 'Kết cục tất yếu', bad: 'KẾT CỤC',        last: true  },
              ].map((node, i) => (
                <div key={i} className="flex items-center shrink-0">
                  <div className={`text-center px-3 py-2.5 rounded-xl border min-w-[100px] ${node.last ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-200'}`}>
                    <span className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded mb-1 ${node.last ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600'}`}>
                      {node.bad}
                    </span>
                    <div className={`font-semibold text-[11px] mb-0.5 ${node.last ? 'text-rose-600' : 'text-slate-800'}`}>{node.label}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{node.sub}</div>
                  </div>
                  {!node.last && <div className="text-rose-400 px-1.5 text-sm font-bold shrink-0">→</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-center">
            <p className="text-slate-700 text-sm leading-relaxed">
              <strong className="text-[#0A2540]">AI4Autism</strong> xây dựng hệ sinh thái đóng vòng lặp này — kết nối từng giai đoạn bằng AI, dữ liệu phản hồi và chuẩn đánh giá rõ ràng.
            </p>
          </div>
        </div>
      </section>

      {/* ── ECOSYSTEM CARDS ── */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-3">Hệ Sinh Thái</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mb-2">Chúng Tôi Xây Gì?</h2>
            <p className="text-slate-500 text-sm">Từ can thiệp sớm đến hướng nghiệp — một hành trình trọn đời cho trẻ tự kỷ</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ecosystems.map((e) => (
              <Link key={e.href} href={e.href}
                className="group bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
                style={{ borderTop: `3px solid ${e.borderColor}` }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: e.iconBg }}>
                  <e.Icon size={20} style={{ color: e.iconColor }} strokeWidth={2} />
                </div>
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2 self-start uppercase tracking-wide" style={{ background: e.badgeBg, color: e.badgeColor }}>
                  {e.badge}
                </span>
                <h3 className="font-extrabold text-[#0A2540] text-sm leading-snug mb-1.5 group-hover:text-sky-600 transition-colors">{e.title}</h3>
                <p className="text-slate-500 text-[13px] leading-relaxed flex-1">{e.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-[12px] font-semibold" style={{ color: e.iconColor }}>
                  Xem chi tiết <ArrowRight size={13} strokeWidth={2.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY AI4AUTISM ── */}
      <section className="bg-[#0A2540] py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-white/10 text-white/70 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-3">Công Nghệ</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Tại Sao AI4Autism?</h2>
            <p className="text-white/55 text-sm">AI phục vụ con người — khuếch đại tác động, không thay thế chuyên gia</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="bg-white/8 border border-white/10 rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center mb-3">
                  <f.Icon size={20} className="text-sky-400" strokeWidth={2} />
                </div>
                <h3 className="font-bold text-white text-sm mb-1.5">{f.title}</h3>
                <p className="text-white/50 text-[13px] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-sky-50 text-sky-600 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-3">Lộ Trình</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mb-2">Hành Trình Cùng Trẻ</h2>
            <p className="text-slate-500 text-sm">Hệ sinh thái đồng hành từ 0 tuổi đến sự nghiệp</p>
          </div>

          {/* Mobile vertical */}
          <div className="flex flex-col gap-3 sm:hidden">
            {timeline.map((step) => (
              <div key={step.label} className="flex items-center gap-4 bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: step.bg }}>
                  <step.Icon size={18} style={{ color: step.color }} strokeWidth={2} />
                </div>
                <div>
                  <div className="font-bold text-[#0A2540] text-sm">{step.label}</div>
                  <div className="text-xs text-slate-400">{step.age}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop horizontal */}
          <div className="hidden sm:flex items-start">
            {timeline.map((step, i) => (
              <div key={step.label} className="flex-1 flex flex-col items-center text-center relative px-1">
                {i < timeline.length - 1 && (
                  <div className="absolute top-[22px] left-[calc(50%+22px)] right-0 h-px bg-slate-200" />
                )}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3 relative z-10 border-2 border-white shadow-sm" style={{ background: step.bg }}>
                  <step.Icon size={19} style={{ color: step.color }} strokeWidth={2} />
                </div>
                <div className="text-[11px] font-bold text-[#0A2540] leading-tight">{step.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{step.age}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOB PREVIEW ── */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-3">Job4Autism</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mb-2">Nghề Remote Cho Người Tự Kỷ</h2>
            <p className="text-slate-500 text-sm">25 vị trí việc làm từ xa — thu nhập 3 đến 100 triệu VNĐ/tháng</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {jobs.map((j) => (
              <div key={j.label} className="bg-white rounded-xl p-4 border border-slate-100 text-center shadow-sm">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2.5" style={{ background: `${j.color}18` }}>
                  <j.Icon size={18} style={{ color: j.color }} strokeWidth={2} />
                </div>
                <div className="text-[12px] font-bold text-[#0A2540] leading-tight mb-1.5">{j.label}</div>
                <div className="text-[11px] font-bold text-emerald-600">{j.income}tr/tháng</div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/job4autism" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm">
              Xem tất cả 25 Remote Jobs <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-gradient-to-r from-[#4A90D9] to-[#9B59B6] py-16 px-4">
        <div className="max-w-xl mx-auto text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Bắt Đầu Hành Trình Hôm Nay</h2>
          <p className="opacity-80 mb-7 text-sm leading-relaxed">
            Đăng ký nhận tư vấn miễn phí — chuyên gia AI4Autism sẽ giúp bạn tìm gói học phù hợp nhất với con.
          </p>
          <Link href="/dang-ky" className="inline-flex items-center gap-2 bg-[#FFD93D] text-[#0A2540] font-bold px-8 py-3.5 rounded-xl hover:bg-amber-300 transition-colors text-sm">
            Đăng Ký Tư Vấn Miễn Phí <ArrowRight size={15} strokeWidth={2.5} />
          </Link>
        </div>
      </section>

    </div>
  )
}
