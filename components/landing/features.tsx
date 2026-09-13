import { FlowdeskSection, SectionHeader, Tag, WhiteRow, ProgressBar } from "./flowdesk-ui"

export function Features() {
  return (
    <FlowdeskSection id="features">
      <SectionHeader
        eyebrow="Features"
        title="A quieter way to remember."
        sub="Built for students, researchers, and anyone who's tired of forgetting things they once knew."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {/* Card 1 — AI Flashcard Generation / project-style rows */}
        <div className="rounded-[12px] bg-[#f5f5f5] p-6">
          <h3 className="fd-h3 text-[22px] text-black lg:text-[24px]">AI Flashcard Generation</h3>
          <p className="mt-2 text-[15px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">
            Paste notes or articles. Reviso AI extracts key concepts and creates optimized flashcards automatically for faster learning.
          </p>
          <div className="relative mt-6 flex flex-col gap-3">
            <WhiteRow>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-black text-white">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3.2" stroke="white" strokeWidth="1.5"/><circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1" opacity="0.5"/></svg>
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-black">Anatomy deck</p>
                    <p className="text-[12px] text-black/50">Generated: 10/5/26</p>
                  </div>
                </div>
                <Tag tone="green">In Progress</Tag>
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-black/50">
                <span>Current progress</span>
                <span className="font-semibold text-black">68%</span>
              </div>
              <div className="mt-1.5"><ProgressBar value={68} /></div>
            </WhiteRow>
            <WhiteRow>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-black text-white">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3.2" stroke="white" strokeWidth="1.5"/><circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1" opacity="0.5"/></svg>
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-black">Physics formulas</p>
                    <p className="text-[12px] text-black/50">Generated: 10/5/26</p>
                  </div>
                </div>
                <Tag tone="green">In Progress</Tag>
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-black/50">
                <span>Current progress</span>
                <span className="font-semibold text-black">78%</span>
              </div>
              <div className="mt-1.5"><ProgressBar value={78} dark={false} /></div>
            </WhiteRow>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f5f5f5] to-transparent" />
          </div>
        </div>

        {/* Card 2 — Spaced Repetition / today-style */}
        <div className="rounded-[12px] bg-[#f5f5f5] p-6">
          <h3 className="fd-h3 text-[22px] text-black lg:text-[24px]">Spaced Repetition System</h3>
          <p className="mt-2 text-[15px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">
            Cards resurface exactly when you&apos;re about to forget them. Our spaced repetition algorithm maximizes memory retention on autopilot.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <div className="grid grid-cols-4 gap-2 rounded-[8px] border border-black/[0.06] bg-white p-1.5 text-center text-[13px] font-semibold">
              <span className="rounded-[6px] bg-[#f5f5f5] px-2 py-2">Today</span>
              <span className="px-2 py-2 text-black/70">Completed</span>
              <span className="px-2 py-2 text-black/70">Pending</span>
              <span className="px-2 py-2 text-black/70">Due</span>
            </div>
            {[
              { t: "Review 20 anatomy cards", tag: "Due" as const, tone: "blue" as const, done: false },
              { t: "Physics formulas revision", tag: "Done" as const, tone: "green" as const, done: true },
              { t: "Chemistry mnemonics", tag: "Urgent" as const, tone: "amber" as const, done: false },
            ].map((r) => (
              <WhiteRow key={r.t} className="!py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full ${r.done ? "bg-black text-white" : "border border-black/20"}`}>
                      {r.done ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.2L4.2 7.4L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>
                      ) : null}
                    </span>
                    <span className={`text-[14px] font-medium ${r.done ? "text-black/40 line-through" : "text-black"}`}>{r.t}</span>
                  </div>
                  <Tag tone={r.tone}>{r.tag}</Tag>
                </div>
              </WhiteRow>
            ))}
            <WhiteRow className="!py-3 opacity-50">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-black/40">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.2L4.2 7.4L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </span>
                  <span className="text-[14px] text-black/40 line-through">History dates revision</span>
                </div>
                <Tag tone="blue">Due</Tag>
              </div>
            </WhiteRow>
          </div>
        </div>

        {/* Card 3 — Analytics / deadline-style */}
        <div className="rounded-[12px] bg-[#f5f5f5] p-6">
          <h3 className="fd-h3 text-[22px] text-black lg:text-[24px]">Study Progress Analytics</h3>
          <p className="mt-2 text-[15px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">
            Track what you&apos;ve mastered and identify weak areas. Data-driven study insights help you focus on what matters most.
          </p>
          <div className="relative mt-6 flex flex-col gap-2.5">
            {[
              { t: "Weekly goal review", s: "18 cards overdue", tag: "Overdue", tone: "red" as const },
              { t: "Daily review session", s: "Due today — 10 cards", tag: "Today", tone: "amber" as const },
              { t: "Monthly heatmap check", s: "Due today — streak 12 days", tag: "Today", tone: "amber" as const },
            ].map((r) => (
              <WhiteRow key={r.t} className="!py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-semibold text-black">{r.t}</p>
                    <p className="text-[12px] text-black/50">{r.s}</p>
                  </div>
                  <Tag tone={r.tone}>{r.tag}</Tag>
                </div>
              </WhiteRow>
            ))}
            <WhiteRow className="!py-3.5 opacity-50">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[14px] font-semibold text-black">Mastery overview</p>
                  <p className="text-[12px] text-black/50">On track</p>
                </div>
                <Tag tone="green">On track</Tag>
              </div>
            </WhiteRow>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#f5f5f5] to-transparent" />
          </div>
        </div>

        {/* Card 4 — Adaptive Review / collaborate-style */}
        <div className="rounded-[12px] bg-[#f5f5f5] p-6">
          <h3 className="fd-h3 text-[22px] text-black lg:text-[24px]">Adaptive Review Sessions</h3>
          <p className="mt-2 text-[15px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">
            Study sessions automatically adjust to your weak spots. Spend less time studying while achieving better knowledge retention.
          </p>
          <WhiteRow className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-semibold text-black">Biology weak spots</p>
              <Tag tone="green">In Progress</Tag>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e6d9ff] text-[12px] font-bold text-[#6d28d9]">AI</span>
                <div className="flex-1">
                  <p className="text-[13px] text-black"><span className="font-semibold">Reviso AI</span> <span className="text-black/50">scored your answers</span></p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[6px] bg-[#f5f5f5] px-3 py-2">
                    <span className="text-[13px] text-black/70">92% match · Auto-rated: Good</span>
                    <span className="rounded-[5px] bg-black px-2.5 py-1.5 text-[11px] font-medium text-white">Review</span>
                  </div>
                  <p className="mt-1 text-[11px] text-black/40">2 min ago</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ffd9e3] text-[12px] font-bold text-[#be123c]">SR</span>
                <div className="flex-1">
                  <p className="text-[13px] text-black"><span className="font-semibold">Spaced repetition</span> <span className="text-black/50">scheduled 20 cards</span></p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[6px] bg-[#f5f5f5] px-3 py-2">
                    <span className="text-[13px] text-black/70">Weak spots first, then revision</span>
                    <span className="rounded-[5px] bg-black px-2.5 py-1.5 text-[11px] font-medium text-white">Start</span>
                  </div>
                  <p className="mt-1 text-[11px] text-black/40">18 min ago</p>
                </div>
              </div>
            </div>
          </WhiteRow>
        </div>
      </div>
    </FlowdeskSection>
  )
}
