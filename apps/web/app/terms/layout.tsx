import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description:
    "اقرأ الشروط والأحكام المنظمة لاستخدام موقع AR Marketing والخدمات المقدمة عبره.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "website",
    title: "الشروط والأحكام",
    description:
      "اقرأ الشروط والأحكام المنظمة لاستخدام موقع AR Marketing والخدمات المقدمة عبره.",
    url: `${SITE_URL}/terms`,
  },
  twitter: {
    card: "summary",
    title: "الشروط والأحكام",
    description:
      "اقرأ الشروط والأحكام المنظمة لاستخدام موقع AR Marketing والخدمات المقدمة عبره.",
  },
}

export default function TermsLayout({ children }: { children: ReactNode }) {
  return children
}
