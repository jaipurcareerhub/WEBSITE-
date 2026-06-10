import Link from "next/link"
import {
  BadgeCheck,
  Briefcase,
  Megaphone,
  Mic2,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function InterviewPreparationPage() {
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
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#DAE2FF]/40 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#0040A2] uppercase">
                <Briefcase className="size-4" />
                Interview Preparation
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Master Your Next Interview
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                Train with resume coaching, HR question drills, mock interviews,
                and confidence building sessions designed to get you hired.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  className="h-14 rounded-xl bg-[linear-gradient(180deg,#003D9B_0%,#002D72_100%)] px-8 text-white"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Book Mock Interview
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
              <div className="relative overflow-hidden rounded-2xl border border-border bg-muted shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuM0_vBZBwT97rrE39zT5S-SGFnCHOYRtoiUzKwkjYOW_kFVZUHlyozGEl6qXtpFqwSi7-MkS9H7YlU41uY9MFlHir-qSfPCOe_M8R5_SEp3zn79IVYFPa8DbBcBeNFpePB-8pBOZFVH3aX-Xj3KkeiT0W1QpSH42TZN8p4dVoigZ_7lAhbQ7JhzA4E3ViJxNKl17fKvRsy-vnEF0Xg9C6W9MZB2P6OzO1iyQblVziGqpHJX5LT-d74hAr-R89R3ssyfvhURUZ9WNc"
                  alt="Professional business meeting representing interview preparation"
                  className="h-80 w-full object-cover sm:h-90 lg:h-111"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-[#003D9B]/20 to-transparent" />
                <div className="absolute -left-4 -bottom-4 rounded-xl border border-border bg-background/90 p-4 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#FFDDB3] text-[#825500]">
                      <BadgeCheck className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                        Mock Rounds
                      </p>
                      <p className="text-lg font-semibold text-foreground">
                        5+
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#C3C6D6]/50 bg-[#F8F9FB] py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 className="text-3xl font-semibold text-[#191C1E] sm:text-4xl">
                What You Will Learn
              </h2>
              <p className="text-sm text-[#434654] sm:text-base">
                Cover every part of the interview journey with practical tools
                and feedback-driven practice.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm lg:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF] text-[#003D9B]">
                  <Briefcase className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Resume Building
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Craft an ATS-friendly resume that highlights your strengths
                  and gets you shortlisted.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3] text-[#825500]">
                  <BadgeCheck className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  HR Interview Questions
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Master the art of answering tricky behavioral questions.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#D6E3FF] text-[#29436B]">
                  <Mic2 className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Mock Interview Practice
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Simulated interview environments to test your readiness.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#E1E2E4] text-[#191C1E]">
                  <Megaphone className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Group Discussion
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Learn to stand out and lead conversations effectively.
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-[#003D9B] p-6 text-white shadow-md lg:col-span-2">
                <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#DAE2FF]/10 blur-2xl" />
                <div className="relative">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">
                    Communication Techniques
                  </h3>
                  <p className="mt-2 text-sm text-[#DAE2FF]">
                    Develop persuasive speaking skills and master verbal and
                    non-verbal cues for corporate settings.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#FFDDB3]/60 text-[#825500]">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Confidence Building
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Overcome anxiety and present your best self.
                </p>
              </div>

              <div className="rounded-2xl border border-[#C3C6D6]/50 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#DAE2FF]/60 text-[#003D9B]">
                  <BadgeCheck className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#191C1E]">
                  Body Language
                </h3>
                <p className="mt-2 text-sm text-[#434654]">
                  Understand posture, eye contact, and impactful gestures.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F3F4F6] py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-semibold text-[#191C1E]">
                    Course Benefits
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="mt-1 flex size-8 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#191C1E]">
                        Structured interview frameworks
                      </p>
                      <p className="text-sm text-[#434654]">
                        Learn step-by-step approaches to answer with clarity.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="mt-1 flex size-8 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#191C1E]">
                        Live feedback and improvement tips
                      </p>
                      <p className="text-sm text-[#434654]">
                        Practice with mentors and get actionable guidance.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="mt-1 flex size-8 items-center justify-center rounded-full bg-[#DAE2FF] text-[#003D9B]">
                      <BadgeCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#191C1E]">
                        Confidence and presence training
                      </p>
                      <p className="text-sm text-[#434654]">
                        Build calm, confident body language and delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl bg-[#2E3132] p-8 text-[#F0F1F3] shadow-2xl">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FEAA00]/20 blur-3xl" />
                <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#003D9B]/30 blur-3xl" />
                <div className="relative space-y-6">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#FFDDB3]">
                    <BadgeCheck className="size-4" />
                    Career Opportunities
                  </div>
                  <h3 className="text-2xl font-semibold text-white">
                    Career Opportunities
                  </h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                      <BadgeCheck className="size-4 text-[#B2C5FF]" />
                      Corporate interviews
                    </div>
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                      <BadgeCheck className="size-4 text-[#B2C5FF]" />
                      HR screening rounds
                    </div>
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                      <BadgeCheck className="size-4 text-[#B2C5FF]" />
                      Campus placement drives
                    </div>
                    <div className="flex items-center gap-3">
                      <BadgeCheck className="size-4 text-[#B2C5FF]" />
                      Leadership program shortlisting
                    </div>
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
