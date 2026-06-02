import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Đăng Ký Tư Vấn — AI4Autism',
  description: 'Đăng ký nhận tư vấn miễn phí từ chuyên gia AI4Autism — tìm gói học phù hợp với con bạn.',
}

export default function DangKyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white py-16 px-5">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full mb-4">
            TƯ VẤN MIỄN PHÍ
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A2540] mb-3">Đăng Ký Tư Vấn</h1>
          <p className="text-slate-500">Chuyên gia AI4Autism sẽ liên hệ bạn trong vòng 24 giờ để tư vấn gói học phù hợp nhất.</p>
        </div>

        <LeadForm
          tab="ai4autism"
          tag="general-registration"
          title="Thông tin đăng ký"
          cta="Gửi đăng ký →"
          accentColor="#4A90D9"
          fields={[
            { name: 'name',     label: 'Tên phụ huynh', type: 'text',  required: true },
            { name: 'phone',    label: 'Số điện thoại', type: 'tel',   required: true },
            { name: 'email',    label: 'Email',          type: 'email' },
            { name: 'child_age', label: 'Tuổi của con', type: 'select', options: ['Dưới 3 tuổi', '3–6 tuổi', '6–11 tuổi', '11–15 tuổi', '15+ tuổi'] },
            {
              name: 'interest',
              label: 'Quan tâm đến',
              type: 'checkbox',
              options: ['AI4Autism Platform', 'Job4Autism', 'Aquaponic & Pet Therapy', 'Alpha Schools', 'NBAI', 'Mua sách'],
            },
            { name: 'note', label: 'Ghi chú thêm', type: 'textarea', placeholder: 'Tình trạng hiện tại của con, câu hỏi muốn hỏi...' },
          ]}
        />
      </div>
    </div>
  )
}
