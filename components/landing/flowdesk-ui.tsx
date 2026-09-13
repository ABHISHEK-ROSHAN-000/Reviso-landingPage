import React from "react"

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[8px] bg-[#f5f5f5] px-4 py-1 text-[14px] font-medium tracking-[-0.02em] leading-[1.4em] text-black">
      {children}
    </span>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string
  title: React.ReactNode
  sub?: React.ReactNode
}) {
  return (
    <div className="mx-auto flex max-w-[680px] flex-col items-center gap-5 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="fd-h2 text-balance text-[36px] text-black sm:text-[48px] lg:text-[56px]">
        {title}
      </h2>
      {sub ? (
        <p className="max-w-[460px] text-[17px] font-normal leading-[1.5em] tracking-[-0.01em] text-[rgba(0,0,0,0.55)]">
          {sub}
        </p>
      ) : null}
    </div>
  )
}

export function StorePillDark({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fd-btn-black inline-flex items-center gap-2 rounded-[60px] px-5 py-2.5 text-[16px] font-semibold tracking-[-0.02em] text-white"
    >
      <svg width="16" height="17" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true">
        <path d="M3.6 2.3v13.4c0 .4.4.6.7.4l10.2-6.7c.3-.2.3-.6 0-.8L4.3 1.9c-.3-.2-.7 0-.7.4Z" />
      </svg>
      {label}
    </a>
  )
}

export function StorePillLight({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fd-btn-light inline-flex items-center gap-2 rounded-[60px] bg-white px-5 py-2.5 text-[16px] font-semibold tracking-[-0.02em] text-black"
    >
      <svg width="16" height="17" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true">
        <path d="M3.6 2.3v13.4c0 .4.4.6.7.4l10.2-6.7c.3-.2.3-.6 0-.8L4.3 1.9c-.3-.2-.7 0-.7.4Z" />
      </svg>
      {label}
    </a>
  )
}

export function CheckItem({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[14px] font-medium tracking-[-0.01em] ${
        dark ? "text-white" : "text-black"
      }`}
    >
      <span className={`flex h-5 w-5 items-center justify-center rounded-full ${dark ? "bg-white/20" : "bg-[#efefef]"}`}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M2 5.2L4.2 7.4L8 3" stroke={dark ? "white" : "black"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {children}
    </span>
  )
}

export function Tag({ tone, children }: { tone: "green" | "red" | "amber" | "blue" | "gray"; children: React.ReactNode }) {
  const map: Record<string, string> = {
    green: "bg-[#e4f9e5] text-[#0a9b14]",
    red: "bg-[#fde8e8] text-[#e5484d]",
    amber: "bg-[#fdf0dc] text-[#c97a10]",
    blue: "bg-[#e3f0ff] text-[#2b7fff]",
    gray: "bg-[#f0f0f0] text-black/60",
  }
  return (
    <span className={`inline-flex shrink-0 items-center rounded-[5px] px-2 py-1 text-[11px] font-medium leading-none ${map[tone]}`}>
      {children}
    </span>
  )
}

export function WhiteRow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[8px] border border-black/[0.06] bg-white p-4 ${className}`}>
      {children}
    </div>
  )
}

export function ProgressBar({ value, dark = true }: { value: number; dark?: boolean }) {
  return (
    <div className="h-[6px] w-full overflow-hidden rounded-full bg-black/10">
      <div
        className={`h-full rounded-full ${dark ? "bg-black" : "bg-black/60"}`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export function BlackNumber({ children }: { children: React.ReactNode }) {
  return (
    <span className="fd-btn-black flex h-10 w-10 items-center justify-center rounded-full bg-black text-[16px] font-semibold text-white">
      {children}
    </span>
  )
}

export function Toggle() {
  return (
    <span className="relative inline-flex h-[22px] w-10 shrink-0 items-center rounded-full bg-black/15 px-0.5">
      <span className="h-[18px] w-[18px] rounded-full bg-white shadow" />
    </span>
  )
}

export function FlowdeskSection({
  id,
  children,
  className = "",
  containerClassName = "",
}: {
  id?: string
  children: React.ReactNode
  className?: string
  containerClassName?: string
}) {
  return (
    <section id={id} className={`bg-white px-5 py-[80px] sm:px-8 lg:px-9 lg:py-[100px] ${className}`}>
      <div className={`mx-auto w-full max-w-[1200px] ${containerClassName}`}>{children}</div>
    </section>
  )
}
