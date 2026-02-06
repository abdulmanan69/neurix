import { getProductBySlug, getAllProductSlugs, getFooter, getServices } from '@/lib/supabase/queries'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, Sparkles, Shield, Zap, Cpu } from 'lucide-react'
import Link from 'next/link'

// Generate static paths for all products at build time
export async function generateStaticParams() {
  const slugs = await getAllProductSlugs()
  return slugs.map((slug: string) => ({ slug }))
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product, footer, services] = await Promise.all([
    getProductBySlug(slug),
    getFooter(),
    getServices()
  ])

  if (!product) notFound()

  const mainImage = product.image

  return (
    <div className="bg-white min-h-screen">
      <Header 
        logo={footer?.siteLogo}
        logoLight={footer?.siteLogoLight}
        siteName={footer?.siteName}
        menuItems={footer?.menuItems}
        cta={footer?.cta}
      />
      
      <main className="pt-32">
        <div className="container mx-auto px-6 py-12">
          <Link href="/products" className="inline-flex items-center gap-2 text-blue-600 mb-12 hover:gap-3 transition-all font-bold">
            <ArrowLeft size={20} /> Back to All Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Product Image */}
            <div className="relative aspect-square rounded-[40px] overflow-hidden bg-slate-100 border border-slate-200 shadow-2xl">
              {mainImage?.asset?.url ? (
                <Image src={mainImage.asset.url} alt={product.name} fill className="object-cover" priority />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700">
                  <Cpu size={120} className="text-white opacity-20" />
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-6">
                <Sparkles size={16} /> Featured Technology
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 leading-tight" style={{ fontFamily: "'Geom', sans-serif" }}>
                {product.name}
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                {product.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white flex-shrink-0">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">High Performance</h4>
                    <p className="text-sm text-slate-500">Optimized for speed and efficiency.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Enterprise Secure</h4>
                    <p className="text-sm text-slate-500">Built with security-first architecture.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary py-4 px-10 text-lg">Request Demo</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {footer && <Footer data={footer} services={services} />}
    </div>
  )
}
