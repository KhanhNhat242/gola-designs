// Type dùng chung cho dữ liệu thương hiệu GOLA Designs.

export type CategorySlug = 'dam-vay' | 'ao-kieu-set-do' | 'ao-dai-cach-tan' | 'set-tet'

export type Size = 'S' | 'M' | 'L' | 'XL'

export interface StoreInfo {
  name: string
  tagline: string
  address: string
  phoneDisplay: string
  phoneHref: string
  instagram: { handle: string; url: string }
  facebook: string
  messenger: string
  zalo: string
  googleMaps: string
  directions: string
  mapEmbed: string
  coordinates: { lat: number; lng: number }
  followers: string
  rating: { score: string; count: number }
  openingHours: { value: string; isPlaceholder: boolean }
}

export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
  image: string
}

/** Một slide trong carousel danh mục trang chủ */
export interface HomeCategorySlide {
  slug: CategorySlug
  /** Nhãn mùa vụ nhỏ, ví dụ "Mùa Tết" */
  badge?: string
  /** object-position cho ảnh khi bị cắt theo khung */
  focus?: string
}

export interface ImageAsset {
  src: string
  width: number
  height: number
}

export interface Collection {
  slug: string
  name: string
  subtitle: string
  description: string
  cover: string
  poster: string
  /** Ảnh hero trang chủ: banner ngang (desktop, người mẫu ở giữa) + ảnh dọc (mobile) */
  banner?: {
    alt: string
    desktop: ImageAsset
    mobile: ImageAsset
  }
  /** BST nằm trong phiếu (true) hay bổ sung từ ảnh tư liệu (false) */
  fromTicket: boolean
}

export interface ProductColor {
  name: string
  swatch: string
}

export interface Product {
  slug: string
  name: string
  /** Tên mô tả tạm, chờ sale xác nhận tên mẫu thật */
  isPlaceholderName?: boolean
  category: CategorySlug
  collection: string
  /** Giá VND. PLACEHOLDER: phiếu không có giá */
  price: number
  isPlaceholderPrice: boolean
  sizes: Size[]
  /** Size hết hàng — chỉ điền khi có dữ liệu tồn kho thật (hiển thị "Hết size M") */
  soldOutSizes?: Size[]
  colors: ProductColor[]
  images: string[]
  imageAlt: string
  material: string
  description: string
  /** Thứ tự mới → cũ, số lớn hơn là mới hơn */
  addedOrder: number
}

export interface SizeRow {
  size: Size
  bust: string
  waist: string
  hip: string
  height: string
  weight: string
}

export interface LookbookItem {
  id: string
  src: string
  alt: string
  collection: string
  productSlug?: string
  /** Tỉ lệ khung trong lưới so le */
  shape: 'portrait' | 'tall' | 'square' | 'landscape'
}

export interface LookbookVideo {
  id: string
  src: string
  poster: string
  title: string
}

export interface CartLine {
  slug: string
  size: Size
  color: string
  quantity: number
}
