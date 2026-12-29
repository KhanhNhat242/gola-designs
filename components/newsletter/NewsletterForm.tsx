'use client'

import { App } from 'antd'
import { useState, type FormEvent } from 'react'
import Icon from '@/components/ui/Icon'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^(0|\+84)\d{9}$/

/** F-06: đăng ký nhận tin — demo, chưa nối backend. */
export default function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'blush' }) {
  const { message } = App.useApp()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const em = email.trim()
    const ph = phone.replace(/[\s.]/g, '')
    if (!em) return setError('Vui lòng nhập email của nàng.')
    if (!EMAIL_RE.test(em)) return setError('Email chưa đúng định dạng, ví dụ: ten@gmail.com')
    if (ph && !PHONE_RE.test(ph)) return setError('Số điện thoại chưa đúng (10 số, bắt đầu bằng 0).')
    setError(null)
    // TODO(F-06): nối backend/CRM thật — hiện chỉ lưu giả lập trên trình duyệt
    try {
      const list: unknown = JSON.parse(window.localStorage.getItem('gola-newsletter') ?? '[]')
      const next = [...(Array.isArray(list) ? list : []), { email: em, phone: ph || undefined }]
      window.localStorage.setItem('gola-newsletter', JSON.stringify(next))
    } catch {
      // bỏ qua lỗi lưu trữ
    }
    setDone(true)
    message.success('Đăng ký thành công! GOLA sẽ gửi tin BST mới cho nàng.')
  }

  if (done) {
    return (
      <div role="status" className="flex items-center justify-center gap-3 border border-ink/15 bg-white px-6 py-5 text-sm">
        <Icon name="check" size={20} />
        Cảm ơn nàng! Tin BST mới và khuyến mãi sẽ được gửi tới {email.trim()}.
      </div>
    )
  }

  // Viền ô nhập: field trên nền sáng, muted trên nền blush (REQUIREMENTS 3.5.1)
  const field = `h-12 w-full rounded-[2px] border ${tone === 'blush' ? 'border-muted' : 'border-field'} bg-white px-4 text-[0.9375rem] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none`

  return (
    <form onSubmit={onSubmit} noValidate className="w-full" aria-describedby={error ? 'newsletter-error' : undefined}>
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
        <label className="sr-only" htmlFor={`nl-email-${tone}`}>
          Email
        </label>
        <input
          id={`nl-email-${tone}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Email của nàng"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          className={field}
          required
        />
        <label className="sr-only" htmlFor={`nl-phone-${tone}`}>
          Số điện thoại (không bắt buộc)
        </label>
        <input
          id={`nl-phone-${tone}`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Số điện thoại (tuỳ chọn)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={field}
        />
        <button type="submit" className="btn btn-primary h-12 w-full md:w-auto">
          Đăng ký
        </button>
      </div>
      <p id="newsletter-error" role="alert" className="mt-2.5 min-h-5 text-left text-[0.8125rem] text-danger">
        {error}
      </p>
    </form>
  )
}
