import type { Metadata } from 'next'
import { Suspense } from 'react'
import CatalogView, { CatalogSkeleton } from '@/components/product/CatalogView'
import PageHeader from '@/components/ui/PageHeader'
import { parseCatalogQuery } from '@/lib/catalog'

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
      <PageHeader
        title="Tất cả sản phẩm"
        description="Thiết kế mềm mại, nữ tính cho những khoảnh khắc thường ngày — chọn theo danh mục hoặc bộ sưu tập."
        crumbs={[{ label: 'Sản phẩm' }]}
        image={{ src: '/images/lookbook/lady-grace-nhom-1.jpg', alt: 'Các mẫu đầm của BST Lady Grace', position: 'object-[center_30%]' }}
      />
      {/* searchParams là dữ liệu URL → đặt sau Suspense (cacheComponents) */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </>
  )
}
