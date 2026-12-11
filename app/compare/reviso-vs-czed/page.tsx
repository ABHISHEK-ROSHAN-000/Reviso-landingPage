import type { Metadata } from 'next'
import Link from 'next/link'
import { PageSection, SectionLabel, SectionHeading } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'Reviso vs czed — Best AI Flashcard App for NEET?',
  description: 'Reviso vs czed compared for NEET and Indian exam prep. AI cards from NCERT photos, AI answer scoring, and FSRS vs pre-made decks and cross-platform apps.',
  openGraph: {
    type: 'website',
    url: '/compare/reviso-vs-czed/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'Reviso vs czed — Which AI Flashcard App Is Better for NEET?',
    description: 'Compare Reviso and czed on AI generation, answer scoring, spaced repetition, decks, platforms, and price.',
  },
  alternates: {
    canonical: '/compare/reviso-vs-czed/'
  },
}

const rows = [
  { feature: 'Card creation', reviso: 'AI generates cards from photos, notes, and pasted text', czed: 'AI generation available, with ready-made content' },
  { feature: 'Photo to flashcards', reviso: 'Core workflow — photograph NCERT pages or handwritten notes', czed: 'Limited photo-based generation compared to Reviso' },
  { feature: 'AI answer scoring', reviso: 'Yes — type your answer and AI scores it', czed: 'No AI-graded written answers' },
  { feature: 'Spaced repetition', reviso: 'FSRS algorithm, the same scheduler used by Anki', czed: 'Spaced repetition available; algorithm details differ' },
  { feature: 'Pre-made NEET decks', reviso: 'No — cards are generated from your own material', czed: 'Ready-made NEET content available' },
  { feature: 'Platforms', reviso: 'Android', czed: 'Cross-platform' },
  { feature: 'Price', reviso: 'Free — 50 AI credits daily, ad-supported, no paid tier', czed: 'Check the official czed website for current plans' },
  { feature: 'Best for', reviso: 'Students who study from their own NCERT books and notes', czed: 'Students who want ready-made content across devices' },
]

const faqs = [
  { q: 'Is Reviso better than czed for NEET?', a: 'Reviso is better for NEET students who want flashcards generated from their own NCERT textbook photos and handwritten notes, together with AI scoring of written answers and FSRS scheduling. czed may suit students who prefer ready-made NEET content and cross-platform access. The best choice depends on whether you want to generate cards from your own material or study decks made for you.' },
  { q: 'Does Reviso have pre-made NEET decks like czed?', a: 'No. Reviso does not ship pre-built decks. It generates flashcards from the material you photograph or paste, such as NCERT pages, diagrams, and your own revision notes. Many students prefer this because every card matches exactly what they are currently studying.' },
  { q: 'Which app is free for NEET students?', a: 'Reviso is free with 50 AI generation credits every day, refreshed every 24 hours, plus unlimited manual review. Check the official czed website for its current free and paid plan limits before deciding.' },
  { q: 'Can Reviso generate flashcards from NCERT photos?', a: 'Yes. Photograph any NCERT page, including diagram pages and labelled figures, and Reviso AI extracts the concepts and generates question-answer cards automatically. You can preview and edit the cards before saving them.' },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Reviso better than czed for NEET?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso is better for NEET students who want flashcards generated from their own NCERT textbook photos and handwritten notes, together with AI scoring of written answers and FSRS scheduling. czed may suit students who prefer ready-made NEET content and cross-platform access. The best choice depends on whether you want to generate cards from your own material or study decks made for you."
      }
    },
    {
      "@type": "Question",
      "name": "Does Reviso have pre-made NEET decks like czed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Reviso does not ship pre-built decks. It generates flashcards from the material you photograph or paste, such as NCERT pages, diagrams, and your own revision notes. Many students prefer this because every card matches exactly what they are currently studying."
      }
    },
    {
      "@type": "Question",
      "name": "Which app is free for NEET students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso is free with 50 AI generation credits every day, refreshed every 24 hours, plus unlimited manual review. Check the official czed website for its current free and paid plan limits before deciding."
      }
    },
    {
      "@type": "Question",
      "name": "Can Reviso generate flashcards from NCERT photos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Photograph any NCERT page, including diagram pages and labelled figures, and Reviso AI extracts the concepts and generates question-answer cards automatically. You can preview and edit the cards before saving them."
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
      "name": "Compare",
      "item": "https://studywithreviso.in/compare/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Reviso vs czed",
      "item": "https://studywithreviso.in/compare/reviso-vs-czed/"
    }
  ]
}

export default function RevisoVsCzedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
        <SectionLabel>Compare</SectionLabel>
        <SectionHeading>
          Reviso vs czed: <span className="text-black">your notes</span> vs ready-made decks.
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          Both Reviso and czed bring AI to flashcard study for Indian exams. The key difference
          is where your cards come from: czed focuses on ready-made content, while Reviso turns
          your own NCERT photos and handwritten notes into flashcards, then uses FSRS spaced
          repetition and AI answer scoring to make them stick.
        </p>
      </PageSection>

      <PageSection>
        <SectionLabel>Feature by Feature</SectionLabel>
        <div className="overflow-x-auto rounded-[12px] border border-black/[0.06]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-[#f5f5f5]">
                <th className="p-4 font-semibold text-black">Feature</th>
                <th className="p-4 font-semibold text-black">Reviso</th>
                <th className="p-4 font-semibold text-black">czed</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-t border-black/[0.06]">
                  <td className="p-4 font-medium text-black">{r.feature}</td>
                  <td className="p-4 text-[rgba(0,0,0,0.55)]">{r.reviso}</td>
                  <td className="p-4 text-[rgba(0,0,0,0.55)]">{r.czed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-[rgba(0,0,0,0.45)]">
          Comparison based on publicly available product information at the time of writing, including our best apps for NEET revision guide. Features and plans change — please check the official czed website for the latest details.
        </p>
      </PageSection>

      <PageSection>
        <SectionLabel>Verdict</SectionLabel>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[12px] bg-[#f5f5f5] p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">Choose Reviso if</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
              Your prep is built around NCERT books, coaching notes, and handwritten revision pages.
              Reviso was made for <Link href="/for/neet-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">NEET</Link>,{' '}
              <Link href="/for/jee-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">JEE</Link>, and{' '}
              <Link href="/for/upsc-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">UPSC</Link>{' '}
              students who want AI to convert their own material into cards and score their written answers.
            </p>
          </div>
          <div className="rounded-[12px] bg-[#f5f5f5] p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">Choose czed if</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
              You want ready-made exam content available on day one and you study across
              multiple devices. Pre-made decks save setup time, especially when you are starting
              a subject from scratch and do not yet have your own notes to convert.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          See the full comparison in our guide to the{' '}
          <Link href="/blog/best-apps-neet-revision" className="font-medium text-black underline underline-offset-4 hover:text-black/60">best apps for NEET revision</Link>,
          or compare Reviso with <Link href="/compare/reviso-vs-anki" className="font-medium text-black underline underline-offset-4 hover:text-black/60">Anki</Link>.
        </p>
      </PageSection>

      <PageSection>
        <SectionLabel>FAQ</SectionLabel>
        <div className="mt-6 space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="rounded-[12px] bg-[#f5f5f5] p-6">
              <h3 className="text-base font-medium">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{item.a}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Generate NEET flashcards from your own NCERT — free.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-[rgba(0,0,0,0.55)]">
            Photograph a page. AI builds the deck. FSRS schedules every review.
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
