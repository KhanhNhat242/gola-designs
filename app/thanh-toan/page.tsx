import type { Metadata } from 'next'
import CheckoutView from '@/components/cart/CheckoutView'
import { Breadcrumbs } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Thanh toán',
  description: 'Thanh toán đơn hàng GOLA Designs — giao hàng toàn quốc. Bản demo, không thu tiền thật.',
  robots: { index: false },
}

export default function CheckoutPage() {
  return (
    <section className="bg-cream pb-15 pt-8 lg:pb-24 lg:pt-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Giỏ hàng', href: '/gio-hang' }, { label: 'Thanh toán' }]} className="mb-5" />
        <h1 className="heading-display mb-8 text-[2.75rem] md:text-6xl lg:mb-12">Thanh toán</h1>
        <CheckoutView />
      </div>
    </section>
  )
}
