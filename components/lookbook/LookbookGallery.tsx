'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useMemo, useState } from 'react'
import Icon from '@/components/ui/Icon'
import Lightbox, { type LightboxSlide } from '@/components/ui/Lightbox'
import { noWidow } from '@/lib/format'
import type { LookbookItem } from '@/types'

type Span = 'wide' | 'side' | 'third' | 'half'

interface Cell {
  item: LookbookItem
  span: Span
  offset?: boolean
}

/* Editorial Grid / Magazine (REQUIREMENTS 3.5.2) — nhịp hàng lặp lại:
   [ảnh ngang 8 cột + ảnh dọc 4 cột] → [3 ảnh dọc, ảnh giữa lệch xuống] → [2 ảnh lớn 6 cột] → …
   Thêm ảnh mới vào data/lookbook.ts là lưới tự xếp, không phải sửa component. */
function layout(items: LookbookItem[]): Cell[] {
  const wide = items.filter((i) => i.shape === 'landscape')
  const rest = items.filter((i) => i.shape !== 'landscape')
  const cells: Cell[] = []
  let pairRow = true
  while (wide.length || rest.length) {
    if (pairRow) {
      const w = wide.shift()
      if (w) {
        cells.push({ item: w, span: 'wide' })
        const s = rest.shift()
        if (s) cells.push({ item: s, span: 'side' })
      } else {
        rest.splice(0, 2).forEach((item) => cells.push({ item, span: 'half' }))
      }
    } else {
      const group = rest.length ? rest.splice(0, 3) : wide.splice(0, 1)
      group.forEach((item, i) =>
        cells.push(item.shape === 'landscape' ? { item, span: 'wide' } : { item, span: 'third', offset: i === 1 && group.length === 3 }),
      )
    }
    pairRow = !pairRow
  }
  return cells
}

const cellClass: Record<Span, string> = {
  wide: 'col-span-2 md:col-span-8',
  side: 'col-span-1 md:col-span-4',
  third: 'col-span-1 md:col-span-4',
  half: 'col-span-1 md:col-span-6',
}

const mediaClass: Record<Span, string> = {
  wide: 'aspect-[3/2]',
  side: 'aspect-4/5 md:aspect-auto md:min-h-0 md:flex-1',
  third: 'aspect-4/5',
  half: 'aspect-4/5',
}

const mediaSizes: Record<Span, string> = {
  wide: '(min-width: 768px) 64vw, 100vw',
  side: '(min-width: 768px) 32vw, 48vw',
  third: '(min-width: 768px) 32vw, 48vw',
  half: '(min-width: 768px) 48vw, 48vw',
}

interface LookbookGalleryProps {
  items: LookbookItem[]
  /** Tên mẫu theo slug (truyền từ server để không kéo cả data sản phẩm xuống client) */
  productNames: Record<string, string>
  /** Chỉ hiện N look đầu, còn lại mở bằng nút "Xem thêm" (bỏ trống = hiện hết) */
  initialCount?: number
}

/** F-07: lưới editorial + lightbox (Esc, trái/phải). */
export default function LookbookGallery({ items, productNames, initialCount }: LookbookGalleryProps) {
  const [index, setIndex] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const cells = useMemo(() => layout(items), [items])
  const collapsible = initialCount !== undefined && cells.length > initialCount
  const shown = collapsible && !expanded ? cells.slice(0, initialCount) : cells

  const slides: LightboxSlide[] = cells.map(({ item }) => ({
    src: item.src,
    alt: item.alt,
    cta: item.productSlug ? { label: 'Mua look này', href: `/san-pham/${item.productSlug}` } : undefined,
  }))

  return (
    <>
      <ul id={listId} className="grid grid-flow-dense grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-12 md:gap-x-6 md:gap-y-12 lg:gap-x-7 lg:gap-y-14">
        {shown.map(({ item, span, offset }, i) => {
          const name = item.productSlug ? productNames[item.productSlug] : undefined
          return (
            <li
              key={item.id}
              className={`${cellClass[span]} ${offset ? 'md:mt-16' : ''}`}
              data-reveal="up"
            >
              <figure className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Phóng lớn: ${item.alt}`}
                  className={`group relative block w-full overflow-hidden rounded-[4px] bg-blush ${mediaClass[span]}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={mediaSizes[span]}
                    className="object-cover transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Icon name="expand" size={16} />
                  </span>
                </button>
                <figcaption className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5 border-t border-line pt-3">
                  <span className="min-w-0">
                    <span className="block text-[0.625rem] uppercase tracking-[0.22em] text-muted">
                      Look {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block font-serif text-base leading-snug md:text-lg">
                      {noWidow(name ?? 'Khoảnh khắc bộ sưu tập')}
                    </span>
                  </span>
                  {item.productSlug && (
                    <Link
                      href={`/san-pham/${item.productSlug}`}
                      className="group/cta inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-rose"
                      aria-label={`Mua look này: ${name ?? item.alt}`}
                    >
                      <span className="link-underline">Mua look này</span>
                      <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                    </Link>
                  )}
                </figcaption>
              </figure>
            </li>
          )
        })}
      </ul>
      {collapsible && (
        <div className="mt-10 flex justify-center md:mt-14">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={(e) => {
              const btn = e.currentTarget
              setExpanded((v) => !v)
              // Thu gọn: lưới ngắn lại → kéo nút về giữa màn hình để khách không bị "rơi" xuống section dưới
              if (expanded) requestAnimationFrame(() => btn.scrollIntoView({ block: 'center' }))
            }}
            className="btn btn-outline"
          >
            {expanded ? 'Thu gọn' : `Xem thêm ${cells.length - (initialCount ?? 0)} look`}
          </button>
        </div>
      )}
      <Lightbox slides={slides} index={index} onChange={setIndex} />
    </>
  )
}
