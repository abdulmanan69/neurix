import { getHomePageData } from '@/lib/supabase/queries'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import CoreServicesSection from '@/components/CoreServicesSection'
import MetricsCounter from '@/components/MetricsCounter'
import ProductCarousel from '@/components/ProductCarousel'
import CaseStudiesScroll from '@/components/CaseStudiesScroll'
import { TestimonialsSection } from '@/components/blocks/testimonials-with-marquee'
import CtaSection from '@/components/CtaSection'
import Footer from '@/components/Footer'
import ImageSphereSection from './ImageSphereSection'

export default async function Home() {
  const data = await getHomePageData()

  return (
    <main className="min-h-screen bg-white">
      <Header 
        logo={data?.footer?.siteLogo}
        logoLight={data?.footer?.siteLogoLight}
        siteName={data?.footer?.siteName}
        menuItems={data?.footer?.menuItems}
        cta={data?.footer?.cta}
      />

      {data?.hero && (
        <HeroSection data={data.hero} />
      )}

      {data?.sphereShowcase && data.sphereShowcase.items && data.sphereShowcase.items.length > 0 && (
        <ImageSphereSection 
          data={{
            sectionTitle: data.sphereShowcase.sectionTitle || '',
            sectionDescription: data.sphereShowcase.sectionDescription || '',
            items: data.sphereShowcase.items
          }}
        />
      )}

      {data?.services && data.services.length > 0 && (
        <CoreServicesSection services={data.services} />
      )}

      {data?.metrics && data.metrics.length > 0 && (
        <MetricsCounter metrics={data.metrics} />
      )}

      {data?.products && data.products.length > 0 && (
        <ProductCarousel products={data.products} />
      )}

      {data?.caseStudiesSection && data.caseStudies && data.caseStudies.length > 0 && (
        <CaseStudiesScroll 
          sectionData={{
            title: data.caseStudiesSection.title,
            description: data.caseStudiesSection.description
          }}
          caseStudies={data.caseStudies}
        />
      )}

      {data?.testimonials && data.testimonials.length > 0 && (
        <TestimonialsSection 
          testimonials={data.testimonials.map(t => ({
            author: {
              name: t.author,
              handle: t.handle,
              avatar: t.avatar?.asset?.url || undefined
            },
            text: t.text
          }))}
          title="What Our Clients Say"
          description="Hear from the businesses we've helped transform with AI"
        />
      )}

      {data?.cta && (
        <CtaSection data={data.cta} />
      )}

      {data?.footer && (
        <Footer 
          data={data.footer}
          services={data.services}
        />
      )}
    </main>
  )
}
