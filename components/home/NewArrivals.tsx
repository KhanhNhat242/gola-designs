import ProductCard from '@/components/product/ProductCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { getNewArrivals } from '@/lib/catalog'

export default function NewArrivals() {
  const items = getNewArrivals(8)
  return (
    <section aria-labelledby="moi-title" className="border-t border-line bg-white py-15 lg:py-24">
      <div className="container-page">
        <SectionHeading id="moi-title"
          title="Sản phẩm mới"
          description="Fanpage GOLA ra mẫu mới gần như mỗi ngày, đây là những thiết kế vừa cập nhật."
          action={{ label: 'Xem tất cả', href: '/san-pham' }}
        />
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {items.map((p, i) => (
            <div key={p.slug} className={i >= 6 ? 'hidden lg:block' : i >= 4 ? 'hidden md:block' : undefined}>
              <ProductCard product={p} index={i} showNewBadge={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
