import type { Category, CategorySlug, HomeCategorySlide } from '@/types'

export const categories: Category[] = [
  {
    slug: 'dam-vay',
    name: 'Đầm & váy',
    shortName: 'Đầm & váy',
    description: 'Đầm lụa, đầm ren và váy xoè nữ tính cho đi làm, đi chơi và những buổi tiệc nhẹ.',
    image: '/images/products/dam-ren-trang-tay-loe/01.jpg',
  },
  {
    slug: 'ao-kieu-set-do',
    name: 'Áo kiểu & set đồ',
    shortName: 'Áo kiểu',
    description: 'Áo kiểu và set đồ dễ phối, mặc hằng ngày từ văn phòng đến cà phê cuối tuần.',
    image: '/images/products/set-ao-ren-den-chan-vay-xam-nau/01.jpg',
  },
  {
    slug: 'ao-dai-cach-tan',
    name: 'Áo dài cách tân',
    shortName: 'Áo dài',
    description: 'Áo dài cách tân bằng lụa và tơ, thanh thoát cho mùa xuân và những dịp đặc biệt.',
    image: '/images/products/ao-dai-xuan-son/01.jpg',
  },
  {
    slug: 'set-tet',
    name: 'Set Tết',
    shortName: 'Set Tết',
    description: 'Set Tết bằng gấm lụa hoạ tiết truyền thống, rạng rỡ trong từng buổi du xuân.',
    image: '/images/products/ba-ba-duyen-y/01.jpg',
  },
]

/**
 * Carousel 4 danh mục trên trang chủ (REQUIREMENTS 3.5.2): thứ tự slide theo mảng này.
 * Gần Tết: Set Tết & Áo dài cách tân đứng đầu — sau Tết chỉ cần đổi thứ tự, không sửa layout.
 */
export const homeCategorySlides: HomeCategorySlide[] = [
  { slug: 'set-tet', badge: 'Mùa Tết', focus: 'center 22%' },
  { slug: 'ao-dai-cach-tan', badge: 'Xuân Thì 27', focus: 'center 12%' },
  { slug: 'dam-vay', focus: 'center 20%' },
  { slug: 'ao-kieu-set-do', focus: 'center 20%' },
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categories.some((c) => c.slug === value)
}
