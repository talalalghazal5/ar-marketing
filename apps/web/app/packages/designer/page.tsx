import JsonLd from "@/components/json-ld"
import PackageDesignerForm from "@/components/PackageDesignerForm"
import SectionTemplate from "@/components/section-template"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import Link from "next/link"
import React from "react"
import type { Metadata } from "next"
import { SITE_NAME, SITE_URL } from "@/lib/site"

const pageTitle = "صمم باقة تسويق رقمي مخصصة لمشروعك"
const pageDescription =
  "أنشئ باقة تسويق رقمي تناسب مشروعك. اختر خدماتك، كميات المحتوى، إدارة المنصات والموقع الإلكتروني، ثم أرسل التفاصيل إلى AR Marketing عبر واتساب."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/packages/designer",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/packages/designer`,
    images: [
      {
        url: "/images/Marketing.jpg",
        alt: "تصميم باقة تسويق رقمي مخصصة لدى AR Marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/Marketing.jpg"],
  },
}

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/packages/designer#webpage`,
    url: `${SITE_URL}/packages/designer`,
    name: pageTitle,
    description: pageDescription,
    inLanguage: "ar",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "Service",
      name: "تصميم باقة تسويق رقمي مخصصة",
      description:
        "اختيار خدمات التسويق الرقمي والمحتوى وإدارة المنصات والموقع الإلكتروني ضمن طلب واحد.",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      url: `${SITE_URL}/packages/designer`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "باقات التسويق الرقمي",
        item: `${SITE_URL}/#packages`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "صمم باقتك",
        item: `${SITE_URL}/packages/designer`,
      },
    ],
  },
]

export default function page() {
  return (
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-4 sm:px-6 lg:px-10">
      <JsonLd data={structuredData} />
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-8 pt-24 not-lg:items-stretch! sm:gap-10 sm:pt-25">
        <div className="flex flex-col gap-8">
          <Breadcrumb className="font-thmanyah-subheading-sans">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={"/#packages"} />}>
                  باقاتنا
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbPage> صمم باقتك بنفسك</BreadcrumbPage>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex flex-col gap-3">
            <h1 className="font-thmanyah-heading text-3xl">صمم باقتك</h1>
            <p className="font-thmanyah-subheading-sans text-sm text-secondary-foreground/80">
              قم باختيار ما يناسب مشروعك من خدمات شركتنا وتواصل معنا
            </p>
          </div>
        </div>
        <PackageDesignerForm />
      </SectionTemplate>
    </div>
  )
}
