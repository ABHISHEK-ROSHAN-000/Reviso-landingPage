import { BarChart3, PieChart, CalendarDays, Target } from "lucide-react"
import { FlowdeskSection, SectionHeader } from "./flowdesk-ui"

const insights = [
  {
    icon: PieChart,
    title: "Mastery Overview",
    desc: "See exactly what you've mastered, what's still learning, and what's due for review — all in one donut chart.",
  },
  {
    icon: BarChart3,
    title: "Weekly Progress",
    desc: "Track daily review counts with color-coded bars. Green means goal met, red means you fell short.",
  },
  {
    icon: CalendarDays,
    title: "Monthly Heatmap",
    desc: "A full-month view of your study consistency. Spot gaps and build streaks that stick.",
  },
  {
    icon: Target,
    title: "Daily Goals",
    desc: "Set your target: Casual (5/day), Regular (10/day), Serious (20/day), or Intense (50/day).",
  },
]

export function Analytics() {
  return (
    <FlowdeskSection id="analytics">
      <SectionHeader
        eyebrow="Features"
        title="Know what you know with data-driven insights."
        sub="Progress tracking that actually helps. Not just numbers — actionable intelligence for smarter study sessions."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {insights.map((insight) => (
          <div key={insight.title} className="fd-card-shadow flex flex-col gap-4 rounded-[12px] bg-[#f6f6f6] p-[30px_20px]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <insight.icon className="h-5 w-5 text-black/60" strokeWidth={1.5} />
            </div>
            <h3 className="fd-h3 text-[20px] lg:text-[24px]">{insight.title}</h3>
            <p className="max-w-md text-[16px] font-medium leading-[1.5em] tracking-[-0.02em] text-[rgba(0,0,0,0.6)]">{insight.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-6 rounded-[16px] bg-[#f6f6f6] p-6 lg:gap-10 lg:p-8">
        {[
          { label: "Mastered", color: "bg-emerald-500", pct: "68%" },
          { label: "Learning", color: "bg-amber-500", pct: "22%" },
          { label: "New", color: "bg-blue-500", pct: "10%" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className={`h-3 w-3 rounded-full ${item.color}`} />
            <div className="flex items-baseline gap-1.5">
              <span className="text-[20px] font-semibold tracking-[-0.03em] text-[rgb(10,10,10)]">{item.pct}</span>
              <span className="text-[14px] font-medium tracking-[-0.02em] text-[rgba(0,0,0,0.6)]">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </FlowdeskSection>
  )
}
