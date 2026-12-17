import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { addons, packages, type Package } from "@/data/packages"
import { Separator } from "@workspace/ui/components/separator"
import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import Link from "next/link"
import { notFound } from "next/navigation"
import React from "react"
import type { Metadata } from "next"
import JsonLd from "@/components/json-ld"
import { categoryLabels } from "@/data/packages"
import { SITE_NAME, SITE_URL } from "@/lib/site"

type PackagePageProps = {
  params: Promise<{ slug: string }>
}

function getPackageDescription(pkg: Package) {
  const includedItems = [...pkg.items, ...pkg.socialMediaActions]
  return `${categoryLabels[pkg.category]}: ${pkg.name}. تشمل ${includedItems.join("، ")}.`
}

export async function generateMetadata({
  params,
}: PackagePageProps): Promise<Metadata> {
  const { slug } = await params
  const pkg = packages.find((item) => item.slug === slug)

  if (!pkg) {
    return {
      title: "الباقة غير موجودة",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const title = `${pkg.name} - ${categoryLabels[pkg.category]}`
  const description = getPackageDescription(pkg)
  const metaDescription =
    description.length > 160
      ? `${description.slice(0, 157).trimEnd()}...`
      : description

  return {
    title,
    description: metaDescription,
    alternates: {
      canonical: `/packages/${pkg.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description: metaDescription,
      url: `${SITE_URL}/packages/${pkg.slug}`,
      images: ["/images/Marketing.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription,
      images: ["/images/Marketing.jpg"],
    },
  }
}

function buildWhatsAppMessage(pkg: Package) {
  const packageDetails = [
    `اسم الباقة: ${pkg.name}`,
    `فئة الباقة: ${
      pkg.category === "startup"
        ? "للشركات الناشئة"
        : "للشركات ذات التواجد الرقمي"
    }`,
    "المحتوى:",
    ...pkg.socialMediaActions.map((action) => `- ${action}`),
    "الميزات الأساسية:",
    ...pkg.items.map((item) => `- ${item}`),
    "الميزات الإضافية:",
    ...(pkg.addons.length
      ? pkg.addons.map((addon) => `- ${addons[addon].title}`)
      : ["- لا توجد"]),
  ]

  return [
    "مرحباً، أرغب بطلب الباقة التالية:",
    "",
    "بيانات التواصل:",
    "الاسم الكامل: [الاسم الكامل]",
    "البريد الإلكتروني: [البريد الإلكتروني]",
    "الدولة: [الدولة]",
    "نوع النشاط التجاري: [نوع النشاط التجاري]",
    "الميزانية المتوقعة: [الميزانية المتوقعة]",
    "",
    "تفاصيل الباقة المطلوبة:",
    ...packageDetails,
  ]
    .map((line) => (line ? `\u200F${line}` : line))
    .join("\n")
}

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }))
}

export default async function Page({ params }: PackagePageProps) {
  const { slug } = await params
  const pkg = packages.find((p) => p.slug === slug)
  if (!pkg) notFound()
  const description = getPackageDescription(pkg)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${pkg.name} - ${categoryLabels[pkg.category]}`,
    description,
    serviceType: categoryLabels[pkg.category],
    url: `${SITE_URL}/packages/${pkg.slug}`,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
  }
  return (
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-4 sm:px-6 lg:px-10">
      <JsonLd data={structuredData} />
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-8 pt-24 not-lg:items-stretch! sm:gap-10 sm:pt-25">
        <div className="z-20 flex w-full flex-col gap-4 rounded-lg bg-accent/80 p-4 shadow-xl backdrop-blur-2xl sm:p-6 lg:sticky lg:top-25 md:flex-row md:items-center justify-between md:px-10 md:py-5">
          <SectionHeading
            title={pkg?.name}
            headingLevel={1}
            subtitle={
              pkg.category === "startup"
                ? "للشركات الناشئة"
                : "للشركات ذات التواجد الرقمي"
            }
            className="w-full not-md:text-center [&_h1]:text-3xl sm:[&_h1]:text-4xl lg:[&_h1]:text-5xl"
          ></SectionHeading>
          <Link
            href={`https://wa.me/12312948124?text=${encodeURIComponent(buildWhatsAppMessage(pkg))}`}
            className={cn(
              buttonVariants({
                variant: "default",
                className:
                  "py-3 justify-center whitespace-normal bg-foreground px-10 text-center leading-relaxed font-thmanyah-subheading-sans text-background",
                size: "lg",
              })
            )}
          >
            اطلب الآن
          </Link>
        </div>
        <h2 className="font-thmanyah-serif text-lg sm:text-xl">
          الميزات الأساسية
        </h2>
        <div
          className="grid w-full grid-cols-1 gap-3 self-center sm:gap-4 md:grid-cols-[repeat(var(--social-action-count),minmax(0,1fr))]"
          style={
            {
              "--social-action-count": pkg.socialMediaActions.length,
            } as React.CSSProperties
          }
        >
          {pkg.socialMediaActions.map((a) => (
            <div
              key={a}
              className="rounded-2xl border border-primary bg-accent/80 p-3 text-center font-thmanyah-subheading-sans sm:p-5 lg:p-7"
            >
              <span className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                {a.split(" ")[0]}
              </span>
              <br />
              <span className="text-sm text-foreground/80 sm:text-lg">
                {a.split(" ")[1]}
              </span>
            </div>
          ))}
        </div>
        <div className="grid w-full grid-cols-1 gap-6 self-center md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] md:gap-8">
          <ul className="min-w-0 list-disc space-y-4 ps-6 pe-2 font-thmanyah-subheading-sans leading-relaxed">
            {pkg.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <Separator
            orientation="vertical"
            className="hidden h-full md:block"
          />
          <Separator className="md:hidden" />
          <div className="flex min-w-0 flex-col gap-5 text-start">
            <h2 className="font-thmanyah-serif text-xl sm:text-2xl">
              الميزات الإضافية
            </h2>
            <ul className="list-disc space-y-4 ps-6 pe-2 font-thmanyah-subheading-sans leading-relaxed">
              {pkg.addons.map((addon) => (
                <li key={addon}>{addons[addon].title}</li>
              ))}
            </ul>
          </div>
        </div>
      </SectionTemplate>
    </div>
  )
}
