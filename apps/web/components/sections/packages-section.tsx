import React from "react"
import SectionTemplate from "../section-template"
import SectionHeading from "../section-heading"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { packages } from "@/data/packages"
import { Separator } from "@workspace/ui/components/separator"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import Link from "next/link"

export default function PackagesSection() {
  return (
    <SectionTemplate id="packages" className="gap-8 pt-24 sm:gap-10 sm:pt-25">
      <SectionHeading
        title="باقاتنا"
        subtitle="اختر باقة تسويق تناسب مشروعك، سواء كنت تبدأ نشاطاً جديداً أو تطوّر حضوراً رقمياً قائماً."
        headingLevel={2}
        className="w-full [&_h2]:text-3xl sm:[&_h2]:text-5xl"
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
  )
}
