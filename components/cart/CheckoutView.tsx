'use client'

import { Form, Input, Modal } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { policies, store } from '@/data/store'
import { cartStore, type CartLineDetail } from '@/lib/cart-store'
import { formatPrice } from '@/lib/format'
import { CartSummary, EmptyCart } from './CartView'
import { useCart } from './useCart'

type PaymentMethod = 'cod' | 'bank' | 'online'

interface CheckoutValues {
  fullName: string
  phone: string
  email?: string
  province: string
  address: string
  note?: string
}

interface PlacedOrder {
  code: string
  values: CheckoutValues
  method: PaymentMethod
  lines: CartLineDetail[]
  subtotal: number
  count: number
}

const METHODS: { value: PaymentMethod; title: string; desc: string; icon: 'bag' | 'sparkle' | 'check' }[] = [
  { value: 'cod', title: 'Thanh toán khi nhận hàng (COD)', desc: 'Trả tiền mặt cho nhân viên giao hàng.', icon: 'bag' },
  { value: 'bank', title: 'Chuyển khoản ngân hàng', desc: policies.bankTransfer.value, icon: 'check' },
  { value: 'online', title: 'Ví điện tử / cổng thanh toán online', desc: 'Mô phỏng bước thanh toán online — không thu tiền thật.', icon: 'sparkle' },
]

const METHOD_LABEL: Record<PaymentMethod, string> = {
  cod: 'Thanh toán khi nhận hàng (COD)',
  bank: 'Chuyển khoản ngân hàng',
  online: 'Ví điện tử / cổng online (mô phỏng)',
}

function DemoNote() {
  return (
    <div role="note" className="flex gap-3 rounded-[3px] border border-ink/15 bg-blush px-4 py-3.5 text-sm">
      <Icon name="sparkle" size={18} className="mt-0.5 shrink-0" />
      <p>
        <strong className="font-semibold">Bản demo – không thu tiền thật.</strong> Website chưa kết nối cổng thanh toán, không nhập thông tin thẻ và không gửi dữ liệu đi đâu.
      </p>
    </div>
  )
}

/** F-02: thanh toán mô phỏng. */
export default function CheckoutView() {
  const { details, subtotal, count } = useCart()
  const [form] = Form.useForm<CheckoutValues>()
  const [method, setMethod] = useState<PaymentMethod>('cod')
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)
  const [gateway, setGateway] = useState<{ open: boolean; values?: CheckoutValues }>({ open: false })
  const [gatewayMounted, setGatewayMounted] = useState(false)

  function place(values: CheckoutValues) {
    // TODO(F-02): nối cổng thanh toán / hệ thống đơn hàng thật
    const code = `GOLA-${Date.now().toString(36).toUpperCase().slice(-6)}`
    setPlaced({ code, values, method, lines: details, subtotal, count })
    cartStore.clear()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function onFinish(values: CheckoutValues) {
    if (method === 'online') {
      setGatewayMounted(true)
      setGateway({ open: true, values })
      return
    }
    place(values)
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-ink text-white">
            <Icon name="check" size={28} />
          </span>
          <p className="eyebrow mt-6">Mã đơn {placed.code}</p>
          <h2 className="heading-display mt-3 text-4xl md:text-5xl">Cảm ơn nàng đã đặt hàng!</h2>
          <p className="mx-auto mt-4 max-w-lg text-[0.9375rem] text-muted">
            GOLA sẽ gọi hoặc nhắn Zalo tới {placed.values.phone} để xác nhận đơn và phí giao hàng.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[3px] border border-line p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">Giao tới</h3>
            <p className="mt-3 text-sm leading-relaxed">
              {placed.values.fullName} · {placed.values.phone}
              <br />
              {placed.values.address}, {placed.values.province}
            </p>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.16em]">Thanh toán</h3>
            <p className="mt-2 text-sm">{METHOD_LABEL[placed.method]}</p>
          </div>
          <div className="rounded-[4px] border border-line bg-white p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">{placed.count} sản phẩm</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {placed.lines.map((l) => (
                <li key={`${l.slug}-${l.size}-${l.color}`} className="flex justify-between gap-3">
                  <span>
                    {l.product.name} · {l.size} × {l.quantity}
                  </span>
                  <span className="shrink-0 tabular-nums">{formatPrice(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between border-t border-line pt-3 font-medium">
              <span>Tạm tính</span>
              <span className="tabular-nums">{formatPrice(placed.subtotal)}</span>
            </p>
          </div>
        </div>
        <div className="mt-6">
          <DemoNote />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/san-pham" className="btn btn-primary">
            Tiếp tục mua sắm
          </Link>
          <a href={store.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Nhắn GOLA qua Zalo
          </a>
        </div>
      </div>
    )
  }

  if (details.length === 0) return <EmptyCart />

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <Form<CheckoutValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={onFinish}
        className="lg:col-span-7"
        size="large"
        scrollToFirstError
      >
        <fieldset>
          <legend className="mb-5 w-full border-0 font-serif text-2xl text-ink md:text-3xl">Thông tin người nhận</legend>
          <div className="grid gap-x-4 md:grid-cols-2">
            <Form.Item name="fullName" label="Họ và tên" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập họ tên người nhận.' }]}>
              <Input autoComplete="name" placeholder="Nguyễn Thị A" />
            </Form.Item>
            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[
                { required: true, message: 'Vui lòng nhập số điện thoại.' },
                { pattern: /^(0|\+84)\d{9}$/, message: 'Số điện thoại gồm 10 số, bắt đầu bằng 0.' },
              ]}
            >
              <Input autoComplete="tel" inputMode="tel" placeholder="09xx xxx xxx" />
            </Form.Item>
            <Form.Item name="email" label="Email (tuỳ chọn)" rules={[{ type: 'email', message: 'Email chưa đúng định dạng.' }]}>
              <Input autoComplete="email" inputMode="email" placeholder="ten@gmail.com" />
            </Form.Item>
            <Form.Item name="province" label="Tỉnh / Thành phố" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập tỉnh / thành phố.' }]}>
              <Input autoComplete="address-level1" placeholder="TP. Hồ Chí Minh" />
            </Form.Item>
          </div>
          <Form.Item name="address" label="Địa chỉ giao hàng" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập địa chỉ giao hàng.' }]}>
            <Input autoComplete="street-address" placeholder="Số nhà, tên đường, phường/xã" />
          </Form.Item>
          <Form.Item name="note" label="Ghi chú (tuỳ chọn)">
            <Input.TextArea rows={3} placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao…" />
          </Form.Item>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="mb-5 w-full border-0 font-serif text-2xl text-ink md:text-3xl">Phương thức thanh toán</legend>
          <div className="grid gap-3" role="radiogroup" aria-label="Phương thức thanh toán">
            {METHODS.map((m) => (
              <label
                key={m.value}
                className={`flex cursor-pointer items-start gap-4 rounded-[3px] border p-4 transition-colors md:p-5 ${
                  method === m.value ? 'border-ink bg-cream' : 'border-line hover:border-ink/50'
                }`}
              >
                <input type="radio" name="payment" value={m.value} checked={method === m.value} onChange={() => setMethod(m.value)} className="mt-1 size-4 accent-ink" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{m.title}</span>
                  <span className="mt-1 block text-[0.8125rem] leading-relaxed text-muted">{m.desc}</span>
                </span>
                <Icon name={m.icon} size={20} className="mt-0.5 text-muted" />
              </label>
            ))}
          </div>
          <div className="mt-5">
            <DemoNote />
          </div>
        </fieldset>

        <button type="submit" className="btn btn-primary mt-8 h-13 w-full">
          {method === 'online' ? 'Tiếp tục tới thanh toán online (mô phỏng)' : 'Đặt hàng'}
        </button>
      </Form>

      <aside className="lg:col-span-5">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <CartSummary subtotal={subtotal} count={count}>
            <ul className="mt-6 space-y-4 border-t border-line pt-6">
              {details.map((l) => (
                <li key={`${l.slug}-${l.size}-${l.color}`} className="flex gap-3">
                  <span className="relative aspect-4/5 w-16 shrink-0 overflow-hidden rounded-[2px] bg-blush">
                    <Image src={l.product.images[0]} alt={l.product.imageAlt} fill sizes="64px" className="object-cover" />
                    <span className="absolute right-1 top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[0.625rem] text-white">{l.quantity}</span>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col text-sm">
                    <span className="font-serif text-base leading-snug">{l.product.name}</span>
                    <span className="text-xs text-muted">
                      Size {l.size}
                      {l.color ? ` · ${l.color}` : ''}
                    </span>
                  </span>
                  <span className="text-sm tabular-nums">{formatPrice(l.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <Link href="/gio-hang" className="mt-5 flex items-center justify-center gap-2 text-sm text-muted hover:text-ink">
              <Icon name="arrowLeft" size={14} /> Sửa giỏ hàng
            </Link>
          </CartSummary>
        </div>
      </aside>

      {gatewayMounted && (
        <Modal
          open={gateway.open}
          onCancel={() => setGateway({ open: false })}
          centered
          title={<span className="font-serif text-2xl font-medium">Cổng thanh toán (mô phỏng)</span>}
          okText="Xác nhận đã thanh toán (demo)"
          cancelText="Quay lại"
          onOk={() => {
            const values = gateway.values
            setGateway({ open: false })
            if (values) place(values)
          }}
          closeIcon={<Icon name="close" size={20} />}
        >
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted">Số tiền cần thanh toán</p>
            <p className="font-serif text-4xl">{formatPrice(subtotal)}</p>
            <DemoNote />
            <p className="text-sm text-muted">
              Trong bản chính thức, bước này sẽ chuyển tới ví điện tử / cổng thanh toán GOLA lựa chọn. Bấm xác nhận để xem trang hoàn tất đơn.
            </p>
          </div>
        </Modal>
      )}
    </div>
  )
}
