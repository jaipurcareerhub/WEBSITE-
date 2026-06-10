import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Megaphone,
  Mic2,
  Sparkles,
  Table2,
  UserRound,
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
        <section className="relative overflow-hidden bg-background py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 right-0 h-80 w-80 translate-x-1/3 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/3 rounded-full bg-secondary/40 blur-[140px]" />
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-14 px-4 sm:px-6 lg:flex-row lg:px-8">
            <div className="w-full space-y-6 lg:w-1/2">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#DAE2FF] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#0040A2] uppercase">
                <BadgeCheck className="size-4" /> Excellence in Education
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Empowering Your
                <span className="text-[#003D9B]"> Professional</span> Journey
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                Join Jaipur&apos;s leading hub for skill development and
                academic excellence. We provide industry-relevant training and
                degrees to accelerate your career growth.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Explore Courses
                  </Link>
                </Button>
                <Button
                  className="h-14 rounded-xl bg-[#E7E8EA] px-8 text-[#434654] hover:bg-[#E7E8EA]/90 hover:text-[#434654]/90"
                  asChild
                >
                  <Link href="/degrees">
                    View Degrees
                  </Link>
                </Button>
              </div>
              <div className="grid gap-6 pt-6 text-sm text-muted-foreground sm:grid-cols-3">
                <div>
                  <p className="text-2xl font-semibold text-foreground">5K+</p>
                  <p>Active learners</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">95%</p>
                  <p>Placement rate</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">30+</p>
                  <p>Industry mentors</p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-muted shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjdNNthu5nepypFqkpa_fTkBwAjG5yxw6EyS9Oi3HZINfrr-E7gwgnBWMSJOP9D9Jm2arXtVlWfesGwc6ETLWvlran6wHj6jzQgTOz5ScFKrK1MNodKTBGumVCbObOd_BmqIDKCspXoE6agZWZ0ocOWGherhnIYGJWslGbbjz86ZSXySOTZW2w9RdXN1gHBX9SpXkpZ6OSRoW7lX05xV-qq3wTbvx_S9KzjC9xYGIhqHFede2zIzygnlacVzg5He3jPjzDv7F22fFR"
                  alt="Jaipur Career Hub professionals"
                  className="h-[380px] w-full object-cover sm:h-[460px]"
                />
                <div className="absolute right-6 bottom-6 left-6 rounded-2xl border border-white/50 bg-white/80 p-5 shadow-xl backdrop-blur">
                  <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Success Rate
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-semibold text-primary">
                      95%
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Placement for Jaipur Graduates
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-muted/30 py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#DAE2FF] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#0040A2] uppercase">
                  Skill Tracks
                </div>
                <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                  Master New Skills
                </h2>
                <div className="h-1 w-20 rounded-full bg-[#825500]" />
                <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                  Gain practical expertise in high-demand fields with our
                  specialized programs designed by industry experts and aligned
                  to real hiring needs.
                </p>
              </div>
              <Link
                href="#skills"
                className="text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                View All Skills
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Link href="/skills/digital-marketing" className="block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Megaphone className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                    Digital Marketing
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-3 py-1">SEO</span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Social Media
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Google Ads
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Content
                    </span>
                  </div>
                  <div className="mt-3 border-t border-border pt-4">
                    <div className="flex items-center justify-between text-sm font-semibold text-primary">
                      <span>Industry Certified</span>
                      <ChevronRight className="size-4" />
                    </div>
                  </div>
                </article>
              </Link>

              <Link href="/skills/basic-excel" className="block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Table2 className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                    Basic Excel
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-3 py-1">
                      Formulas
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Pivot Tables
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Dashboards
                    </span>
                  </div>
                  <div className="mt-auto border-t border-border pt-4">
                    <div className="flex items-center justify-between text-sm font-semibold text-amber-700">
                      <span>Practical Labs</span>
                      <ChevronRight className="size-4" />
                    </div>
                  </div>
                </article>
              </Link>

              <Link href="/skills/spoken-english" className="block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Mic2 className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                    Spoken English
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-3 py-1">
                      Vocabulary
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Fluency
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Public Speaking
                    </span>
                  </div>
                  <div className="mt-auto border-t border-border pt-4">
                    <div className="flex items-center justify-between text-sm font-semibold text-blue-700">
                      <span>Interactive Sessions</span>
                      <ChevronRight className="size-4" />
                    </div>
                  </div>
                </article>
              </Link>

              <Link href="/skills/interview-preparation" className="block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Briefcase className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                    Interview Prep
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-3 py-1">
                      Resumes
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Mock Interviews
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      GD Prep
                    </span>
                  </div>
                  <div className="mt-3 border-t border-border pt-4">
                    <div className="flex items-center justify-between text-sm font-semibold text-amber-700">
                      <span>Placement Support</span>
                      <ChevronRight className="size-4" />
                    </div>
                  </div>
                </article>
              </Link>

              <Link href="/skills/personality-development" className="block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:col-span-2 lg:col-span-1">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                    Personality Dev
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-3 py-1">
                      Leadership
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Confidence
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1">
                      Soft Skills
                    </span>
                  </div>
                  <div className="mt-auto border-t border-border pt-4">
                    <div className="flex items-center justify-between text-sm font-semibold text-amber-700">
                      <span>Holistic Growth</span>
                      <ChevronRight className="size-4" />
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          </div>
        </section>

        <section id="degrees" className="bg-background py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Academic Degrees
              </h2>
              <p className="mt-4 text-sm text-muted-foreground sm:text-base">
                Elevate your academic foundation with recognized degree programs
                that blend theory with corporate readiness.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <article className="group relative overflow-hidden rounded-3xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_sjJh_gH4NBO1NQXHwNzkZgoJHCu2Rj_Ygfo2VQrPlUsk4W9f-7UzMarw5Qz0-G99ExzfMGurkWsjtPfzNSvEigtZB5e94E1NFt6bogLovQEeXp1n3FEaKu8mgjWJXQtp20ndjGyaHkYFmb82M8w6Ov7AbseE_H6QkXdYu1bwwU9mjvOhRTKip5L1-KQ9b0Ge2s-Q0LcWfJe6_WQY75Z-JKEIvwMPfFGJgluKLf58LvkLHgGu5xUgr7cXS6PMOhglNddr3E8rw-N9"
                  alt="BBA course"
                  className="h-105 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#002D72]/90 via-[#003D9B]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold text-white">B.BA</h3>
                  <p className="mt-2 text-sm text-white/80">
                    Bachelor of Business Administration
                  </p>
                  <Link
                    href={formUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FEAA00] px-5 py-2.5 text-sm text-white transition-all hover:brightness-105"
                  >
                    Learn More
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>

              <article className="group relative overflow-hidden rounded-3xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGP21JvJ0dYcgwxkanQpO-9uDRG5BLwg-kzCPSY3hfDyF8mxjpx0gpfeD3kSvE6MmNwUN3s_2qeqN3e8jDYxRECgJRpY4LRPYGuAvLDyfrTsUFuZIqIFwCZgNCiQE1JOrjMtmBPpBFv9iVfEaB67xQhw6JwV81iQbD4pfXidIhUSq-xFWJ8Bg6WdGGlIR2SBmyFo1ywAM1EfL86E_2Pm4FobafaHRPwGl5OepAORrdWfAPdRtHbvJJ9alBhlQyg0KG2mD45g49EoSn"
                  alt="BCom course"
                  className="h-105 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#002D72]/90 via-[#003D9B]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold text-white">B.COM</h3>
                  <p className="mt-2 text-sm text-white/80">
                    Bachelor of Commerce
                  </p>
                  <Link
                    href={formUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FEAA00] px-5 py-2.5 text-sm text-white transition-all hover:brightness-105"
                  >
                    Learn More
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>

              <article className="group relative overflow-hidden rounded-3xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5casjPMmJ_LgWK3ZZGVZLoeIwKYkI8VTWKgoYP0weYEURY9jbQx8Qsiqo1leQzXBAoiV_UCg84zeF1apfbToEhjMr0B3APQfvvQnP2jHToX-gUvsgHfvEqSoGl6_HFtKRTBEwUzZqvXJMhOdFSAF8HkrJDy5gwYGlJARCfoWoq9f_vMJG4AKeNh-2YlEOzA6Z4mrDpnUtnJmM-fjKE_miaYmBD92aWLrHyULygovSJWm4T50PvDgHTKF3H6xjhXQctzgWBB73tG1y"
                  alt="BCA course"
                  className="h-105 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#002D72]/90 via-[#003D9B]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold text-white">B.CA</h3>
                  <p className="mt-2 text-sm text-white/80">
                    Bachelor of Computer Applications
                  </p>
                  <Link
                    href={formUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FEAA00] px-5 py-2.5 text-sm text-white transition-all hover:brightness-105"
                  >
                    Learn More
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="bg-muted/30 py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                    About Jaipur Career Hub
                  </h2>
                  <div className="h-1 w-24 rounded-full bg-[#825500]" />
                  <p className="text-sm text-muted-foreground sm:text-base">
                    Jaipur Career Hub is a career guidance and skill development platform where students receive training to build practical skills and support their professional growth. Our goal is to make students industry-ready and enhance their confidence, helping them succeed in their careers.

                  </p>
                </div>

                <div className="flex items-center gap-6 rounded-2xl border border-border bg-background p-6 shadow-sm">
                  <div className="flex size-16 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                    <UserRound className="size-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#003D9B] uppercase">
                      Founder
                    </p>
                    <h3 className="text-xl font-semibold text-foreground">
                      Sumit Kumar
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Visionary Educator & Career Mentor
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="border-l-4 border-[#FEAA00] pl-4 text-xl font-semibold text-foreground">
                  Why Choose Us?
                </h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#825500]">
                      <Table2 className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Practical Learning
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#003D9B]">
                      <BadgeCheck className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Expert Guidance
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#825500]">
                      <Briefcase className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Career Focused Courses
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#003D9B]">
                      <Sparkles className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Affordable Training
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#FFDAD6] text-[#93000A]">
                      <Megaphone className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Student Support
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#D6E3FF] text-[#29436B]">
                      <Mic2 className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Skill-Based Education
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="admissions" className="py-20 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-6 py-12 text-center text-white shadow-xl sm:px-10 md:px-16 md:py-16">
              {/* <div className="pointer-events-none absolute inset-0 opacity-15">
                <svg
                  width="100%"
                  height="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="cta-grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#cta-grid)" />
                </svg>
              </div> */}

              <div className="relative mx-auto max-w-3xl space-y-6">
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                  Ready to shape your future in Jaipur?
                </h2>
                <p className="text-sm text-[#C4D2FF] sm:text-base">
                  Join over 5,000+ students who have transformed their careers
                  with Jaipur Career Hub. Admissions for the 2026 session are
                  now open.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Button
                    className="h-12 rounded-2xl bg-[#FEAA00] px-6 text-[#684300] hover:bg-[#FEAA00]/90 hover:*:brightness-110"
                    asChild
                  >
                    <Link href={formUrl} target="_blank" rel="noreferrer">
                      Book a Career Counseling
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="h-12 rounded-2xl border-white/40 px-6 text-white"
                    asChild
                  >
                    <Link href={formUrl} target="_blank" rel="noreferrer">
                      Contact Admissions
                    </Link>
                  </Button>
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
