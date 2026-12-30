import CategoryCarousel, { type CategorySlideData } from '@/components/home/CategoryCarousel'
import { getCategory, homeCategorySlides } from '@/data/categories'
import { countByCategory } from '@/lib/catalog'

/* Carousel ghim theo cuộn (REQUIREMENTS 3.5.2): dữ liệu chuẩn bị ở server, tương tác ở client. */
export default function FeaturedCategories() {
  const slides: CategorySlideData[] = homeCategorySlides.flatMap(({ slug, badge, focus }) => {
    const c = getCategory(slug)
    return c
      ? [
          {
            slug: c.slug,
            name: c.name,
            description: c.description,
            image: c.image,
            href: `/san-pham?danh-muc=${c.slug}`,
            count: countByCategory(c.slug),
            badge,
            focus,
          },
        ]
      : []
  })

  return <CategoryCarousel slides={slides} />
}
