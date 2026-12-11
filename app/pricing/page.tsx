import type { Metadata } from 'next'
import { PageSection, SectionLabel, SectionHeading } from '@/components/page-section'

export const metadata: Metadata = {
  title: 'Pricing — Reviso Is Free | 50 AI Credits Daily',
  description: 'Reviso is free forever. 50 AI generation credits daily, unlimited manual review, ad-supported. No paid tier, no credit card required.',
  openGraph: {
    type: 'website',
    url: '/pricing/',
    images: [{ url: '/reviso-homescreen-mockup-og.jpg', width: 853, height: 1844, alt: 'Reviso AI flashcard app' }],
    title: 'Pricing — Reviso Is Free',
    description: '50 free AI credits daily. No paid tier. No credit card.',
  },
  alternates: {
    canonical: '/pricing/'
  },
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
      "name": "Pricing",
      "item": "https://studywithreviso.in/pricing/"
    }
  ]
}

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageSection>
      <SectionLabel>Pricing</SectionLabel>
      <SectionHeading>
        Free forever. No paid tier. No credit card.
      </SectionHeading>
      <p className="mt-4 max-w-2xl text-[17px] font-normal leading-[1.5em] text-[rgba(0,0,0,0.55)]">
        Reviso is genuinely free. There is no premium subscription, no pro tier, and no trial period.
        The app is supported by ads. Every student — whether preparing for NEET, JEE, UPSC, or boards —
        gets the same full feature set at no cost.
      </p>

      <div className="mt-14 mx-auto max-w-[400px]">
        <div className="fd-card-shadow rounded-[16px] bg-[#f5f5f5] p-7">
          <div className="flex items-baseline gap-2">
            <span className="text-[40px] font-medium tracking-[-0.04em] text-black">₹0</span>
            <span className="text-[14px] font-medium text-black/60">/ month</span>
          </div>
          <p className="mt-2 text-[15px] font-medium text-black">Free forever plan</p>

          <ul className="mt-8 space-y-3.5">
            {[
              '50 AI generation credits every day (refresh every 24h)',
              'Unlimited manual card review',
              'FSRS spaced repetition algorithm',
              'Photo-to-flashcard scanning (vision AI)',
              'AI answer scoring during review',
              'Study progress analytics & heatmaps',
              'Daily goal tracking (Casual to Intense)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-black">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#efefef]">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.2L4.2 7.4L8 3" stroke="black" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-[12px] bg-white p-4">
            <p className="text-[14px] leading-[1.6em] text-[rgba(0,0,0,0.6)]">
              <strong className="text-black">What happens when credits run out?</strong> You can still review cards manually —
              just rate each card with Again/Hard/Good/Easy instead of using the AI scoring feature.
              Manual review is unlimited and always free.
            </p>
          </div>

          <a
            href="https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo"
            target="_blank"
            rel="noopener noreferrer"
            className="fd-btn-black mt-8 flex w-full items-center justify-center rounded-[60px] px-6 py-3 text-[16px] font-semibold text-white"
          >
            Download Free
          </a>
        </div>
      </div>
    </PageSection>
    </>
  )
}
