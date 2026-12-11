const items = ["NEET", "JEE", "UPSC", "NCERT", "CBSE", "FSRS", "Anki-compatible"]

export function TrustBar() {
  return (
    <section className="hidden bg-white py-2">
      <div className="fd-edge-fade-x mx-auto max-w-[1200px] overflow-hidden">
        <div className="fd-marquee-track flex w-max items-center gap-10 pr-10">
          {[...items, ...items].map((item, i) => (
            <span key={`${item}-${i}`} className="shrink-0 whitespace-nowrap text-[20px] font-bold text-black/25">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
