'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const tabs = [
  { href: '/',              label: 'Trang Chủ'    },
  { href: '/nbai',          label: 'NBAI'          },
  { href: '/ai4autism',     label: 'AI4Autism'     },
  { href: '/job4autism',    label: 'Job4Autism'    },
  { href: '/aquaponic',     label: 'Aquaponic'     },
  { href: '/alpha-schools', label: 'Alpha Schools' },
  { href: '/mua-sach',      label: 'Mua Sách'      },
  { href: '/khoa-hoc',      label: 'Khóa Học'      },
  { href: '/gallery',       label: 'Gallery'        },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center h-14 gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-100 relative flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="NBAI"
              width={32}
              height={32}
              className="object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          </div>
          <span className="font-bold text-[17px] text-slate-900">
            AI4<span className="text-sky-500">Autism</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-1 overflow-x-auto">
          {tabs.map(({ href, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap transition-colors
                  ${active
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <Link
          href="/dang-ky"
          className="ml-auto hidden lg:block bg-sky-500 hover:bg-sky-600 text-white text-[13px] font-semibold px-4 py-1.5 rounded-lg transition-colors shrink-0"
        >
          Đăng Ký
        </Link>

        <button
          className="lg:hidden ml-auto text-slate-600"
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-0.5">
          {tabs.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${pathname === href ? 'bg-slate-100 text-slate-900' : 'text-slate-600'}`}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2">
            <Link href="/dang-ky" onClick={() => setOpen(false)} className="block text-center bg-sky-500 text-white font-semibold py-2 rounded-lg text-sm">
              Đăng Ký
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
