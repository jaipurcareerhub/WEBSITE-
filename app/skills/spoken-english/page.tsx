import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Megaphone,
  Mic2,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function SpokenEnglishPage() {
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSfYuDhqtWeMrNTQfey0BLrhHyOcAoD5aiN2FEJ-NknAZ4C2gQ/viewform?usp=publish-editor"

  return (
    <>
      <SiteHeader formUrl={formUrl} />

      <main className="bg-background">
        <section className="border-b border-[#C3C6D6]/50 bg-white py-24">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFDDB3]/30 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#624000] uppercase">
                <Mic2 className="size-4" />
                Spoken English Course
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-[#191C1E] sm:text-5xl">
                Speak English with Confidence
              </h1>
              <p className="text-base leading-relaxed text-[#434654] sm:text-lg">
                Build fluency through daily conversation practice, vocabulary
                drills, and confidence building activities designed for real
                life and workplace communication.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Join Now
                    <ArrowUpRight className="size-4" />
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
              <div className="relative overflow-hidden rounded-2xl border border-[#C3C6D6]/20 bg-[#EDEEF0] shadow-sm">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPjVqpXo6p4Jl0yCdmGLV1cjdvDAYNWXry2DayGpmbwIywehFkHCbKvmD5GQLzyiox0eropSPKsQhI86b49ladSwTfyTda-hvKfFnpyQABkkz1atET2XjFm-z8pehoVayLFZA6q3fVt4r-drSXL64h_TXiXwtU2s1KvahvccRI-CIDNjijYte_k-gUK41hfAcRIRCenpOV-gQxnm2ZBPI8K4Y__e2gvx1iKPZ6GDhIe4WtxK_cFgNU2keo88HK_Yv012N6dday2AFN"
                  alt="Confident students practicing spoken English"
                  className="h-80 w-full object-cover sm:h-90 lg:h-111"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-[#003D9B]/15 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8F9FB] py-20">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-3">
              <h2 className="text-3xl font-semibold text-[#191C1E] sm:text-4xl">
                What You Will Learn
              </h2>
              <p className="max-w-2xl text-sm text-[#434654] sm:text-base">
                Follow a structured pathway that builds everyday fluency,
                pronunciation clarity, and confidence for interviews and public
                speaking.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-4 lg:grid-rows-2">
              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#0040A2]">
                  <Mic2 className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Daily Conversation
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Master everyday English needed for casual interactions,
                  shopping, and socializing.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#624000]">
                  <BadgeCheck className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Vocabulary & Grammar
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Build a strong foundation with essential vocabulary and
                  practical grammar rules.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#0040A2]">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Pronunciation
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Improve your accent and clarity with targeted pronunciation
                  practice sessions.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#624000]">
                  <Megaphone className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Public Speaking
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Overcome stage fright and present your ideas confidently to an
                  audience.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#0040A2]">
                  <Briefcase className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Interview Prep
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Dedicated modules for answering interview questions clearly
                  and professionally.
                </p>
              </div>

              <div className="rounded-xl border border-[#C3C6D6]/40 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#624000]">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Group Discussions
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Participate in mock GDs to articulate your thoughts
                  effectively among peers.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-[#003D9B] p-8 text-white shadow-sm lg:col-span-2">
                <div className="pointer-events-none absolute -right-8 -bottom-8 opacity-10">
                  <Sparkles className="h-32 w-32" />
                </div>
                <h3 className="text-xl font-semibold">Confidence Building</h3>
                <p className="mt-3 max-w-md text-sm text-[#B2C5FF]">
                  Build comfort speaking in front of others with guided
                  activities, feedback loops, and supportive coaching.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#C3C6D6]/30 bg-[#F3F4F6] py-20">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-[#191C1E] sm:text-3xl">
                    Course Benefits
                  </h2>
                  <p className="text-sm text-[#434654] sm:text-base">
                    Why choose this spoken English program?
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 rounded-lg border border-[#C3C6D6]/20 bg-white p-4 shadow-sm">
                    <div className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-[#FEAA00]/20 text-[#FEAA00]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#191C1E]">
                        Real-life speaking practice
                      </p>
                      <p className="text-sm text-[#434654]">
                        Role plays, scenarios, and daily speaking challenges.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-lg border border-[#C3C6D6]/20 bg-white p-4 shadow-sm">
                    <div className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-[#FEAA00]/20 text-[#FEAA00]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#191C1E]">
                        Practical grammar coaching
                      </p>
                      <p className="text-sm text-[#434654]">
                        Simplified lessons focused on everyday usage.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-lg border border-[#C3C6D6]/20 bg-white p-4 shadow-sm">
                    <div className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-[#FEAA00]/20 text-[#FEAA00]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#191C1E]">
                        Confidence building modules
                      </p>
                      <p className="text-sm text-[#434654]">
                        Overcome hesitation through guided feedback.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-lg border border-[#C3C6D6]/20 bg-white p-4 shadow-sm">
                    <div className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-[#FEAA00]/20 text-[#FEAA00]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#191C1E]">
                        Interview-ready communication
                      </p>
                      <p className="text-sm text-[#434654]">
                        Prepare for HR and client interactions with ease.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-[#191C1E] sm:text-3xl">
                    Career Opportunities
                  </h2>
                  <p className="text-sm text-[#434654] sm:text-base">
                    Unlock new doors in your professional journey.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#E1E2E4] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Better Interview Performance
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E1E2E4] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Professional Communication
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E1E2E4] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Public Speaking Confidence
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E1E2E4] p-5">
                    <p className="text-sm font-semibold text-[#191C1E]">
                      Corporate Readiness
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-[#0052CC] p-6 text-[#C4D2FF] shadow-sm">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#C4D2FF]/80">
                    Class Format
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    Daily speaking drills & role plays
                  </p>
                  <Button
                    className="mt-4 h-10 rounded-full bg-[#C4D2FF] px-6 text-[#0052CC] hover:bg-[#C4D2FF]/90"
                    asChild
                  >
                    <Link href={formUrl} target="_blank" rel="noreferrer">
                      Book Seat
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
