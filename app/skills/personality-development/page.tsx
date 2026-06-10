import Link from "next/link"
import { ArrowUpRight, BadgeCheck, Briefcase, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function PersonalityDevelopmentPage() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfYuDhqtWeMrNTQfey0BLrhHyOcAoD5aiN2FEJ-NknAZ4C2gQ/viewform?usp=publish-editor"

  return (
    <>
      <SiteHeader formUrl={formUrl} />

      <main className="bg-background">
        <section className="relative overflow-hidden bg-[#EDEEF0] py-24 pb-32">
          <div className="pointer-events-none absolute -right-32 -top-48 h-96 w-96 rounded-full bg-[#FEAA00]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-26.5 -left-20 h-80 w-80 rounded-full bg-[#0052CC]/10 blur-3xl" />

          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#003D9B]/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#003D9B] uppercase">
                <Sparkles className="size-4" />
                Personality Development
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-[#191C1E] sm:text-5xl">
                Build a Confident{" "}
                <span className="text-[#003D9B] underline decoration-[#FEAA00] decoration-4 underline-offset-4">
                  Personality
                </span>
                <span className="block">That Leads</span>
              </h1>
              <p className="text-base leading-relaxed text-[#434654] sm:text-lg">
                Strengthen confidence, communication, and leadership through
                guided personality development sessions built for real-world
                success.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Start Your Growth
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  className="h-14 rounded-xl bg-[#E7E8EA] px-8 text-[#434654] hover:bg-[#E7E8EA]/90 hover:text-[#434654]/90"
                  asChild
                >
                  <Link href="/#skills">View All Skills</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-6 border-t border-[#C3C6D6]/40 pt-6">
                <div>
                  <p className="text-2xl font-semibold text-[#191C1E]">
                    6 Weeks
                  </p>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#434654] uppercase">
                    Program
                  </p>
                </div>
                <div className="hidden h-10 w-px bg-[#C3C6D6]/40 sm:block" />
                <div>
                  <p className="text-2xl font-semibold text-[#191C1E]">24+</p>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#434654] uppercase">
                    Activities
                  </p>
                </div>
                <div className="hidden h-10 w-px bg-[#C3C6D6]/40 sm:block" />
                <div>
                  <p className="text-2xl font-semibold text-[#191C1E]">Live</p>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#434654] uppercase">
                    Practice
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="relative">
                <div className="pointer-events-none absolute inset-4 -right-4 -bottom-4 rounded-2xl border-2 border-[#FEAA00]" />
                <div className="relative overflow-hidden rounded-2xl border border-[#C3C6D6]/20 bg-white shadow-xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpPG2jNjcRX-yquMkLX1cLX3xosm2llKyjITFNP52nBkDldSRlA2pVOcn40q8EH_PjIE4fxenzeHpKSUd8EUDzzFGpzXPH2V9BkCnCuQkpkLCUkpkAgKVC94Od_qCNswX_wGrT6T81s3hD5r7iMJKG67Blxz8dVQhI-YUmdjCETHlLy2agyqe5EGEK83bqCbg1TAnEMZojbo0M_-GA1Tkkj67V1x9DRpA1f9I_4RQWWTMHwO7WHVNT_1ZPOaq3MOeCXYnlMyAKAC4R"
                    alt="Professional woman leading a group discussion"
                    className="h-80 w-full object-cover sm:h-90 lg:h-111"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#191C1E]/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1 rounded-xl border border-white/20 bg-[#F8F9FB]/90 p-4 backdrop-blur-sm">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-[#FEAA00]/20 text-[#FEAA00]">
                        <Sparkles className="size-4" />
                      </div>
                      <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#191C1E] uppercase">
                        Mindset Shift
                      </p>
                    </div>
                    <div className="flex-1 rounded-xl border border-white/20 bg-[#F8F9FB]/90 p-4 backdrop-blur-sm">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-[#003D9B]/10 text-[#003D9B]">
                        <Briefcase className="size-4" />
                      </div>
                      <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#191C1E] uppercase">
                        Leadership
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 className="text-4xl font-semibold text-[#191C1E]">
                What You Will Learn
              </h2>
              <p className="text-sm text-[#434654] sm:text-base">
                Gain the mindset, habits, and communication skills needed to
                lead confidently in college, interviews, and the workplace.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              <div className="relative overflow-hidden rounded-2xl border border-[#C3C6D6]/30 bg-white p-8 shadow-lg lg:col-span-2">
                <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-[#003D9B]/5 blur-3xl" />
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#003D9B]">
                      <Sparkles className="size-4" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#191C1E]">
                      Core Learning Blocks
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Goal setting and self discipline
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Professional communication etiquette
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Emotional intelligence and empathy
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Leadership and team collaboration
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Personal branding and confidence
                    </div>
                    <div className="flex items-start gap-3 text-sm text-[#191C1E]">
                      <BadgeCheck className="mt-0.5 size-4 text-[#FEAA00]" />
                      Presentation and storytelling skills
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-[#003D9B] p-8 text-[#DAE2FF] shadow-lg">
                <div className="pointer-events-none absolute inset-0 opacity-10">
                  <Sparkles className="h-56 w-56 text-white" />
                </div>
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-white text-[#003D9B]">
                      <Sparkles className="size-4" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      Course Benefits
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-[#DAE2FF]">
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Boost self confidence quickly
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Build stronger interpersonal skills
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Improve decision making ability
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Learn leadership presence
                    </li>
                    <li className="flex items-center gap-2">
                      <BadgeCheck className="size-4 text-[#FFB950]" />
                      Grow professionalism and poise
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-[#F8F9FB] py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,61,155,0.08),transparent_65%)]" />
          <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
              <div className="lg:w-1/3 space-y-6">
                <h2 className="text-4xl font-semibold text-[#191C1E]">
                  Unlock Your Career Potential
                </h2>
                <p className="text-sm text-[#434654] sm:text-base">
                  This course opens doors to professional pathways by equipping
                  you with the soft skills employers value most.
                </p>
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Explore Careers
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:w-2/3">
                <div className="rounded-2xl border border-[#C3C6D6]/30 bg-white/80 p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#003D9B]/10 text-[#003D9B]">
                    <Briefcase className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                    Leadership Roles
                  </h3>
                  <p className="mt-2 text-sm text-[#434654]">
                    Take charge of teams and projects with authority and empathy.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C3C6D6]/30 bg-white/80 p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#FEAA00]/20 text-[#FEAA00]">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                    Better Communication
                  </h3>
                  <p className="mt-2 text-sm text-[#434654]">
                    Articulate ideas clearly in interviews and presentations.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C3C6D6]/30 bg-white/80 p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#29436B]/10 text-[#29436B]">
                    <BadgeCheck className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                    Professional Personality
                  </h3>
                  <p className="mt-2 text-sm text-[#434654]">
                    Develop a strong presence that leaves a lasting impression.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C3C6D6]/30 bg-white/80 p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#0052CC]/10 text-[#0052CC]">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                    Self Growth
                  </h3>
                  <p className="mt-2 text-sm text-[#434654]">
                    Stay motivated and push personal boundaries consistently.
                  </p>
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
