'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * Kích hoạt hệ `data-reveal` trong globals.css khi phần tử cuộn vào màn hình.
 * CSS giữ trạng thái xuất phát (ẩn/dịch); JS chạy Web Animations với fill "forwards"
 * nên không sửa thuộc tính DOM do React quản lý → không lệch hydration.
 */
export default function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    // Reduced motion: CSS đã hiện sẵn mọi phần tử
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const done = new WeakSet<Element>()

    const reveal = (el: Element) => {
      if (done.has(el) || !(el instanceof HTMLElement)) return
      done.add(el)
      const cs = getComputedStyle(el)
      const delay = parseFloat(cs.getPropertyValue('--reveal-delay')) || 0
      el.animate(
        [
          { opacity: cs.opacity, transform: cs.transform, filter: cs.filter },
          { opacity: '1', transform: 'none', filter: 'none' },
        ],
        { duration: 900, delay, easing: EASE, fill: 'forwards' },
      )
    }

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach(reveal)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target)
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const observeAll = () =>
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (!done.has(el)) io.observe(el)
      })
    observeAll()

    // Nội dung stream vào sau (Suspense) cũng được theo dõi
    const mo = new MutationObserver(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  return null
}
