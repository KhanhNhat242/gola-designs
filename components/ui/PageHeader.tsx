import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { noWidow } from '@/lib/format'

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumbs({ items, className = '', light = false }: { items: Crumb[]; className?: string; light?: boolean }) {
  return (
    <nav aria-label="Đường dẫn" className={className}>
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${light ? 'text-white/80' : 'text-muted'}`}>
        <li>
          <Link href="/" className="link-underline">
            Trang chủ
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden className={light ? 'text-white/40' : 'text-ink/30'}>
              /
            </span>
            {c.href ? (
              <Link href={c.href} className="link-underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? 'text-white' : 'text-ink'}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

interface PageHeaderProps {
  title: string
  eyebrow?: string
  description?: string
  crumbs: Crumb[]
  image?: { src: string; alt: string; position?: string }
  children?: ReactNode
  tone?: 'cream' | 'blush'
}

/** Đầu trang con: nền kem/hồng, ảnh editorial bên phải (nếu có). */
export default function PageHeader({ title, eyebrow, description, crumbs, image, children, tone = 'blush' }: PageHeaderProps) {
  return (
    <section className={`relative overflow-hidden border-b border-line ${tone === 'blush' ? 'bg-blush' : 'bg-cream'}`}>
      <div className={`container-page grid items-center gap-8 ${image ? 'md:grid-cols-12 md:gap-10' : ''}`}>
        <div className={`py-10 md:py-14 lg:py-18 ${image ? 'md:col-span-7 lg:col-span-6' : 'max-w-3xl'}`}>
          <Breadcrumbs items={crumbs} className="mb-6 lg:mb-8" />
          {eyebrow && <p className="eyebrow hero-rise mb-3 lg:mb-4">{eyebrow}</p>}
          <h1 className="heading-display hero-rise text-[2.75rem] md:text-6xl lg:text-[4.5rem]" style={{ ['--d' as string]: '100ms' }}>
            {noWidow(title)}
          </h1>
          {description && (
            <p className="hero-rise mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted lg:mt-5 lg:text-base" style={{ ['--d' as string]: '200ms' }}>
              {noWidow(description)}
            </p>
          )}
          {children && (
            <div className="hero-rise mt-6 lg:mt-8" style={{ ['--d' as string]: '300ms' }}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="relative hidden h-full min-h-72 md:col-span-5 md:block lg:col-span-6">
            <div className="hero-unveil absolute inset-y-8 right-0 w-full overflow-hidden rounded-[3px] lg:inset-y-10 lg:w-[78%]">
              <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 36vw, 40vw" className={`object-cover ${image.position ?? 'object-center'}`} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
