import Image from 'next/image'
import Icon from '@/components/ui/Icon'
import { customerPraises, store } from '@/data/store'
import { noWidow } from '@/lib/format'

/* Social proof (REQUIREMENTS 3.5.2): chỉ số liệu thật trong phiếu (335.000 theo dõi, 4,6/5 · 99 đánh giá)
   và 4 ý khách khen — trình bày bằng chữ, không trích dẫn có tên người, không thẻ số liệu trang trí. */
export default function UspSection({ image }: { image?: { src: string; alt: string } }) {
  return (
    <section aria-labelledby="usp-title" className="border-t border-line bg-cream py-15 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        {image && (
          <div className="relative aspect-4/5 overflow-hidden rounded-[3px] lg:col-span-4">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
          </div>
        )}

        <div className={image ? 'lg:col-span-8' : 'lg:col-span-5'}>
          <h2 id="usp-title" className="heading-display text-[2.375rem] md:text-5xl lg:text-[3.5rem]">
            {noWidow('Điều khách hay khen')}
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted lg:text-base">
            {noWidow(
              `Tổng hợp từ nhận xét trên fanpage — nơi khoảng ${store.followers} người theo dõi GOLA — và trên Google, nơi GOLA được ${store.rating.score}/5 từ ${store.rating.count} đánh giá.`,
            )}
          </p>
          <a
            href={store.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-rose underline decoration-rose/40 underline-offset-4 transition-colors hover:decoration-rose"
          >
            Xem đánh giá trên Google
            <Icon name="arrowRight" size={15} />
            <span className="sr-only">(mở tab mới)</span>
          </a>

          {image && <PraiseList className="mt-10 lg:mt-12" />}
        </div>

        {!image && <PraiseList className="lg:col-span-7" />}
      </div>
    </section>
  )
}

function PraiseList({ className = '' }: { className?: string }) {
  return (
    <ul className={`border-t border-ink/80 ${className}`}>
      {customerPraises.map((p) => (
        <li key={p.key} className="border-b border-line py-5 font-serif text-[1.625rem] leading-snug md:text-[2rem] lg:py-6 lg:text-[2.25rem]">
          {noWidow(p.title)}
        </li>
      ))}
    </ul>
  )
}
