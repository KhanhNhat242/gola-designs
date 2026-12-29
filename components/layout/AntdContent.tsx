'use client'

import { AntdRegistry } from '@ant-design/nextjs-registry'
import { App } from 'antd'
import type { ReactNode } from 'react'

/**
 * Registry SSR style của antd + <App> (message/modal context).
 * Cả hai dùng Math.random()/Date.now() khi render → luôn đặt trong <Suspense>.
 */
export default function AntdContent({ children }: { children: ReactNode }) {
  return (
    // layer: đưa style antd vào @layer antd (đúng thứ tự layer trong globals.css)
    <AntdRegistry layer>
      <App>{children}</App>
    </AntdRegistry>
  )
}
