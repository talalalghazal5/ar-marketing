import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import { packages } from "@/data/packages"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import { Separator } from "@workspace/ui/components/separator"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@workspace/ui/components/tabs"
import { cn } from "@workspace/ui/lib/utils"
import Link from "next/link"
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
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-4 sm:px-6 lg:px-10">
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-8 pt-24 sm:gap-10 sm:pt-25">
        <SectionHeading
          title="باقاتنا"
          subtitle="اختر باقة تسويق تناسب مشروعك، سواء كنت تبدأ نشاطاً جديداً أو تطوّر حضوراً رقمياً قائماً."
          headingLevel={1}
          className="w-full [&_h1]:text-3xl sm:[&_h1]:text-5xl"
        ></SectionHeading>
        <Tabs className="w-full">
          <TabsList
            variant={"line"}
            className="mb-5 grid h-auto! grid-cols-2 gap-1 font-thmanyah-subheading-sans not-md:inline-flex not-md:w-full"
          >
            <TabsTrigger
              value={"startup"}
              className="h-auto! min-h-10 px-2 py-2 text-center leading-tight whitespace-normal sm:px-3"
            >
              للشركات الناشئة
            </TabsTrigger>
            <TabsTrigger
              value={"existing"}
              className="h-auto! min-h-10 px-2 py-2 text-center leading-tight whitespace-normal sm:px-3"
            >
              للشركات ذات التواجد الرقمي
            </TabsTrigger>
          </TabsList>
          <TabsContent value={"startup"}>
            <div className="grid w-full grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
              {packages
                .filter((pkg) => pkg.category === "startup")
                .map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="flex w-full flex-col justify-between rounded-2xl border border-primary bg-accent/70 p-4 sm:rounded-3xl sm:p-5"
                  >
                    <div className="">
                      <h2 className="font-thmanyah-heading text-2xl sm:text-3xl">
                        {pkg.name}
                      </h2>
                      <Separator className={"mt-5 bg-foreground/30"} />
                      <ul className="mt-2 list-disc space-y-3 py-4 ps-5 pe-1 font-thmanyah-subheading-sans leading-relaxed sm:p-5">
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
            <div className="grid w-full grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
              {packages
                .filter((pkg) => pkg.category === "existing")
                .map((pkg) => (
                  <div
                    key={pkg.slug}
                    className="flex w-full flex-col justify-between rounded-2xl border border-primary bg-accent/70 p-4 sm:rounded-3xl sm:p-5"
                  >
                    <div className="">
                      <h2 className="font-thmanyah-heading text-2xl sm:text-3xl">
                        {pkg.name}
                      </h2>
                      <Separator className={"mt-5 bg-foreground/30"} />
                      <ul className="mt-2 list-disc space-y-3 py-4 ps-5 pe-1 font-thmanyah-subheading-sans leading-relaxed sm:p-5">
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
        <div className="-mt-2.5 flex w-full flex-col items-center justify-center gap-2 py-6 text-center sm:flex-row sm:gap-4">
          <p className="font-thmanyah-subheading-sans text-sm">
            تريد باقة مخصصة لك؟
          </p>
          <Link
            href={"/packages/designer"}
            className={cn(
              buttonVariants({
                variant: "link",
                className:
                  "h-auto max-w-full text-center font-thmanyah-subheading-sans whitespace-normal text-foreground underline",
              })
            )}
          >
            صمم باقتك الاحترافية التي تناسبك{" "}
            <HugeiconsIcon icon={ArrowLeft02Icon}></HugeiconsIcon>
          </Link>
        </div>
      </SectionTemplate>
    </div>
  )
}
