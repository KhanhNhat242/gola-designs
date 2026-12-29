'use client'

import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import { formatPrice, noWidow } from '@/lib/format'
import type { Size } from '@/types'
import { useCart } from './useCart'

export function CartSummary({ subtotal, count, children }: { subtotal: number; count: number; children?: React.ReactNode }) {
  return (
    <div className="rounded-[4px] border border-line bg-white p-6 lg:p-8">
      <h2 className="font-serif text-2xl">Tóm tắt đơn hàng</h2>
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Tạm tính ({count} sản phẩm)</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Phí giao hàng</dt>
          {/* PLACEHOLDER: phí ship chưa có trong phiếu */}
          <dd className="text-right">GOLA báo khi xác nhận đơn</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.16em]">Tổng cộng</dt>
          <dd className="font-serif text-[1.75rem] tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
      </dl>
      {children}
    </div>
  )
}

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center rounded-[3px] border border-dashed border-field bg-white px-6 py-16 text-center lg:py-24">
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-blush">
        <Icon name="bag" size={26} />
      </span>
      <h2 className="mt-5 font-serif text-3xl md:text-4xl">Giỏ hàng đang trống</h2>
      <p className="mt-2 max-w-sm text-sm text-muted">Nàng chưa chọn mẫu nào. Dạo một vòng các thiết kế mới của GOLA nhé.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/san-pham" className="btn btn-primary">
          Mua sắm ngay
        </Link>
        <Link href="/lookbook" className="btn btn-outline bg-white">
          Xem Lookbook
        </Link>
      </div>
    </div>
  )
}

/** F-02: giỏ hàng — dữ liệu từ localStorage qua cartStore. */
export default function CartView() {
  const { details, subtotal, count, actions } = useCart()

  if (details.length === 0) return <EmptyCart />

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="divide-y divide-line border-y border-line lg:col-span-8" aria-label="Sản phẩm trong giỏ">
        {details.map((line, index) => (
          <li key={`${line.slug}-${line.size}-${line.color}`} className="flex gap-4 py-6 md:gap-6">
            <Link href={`/san-pham/${line.slug}`} className="relative aspect-4/5 w-24 shrink-0 overflow-hidden rounded-[2px] bg-blush md:w-32">
              <Image src={line.product.images[0]} alt={line.product.imageAlt} fill sizes="128px" className="object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg leading-snug md:text-xl">
                    <Link href={`/san-pham/${line.slug}`} className="link-underline">
                      {noWidow(line.product.name)}
                    </Link>
                  </h3>
                  {line.color && <p className="mt-1 text-xs text-muted">Màu: {line.color}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => actions.remove(index)}
                  aria-label={`Xoá ${line.product.name} khỏi giỏ`}
                  className="-mr-2 -mt-1 inline-flex size-10 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
                >
                  <Icon name="trash" size={18} />
                </button>
              </div>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="relative inline-flex items-center">
                    <span className="sr-only">Đổi size</span>
                    <select
                      value={line.size}
                      onChange={(e) => actions.setSize(index, e.target.value as Size)}
                      className="h-10 cursor-pointer appearance-none rounded-[2px] border border-field bg-white pl-3 pr-8 text-sm hover:border-ink focus:border-ink focus:outline-none"
                    >
                      {line.product.sizes.map((s) => (
                        <option key={s} value={s}>
                          Size {s}
                        </option>
                      ))}
                    </select>
                    <Icon name="chevronDown" size={14} className="pointer-events-none absolute right-2.5 text-muted" />
                  </label>
                  <div className="flex h-10 items-center rounded-[2px] border border-line" role="group" aria-label={`Số lượng ${line.product.name}`}>
                    <button type="button" onClick={() => actions.setQuantity(index, line.quantity - 1)} aria-label="Giảm số lượng" className="inline-flex size-9 items-center justify-center text-muted hover:text-ink">
                      <Icon name="minus" size={14} />
                    </button>
                    <span className="w-7 text-center text-sm tabular-nums">{line.quantity}</span>
                    <button type="button" onClick={() => actions.setQuantity(index, line.quantity + 1)} aria-label="Tăng số lượng" className="inline-flex size-9 items-center justify-center text-muted hover:text-ink">
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium tabular-nums md:text-base">{formatPrice(line.lineTotal)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <CartSummary subtotal={subtotal} count={count}>
            <Link href="/thanh-toan" className="btn btn-primary mt-6 w-full">
              Tiến hành thanh toán
            </Link>
            <Link href="/san-pham" className="mt-4 flex items-center justify-center gap-2 text-sm text-muted hover:text-ink">
              <Icon name="arrowLeft" size={14} /> Tiếp tục mua sắm
            </Link>
          </CartSummary>
        </div>
      </aside>
    </div>
  )
}
