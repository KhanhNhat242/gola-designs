'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import Icon from '@/components/ui/Icon'

export interface CategorySlideData {
  slug: string
  name: string
  description: string
  image: string
  href: string
  count: number
  badge?: string
  focus?: string
}

/* Cuộn phim kiểu reel: 7 vị trí (3 thẻ mỗi bên), thẻ bên chồng sau thẻ giữa, mỗi thẻ chỉ lộ một dải.
   Đơn vị --u = min(1cqh, 0.6cqw) của sân khấu (mobile 0.85cqw: thẻ to hơn, dải ngoài tràn mép). Tỉ lệ theo mẫu thiết kế:
   chiều cao 1 · 0,85 · 0,71 · 0,58 so với thẻ giữa; dải lộ ra ≈ 1/3 bề rộng thẻ giữa. Thẻ tỉ lệ 4:5. */
const CARD_RATIO = 0.8
const HEIGHTS = [86, 73, 61, 50] as const
const SIDE = HEIGHTS.length - 1
const STRIP = 22

/** Tâm thẻ ở khoảng cách d (u): mép ngoài thẻ = nửa thẻ giữa + |d| dải */
function slotX(d: number) {
  if (d === 0) return 0
  const a = Math.abs(d)
  const half = (w: number) => (w * CARD_RATIO) / 2
  return Math.sign(d) * (half(HEIGHTS[0]) + a * STRIP - half(HEIGHTS[a]))
}

/** Quãng cuộn cho mỗi slide (svh) */
const STEP_SVH = 110

const pad = (n: number) => String(n).padStart(2, '0')
const mod = (k: number, n: number) => ((k % n) + n) % n

export default function CategoryCarousel({ slides }: { slides: CategorySlideData[] }) {
  const n = slides.length
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)

  // Vị trí cuộn trong section → slide đang active
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const section = sectionRef.current
      const frame = frameRef.current
      if (!section || !frame) return
      const travel = section.offsetHeight - frame.offsetHeight
      const stickyTop = parseFloat(getComputedStyle(frame).top) || 0
      const progress = travel > 0 ? (stickyTop - section.getBoundingClientRect().top) / travel : 0
      setActive(Math.min(n - 1, Math.max(0, Math.floor(progress * n))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [n])

  /** Cuộn tới giữa quãng của slide i (smooth theo CSS, tự tắt khi reduced motion) */
  const goTo = (i: number) => {
    const section = sectionRef.current
    const frame = frameRef.current
    if (!section || !frame) return
    const travel = section.offsetHeight - frame.offsetHeight
    const stickyTop = parseFloat(getComputedStyle(frame).top) || 0
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: sectionTop - stickyTop + (travel * (i + 0.5)) / n })
  }

  if (n === 0) return null
  const current = slides[active]

  return (
    <section
      ref={sectionRef}
      id="danh-muc"
      aria-labelledby="danh-muc-title"
      className="relative bg-cream"
      style={{ height: `calc(100svh - var(--header-h) + ${n * STEP_SVH}svh)` }}
    >
      <div
        ref={frameRef}
        className="sticky top-(--header-h) flex h-[calc(100svh-var(--header-h))] min-h-[34rem] flex-col overflow-hidden"
      >
        {/* Lưới kẻ nét đứt trang trí */}
        <div aria-hidden="true" className="container-page pointer-events-none absolute inset-0">
          <div className="h-full border-x border-dashed border-pink" />
        </div>

        {/* Hàng chữ trên */}
        <div className="border-b border-dashed border-pink">
          <div className="container-page grid gap-3 py-5 md:grid-cols-2 md:items-start md:py-7 lg:py-8">
            <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-2">
              <h2 id="danh-muc-title" className="eyebrow text-ink-soft">
                Danh mục nổi bật
              </h2>
              <p className="text-xs font-medium tracking-[0.2em] text-muted" aria-hidden="true">
                <span className="text-rose">{pad(active + 1)}</span> / {pad(n)}
              </p>
            </div>
            <h3
              key={`t-${current.slug}`}
              // Luôn 1 dòng: cỡ chữ theo bề rộng để tên dài nhất ("Áo kiểu & set đồ") vẫn vừa nửa khung
              className="cat-swap whitespace-nowrap font-serif text-[min(9vw,3.25rem)] font-semibold uppercase leading-[0.95] tracking-[0.01em] text-rose md:text-right md:text-[min(4.3vw,6rem)]"
            >
              {current.name}
            </h3>
          </div>
        </div>

        {/* Sân khấu carousel */}
        <div className="relative min-h-0 flex-1 [container-type:size]">
          <ul className="absolute inset-0">
            {Array.from({ length: SIDE * 2 + 1 }, (_, j) => {
              // k: chỉ số ảo (không lặp) → key ổn định, thẻ trượt mượt khi active đổi
              const d = j - SIDE
              const k = active + d
              const i = mod(k, n)
              const s = slides[i]
              const isActive = d === 0
              const style = {
                '--h': HEIGHTS[Math.abs(d)],
                '--x': slotX(d),
                zIndex: 10 - Math.abs(d),
              } as CSSProperties
              const onClick = (e: MouseEvent) => {
                if (!isActive) {
                  e.preventDefault()
                  goTo(i)
                }
              }
              return (
                <li
                  key={k}
                  style={style}
                  className="reel-in absolute left-1/2 top-1/2 aspect-4/5 h-[calc(var(--h)*var(--u))] -translate-y-1/2 translate-x-[calc(-50%+var(--x)*var(--u))] transition-[translate,height] duration-[1100ms] ease-(--ease-soft) [--u:min(1cqh,0.85cqw)] md:[--u:min(1cqh,0.6cqw)] motion-reduce:transition-none"
                >
                  <Link
                    href={s.href}
                    onClick={onClick}
                    tabIndex={isActive ? 0 : -1}
                    aria-hidden={!isActive}
                    aria-label={isActive ? `Xem danh mục ${s.name}` : undefined}
                    className={`group relative block size-full overflow-hidden rounded-[3px] bg-blush ${
                      isActive ? 'shadow-2xl shadow-ink/15' : 'cursor-pointer'
                    }`}
                  >
                    <Image
                      src={s.image}
                      alt={`Danh mục ${s.name} — ${s.description}`}
                      fill
                      sizes="(min-width: 1024px) 32vw, 60vw"
                      style={{ objectPosition: s.focus }}
                      className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.03]"
                    />
                    {/* Thẻ phụ phủ hồng như ảnh in màu, thẻ active hiện màu thật */}
                    <span
                      className={`absolute inset-0 bg-pink mix-blend-multiply transition-opacity duration-[1100ms] motion-reduce:transition-none ${
                        isActive ? 'opacity-0' : 'opacity-80'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Hàng chữ dưới */}
        <div className="border-t border-dashed border-pink">
          <div className="container-page grid gap-4 py-5 md:grid-cols-2 md:items-end md:py-7 lg:py-8">
            <div key={`d-${current.slug}`} className="cat-swap max-w-sm">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {current.badge && <span className="text-rose">{current.badge} · </span>}
                {current.count} mẫu
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{current.description}</p>
            </div>

            {/* pr chừa chỗ cho nút chat nổi góc phải */}
            <div className="flex flex-col items-start gap-3 pr-16 md:items-end md:gap-5 lg:pr-20">
              <div className="flex gap-2" role="group" aria-label="Chọn danh mục">
                {slides.map((s, i) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Xem danh mục ${s.name}`}
                    aria-current={i === active ? 'true' : undefined}
                    className="group flex h-6 items-center"
                  >
                    <span
                      className={`block h-px transition-all duration-500 motion-reduce:transition-none ${
                        i === active ? 'w-10 bg-ink' : 'w-5 bg-field group-hover:bg-ink'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-5 whitespace-nowrap text-sm">
                <Link href={current.href} className="link-underline inline-flex items-center gap-2 font-medium text-ink">
                  Xem danh mục <Icon name="arrowRight" className="size-4" />
                </Link>
                <Link href="/san-pham" className="link-underline text-ink-soft">
                  Tất cả sản phẩm
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
