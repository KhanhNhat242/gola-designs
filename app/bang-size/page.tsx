import type { Metadata } from 'next'
import Image from 'next/image'
import SizeTable from '@/components/product/SizeTable'
import { SocialIcon } from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import { measureGuide } from '@/data/size-chart'
import { store } from '@/data/store'
import { noWidow } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Bảng size',
  description: 'Bảng size và hướng dẫn tự đo số đo để chọn size đầm, áo, áo dài GOLA Designs vừa vặn nhất.',
}

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader
        title="Bảng size"
        description="Chỉ cần một chiếc thước dây và vài phút — nàng sẽ tìm được size vừa vặn nhất với mình."
        crumbs={[{ label: 'Bảng size' }]}
      />

      <section className="bg-cream py-15 lg:py-24" aria-labelledby="bang-so-do">
        <div className="container-page">
          <SectionHeading id="bang-so-do" title="Bảng số đo theo size" />
          <div>
            <SizeTable />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-15 lg:py-24" aria-labelledby="cach-do">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="cach-do" title="Cách tự đo số đo" />
            <dl className="border-t border-ink/80">
              {measureGuide.map((g) => (
                <div key={g.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <dt className="font-serif text-xl">{g.title}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-muted">{noWidow(g.text)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-[3px] lg:col-span-5">
            <Image
              src="/images/products/dam-cape-kem-xep-ly/03.jpg"
              alt="Người mẫu mặc đầm cape kem xếp ly vừa vặn"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-blush py-14 lg:py-20" aria-labelledby="tu-van-size">
        <div className="container-page flex flex-col items-center text-center">
          <h2 id="tu-van-size" className="heading-display text-4xl md:text-5xl">
            {noWidow('Nhắn GOLA để được tư vấn size')}
          </h2>
          <p className="mt-4 max-w-md text-[0.9375rem] text-muted">
            {noWidow('Gửi chiều cao, cân nặng và mẫu nàng thích — nhân viên GOLA sẽ gợi ý size phù hợp.')}
          </p>
          <div className="mt-8 flex w-full max-w-md gap-3">
            <a href={store.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1" aria-label="Tư vấn size qua Zalo (mở tab mới)">
              <span className="text-white [--zalo-text:var(--color-ink)]">
                <SocialIcon name="zalo" size={20} />
              </span>
              Zalo
            </a>
            <a href={store.messenger} target="_blank" rel="noopener noreferrer" className="btn btn-outline flex-1 bg-white" aria-label="Tư vấn size qua Messenger (mở tab mới)">
              <SocialIcon name="messenger" size={18} />
              Messenger
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
