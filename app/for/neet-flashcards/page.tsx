import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PageSection, SectionLabel, SectionHeading } from '@/components/page-section'
import { CheckCircle, Camera, Brain, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'NEET Flashcards App — AI-Generated from Your Notes | Free & FSRS-Based',
  description: 'Turn NCERT textbook photos, handwritten notes, and study material into AI flashcards for NEET UG. Free, FSRS-based spaced repetition. Built for Biology, Physics & Chemistry.',
  openGraph: {
    type: 'website',
    url: '/for/neet-flashcards/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'NEET Flashcards App — AI-Generated from Your Own Notes',
    description: 'Turn NCERT photos into AI flashcards. Free spaced repetition for NEET UG prep.',
  },
  alternates: {
    canonical: '/for/neet-flashcards/'
  },
}

const features = [
  { icon: Camera, title: 'Photo to Flashcards', desc: 'Photograph an NCERT page or your handwritten notes — Reviso AI generates flashcards instantly using vision AI and OCR.' },
  { icon: Brain, title: 'FSRS Spaced Repetition', desc: 'The same algorithm Anki uses. Cards resurface right before you would forget them — ideal for the 2-year NEET prep timeline.' },
  { icon: Zap, title: 'AI Answer Scoring', desc: 'Type your answer during review. AI scores it and auto-converts to a spaced repetition rating. No self-grading needed.' },
  { icon: CheckCircle, title: 'Free Forever', desc: '50 free AI credits daily. No paid tier, no credit card. Ad-supported. You can also manually rate cards when credits run out.' },
]

const subjects = [
  { name: 'Biology', weight: 'Highest weight — 90 of 200 questions', focus: 'NCERT Class 11–12, diagrams, classifications, physiological processes' },
  { name: 'Chemistry', weight: '45 of 200 questions', focus: 'Reactions, mechanisms, periodic trends, organic name reactions' },
  { name: 'Physics', weight: '45 of 200 questions', focus: 'Formula recall, derivations, conceptual application' },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Reviso generate flashcards from NCERT textbook photos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Photograph any NCERT page — Reviso uses vision AI to extract text and key concepts, then generates question-answer pairs automatically. Works for handwritten notes too."
      }
    },
    {
      "@type": "Question",
      "name": "Does Reviso cover NEET Biology diagrams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can photograph diagram pages and Reviso will generate flashcards that test both identification and function. The AI recognizes diagram labels and integrates them into card content."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a pre-made NEET deck or do I build my own?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso generates cards from your own materials — there is no pre-built deck. This means every card is relevant to exactly what you are studying, and you remember it better because you generated it from your own notes."
      }
    },
    {
      "@type": "Question",
      "name": "How is Reviso different from czed or FlashGenius?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso uniquely combines AI-generated cards from photos, AI-graded answer scoring during review, and the FSRS algorithm (same as Anki). No other India-focused flashcard app has all three."
      }
    },
    {
      "@type": "Question",
      "name": "Is Reviso really free for NEET aspirants?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. 50 free AI credits refresh every 24 hours. You can also review cards manually without credits. The free plan includes ads — no paid tier exists."
      }
    }
  ]
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://studywithreviso.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Exams",
      "item": "https://studywithreviso.in/for/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "NEET Flashcards",
      "item": "https://studywithreviso.in/for/neet-flashcards/"
    }
  ]
}

export default function NeetFlashcardsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
        <SectionLabel>NEET Flashcards</SectionLabel>
        <SectionHeading>
          NEET prep is a <span className="text-black">memory marathon</span>. Reviso paces it for you.
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          The NEET UG syllabus is enormous — 97 chapters across Biology, Physics, and Chemistry.
          Biology alone is fact-dense enough to overwhelm traditional revision methods.
          Reviso turns your NCERT textbook photos, coaching notes, and handwritten summaries
          into AI-generated flashcards that surface at scientifically optimal intervals.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col gap-4 bg-white p-8 lg:p-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <f.icon className="h-5 w-5 text-black/60" strokeWidth={1.25} />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>Subject Breakdown</SectionLabel>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Biology gets the most weight — Reviso gives it the most attention.
        </h2>
        <div className="mt-10 grid gap-4">
          {subjects.map((s) => (
            <div key={s.name} className="rounded-[12px] bg-[#f5f5f5] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[13px] font-semibold tracking-[-0.01em] text-black/60">
                  {s.name[0]}
                </span>
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="text-xs text-[rgba(0,0,0,0.55)]">{s.weight}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-[rgba(0,0,0,0.55)]">{s.focus}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection id="biology">
        <SectionLabel>NEET Biology</SectionLabel>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Biology flashcards deserve their own workflow.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          NEET Biology is 90 questions of pure recall — classifications, diagrams, physiological processes.
          Reviso lets you photograph NCERT diagrams and handwritten notes, then generates Q&A pairs
          that test both recognition and recall. The FSRS algorithm schedules reviews across months,
          so you see each card again right before you would naturally forget it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-black/[0.06] px-4 py-1.5 text-xs text-[rgba(0,0,0,0.55)]">NCERT Class 11 Biology</span>
          <span className="rounded-full border border-black/[0.06] px-4 py-1.5 text-xs text-[rgba(0,0,0,0.55)]">NCERT Class 12 Biology</span>
          <span className="rounded-full border border-black/[0.06] px-4 py-1.5 text-xs text-[rgba(0,0,0,0.55)]">Diagram-based flashcards</span>
          <span className="rounded-full border border-black/[0.06] px-4 py-1.5 text-xs text-[rgba(0,0,0,0.55)]">PYQ recall cards</span>
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Common questions about NEET flashcards.
        </h2>
        <div className="mt-10 space-y-6">
          {[
            { q: 'Can Reviso generate flashcards from NCERT textbook photos?', a: 'Yes. Photograph any NCERT page — Reviso uses vision AI to extract text and key concepts, then generates question-answer pairs automatically. Works for handwritten notes too.' },
            { q: 'Does Reviso cover NEET Biology diagrams?', a: 'Yes. You can photograph diagram pages and Reviso will generate flashcards that test both identification and function. The AI recognizes diagram labels and integrates them into card content.' },
            { q: 'Is there a pre-made NEET deck or do I build my own?', a: 'Reviso generates cards from your own materials — there is no pre-built deck. This means every card is relevant to exactly what you are studying, and you remember it better because you generated it from your own notes.' },
            { q: 'How is Reviso different from czed or FlashGenius?', a: 'Reviso uniquely combines AI-generated cards from photos, AI-graded answer scoring during review, and the FSRS algorithm (same as Anki). No other India-focused flashcard app has all three.' },
            { q: 'Is Reviso really free for NEET aspirants?', a: 'Yes. 50 free AI credits refresh every 24 hours. You can also review cards manually without credits. The free plan includes ads — no paid tier exists.' },
          ].map((item, i) => (
            <div key={i} className="rounded-[12px] bg-[#f5f5f5] p-6">
              <h3 className="text-base font-medium">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{item.a}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>Related Guides</SectionLabel>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Go deeper on NEET preparation.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { href: '/blog/spaced-repetition-for-neet', title: 'Spaced Repetition for NEET', desc: 'Why NEET is the best exam in India for spaced repetition — and how to use it with FSRS.' },
            { href: '/blog/convert-ncert-notes-to-flashcards', title: 'Convert NCERT Notes to Flashcards', desc: 'Photograph any NCERT page, generate cards with AI, and review them on an FSRS schedule.' },
            { href: '/blog/active-recall-for-neet', title: 'Active Recall Techniques for NEET', desc: 'Active recall techniques tailored for NEET UG preparation and Biology revision.' },
            { href: '/blog/best-apps-neet-revision', title: 'Best App for NEET Revision', desc: 'Reviso, czed, FlashGenius, and other NEET revision apps compared honestly.' },
            { href: '/compare/reviso-vs-anki', title: 'Reviso vs Anki', desc: 'AI-generated cards and AI scoring vs manual card creation and shared decks.' },
            { href: '/features/photo-to-flashcards', title: 'Photo to Flashcards', desc: 'How photographing textbook pages and handwritten notes becomes a review deck.' },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-[12px] bg-[#f5f5f5] p-6 transition-colors hover:bg-black/[0.04]">
              <h3 className="text-base font-medium text-black">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{c.desc}</p>
            </Link>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Start generating NEET flashcards — free.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-[rgba(0,0,0,0.55)]">
            Download Reviso on Android. Photograph your NCERT notes. AI generates your flashcards in seconds.
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 fd-btn-black rounded-[60px] px-8 py-3 text-[16px] font-semibold text-white transition hover:-translate-y-0.5"
          >
            Download from Play Store
          </a>
        </div>
      </PageSection>
    </>
  )
}
