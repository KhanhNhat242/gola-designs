import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Không tìm thấy trang',
}

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-cream py-20">
      <div className="container-page flex flex-col items-center text-center">
        <p className="font-serif text-[7rem] italic leading-none text-pink md:text-[10rem]">404</p>
        <h1 className="heading-display mt-2 text-4xl md:text-5xl">Trang này không tồn tại</h1>
        <p className="mt-4 max-w-sm text-[0.9375rem] text-muted">Có thể đường dẫn đã thay đổi. Nàng quay lại trang chủ hoặc xem sản phẩm mới nhé.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="btn btn-primary">
            Về trang chủ
          </Link>
          <Link href="/san-pham" className="btn btn-outline">
            Xem sản phẩm
          </Link>
        </div>
      </div>
    </section>
  )
}
