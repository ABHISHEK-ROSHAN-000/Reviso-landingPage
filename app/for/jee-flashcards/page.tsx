import type { Metadata } from 'next'
import Link from 'next/link'
import { PageSection, SectionLabel, SectionHeading } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'JEE Flashcards App — AI-Generated Physics, Chemistry & Maths Formula Cards',
  description: 'Turn formula sheets, derivation notes, and textbook photos into AI flashcards for JEE Main & Advanced. Free, FSRS-based spaced repetition. Built for IIT-JEE prep.',
  openGraph: {
    type: 'website',
    url: '/for/jee-flashcards/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'JEE Flashcards — AI-Generated Physics, Chemistry & Maths Formula Cards',
    description: 'Turn formula sheets into AI flashcards. Free spaced repetition for IIT-JEE prep.',
  },
  alternates: {
    canonical: '/for/jee-flashcards/'
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I turn a formula-sheet photo into flashcards?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Photograph any formula sheet — handwritten or printed — and Reviso AI identifies each formula and creates individual flashcards. You can preview and select which to save."
      }
    },
    {
      "@type": "Question",
      "name": "Does this work for JEE Advanced or only JEE Main?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both. Both syllabuses overlap significantly, and the AI generation + FSRS scheduling works identically. Advanced-specific topics (like matrix algebra or complex numbers) are handled through your own uploaded materials."
      }
    },
    {
      "@type": "Question",
      "name": "How is this different from using Anki for JEE?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Anki is a manual card-creation tool. Reviso generates cards automatically from photos and text, and scores your typed answers with AI during review. The spacing algorithm (FSRS) is the same one Anki itself now uses."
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
      "name": "JEE Flashcards",
      "item": "https://studywithreviso.in/for/jee-flashcards/"
    }
  ]
}

export default function JeeFlashcardsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
        <SectionLabel>JEE Flashcards</SectionLabel>
        <SectionHeading>
          Formulas, derivations, problem patterns — <span className="text-black">memorized on autopilot</span>.
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          JEE Main and Advanced test hundreds of formulas across Physics, Chemistry, and Mathematics.
          Unlike purely factual subjects, JEE requires you to recall formulas and apply problem-solving patterns
          under time pressure. Reviso turns your formula sheets, derivation notes, and practice problem solutions
          into AI flashcards that reinforce both recall and application.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            { title: 'Formula Sheet → Flashcards', desc: 'Photograph your formula sheet. AI extracts each formula and creates Q&A pairs — question on front, formula on back. No manual typing.' },
            { title: 'Derivation Recall', desc: 'Break multi-step derivations into individual flashcards. Each card tests one logical step. FSRS schedules review so you retain the full chain.' },
            { title: 'Problem Pattern Recognition', desc: 'Turn solved PYQs into flashcards that test the approach, not just the answer. AI-generated cards identify the trigger that suggests a specific method.' },
            { title: 'Free, No Card-Creation Cost', desc: '50 AI credits daily — generate up to 50 cards from photos or text every day at no cost. Manual review is unlimited and always free.' },
          ].map((f) => (
            <div key={f.title} className="flex flex-col gap-4 bg-white p-8 lg:p-10">
              <h3 className="text-lg font-semibold tracking-[-0.02em]">{f.title}</h3>
              <p className="text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{f.desc}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>Subject Areas</SectionLabel>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: 'Physics', topics: 'Mechanics, Electrostatics, Thermodynamics, Optics, Modern Physics, EMI & AC, Waves' },
            { name: 'Chemistry', topics: 'Physical (mole concept, thermodynamics), Organic (reaction mechanisms, named reactions), Inorganic (periodicity, coordination compounds)' },
            { name: 'Mathematics', topics: 'Calculus, Algebra, Coordinate Geometry, Vectors & 3D, Trigonometry, Probability & Statistics' },
          ].map((s) => (
            <div key={s.name} className="rounded-[12px] bg-[#f5f5f5] p-6">
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-[rgba(0,0,0,0.55)]">{s.topics}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>FAQ</SectionLabel>
        <div className="mt-6 space-y-6">
          {[
            { q: 'Can I turn a formula-sheet photo into flashcards?', a: 'Yes. Photograph any formula sheet — handwritten or printed — and Reviso AI identifies each formula and creates individual flashcards. You can preview and select which to save.' },
            { q: 'Does this work for JEE Advanced or only JEE Main?', a: 'Both. Both syllabuses overlap significantly, and the AI generation + FSRS scheduling works identically. Advanced-specific topics (like matrix algebra or complex numbers) are handled through your own uploaded materials.' },
            { q: 'How is this different from using Anki for JEE?', a: 'Anki is a manual card-creation tool. Reviso generates cards automatically from photos and text, and scores your typed answers with AI during review. The spacing algorithm (FSRS) is the same one Anki itself now uses.' },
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
          Go deeper on JEE preparation.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { href: '/blog/jee-physics-formula-flashcards', title: 'JEE Physics Formula Flashcards', desc: 'Lock Physics formulas into long-term memory with AI-generated flashcards.' },
            { href: '/blog/how-to-memorize-fast-for-exams', title: 'How to Memorize Fast for Exams', desc: 'Science-backed memorization methods that work for JEE, NEET, UPSC, and boards.' },
            { href: '/blog/how-many-flashcards-per-day', title: 'How Many Flashcards Per Day?', desc: 'Find your ideal daily flashcard count for JEE, NEET, UPSC, and board exams.' },
            { href: '/compare/reviso-vs-anki', title: 'Reviso vs Anki', desc: 'Automatic card creation and AI scoring vs manual cards with the same FSRS algorithm.' },
            { href: '/features/ai-flashcard-generator', title: 'AI Flashcard Generator', desc: 'Turn formula sheets and derivation notes into Q&A cards in seconds.' },
            { href: '/features/spaced-repetition-fsrs', title: 'Spaced Repetition (FSRS)', desc: 'The same algorithm Anki uses, with AI generation built in.' },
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
            Start generating JEE flashcards — free.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-[rgba(0,0,0,0.55)]">
            Download Reviso. Photograph your formula sheet. Let AI build your review deck.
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
