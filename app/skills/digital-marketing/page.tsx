import Link from "next/link"
import { BadgeCheck, Megaphone, Sparkles, Table2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function DigitalMarketingPage() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfYuDhqtWeMrNTQfey0BLrhHyOcAoD5aiN2FEJ-NknAZ4C2gQ/viewform?usp=publish-editor"

  return (
    <>
      <SiteHeader formUrl={formUrl} />

      <main className="bg-background">
        <section className="relative overflow-hidden bg-background py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 right-0 h-80 w-80 translate-x-1/3 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-secondary/40 blur-[140px]" />
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-4 sm:px-6 lg:flex-row lg:px-8">
            <div className="w-full space-y-6 lg:w-1/2">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#DAE2FF] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#0040A2] uppercase">
                <Megaphone className="size-4" />
                Digital Marketing
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Accelerate Your Digital Marketing Career
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                Learn SEO, social media strategy, content creation, and paid ads
                with practical projects that prepare you for real marketing
                roles.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Enroll Now
                  </Link>
                </Button>
                <Button
                  className="h-14 rounded-xl bg-[#E7E8EA] px-8 text-[#434654] hover:bg-[#E7E8EA]/90 hover:text-[#434654]/90"
                  asChild
                >
                  <Link href="/#skills">Explore Other Skills</Link>
                </Button>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-muted shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWNc2Z1zr-kw_f0aHL6U1debJlMF4QAEA-OOwgPvWu8yHVHn4oCLboB0rZQlh3KgJGfjsBtEyunsdiS-iR2u0Nb_ogmzKxMRyj4V8OAh5tbd3nq3o5tlVQ5TfQkKL_PBe_9OpB07UDwmC1JFrIYTQX99JFZM3Wjzo9vsSgEweFzzuiBZMDyc5SmHRmosyNzSt-tzWtqIx-coUBcoQRFZxa32WYmtkuLu-Bvqyvoy4_MnoOh4JNalVln2ceT9IlGeJO-JvlgAFvuOUv"
                  alt="Young professionals collaborating on digital marketing strategy"
                  className="h-80 w-full object-cover sm:h-90 lg:h-111"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-[#003D9B]/20 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#C3C6D6]/30 bg-[#F3F4F6] py-20">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 className="text-3xl font-semibold text-[#191C1E] sm:text-4xl">
                What You Will Learn
              </h2>
              <p className="text-sm text-[#434654] sm:text-base">
                Master the core digital marketing channels with hands-on tools
                and real campaign workflows.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
              <div className="relative overflow-hidden rounded-2xl border border-[#C3C6D6]/30 bg-white p-8 shadow-sm lg:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                    <Megaphone className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#191C1E]">
                    Core Learning Blocks
                  </h3>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    SEO foundations & keyword research
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    Social media content strategy
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    Performance ads & Google Ads basics
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    Analytics dashboards & reporting
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    Email marketing & automation flows
                  </div>
                  <div className="flex items-start gap-2 text-sm text-[#434654]">
                    <BadgeCheck className="mt-0.5 size-4 text-[#825500]" />
                    Content planning & brand storytelling
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-[#003D9B] p-8 text-[#DAE2FF] shadow-sm lg:row-span-2">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#DAE2FF]/10 blur-2xl" />
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-white text-[#003D9B]">
                      <Sparkles className="size-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      Course Benefits
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Industry-ready portfolio projects
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Learn tools used by real marketers
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Weekly mentor feedback sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Campaign planning templates
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Certification-ready curriculum
                    </li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/30 bg-white p-8 shadow-sm lg:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#FFDDB3] text-[#825500]">
                    <Table2 className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#191C1E]">
                    Hands-on Projects
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#434654]">
                  Build real marketing assets with guided projects and campaign
                  simulations.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-[#F3F4F6] px-4 py-2 text-[#191C1E]">
                    SEO Audit Report
                  </span>
                  <span className="rounded-full bg-[#F3F4F6] px-4 py-2 text-[#191C1E]">
                    Social Media Calendar
                  </span>
                  <span className="rounded-full bg-[#F3F4F6] px-4 py-2 text-[#191C1E]">
                    Ad Campaign Setup
                  </span>
                  <span className="rounded-full bg-[#F3F4F6] px-4 py-2 text-[#191C1E]">
                    Analytics Dashboard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0052CC] py-12">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="max-w-md space-y-2">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C4D2FF] uppercase">
                Career Opportunities
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Roles you can apply for
              </h3>
              <p className="text-sm text-[#B2C5FF]">
                Step into marketing teams with practical campaign experience and
                a strong portfolio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                Social Media Executive
              </span>
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                SEO Analyst
              </span>
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                Performance Marketer
              </span>
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                Content Strategist
              </span>
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                Marketing Assistant
              </span>
              <span className="rounded-full bg-[#F8F9FB] px-4 py-2 text-sm text-[#003D9B]">
                Growth Associate
              </span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
