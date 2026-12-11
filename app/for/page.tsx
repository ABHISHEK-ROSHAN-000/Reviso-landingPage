import type { Metadata } from 'next'
import Link from 'next/link'
import { Stethoscope, Beaker, BookOpen, Calculator } from 'lucide-react'
import { PageSection, SectionLabel, SectionHeading, SectionSubtext } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'Flashcard App for Competitive Exams India — NEET, JEE, UPSC & More',
  description: 'Exam-specific AI flashcard pages for Indian competitive exams. Turn NCERT notes and textbook photos into smart flashcards with spaced repetition.',
  openGraph: {
    type: 'website',
    url: '/for/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'Flashcard App for Competitive Exams India',
    description: 'Exam-specific AI flashcard pages for Indian competitive exams.',
  },
  alternates: {
    canonical: '/for/'
  },
}

const exams = [
  { icon: Stethoscope, title: 'NEET Flashcards', href: '/for/neet-flashcards', desc: 'Biology, Physics & Chemistry flashcards from NCERT photos and notes. AI-powered spaced repetition for NEET UG prep.' },
  { icon: Calculator, title: 'JEE Flashcards', href: '/for/jee-flashcards', desc: 'Physics, Chemistry & Maths formula flashcards. Turn formula sheets into smart cards with AI.' },
  { icon: BookOpen, title: 'UPSC Flashcards', href: '/for/upsc-flashcards', desc: 'Current affairs & static GK flashcards. Generate cards from your daily notes automatically.' },
]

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
    }
  ]
}

export default function ForHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
        <SectionLabel>Exam & Audience Hub</SectionLabel>
        <SectionHeading>
          Flashcards for every <span>Indian exam</span>.
        </SectionHeading>
        <SectionSubtext>
          Pick your exam below. Each page is built around how that specific subject tests your memory —
          whether it is NEET Biology diagram recall, JEE formula retention, or UPSC current affairs review.
        </SectionSubtext>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((e) => (
            <Link key={e.href} href={e.href} className="flex flex-col gap-4 bg-white p-8 transition-colors hover:bg-black/[0.02] lg:p-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <e.icon className="h-5 w-5 text-black/60" strokeWidth={1.25} />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgba(0,0,0,0.55)]">{e.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </PageSection>
    </>
  )
}
