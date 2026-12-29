'use client'

import { Drawer } from 'antd'
import Link from 'next/link'
import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { measureGuide } from '@/data/size-chart'
import SizeTable from './SizeTable'

/** F-03: mở bảng size dạng drawer (phải trên desktop, trượt từ đáy trên mobile). */
export default function SizeGuideButton() {
  const [open, setOpen] = useState(false)
  // Drawer antd chỉ mount khi cần (tránh giá trị thời gian lúc prerender)
  const [mounted, setMounted] = useState(false)
  const [mobile, setMobile] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMobile(window.matchMedia('(max-width: 767px)').matches)
          setMounted(true)
          setOpen(true)
        }}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-1.5 text-[0.8125rem] text-rose underline decoration-rose/40 underline-offset-4 transition-colors hover:decoration-rose"
      >
        <Icon name="ruler" size={16} />
        Xem bảng size
      </button>
      {mounted && (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          placement={mobile ? 'bottom' : 'right'}
          size={mobile ? '88svh' : 'min(92vw, 44rem)'}
          title={<span className="font-serif text-2xl font-medium">Bảng size & cách chọn size</span>}
          closeIcon={<Icon name="close" size={20} />}
          styles={{ header: { borderBottom: '1px solid var(--color-line)' }, body: { background: 'var(--color-cream)' } }}
        >
          <div className="space-y-6">
            <SizeTable compact />
            <dl className="border-t border-ink/80">
              {measureGuide.map((g) => (
                <div key={g.title} className="border-b border-line py-3.5">
                  <dt className="font-serif text-lg">{g.title}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-muted">{g.text}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/bang-size"
              className="inline-flex items-center gap-2 text-sm text-rose underline underline-offset-4"
              onClick={() => setOpen(false)}
            >
              Xem hướng dẫn đầy đủ <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        </Drawer>
      )}
    </>
  )
}
