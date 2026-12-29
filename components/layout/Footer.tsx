import Link from 'next/link'
import { SocialIcon } from '@/components/ui/Icon'
import { footerNav } from '@/data/navigation'
import { store } from '@/data/store'
import Logo from './Logo'
import { noWidow } from '@/lib/format'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-page py-11 lg:py-14">
        {/* Băng ghé cửa hàng */}
        <div className="mb-10 flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between lg:mb-12 lg:pb-12">
          <div>
            <p className="font-serif text-[1.875rem] leading-tight text-white md:text-4xl lg:text-[2.75rem]">
              <span className="block">{noWidow(store.address.split(', ')[0])}</span>
              <span className="block text-white/60">{noWidow(store.address.split(', ').slice(1).join(', '), 3)}</span>
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={store.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="btn flex-1 border-white bg-white text-ink hover:bg-transparent hover:text-white md:flex-none"
            >
              Chỉ đường
            </a>
            <a href={store.phoneHref} className="btn flex-1 border-white/40 text-white hover:border-white hover:bg-white hover:text-ink md:flex-none">
              Gọi {store.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_0.8fr] lg:gap-14">
          {/* Thương hiệu + cửa hàng (F-05) */}
          <div className="space-y-5">
            <Logo variant="white" className="h-7 w-auto lg:h-8" />
            <p className="max-w-xs font-serif text-xl italic leading-snug text-white">“{store.tagline}”</p>
            <div className="flex gap-3">
              <a
                href={store.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook GOLA Designs"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <SocialIcon name="facebook" size={18} />
              </a>
              <a
                href={store.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${store.instagram.handle}`}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <SocialIcon name="instagram" size={18} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-white">Liên hệ</h2>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href={store.phoneHref} className="link-underline">
                  Hotline {store.phoneDisplay}
                </a>
              </li>
              <li>
                <span>Giờ mở cửa: {store.openingHours.value}</span>
              </li>
              <li>
                {store.shopee.url ? (
                  <a href={store.shopee.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Gian hàng Shopee
                  </a>
                ) : (
                  <span>Gian hàng Shopee: đang cập nhật</span>
                )}
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-white">{group.title}</h2>
              <ul className="space-y-3 text-sm">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between lg:mt-12">
          <p>© {store.name}. Thương hiệu thời trang tự thiết kế tại TP.HCM.</p>
          <p>Website demo — giá và một số thông tin đang chờ xác nhận.</p>
        </div>
      </div>
    </footer>
  )
}
