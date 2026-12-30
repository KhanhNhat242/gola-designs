'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { buildCatalogHref, SORT_OPTIONS, type CatalogQuery, type SortValue } from '@/lib/catalog'
import Icon from '@/components/ui/Icon'

/** F-01: sắp xếp — cập nhật query string để chia sẻ link được. */
export default function SortSelect({ query }: { query: CatalogQuery }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  return (
    <label className="relative inline-flex min-w-0 items-center gap-2 text-sm">
      <span className="hidden text-muted sm:inline">Sắp xếp:</span>
      <span className="sr-only sm:hidden">Sắp xếp</span>
      <select
        value={query.sort}
        disabled={pending}
        onChange={(e) =>
          startTransition(() => {
            router.replace(buildCatalogHref({ ...query, sort: e.target.value as SortValue, page: 1 }), { scroll: false })
          })
        }
        className="h-10 w-full min-w-0 cursor-pointer appearance-none truncate rounded-[2px] border border-field bg-white pl-3.5 pr-9 text-sm text-ink transition-colors hover:border-ink focus:border-ink focus:outline-none disabled:opacity-60"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-3 text-muted" />
    </label>
  )
}
