import Link from 'next/link'
import { noWidow } from '@/lib/format'
import Icon from './Icon'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  action?: { label: string; href: string }
  className?: string
  as?: 'h1' | 'h2'
  /** id của tiêu đề — khớp aria-labelledby của section */
  id?: string
}

/** Khoảng cách tiêu đề → nội dung: 32px mobile, 48px desktop. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
  as: Tag = 'h2',
  id,
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div
      className={`mb-8 flex flex-col gap-5 lg:mb-12 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="eyebrow mb-3 lg:mb-4">{eyebrow}</p>}
        <Tag id={id} className="heading-display text-[2.375rem] md:text-5xl lg:text-[3.5rem]">{noWidow(title)}</Tag>
        {description && (
          <p className={`mt-4 text-[0.9375rem] leading-relaxed text-muted lg:text-base ${centered ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>
            {noWidow(description)}
          </p>
        )}
      </div>
      {action && (
        <Link href={action.href} className="group inline-flex shrink-0 items-center gap-2 text-[0.8125rem] font-medium uppercase tracking-[0.16em]">
          <span className="link-underline">{action.label}</span>
          <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}
