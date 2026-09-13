import { Stethoscope, Languages, GraduationCap, Briefcase } from "lucide-react"
import { FlowdeskSection, SectionHeader } from "./flowdesk-ui"

const cases = [
  {
    icon: Stethoscope,
    title: "For Med Students",
    desc: "Memorize anatomy, pharmacology, and clinical guidelines with AI flashcards. Turn lecture slides into review decks in seconds.",
  },
  {
    icon: Languages,
    title: "For Language Learners",
    desc: "Build vocabulary decks from any text. Spaced repetition ensures words stick. AI scoring checks your written translations.",
  },
  {
    icon: GraduationCap,
    title: "For Exam Prep",
    desc: "Bar exam, MCAT, GRE, SAT — turn practice questions into flashcards. AI identifies your weak areas and focuses your review.",
  },
  {
    icon: Briefcase,
    title: "For Professionals",
    desc: "Certifications, continuing education, or learning new skills. Import and generate cards for any professional material.",
  },
]

export function UseCases() {
  return (
    <FlowdeskSection id="use-cases">
      <SectionHeader
        eyebrow="Features"
        title="Built for every kind of learner."
        sub="Whether you are studying for finals, learning a language, or earning a certification — Reviso adapts to how you learn."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {cases.map((c) => (
          <div key={c.title} className="fd-card-shadow flex flex-col gap-5 rounded-[12px] bg-[#f6f6f6] p-[30px_20px]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <c.icon className="h-5 w-5 text-black/60" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="fd-h3 text-[20px] lg:text-[24px]">{c.title}</h3>
              <p className="mt-2 max-w-md text-[16px] font-medium leading-[1.5em] tracking-[-0.02em] text-[rgba(0,0,0,0.6)]">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </FlowdeskSection>
  )
}
