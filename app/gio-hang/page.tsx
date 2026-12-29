import type { Metadata } from 'next'
import CartView from '@/components/cart/CartView'
import { Breadcrumbs } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Giỏ hàng',
  description: 'Giỏ hàng của nàng tại GOLA Designs.',
  robots: { index: false },
}

export default function CartPage() {
  return (
    <section className="bg-cream pb-15 pt-8 lg:pb-24 lg:pt-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Giỏ hàng' }]} className="mb-5" />
        <h1 className="heading-display mb-8 text-[2.75rem] md:text-6xl lg:mb-12">Giỏ hàng</h1>
        <CartView />
      </div>
    </section>
  )
}
