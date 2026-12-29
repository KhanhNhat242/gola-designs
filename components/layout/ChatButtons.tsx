'use client'

import { useState } from 'react'
import Icon, { SocialIcon } from '@/components/ui/Icon'
import { store } from '@/data/store'

/**
 * F-04: cụm nút chat nổi cố định góc dưới phải trên mọi trang.
 * Desktop: luôn hiện 2 nút. Mobile: 1 nút gọn, chạm để mở Zalo / Messenger
 * (không che nội dung & nút bấm của trang).
 */
export default function ChatButtons() {
  const [open, setOpen] = useState(false)

  const item =
    'group relative inline-flex size-12 items-center justify-center rounded-full shadow-[0_10px_30px_-10px_rgba(17,17,17,0.45)] transition-all duration-300 hover:-translate-y-0.5 md:size-13'
  const label =
    'pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-ink px-3 py-1.5 text-xs text-white transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100'

  return (
    <div className="fixed bottom-[calc(1rem+var(--sticky-bar-h,0px))] right-4 z-40 flex flex-col items-end gap-3 transition-[bottom] duration-300 md:bottom-[calc(1.5rem+var(--sticky-bar-h,0px))] md:right-6 lg:bottom-6">
      <div
        id="chat-options"
        className={`flex flex-col items-end gap-3 transition-all duration-300 md:visible md:translate-y-0 md:opacity-100 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        <a
          href={store.zalo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat với GOLA Designs qua Zalo (mở tab mới)"
          className={`${item} bg-white text-zalo [--zalo-text:var(--color-white)]`}
        >
          <SocialIcon name="zalo" size={30} />
          <span className={label}>Chat Zalo</span>
        </a>
        <a
          href={store.messenger}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat với GOLA Designs qua Messenger (mở tab mới)"
          className={`${item} bg-ink text-white ring-1 ring-white/25`}
        >
          <SocialIcon name="messenger" size={24} />
          <span className={label}>Chat Messenger</span>
        </a>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-options"
        aria-label={open ? 'Đóng lựa chọn chat' : 'Chat với GOLA qua Zalo hoặc Messenger'}
        className={`${item} bg-ink text-white ring-1 ring-white/25 md:hidden`}
      >
        {open ? <Icon name="close" size={20} /> : <SocialIcon name="messenger" size={24} />}
        {!open && <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-zalo" aria-hidden />}
      </button>
    </div>
  )
}
