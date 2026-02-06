/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from './client'
import type { 
  Hero, Service, Product, Metric, AboutUs, SphereShowcase, 
  FeaturesSection, CaseStudiesSection, CaseStudy, Testimonial, 
  BlogPost, CTA, Footer, SiteSettings, HomePageData 
} from './types'

// Helper to check if Supabase is configured
const isSupabaseConfigured = (): boolean => !!supabase

// ============ HERO SECTION ============
export async function getHeroData(): Promise<Hero | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('hero')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching hero:', error)
    return null
  }
  
  // Map database fields to HeroData interface expected by HeroSection component
  return {
    title: data.title,
    tagline: data.subtitle || data.tagline || '',
    description: data.description,
    primaryButtonText: data.button_text || data.primary_button_text || 'Get Started',
    primaryButtonLink: data.button_link || data.primary_button_link || '/contact',
    secondaryButtonText: data.secondary_button_text || 'Watch Demo',
    secondaryButtonLink: data.secondary_button_link || '#',
    backgroundImage: data.background_image_url ? { asset: { url: data.background_image_url } } : undefined,
    backgroundVideos: [],
    taglines: data.taglines || [],
  }
}

// ============ SERVICES ============
export async function getServices(): Promise<Service[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('order', { ascending: true })
  
  if (error) {
    console.error('Error fetching services:', error)
    return []
  }
  
  return data.map((service: any) => ({
    id: service.id,
    title: service.title,
    slug: service.slug,
    description: service.description,
    icon: service.icon,
    order: service.order,
    link: service.link || `/services/${service.slug}`,
    image: service.image_url ? { asset: { url: service.image_url } } : undefined,
  }))
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .single()
  
  if (error) {
    console.error('Error fetching service:', error)
    return null
  }
  
  return {
    id: data.id,
    title: data.title,
    slug: data.slug,
    description: data.description,
    icon: data.icon,
    order: data.order,
    link: data.link,
    image: data.image_url ? { asset: { url: data.image_url } } : undefined,
  }
}

// ============ PRODUCTS ============
export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('order', { ascending: true })
  
  if (error) {
    console.error('Error fetching products:', error)
    return []
  }
  
  return data.map((product: any) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    icon: product.icon,
    order: product.order,
    link: product.link || `/products/${product.slug}`,
    image: product.image_url ? { asset: { url: product.image_url } } : undefined,
  }))
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single()
  
  if (error) {
    console.error('Error fetching product:', error)
    return null
  }
  
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    icon: data.icon,
    order: data.order,
    link: data.link,
    image: data.image_url ? { asset: { url: data.image_url } } : undefined,
  }
}

// ============ METRICS ============
export async function getMetrics(): Promise<Metric[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('metrics')
    .select('*')
    .order('order', { ascending: true })
  
  if (error) {
    console.error('Error fetching metrics:', error)
    return []
  }
  
  return data.map((metric: any) => ({
    id: metric.id,
    label: metric.label,
    value: metric.value,
    suffix: metric.suffix,
    icon: metric.icon,
    order: metric.order,
  }))
}

// ============ ABOUT US ============
export async function getAboutUs(): Promise<AboutUs | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('about_us')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching about us:', error)
    return null
  }
  
  // Get core values
  const { data: coreValues, error: coreValuesError } = await supabase
    .from('core_values')
    .select('*')
    .order('order', { ascending: true })
  
  if (coreValuesError) {
    console.error('Error fetching core values:', coreValuesError)
  }
  
  return {
    whoWeAreHeading: data.who_we_are_heading,
    whoWeAreDescription: data.who_we_are_description,
    coreValuesHeading: data.core_values_heading,
    coreValues: (coreValues || []).map((cv: any) => ({
      title: cv.title,
      description: cv.description,
      icon: cv.icon,
    })),
  }
}

// ============ SPHERE SHOWCASE ============
export async function getSphereShowcase(): Promise<SphereShowcase | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('sphere_showcase')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching sphere showcase:', error)
    return null
  }
  
  // Get sphere items
  const { data: items, error: itemsError } = await supabase
    .from('sphere_showcase_items')
    .select('*')
    .order('order', { ascending: true })
  
  if (itemsError) {
    console.error('Error fetching sphere showcase items:', itemsError)
  }
  
  return {
    sectionTitle: data.section_title,
    sectionDescription: data.section_description,
    items: (items || []).map((item: any) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image_url,
      link: item.link || '#',
      order: item.order,
    })),
  }
}

// ============ FEATURES SECTION ============
export async function getFeaturesSection(): Promise<FeaturesSection | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('features_section')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching features section:', error)
    return null
  }
  
  // Get feature images
  const { data: images, error: imagesError } = await supabase
    .from('features_section_images')
    .select('*')
    .order('order', { ascending: true })
  
  if (imagesError) {
    console.error('Error fetching feature images:', imagesError)
  }
  
  return {
    introHeading: data.intro_heading,
    introSubheading: data.intro_subheading,
    sectionTitle: data.section_title,
    sectionDescription: data.section_description,
    images: (images || []).map((img: any) => ({ url: img.image_url })).filter((img: { url: string }) => img.url),
  }
}

// ============ CASE STUDIES ============
export async function getCaseStudiesSection(): Promise<CaseStudiesSection> {
  if (!isSupabaseConfigured()) return { title: 'Case Studies', description: '' }
  
  const { data, error } = await supabase
    .from('case_studies_section')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching case studies section:', error)
    return { title: 'Case Studies', description: '' }
  }
  
  return {
    title: data.title,
    description: data.description,
  }
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('case_studies')
    .select('*')
    .eq('is_active', true)
    .order('order', { ascending: true })
  
  if (error) {
    console.error('Error fetching case studies:', error)
    return []
  }
  
  return data.map((study: any) => ({
    id: study.id,
    title: study.title,
    slug: study.slug,
    description: study.description,
    bulletPoints: study.bullet_points || [],
    isActive: study.is_active,
    order: study.order,
    backgroundImage: study.background_image_url ? { asset: { url: study.background_image_url } } : null,
    metrics: study.metrics || [],
  }))
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('case_studies')
    .select('*')
    .eq('slug', slug)
    .single()
  
  if (error) {
    console.error('Error fetching case study:', error)
    return null
  }
  
  return {
    id: data.id,
    title: data.title,
    slug: data.slug,
    description: data.description,
    bulletPoints: data.bullet_points || [],
    isActive: data.is_active,
    order: data.order,
    backgroundImage: data.background_image_url ? { asset: { url: data.background_image_url } } : null,
    metrics: data.metrics || [],
    link: data.link || null,
  }
}

// ============ TESTIMONIALS ============
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('order', { ascending: true })
  
  if (error) {
    console.error('Error fetching testimonials:', error)
    return []
  }
  
  return data.map((testimonial: any) => ({
    id: testimonial.id,
    author: testimonial.author,
    handle: testimonial.handle,
    role: testimonial.role,
    text: testimonial.text,
    avatar: testimonial.avatar_url ? { asset: { url: testimonial.avatar_url } } : null,
    order: testimonial.order,
  }))
}

// ============ BLOG POSTS ============
export async function getBlogPosts(limit?: number): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) return []
  
  let query = supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false })
  
  if (limit) {
    query = query.limit(limit)
  }
  
  const { data, error } = await query
  
  if (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
  
  return data.map((post: any) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    publishedAt: post.published_at,
    author: post.author,
    tags: post.tags || [],
    coverImage: post.cover_image_url ? { asset: { url: post.cover_image_url } } : undefined,
  }))
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single()
  
  if (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
  
  return {
    id: data.id,
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content: data.content,
    publishedAt: data.published_at,
    author: data.author,
    tags: data.tags || [],
    coverImage: data.cover_image_url ? { asset: { url: data.cover_image_url } } : undefined,
  }
}

// ============ CTA SECTION ============
export async function getCta(): Promise<CTA | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('cta')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching CTA:', error)
    return null
  }
  
  return {
    title: data.title,
    description: data.description,
    buttonText: data.button_text,
    buttonLink: data.button_link,
    secondaryButtonText: data.secondary_button_text,
    secondaryButtonLink: data.secondary_button_link,
  }
}

// ============ FOOTER ============
export async function getFooter(): Promise<Footer | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('footer')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching footer:', error)
    return null
  }
  
  // Transform cta to Header-compatible format
  let ctaData: { label: string; href: string } | undefined = undefined
  if (data.cta) {
    if (data.cta.label && data.cta.href) {
      ctaData = { label: data.cta.label, href: data.cta.href }
    } else if (data.cta.text && data.cta.link) {
      ctaData = { label: data.cta.text, href: data.cta.link }
    }
  }
  
  return {
    siteName: data.site_name,
    tagline: data.tagline,
    companyDescription: data.company_description,
    siteLogo: data.site_logo_url ? { asset: { url: data.site_logo_url } } : undefined,
    siteLogoLight: data.site_logo_light_url ? { asset: { url: data.site_logo_light_url } } : undefined,
    copyrightText: data.copyright_text,
    contactEmail: data.contact_email,
    contactPhone: data.contact_phone,
    address: data.address,
    socialLinks: data.social_links || [],
    menuItems: data.menu_items || [],
    cta: ctaData,
  }
}

// ============ SITE SETTINGS ============
export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured()) return null
  
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .single()
  
  if (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
  
  return {
    siteName: data.site_name,
    siteDescription: data.site_description,
    siteLogo: data.site_logo_url ? { asset: { url: data.site_logo_url } } : null,
    siteLogoLight: data.site_logo_light_url ? { asset: { url: data.site_logo_light_url } } : null,
  }
}

// ============ COMBINED DATA FETCHER FOR HOME PAGE ============
export async function getHomePageData(): Promise<HomePageData> {
  const [
    hero,
    services,
    products,
    sphereShowcase,
    metrics,
    aboutUs,
    featuresSection,
    caseStudiesSection,
    caseStudies,
    testimonials,
    blogPosts,
    cta,
    footer,
  ] = await Promise.all([
    getHeroData(),
    getServices(),
    getProducts(),
    getSphereShowcase(),
    getMetrics(),
    getAboutUs(),
    getFeaturesSection(),
    getCaseStudiesSection(),
    getCaseStudies(),
    getTestimonials(),
    getBlogPosts(6),
    getCta(),
    getFooter(),
  ])
  
  return {
    hero,
    services,
    products,
    sphereShowcase,
    metrics,
    aboutUs,
    scrollMorphHeroData: featuresSection,
    featuresSection,
    caseStudiesSection,
    caseStudies,
    testimonials,
    blogPosts,
    cta,
    footer,
  }
}

// ============ GET ALL SLUGS FOR STATIC GENERATION ============
export async function getAllServiceSlugs(): Promise<string[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('services')
    .select('slug')
  
  if (error) return []
  return data.map((s: any) => s.slug)
}

export async function getAllProductSlugs(): Promise<string[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('products')
    .select('slug')
  
  if (error) return []
  return data.map((p: any) => p.slug)
}

export async function getAllCaseStudySlugs(): Promise<string[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('case_studies')
    .select('slug')
    .eq('is_active', true)
  
  if (error) return []
  return data.map((c: any) => c.slug)
}

export async function getAllBlogPostSlugs(): Promise<string[]> {
  if (!isSupabaseConfigured()) return []
  
  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug')
  
  if (error) return []
  return data.map((b: any) => b.slug)
}
