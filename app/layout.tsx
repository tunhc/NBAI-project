import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-be-vietnam',
})

export const metadata: Metadata = {
  title: 'AI4Autism — Hệ Sinh Thái Chăm Sóc & Phát Triển Trẻ Tự Kỷ',
  description:
    'AI4Autism là hệ sinh thái công nghệ nhân văn tiên phong, kết hợp AI và giáo dục đặc biệt để hỗ trợ trẻ tự kỷ và gia đình tại Việt Nam.',
  keywords: ['tự kỷ', 'autism', 'AI', 'giáo dục đặc biệt', 'video modeling', 'VST', 'NBAI'],
  authors: [{ name: 'NBAI · AI4Autism' }],
  openGraph: {
    title: 'AI4Autism — Hệ Sinh Thái Hỗ Trợ Trẻ Tự Kỷ Việt Nam',
    description: 'Nền tảng công nghệ AI kết hợp giáo dục đặc biệt cho trẻ tự kỷ',
    url: 'https://ai4autism.vn',
    siteName: 'AI4Autism',
    locale: 'vi_VN',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="font-[family-name:var(--font-be-vietnam)] min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
