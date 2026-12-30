import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import ChatButtons from '@/components/layout/ChatButtons'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import AntdContent from '@/components/layout/AntdContent'
import AntdProvider from '@/components/layout/AntdProvider'
import RevealObserver from '@/components/layout/RevealObserver'
import { store } from '@/data/store'
import './globals.css'

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: `${store.name} — Thời trang nữ tự thiết kế`,
    template: `%s | ${store.name}`,
  },
  description:
    'GOLA Designs — thương hiệu thời trang nữ tự thiết kế tại TP.HCM: đầm váy, áo kiểu, áo dài cách tân và set Tết. Soft, feminine pieces for everyday moments.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: store.name,
    images: [{ url: '/images/lookbook/lady-grace-poster.jpg', width: 2048, height: 1365, alt: 'BST Lady Grace – The Festival Season của GOLA Designs' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-scroll-behavior: để Next tắt scroll-behavior smooth (globals.css) khi chuyển route → trang mới mở ở đầu trang
    <html lang="vi" data-scroll-behavior="smooth" className={`${beVietnam.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AntdProvider>
          <Header />
          <main id="noi-dung" className="flex-1">
            {/* antd registry/App dùng giá trị không ổn định khi render → nằm trong Suspense
                theo quy ước cacheComponents; Header/Footer vẫn thuộc static shell. */}
            <Suspense fallback={<div className="min-h-svh bg-cream" />}>
              <AntdContent>{children}</AntdContent>
            </Suspense>
          </main>
          <Footer />
          <ChatButtons />
          <RevealObserver />
        </AntdProvider>
      </body>
    </html>
  )
}
