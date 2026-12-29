import type { Metadata } from 'next'
import Icon, { SocialIcon } from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import { store } from '@/data/store'

export const metadata: Metadata = {
  title: 'Cửa hàng',
  description: `Cửa hàng GOLA Designs tại ${store.address}. Hotline ${store.phoneDisplay}. Chỉ đường Google Maps.`,
}

export default function StorePage() {
  const rows = [
    { label: 'Địa chỉ', value: store.address, href: store.googleMaps, external: true },
    { label: 'Hotline / Zalo', value: store.phoneDisplay, href: store.phoneHref },
    { label: 'Giờ mở cửa', value: store.openingHours.value },
    { label: 'Gian hàng Shopee', value: store.shopee.url ? 'Xem gian hàng' : 'Đang cập nhật', href: store.shopee.url ?? undefined, external: true },
  ]

  return (
    <>
      <PageHeader
        title="Cửa hàng"
        description="Ghé cửa hàng để thử trực tiếp chất vải mịn mát và chọn size vừa vặn — nhân viên GOLA luôn sẵn lòng tư vấn."
        crumbs={[{ label: 'Cửa hàng' }]}
        image={{ src: '/images/products/dam-cape-kem-xep-ly/02.jpg', alt: 'Người mẫu mặc đầm cape kem ngồi bên ghế sắt', position: 'object-[center_30%]' }}
      />

      <section className="bg-cream py-15 lg:py-24" aria-label="Thông tin cửa hàng và bản đồ">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="heading-display text-4xl md:text-5xl">Thông tin liên hệ</h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 py-4.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <div>
                    <dd className="text-[0.9375rem]">
                      {r.href ? (
                        <a href={r.href} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="link-underline">
                          {r.value}
                        </a>
                      ) : (
                        r.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex gap-3">
              <a href={store.directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1">
                <Icon name="pin" size={18} /> Chỉ đường
              </a>
              <a href={store.phoneHref} className="btn btn-outline flex-1">
                <Icon name="phone" size={18} /> Gọi ngay
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted">
              Theo dõi GOLA:
              <a href={store.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook GOLA Designs" className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
                <SocialIcon name="facebook" size={18} />
              </a>
              <a href={store.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${store.instagram.handle}`} className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
                <SocialIcon name="instagram" size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-4/3 overflow-hidden rounded-[3px] border border-line bg-blush lg:aspect-auto lg:h-full lg:min-h-[32rem]">
              <iframe
                src={store.mapEmbed}
                title={`Bản đồ Google Maps — ${store.name}, ${store.address}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
