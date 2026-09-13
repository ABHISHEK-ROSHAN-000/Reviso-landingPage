export function PageSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`bg-white px-5 py-[80px] sm:px-8 lg:px-9 lg:py-[100px] ${className}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        {children}
      </div>
    </section>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-6 inline-flex items-center rounded-[8px] bg-[#f5f5f5] px-4 py-1 text-[14px] font-medium tracking-[-0.02em] text-black">
      {children}
    </span>
  )
}

export function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h1 className={`fd-h2 max-w-3xl text-balance text-[36px] text-black sm:text-[48px] lg:text-[56px] ${className}`}>
      {children}
    </h1>
  )
}

export function SectionSubtext({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mt-4 max-w-2xl text-[17px] font-normal leading-[1.5em] tracking-[-0.01em] text-[rgba(0,0,0,0.55)] ${className}`}>
      {children}
    </p>
  )
}
