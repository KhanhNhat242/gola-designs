import Link from 'next/link'
import type { ReactNode } from 'react'
import Icon from '@/components/ui/Icon'
import {
  buildCatalogHref,
  categories,
  collections,
  COLOR_OPTIONS,
  hasActiveFilter,
  SIZES,
  toggle,
  type CatalogFacets,
  type CatalogQuery,
} from '@/lib/catalog'

/** Nhóm bộ lọc thu gọn được (details/summary: không cần JS, dùng được bằng bàn phím) */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group/f border-b border-line py-5 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <Icon name="minus" size={14} className="hidden group-open/f:block" />
        <Icon name="plus" size={14} className="group-open/f:hidden" />
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  )
}

/** Dòng lựa chọn đơn (danh mục): chấm đen khi đang chọn + số mẫu */
function RadioRow({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <li>
      <Link
        href={href}
        scroll={false}
        aria-current={active ? 'true' : undefined}
        className={`flex min-h-9 items-center justify-between gap-3 text-sm transition-colors hover:text-ink ${
          active ? 'font-medium text-ink' : 'text-ink-soft'
        }`}
      >
        <span>{label}</span>
        {active ? (
          <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
        ) : (
          <span className="text-xs text-muted">({count})</span>
        )}
      </Link>
    </li>
  )
}

/** Dòng chọn nhiều (size): ô vuông kiểu checkbox */
function CheckRow({ href, checked, label, count }: { href: string; checked: boolean; label: string; count: number }) {
  return (
    <li>
      <Link
        href={href}
        scroll={false}
        role="checkbox"
        aria-checked={checked}
        className={`flex min-h-9 items-center gap-3 text-sm transition-colors hover:text-ink ${
          count === 0 && !checked ? 'pointer-events-none text-muted/60' : 'text-ink-soft'
        }`}
        aria-disabled={count === 0 && !checked ? true : undefined}
        tabIndex={count === 0 && !checked ? -1 : undefined}
      >
        <span
          aria-hidden="true"
          className={`flex size-4 items-center justify-center border transition-colors ${
            checked ? 'border-ink bg-ink text-white' : 'border-field bg-white'
          }`}
        >
          {checked && <Icon name="check" size={11} />}
        </span>
        <span className={checked ? 'font-medium text-ink' : undefined}>{label}</span>
        <span className="ml-auto text-xs text-muted">({count})</span>
      </Link>
    </li>
  )
}

/** F-01: nội dung bộ lọc (dùng chung cho cột trái desktop và drawer mobile) */
export default function CatalogFilters({ query, facets }: { query: CatalogQuery; facets: CatalogFacets }) {
  const activeCollection = collections.find((c) => c.slug === query.collection)
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
          <Icon name="filter" size={15} />
          Bộ lọc
        </p>
        {hasActiveFilter(query) && (
          <Link href={buildCatalogHref({ sort: query.sort })} scroll={false} className="link-underline text-xs text-rose">
            Xoá tất cả
          </Link>
        )}
      </div>

      <Group title="Danh mục">
        <ul>
          <RadioRow
            href={buildCatalogHref({ ...query, category: undefined, page: 1 })}
            active={!query.category}
            label="Tất cả danh mục"
            count={facets.categoryTotal}
          />
          {categories.map((c) => (
            <RadioRow
              key={c.slug}
              href={buildCatalogHref({ ...query, category: c.slug, page: 1 })}
              active={query.category === c.slug}
              label={c.name}
              count={facets.categories[c.slug]}
            />
          ))}
        </ul>
      </Group>

      {/* Lọc BST chỉ đến từ link trang BST (không có nhóm chọn ở đây) → hiện nhãn để bỏ lọc */}
      {activeCollection && (
        <div className="border-b border-line py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">Bộ sưu tập</p>
          <Link
            href={buildCatalogHref({ ...query, collection: undefined, page: 1 })}
            scroll={false}
            aria-label={`Bỏ lọc bộ sưu tập ${activeCollection.name}`}
            className="mt-3 inline-flex max-w-full items-center gap-2 rounded-2xl border border-ink/15 bg-blush px-3.5 py-1.5 text-left text-sm leading-snug text-ink transition-colors hover:border-ink"
          >
            <span>{activeCollection.name}</span>
            <Icon name="close" size={13} className="shrink-0" />
          </Link>
        </div>
      )}

      <Group title="Size">
        <ul>
          {SIZES.map((s) => (
            <CheckRow
              key={s}
              href={buildCatalogHref({ ...query, sizes: toggle(query.sizes, s), page: 1 })}
              checked={query.sizes.includes(s)}
              label={s}
              count={facets.sizes[s]}
            />
          ))}
        </ul>
      </Group>

      <Group title="Màu sắc">
        <ul className="flex flex-wrap gap-2.5">
          {COLOR_OPTIONS.map((c) => {
            const checked = query.colors.includes(c.key)
            const empty = facets.colors[c.key] === 0 && !checked
            return (
              <li key={c.key}>
                <Link
                  href={buildCatalogHref({ ...query, colors: toggle(query.colors, c.key), page: 1 })}
                  scroll={false}
                  role="checkbox"
                  aria-checked={checked}
                  aria-disabled={empty || undefined}
                  tabIndex={empty ? -1 : undefined}
                  aria-label={`${c.name} (${facets.colors[c.key]} mẫu)`}
                  title={c.name}
                  className={`flex size-8 items-center justify-center rounded-full border transition-[box-shadow,opacity] ${
                    checked ? 'border-ink ring-2 ring-ink ring-offset-2 ring-offset-white' : 'border-ink/15 hover:ring-1 hover:ring-ink/50 hover:ring-offset-2'
                  } ${empty ? 'pointer-events-none opacity-30' : ''}`}
                  style={{ backgroundColor: c.swatch }}
                />
              </li>
            )
          })}
        </ul>
        {query.colors.length > 0 && (
          <p className="mt-3 text-xs text-muted">
            Đang chọn: {COLOR_OPTIONS.filter((c) => query.colors.includes(c.key)).map((c) => c.name).join(', ')}
          </p>
        )}
      </Group>

    </div>
  )
}
