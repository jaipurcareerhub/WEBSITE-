import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type SiteHeaderProps = {
  formUrl: string
}

export function SiteHeader({ formUrl }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-border bg-white">
            <Image
              src="/logo.png"
              alt="Jaipur Career Hub Logo"
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>
          <span className="text-lg font-semibold tracking-tight text-[#003D9B]">
            Jaipur Career Hub
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/#skills"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#003D9B]/90"
          >
            Skills
          </Link>
          <Link
            href="/#degrees"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#003D9B]/90"
          >
            Degrees
          </Link>
          <Link
            href="/#about"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#003D9B]/90"
          >
            About
          </Link>
          <Link
            href="/#admissions"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#003D9B]/90"
          >
            Admissions
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 md:flex">
            <Button
              variant="link"
              className="text-sm text-[#003D9B] hover:text-[#003D9B]/90"
            >
              Login
            </Button>
            <Button
              className="rounded-full bg-[#003D9B] px-5 text-white hover:bg-[#003D9B]/90"
              asChild
            >
              <Link href={formUrl} target="_blank" rel="noreferrer">
                Get Started
              </Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" className="md:hidden" />
              }
            >
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <SheetHeader className="border-b border-border">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/#skills"
                      className="rounded-lg px-3 py-2 text-sm font-medium text-[#003D9B] hover:bg-muted hover:text-[#003D9B]/90"
                    />
                  }
                >
                  Skills
                </SheetClose>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/#degrees"
                      className="rounded-lg px-3 py-2 text-sm font-medium text-[#003D9B] hover:bg-muted hover:text-[#003D9B]/90"
                    />
                  }
                >
                  Degrees
                </SheetClose>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/#about"
                      className="rounded-lg px-3 py-2 text-sm font-medium text-[#003D9B] hover:bg-muted hover:text-[#003D9B]/90"
                    />
                  }
                >
                  About
                </SheetClose>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/#admissions"
                      className="rounded-lg px-3 py-2 text-sm font-medium text-[#003D9B] hover:bg-muted hover:text-[#003D9B]/90"
                    />
                  }
                >
                  Admissions
                </SheetClose>
              </div>
              <SheetFooter className="pb-6">
                <Button
                  className="w-full rounded-full bg-[#003D9B] text-white hover:bg-[#003D9B]/90"
                  asChild
                >
                  <Link href={formUrl} target="_blank" rel="noreferrer">
                    Get Started
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-[#003D9B] text-[#003D9B] hover:bg-[#003D9B]/10 hover:text-[#003D9B]"
                >
                  Login
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
