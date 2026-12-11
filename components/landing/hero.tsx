import Image from "next/image"
import { CheckItem, StorePillDark } from "./flowdesk-ui"

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"
const logos = ["NEET", "JEE", "UPSC", "NCERT", "CBSE"]

export function Hero() {
  return (
    <section className="overflow-x-clip bg-white pb-10 pt-10 text-black lg:pt-16">
      <div className="mx-auto grid w-full max-w-[1200px] min-w-0 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-6 lg:px-9">
        {/* Left */}
        <div className="flex min-w-0 max-w-full flex-col items-start">
          <h1 className="fd-h1 max-w-[560px] text-left text-[48px] sm:text-[72px] lg:text-[84px]">
            Boost Your Learning with AI Flashcards with Reviso.
          </h1>
          <p className="mt-6 max-w-[420px] text-left text-[18px] font-normal leading-[1.5em] tracking-[-0.01em] text-[rgba(0,0,0,0.55)]">
            Turn images, notes, and lessons into smart flashcards, active recall, and study plans that fit the way you learn. The best AI-powered study app for students.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <StorePillDark label="Play store" href={PLAY_URL} />
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2">
            <CheckItem>Free to start</CheckItem>
            <CheckItem>No credit card needed</CheckItem>
            <CheckItem>Works on Android</CheckItem>
          </div>

          <div className="mt-16 w-full min-w-0 max-w-full">
            <p className="text-[14px] font-semibold tracking-[-0.01em] text-black">Built for aspirants preparing for</p>
            <div className="fd-edge-fade-x mt-4 overflow-hidden">
              <div className="fd-marquee-track flex w-max items-center gap-10 pr-10">
                {[...logos, ...logos].map((l, i) => (
                  <span key={`${l}-${i}`} className="shrink-0 whitespace-nowrap text-[22px] font-bold tracking-[-0.03em] text-black/35">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — gray panel, exact height of left column on desktop */}
        <div className="relative min-w-0 overflow-hidden rounded-[24px] bg-[#f3f3f3] px-4 pb-0 pt-6 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:pt-6">
          <div className="relative mx-auto w-[min(78vw,280px)] lg:flex lg:min-h-0 lg:w-auto lg:flex-1 lg:items-center lg:justify-center">
            <div className="overflow-hidden rounded-[32px] border-[5px] border-black bg-white shadow-2xl lg:h-full lg:min-h-0 lg:w-auto">
              <Image
                src="/reviso-homescreen-mockup-half-trans.webp"
                alt="Reviso AI flashcard study dashboard with spaced repetition and progress tracking"
                width={320}
                height={640}
                className="block h-auto w-full select-none lg:h-full lg:max-h-full lg:w-auto lg:object-contain"
                priority
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f3f3f3] to-transparent" />
        </div>
      </div>
    </section>
  )
}
