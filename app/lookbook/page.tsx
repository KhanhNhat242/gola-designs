import type { Metadata } from 'next'
import LookbookGallery from '@/components/lookbook/LookbookGallery'
import RunwayLookbook from '@/components/lookbook/RunwayLookbook'
import VideoPreviewCard from '@/components/lookbook/VideoPreviewCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { collections } from '@/data/collections'
import { lookbookItems, lookbookPreviewCount, lookbookVideos } from '@/data/lookbook'
import { getLookProductNames } from '@/lib/catalog'
import { getRunwayLooks } from '@/lib/runway'

export const metadata: Metadata = {
  title: 'Lookbook',
  description: 'Lookbook ảnh và video của GOLA Designs theo từng bộ sưu tập: Lady Grace – The Festival Season, Xuân Thì 27 – Tết Đinh Mùi.',
}

export default function LookbookPage() {
  return (
    <>
      {/* Runway: sân khấu look + Shop the look (F-07) */}
      <RunwayLookbook looks={getRunwayLooks()} />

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
              <LookbookGallery items={items} productNames={getLookProductNames(items)} initialCount={lookbookPreviewCount} />
            </div>
          </section>
        )
      })}

      {/* Video — tắt tiếng, không tự phát (F-07) */}
      <section id="video" aria-labelledby="video-title" className="bg-blush py-15 lg:py-24">
        <div className="container-page">
          <SectionHeading id="video-title" title="Thước phim từ GOLA" align="center" />
          <ul className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7">
            {lookbookVideos.map((v, i) => (
              <li key={v.id} className={i === 2 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-full' : ''}>
                <VideoPreviewCard video={v} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
