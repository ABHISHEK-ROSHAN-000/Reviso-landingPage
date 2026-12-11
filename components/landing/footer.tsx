import Image from "next/image"
import Link from "next/link"

const links = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Reviso vs Anki", href: "/compare/reviso-vs-anki" },
  { label: "Reviso vs czed", href: "/compare/reviso-vs-czed" },
]

export function Footer() {
  return (
    <footer className="bg-white px-5 pb-8 pt-4 sm:px-8 lg:px-9">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-5 md:flex-row">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Logo-black.webp" alt="Reviso logo" width={256} height={296} className="h-7 w-auto select-none" />
          <span className="text-[18px] font-bold tracking-[-0.02em] text-black">Reviso</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] font-medium text-black transition-colors hover:text-black/60">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-[13px] text-[#a2a2a2]">© 2026 Reviso. All rights reserved.</p>
      </div>
    </footer>
  )
}
