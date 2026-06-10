import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Sparkles,
  Table2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function BasicExcelPage() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfYuDhqtWeMrNTQfey0BLrhHyOcAoD5aiN2FEJ-NknAZ4C2gQ/viewform?usp=publish-editor"

  return (
    <>
      <SiteHeader formUrl={formUrl} />

      <main className="bg-background">
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#DAE2FF] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#0040A2] uppercase">
                <Table2 className="size-4" />
                Basic Excel Course
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-[#191C1E] sm:text-5xl">
                Master Basic Excel for Business
              </h1>
              <p className="text-base leading-relaxed text-[#434654] sm:text-lg">
                Build job-ready Excel skills with hands-on practice in formulas,
                dashboards, and data management. Ideal for students and working
                professionals who want confidence with spreadsheets.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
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

            <div className="flex-1">
              <div className="relative overflow-hidden rounded-xl border border-[#C3C6D6]/30 bg-white shadow-lg">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDut-MV3PYQ1zYBZMwAYti7D74OVzH64EP1Mu5ThYlv6tl6Zz3QX4aYO1aW4uDWMQtUIKPAavS2ZiJsUlx8GGa260YYY6RPdqK2XMqmQIVQLwjj8ej8vdHf7BEkR6NO4_pV-Ca99Uh9YKgY3ocFRlx7XLiErKT23PNwr6eYAOyLLZuOc6pnmf7r6pTg-teH3g-z8m5zUl4KlKGpQHRI8y6USJjefxSV_oE8Iz0iLlqF9aQsNDioclG4Oq9oK5CVGAaalABvuX_bNpWQ"
                  alt="Modern office desk with an Excel dashboard"
                  className="h-80 w-full object-cover sm:h-90 lg:h-111"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F3F4F6] py-12 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 className="text-3xl font-semibold text-[#191C1E] sm:text-4xl">
                Course Content
              </h2>
              <p className="text-sm text-[#434654] sm:text-base">
                Learn the exact Excel workflows used in offices, from interface
                navigation to dashboards and automation-friendly formulas.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
              <div className="rounded-xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#003D9B]">
                  <Table2 className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Excel Interface & Basics
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Navigate the ribbon, understand workbooks, and master basic
                  navigation shortcuts.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#825500]">
                  <BadgeCheck className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Formulas & Functions
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Learn essential mathematical, logical, and text functions to
                  automate calculations.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm lg:row-span-2">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#D6E3FF] text-[#29436B]">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Dashboard Basics & Pivot Tables
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Create dynamic reports and summarize large datasets instantly
                  with Pivot Tables.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-[#434654]">
                  <li className="flex items-center gap-2">
                    <BadgeCheck className="size-4 text-[#003D9B]" />
                    Build pivot tables fast
                  </li>
                  <li className="flex items-center gap-2">
                    <BadgeCheck className="size-4 text-[#003D9B]" />
                    Design interactive dashboards
                  </li>
                  <li className="flex items-center gap-2">
                    <BadgeCheck className="size-4 text-[#003D9B]" />
                    Summarize data with charts
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDAD6] text-[#93000A]">
                  <Briefcase className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Data Entry & Formatting
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Ensure data accuracy and present spreadsheets professionally
                  with advanced formatting.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#E1E2E4] text-[#191C1E]">
                  <ArrowUpRight className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Shortcuts & Tips
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Boost your productivity with essential keyboard shortcuts and
                  workflow hacks.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#C3C6D6]/30 bg-white py-12 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-[#FEAA00]/20 text-[#FEAA00]">
                    <Sparkles className="size-5" />
                  </div>
                  <h2 className="text-2xl font-semibold text-[#191C1E]">
                    Course Benefits
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-lg border border-[#C3C6D6]/20 bg-[#F8F9FB] p-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#003D9B]/10 text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-[#191C1E]">
                      Hands-on spreadsheet practice with real business cases
                    </span>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-[#C3C6D6]/20 bg-[#F8F9FB] p-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#003D9B]/10 text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-[#191C1E]">
                      Learn faster with guided templates and practice sheets
                    </span>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-[#C3C6D6]/20 bg-[#F8F9FB] p-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#003D9B]/10 text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-[#191C1E]">
                      Build confidence in formatting, reports, and charts
                    </span>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-[#C3C6D6]/20 bg-[#F8F9FB] p-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#003D9B]/10 text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-[#191C1E]">
                      Quick tips to speed up daily office workflows
                    </span>
                  </div>
                  <div className="flex items-center gap-4 rounded-lg border border-[#C3C6D6]/20 bg-[#F8F9FB] p-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#003D9B]/10 text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-[#191C1E]">
                      Career-focused guidance from industry trainers
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-[#003D9B]/10 text-[#003D9B]">
                    <Briefcase className="size-5" />
                  </div>
                  <h2 className="text-2xl font-semibold text-[#191C1E]">
                    Career Opportunities
                  </h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#C3C6D6]/50 bg-[#F3F4F6] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Data Entry Operator
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C3C6D6]/50 bg-[#F3F4F6] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Office Executive
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C3C6D6]/50 bg-[#F3F4F6] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      MIS Executive
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C3C6D6]/50 bg-[#F3F4F6] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Accountant Assistant
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#C3C6D6]/50 bg-[#F3F4F6] p-5 sm:col-span-2">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Excel Operator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
