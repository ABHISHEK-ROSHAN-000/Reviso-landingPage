import Image from "next/image"
import { CheckItem, StorePillDark } from "./flowdesk-ui"

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app"
const logos = ["Crust", "Stacker AI", "Times", "Cakm", "Sematic", "Boldes", "Laraval"]

export function Hero() {
  return (
    <section className="bg-white pb-10 pt-10 text-black lg:pt-16">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-9">
        {/* Left */}
        <div className="flex flex-col items-start">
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

          <div className="mt-16 w-full">
            <p className="text-[14px] font-semibold tracking-[-0.01em] text-black">Trusted by 1200+ users</p>
            <div className="fd-edge-fade-x mt-4 overflow-hidden">
              <div className="fd-marquee-track flex w-max items-center gap-10 pr-10">
                {[...logos, ...logos].map((l, i) => (
                  <span key={`${l}-${i}`} className="whitespace-nowrap text-[22px] font-bold tracking-[-0.03em] text-black/35">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — gray panel like Flowdesk hand+iPhone */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#f3f3f3] px-6 pb-0 pt-10">
          <div className="relative mx-auto w-[min(78vw,300px)]">
            <div className="overflow-hidden rounded-[36px] border-[6px] border-black bg-white shadow-2xl">
              <Image
                src="/reviso-homescreen-mockup-half-trans.png"
                alt="Reviso AI flashcard study dashboard with spaced repetition and progress tracking"
                width={320}
                height={640}
                className="block h-auto w-full select-none"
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
