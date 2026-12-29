export interface NavItem {
  label: string
  href: string
}

// Menu chính (REQUIREMENTS mục 5): 5 mục + giỏ hàng.
export const mainNav: NavItem[] = [
  { label: 'Sản phẩm', href: '/san-pham' },
  { label: 'Bộ sưu tập', href: '/bo-suu-tap' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'Về GOLA', href: '/gioi-thieu' },
  { label: 'Cửa hàng', href: '/cua-hang' },
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Mua sắm',
    items: [
      { label: 'Tất cả sản phẩm', href: '/san-pham' },
      { label: 'Đầm & váy', href: '/san-pham?danh-muc=dam-vay' },
      { label: 'Áo dài cách tân', href: '/san-pham?danh-muc=ao-dai-cach-tan' },
      { label: 'Set Tết', href: '/san-pham?danh-muc=set-tet' },
    ],
  },
  {
    title: 'Hỗ trợ',
    items: [
      { label: 'Bảng size', href: '/bang-size' },
      { label: 'Giỏ hàng', href: '/gio-hang' },
      { label: 'Lookbook', href: '/lookbook' },
      { label: 'Về GOLA', href: '/gioi-thieu' },
    ],
  },
]
