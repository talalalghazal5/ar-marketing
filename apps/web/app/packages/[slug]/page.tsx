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
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-10">
      <JsonLd data={structuredData} />
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-10 pt-25 not-lg:items-stretch!">
        <div className="sticky top-25 flex items-center justify-between rounded-lg bg-accent/80 px-10 py-5 shadow-2xl backdrop-blur-2xl">
          <SectionHeading
            title={pkg?.name}
            headingLevel={1}
            subtitle={
              pkg.category === "startup"
                ? "للشركات الناشئة"
                : "للشركات ذات التواجد الرقمي"
            }
            className=""
          ></SectionHeading>
          <Link
            href={`https://wa.me/12312948124?text=${encodeURIComponent(buildWhatsAppMessage(pkg))}`}
            className={cn(
              buttonVariants({
                variant: "default",
                className:
                  "flex-[1/2] bg-foreground px-15 font-thmanyah-subheading-sans text-background",
                size: "lg",
              })
            )}
          >
            اطلب الآن
          </Link>
        </div>
        <h2 className="font-thmanyah-serif text-xl">الميزات الأساسية</h2>
        <div className="grid w-[70%] grid-cols-1 gap-4 self-center md:grid-cols-4">
          {pkg.socialMediaActions.map((a) => (
            <div
              key={a}
              className="rounded-2xl border border-primary bg-accent/80 p-7 text-center font-thmanyah-subheading-sans"
            >
              <span className="text-5xl font-bold">{a.split(" ")[0]}</span>
              <br />
              <span className="text-lg text-foreground/80">
                {a.split(" ")[1]}
              </span>
            </div>
          ))}
        </div>
        <div className="flex h-80 w-[80%] justify-evenly self-center">
          <ul className="list-disc space-y-4 px-8 font-thmanyah-subheading-sans">
            {pkg.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <Separator orientation="vertical" className={"h-full w-1"} />
          <div className="flex flex-col gap-5 text-start">
            <h2 className="font-thmanyah-serif text-2xl">الميزات الإضافية</h2>
            <ul className="list-disc space-y-4 px-8 font-thmanyah-subheading-sans">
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
