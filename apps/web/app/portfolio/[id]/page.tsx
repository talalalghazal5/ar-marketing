import { cache } from "react"
import type { Metadata } from "next"
import { getItem } from "@/app/actions/portfolio-actions"
import SectionTemplate from "@/components/section-template"
import ProjectHeader from "@/components/ProjectHeader"
import ProjectMetadata from "@/components/ProjectMetadata"
import ProjectCTA from "@/components/ProjectCTA"
import SectionDivider from "@/components/SectionDivider"
import Image from "next/image"
import type {
  DevelopmentPortfolioItem,
  PhotographyPortfolioItem,
  GraphicDesignPortfolioItem,
  VFXPortfolioItem,
  MarketingPortfolioItem,
} from "@/data/types"
import { SITE_URL } from "@/lib/site"

type PortfolioPageProps = {
  params: Promise<{ id: string }>
}

const getCachedItem = cache(getItem)

function getDescription(description: string) {
  const normalized = description.trim().replace(/\s+/g, " ")
  return normalized.length > 160
    ? `${normalized.slice(0, 157).trimEnd()}...`
    : normalized
}

type VfxMediaSource =
  | { kind: "video" | "embed"; src: string }
  | { kind: "unavailable" }

function getVfxMediaSource(value: string): VfxMediaSource {
  const trimmedValue = value.trim()
  if (!trimmedValue) {
    return { kind: "unavailable" }
  }

  const normalizedValue = /^https?:\/\//i.test(trimmedValue)
    ? trimmedValue
    : `https://${trimmedValue.replace(/^\/\//, "")}`

  let url: URL

  try {
    url = new URL(normalizedValue)
  } catch {
    return { kind: "unavailable" }
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { kind: "unavailable" }
  }

  const hostname = url.hostname.toLowerCase().replace(/^www\./, "")
  const path = url.pathname

  if (/\.(mp4|webm|ogg|ogv|m4v|mov)$/i.test(path)) {
    return { kind: "video", src: url.href }
  }

  if (
    hostname === "youtu.be" ||
    hostname === "youtube.com" ||
    hostname.endsWith(".youtube.com") ||
    hostname === "youtube-nocookie.com"
  ) {
    const videoId =
      hostname === "youtu.be"
        ? path.split("/").filter(Boolean)[0]
        : url.searchParams.get("v") ??
          path.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]

    if (videoId && /^[\w-]{11}$/.test(videoId)) {
      const embedUrl = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`)
      const start = url.searchParams.get("start") ?? url.searchParams.get("t")
      if (start && /^\d+$/.test(start)) {
        embedUrl.searchParams.set("start", start)
      }
      return { kind: "embed", src: embedUrl.href }
    }
  }

  if (hostname === "vimeo.com" || hostname === "player.vimeo.com") {
    const videoId = path.match(/\/(?:video\/)?(\d+)/)?.[1]
    if (videoId) {
      const embedUrl = new URL(`https://player.vimeo.com/video/${videoId}`)
      const hash = url.searchParams.get("h")
      if (hash) {
        embedUrl.searchParams.set("h", hash)
      }
      return { kind: "embed", src: embedUrl.href }
    }
  }

  if (hostname === "drive.google.com") {
    const fileId =
      path.match(/\/file\/d\/([^/]+)/)?.[1] ?? url.searchParams.get("id")
    if (fileId) {
      return {
        kind: "embed",
        src: `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`,
      }
    }
  }

  return { kind: "video", src: url.href }
}

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { id } = await params
  const item = await getCachedItem(id)
  const canonical = `/portfolio/${id}`

  if (!item) {
    return {
      title: "المشروع غير متاح",
      description: "تعذر العثور على تفاصيل هذا المشروع.",
      alternates: {
        canonical,
      },
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const description = getDescription(item.description)

  return {
    title: item.title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title: item.title,
      description,
      url: `${SITE_URL}${canonical}`,
      images: [
        {
          url: item.image,
          alt: item.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [item.image],
    },
  }
}

async function ProjectContent({ params }: PortfolioPageProps) {
  const { id } = await params
  const item = await getCachedItem(id)

  if (!item) {
    return (
        <h1 className="font-thmanyah-heading text-3xl">
          لم يتم العثور على العنصر
        </h1>
    )
  }

  const timeTook =
    "timeTook" in item && item.timeTook !== undefined
      ? item.timeTook
      : "غير متاح"

  // Handle Development Category
  if (item.itemCategory === "Development") {
    const devItem = item as DevelopmentPortfolioItem
    return (
      <>
        <SectionTemplate className="pt-0">
          <ProjectHeader item={item} />
        </SectionTemplate>

        <SectionTemplate className="min-h-0 py-16">
          <div className="mx-auto max-w-4xl space-y-16 px-6">
            <div>
              <h2 className="mb-4 font-thmanyah-heading text-3xl text-foreground">
                لمحة عامة عن المشروع
              </h2>
              <p className="font-thmanyah-subheading-sans text-lg leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>

            {devItem.features && devItem.features.length > 0 && (
              <div>
                <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                  Key Features
                </h3>
                <ul className="grid gap-4 md:grid-cols-2">
                  {devItem.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"></div>
                      <span className="font-thmanyah-subheading-sans text-base text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {devItem.technologies && devItem.technologies.length > 0 && (
              <div>
                <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {devItem.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-border/30 px-3 py-1 font-thmanyah-subheading-sans text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionTemplate>

        <SectionDivider />
        <ProjectMetadata item={item} timeTook={timeTook} />

        <SectionDivider />
        <ProjectCTA item={item} />
      </>
    )
  }

  // Handle Photography Category
  if (item.itemCategory === "Photography") {
    const photoItem = item as PhotographyPortfolioItem
    return (
      <>
        <SectionTemplate className="pt-0">
          <ProjectHeader item={item} />
        </SectionTemplate>

        <SectionTemplate className="min-h-0 py-16">
          <div className="mx-auto max-w-4xl space-y-16 px-6">
            <div>
              <h2 className="mb-4 font-thmanyah-heading text-3xl text-foreground">
                Project Details
              </h2>
              <p className="font-thmanyah-subheading-sans text-lg leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                Project Gallery
              </h3>
              {photoItem.gallery && photoItem.gallery.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {photoItem.gallery.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-4/3 overflow-hidden rounded-xl border border-border/50 bg-muted/50"
                    >
                      <Image
                        src={imgUrl}
                        alt={`Gallery Image ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="font-thmanyah-subheading-sans text-muted-foreground">
                    No gallery images available for this project.
                  </p>
                </div>
              )}
            </div>
          </div>
        </SectionTemplate>

        <SectionDivider />
        <ProjectMetadata item={item} timeTook={timeTook} />

        <SectionDivider />
        <ProjectCTA item={item} />
      </>
    )
  }

  // Handle Graphic Design Category
  if (item.itemCategory === "Design") {
    const designItem = item as GraphicDesignPortfolioItem
    return (
      <>
        <SectionTemplate className="pt-0">
          <ProjectHeader item={item} />
        </SectionTemplate>

        <SectionTemplate className="min-h-0 py-16">
          <div className="mx-auto max-w-4xl space-y-16 px-6">
            {designItem.brandOverview && (
              <div>
                <h2 className="mb-4 font-thmanyah-heading text-3xl text-foreground">
                  لمحة عامة عن العلامة التجارية
                </h2>
                <p className="font-thmanyah-subheading-sans text-lg leading-relaxed text-muted-foreground">
                  {designItem.brandOverview}
                </p>
              </div>
            )}

            {designItem.brandGoals && designItem.brandGoals.length > 0 && (
              <div>
                <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                  أهداف العلامة التجارية
                </h3>
                <ul className="space-y-4">
                  {designItem.brandGoals.map((goal, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"></div>
                      <span className="font-thmanyah-subheading-sans text-base text-muted-foreground">
                        {goal}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {designItem.technologies && designItem.technologies.length > 0 && (
              <div>
                <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                  Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {designItem.technologies.map((tool, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-border/30 px-3 py-1 font-thmanyah-subheading-sans text-sm font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionTemplate>
        <SectionDivider />
        <SectionTemplate className="itmes-center flex flex-col px-10">
          <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground not-md:mb-10">
            الهوية البصرية للعلامة التجارية
          </h3>
          <div className="w-full px-5 not-md:text-center">
            {designItem.gallery && designItem.gallery.length > 0 ? (
              <div>
                <div className="grid w-full! gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {designItem.gallery.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square w-full overflow-hidden rounded-xl"
                    >
                      <Image
                        src={imgUrl}
                        alt={`Project gallery image ${idx + 1}`}
                        fill
                        className="object-cover"

                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </SectionTemplate>
        <SectionDivider />
        <ProjectMetadata item={item} timeTook={timeTook} />

        <SectionDivider />
        <ProjectCTA item={item} />
      </>
    )
  }

  // Handle VFX Category
  if (item.itemCategory === "Vfx") {
    const vfxItem = item as VFXPortfolioItem
    const vfxMedia = vfxItem.result
      ? getVfxMediaSource(vfxItem.result)
      : null
    return (
      <>
        <SectionTemplate className="pt-0">
          <ProjectHeader item={item} />
        </SectionTemplate>

        <SectionTemplate className="min-h-0 py-16">
          <div className="mx-auto max-w-4xl space-y-16 px-6">
            {vfxItem.overview && (
              <div>
                <h2 className="mb-4 font-thmanyah-heading text-3xl text-foreground">
                  لمحة عامة عن المشروع
                </h2>
                <p className="font-thmanyah-subheading-sans text-lg leading-relaxed text-muted-foreground">
                  {vfxItem.overview}
                </p>
              </div>
            )}

            {vfxItem.result && (
              <div>
                <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                  النتيجة النهائية
                </h3>
                {vfxMedia?.kind === "video" && (
                  <video
                    src={vfxMedia.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="mt-10 aspect-video w-full rounded-2xl bg-black object-contain"
                  >
                    متصفحك لا يدعم تشغيل الفيديو.
                  </video>
                )}
                {vfxMedia?.kind === "embed" && (
                  <iframe
                    src={vfxMedia.src}
                    title={`النتيجة النهائية: ${item.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="mt-10 aspect-video w-full rounded-2xl bg-black"
                    data-lenis-prevent
                    loading="lazy"
                  />
                )}
                {vfxMedia?.kind === "unavailable" && (
                  <p className="mt-6 font-thmanyah-subheading-sans text-muted-foreground">
                    رابط الفيديو غير صالح.
                  </p>
                )}
              </div>
            )}
          </div>
        </SectionTemplate>

        <SectionDivider />
        <ProjectMetadata item={item} timeTook={timeTook} />

        <SectionDivider />
        <ProjectCTA item={item} />
      </>
    )
  }

  // Handle Marketing Category
  if (item.itemCategory === "Marketing") {
    const marketingItem = item as MarketingPortfolioItem
    return (
      <>
        <SectionTemplate className="pt-0">
          <ProjectHeader item={item} />
        </SectionTemplate>

        <SectionTemplate className="min-h-0 py-16">
          <div className="mx-auto max-w-4xl space-y-16 px-6">
            <div>
              <h2 className="mb-4 font-thmanyah-heading text-3xl text-foreground">
                نظرة عامة عن الحملة التسويقية
              </h2>
              <p className="font-thmanyah-subheading-sans text-lg leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                نتائج الحملة التسويقية
              </h3>
              <div className="space-y-4">
                {marketingItem.results && marketingItem.results.length > 0
                  ? marketingItem.results.map((result, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"></div>
                        <span className="font-thmanyah-subheading-sans text-base text-muted-foreground">
                          {result}
                        </span>
                      </div>
                    ))
                  : null}
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-thmanyah-heading text-2xl text-foreground">
                Targeted Platforms
              </h3>
              <div className="flex flex-wrap gap-2">
                {marketingItem.platforms && marketingItem.platforms.length > 0
                  ? marketingItem.platforms.map((platform, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-border/30 px-3 py-1 font-thmanyah-subheading-sans text-sm font-medium"
                      >
                        {platform}
                      </span>
                    ))
                  : null}
              </div>
            </div>
          </div>
        </SectionTemplate>

        <SectionDivider />
        <ProjectMetadata item={item} timeTook={timeTook} />

        <SectionDivider />
        <ProjectCTA item={item} />
      </>
    )
  }

  // Fallback for unknown category
  return (
    <SectionTemplate className="pt-20">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-thmanyah-heading text-4xl">{item.title}</h1>
        <p className="max-w-2xl font-thmanyah-subheading-sans text-muted-foreground">
          {item.description}
        </p>
      </div>
    </SectionTemplate>
  )
}

export default function Page({ params }: PortfolioPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Glows */}
      <div className="fixed -top-100 -left-150 z-0 h-200 w-250 rounded-full bg-linear-to-br from-accent/20 to-primary/80 blur-[150px]" />
      <div className="fixed -right-100 -bottom-160 z-0 h-230 w-200 rounded-full bg-linear-to-br from-primary/70 to-accent/20 blur-[100px]" />

      <div className="relative z-10">
        <ProjectContent params={params} />
      </div>
    </div>
  )
}
