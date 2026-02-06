import { getBlogPosts, getFooter, getServices } from '@/lib/supabase/queries'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BlogGrid from '@/components/BlogGrid'

export default async function BlogPage() {
  const [posts, footer, services] = await Promise.all([
    getBlogPosts(),
    getFooter(),
    getServices()
  ])

  return (
    <div className="bg-white min-h-screen">
      <Header 
        logo={footer?.siteLogo}
        logoLight={footer?.siteLogoLight}
        siteName={footer?.siteName}
        menuItems={footer?.menuItems}
        cta={footer?.cta}
      />
      
      <main className="pt-32 pb-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 mb-16 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight" style={{ fontFamily: "'Geom', sans-serif" }}>
            Our Blog
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Insights, updates, and expert perspectives on the future of AI and technology.
          </p>
        </div>

        <BlogGrid posts={posts} />
      </main>

      {footer && (
        <Footer 
          data={footer} 
          services={services} 
        />
      )}
    </div>
  )
}
