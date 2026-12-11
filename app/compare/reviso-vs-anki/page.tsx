import type { Metadata } from 'next'
import Link from 'next/link'
import { PageSection, SectionLabel, SectionHeading } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'Reviso vs Anki — AI Flashcards vs Manual Cards for NEET, JEE & UPSC',
  description: 'Reviso vs Anki compared for Indian exam prep. AI-generated cards from photos, AI answer scoring, and FSRS scheduling vs manual card creation and shared decks.',
  openGraph: {
    type: 'website',
    url: '/compare/reviso-vs-anki/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'Reviso vs Anki — Which Is Better for Indian Exams?',
    description: 'Compare Reviso and Anki feature by feature: card creation, AI scoring, FSRS, platforms, and price.',
  },
  alternates: {
    canonical: '/compare/reviso-vs-anki/'
  },
}

const rows = [
  { feature: 'Card creation', reviso: 'AI generates cards from photos, notes, and pasted text', anki: 'You type every card manually' },
  { feature: 'Photo to flashcards', reviso: 'Yes — photograph NCERT pages or handwritten notes', anki: 'No built-in photo-to-card generation' },
  { feature: 'AI answer scoring', reviso: 'Yes — type your answer and AI scores it', anki: 'No — you self-rate Again, Hard, Good, Easy' },
  { feature: 'Spaced repetition', reviso: 'FSRS algorithm', anki: 'FSRS in current versions, older SM-2 in legacy versions' },
  { feature: 'Pre-made shared decks', reviso: 'No — cards are generated from your own material', anki: 'Yes — a very large community deck library' },
  { feature: 'Platforms', reviso: 'Android', anki: 'Windows, Mac, Linux, iOS, and Android' },
  { feature: 'Price', reviso: 'Free — 50 AI credits daily, ad-supported', anki: 'Desktop app is free; the official iOS app is paid' },
  { feature: 'Best for', reviso: 'Students who want AI to do the card-creation work', anki: 'Students who want full manual control and shared decks' },
]

const faqs = [
  { q: 'Is Reviso better than Anki for NEET?', a: 'Reviso is better for NEET students who study from NCERT textbooks and handwritten notes and do not want to type every flashcard manually. Anki is better if you mainly want to download ready-made shared decks. Both use FSRS spaced repetition, so the main difference is how cards are created and graded.' },
  { q: 'Does Reviso use the same algorithm as Anki?', a: 'Yes. Reviso uses FSRS, the same spaced repetition algorithm that current versions of Anki use. Cards resurface right before you would forget them, and the schedule adapts to your actual review history.' },
  { q: 'Can I import my Anki deck into Reviso?', a: 'Reviso is scheduling-compatible with Anki because both use FSRS. Direct .apkg import support is coming soon. Until then, you generate cards inside Reviso from your own notes, photos, and pasted text.' },
  { q: 'Is Reviso free compared to Anki?', a: 'Reviso is free with 50 AI generation credits every day and unlimited manual review, supported by ads. The Anki desktop app is also free, while the official AnkiMobile app on iOS is a paid app.' },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Reviso better than Anki for NEET?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso is better for NEET students who study from NCERT textbooks and handwritten notes and do not want to type every flashcard manually. Anki is better if you mainly want to download ready-made shared decks. Both use FSRS spaced repetition, so the main difference is how cards are created and graded."
      }
    },
    {
      "@type": "Question",
      "name": "Does Reviso use the same algorithm as Anki?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Reviso uses FSRS, the same spaced repetition algorithm that current versions of Anki use. Cards resurface right before you would forget them, and the schedule adapts to your actual review history."
      }
    },
    {
      "@type": "Question",
      "name": "Can I import my Anki deck into Reviso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso is scheduling-compatible with Anki because both use FSRS. Direct .apkg import support is coming soon. Until then, you generate cards inside Reviso from your own notes, photos, and pasted text."
      }
    },
    {
      "@type": "Question",
      "name": "Is Reviso free compared to Anki?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reviso is free with 50 AI generation credits every day and unlimited manual review, supported by ads. The Anki desktop app is also free, while the official AnkiMobile app on iOS is a paid app."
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
      "name": "Reviso vs Anki",
      "item": "https://studywithreviso.in/compare/reviso-vs-anki/"
    }
  ]
}

export default function RevisoVsAnkiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
        <SectionLabel>Compare</SectionLabel>
        <SectionHeading>
          Reviso vs Anki: <span className="text-black">AI generation</span> vs manual cards.
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          Anki is the most trusted flashcard app in the world, and Reviso uses the same FSRS
          scheduling algorithm. The real difference is everything around the schedule:
          Anki asks you to type every card yourself and grade yourself, while Reviso uses AI
          to generate cards from photos and notes and to score your written answers during review.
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
                <th className="p-4 font-semibold text-black">Anki</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-t border-black/[0.06]">
                  <td className="p-4 font-medium text-black">{r.feature}</td>
                  <td className="p-4 text-[rgba(0,0,0,0.55)]">{r.reviso}</td>
                  <td className="p-4 text-[rgba(0,0,0,0.55)]">{r.anki}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-[rgba(0,0,0,0.45)]">
          Feature details based on public product information at the time of writing. Check the official Anki website for the latest Anki features.
        </p>
      </PageSection>

      <PageSection>
        <SectionLabel>Verdict</SectionLabel>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[12px] bg-[#f5f5f5] p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">Choose Reviso if</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
              You study from physical NCERT books, coaching notes, or handwritten pages and want
              AI to turn them into flashcards automatically. Reviso is built for Indian exams like{' '}
              <Link href="/for/neet-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">NEET</Link>,{' '}
              <Link href="/for/jee-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">JEE</Link>, and{' '}
              <Link href="/for/upsc-flashcards" className="font-medium text-black underline underline-offset-4 hover:text-black/60">UPSC</Link>,
              and it scores your typed answers so your review time is spent on real recall.
            </p>
          </div>
          <div className="rounded-[12px] bg-[#f5f5f5] p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">Choose Anki if</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
              You want complete manual control over every card, you study on desktop or iPhone,
              or you rely on ready-made shared decks made by other students. Anki has more than a
              decade of community decks, especially for medicine and language learning.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">
          Preparing for NEET specifically? Read our guide to the{' '}
          <Link href="/blog/best-apps-neet-revision" className="font-medium text-black underline underline-offset-4 hover:text-black/60">best apps for NEET revision</Link>{' '}
          or the <Link href="/features/spaced-repetition-fsrs" className="font-medium text-black underline underline-offset-4 hover:text-black/60">FSRS spaced repetition</Link> page.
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
            Try the AI-first alternative to Anki — free.
          </h2>
          <p className="mt-4 max-w-lg text-sm text-[rgba(0,0,0,0.55)]">
            Photograph your notes. AI generates your flashcards. FSRS schedules your reviews.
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
