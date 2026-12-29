import type { Category, CategorySlug, HomeBentoTile } from '@/types'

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
 * Bento 4 danh mục trên trang chủ (REQUIREMENTS 3.5.2): thứ tự + kích thước ô.
 * Gần Tết: Set Tết & Áo dài cách tân là ô lớn — sau Tết chỉ cần đổi mảng này, không sửa layout.
 * Cần đúng 1 ô `feature`, 1 ô `wide`, 2 ô `standard`.
 */
export const homeBento: HomeBentoTile[] = [
  { slug: 'set-tet', size: 'feature', badge: 'Mùa Tết', focus: 'center 22%' },
  { slug: 'ao-dai-cach-tan', size: 'wide', badge: 'Xuân Thì 27', focus: 'center 12%' },
  { slug: 'dam-vay', size: 'standard', focus: 'center 20%' },
  { slug: 'ao-kieu-set-do', size: 'standard', focus: 'center 20%' },
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categories.some((c) => c.slug === value)
}
