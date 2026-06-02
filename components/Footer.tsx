import Link from 'next/link'

const col1 = [
  { href: '/ai4autism',     label: 'AI4Autism Platform' },
  { href: '/job4autism',    label: 'Job4Autism' },
  { href: '/aquaponic',     label: 'Aquaponic & Pet Therapy' },
  { href: '/alpha-schools', label: 'Alpha Schools' },
  { href: '/nbai',          label: 'NBAI' },
]
const col2 = [
  { href: '/mua-sach',  label: 'Mua Sách' },
  { href: '/khoa-hoc',  label: 'Khóa Học' },
  { href: '/gallery',   label: 'Art Gallery' },
  { href: '/dang-ky',   label: 'Tư Vấn Miễn Phí' },
]
const col3 = [
  { href: 'mailto:rachelnguyen.workaholic@gmail.com', label: 'Email liên hệ' },
  { href: '/dang-ky',   label: 'Đăng ký tư vấn' },
  { href: '/admin',     label: 'Admin Panel' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A2540] text-white">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-black text-xl mb-3 text-white">
              AI4<span className="text-[#4A90D9]">Autism</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Hệ sinh thái công nghệ nhân văn tiên phong — kết hợp AI và giáo dục đặc biệt để hỗ trợ trẻ tự kỷ tại Việt Nam.
            </p>
            <div className="flex gap-1.5 flex-wrap">
              {['NBAI', 'AI4Autism', 'Job4Autism'].map((t) => (
                <span key={t} className="bg-white/8 text-slate-400 text-[11px] px-2 py-0.5 rounded-md">{t}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">Hệ Sinh Thái</h4>
            <ul className="space-y-2.5">
              {col1.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">Sản Phẩm</h4>
            <ul className="space-y-2.5">
              {col2.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">Liên Hệ</h4>
            <ul className="space-y-2.5">
              {col3.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© 2026 NBAI · AI4Autism · Job4Autism. Biên soạn: Lê Dương Lâm.</p>
          <p>Domain: <span className="text-sky-400">ai4autism.vn</span> · Deploy: Vercel</p>
        </div>
      </div>
    </footer>
  )
}
