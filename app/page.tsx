import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { Problem } from '@/components/landing/problem'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Features } from '@/components/landing/features'
import { Security } from '@/components/landing/security'
import { ProductPreview } from '@/components/landing/product-preview'
import { FinalCta } from '@/components/landing/final-cta'
import { Footer } from '@/components/landing/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Security />
        <ProductPreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
