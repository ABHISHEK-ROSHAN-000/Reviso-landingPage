import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://studywithreviso.in'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/for/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/for/neet-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/for/jee-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/for/upsc-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/features/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/features/ai-flashcard-generator/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/features/photo-to-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/features/ai-answer-scoring/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/features/spaced-repetition-fsrs/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/pricing/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/faq/`, lastModified: new Date('2026-07-26'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/compare/reviso-vs-anki/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/compare/reviso-vs-czed/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/blog/`, lastModified: new Date('2026-12-11'), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/blog/what-is-spaced-repetition/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/active-recall-vs-spaced-repetition/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/how-to-make-flashcards-from-notes/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/forgetting-curve-explained/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/spaced-repetition-for-neet/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/convert-ncert-notes-to-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/ncert-to-flashcards-neet/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/textbook-photo-to-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/active-recall-for-neet/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/how-to-memorize-fast-for-exams/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/upsc-current-affairs-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/jee-physics-formula-flashcards/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/what-is-fsrs/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/fsrs-vs-sm2/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/how-many-flashcards-per-day/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/blog/best-apps-neet-revision/`, lastModified: new Date('2026-12-11'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy.html`, lastModified: new Date('2026-08-21'), changeFrequency: 'monthly', priority: 0.1 },
    { url: `${SITE_URL}/terms.html`, lastModified: new Date('2026-08-21'), changeFrequency: 'monthly', priority: 0.1 },
    { url: `${SITE_URL}/delete-account.html`, lastModified: new Date('2026-08-21'), changeFrequency: 'monthly', priority: 0.1 },
  ]
}
