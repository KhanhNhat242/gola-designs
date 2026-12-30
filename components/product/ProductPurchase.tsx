'use client'

import { App } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import Icon from '@/components/ui/Icon'
import { cartStore } from '@/lib/cart-store'
import type { ProductColor, Size } from '@/types'
import SizeGuideButton from './SizeGuideButton'

interface ProductPurchaseProps {
  slug: string
  name: string
  priceLabel: string
  sizes: Size[]
  /** Size hết hàng (chỉ khi có dữ liệu tồn kho thật) */
  soldOutSizes?: Size[]
  colors: ProductColor[]
  /** Khối mô tả chèn giữa phần chọn size và nút mua (theo bố cục trang chi tiết) */
  description?: ReactNode
}

/**
 * F-01/F-02 · Conversion-Optimized: chọn màu, size, số lượng và thêm vào giỏ.
 * Mobile: thanh "Thêm vào giỏ" dính đáy khi nút chính đã cuộn khỏi màn hình.
 */
export default function ProductPurchase({ slug, name, priceLabel, sizes, soldOutSizes = [], colors, description }: ProductPurchaseProps) {
  const { message } = App.useApp()
  const router = useRouter()
  const [color, setColor] = useState(colors[0]?.name ?? '')
  const [size, setSize] = useState<Size | null>(null)
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const [added, setAdded] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const mainButton = useRef<HTMLButtonElement>(null)
  const sizeGroup = useRef<HTMLFieldSetElement>(null)

  // Hiện thanh dính đáy khi nút chính không còn trong màn hình (chỉ mobile/tablet)
  useEffect(() => {
    const el = mainButton.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      // chỉ hiện khi nút đã bị cuộn qua (nằm phía trên màn hình) hoặc chưa tới
      setShowBar(!entry.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Chừa chỗ cuối trang cho thanh dính đáy (body padding, chỉ < lg — xem globals.css)
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--sticky-bar-space', '4.75rem')
    return () => {
      root.style.removeProperty('--sticky-bar-space')
    }
  }, [])

  // Nhấc cụm nút chat lên trên thanh dính đáy
  useEffect(() => {
    const root = document.documentElement
    if (showBar) root.style.setProperty('--sticky-bar-h', '4.75rem')
    else root.style.removeProperty('--sticky-bar-h')
    return () => {
      root.style.removeProperty('--sticky-bar-h')
    }
  }, [showBar])

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 2200)
    return () => window.clearTimeout(t)
  }, [added])

  /** Thêm vào giỏ; trả về false nếu chưa chọn size */
  function addToCart(): boolean {
    if (!size) {
      setSizeError(true)
      sizeGroup.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      sizeGroup.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus({ preventScroll: true })
      return false
    }
    cartStore.add({ slug, size, color, quantity: qty })
    return true
  }

  // "Mua ngay": thêm vào giỏ rồi sang thẳng trang thanh toán (F-02)
  function buyNow() {
    if (addToCart()) router.push('/thanh-toan')
  }

  function add() {
    if (!addToCart()) return
    setAdded(true)
    message.success({
      content: (
        <span>
          Đã thêm “{name}” (size {size}) vào giỏ.{' '}
          <Link href="/gio-hang" className="underline underline-offset-2">
            Xem giỏ hàng
          </Link>
        </span>
      ),
    })
  }

  const addLabel = added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'
  const soldOut = sizes.filter((s) => soldOutSizes.includes(s))

  return (
    <div className="space-y-7">
      {colors.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-xs font-medium uppercase tracking-[0.16em]">
            Màu sắc: <span className="normal-case tracking-normal text-muted">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {colors.map((c) => (
              <label key={c.name} className="cursor-pointer p-0.5" title={c.name}>
                <input type="radio" name="color" value={c.name} checked={color === c.name} onChange={() => setColor(c.name)} className="peer sr-only" />
                <span
                  className="block size-10 rounded-full border border-ink/15 ring-offset-2 ring-offset-cream transition peer-checked:ring-1 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink"
                  style={{ backgroundColor: c.swatch }}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset ref={sizeGroup} aria-describedby={sizeError ? 'size-error' : soldOut.length ? 'size-soldout' : undefined}>
        <div className="mb-3 flex items-center justify-between">
          <legend className="text-xs font-medium uppercase tracking-[0.16em]">
            Size{size && <span className="normal-case tracking-normal text-muted">: {size}</span>}
          </legend>
          <SizeGuideButton />
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {sizes.map((s) => {
            const out = soldOutSizes.includes(s)
            return (
              <label key={s} className={out ? 'cursor-not-allowed' : 'cursor-pointer'}>
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={size === s}
                  disabled={out}
                  onChange={() => {
                    setSize(s)
                    setSizeError(false)
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`flex h-12 flex-col items-center justify-center rounded-xl border bg-white text-sm transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2 ${
                    out ? 'border-line text-muted line-through' : sizeError ? 'border-danger' : 'border-field hover:border-ink'
                  }`}
                >
                  {s}
                  {out && <span className="sr-only"> — hết hàng</span>}
                </span>
              </label>
            )
          })}
        </div>
        {soldOut.length > 0 && (
          <p id="size-soldout" className="mt-2 text-[0.8125rem] text-muted">
            {soldOut.map((s) => `Hết size ${s}`).join(' · ')}
          </p>
        )}
        {sizeError && (
          <p id="size-error" role="alert" className="mt-2 text-[0.8125rem] text-danger">
            Nàng vui lòng chọn size trước khi thêm vào giỏ nhé.
          </p>
        )}
      </fieldset>

      {description}

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium uppercase tracking-[0.16em]">Số lượng</span>
        <div className="flex h-11 items-center rounded-full border border-field bg-white" role="group" aria-label="Số lượng">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Giảm số lượng" className="inline-flex size-11 items-center justify-center text-muted hover:text-ink disabled:opacity-40" disabled={qty <= 1}>
            <Icon name="minus" size={15} />
          </button>
          <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">
            {qty}
          </span>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Tăng số lượng" className="inline-flex size-11 items-center justify-center text-muted hover:text-ink">
            <Icon name="plus" size={15} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={buyNow} className="btn btn-primary h-13 rounded-xl">
          Mua ngay
        </button>
        <button ref={mainButton} type="button" onClick={add} className="btn btn-outline h-13 rounded-xl bg-white" aria-live="polite">
          <Icon name={added ? 'check' : 'bag'} size={17} />
          {addLabel}
        </button>
      </div>

      {/* Thanh dính đáy (mobile/tablet) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-transform duration-300 ease-(--ease-soft) lg:hidden ${
          showBar ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <div className="container-page flex h-19 items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-base leading-tight">{name}</p>
            <p className="whitespace-nowrap text-sm font-medium">
              {priceLabel}
              <span className="font-normal text-muted"> · {size ? `Size ${size}` : 'Chọn size'}</span>
            </p>
          </div>
          <button type="button" onClick={add} className="btn btn-primary h-12 shrink-0 px-5">
            <Icon name={added ? 'check' : 'bag'} size={17} />
            {added ? 'Đã thêm' : 'Thêm vào giỏ'}
          </button>
        </div>
      </div>
    </div>
  )
}
