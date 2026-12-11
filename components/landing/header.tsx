"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "NEET", href: "/for/neet-flashcards" },
  { label: "JEE", href: "/for/jee-flashcards" },
  { label: "UPSC", href: "/for/upsc-flashcards" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
]

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-4 lg:px-9">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/Logo-black.webp"
            alt="Reviso AI flashcard study app logo"
            width={256}
            height={296}
            className="block h-7 w-auto select-none sm:h-8"
            priority
          />
          <Image
            src="/Branding-black.webp"
            alt="Reviso AI-powered flashcard learning app branding"
            width={800}
            height={157}
            className="block h-[18px] w-auto select-none sm:h-5"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium tracking-[-0.03em] text-[rgba(0,0,0,0.6)] transition-colors hover:text-black"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fd-btn-black hidden shrink-0 rounded-[60px] px-[18px] py-[10px] text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Download the app
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f6f6] text-black transition-colors hover:bg-black hover:text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white/95 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4 sm:px-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-[12px] bg-[#f6f6f6] px-4 py-3 text-[14px] font-medium text-black/70 transition-colors hover:bg-black hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="fd-btn-black mt-2 rounded-[60px] px-4 py-3 text-center text-[14px] font-medium text-white"
            >
              Download the app
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
