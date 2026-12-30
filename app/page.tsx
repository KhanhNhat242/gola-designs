import type { Metadata } from 'next'
import AboutSection from '@/components/home/AboutSection'
import FeaturedCategories from '@/components/home/FeaturedCategories'
import HomeHero from '@/components/home/HomeHero'
import LookbookTeaser from '@/components/home/LookbookTeaser'
import NewArrivals from '@/components/home/NewArrivals'
import NewsletterSection from '@/components/home/NewsletterSection'
import TetSection from '@/components/home/TetSection'
import UspSection from '@/components/home/UspSection'
import { store } from '@/data/store'

export const metadata: Metadata = {
  title: { absolute: `Trang chủ | ${store.name}` },
  description:
    'BST Lady Grace – The Festival Season và áo dài, set Tết Xuân Thì 27 của GOLA Designs — thời trang nữ tự thiết kế, nữ tính, dễ mặc hằng ngày.',
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <NewArrivals />
      <AboutSection />
      <FeaturedCategories />
      <TetSection />
      <UspSection />
      {/* <LookbookTeaser /> */}
      <NewsletterSection />
    </>
  )
}
