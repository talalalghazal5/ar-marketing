"use client"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { useLenis } from "@/components/providers/lenis-provider"

export default function PackageOrderButton() {
  const { scrollTo } = useLenis()

  return (
    <button
      type="button"
      onClick={() => scrollTo("#package-contact")}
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
    </button>
  )
}
