import HeroSection from "@/components/sections/hero-section"
import ServicesSection from "@/components/sections/services-section"
import PortfolioSection, {
  PortfolioSectionHeading,
} from "@/components/sections/portfolio-section"
import SectionTemplate from "@/components/section-template"
import VisionSection from "@/components/sections/vision-section"
import FaqSection from "@/components/sections/faq-section"
import ReviewsSection from "@/components/sections/reviews-section"
import ContactSection from "@/components/sections/contact-section"
import WhoAreWeSection from "@/components/sections/who-are-we-section"
import WhyArSection from "@/components/sections/why-ar-section"
import WhyUsSection from "@/components/sections/why-us-section"
import ProcessSection from "@/components/sections/process-section/process-section"
import type { Metadata } from "next"
import JsonLd from "@/components/json-ld"
import { faqs } from "@/data/faqs"
import { services } from "@/data/services"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"
import { getPortfolioItems } from "@/lib/portfolio-data"
import { Suspense } from "react"
import PackagesSection from "@/components/sections/packages-section"
import BusinessTypesSection from "@/components/sections/business-types-section"
import {
  categoryLabels,
  getPackageDescription,
  packages,
} from "@/data/packages"

export const dynamic = "force-dynamic"

const homeDescription =
  "AR Marketing شركة تسويق رقمي تقدم الاستراتيجية وإدارة منصات التواصل والهوية البصرية والإعلانات وتحسين محركات البحث، مع باقات للشركات الناشئة والعلامات التجارية وباقات مخصصة."

export const metadata: Metadata = {
  title: "شركة تسويق رقمي متكامل لنمو أعمالك",
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "شركة تسويق رقمي متكامل لنمو أعمالك",
    description: homeDescription,
    images: [
      {
        url: "/images/Marketing.jpg",
        alt: "خدمات التسويق الرقمي في AR Marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة تسويق رقمي متكامل لنمو أعمالك",
    description: homeDescription,
    images: ["/images/Marketing.jpg"],
  },
}

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "AR Comprehensive Marketing",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    email: "ARcomprehensivemarketing@gmail.com",
    telephone: "+12312948124",
    knowsAbout: services.map((service) => service.title),
    hasOfferCatalog: {
      "@id": `${SITE_URL}/#marketing-packages`,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+12312948124",
        email: "ARcomprehensivemarketing@gmail.com",
        contactType: "customer service",
        availableLanguage: "Arabic",
      },
      {
        "@type": "ContactPoint",
        telephone: "+12312948124",
        contactType: "WhatsApp",
        url: "https://wa.me/12312948124",
        availableLanguage: "Arabic",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ar",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "شركة تسويق رقمي متكامل لنمو أعمالك",
    description: homeDescription,
    inLanguage: "ar",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "خدمات AR Marketing",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        url: `${SITE_URL}/#services`,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/#marketing-packages`,
    name: "باقات التسويق الرقمي",
    description:
      "باقات تسويق رقمي للشركات الناشئة والعلامات التجارية ذات التواجد الرقمي، مع خيارات إضافية وباقة مخصصة.",
    inLanguage: "ar",
    itemListElement: packages.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${SITE_URL}/packages/${pkg.slug}#service`,
        name: `${pkg.name} - ${categoryLabels[pkg.category]}`,
        description: getPackageDescription(pkg),
        serviceType: categoryLabels[pkg.category],
        url: `${SITE_URL}/packages/${pkg.slug}`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
]

async function HomePortfolio({
  itemsPromise,
}: {
  itemsPromise: ReturnType<typeof getPortfolioItems>
}) {
  const portfolioItems = await itemsPromise
  const featuredItems =
    portfolioItems?.filter((item) => item.featured).slice(0, 4) ?? []
  const items =
    featuredItems.length > 0
      ? featuredItems
      : (portfolioItems?.slice(0, 4) ?? null)

  return <PortfolioSection items={items} />
}

export default function Page() {
  const portfolioItemsPromise = getPortfolioItems()

  return (
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-10">
      <JsonLd data={structuredData} />
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <HeroSection />
      <WhoAreWeSection />
      <WhyArSection />
      <BusinessTypesSection />
      <WhyUsSection />
      <ProcessSection />
      <ServicesSection />
      <SectionTemplate id="portfolio" className="mt-20 w-full">
        <PortfolioSectionHeading />
        <Suspense fallback={<PortfolioSection items={null} loading />}>
          <HomePortfolio itemsPromise={portfolioItemsPromise} />
        </Suspense>
      </SectionTemplate>
      <PackagesSection />
      <VisionSection />
      <FaqSection />
      <ReviewsSection />
      <ContactSection />
    </div>
  )
}
