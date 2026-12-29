'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import type { ReactNode } from 'react'
import { brandColors } from '@/lib/theme'

export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: brandColors.ink,
          colorInfo: brandColors.ink,
          colorText: brandColors.ink,
          colorTextSecondary: brandColors.muted,
          colorBorder: brandColors.field,
          colorBorderSecondary: brandColors.line,
          colorBgLayout: brandColors.cream,
          colorBgContainer: brandColors.white,
          // Link mặc định đen theo logo; chữ hồng nhấn dùng class text-rose
          colorLink: brandColors.ink,
          borderRadius: 2,
          borderRadiusLG: 4,
          fontFamily: 'var(--font-be-vietnam), system-ui, sans-serif',
          controlHeight: 44,
          controlHeightLG: 50,
          fontSize: 14,
        },
        components: {
          Button: { primaryShadow: 'none', defaultShadow: 'none', fontWeight: 500 },
          Modal: { titleFontSize: 20 },
          Radio: { buttonSolidCheckedBg: brandColors.ink },
          Segmented: { itemSelectedBg: brandColors.ink, itemSelectedColor: brandColors.white },
          Table: { headerBg: brandColors.blush, headerColor: brandColors.ink, borderColor: brandColors.line },
          Collapse: { headerBg: 'transparent', contentBg: 'transparent' },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
