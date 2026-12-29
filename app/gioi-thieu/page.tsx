import type { Metadata } from 'next'
import Image from 'next/image'
import UspSection from '@/components/home/UspSection'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'

import { noWidow } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Về GOLA',
  description: 'GOLA Designs — thương hiệu thời trang nữ tự thiết kế tại TP.HCM, theo đuổi tinh thần “soft, feminine pieces for everyday moments”.',
}

const pillars = [
  { title: 'Tự thiết kế', text: 'GOLA là thương hiệu tự thiết kế, không phải shop nhập hàng — mỗi mẫu là một câu chuyện riêng.' },
  { title: 'Ra mẫu mỗi ngày', text: 'Fanpage cập nhật mẫu mới gần như mỗi ngày, theo từng bộ sưu tập mùa.' },
  { title: 'Bán đa kênh', text: 'Mua trực tiếp tại cửa hàng 81 Trần Quang Diệu, gian hàng Shopee và giao hàng toàn quốc.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Mở đầu */}
      <section className="overflow-hidden border-b border-line bg-blush">
        <div className="container-page grid items-center gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-16 lg:py-18">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: 'Về GOLA' }]} className="mb-6 lg:mb-8" />
            <h1 className="heading-display hero-rise text-[2.75rem] md:text-6xl lg:text-[4.5rem]" style={{ ['--d' as string]: '100ms' }}>
              {noWidow('Mềm mại, nữ tính cho từng ngày')}
            </h1>
            <p className="hero-rise mt-6 max-w-lg text-[0.9375rem] leading-relaxed text-muted lg:text-base" style={{ ['--d' as string]: '200ms' }}>
              {noWidow(
                'GOLA Designs là thương hiệu thời trang nữ tự thiết kế tại TP.HCM, dành cho những cô gái trẻ yêu phong cách nhẹ nhàng, thanh lịch và dễ mặc hằng ngày — từ giảng đường, văn phòng đến những dịp lễ Tết.',
              )}
            </p>
          </div>
          <div className="relative grid grid-cols-2 gap-3.5 md:gap-6 lg:col-span-6">
            <div className="hero-unveil relative aspect-3/4 overflow-hidden rounded-[3px]">
              <Image src="/images/products/dam-ren-trang-duoi-ca/01.jpg" alt="Đầm ren trắng dáng dài của GOLA" fill preload sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
            </div>
            <div className="hero-unveil relative mt-12 aspect-3/4 overflow-hidden rounded-[3px] md:mt-20" style={{ ['--d' as string]: '250ms' }}>
              <Image src="/images/products/ao-dai-xuan-cat/01.jpg" alt="Áo dài Xuân Cát xanh xám của GOLA" fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 3 trụ cột */}
      <section className="bg-white py-15 lg:py-24">
        <div className="container-page">
          <SectionHeading title="Thiết kế riêng, gần gũi" />
          <ul className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-7">
            {pillars.map((p) => (
              <li key={p.title} className="border-t border-ink pt-6">
                <h3 className="font-serif text-2xl lg:text-3xl">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{noWidow(p.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <UspSection image={{ src: '/images/products/set-ao-ren-den-chan-vay-xam-nau/02.jpg', alt: 'Set áo ren đen và chân váy xám nâu của GOLA' }} />
    </>
  )
}
