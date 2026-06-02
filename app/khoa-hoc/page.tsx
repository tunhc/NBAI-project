import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Star, CheckCircle, Bell, Lock, ArrowRight, BookOpen, Video, Smartphone, Brain, Leaf, Briefcase } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Khóa Học — AI4Autism | Học Liệu Can Thiệp Sớm',
  description: 'Các khóa học online dành cho phụ huynh, giáo viên và chuyên gia — từ can thiệp sớm đến Video Modeling và VST.',
}

const categories = ['Tất cả', 'Phụ huynh', 'Giáo viên', 'Hướng nghiệp', 'Sắp ra mắt']

const courses = [
  {
    id: 1,
    status: 'available',
    Icon: Brain,
    iconColor: '#4A90D9',
    iconBg: '#EBF5FB',
    badge: 'Phụ huynh',
    badgeBg: '#EBF5FB', badgeColor: '#4A90D9',
    title: 'Can Thiệp Sớm 0–3 Tuổi Tại Nhà',
    desc: 'Khóa học thực hành cho phụ huynh — không cần chuyên môn. VST "Rô" hướng dẫn từng bước.',
    features: ['12 module thực hành', 'Video minh họa từng bước', 'Q&A với chuyên gia', 'Chứng chỉ hoàn thành'],
    duration: '6 tuần',
    students: 234,
    rating: 4.9,
    price: 'Liên hệ',
    borderColor: '#4A90D9',
  },
  {
    id: 2,
    status: 'available',
    Icon: Video,
    iconColor: '#2ECC71',
    iconBg: '#EAFAF1',
    badge: 'Phụ huynh',
    badgeBg: '#EAFAF1', badgeColor: '#1a9e50',
    title: 'Video Modeling Cơ Bản',
    desc: 'Hiểu và áp dụng phương pháp Video Modeling tại nhà — lựa chọn video, hướng dẫn xem cùng con.',
    features: ['8 module', 'Thư viện 500+ video mẫu', 'Hồ sơ DSM-5 cá nhân hóa', 'App theo dõi tiến độ'],
    duration: '4 tuần',
    students: 189,
    rating: 4.8,
    price: 'Liên hệ',
    borderColor: '#2ECC71',
  },
  {
    id: 3,
    status: 'available',
    Icon: Smartphone,
    iconColor: '#9B59B6',
    iconBg: '#F5EEF8',
    badge: 'Giáo viên',
    badgeBg: '#F5EEF8', badgeColor: '#9B59B6',
    title: 'Thiết Kế IEP Bằng AI',
    desc: 'Giáo viên học cách sử dụng AI Architect Agent để tạo Chương trình Giáo dục Cá nhân (IEP) hiệu quả.',
    features: ['10 module chuyên sâu', 'Template IEP chuẩn', 'Công cụ AI hỗ trợ', 'Cộng đồng giáo viên'],
    duration: '5 tuần',
    students: 87,
    rating: 4.9,
    price: 'Liên hệ',
    borderColor: '#9B59B6',
  },
  {
    id: 4,
    status: 'coming',
    Icon: Briefcase,
    iconColor: '#FF6B6B',
    iconBg: '#FFF0F0',
    badge: 'Hướng nghiệp',
    badgeBg: '#FFF0F0', badgeColor: '#c0392b',
    title: 'AI Prompt Engineer — Lộ Trình Từ 0',
    desc: 'Dành cho người tự kỷ 15+ tuổi muốn học nghề Prompt Engineering — từ cơ bản đến có thu nhập.',
    features: ['16 module thực hành', 'Project thật với khách hàng', 'Kết nối Job4Autism', 'Thu nhập 12–30 tr/tháng'],
    duration: '8 tuần',
    students: 0,
    rating: 0,
    price: 'Sắp ra mắt',
    borderColor: '#FF6B6B',
  },
  {
    id: 5,
    status: 'coming',
    Icon: Leaf,
    iconColor: '#27ae60',
    iconBg: '#e8f8f0',
    badge: 'Hướng nghiệp',
    badgeBg: '#e8f8f0', badgeColor: '#1a6e3c',
    title: 'Quản Lý Aquaponic IoT Từ Xa',
    desc: 'Học quản lý hệ thống Aquaponic qua app — đọc sensor, cảnh báo, tối ưu. Phù hợp trẻ 11–15 tuổi.',
    features: ['Thực hành với hệ thống thật', 'IoT Dashboard', 'Chứng chỉ nghề', 'Kết nối Job3.x'],
    duration: '6 tuần',
    students: 0,
    rating: 0,
    price: 'Sắp ra mắt',
    borderColor: '#27ae60',
  },
  {
    id: 6,
    status: 'coming',
    Icon: BookOpen,
    iconColor: '#b8860b',
    iconBg: '#FFFDE7',
    badge: 'Phụ huynh',
    badgeBg: '#FFFDE7', badgeColor: '#b8860b',
    title: 'Đại Học Gia Đình — Bố Mẹ Là Chuyên Gia',
    desc: 'Khóa học toàn diện dành cho phụ huynh — từ hiểu tự kỷ đến can thiệp chuyên sâu tại nhà.',
    features: ['24 module toàn diện', 'Cộng đồng phụ huynh', 'Tư vấn 1-1 hàng tháng', 'Lifetime access'],
    duration: '12 tuần',
    students: 0,
    rating: 0,
    price: 'Sắp ra mắt',
    borderColor: '#b8860b',
  },
]

export default function KhoaHocPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A2540] to-[#4a1a72] text-white py-16 px-5 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-white/20 border border-white/25 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5">
            Khóa Học Online
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-4">Học Liệu Chuyên Sâu</h1>
          <p className="text-white/80 text-sm leading-relaxed">
            Dành cho phụ huynh, giáo viên và người tự kỷ — từ can thiệp sớm đến hướng nghiệp
          </p>
          <div className="flex gap-6 justify-center mt-8">
            <div><div className="text-3xl font-black text-[#FFD93D]">6</div><div className="text-xs opacity-70">Khóa học</div></div>
            <div><div className="text-3xl font-black text-[#FFD93D]">510+</div><div className="text-xs opacity-70">Học viên</div></div>
            <div><div className="text-3xl font-black text-[#FFD93D]">4.9★</div><div className="text-xs opacity-70">Đánh giá</div></div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-6 py-12">
        {/* Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((c) => (
            <button
              key={c}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors cursor-pointer
                ${c === 'Tất cả' ? 'bg-[#0A2540] text-white border-[#0A2540]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-all hover:shadow-md hover:-translate-y-0.5 ${course.status === 'coming' ? 'opacity-85' : ''}`}
              style={{ borderTop: `3px solid ${course.borderColor}` }}
            >
              {/* Header */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: course.iconBg }}>
                    <course.Icon size={22} style={{ color: course.iconColor }} strokeWidth={2} />
                  </div>
                  {course.status === 'coming' ? (
                    <span className="bg-amber-100 text-amber-700 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Lock size={10} />
                      Sắp ra mắt
                    </span>
                  ) : (
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={13} fill="currentColor" strokeWidth={0} />
                      <span className="text-xs font-bold text-slate-700">{course.rating}</span>
                      <span className="text-xs text-slate-400">({course.students})</span>
                    </div>
                  )}
                </div>

                <span
                  className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2.5 uppercase tracking-wide"
                  style={{ background: course.badgeBg, color: course.badgeColor }}
                >
                  {course.badge}
                </span>

                <h3 className="font-extrabold text-[#0A2540] text-[15px] leading-snug mb-2">{course.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{course.desc}</p>

                <ul className="space-y-1.5">
                  {course.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle size={14} className="text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="p-5 border-t border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                  {course.students > 0 && <span className="flex items-center gap-1"><Users size={12} /> {course.students} học viên</span>}
                </div>

                {course.status === 'available' ? (
                  <Link
                    href="/dang-ky"
                    className="flex items-center justify-center gap-2 text-white font-bold py-2.5 rounded-xl transition-colors text-sm"
                    style={{ background: course.borderColor }}
                  >
                    Đăng ký ngay <ArrowRight size={14} strokeWidth={2.5} />
                  </Link>
                ) : (
                  <button className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-600 font-bold py-2.5 rounded-xl text-sm hover:bg-slate-200 transition-colors cursor-pointer">
                    <Bell size={14} strokeWidth={2.5} />
                    Nhận thông báo khi mở
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-sky-50 to-indigo-50 rounded-2xl p-8 text-center border border-sky-100">
          <h3 className="text-xl font-extrabold text-[#0A2540] mb-2">Không biết chọn khóa học nào?</h3>
          <p className="text-slate-500 text-sm mb-5">Chuyên gia tư vấn miễn phí — giúp bạn tìm đúng lộ trình phù hợp với con.</p>
          <Link
            href="/dang-ky"
            className="inline-flex items-center gap-2 bg-[#4A90D9] text-white font-bold px-6 py-3 rounded-xl hover:bg-sky-600 transition-colors text-sm"
          >
            Tư vấn miễn phí <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </>
  )
}
