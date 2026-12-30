'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import QuickAddButton from '@/components/product/QuickAddButton'
import Icon from '@/components/ui/Icon'
import Lightbox from '@/components/ui/Lightbox'
import { formatPrice } from '@/lib/format'
import type { RunwayLook, RunwayProduct } from '@/lib/runway'

/* Vị trí theo khoảng cách tới look đang xem (|d|): lệch ngang (% bề rộng thẻ), tỉ lệ, độ mờ, độ trong.
   Chỉ dùng transform + opacity (+ blur tĩnh theo bậc) → chuyển động mượt trên GPU. */
const DEPTH = [
  { x: 0, scale: 1, blur: 0, opacity: 1 },
  { x: 64, scale: 0.74, blur: 3, opacity: 0.75 },
  { x: 108, scale: 0.58, blur: 6, opacity: 0.45 },
  { x: 142, scale: 0.47, blur: 9, opacity: 0.22 },
] as const

/** Kéo bao nhiêu px thì sang look kế */
const DRAG_STEP = 72
const pad = (n: number) => String(n).padStart(2, '0')

/** Khoảng cách vòng tròn từ look i tới look đang xem (quay vòng) */
function ringOffset(i: number, active: number, n: number) {
  const half = Math.floor(n / 2)
  return ((i - active + n + half) % n) - half
}

function ProductTile({ p, inLook, wide }: { p: RunwayProduct; inLook?: boolean; wide?: boolean }) {
  const href = `/san-pham/${p.slug}`
  return (
    <article className={`group relative ${wide ? 'col-span-2' : ''}`}>
      <div className="relative aspect-4/5 overflow-hidden bg-cream">
        <Link href={href} aria-label={p.name} className="absolute inset-0">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes={wide ? '(min-width: 1024px) 26vw, 92vw' : '(min-width: 1024px) 13vw, 46vw'}
            className="object-cover object-[center_20%] transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03]"
          />
        </Link>
        {inLook && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 bg-white px-2 py-0.5 text-[0.6875rem] font-medium text-rose">
            Trong look
          </span>
        )}
        <div className="absolute bottom-2.5 right-2.5">
          <QuickAddButton product={p} variant="icon" />
        </div>
      </div>
      <h3 className="mt-3 text-[0.6875rem] font-semibold uppercase leading-snug tracking-[0.14em] text-ink md:text-xs">
        <Link href={href} className="link-underline">
          {p.name}
        </Link>
      </h3>
      <p className="mt-1 text-[0.8125rem] text-ink-soft">{formatPrice(p.price)}</p>
    </article>
  )
}

/** F-07 Runway: sân khấu look (kéo/vuốt, quay vòng) + sidebar Shop the look đồng bộ theo activeLookId. */
export default function RunwayLookbook({ looks }: { looks: RunwayLook[] }) {
  const n = looks.length
  const [activeLookId, setActiveLookId] = useState(looks[0]?.id)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ lastX: number; acc: number } | null>(null)

  const activeIndex = Math.max(0, looks.findIndex((l) => l.id === activeLookId))
  const look = looks[activeIndex]

  const goTo = useCallback((i: number) => setActiveLookId(looks[((i % n) + n) % n].id), [looks, n])
  const step = useCallback((dir: 1 | -1) => goTo(activeIndex + dir), [goTo, activeIndex])

  // Con trỏ vòng tròn: cập nhật trực tiếp transform (không re-render)
  const moveCursor = (e: PointerEvent) => {
    const el = cursorRef.current
    const stage = stageRef.current
    if (!el || !stage || e.pointerType !== 'mouse') return
    const r = stage.getBoundingClientRect()
    el.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%)`
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return
    drag.current = { lastX: e.clientX, acc: 0 }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    moveCursor(e)
    const d = drag.current
    if (!d) return
    d.acc += e.clientX - d.lastX
    d.lastX = e.clientX
    // Kéo sang trái → look sau, sang phải → look trước (mỗi DRAG_STEP px một look)
    while (Math.abs(d.acc) >= DRAG_STEP) {
      const dir = d.acc < 0 ? 1 : -1
      d.acc += dir * DRAG_STEP
      setActiveLookId((id) => {
        const i = looks.findIndex((l) => l.id === id)
        return looks[(((i + dir) % n) + n) % n].id
      })
    }
  }

  const endDrag = () => {
    drag.current = null
    setDragging(false)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    }
  }

  if (!look) return null
  const indicator = [-2, -1, 0, 1, 2].map((d) => ({ d, i: (((activeIndex + d) % n) + n) % n }))

  return (
    <section aria-labelledby="runway-title" className="bg-blush p-3 md:p-5 lg:p-6">
      <div className="border border-line bg-white lg:grid lg:h-[calc(100svh-var(--header-h)-3rem)] lg:min-h-[38rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        {/* ——— Sân khấu ——— */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sân khấu lookbook — kéo ngang hoặc dùng phím mũi tên để đổi look"
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={(e) => e.pointerType === 'mouse' && cursorRef.current?.classList.add('opacity-100')}
          onPointerLeave={() => cursorRef.current?.classList.remove('opacity-100')}
          className="group/stage relative isolate h-[min(80svh,46rem)] min-h-[32rem] touch-pan-y select-none overflow-hidden bg-linear-to-b from-white via-white to-cream outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink lg:h-full lg:min-h-0 lg:border-r lg:border-line [@media(pointer:fine)]:cursor-none"
        >
          {/* Tiêu đề mùa / BST */}
          <div className="pointer-events-none relative z-20 max-w-[22rem] p-5 md:p-8 lg:max-w-[18.5rem] lg:p-10">
            <h1 id="runway-title" className="eyebrow text-ink-soft">
              Lookbook
            </h1>
            <div key={look.collection.slug} className="cat-swap">
              <p className="mt-3 text-lg font-semibold uppercase leading-tight tracking-[0.08em] text-ink md:text-xl">
                {look.collection.name}
              </p>
              <p className="mt-3 line-clamp-3 text-[0.8125rem] leading-relaxed text-ink-soft">{look.collection.description}</p>
            </div>
          </div>

          {/* Dàn look: look đang xem ở giữa, các look kề bên mờ lùi phía sau */}
          <ul aria-hidden="true" className="absolute inset-0">
            {looks.map((l, i) => {
              const d = ringOffset(i, activeIndex, n)
              const depth = DEPTH[Math.abs(d)]
              const style: CSSProperties = depth
                ? {
                    transform: `translate(-50%, -50%) translateX(${Math.sign(d) * depth.x}%) scale(${depth.scale})`,
                    opacity: depth.opacity,
                    filter: depth.blur ? `blur(${depth.blur}px)` : undefined,
                    zIndex: 10 - Math.abs(d),
                  }
                : { transform: 'translate(-50%, -50%) scale(0.4)', opacity: 0, zIndex: 0 }
              return (
                <li
                  key={l.id}
                  style={style}
                  className="absolute left-1/2 top-[58%] aspect-4/5 h-[50%] transition-[transform,opacity,filter] duration-700 ease-(--ease-soft) will-change-transform motion-reduce:transition-none sm:h-[60%] lg:left-[57%] lg:top-[55%] lg:h-[70%]"
                >
                  <div className={`relative size-full overflow-hidden bg-cream ${d === 0 ? 'shadow-2xl shadow-ink/20' : ''}`}>
                    <Image
                      src={l.src}
                      alt=""
                      fill
                      draggable={false}
                      preload={i === 0}
                      sizes="(min-width: 1024px) 34vw, 70vw"
                      className="object-cover object-[center_25%]"
                    />
                  </div>
                </li>
              )
            })}
          </ul>
          {/* Ảnh look đang xem cho trình đọc màn hình */}
          <p className="sr-only" aria-live="polite">
            Look {pad(look.number)} trên {pad(n)}: {look.alt}
          </p>

          {/* Góc dưới trái: chỉ báo look + Shop the look */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5 md:p-8 lg:p-10">
            <div>
              <div className="flex items-baseline gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] md:gap-4 md:text-xs">
                <span className="text-ink">Look</span>
                {indicator.map(({ d, i }) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Xem look ${pad(looks[i].number)}`}
                    aria-current={d === 0 ? 'true' : undefined}
                    className={`relative py-1 tabular-nums transition-colors ${
                      d === 0
                        ? 'text-sm font-semibold text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-ink md:text-base'
                        : `text-muted hover:text-ink ${Math.abs(d) === 2 ? 'hidden sm:inline' : ''}`
                    }`}
                  >
                    {pad(looks[i].number)}
                  </button>
                ))}
              </div>
              <a
                href="#shop-the-look"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                Shop the look
                <Icon name="arrowRight" size={14} />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightbox(activeIndex)}
                aria-label="Xem ảnh look lớn"
                className="hidden size-10 items-center justify-center rounded-full border border-ink/15 bg-white/90 text-ink transition-colors hover:border-ink sm:inline-flex"
              >
                <Icon name="expand" size={16} />
              </button>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Look trước"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 bg-white/90 text-ink transition-colors hover:border-ink"
              >
                <Icon name="arrowLeft" size={16} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Look sau"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 bg-white/90 text-ink transition-colors hover:border-ink"
              >
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>

          {/* Con trỏ vòng tròn (chỉ chuột) */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 hidden opacity-0 transition-opacity duration-300 [@media(pointer:fine)]:block"
          >
            <span
              className={`flex size-20 items-center justify-center rounded-full border border-ink/50 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-ink transition-transform duration-300 ease-(--ease-soft) ${
                dragging ? 'scale-75' : ''
              }`}
            >
              Kéo
            </span>
          </div>
        </div>

        {/* ——— Sidebar Shop the look (đồng bộ look đang xem) ——— */}
        <aside
          id="shop-the-look"
          aria-labelledby="shop-the-look-title"
          className="scroll-mt-[calc(var(--header-h)+1rem)] px-5 py-8 md:px-8 lg:overflow-y-auto lg:px-7 lg:py-8 [scrollbar-width:thin]"
        >
          <div key={look.id} className="cat-swap">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <h2 id="shop-the-look-title" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                Shop the look
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted tabular-nums">Look {pad(look.number)}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-8 md:gap-x-5">
              <ProductTile p={look.main} inLook wide />
              {look.related.length > 0 && (
                <p className="col-span-2 -mb-3 border-t border-line pt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Cùng bộ sưu tập
                </p>
              )}
              {look.related.map((p) => (
                <ProductTile key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </aside>
      </div>

      <Lightbox
        slides={looks.map((l) => ({ src: l.src, alt: l.alt, cta: { label: 'Mua look này', href: `/san-pham/${l.main.slug}` } }))}
        index={lightbox}
        onChange={(i) => {
          setLightbox(i)
          if (i !== null) goTo(i)
        }}
      />
    </section>
  )
}
