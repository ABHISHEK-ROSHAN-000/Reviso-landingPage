import { CheckCircle, Edit3, BrainCircuit, ArrowRight } from "lucide-react"
import Image from "next/image"
import { FlowdeskSection, SectionHeader } from "./flowdesk-ui"

const steps = [
  { icon: Edit3, label: "Type your answer" },
  { icon: BrainCircuit, label: "AI scores it" },
  { icon: CheckCircle, label: "Auto rating" },
]

export function AutoScoring() {
  return (
    <FlowdeskSection id="auto-scoring">
      <SectionHeader
        eyebrow="Features"
        title="AI that scores your answers."
        sub="No more guessing if you got it right. Reviso AI evaluates your written responses automatically."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-center rounded-[12px] bg-[#f6f6f6] p-[30px_20px]">
          <div className="flex items-start gap-4">
            {steps.map((s, i) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                    <s.icon className="h-5 w-5 text-black/70" strokeWidth={1.5} />
                  </div>
                  <span className="max-w-20 text-center text-[14px] font-medium tracking-[-0.03em] text-[rgba(0,0,0,0.6)]">
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight className="h-4 w-4 shrink-0 text-black/30" strokeWidth={1.5} />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-[12px] bg-white p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-[14px] font-medium tracking-[-0.03em] text-black/60">Example</span>
              </div>
              <p className="mb-3 text-[16px] font-medium text-[rgba(0,0,0,0.6)]">What is the capital of France?</p>
              <div className="rounded-[8px] bg-[#f6f6f6] p-3">
                <p className="text-[16px] font-medium text-black/80">Paris is the capital city of France.</p>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#ddf8de] px-3 py-2">
                <CheckCircle className="h-4 w-4 text-[#00960e]" strokeWidth={1.5} />
                <span className="text-[14px] font-medium text-[#00960e]">92% match · Auto-rated: Good</span>
              </div>
            </div>

            <div className="rounded-[12px] bg-white p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="text-[14px] font-medium tracking-[-0.03em] text-black/60">Manual fallback</span>
              </div>
              <p className="mb-3 text-[16px] font-medium text-[rgba(0,0,0,0.6)]">
                No internet? AI credits used up? No problem. Rate your recall the traditional way.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Again", "Hard", "Good", "Easy"].map((label) => (
                  <div key={label} className="rounded-[8px] bg-[#f6f6f6] px-3 py-1.5 text-[14px] font-medium text-black/70">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center rounded-[12px] bg-[#f6f6f6] p-[30px_20px]">
          <div className="relative w-[min(80vw,320px)]">
            <div className="fd-card-shadow overflow-hidden rounded-[24px] bg-white">
              <Image
                src="/reviso-reviewscreen-mockup.webp"
                alt="Reviso AI flashcard review session with auto-scoring and spaced repetition"
                width={320}
                height={640}
                className="block h-auto w-full select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </FlowdeskSection>
  )
}
