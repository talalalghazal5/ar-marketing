import React from "react"
import SectionHeading from "@/components/section-heading"
import SectionTemplate from "@/components/section-template"
import PortfolioClient from "./components/portfolio-client"
import type { Metadata } from "next"
import { getItems } from "@/app/actions/portfolio-actions"
import type { PortfolioItem } from "@/data/types"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "أعمالنا في التسويق والتصميم والتطوير",
  description:
    "استعرض نماذج من أعمال AR Marketing في التسويق الرقمي، والهوية البصرية، والتصوير، والتصميم، وتطوير المواقع.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    type: "website",
    title: "أعمال AR Marketing",
    description:
      "نماذج من مشاريع التسويق الرقمي والهوية البصرية والتصوير والتصميم والتطوير.",
    url: "/portfolio",
    images: ["/images/Marketing.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "أعمال AR Marketing",
    description:
      "نماذج من مشاريع التسويق الرقمي والهوية البصرية والتصوير والتصميم والتطوير.",
    images: ["/images/Marketing.jpg"],
  },
}

export default async function Page() {
  const items: PortfolioItem[] | null = await getItems()

  return (
    <div className="relative z-0 w-full scrollbar-none bg-background px-10">
      {/* Glow effects */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />
      <SectionTemplate id="portfolio" className="relative pt-38">
        <SectionHeading
          title="أعمالنا"
          subtitle="استعرض نماذج من مشاريعنا في التسويق الرقمي والهوية البصرية والتصوير والتصميم والتطوير."
          align="start"
          headingLevel={1}
        />
        {/* Portfolio items would be rendered here */}
        <PortfolioClient initialItems={items} />
      </SectionTemplate>
    </div>
  )
}
