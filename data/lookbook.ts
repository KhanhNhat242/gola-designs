import type { LookbookItem, LookbookVideo } from '@/types'

const LG = 'lady-grace-the-festival-season'
const XT = 'xuan-thi-27-tet-dinh-mui'

// Ảnh lookbook theo BST (F-07). productSlug → nút "Mua look này".
export const lookbookItems: LookbookItem[] = [
  { id: 'lg-01', src: '/images/products/dam-tre-vai-do-ruou-vang/01.jpg', alt: 'Người mẫu mặc đầm trễ vai đỏ rượu vang trên nền hồng pastel', collection: LG, productSlug: 'dam-tre-vai-do-ruou-vang', shape: 'portrait' },
  { id: 'lg-02', src: '/images/lookbook/lady-grace-poster.jpg', alt: 'Ảnh bìa BST Lady Grace – The Festival Season với đầm ren trắng dáng dài', collection: LG, productSlug: 'dam-ren-trang-duoi-ca', shape: 'landscape' },
  { id: 'lg-03', src: '/images/products/dam-lua-den-dang-dai/01.jpg', alt: 'Đầm lụa đen dáng dài ngồi trên ghế sắt trắng', collection: LG, productSlug: 'dam-lua-den-dang-dai', shape: 'portrait' },
  { id: 'lg-04', src: '/images/products/dam-cape-kem-xep-ly/01.jpg', alt: 'Đầm cape kem xếp ly thắt nơ eo trên nền hồng', collection: LG, productSlug: 'dam-cape-kem-xep-ly', shape: 'portrait' },
  { id: 'lg-05', src: '/images/products/dam-ren-trang-tay-loe/01.jpg', alt: 'Đầm ren trắng tay loe tạo dáng bên ghế sắt', collection: LG, productSlug: 'dam-ren-trang-tay-loe', shape: 'portrait' },
  { id: 'lg-06', src: '/images/lookbook/lady-grace-nhom-1.jpg', alt: 'Năm người mẫu với các mẫu đầm trắng, đỏ và đen của BST Lady Grace', collection: LG, shape: 'landscape' },
  { id: 'lg-07', src: '/images/products/dam-hoa-nhi-hai-day-dang-dai/01.jpg', alt: 'Đầm hai dây hoa nhí nền kem ngồi trên sàn', collection: LG, productSlug: 'dam-hoa-nhi-hai-day-dang-dai', shape: 'portrait' },
  { id: 'lg-08', src: '/images/products/set-ao-ren-den-chan-vay-xam-nau/01.jpg', alt: 'Set áo ren đen và chân váy xám nâu toàn thân, giày cao gót đỏ', collection: LG, productSlug: 'set-ao-ren-den-chan-vay-xam-nau', shape: 'portrait' },
  { id: 'lg-09', src: '/images/lookbook/lady-grace-chi-tiet-giay.jpg', alt: 'Cận cảnh giày búp bê đen và túi xách trên nền hồng', collection: LG, shape: 'square' },
  { id: 'lg-10', src: '/images/products/dam-ren-trang-duoi-ca/01.jpg', alt: 'Đầm ren trắng hai dây dáng dài viền bèo', collection: LG, productSlug: 'dam-ren-trang-duoi-ca', shape: 'portrait' },
  { id: 'lg-11', src: '/images/lookbook/lady-grace-nhom-2.jpg', alt: 'Năm người mẫu với áo kiểu và đầm hoa của BST Lady Grace', collection: LG, shape: 'landscape' },
  { id: 'lg-12', src: '/images/products/dam-trang-tay-ngan-chiet-eo/01.jpg', alt: 'Đầm trắng tay ngắn chiết eo ngồi cạnh túi da nâu', collection: LG, productSlug: 'dam-trang-tay-ngan-chiet-eo', shape: 'portrait' },

  { id: 'xt-01', src: '/images/products/ao-dai-xuan-y/01.jpg', alt: 'Hai người mẫu mặc áo dài Xuân Ý xanh khói và trắng ngà', collection: XT, productSlug: 'ao-dai-xuan-y', shape: 'portrait' },
  { id: 'xt-02', src: '/images/lookbook/xuan-thi-xuan-cat-poster.jpg', alt: 'Áo dài Xuân Cát xanh xám và tím pastel cầm hoa lan', collection: XT, productSlug: 'ao-dai-xuan-cat', shape: 'landscape' },
  { id: 'xt-03', src: '/images/products/ba-ba-duyen-y/01.jpg', alt: 'Set bà ba Duyên Ý vàng nhạt và tím pastel trên nền xanh rêu', collection: XT, productSlug: 'ba-ba-duyen-y', shape: 'portrait' },
  { id: 'xt-04', src: '/images/products/moc-chi/01.jpg', alt: 'Đầm lụa tay dài Mộc Chi hồng phấn và vàng nhạt', collection: XT, productSlug: 'moc-chi', shape: 'portrait' },
  { id: 'xt-05', src: '/images/lookbook/xuan-thi-collage-thi.jpg', alt: 'Ảnh ghép chi tiết các mẫu Tết: đầm lụa hồng, đầm cổ tàu và áo dài hoạ tiết bướm', collection: XT, shape: 'square' },
  { id: 'xt-06', src: '/images/products/ha-mien/01.jpg', alt: 'Set Hạ Miên áo yếm voan xanh bạc hà và quần gấm hồng', collection: XT, productSlug: 'ha-mien', shape: 'portrait' },
  { id: 'xt-07', src: '/images/lookbook/xuan-thi-tet-dinh-mui.jpg', alt: 'Ba mẫu Nguyệt Cầm, Kiều Viên và Túc Ngọc trên nền xanh rêu', collection: XT, productSlug: 'kieu-vien', shape: 'landscape' },
  { id: 'xt-08', src: '/images/products/ao-dai-xuan-son/01.jpg', alt: 'Áo dài Xuân Sơn trắng ngà khuy kết đỏ cầm quạt', collection: XT, productSlug: 'ao-dai-xuan-son', shape: 'portrait' },
  { id: 'xt-09', src: '/images/products/ao-dai-uyen-diep/02.jpg', alt: 'Áo dài Uyển Điệp hoạ tiết bướm và áo dài trắng ngà', collection: XT, productSlug: 'ao-dai-uyen-diep', shape: 'portrait' },
  { id: 'xt-10', src: '/images/products/kieu-vien/02.jpg', alt: 'Set Kiều Viên trắng toàn thân cầm túi hoa, bên rèm hồng', collection: XT, productSlug: 'kieu-vien', shape: 'portrait' },
  { id: 'xt-11', src: '/images/lookbook/xuan-thi-collage-xuan.jpg', alt: 'Ảnh ghép chi tiết áo dài và bà ba BST Xuân Thì 27', collection: XT, shape: 'square' },
  { id: 'xt-12', src: '/images/products/ba-ba-duyen-y/06.jpg', alt: 'Set bà ba Duyên Ý tím pastel ngồi bên hoa lan trắng', collection: XT, productSlug: 'ba-ba-duyen-y', shape: 'portrait' },
]

/** Số look hiện sẵn ở mỗi thư viện BST trên /lookbook; phần còn lại mở bằng nút "Xem thêm" (F-07) */
export const lookbookPreviewCount = 5

export const lookbookVideos: LookbookVideo[] = [
  { id: 'video-01', src: '/videos/lookbook-01.mp4', poster: '/images/lookbook/video-01-poster.jpg', title: 'Lady Grace — set đồ dạo phố' },
  { id: 'video-02', src: '/videos/lookbook-02.mp4', poster: '/images/lookbook/video-02-poster.jpg', title: 'Cận cảnh chi tiết áo kiểu' },
  { id: 'video-03', src: '/videos/lookbook-03.mp4', poster: '/images/lookbook/video-03-poster.jpg', title: 'Lookbook áo dài Xuân Đinh Mùi' },
]

/** Kích thước gốc theo khung, dùng cho next/image trong lưới so le. */
export const shapeSize: Record<LookbookItem['shape'], { width: number; height: number }> = {
  portrait: { width: 1638, height: 2048 },
  tall: { width: 1200, height: 1800 },
  square: { width: 2048, height: 2048 },
  landscape: { width: 2048, height: 1365 },
}
