'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type PointerParallaxProps = {
  children: ReactNode
  /** Độ dịch tối đa (px) theo mỗi trục khi con trỏ ở mép màn hình. */
  strength?: number
  className?: string
}

/**
 * Lớp bên trong khung, dịch nhẹ theo con trỏ chuột khi section chứa nó đang nằm trong màn hình.
 * Khung ngoài (phần tử cha có overflow-hidden) đứng yên; lớp này phủ rộng hơn khung để không lộ mép.
 * Chỉ chạy trên thiết bị có chuột, tắt khi prefers-reduced-motion.
 */
export default function PointerParallax({ children, strength = 18, className }: PointerParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduce) return

    const area = el.closest('section') ?? el
    let inView = false
    let target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    const tick = () => {
      // Nội suy mượt về vị trí đích
      current.x += (target.x - current.x) * 0.08
      current.y += (target.y - current.y) * 0.08
      el.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`
      if (Math.abs(target.x - current.x) > 0.05 || Math.abs(target.y - current.y) > 0.05) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
      }
    }
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      if (!inView) return
      // -1 → 1 tính từ tâm màn hình
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      target = { x: nx * strength, y: ny * strength }
      start()
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (!inView) {
        target = { x: 0, y: 0 }
        start()
      }
    })
    observer.observe(area)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [strength])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
