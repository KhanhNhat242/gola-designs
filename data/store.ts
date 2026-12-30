import type { StoreInfo } from '@/types'

const LAT = 10.7900752
const LNG = 106.6780474

// Nguồn: REQUIREMENTS mục 2–3. Không sửa chính tả.
export const store: StoreInfo = {
  name: 'GOLA Designs',
  tagline: 'soft, feminine pieces for everyday moments',
  address: '81 Trần Quang Diệu, phường Nhiêu Lộc, TP.HCM',
  phoneDisplay: '093 162 0048',
  phoneHref: 'tel:0931620048',
  instagram: { handle: 'Gola.designs', url: 'https://www.instagram.com/gola.designs/' },
  facebook: 'https://www.facebook.com/gola.designs/',
  messenger: 'https://m.me/gola.designs',
  zalo: 'https://zalo.me/0931620048',
  googleMaps:
    'https://www.google.com/maps/place/GOLA+Designs/@10.7900805,106.6754725,17z/data=!3m1!4b1!4m6!3m5!1s0x31752f5b51cfc4bb:0xa0925058db3c0386!8m2!3d10.7900752!4d106.6780474!16s%2Fg%2F11hgkrcv2g',
  directions: `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`,
  mapEmbed: `https://maps.google.com/maps?q=${LAT},${LNG}&z=17&hl=vi&output=embed`,
  coordinates: { lat: LAT, lng: LNG },
  followers: '335.000',
  rating: { score: '4,6', count: 99 },
  // Đã xác nhận 2026-12-30 (REQUIREMENTS F-05)
  openingHours: { value: '9:00 – 22:00', isPlaceholder: false },
}

/** Section "Về GOLA" trên trang chủ (REQUIREMENTS 3.4): câu chuyện thương hiệu + 3 trụ cột */
export const brandStory = {
  title: 'Mềm mại, nữ tính cho từng ngày',
  intro:
    'GOLA Designs là thương hiệu thời trang nữ tự thiết kế tại TP.HCM, dành cho những cô gái trẻ yêu phong cách nhẹ nhàng, thanh lịch và dễ mặc hằng ngày — từ giảng đường, văn phòng đến những dịp lễ Tết.',
  eyebrow: 'Về GOLA · Thương hiệu tự thiết kế',
  portrait: { src: '/images/products/dam-ren-trang-duoi-ca/01.jpg', alt: 'Người mẫu mặc đầm ren trắng dáng dài của GOLA' },
  /** Ảnh tròn nhỏ cạnh số liệu: ảnh thiết kế GOLA (trang trí), KHÔNG phải ảnh khách hàng */
  thumbs: [
    '/images/products/dam-tre-vai-do-ruou-vang/01.jpg',
    '/images/products/ao-dai-xuan-cat/01.jpg',
    '/images/products/dam-lua-den-dang-dai/01.jpg',
  ],
}

/** Các ý khách khen có trong phiếu (mục 3.4) — chỉ diễn đạt lại, không gắn tên người. */
export const customerPraises = [
  { key: 'fabric', title: 'Chất vải mịn, mát, không bí da' },
  { key: 'style', title: 'Mẫu dễ phối cho nhiều dịp' },
  { key: 'price', title: 'Giá hợp lý' },
  { key: 'staff', title: 'Nhân viên nhiệt tình' },
] as const

/** PLACEHOLDER: chính sách đổi trả / vận chuyển chưa có trong phiếu — cần sale xác nhận. */
export const policies = {
  shipping: { value: 'Giao hàng toàn quốc. Phí và thời gian giao: đang cập nhật.', isPlaceholder: true },
  returns: { value: 'Chính sách đổi trả: đang cập nhật, vui lòng nhắn GOLA để được hỗ trợ.', isPlaceholder: true },
  bankTransfer: { value: 'Thông tin tài khoản sẽ được GOLA gửi qua Zalo sau khi xác nhận đơn.', isPlaceholder: true },
}
