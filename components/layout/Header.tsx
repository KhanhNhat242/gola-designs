'use client'

import { Drawer } from 'antd'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useCart } from '@/components/cart/useCart'
import Icon, { SocialIcon } from '@/components/ui/Icon'
import { categories } from '@/data/categories'
import { collections } from '@/data/collections'
import { mainNav } from '@/data/navigation'
import { store } from '@/data/store'
import Logo from './Logo'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function CartButton() {
  const { count } = useCart()
  return (
    <Link
      href="/gio-hang"
      aria-label={count > 0 ? `Giỏ hàng, ${count} sản phẩm` : 'Giỏ hàng trống'}
      className="relative -mr-2 inline-flex size-11 items-center justify-center text-ink transition-opacity hover:opacity-70"
    >
      <Icon name="bag" size={22} />
      {count > 0 && (
        <span key={count} className="badge-pop absolute right-1 top-1.5 inline-flex min-w-4.5 items-center justify-center rounded-full bg-ink px-1 text-[0.625rem] font-semibold leading-4.5 text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  // Drawer antd chỉ mount sau lần mở đầu (tránh giá trị thời gian lúc prerender)
  const [drawerMounted, setDrawerMounted] = useState(false)
  // Dropdown "Sản phẩm" vừa được bấm chọn → ẩn cho tới khi chuột rời khỏi vùng menu
  const [menuDismissed, setMenuDismissed] = useState(false)

  // Trong suốt khi đang nằm trên phần tử [data-header-overlay] (hero trang chủ).
  // Trước khi observer báo (hoặc khi vừa đổi route) đoán theo route để khỏi nháy.
  const [hit, setHit] = useState({ path: pathname, on: pathname === '/' })
  const overlay = hit.path === pathname ? hit.on : pathname === '/'

  // Đã rời đầu trang chưa — trên hero, khi cuộn thì nền mờ hiện ra để chữ menu không chìm vào ảnh
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setScrolled(window.scrollY > 8)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  const headerState = !overlay ? 'solid' : scrolled ? 'float' : 'top'

  useEffect(() => {
    const target = document.querySelector('[data-header-overlay]')
    if (!target) return
    const root = getComputedStyle(document.documentElement)
    // --header-h tính bằng rem (font-size gốc thay đổi trên màn ≥1920px)
    const headerH = parseFloat(root.getPropertyValue('--header-h')) * parseFloat(root.fontSize) || 80
    const io = new IntersectionObserver(([entry]) => setHit({ path: pathname, on: entry.isIntersecting }), {
      // Chỉ tính phần hero còn nằm dưới header
      rootMargin: `-${Math.round(headerH)}px 0px 0px 0px`,
    })
    io.observe(target)
    return () => io.disconnect()
  }, [pathname])

  const [left, right] = [mainNav.slice(0, 3), mainNav.slice(3)]

  const navLink = (item: (typeof mainNav)[number]) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
      className={`relative py-2 text-[0.8125rem] font-medium uppercase tracking-[0.16em] transition-colors hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-500 hover:after:scale-x-100 ${
        isActive(pathname, item.href) ? 'text-ink after:scale-x-100' : 'text-muted after:scale-x-0'
      }`}
    >
      {item.label}
    </Link>
  )

  return (
    <header data-state={headerState} className="group/header sticky top-0 z-50">
      {/* solid: đã qua hero — nền kem đặc + viền */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-line bg-cream/95 opacity-0 backdrop-blur-md transition-opacity duration-500 ease-(--ease-soft) supports-backdrop-filter:bg-cream/85 group-data-[state=solid]/header:opacity-100 motion-reduce:transition-none"
      />
      {/* float: đang cuộn trong hero — kem mờ + blur, vẫn thấy hero phía sau */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cream/60 opacity-0 backdrop-blur-md transition-opacity duration-500 ease-(--ease-soft) group-data-[state=float]/header:opacity-100 motion-reduce:transition-none"
      />
      {/* top: đầu trang — hoà vào hero, chỉ một lớp kem mờ dần để chữ đủ tương phản */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-cream/70 to-transparent opacity-0 transition-opacity duration-500 ease-(--ease-soft) group-data-[state=top]/header:opacity-100 motion-reduce:transition-none"
      />
      <div className="container-page grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Trái */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => {
              setDrawerMounted(true)
              setOpen(true)
            }}
            aria-label="Mở menu"
            aria-expanded={open}
            className="-ml-2 inline-flex size-11 items-center justify-center lg:hidden"
          >
            <Icon name="menu" size={22} />
          </button>
          <nav aria-label="Menu chính" className="hidden items-center gap-9 lg:flex">
            {/* Sản phẩm + dropdown danh mục */}
            <div
              className="group relative"
              onMouseLeave={() => setMenuDismissed(false)}
              onFocus={() => setMenuDismissed(false)}
              onClick={(e) => {
                // Bấm một link trong dropdown → đóng ngay (bỏ focus, tạm tắt hover tới khi chuột rời đi)
                if (!(e.target as HTMLElement).closest('a')) return
                setMenuDismissed(true)
                if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
              }}
            >
              <div className="flex items-center gap-1">
                {navLink(left[0])}
                <Icon
                  name="chevronDown"
                  size={14}
                  className={`text-muted transition-transform duration-300 ${menuDismissed ? '' : 'group-hover:rotate-180 group-focus-within:rotate-180'}`}
                />
              </div>
              <div
                className={`invisible absolute left-0 top-full z-10 pt-6 opacity-0 transition-all duration-300 ${
                  menuDismissed ? '' : 'group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100'
                }`}
              >
                <div className="w-[34rem] border border-line bg-white p-7 shadow-[0_20px_50px_-30px_rgba(17,17,17,0.35)]">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="eyebrow mb-4">Danh mục</p>
                      <ul className="space-y-3">
                        {categories.map((c) => (
                          <li key={c.slug}>
                            <Link href={`/san-pham?danh-muc=${c.slug}`} className="link-underline font-serif text-xl">
                              {c.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href="/san-pham" className="link-underline text-sm text-muted">
                            Xem tất cả sản phẩm
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow mb-4">Bộ sưu tập</p>
                      <ul className="space-y-3">
                        {collections.map((c) => (
                          <li key={c.slug}>
                            <Link href={`/bo-suu-tap/${c.slug}`} className="link-underline font-serif text-xl leading-snug">
                              {c.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href="/bang-size" className="link-underline text-sm text-muted">
                            Bảng size & cách chọn size
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {left.slice(1).map(navLink)}
          </nav>
        </div>

        {/* Giữa */}
        <Logo className="h-6 w-auto md:h-7 lg:h-8" />

        {/* Phải */}
        <div className="flex items-center justify-end gap-9">
          <nav aria-label="Menu phụ" className="hidden items-center gap-9 lg:flex">
            {right.map(navLink)}
          </nav>
          <CartButton />
        </div>
      </div>

      {drawerMounted && (
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="left"
        size="min(88vw, 380px)"
        closeIcon={<Icon name="close" size={22} />}
        title={<Logo className="h-6 w-auto" />}
        styles={{
          // Kín đúng chiều cao màn hình thật trên mobile (dvh co giãn theo thanh địa chỉ)
          wrapper: { height: '100dvh' },
          body: { padding: 0, overscrollBehavior: 'contain' },
          header: { borderBottom: '1px solid var(--color-line)' },
        }}
      >
        <nav aria-label="Menu di động" className="flex h-full flex-col">
          <ul className="border-b border-line px-6 py-4">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3 font-serif text-[1.65rem] leading-tight"
                >
                  {item.label}
                  <Icon name="chevronRight" size={18} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-6 py-5">
            <p className="eyebrow mb-3">Danh mục</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/san-pham?danh-muc=${c.slug}`}
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-line px-4 py-2 text-sm"
                >
                  {c.name}
                </Link>
              ))}
              <Link href="/bang-size" onClick={() => setOpen(false)} className="rounded-full border border-line px-4 py-2 text-sm">
                Bảng size
              </Link>
            </div>
          </div>
          <div className="mt-auto space-y-3 bg-cream px-6 py-6 text-sm text-muted">
            <a href={store.phoneHref} className="flex items-center gap-3 text-ink">
              <Icon name="phone" size={18} /> {store.phoneDisplay}
            </a>
            <p className="flex items-start gap-3">
              <Icon name="pin" size={18} className="mt-0.5 shrink-0" /> {store.address}
            </p>
            <div className="flex gap-4 pt-1 text-ink">
              <a href={store.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook GOLA Designs">
                <SocialIcon name="facebook" size={22} />
              </a>
              <a href={store.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram GOLA Designs">
                <SocialIcon name="instagram" size={22} />
              </a>
            </div>
          </div>
        </nav>
      </Drawer>
      )}
    </header>
  )
}
