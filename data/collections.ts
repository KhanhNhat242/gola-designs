import type { Collection } from '@/types'

// Thêm BST mới = thêm một bản ghi vào mảng này (mới nhất đặt đầu).
export const collections: Collection[] = [
  {
    slug: 'lady-grace-the-festival-season',
    name: 'Lady Grace – The Festival Season',
    subtitle: 'BST mùa lễ hội',
    description:
      'Những chiếc đầm trễ vai, ren trắng và lụa đen mềm mại cho mùa lễ hội — nữ tính, thanh lịch mà vẫn dễ mặc hằng ngày.',
    cover: '/images/products/dam-tre-vai-do-ruou-vang/01.jpg',
    poster: '/images/lookbook/lady-grace-poster.jpg',
    banner: {
      alt: 'Người mẫu mặc đầm trễ vai đỏ rượu vang BST Lady Grace đứng trước tường hồng phấn',
      desktop: { src: '/images/hero/lady-grace-banner.png', width: 1916, height: 821 },
      mobile: { src: '/images/products/dam-tre-vai-do-ruou-vang/01.jpg', width: 1638, height: 2048 },
    },
    fromTicket: true,
  },
  {
    // Bổ sung theo chữ in trên ảnh tư liệu Drive (xem Nhật ký thay đổi REQUIREMENTS)
    slug: 'xuan-thi-27-tet-dinh-mui',
    name: 'Xuân Thì 27 – Tết Đinh Mùi',
    subtitle: 'BST áo dài & set Tết',
    description:
      'Áo dài cách tân lụa tơ, bà ba và set gấm hoạ tiết truyền thống — sắc vàng nhạt, xanh bạc hà và tím pastel cho mùa xuân mới.',
    cover: '/images/products/ao-dai-xuan-cat/01.jpg',
    poster: '/images/lookbook/xuan-thi-xuan-cat-poster.jpg',
    fromTicket: false,
  },
]

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug)
}
