import type { Metadata } from 'next'
import Link from 'next/link'
import LookbookGallery from '@/components/lookbook/LookbookGallery'
import PageHeader from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import { collections } from '@/data/collections'
import { lookbookItems, lookbookVideos } from '@/data/lookbook'
import { getLookProductNames } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Lookbook',
  description: 'Lookbook ảnh và video của GOLA Designs theo từng bộ sưu tập: Lady Grace – The Festival Season, Xuân Thì 27 – Tết Đinh Mùi.',
}

export default function LookbookPage() {
  return (
    <>
      <PageHeader
        title="Lookbook"
        description="Những khung hình nhẹ nhàng trên nền hồng phấn và xanh rêu — chạm vào ảnh để xem lớn và mua đúng look nàng thích."
        crumbs={[{ label: 'Lookbook' }]}
        image={{ src: '/images/lookbook/lady-grace-poster.jpg', alt: 'Ảnh bìa BST Lady Grace – The Festival Season', position: 'object-[72%_center]' }}
      >
        <nav aria-label="Chuyển nhanh tới bộ sưu tập" className="flex flex-wrap gap-2">
          {collections.map((c) => (
            <Link key={c.slug} href={`#${c.slug}`} className="inline-flex h-10 items-center rounded-full border border-ink/20 bg-white/70 px-4.5 text-[0.8125rem] transition-colors hover:border-ink hover:bg-white">
              {c.name}
            </Link>
          ))}
          <Link href="#video" className="inline-flex h-10 items-center rounded-full border border-ink/20 bg-white/70 px-4.5 text-[0.8125rem] transition-colors hover:border-ink">
            Video
          </Link>
        </nav>
      </PageHeader>

      {collections.map((c, i) => {
        const items = lookbookItems.filter((l) => l.collection === c.slug)
        if (items.length === 0) return null
        return (
          <section
            key={c.slug}
            id={c.slug}
            aria-labelledby={`${c.slug}-title`}
            className={`py-15 lg:py-24 ${i % 2 ? 'border-t border-line bg-white' : 'bg-cream'}`}
          >
            <div className="container-page">
              <SectionHeading id={`${c.slug}-title`}
                eyebrow={c.subtitle}
                title={c.name}
                description={c.description}
                action={{ label: 'Xem sản phẩm BST', href: `/bo-suu-tap/${c.slug}` }}
              />
              <LookbookGallery items={items} productNames={getLookProductNames(items)} />
            </div>
          </section>
        )
      })}

      {/* Video — tắt tiếng, không tự phát (F-07) */}
      <section id="video" aria-labelledby="video-title" className="bg-blush py-15 lg:py-24">
        <div className="container-page">
          <SectionHeading id="video-title" title="Thước phim từ GOLA" description="Video được tắt tiếng sẵn — nàng bấm phát để xem chuyển động của từng thiết kế." align="center" />
          <ul className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7">
            {lookbookVideos.map((v, i) => (
              <li key={v.id} className={i === 2 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-full' : ''}>
                <figure>
                  <div className="overflow-hidden rounded-[4px] bg-ink">
                    <video
                      className="aspect-9/16 w-full object-cover"
                      src={v.src}
                      poster={v.poster}
                      controls
                      muted
                      playsInline
                      preload="none"
                      aria-label={v.title}
                    />
                  </div>
                  <figcaption className="mt-3 font-serif text-xl">{v.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
