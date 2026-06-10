import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Globe, Mail, Phone } from "lucide-react"

function InstagramIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:px-8">
        <div className="max-w-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-border bg-white">
              <Image
                src="/logo.png"
                alt="Jaipur Career Hub Logo"
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <span className="text-lg font-semibold text-[#003D9B]">
              Jaipur Career Hub
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Jaipur Career Hub. Empowering the next generation of
            professionals through industry-first education and localized career
            support.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Globe className="size-5" />
            </Link>
            <Link
              href="https://www.instagram.com/jaipurcareerhub?utm_source=qr&igsh=MXhqY2Jqbjg5OHFtNQ=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <InstagramIcon className="size-5" />
            </Link>
            <Link
              href="tel:+919216750772"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="size-5" />
            </Link>
            <Link
              href="mailto:jaipurcareerhub@gmail.com"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Mail className="size-5" />
            </Link>
          </div>
        </div>

        <div className="grid w-full gap-10 sm:grid-cols-2 lg:ml-auto lg:w-auto lg:grid-cols-3">
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#003D9B] uppercase">
              Resources
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  F.A.Q
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#003D9B] uppercase">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Join Team
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#003D9B] uppercase">
              Location
            </h4>
            <address className="text-sm leading-relaxed text-muted-foreground not-italic">
              Malviya Nagar, Jaipur, Rajasthan 302017
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8 lg:text-left">
          Design with Excellence. Built for Career Growth.
        </div>
      </div>
    </footer>
  )
}
