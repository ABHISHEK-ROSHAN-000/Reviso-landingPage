import Image from "next/image"
import { StorePillLight } from "./flowdesk-ui"

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"

export function CTA() {
  return (
    <section id="download" className="bg-white px-5 pb-16 sm:px-8 lg:px-9">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid overflow-hidden rounded-[24px] bg-black lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16">
            <h2 className="fd-h2 max-w-[420px] text-left text-[36px] text-white sm:text-[48px] lg:text-[56px]">
              Make what you learn stay with you.
            </h2>
            <p className="mt-5 max-w-[380px] text-left text-[15px] font-normal leading-[1.55em] text-[#a2a2a2]">
              Your first deck is only a photo away. Download Reviso and start building a memory that lasts.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <StorePillLight label="Play store" href={PLAY_URL} />
            </div>
          </div>
          <div className="relative flex items-end justify-center overflow-hidden px-8 pt-10 lg:pt-14">
            <div className="relative w-[min(70vw,280px)]">
              <div className="overflow-hidden rounded-t-[32px] border-[6px] border-b-0 border-[#2a2a2e] bg-white">
                <Image
                  src="/reviso-homescreen-mockup-half-trans.webp"
                  alt="Reviso AI flashcard study app"
                  width={320}
                  height={640}
                  className="block h-auto w-full select-none"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
