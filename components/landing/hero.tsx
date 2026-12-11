import Image from "next/image"
import { CheckItem, StorePillDark } from "./flowdesk-ui"

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"
const logos = ["NEET", "JEE", "UPSC", "NCERT", "CBSE"]

export function Hero() {
  return (
    <section className="overflow-x-clip bg-white pb-10 pt-10 text-black lg:pb-12 lg:pt-10">
      <div className="mx-auto grid w-full max-w-[1200px] min-w-0 items-start gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:px-9">
        {/* Left */}
        <div className="flex h-full min-w-0 max-w-full flex-col items-start">
          <h1 className="fd-h1 max-w-[560px] text-left text-[clamp(42px,6.5vw,84px)]">
            AI flashcards
            <br />
            for every exam.
          </h1>
          <p className="mt-6 max-w-[440px] text-left text-[17px] font-normal leading-[1.45em] tracking-[-0.01em] text-[rgba(0,0,0,0.55)] sm:text-[18px] lg:mt-8">
            Turn photos of your notes into AI flashcards, so you remember what you study.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-8">
            <StorePillDark label="Play store" href={PLAY_URL} />
            <a
              href="/features"
              className="fd-btn-black inline-flex items-center gap-2 rounded-[60px] px-5 py-2.5 text-[16px] font-semibold tracking-[-0.02em] text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.5v9m0 0 3.5-3.5M8 11.5 4.5 8M2.5 14h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              See features
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-11 sm:max-w-[560px] sm:justify-between">
            <CheckItem>Free to start</CheckItem>
            <CheckItem>No credit card needed</CheckItem>
            <CheckItem>Works on Android</CheckItem>
          </div>

          <div className="mt-auto w-full min-w-0 max-w-full pt-14 lg:pt-16">
            <p className="text-[13px] font-semibold tracking-[-0.01em] text-black">Built for aspirants preparing for</p>
            <div className="fd-edge-fade-x mt-4 overflow-hidden">
              <div className="fd-marquee-track flex w-max items-center gap-10 pr-10">
                {[...logos, ...logos].map((l, i) => (
                  <span key={`${l}-${i}`} className="shrink-0 whitespace-nowrap text-[20px] font-bold tracking-[-0.03em] text-black/35">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — grey panel like the reference, tall phone inside */}
        <div className="relative flex min-w-0 justify-center overflow-hidden rounded-[24px] bg-[#f6f6f6] px-4 pb-12 pt-16 sm:pt-[76px] lg:min-h-[650px] lg:px-6">
          <div className="shrink-0 self-start overflow-hidden rounded-[36px] border-[5px] border-black bg-black shadow-[0_18px_50px_rgba(0,0,0,0.16)]">
            <Image
              src="/reviso-homescreen-mockup.webp"
              alt="Reviso AI flashcard study dashboard with spaced repetition and progress tracking"
              width={906}
              height={1920}
              className="block h-auto w-[230px] select-none sm:w-[248px] lg:w-[250px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
