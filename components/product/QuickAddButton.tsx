'use client'

import { App } from 'antd'
import { cartStore } from '@/lib/cart-store'
import type { Product } from '@/types'
import Icon from '@/components/ui/Icon'

/** Thêm nhanh từ thẻ sản phẩm (size M mặc định, đổi được trong giỏ). */
export default function QuickAddButton({ product }: { product: Pick<Product, 'slug' | 'name' | 'sizes' | 'colors'> }) {
  const { message } = App.useApp()
  const size = product.sizes.includes('M') ? 'M' : product.sizes[0]

  return (
    <button
      type="button"
      onClick={() => {
        cartStore.add({ slug: product.slug, size, color: product.colors[0]?.name ?? '', quantity: 1 })
        message.success(`Đã thêm “${product.name}” (size ${size}) vào giỏ`)
      }}
      aria-label={`Thêm nhanh ${product.name}, size ${size}, vào giỏ`}
      className="inline-flex h-10 w-full items-center justify-center gap-2 border border-ink bg-white/95 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur transition-colors duration-300 hover:bg-ink hover:text-white md:h-11 md:text-xs"
    >
      <Icon name="plus" size={14} />
      Thêm nhanh · size {size}
    </button>
  )
}
