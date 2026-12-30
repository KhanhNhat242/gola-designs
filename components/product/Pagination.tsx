import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import { buildCatalogHref, type CatalogQuery } from '@/lib/catalog'

/** Trang cần hiện: đầu, cuối, quanh trang hiện tại; khoảng trống → "…" */
function pageItems(page: number, total: number): (number | 'gap')[] {
  const keep = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total))
  const sorted = [...keep].sort((a, b) => a - b)
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]))
}

const box = 'inline-flex size-10 items-center justify-center text-sm transition-colors'

/** F-01: phân trang, số trang trên URL (?trang=) */
export default function Pagination({ query, page, totalPages }: { query: CatalogQuery; page: number; totalPages: number }) {
  if (totalPages <= 1) return null
  const href = (p: number) => buildCatalogHref({ ...query, page: p })

  return (
    <nav aria-label="Phân trang" className="mt-12 flex items-center justify-center gap-1.5 lg:mt-16">
      {page > 1 ? (
        <Link href={href(page - 1)} aria-label="Trang trước" className={`${box} border border-line bg-white hover:border-ink`}>
          <Icon name="arrowLeft" size={16} />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${box} border border-line text-muted/50`}>
          <Icon name="arrowLeft" size={16} />
        </span>
      )}

      {pageItems(page, totalPages).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} aria-hidden="true" className={`${box} text-muted`}>
            …
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            aria-label={`Trang ${p}`}
            aria-current={p === page ? 'page' : undefined}
            className={`${box} ${p === page ? 'bg-ink font-medium text-white' : 'border border-line bg-white hover:border-ink'}`}
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={href(page + 1)} aria-label="Trang sau" className={`${box} border border-line bg-white hover:border-ink`}>
          <Icon name="arrowRight" size={16} />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${box} border border-line text-muted/50`}>
          <Icon name="arrowRight" size={16} />
        </span>
      )}
    </nav>
  )
}
