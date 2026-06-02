import TabHero from '@/components/TabHero'
import { ArticleCard, type Article } from '@/components/ArticleCard'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aquaponic & Pet Therapy — Nông Nghiệp Trị Liệu Cho Trẻ Tự Kỷ',
  description: 'Hệ thống Aquaponic kết hợp IoT sensor và Pet Therapy — liệu pháp tự nhiên phát triển kỹ năng cảm giác cho trẻ tự kỷ. Lắp đặt tại nhà hoặc trường học.',
}

const articles: Article[] = [
  {
    bgColor: '#27ae60',
    tags: [{ label: 'Aquaponic', bg: '#e8f8f0', color: '#1a6e3c' }, { label: 'Trị liệu', bg: '#EAFAF1', color: '#1a9e50' }],
    title: 'Aquaponic Trị Liệu Cho Trẻ Tự Kỷ',
    excerpt: 'Hệ thống nuôi cá + trồng rau thủy canh kết hợp tạo môi trường trị liệu tự nhiên — giúp trẻ phát triển kỹ năng cảm giác, tập trung và trách nhiệm.',
    date: '25/05/2026',
    content: `<p>Aquaponics là hệ thống nuôi cá kết hợp trồng rau thủy canh — chất thải của cá là dinh dưỡng cho cây, cây lọc nước sạch cho cá.</p>
<h2>Lợi ích cho trẻ tự kỷ</h2>
<ul>
<li><strong>Kỹ năng cảm giác:</strong> Tiếp xúc với nước, cây, cá — kích thích giác quan theo cách tự nhiên</li>
<li><strong>Trách nhiệm:</strong> Chăm sóc sinh vật sống — tạo cảm giác có mục đích</li>
<li><strong>Tập trung:</strong> Quan sát chu trình sinh trưởng của cá và cây</li>
<li><strong>Giảm lo âu:</strong> Tiếp xúc thiên nhiên có tác dụng giảm cortisol</li>
</ul>`,
  },
  {
    bgColor: '#4A90D9',
    tags: [{ label: 'IoT', bg: '#EBF5FB', color: '#1a6ebb' }, { label: 'Smart Farm', bg: '#EAFAF1', color: '#1a9e50' }],
    title: 'IoT Smart Farm — Giám Sát Từ Xa',
    excerpt: 'Sensor IoT theo dõi nhiệt độ nước, pH, hàm lượng oxy 24/7 — cảnh báo real-time qua app điện thoại. Trẻ học quản lý dữ liệu thực tế.',
    date: '28/05/2026',
  },
  {
    bgColor: '#FF6B6B',
    tags: [{ label: 'Pet Therapy', bg: '#FFF0F0', color: '#c0392b' }, { label: 'Trị liệu', bg: '#EAFAF1', color: '#1a9e50' }],
    title: 'Pet Therapy — Liệu Pháp Động Vật',
    excerpt: 'Tương tác với cá, thỏ, chó nghiệp vụ được huấn luyện — giảm lo âu, tăng kỹ năng giao tiếp phi ngôn ngữ cho trẻ tự kỷ.',
    date: '30/05/2026',
  },
  {
    bgColor: '#9B59B6',
    tags: [{ label: 'Trường học', bg: '#F5EEF8', color: '#7d3c98' }, { label: 'Aquaponic', bg: '#e8f8f0', color: '#1a6e3c' }],
    title: 'Mô Hình Aquaponic Trong Trường Chuyên Biệt',
    excerpt: 'Khu vườn Aquaponic 20m² tích hợp vào trường chuyên biệt — vừa là môi trường trị liệu vừa là lớp học kỹ năng nghề nghiệp cho học sinh THCS.',
    date: '01/06/2026',
  },
]

const products = [
  { title: 'Bộ kit Aquaponic Mini',           desc: 'Dành cho gia đình — không gian 2–5m². Bể 200L + giá thể + hạt giống + hướng dẫn lắp đặt. Thời gian setup: 2 giờ.', tag: 'Gia đình',   color: '#27ae60' },
  { title: 'Bộ kit Aquaponic Trường học',      desc: 'Dành cho trường/trung tâm — không gian 10–50m². Hệ thống IoT tích hợp, dashboard theo dõi, đào tạo vận hành.', tag: 'Trường học',  color: '#4A90D9' },
  { title: 'Dịch vụ Tư vấn & Lắp đặt',        desc: 'Đến tận nơi đánh giá mặt bằng, thiết kế hệ thống phù hợp, lắp đặt và hướng dẫn vận hành trong 1 ngày.', tag: 'Dịch vụ',   color: '#FF6B6B' },
  { title: 'Khóa học Quản lý Aquaponic IoT',   desc: 'Học quản lý hệ thống Aquaponic bằng app điện thoại — đọc sensor, cảnh báo, tối ưu. Phù hợp cho trẻ 11–15 tuổi.', tag: 'Khóa học',  color: '#9B59B6' },
]

export default function AquaponicPage() {
  return (
    <>
      <TabHero
        badge="Nông Nghiệp Trị Liệu"
        title="Aquaponic & Pet Therapy"
        subtitle="Liệu pháp tự nhiên kết hợp Aquaponics, Smart Farm và IoT — phát triển kỹ năng cảm giác và hướng nghiệp cho trẻ tự kỷ"
        gradient="linear-gradient(135deg, #0d3b1e, #27ae60)"
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-xl font-bold text-slate-900 mb-5">Bài Viết & Nghiên Cứu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {articles.map((a) => <ArticleCard key={a.title} article={a} />)}
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-5">Sản Phẩm & Dịch Vụ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {products.map((p) => (
            <div key={p.title} className="bg-white rounded-xl p-5 border border-slate-200" style={{ borderLeft: `4px solid ${p.color}` }}>
              <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded mb-2" style={{ background: `${p.color}18`, color: p.color }}>{p.tag}</span>
              <h3 className="font-semibold text-slate-900 mb-1.5">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-lg mx-auto">
          <LeadForm
            tab="aquaponic"
            tag="aquaponic-install-inquiry"
            title="Tư vấn lắp đặt Aquaponic"
            subtitle="Nhận báo giá miễn phí — chuyên gia liên hệ trong 24 giờ"
            cta="Nhận báo giá miễn phí"
            accentColor="#27ae60"
            fields={[
              { name: 'name',     label: 'Tên',                    type: 'text',     required: true },
              { name: 'phone',    label: 'Số điện thoại',          type: 'tel',      required: true },
              { name: 'email',    label: 'Email',                   type: 'email' },
              { name: 'type',     label: 'Loại khách hàng',        type: 'radio',    options: ['Gia đình', 'Trường học', 'Trung tâm'] },
              { name: 'area',     label: 'Diện tích mặt bằng',     type: 'radio',    options: ['Dưới 5m²', '5–20m²', 'Trên 20m²'] },
              { name: 'location', label: 'Tỉnh/Thành phố',         type: 'text',     placeholder: 'TP.HCM' },
              { name: 'note',     label: 'Ghi chú thêm',           type: 'textarea', placeholder: 'Mô tả thêm nhu cầu...' },
            ]}
          />
        </div>
      </div>
    </>
  )
}
