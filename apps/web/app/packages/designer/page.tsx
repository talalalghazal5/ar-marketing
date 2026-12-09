import JsonLd from "@/components/json-ld"
import PackageDesignerForm from "@/components/PackageDesignerForm"
import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import { Separator } from "@workspace/ui/components/separator"
import Link from "next/link"
import React from "react"

export default function page() {
  return (
    <div className="relative z-0 w-full scrollbar-none overflow-x-clip bg-background px-4 sm:px-6 lg:px-10">
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate className="gap-8 pt-24 not-lg:items-stretch! sm:gap-10 sm:pt-25">
        <div className="flex flex-col gap-8">
          <Breadcrumb className="font-thmanyah-subheading-sans">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={"/packages"} />}>
                  باقاتنا
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbPage> صمم باقتك بنفسك</BreadcrumbPage>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex flex-col gap-3">
            <h2 className="font-thmanyah-heading text-3xl">صمم باقتك</h2>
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
