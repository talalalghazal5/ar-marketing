import { cn } from "@workspace/ui/lib/utils"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: "center" | "start"
  headingLevel?: 1 | 2
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  headingLevel = 2,
  className,
}: SectionHeadingProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2"

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Heading className="w-full font-thmanyah-heading text-5xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="w-full font-thmanyah-serif text-lg leading-loose text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  )
}
