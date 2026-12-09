"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Building01FreeIcons,
  Call02FreeIcons,
  Globe02FreeIcons,
  Shop,
  User02FreeIcons,
  WhatsappFreeIcons,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@workspace/ui/components/input-group"
import { Button } from "@workspace/ui/components/button"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
} from "@workspace/ui/components/select"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import z from "zod"

const budgetOptions = [
  { value: "under_1000", label: "أقل من 1,000 دولار" },
  { value: "1000_to_1500", label: "من 1,000 إلى 1,500 دولار" },
  { value: "1500_to_2000", label: "من 1,500 إلى 2,000 دولار" },
  { value: "over_2000", label: "أكثر من 2,000 دولار" },
] as const

const serviceOptions = [
  "الهوية البصرية",
  "استراتيجية",
  "دراسة المنافسين والسوق",
  "دراسة الجدوى",
  "كتابة المحتوى",
  "الإعلانات الممولة",
  "تصميم ثلاثي الأبعاد",
]
const socialMediaPlatforms = ["فيسبوك", "انستغرام", "تيكتوك", "واتساب", "أخرى"]
const WHATSAPP_NUMBER = "12312948124"

const websiteLabels = {
  none: "لا أحتاج",
  basic: "موقع بسيط",
  pro: "موقع احترافي",
  store: "متجر",
  existing: "لدي موقع",
} as const

type SummaryProps = {
  projectType: "شركة ناشئة" | "شركة ذات تواجد رقمي"
  video: number
  post: number
  story: number
  carousel: number
  services: string[]
  websiteOption: keyof typeof websiteLabels
  platforms: string[]
  name: string
  phone: string
  business: string
  budget: (typeof budgetOptions)[number]["value"]
}

function PackageSummary({
  projectType,
  video,
  post,
  story,
  carousel,
  services,
  websiteOption,
  platforms,
  name,
  phone,
  business,
  budget,
}: SummaryProps) {
  const budgetLabel =
    budgetOptions.find((option) => option.value === budget)?.label ?? "لم تحدد"
  const contentItems = [
    ["الفيديوهات", video],
    ["المنشورات", post],
    ["الستوري", story],
    ["الكاروسيل", carousel],
  ]

  return (
    <div className="w-full max-w-full rounded-3xl border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur-sm">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            ملخص الباقة
          </p>
          <h3 className="mt-1 text-xl font-semibold text-foreground">
            تفاصيل مشروعك
          </h3>
        </div>
        <HugeiconsIcon
          icon={Building01FreeIcons}
          className="size-6 text-primary"
          aria-hidden="true"
        />
      </div>

      <div className="space-y-6 text-sm">
        <section>
          <h4 className="mb-3 font-semibold text-foreground">نوع المشروع</h4>
          <p className="rounded-2xl bg-muted/60 px-3 py-2 text-muted-foreground">
            {projectType}
          </p>
        </section>

        <section>
          <h4 className="mb-3 font-semibold text-foreground">المحتوى</h4>
          <dl className="grid grid-cols-2 gap-2">
            {contentItems.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-muted/60 px-3 py-2">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h4 className="mb-3 font-semibold text-foreground">الخدمات</h4>
          <p className="leading-6 text-muted-foreground">
            {services.length ? services.join("، ") : "لم تحدد خدمات بعد"}
          </p>
        </section>

        <section>
          <h4 className="mb-3 font-semibold text-foreground">الحضور الرقمي</h4>
          <dl className="space-y-2 text-muted-foreground">
            <div className="flex items-center justify-between gap-4">
              <dt>الموقع الإلكتروني</dt>
              <dd className="font-medium text-foreground">
                {websiteLabels[websiteOption]}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt>المنصات</dt>
              <dd className="max-w-[65%] text-end font-medium text-foreground">
                {platforms.length ? platforms.join("، ") : "لم تحدد"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="border-t border-border/70 pt-5">
          <h4 className="mb-3 font-semibold text-foreground">بيانات العميل</h4>
          <dl className="space-y-2 text-muted-foreground">
            <div className="flex items-center justify-between gap-4">
              <dt>الاسم</dt>
              <dd className="max-w-[65%] truncate font-medium text-foreground">
                {name || "لم يضف بعد"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>الهاتف</dt>
              <dd dir="ltr" className="font-medium text-foreground">
                {phone || "لم يضف بعد"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>النشاط</dt>
              <dd className="max-w-[65%] truncate font-medium text-foreground">
                {business || "لم يضف بعد"}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt>الميزانية</dt>
              <dd className="max-w-[65%] text-end font-medium text-foreground">
                {budgetLabel}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}

export default function PackageDesignerForm() {
  const [projectType, setProjectType] = useState<
    "شركة ناشئة" | "شركة ذات تواجد رقمي"
  >("شركة ناشئة")
  const [video, setVideo] = useState<number>(0)
  const [post, setPost] = useState<number>(0)
  const [story, setStory] = useState<number>(0)
  const [carousel, setCarousel] = useState<number>(0)
  const [services, setServices] = useState<string[]>([])
  const [websiteOption, setWebsiteOption] = useState<
    "none" | "basic" | "pro" | "store" | "existing"
  >("none")
  const [platforms, setPlatforms] = useState<string[]>([])
  const [name, setName] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [business, setBusiness] = useState<string>("")
  const [budget, setBudget] = useState<
    "under_1000" | "1000_to_1500" | "1500_to_2000" | "over_2000"
  >("under_1000")
  const packageSchema = z.object({
    projectType: z.enum(["startup", "existing"], {
      error: "يرجى اختيار نوع الشركة",
    }),
    content: z.object({
      video: z
        .number({ error: "يرجى إدخال عدد صحيح" })
        .int({ error: "يرجى إدخال عدد صحيح" })
        .min(0, { error: "لا يمكن أن يكون العدد أقل من صفر" }),
      post: z
        .number({ error: "يرجى إدخال عدد صحيح" })
        .int({ error: "يرجى إدخال عدد صحيح" })
        .min(0, { error: "لا يمكن أن يكون العدد أقل من صفر" }),
      story: z
        .number({ error: "يرجى إدخال عدد صحيح" })
        .int({ error: "يرجى إدخال عدد صحيح" })
        .min(0, { error: "لا يمكن أن يكون العدد أقل من صفر" }),
      carousel: z
        .number({ error: "يرجى إدخال عدد صحيح" })
        .int({ error: "يرجى إدخال عدد صحيح" })
        .min(0, { error: "لا يمكن أن يكون العدد أقل من صفر" }),
    }),
    services: z
      .array(z.string())
      .min(1, { error: "يرجى اختيار خدمة واحدة على الأقل" }),
    website: z.object({
      option: z.enum(["none", "basic", "pro", "store", "existing"], {
        error: "يرجى اختيار خيار الموقع الإلكتروني",
      }),
      existingUrl: z
        .union([z.url({ error: "يرجى إدخال رابط موقع صالح" }), z.literal("")], {
          error: "يرجى إدخال رابط موقع صالح",
        })
        .optional(),
    }),
    platforms: z.array(z.string()),
    client: z.object({
      name: z
        .string({ error: "يرجى إدخال الاسم الكامل" })
        .max(80, { error: "يجب ألا يتجاوز الاسم 80 حرفًا" }),
      phone: z
        .string({ error: "يرجى إدخال رقم الهاتف" })
        .min(7, { error: "يرجى إدخال رقم هاتف صالح" })
        .max(20, { error: "يجب ألا يتجاوز رقم الهاتف 20 رقمًا" }),
      businessName: z
        .string({ error: "يرجى إدخال اسم النشاط التجاري" })
        .min(1, { error: "يرجى إدخال اسم النشاط التجاري" })
        .max(100, { error: "يجب ألا يتجاوز اسم النشاط التجاري 100 حرف" }),
      budget: z
        .enum(["under_1000", "1000_to_1500", "1500_to_2000", "over_2000"], {
          error: "يرجى اختيار الميزانية",
        })
        .optional()
        .refine((value) => value !== undefined, {
          error: "يرجى اختيار الميزانية",
        }),
    }),
  })

  const form = useForm<z.infer<typeof packageSchema>>({
    resolver: zodResolver(packageSchema),
    defaultValues: {
      projectType: "startup",
      content: {
        video: 0,
        story: 0,
        post: 0,
        carousel: 0,
      },
      services: [],
      platforms: [],
      website: {
        option: "none",
        existingUrl: "",
      },
      client: {
        name: "",
        phone: "",
        businessName: "",
        budget: "under_1000",
      },
    },
  })

  const summaryProps: SummaryProps = {
    projectType,
    video,
    post,
    story,
    carousel,
    services,
    websiteOption,
    platforms,
    name,
    phone,
    business,
    budget,
  }

  const onSubmit = (data: z.infer<typeof packageSchema>) => {
    const projectTypeLabel =
      data.projectType === "startup" ? "شركة ناشئة" : "شركة ذات تواجد رقمي"
    const budgetLabel =
      budgetOptions.find((option) => option.value === data.client.budget)
        ?.label ?? "لم تحدد"
    const websiteLabel = websiteLabels[data.website.option]
    const websiteUrl =
      data.website.option === "existing" && data.website.existingUrl
        ? `\nرابط الموقع الحالي: ${data.website.existingUrl}`
        : ""
    const whatsappMessage = `مرحباً AR Marketing، أرغب بتصميم باقة لمشروعي.

بيانات المشروع:
نوع الشركة: ${projectTypeLabel}
الفيديوهات: ${data.content.video}
المنشورات: ${data.content.post}
الستوري: ${data.content.story}
الكاروسيل: ${data.content.carousel}
الخدمات: ${data.services.length ? data.services.join("، ") : "لم تحدد"}
الموقع الإلكتروني: ${websiteLabel}${websiteUrl}
منصات التواصل الاجتماعي: ${
      data.platforms.length ? data.platforms.join("، ") : "لم تحدد"
    }

بيانات العميل:
الاسم الكامل: ${data.client.name}
رقم الهاتف: ${data.client.phone}
اسم النشاط التجاري: ${data.client.businessName}
الميزانية المتوقعة: ${budgetLabel}`

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="w-full font-thmanyah-subheading-sans">
      <div className="mb-6 md:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" className="w-full justify-between" />
            }
          >
            <span>عرض ملخص الباقة</span>
            <span className="text-xs text-muted-foreground">يتحدث تلقائيا</span>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="max-h-[85dvh] overflow-y-auto rounded-t-3xl p-4"
          >
            <SheetHeader className="px-1 pt-2 pb-4">
              <SheetTitle>ملخص الباقة</SheetTitle>
              <SheetDescription>
                راجع اختياراتك وبياناتك أثناء تصميم الباقة.
              </SheetDescription>
            </SheetHeader>
            <PackageSummary {...summaryProps} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-col items-start gap-8 md:flex-row">
        <form
          className="w-full min-w-0 rounded-3xl border border-border/70 bg-card/70 p-5 shadow-sm backdrop-blur-sm md:flex-1 md:p-8"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="projectType"
              control={form.control}
              render={({ field }) => (
                <FieldSet className="">
                  <FieldLegend variant="legend">نوع شركتك</FieldLegend>
                  <FieldDescription>
                    هذا سيساعدنا في دراسة احتياج مشروعك
                  </FieldDescription>
                  <RadioGroup
                    value={
                      projectType === "شركة ناشئة" ? "startup" : "existing"
                    }
                    onValueChange={(value) => {
                      const nextProjectType =
                        value === "startup"
                          ? "شركة ناشئة"
                          : "شركة ذات تواجد رقمي"
                      field.onChange(value)
                      setProjectType(nextProjectType)
                    }}
                  >
                    <Field orientation={"horizontal"}>
                      <RadioGroupItem
                        id="startup-project"
                        value="startup"
                      ></RadioGroupItem>
                      <FieldLabel htmlFor="startup-project">
                        شركة ناشئة
                      </FieldLabel>
                    </Field>
                    <Field orientation={"horizontal"}>
                      <RadioGroupItem
                        id="existing-project"
                        value="existing"
                      ></RadioGroupItem>
                      <FieldLabel htmlFor="existing-project">
                        شركة ذات تواجد رقمي
                      </FieldLabel>
                    </Field>
                  </RadioGroup>
                </FieldSet>
              )}
            />
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="legend">المحتوى</FieldLegend>
              <Controller
                name="content.video"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation={"horizontal"}
                    data-invalid={fieldState.error}
                  >
                    <FieldLabel htmlFor="video-count">الفيديوهات</FieldLabel>
                    <Input
                      value={video}
                      onChange={(event) => {
                        const value = Number(event.target.value)
                        field.onChange(value)
                        setVideo(value)
                      }}
                      id="video-count"
                      type="number"
                      min={0}
                      aria-invalid={!!fieldState.invalid}
                    />
                  </Field>
                )}
              />
              <Controller
                name="content.post"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation={"horizontal"}
                    data-invalid={fieldState.error}
                  >
                    <FieldLabel htmlFor="post-count">المنشورات</FieldLabel>
                    <Input
                      value={post}
                      onChange={(event) => {
                        const value = Number(event.target.value)
                        field.onChange(value)
                        setPost(value)
                      }}
                      id="post-count"
                      type="number"
                      min={0}
                      aria-invalid={!!fieldState.invalid}
                    />
                  </Field>
                )}
              />
              <Controller
                name="content.story"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation={"horizontal"}
                    data-invalid={fieldState.error}
                  >
                    <FieldLabel htmlFor="story-count">الستوري</FieldLabel>
                    <Input
                      value={story}
                      onChange={(event) => {
                        const value = Number(event.target.value)
                        field.onChange(value)
                        setStory(value)
                      }}
                      id="story-count"
                      type="number"
                      min={0}
                      aria-invalid={!!fieldState.invalid}
                    />
                  </Field>
                )}
              />
              <Controller
                name="content.carousel"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation={"horizontal"}
                    data-invalid={fieldState.error}
                  >
                    <FieldLabel htmlFor="carousel-count">الكاروسيل</FieldLabel>
                    <Input
                      value={carousel}
                      onChange={(event) => {
                        const value = Number(event.target.value)
                        field.onChange(value)
                        setCarousel(value)
                      }}
                      id="carousel-count"
                      type="number"
                      min={0}
                      aria-invalid={!!fieldState.invalid}
                    />
                  </Field>
                )}
              />
            </FieldSet>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="legend">الخدمات</FieldLegend>
              <Controller
                name="services"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-3">
                    {serviceOptions.map((service, index) => {
                      const id = `service-${index}`

                      return (
                        <Field
                          key={service}
                          orientation="horizontal"
                          data-invalid={fieldState.invalid}
                        >
                          <Checkbox
                            id={id}
                            checked={field.value.includes(service)}
                            onCheckedChange={(checked) => {
                              const nextServices = checked
                                ? [...field.value, service]
                                : field.value.filter(
                                    (selectedService) =>
                                      selectedService !== service
                                  )
                              field.onChange(nextServices)
                              setServices(nextServices)
                            }}
                            aria-invalid={fieldState.invalid}
                          />
                          <FieldLabel htmlFor={id}>{service}</FieldLabel>
                        </Field>
                      )
                    })}
                    <FieldError errors={[fieldState.error]} />
                  </div>
                )}
              />
            </FieldSet>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="legend">الموقع الإلكتروني</FieldLegend>
              <Controller
                name="website.option"
                control={form.control}
                render={({ field }) => (
                  <>
                    <RadioGroup
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value)
                        setWebsiteOption(value as SummaryProps["websiteOption"])
                      }}
                    >
                      <Field orientation="horizontal">
                        <RadioGroupItem value="none" id="website-none" />
                        <FieldLabel htmlFor="website-none">لا أحتاج</FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="basic" id="website-basic" />
                        <FieldLabel htmlFor="website-basic">
                          موقع بسيط
                        </FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="pro" id="website-pro" />
                        <FieldLabel htmlFor="website-pro">
                          موقع احترافي
                        </FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="store" id="website-store" />
                        <FieldLabel htmlFor="website-store">متجر</FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem
                          value="existing"
                          id="website-existing"
                        />
                        <FieldLabel htmlFor="website-existing">
                          لدي موقع
                        </FieldLabel>
                      </Field>
                    </RadioGroup>
                    {field.value === "existing" && (
                      <Controller
                        name="website.existingUrl"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field
                            data-invalid={fieldState.invalid}
                            className="mt-3"
                          >
                            <FieldLabel htmlFor="website-existing-url">
                              رابط الموقع الحالي
                            </FieldLabel>
                            <InputGroup dir="ltr">
                              <InputGroupInput
                                {...field}
                                id="website-existing-url"
                                type="url"
                                placeholder="example.com"
                                aria-invalid={fieldState.invalid}
                              />
                              <InputGroupAddon align={"inline-end"}>
                                <HugeiconsIcon
                                  icon={Globe02FreeIcons}
                                  aria-hidden="true"
                                />
                              </InputGroupAddon>
                              <InputGroupAddon align={"inline-start"}>
                                https://
                              </InputGroupAddon>
                            </InputGroup>
                            <FieldError errors={[fieldState.error]} />
                          </Field>
                        )}
                      />
                    )}
                  </>
                )}
              />
            </FieldSet>
            <FieldSeparator />

            <FieldSet>
              <FieldLegend variant="legend">
                إدارة منصات التواصل الاجتماعي
              </FieldLegend>
              <Controller
                name="platforms"
                control={form.control}
                render={({ field }) => (
                  <div className="grid gap-3">
                    {socialMediaPlatforms.map((platform, index) => {
                      const id = `platform-${index}`
                      return (
                        <Field key={platform} orientation={"horizontal"}>
                          <Checkbox
                            id={id}
                            checked={field.value.includes(platform)}
                            onCheckedChange={(checked) => {
                              const nextPlatforms = checked
                                ? [...field.value, platform]
                                : field.value.filter(
                                    (selectedPlatform) =>
                                      selectedPlatform !== platform
                                  )
                              field.onChange(nextPlatforms)
                              setPlatforms(nextPlatforms)
                            }}
                          />
                          <FieldLabel htmlFor={id}>{platform}</FieldLabel>
                        </Field>
                      )
                    })}
                  </div>
                )}
              />
            </FieldSet>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="legend">بيانات العميل</FieldLegend>
              <Controller
                name="client.name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="client-name">الاسم الكامل</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon align="inline-start">
                        <HugeiconsIcon
                          icon={User02FreeIcons}
                          aria-hidden="true"
                        />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id="client-name"
                        type="text"
                        placeholder="الاسم الكامل"
                        autoComplete="name"
                        onChange={(event) => {
                          field.onChange(event)
                          setName(event.target.value)
                        }}
                        aria-invalid={fieldState.invalid}
                      />
                    </InputGroup>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                name="client.phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="client-phone">رقم الهاتف</FieldLabel>
                    <InputGroup dir="ltr">
                      <InputGroupAddon align="inline-start">
                        <HugeiconsIcon
                          icon={Call02FreeIcons}
                          aria-hidden="true"
                        />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id="client-phone"
                        type="tel"
                        onChange={(event) => {
                          field.onChange(event)
                          setPhone(event.target.value)
                        }}
                        placeholder=""
                        autoComplete="tel"
                        aria-invalid={fieldState.invalid}
                      />
                    </InputGroup>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                name="client.businessName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="client-business-name">
                      اسم النشاط التجاري
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupAddon align="inline-start">
                        <HugeiconsIcon icon={Shop} aria-hidden="true" />
                      </InputGroupAddon>
                      <InputGroupInput
                        {...field}
                        id="client-business-name"
                        type="text"
                        onChange={(event) => {
                          field.onChange(event)
                          setBusiness(event.target.value)
                        }}
                        placeholder="مثال: محل تجاري"
                        autoComplete="organization"
                        aria-invalid={fieldState.invalid}
                      />
                    </InputGroup>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                name="client.budget"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="client-budget">
                      الميزانية المتوقعة
                    </FieldLabel>
                    <Select
                      value={field.value ?? null}
                      onValueChange={(value) => {
                        field.onChange(value)
                        setBudget(value!)
                      }}
                      itemToStringLabel={(value) =>
                        budgetOptions.find((option) => option.value === value)
                          ?.label ?? ""
                      }
                    >
                      <SelectTrigger
                        id="client-budget"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="اختر الميزانية" />
                      </SelectTrigger>
                      <SelectContent
                        alignItemWithTrigger={false}
                        className="font-thmanyah-subheading-sans"
                      >
                        <SelectGroup>
                          {budgetOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </FieldSet>
            <Button type="submit" className="mt-2 h-12 w-full gap-3 text-base">
              <HugeiconsIcon
                icon={WhatsappFreeIcons}
                className="size-5"
                aria-hidden="true"
              />
              إرسال تفاصيل الباقة عبر واتساب
            </Button>
          </FieldGroup>
        </form>

        <aside className="sticky top-8 hidden w-80 shrink-0 md:block">
          <PackageSummary {...summaryProps} />
        </aside>
      </div>
    </div>
  )
}
