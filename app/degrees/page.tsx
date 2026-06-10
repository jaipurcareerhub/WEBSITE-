import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  GraduationCap,
  Landmark,
  Monitor,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfYuDhqtWeMrNTQfey0BLrhHyOcAoD5aiN2FEJ-NknAZ4C2gQ/viewform?usp=publish-editor"

  return (
    <>
      <SiteHeader formUrl={formUrl} />

      <main>
        <section className="relative overflow-hidden bg-[#003D9B] py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/2 rounded-full bg-white/10 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10 blur-[120px]" />
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="w-full space-y-6 lg:w-1/2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#B2C5FF] uppercase">
                <GraduationCap className="size-4" />
                Degree Programs
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Choose a degree that builds your future.
              </h1>
              <p className="text-base text-[#B2C5FF] sm:text-lg">
                Explore undergraduate programs designed with industry input and
                delivered by experienced mentors in Jaipur.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  className="h-12 rounded-full bg-[#FEAA00] px-8 text-[#684300] hover:bg-[#FEAA00]/90"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Apply for Admission
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#F8F9FB] shadow-2xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWoGoybZ2ll7OK7KB2pkEN5n2WQW9_XEXhOte_3n3r7b00QbA31ZvAuGfoIPW1TZmUb53auhf6Mr19KzQcQaw9fEh7nHOsu17OPAbzdofN7SIJLk-nYUaKpRp7gKnqJb_D5455BYscML2_aXVDjq05Id1zVMpbF6Qa7TffY1Wiu9s5NjDanfSGRIkcFLdgj8BzYY6mdAgplWjA_6JCqnXqV-bqohVLt72Lm72Ob0XvTBXvvfk81jR0j-wjFnlZjTPb_0H2hJ12zDSd"
                    alt="Students exploring degree options"
                    className="h-[300px] w-full object-cover sm:h-[330px]"
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-[#003D9B]/20 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 flex items-center gap-4 rounded-xl border border-border bg-[#F8F9FB] p-4 shadow-lg sm:-bottom-8 sm:-left-8">
                  <div className="flex size-12 items-center justify-center rounded-full bg-[#FFDDB3] text-[#825500]">
                    <BadgeCheck className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#434654] uppercase">
                      Admissions Guidance
                    </p>
                    <p className="text-sm font-semibold text-[#191C1E]">
                      1:1 counseling support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-muted/30 py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Available Degree Programs
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Pick a program that matches your goals and gain the skills
                employers value.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                <div className="flex size-14 items-center justify-center rounded-xl border border-[#B2C5FF] bg-[#DAE2FF] text-[#003D9B]">
                  <Briefcase className="size-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  B.BA
                </h3>
                <p className="mt-2 text-sm font-medium text-[#003D9B]">
                  Bachelor of Business Administration
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Develop leadership and management skills with foundations in
                  marketing, finance, and operations.
                </p>
                <Link
                  href={formUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#003D9B]"
                >
                  Learn more
                  <ArrowUpRight className="size-4" />
                </Link>
                <span className="pointer-events-none absolute top-0 right-0 h-24 w-24 translate-x-1/3 -translate-y-1/3 rounded-bl-[9999px] bg-[#003D9B]/5" />
              </article>

              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                <div className="flex size-14 items-center justify-center rounded-xl border border-[#FFB950] bg-[#FFDDB3] text-[#825500]">
                  <Landmark className="size-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  B.COM
                </h3>
                <p className="mt-2 text-sm font-medium text-[#825500]">
                  Bachelor of Commerce
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Master accounting, economics, and business law to build a
                  strong quantitative foundation.
                </p>
                <Link
                  href={formUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#825500]"
                >
                  See course structure
                  <ArrowUpRight className="size-4" />
                </Link>
                <span className="pointer-events-none absolute top-0 right-0 h-24 w-24 translate-x-1/3 -translate-y-1/3 rounded-bl-[9999px] bg-[#825500]/5" />
              </article>

              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                <div className="flex size-14 items-center justify-center rounded-xl border border-[#AEC7F6] bg-[#D6E3FF] text-[#29436B]">
                  <Monitor className="size-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  B.CA
                </h3>
                <p className="mt-2 text-sm font-medium text-[#29436B]">
                  Bachelor of Computer Applications
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Learn programming, software development, and database
                  management to thrive in the IT industry.
                </p>
                <Link
                  href={formUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#29436B]"
                >
                  Explore modules
                  <ArrowUpRight className="size-4" />
                </Link>
                <span className="pointer-events-none absolute top-0 right-0 h-24 w-24 translate-x-1/3 -translate-y-1/3 rounded-bl-[9999px] bg-[#29436B]/5" />
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-background py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-lg">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_sjJh_gH4NBO1NQXHwNzkZgoJHCu2Rj_Ygfo2VQrPlUsk4W9f-7UzMarw5Qz0-G99ExzfMGurkWsjtPfzNSvEigtZB5e94E1NFt6bogLovQEeXp1n3FEaKu8mgjWJXQtp20ndjGyaHkYFmb82M8w6Ov7AbseE_H6QkXdYu1bwwU9mjvOhRTKip5L1-KQ9b0Ge2s-Q0LcWfJe6_WQY75Z-JKEIvwMPfFGJgluKLf58LvkLHgGu5xUgr7cXS6PMOhglNddr3E8rw-N9"
                    alt="Career counseling session"
                    className="h-[300px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                </div>
                <div className="absolute -bottom-6 right-6 rounded-xl border border-border bg-background p-5 shadow-lg sm:-bottom-8">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-full bg-[#FFDDB3] text-[#825500]">
                      <BadgeCheck className="size-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-foreground">
                        5K+
                      </p>
                      <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                        Counseling sessions
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-muted">
                    <div className="h-2 w-11/12 rounded-full bg-[#FEAA00]" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                    Your pathway to success starts with the right choice.
                  </h2>
                  <p className="text-sm text-muted-foreground sm:text-base">
                    We do not just process admissions; we chart career
                    trajectories. Our professional guidance ensures you select
                    a degree program aligned with your ambitions.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="mt-1 flex size-6 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <Check className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Personalized counseling
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Match your strengths with the right degree pathway.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex size-6 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <Check className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Placement-focused curriculum
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Build industry-ready skills, projects, and confidence.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex size-6 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <Check className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Mentor support at every step
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Learn from faculty and industry experts throughout your
                        program.
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  className="rounded-full bg-[#003D9B] px-6 text-white hover:bg-[#003D9B]/90"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Book a Guidance Session
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
