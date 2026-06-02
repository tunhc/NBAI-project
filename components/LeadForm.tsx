'use client'
import { useState } from 'react'
import { submitLeadFormspree } from '@/lib/leads'
import type { TabType } from '@/lib/supabase'

interface Field {
  name: string
  label: string
  type: 'text' | 'tel' | 'email' | 'select' | 'checkbox' | 'radio' | 'textarea'
  required?: boolean
  options?: string[]
  placeholder?: string
}

interface LeadFormProps {
  tab: TabType
  tag: string
  title: string
  subtitle?: string
  cta: string
  fields: Field[]
  accentColor?: string
}

export default function LeadForm({
  tab, tag, title, subtitle, cta, fields, accentColor = '#4A90D9'
}: LeadFormProps) {
  const [form, setForm] = useState<Record<string, string | string[]>>({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await submitLeadFormspree({ tab, tag, ...form })
    setLoading(false)
    if (res.success) setDone(true)
    else setError(res.error ?? 'Có lỗi xảy ra')
  }

  const set = (name: string, value: string) => setForm((f) => ({ ...f, [name]: value }))
  const toggle = (name: string, value: string) =>
    setForm((f) => {
      const arr = (f[name] as string[] | undefined) ?? []
      return { ...f, [name]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] }
    })

  if (done) {
    return (
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-3">🎉</div>
        <h3 className="text-xl font-bold text-emerald-700 mb-2">Gửi thành công!</h3>
        <p className="text-emerald-600">Chúng tôi sẽ liên hệ bạn trong 24 giờ.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 md:p-8">
      <h3 className="text-2xl font-extrabold text-[#0A2540] mb-1">{title}</h3>
      {subtitle && <p className="text-slate-500 text-sm mb-6">{subtitle}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {f.label}{f.required && <span className="text-rose-500 ml-0.5">*</span>}
            </label>

            {f.type === 'text' || f.type === 'tel' || f.type === 'email' ? (
              <input
                type={f.type}
                required={f.required}
                placeholder={f.placeholder ?? ''}
                value={(form[f.name] as string) ?? ''}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors"
              />
            ) : f.type === 'select' ? (
              <select
                required={f.required}
                value={(form[f.name] as string) ?? ''}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors bg-white"
              >
                <option value="">-- Chọn --</option>
                {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === 'radio' ? (
              <div className="space-y-2">
                {f.options?.map((o) => (
                  <label key={o} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="radio"
                      name={f.name}
                      value={o}
                      checked={(form[f.name] as string) === o}
                      onChange={() => set(f.name, o)}
                      className="accent-sky-500 w-4 h-4"
                    />
                    <span className="text-sm text-slate-700">{o}</span>
                  </label>
                ))}
              </div>
            ) : f.type === 'checkbox' ? (
              <div className="space-y-2">
                {f.options?.map((o) => (
                  <label key={o} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={((form[f.name] as string[]) ?? []).includes(o)}
                      onChange={() => toggle(f.name, o)}
                      className="accent-sky-500 w-4 h-4"
                    />
                    <span className="text-sm text-slate-700">{o}</span>
                  </label>
                ))}
              </div>
            ) : f.type === 'textarea' ? (
              <textarea
                rows={3}
                placeholder={f.placeholder ?? ''}
                value={(form[f.name] as string) ?? ''}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors resize-none"
              />
            ) : null}
          </div>
        ))}

        {error && (
          <p className="text-rose-600 text-sm bg-rose-50 px-4 py-2 rounded-lg">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ background: `linear-gradient(135deg, ${accentColor}, #2ECC71)` }}
          className="w-full text-white font-bold py-4 rounded-xl text-sm transition-opacity hover:opacity-90 disabled:opacity-60 mt-2"
        >
          {loading ? 'Đang gửi...' : cta}
        </button>
      </form>
    </div>
  )
}
