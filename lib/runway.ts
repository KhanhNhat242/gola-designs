import { collections } from '@/data/collections'
import { lookbookItems } from '@/data/lookbook'
import { products } from '@/data/products'
import { sortProducts } from '@/lib/catalog'
import type { Product } from '@/types'

/** Số mẫu cùng BST hiện dưới món chính trong sidebar */
const RELATED_COUNT = 4

export interface RunwayProduct {
  slug: string
  name: string
  price: number
  image: string
  imageAlt: string
  sizes: Product['sizes']
  colors: Product['colors']
}

export interface RunwayLook {
  id: string
  /** Số thứ tự hiển thị: LOOK 01, 02… */
  number: number
  src: string
  alt: string
  collection: { slug: string; name: string; description: string }
  /** Món có trong look */
  main: RunwayProduct
  /** Mẫu cùng bộ sưu tập (không phải món trong look) */
  related: RunwayProduct[]
}

const toRunwayProduct = (p: Product): RunwayProduct => ({
  slug: p.slug,
  name: p.name,
  price: p.price,
  image: p.images[0],
  imageAlt: p.imageAlt,
  sizes: p.sizes,
  colors: p.colors,
})

/** F-07 Runway: các ảnh lookbook toàn thân (dọc) có gắn sản phẩm, theo thứ tự BST trong data. */
export function getRunwayLooks(): RunwayLook[] {
  const looks: RunwayLook[] = []
  for (const item of lookbookItems) {
    if (item.shape !== 'portrait' || !item.productSlug) continue
    const product = products.find((p) => p.slug === item.productSlug)
    const collection = collections.find((c) => c.slug === item.collection)
    if (!product || !collection) continue
    const related = sortProducts(
      products.filter((p) => p.collection === collection.slug && p.slug !== product.slug),
      'moi-nhat',
    )
      // Lệch điểm bắt đầu theo look để mỗi look gợi ý khác nhau
      .slice(looks.length % 2)
      .slice(0, RELATED_COUNT)
    looks.push({
      id: item.id,
      number: looks.length + 1,
      src: item.src,
      alt: item.alt,
      collection: { slug: collection.slug, name: collection.name, description: collection.description },
      main: toRunwayProduct(product),
      related: related.map(toRunwayProduct),
    })
  }
  return looks
}
