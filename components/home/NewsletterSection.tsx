import NewsletterForm from '@/components/newsletter/NewsletterForm'
import { noWidow } from '@/lib/format'

export default function NewsletterSection() {
  return (
    <section aria-labelledby="newsletter-title" className="border-t border-line bg-blush py-13 lg:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="newsletter-title" className="heading-display text-[2.25rem] md:text-5xl lg:text-[3.25rem]">
            {noWidow('Nhận tin BST mới & ưu đãi')}
          </h2>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
            {noWidow('Để lại email, GOLA sẽ gửi nàng tin bộ sưu tập mới và khuyến mãi.')}
          </p>
        </div>
        <div className="lg:col-span-7">
          <NewsletterForm tone="blush" />
          <p className="text-xs text-muted">Bản demo: thông tin chỉ được lưu trên trình duyệt của nàng.</p>
        </div>
      </div>
    </section>
  )
}
