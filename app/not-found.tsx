import Link from "next/link"

const jokes = [
  "This page must've been sitting at the back of the class.",
  "Guess this URL didn't make it into long-term memory.",
  "Even this page forgot to exist. Classic forgetting curve.",
  "404: Active recall failed. Try again later?",
  "This page is like last month's revision — completely gone.",
]

export default function NotFound() {
  const joke = jokes[Math.floor(Math.random() * jokes.length)]

  return (
    <div className="bg-white px-5 py-[80px] sm:px-8 lg:px-9 lg:py-[100px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid overflow-hidden rounded-[24px] bg-black p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
          <div className="flex flex-col items-start justify-center">
            <span className="inline-flex items-center rounded-[8px] bg-white/10 px-4 py-1 text-[14px] font-medium tracking-[-0.02em] text-white">
              404
            </span>
            <h1 className="fd-h2 mt-5 max-w-[420px] text-left text-[36px] text-white sm:text-[48px] lg:text-[56px]">
              Page overload.
            </h1>
            <p className="mt-5 max-w-[380px] text-left text-[15px] font-normal italic leading-[1.55em] text-[#a2a2a2]">
              &ldquo;{joke}&rdquo;
            </p>
            <p className="mt-3 max-w-[380px] text-left text-[15px] font-normal leading-[1.55em] text-[#a2a2a2]">
              The URL you typed didn&apos;t pass the active recall test.
              Maybe it was never encoded — or it got a &quot;Again&quot; rating
              and drifted into the ether.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/"
                className="fd-btn-light inline-flex items-center rounded-[60px] bg-white px-6 py-2.5 text-[16px] font-semibold text-black"
              >
                Start fresh
              </Link>
              <Link
                href="/for/neet-flashcards"
                className="inline-flex items-center rounded-[60px] border border-white/15 bg-white/5 px-6 py-2.5 text-[16px] font-medium text-white transition hover:bg-white/10"
              >
                NEET flashcards
              </Link>
              <Link
                href="/for/jee-flashcards"
                className="inline-flex items-center rounded-[60px] border border-white/15 bg-white/5 px-6 py-2.5 text-[16px] font-medium text-white transition hover:bg-white/10"
              >
                JEE flashcards
              </Link>
              <Link
                href="/for/upsc-flashcards"
                className="inline-flex items-center rounded-[60px] border border-white/15 bg-white/5 px-6 py-2.5 text-[16px] font-medium text-white transition hover:bg-white/10"
              >
                UPSC flashcards
              </Link>
            </div>
          </div>
          <div className="relative hidden items-end justify-center overflow-hidden pt-10 lg:flex">
            <div className="rounded-t-[32px] border-[6px] border-b-0 border-[#2a2a2e] bg-[#18171c] px-10 py-12 text-center">
              <p className="fd-h2 text-[64px] text-white">404</p>
              <p className="mt-2 text-[15px] text-[#a2a2a2]">Card not found in this deck.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
