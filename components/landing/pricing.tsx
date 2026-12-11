import { CheckItem, FlowdeskSection, SectionHeader, Toggle } from "./flowdesk-ui"

const tier = { name: "Free", desc: "Start learning with AI flashcards for free. Everything you need to begin studying smarter.", price: "$0", cadence: "/ month", note: "No credit card required", features: ["50 credits / day", "Refreshes every 24hrs", "Spaced repetition system", "Contains ads"], cta: "Get started free" }

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"

export function Pricing() {
  return (
    <FlowdeskSection id="pricing">
      <SectionHeader
        eyebrow="Pricing"
        title="Honest, simple pricing."
        sub="Get started for free — no credit card required."
      />

      <div className="mx-auto mt-14 grid max-w-[400px] gap-5">
        <div className="rounded-[16px] bg-[#f5f5f5] p-7">
          <div className="flex items-start justify-between">
            <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-black">{tier.name}</h3>
          </div>
          <p className="mt-6 text-[15px] font-medium text-black">{tier.desc}</p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-[40px] font-medium tracking-[-0.04em] text-black">{tier.price}</span>
            <span className="text-[14px] font-medium text-black/60">{tier.cadence}</span>
          </div>
          <p className="mt-4 text-[15px] font-medium text-black">{tier.note}</p>
          <div className="mt-2 flex items-center gap-2 text-[14px] text-black/60">
            <Toggle />
            <span>Refreshes daily</span>
          </div>
          <a
            href={PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fd-btn-black mt-6 flex w-full items-center justify-center rounded-[60px] py-3 text-[16px] font-semibold text-white"
          >
            {tier.cta}
          </a>
          <ul className="mt-7 flex flex-col gap-3.5">
            {tier.features.map((f) => (
              <li key={f}>
                <CheckItem>{f}</CheckItem>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </FlowdeskSection>
  )
}
