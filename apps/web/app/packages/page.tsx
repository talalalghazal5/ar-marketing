import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { packages } from "@/data/packages"
import { ArrowLeft, ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import { Separator } from "@workspace/ui/components/separator"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
} from "@workspace/ui/components/tabs"
import { cn } from "@workspace/ui/lib/utils"
import Link from "next/link"
import React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "باقات التسويق الرقمي",
  description:
    "تعرّف على باقات AR Marketing للشركات الناشئة والشركات ذات التواجد الرقمي، واستكشف تفاصيل الخدمات والإضافات في كل باقة.",
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    type: "website",
    title: "باقات التسويق الرقمي",
    description:
      "استكشف باقات التسويق الرقمي وخدماتها للشركات الناشئة والشركات ذات التواجد الرقمي.",
    url: "/packages",
    images: ["/images/Marketing.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "باقات التسويق الرقمي",
    description:
      "استكشف باقات التسويق الرقمي وخدماتها للشركات الناشئة والشركات ذات التواجد الرقمي.",
    images: ["/images/Marketing.jpg"],
  },
}

export default function page() {
  return (
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-10">
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-10 pt-25">
        <SectionHeading
          title="باقاتنا"
          subtitle="اختر باقة تسويق تناسب مشروعك، سواء كنت تبدأ نشاطاً جديداً أو تطوّر حضوراً رقمياً قائماً."
          headingLevel={1}
          className=""
        ></SectionHeading>
        <Tabs>
          <TabsList
            variant={"line"}
            className="mb-5 font-thmanyah-subheading-sans"
          >
            <TabsTrigger value={"startup"}>للشركات الناشئة</TabsTrigger>
            <TabsTrigger value={"existing"}>
              للشركات ذات التواجد الرقمي
            </TabsTrigger>
          </TabsList>
          <TabsContent value={"startup"}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {packages
                .filter((pkg) => pkg.category === "startup")
                .map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="flex w-full flex-col justify-between rounded-3xl border border-primary bg-accent/70 p-5"
                  >
                    <div className="">
                      <h2 className="font-thmanyah-heading text-3xl">
                        {pkg.name}
                      </h2>
                      <Separator className={"mt-5 bg-foreground/30"} />
                      <ul className="mt-2 list-disc space-y-3 p-5 font-thmanyah-subheading-sans">
                        {pkg.items.concat(pkg.socialMediaActions).map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className={cn(
                        buttonVariants({
                          variant: "default",
                          className:
                            "w-full bg-foreground font-thmanyah-subheading-sans text-accent",
                        })
                      )}
                    >
                      ابدأ الآن
                    </Link>
                  </div>
                ))}
            </div>
          </TabsContent>
          <TabsContent value={"existing"}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {packages
                .filter((pkg) => pkg.category === "existing")
                .map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="flex w-full flex-col justify-between rounded-3xl border border-primary bg-accent/70 p-5"
                  >
                    <div className="">
                      <h2 className="font-thmanyah-heading text-3xl">
                        {pkg.name}
                      </h2>
                      <Separator className={"mt-5 bg-foreground/30"} />
                      <ul className="mt-2 list-disc space-y-3 p-5 font-thmanyah-subheading-sans">
                        {pkg.items.concat(pkg.socialMediaActions).map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className={cn(
                        buttonVariants({
                          variant: "default",
                          className:
                            "w-full bg-foreground font-thmanyah-subheading-sans text-accent",
                        })
                      )}
                    >
                      ابدأ الآن
                    </Link>
                  </div>
                ))}
            </div>
          </TabsContent>
        </Tabs>
        <div className="-mt-2.5 flex items-center justify-center py-6">
          <p className="font-thmanyah-subheading-sans text-sm">
            تريد باقة مخصصة لك؟
          </p>
          <Button
            variant={"link"}
            className={
              "font-thmanyah-subheading-sans text-foreground underline"
            }
          >
            صمم باقتك الاحترافية التي تناسبك{" "}
            <HugeiconsIcon icon={ArrowLeft02Icon}></HugeiconsIcon>
          </Button>
        </div>
      </SectionTemplate>
    </div>
  )
}
