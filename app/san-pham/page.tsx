import type { Metadata } from 'next'
import { Suspense } from 'react'
import CatalogView, { CatalogSkeleton } from '@/components/product/CatalogView'
import PageBanner from '@/components/ui/PageBanner'
import { getProduct } from '@/data/products'
import { store } from '@/data/store'
import { parseCatalogQuery } from '@/lib/catalog'

/** Ảnh banner lấy từ ảnh đầu của 2 sản phẩm: trái cận nửa người, phải toàn thân */
const BANNER_SLUGS = { left: 'dam-tre-vai-do-ruou-vang', right: 'dam-den-tre-vai-dang-xoe' } as const

function bannerImage(slug: string) {
  const product = getProduct(slug)
  return { src: product?.images[0] ?? '', alt: product?.imageAlt ?? '' }
}

export const metadata: Metadata = {
  title: 'Sản phẩm',
  description:
    'Catalogue GOLA Designs: đầm & váy, áo kiểu & set đồ, áo dài cách tân và set Tết — lọc theo danh mục và bộ sưu tập.',
}

async function Catalog({ searchParams }: { searchParams: PageProps<'/san-pham'>['searchParams'] }) {
  const query = parseCatalogQuery(await searchParams)
  return <CatalogView query={query} />
}

export default function ProductsPage({ searchParams }: PageProps<'/san-pham'>) {
  return (
    <>
      <PageBanner
        title="Sản phẩm"
        tagline={store.tagline}
        crumbs={[{ label: 'Sản phẩm' }]}
        images={{
          left: bannerImage(BANNER_SLUGS.left),
          right: bannerImage(BANNER_SLUGS.right),
        }}
      />
      {/* searchParams là dữ liệu URL → đặt sau Suspense (cacheComponents) */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </>
  )
}
