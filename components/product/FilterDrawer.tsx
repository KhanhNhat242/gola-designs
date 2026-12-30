'use client'

import { Drawer } from 'antd'
import { useState, type MouseEvent, type ReactNode } from 'react'
import Icon from '@/components/ui/Icon'

/** F-01 (mobile/tablet): mở bộ lọc trong drawer; chọn một lựa chọn (link) thì đóng lại. */
export default function FilterDrawer({ activeCount, children }: { activeCount: number; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  // Drawer antd chỉ mount khi cần (tránh giá trị thời gian lúc prerender)
  const [mounted, setMounted] = useState(false)

  const closeOnLink = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMounted(true)
          setOpen(true)
        }}
        aria-haspopup="dialog"
        className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap border border-field bg-white px-3 text-sm text-ink transition-colors hover:border-ink sm:px-4 lg:hidden"
      >
        <Icon name="filter" size={16} />
        Bộ lọc
        {activeCount > 0 && (
          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[0.6875rem] font-semibold leading-5 text-white">
            {activeCount}
          </span>
        )}
      </button>
      {mounted && (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          placement="left"
          size="min(88vw, 22rem)"
          title={<span className="font-serif text-2xl font-medium">Lọc sản phẩm</span>}
          closeIcon={<Icon name="close" size={20} />}
          styles={{ header: { borderBottom: '1px solid var(--color-line)' } }}
        >
          <div onClickCapture={closeOnLink}>{children}</div>
        </Drawer>
      )}
    </>
  )
}
