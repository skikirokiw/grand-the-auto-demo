import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FeaturedCars } from '@/components/featured-cars'
import { Process } from '@/components/process'
import { SelectionForm } from '@/components/selection-form'
import { Benefits } from '@/components/benefits'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <FeaturedCars />
      <Process />
      <SelectionForm />
      <Benefits />
      <FinalCta />
      <SiteFooter />
    </main>
  )
}
