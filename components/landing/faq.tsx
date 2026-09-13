"use client"

import { useState } from "react"
import { FlowdeskSection, SectionHeader } from "./flowdesk-ui"

const items = [
  {
    q: "What is Reviso?",
    a: "Reviso is an AI-powered flashcard learning app that turns your notes and images into smart flashcards. It uses spaced repetition to help you retain information longer and study more efficiently.",
  },
  {
    q: "Is Reviso free?",
    a: "Yes! Reviso is completely free. You get 50 credits every day that refresh after 24 hours, full spaced repetition system, and Android access. The free plan includes ads.",
  },
  {
    q: "How does spaced repetition work?",
    a: "Reviso uses the FSRS (Free Spaced Repetition Scheduler) algorithm — the same science-backed system used by Anki. Cards resurface right before you would forget them, maximizing memory retention while minimizing study time.",
  },
  {
    q: "Can I import cards from Anki?",
    a: "Reviso is built on the same FSRS algorithm as Anki, making it fully compatible with Anki's scheduling system. Support for direct .apkg import is coming soon.",
  },
  {
    q: "What happens to my data?",
    a: "Your study data is stored locally on your device by default. You can sign in with Google to save your credit balance and ad-free status to your account. We never sell your data or use your study content to train AI models.",
  },
  {
    q: "Does Reviso work offline?",
    a: "Core review functionality works offline. AI features like card generation and answer scoring require an internet connection. Your study data is stored on your device.",
  },
  {
    q: "What platforms are supported?",
    a: "Reviso is available on Android.",
  },
  {
    q: "How does Reviso generate flashcards from images?",
    a: "Reviso uses AI vision technology to analyze photos of textbooks, handwritten notes, or lecture slides. It extracts key concepts and automatically generates question-answer pairs. You can preview, edit, and select which cards to save before adding them to your study deck.",
  },
  {
    q: "How does the AI answer scoring work?",
    a: "When reviewing flashcards, just type your answer and Reviso AI automatically scores it and converts it into a spaced repetition rating — no self-grading required.",
  },
  {
    q: "What makes Reviso different from other flashcard apps?",
    a: "Unlike traditional flashcard apps, Reviso uses AI to auto-generate cards from your study materials and auto-score your written answers. It combines an Anki-compatible spaced repetition algorithm with modern features like image scanning, progress heatmaps, daily goal tracking — all in one app.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <FlowdeskSection id="faq">
      <SectionHeader
        eyebrow="FAQ"
        title="Questions? Answers."
        sub="Can't find your answer? Reach out to us."
      />

      <div className="mx-auto mt-12 flex max-w-[640px] flex-col gap-3">
        {items.map((item, i) => {
          const open = openIndex === i
          return (
            <div key={i} className="rounded-[12px] bg-[#f5f5f5]">
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <h3 className="text-[16px] font-medium tracking-[-0.01em] text-black">{item.q}</h3>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black text-white">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
                    <path d="M6 1.5V10.5M1.5 6H10.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96" : "max-h-0"}`}>
                <p className="px-5 pb-5 text-[15px] font-normal leading-[1.6em] text-[rgba(0,0,0,0.6)]">
                  {item.a}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </FlowdeskSection>
  )
}
