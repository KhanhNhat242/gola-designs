'use client'

import { App } from 'antd'
import { cartStore } from '@/lib/cart-store'
import type { Product } from '@/types'
import Icon from '@/components/ui/Icon'

/** Thêm nhanh từ thẻ sản phẩm (size M mặc định, đổi được trong giỏ). */
export default function QuickAddButton({
  product,
  variant = 'full',
}: {
  product: Pick<Product, 'slug' | 'name' | 'sizes' | 'colors'>
  /** icon: nút "+" tròn nhỏ (thẻ Shop the look) · solid: nút "+" tròn đen (thẻ "Có thể nàng cũng thích") */
  variant?: 'full' | 'icon' | 'solid'
}) {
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
      className={
        variant === 'solid'
          ? 'inline-flex size-12 items-center justify-center rounded-full bg-ink text-white shadow-lg shadow-ink/20 transition-[background-color,scale] duration-300 hover:scale-105 hover:bg-rose'
          : variant === 'icon'
          ? 'inline-flex size-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white'
          : 'inline-flex h-10 w-full items-center justify-center gap-2 border border-ink bg-white/95 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur transition-colors duration-300 hover:bg-ink hover:text-white md:h-11 md:text-xs'
      }
    >
      <Icon name="plus" size={variant === 'full' ? 14 : 18} />
      {variant === 'full' && <>Thêm nhanh · size {size}</>}
    </button>
  )
}
