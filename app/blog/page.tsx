import type { Metadata } from 'next'
import Link from 'next/link'
import { PageSection, SectionLabel, SectionHeading, SectionSubtext } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'Blog — Study Tips, Flashcard Guides & Exam Prep Strategies',
  description: 'Learn how to study smarter with AI flashcards, spaced repetition, and active recall. NEET, JEE, UPSC, and CBSE exam prep guides.',
  openGraph: {
    type: 'website',
    url: '/blog/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'Reviso Blog — Study Smarter with AI Flashcards',
    description: 'Study tips, flashcard guides, and exam prep strategies for Indian competitive exams.',
  },
  alternates: {
    canonical: '/blog/'
  },
}

const posts = [
  { title: 'What Is Spaced Repetition?', href: '/blog/what-is-spaced-repetition', desc: 'A complete guide to the most efficient study method ever discovered.', tag: 'Study Techniques' },
  { title: 'Active Recall vs Spaced Repetition', href: '/blog/active-recall-vs-spaced-repetition', desc: 'The two most powerful study techniques — and how they complement each other.', tag: 'Study Techniques' },
  { title: 'How to Make Flashcards from Notes', href: '/blog/how-to-make-flashcards-from-notes', desc: 'Three methods, from manual to fully automated AI generation.', tag: 'How-To' },
  { title: 'The Forgetting Curve Explained', href: '/blog/forgetting-curve-explained', desc: 'Why we forget 50% of new information within hours — and how to stop it.', tag: 'Study Science' },
  { title: 'Spaced Repetition for NEET', href: '/blog/spaced-repetition-for-neet', desc: 'Why NEET is the best exam for spaced repetition — and how to use it.', tag: 'NEET Prep' },
  { title: 'Convert NCERT Notes to Flashcards', href: '/blog/convert-ncert-notes-to-flashcards', desc: 'Turn NCERT textbook pages into AI flashcards. Photograph, generate, review.', tag: 'How-To' },
  { title: 'NCERT to Flashcards for NEET', href: '/blog/ncert-to-flashcards-neet', desc: 'Convert every NCERT Biology, Chemistry, Physics chapter into AI flashcards.', tag: 'NEET Prep' },
  { title: 'Active Recall Techniques for NEET', href: '/blog/active-recall-for-neet', desc: 'Active recall techniques specifically tailored for NEET UG preparation.', tag: 'NEET Prep' },
  { title: 'How to Memorize Fast for Exams', href: '/blog/how-to-memorize-fast-for-exams', desc: 'Science-backed methods that work for NEET, JEE, UPSC, and board exams.', tag: 'Study Techniques' },
  { title: 'Turn a Textbook Photo into Flashcards', href: '/blog/textbook-photo-to-flashcards', desc: 'The two-second workflow that replaces manual card creation.', tag: 'How-To' },
  { title: 'UPSC Current Affairs Flashcards', href: '/blog/upsc-current-affairs-flashcards', desc: 'Turn daily current affairs notes into AI-powered flashcards.', tag: 'UPSC Prep' },
  { title: 'JEE Physics Formula Flashcards', href: '/blog/jee-physics-formula-flashcards', desc: 'Lock formulas into long-term memory with AI-generated flashcards.', tag: 'JEE Prep' },
  { title: 'What Is FSRS?', href: '/blog/what-is-fsrs', desc: 'The Free Spaced Repetition Scheduler explained.', tag: 'Study Science' },
  { title: 'FSRS vs SM-2', href: '/blog/fsrs-vs-sm2', desc: 'Why modern flashcard apps are moving from SM-2 to FSRS.', tag: 'Study Science' },
  { title: 'How Many Flashcards Per Day?', href: '/blog/how-many-flashcards-per-day', desc: 'Find your ideal daily flashcard count for NEET, JEE, UPSC & boards.', tag: 'Study Tips' },
  { title: 'Best App for NEET Revision', href: '/blog/best-apps-neet-revision', desc: 'Reviso, czed, FlashGenius, and other NEET revision apps compared.', tag: 'NEET Prep' },
]

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "What Is Spaced Repetition?",
      "url": "https://studywithreviso.in/blog/what-is-spaced-repetition/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Active Recall vs Spaced Repetition",
      "url": "https://studywithreviso.in/blog/active-recall-vs-spaced-repetition/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "How to Make Flashcards from Notes",
      "url": "https://studywithreviso.in/blog/how-to-make-flashcards-from-notes/"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "The Forgetting Curve Explained",
      "url": "https://studywithreviso.in/blog/forgetting-curve-explained/"
    },
    {
      "@type": "ListItem",
      "position": 5,
      "name": "Spaced Repetition for NEET",
      "url": "https://studywithreviso.in/blog/spaced-repetition-for-neet/"
    },
    {
      "@type": "ListItem",
      "position": 6,
      "name": "Convert NCERT Notes to Flashcards",
      "url": "https://studywithreviso.in/blog/convert-ncert-notes-to-flashcards/"
    },
    {
      "@type": "ListItem",
      "position": 7,
      "name": "NCERT to Flashcards for NEET",
      "url": "https://studywithreviso.in/blog/ncert-to-flashcards-neet/"
    },
    {
      "@type": "ListItem",
      "position": 8,
      "name": "Active Recall Techniques for NEET",
      "url": "https://studywithreviso.in/blog/active-recall-for-neet/"
    },
    {
      "@type": "ListItem",
      "position": 9,
      "name": "How to Memorize Fast for Exams",
      "url": "https://studywithreviso.in/blog/how-to-memorize-fast-for-exams/"
    },
    {
      "@type": "ListItem",
      "position": 10,
      "name": "Turn a Textbook Photo into Flashcards",
      "url": "https://studywithreviso.in/blog/textbook-photo-to-flashcards/"
    },
    {
      "@type": "ListItem",
      "position": 11,
      "name": "UPSC Current Affairs Flashcards",
      "url": "https://studywithreviso.in/blog/upsc-current-affairs-flashcards/"
    },
    {
      "@type": "ListItem",
      "position": 12,
      "name": "JEE Physics Formula Flashcards",
      "url": "https://studywithreviso.in/blog/jee-physics-formula-flashcards/"
    },
    {
      "@type": "ListItem",
      "position": 13,
      "name": "What Is FSRS?",
      "url": "https://studywithreviso.in/blog/what-is-fsrs/"
    },
    {
      "@type": "ListItem",
      "position": 14,
      "name": "FSRS vs SM-2",
      "url": "https://studywithreviso.in/blog/fsrs-vs-sm2/"
    },
    {
      "@type": "ListItem",
      "position": 15,
      "name": "How Many Flashcards Per Day?",
      "url": "https://studywithreviso.in/blog/how-many-flashcards-per-day/"
    },
    {
      "@type": "ListItem",
      "position": 16,
      "name": "Best App for NEET Revision",
      "url": "https://studywithreviso.in/blog/best-apps-neet-revision/"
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
      "name": "Blog",
      "item": "https://studywithreviso.in/blog/"
    }
  ]
}

export default function BlogIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
      <SectionLabel>Blog</SectionLabel>
      <SectionHeading>
        Study smarter with flashcard science.
      </SectionHeading>
      <SectionSubtext>
        Guides, strategies, and explainers for NEET, JEE, UPSC, CBSE — and the memory science behind all of them.
      </SectionSubtext>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.href} href={p.href} className="fd-card-shadow flex flex-col gap-3 rounded-[12px] bg-[#f5f5f5] p-6 transition-transform hover:-translate-y-0.5">
            <span className="inline-flex w-fit items-center rounded-[5px] bg-white px-2 py-1 text-[11px] font-medium text-black/60">{p.tag}</span>
            <h2 className="fd-h3 text-[20px] text-black lg:text-[22px]">{p.title}</h2>
            <p className="text-[15px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">{p.desc}</p>
          </Link>
        ))}
      </div>
    </PageSection>
    </>
  )
}
