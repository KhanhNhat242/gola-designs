import Image from 'next/image'
import Link from 'next/link'
import { store } from '@/data/store'

interface LogoProps {
  variant?: 'black' | 'white'
  className?: string
  preload?: boolean
}

export default function Logo({ variant = 'black', className = 'h-6 w-auto lg:h-7', preload }: LogoProps) {
  return (
    <Link href="/" aria-label={`${store.name} — về trang chủ`} className="inline-flex shrink-0 items-center">
      <Image
        src={variant === 'white' ? '/images/brand/logo-gola-white.png' : '/images/brand/logo-gola-black.png'}
        alt={`Logo ${store.name}`}
        width={1067}
        height={322}
        preload={preload}
        className={className}
      />
    </Link>
  )
}
