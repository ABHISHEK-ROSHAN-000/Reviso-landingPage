import { Camera, ScanLine, Sparkles, Layers } from "lucide-react"
import Image from "next/image"
import { FlowdeskSection, SectionHeader } from "./flowdesk-ui"

const steps = [
  { icon: Camera, label: "Snap a photo", desc: "Textbook page, handwritten notes, or lecture slide" },
  { icon: ScanLine, label: "AI reads it", desc: "Vision AI extracts text and identifies key concepts" },
  { icon: Sparkles, label: "Cards generated", desc: "Smart question-answer pairs, organized by topic" },
  { icon: Layers, label: "Review & save", desc: "Preview, edit, or regenerate before adding to your deck" },
]

export function ImageToCards() {
  return (
    <FlowdeskSection id="image-to-cards">
      <SectionHeader
        eyebrow="Features"
        title="Turn images into flashcards instantly."
        sub="Point your camera at any study material. Reviso AI extracts the content and generates ready-to-review flashcards."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="relative flex items-center justify-center rounded-[12px] bg-[#f6f6f6] p-[30px_20px] lg:order-2">
          <div className="relative w-[min(80vw,320px)]">
            <div className="fd-card-shadow overflow-hidden rounded-[24px] bg-white">
              <Image
                src="/reviso-cardselectionpage-mockup.webp"
                alt="Reviso AI flashcard generation from images and notes for smarter studying"
                width={320}
                height={640}
                className="block h-auto w-full select-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-[12px] bg-[#f6f6f6] p-[30px_20px] lg:order-1">
          <div className="flex flex-col">
            {steps.map((s, i) => (
              <div key={s.label} className={`flex gap-6 py-6 ${i !== 0 ? "border-t border-black/5" : ""}`}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                  <s.icon className="h-5 w-5 text-black/60" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="fd-h3 text-[20px]">{s.label}</h3>
                  <p className="mt-1 max-w-md text-[16px] font-medium leading-[1.5em] tracking-[-0.02em] text-[rgba(0,0,0,0.6)]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[12px] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#f6f6f6]">
                <ScanLine className="h-5 w-5 text-black/60" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[16px] font-semibold tracking-[-0.02em]">Supported formats</p>
                <p className="text-[14px] font-medium text-[rgba(0,0,0,0.6)]">PNG, JPG, WebP · Up to 10MB per image</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FlowdeskSection>
  )
}
