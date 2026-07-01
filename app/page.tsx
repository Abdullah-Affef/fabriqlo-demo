import { HeroSection } from "@/components/home/hero";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { CategoriesShowcase } from "@/components/home/categories-showcase";
import { BrandStory } from "@/components/home/brand-story";
import { Testimonials } from "@/components/home/testimonials";
import { Newsletter } from "@/components/home/newsletter";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { ProductsSection } from "@/components/home/products-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <ProductsSection
        title="Best Sellers"
        subtitle="Most Popular"
        filter={{ featured: true }}
      />
      <CategoriesShowcase />
      <BrandStory />
      <ProductsSection
        title="New Arrivals"
        subtitle="Fresh Drops"
        filter={{ sort: "newest" }}
        limit={4}
      />
      <section className="relative py-16 lg:py-24 bg-fabriqlo-gray-50 dark:bg-gray-900">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-fabriqlo-red to-red-800">
            <div className="relative z-10 p-8 md:p-16 lg:p-20 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Summer Sale — Up to 50% Off
              </h2>
              <p className="mt-4 text-lg text-red-100 max-w-lg mx-auto">
                Limited time offer on selected styles. Don&apos;t miss out on the season&apos;s hottest looks.
              </p>
              <a
                href="/shop?sale=true"
                className="inline-flex items-center mt-8 px-8 py-3 bg-white text-fabriqlo-red font-semibold rounded-full hover:bg-gray-100 transition-colors"
              >
                Shop the Sale
              </a>
            </div>
          </div>
        </div>
      </section>
      <Testimonials />
      <Newsletter />
      <InstagramGallery />
    </>
  );
}
