import { Badge } from "@workspace/ui/components/badge";
import { cn } from "@workspace/ui/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, Star } from "@hugeicons/core-free-icons";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@workspace/ui/components/button";
import JsonLd from "@/components/json-ld";
import type {
  DevelopmentPortfolioItem,
  PhotographyPortfolioItem,
  GraphicDesignPortfolioItem,
  VFXPortfolioItem,
  MarketingPortfolioItem
} from "@/data/types";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type ProjectHeaderProps = {
  item: DevelopmentPortfolioItem | PhotographyPortfolioItem | GraphicDesignPortfolioItem | VFXPortfolioItem | MarketingPortfolioItem;
};

export default function ProjectHeader({ item }: ProjectHeaderProps) {
  const projectUrl = `${SITE_URL}/portfolio/${item.id}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#project`,
    name: item.title,
    description: item.description,
    image: item.image,
    url: projectUrl,
    genre: item.itemCategory,
    creator: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  // Determine CTA text and URL based on category
  let ctaText = "طلب مشروع مشابه";
  let ctaUrl = "/#contact";
  let showLivePreview = false;
  let livePreviewUrl = "";
  let categoryDisplayName = "مشروع";

  if (item.itemCategory === "Development") {
    const devItem = item as DevelopmentPortfolioItem;
    ctaText = "طلب مشروع مشابه";
    ctaUrl = "/#contact";
    showLivePreview = !!devItem.url;
    livePreviewUrl = devItem.url || "";
    categoryDisplayName = "برمجة وتطوير";
  } else if (item.itemCategory === "Photography") {
    ctaText = "طلب جلسة تصوير مشابهة";
    categoryDisplayName = "تصوير";
  } else if (item.itemCategory === "Design") {
    ctaText = "طلب تصميم مشابه";
    categoryDisplayName = "تصميم";
  } else if (item.itemCategory === "Vfx") {
    ctaText = "طلب عمل مؤثرات مشابهة";
    categoryDisplayName = "مؤثرات بصرية";
  } else if (item.itemCategory === "Marketing") {
    ctaText = "طلب حملة تسويقية مشابهة";
    categoryDisplayName = "تسويق";
  }

  return (
    <div className="relative w-full flex flex-col items-center not-md:px-5">
      <JsonLd data={structuredData} />
      {/* Hero Image Section */}
      <div className="relative w-full aspect-21/9 sm:aspect-2.5/1 overflow-hidden rounded-3xl border border-border/40 shadow-2xl mt-8">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority
          className="object-cover"
        />
        {/* Subtle gradient overlay to make it look premium */}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Content Section (Pulled up slightly over the image) */}
      <div className="relative z-10 not-md:-mt-5 -mt-32 w-full max-w-4xl flex flex-col gap-6 text-center items-center bg-card/60 backdrop-blur-2xl border border-border/50 rounded-3xl p-8 sm:p-12 shadow-xl">
        {/* Featured Badge & Category */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {item.featured && (
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-sm font-thmanyah-subheading-sans font-semibold text-amber-500 flex items-center gap-1.5"
            >
              <HugeiconsIcon
                strokeWidth={2.5}
                className="text-amber-500 size-4"
                icon={Star}
              />
              مميز
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="bg-primary/10 hover:bg-primary/15 text-primary border border-primary/30 px-3 py-1.5 text-sm font-mediumc font-thmanyah-subheading-sans"
          >
            {categoryDisplayName}
          </Badge>
        </div>

        {/* Title */}
        <h1 className="font-thmanyah-heading text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground leading-tight max-w-4xl">
          {item.title}
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed font-thmanyah-subheading-sans">
          {item.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <Link
            href={ctaUrl}
            className={cn(
              buttonVariants({ size: "lg", variant: "default" }),
              "px-8 py-6 text-base rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all font-thmanyah-subheading-sans"
            )}
          >
            {ctaText}
          </Link>
          {showLivePreview && (
            <Link
              href={livePreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "px-8 py-6 text-base font-semibold rounded-xl border-border/60 hover:bg-muted/50 backdrop-blur-sm font-thmanyah-subheading-sans"
              )}
            >
              <HugeiconsIcon
                icon={PlayIcon}
                className="size-5 me-2"
              />
              مشاهدة العرض الحي
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
