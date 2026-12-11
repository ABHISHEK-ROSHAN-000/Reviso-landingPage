# Weekly Blog Publisher — Single Routine

One routine publishes all blog posts for studywithreviso.in.

## Schedule
- **Monday 11:00 AM Asia/Kolkata** — publish next approved post (Slot 1)
- **Tuesday 11:00 AM Asia/Kolkata** — publish next approved post (Slot 2)
- **Sunday evening (human step)** — owner reviews drafts/topics and sets queue items to `"status": "approved"`. Nothing publishes without this.

## Content queue
File: `content-queue/approved.json` — ordered list. The first item with `"status": "approved"` is next to publish.
Each run publishes **exactly one** post, then marks it `"status": "published"` with its URL and date in the same commit.

Queue item format (see `content-queue/README.md` for an example):
- `slug` (kebab-case, no spaces), `title`, `metaDescription`
- `exam` (NEET / JEE / UPSC / CBSE / Study Science)
- `targetKeyword`, `outline` (list of section headings)
- `internalLinks` (paths to link inside the post)

## Publish steps (every run, in order)
1. **Safety check:** `git status` in `D:\flutter_apps\Reviso-landingPage`. If there are unrelated uncommitted changes, STOP and report. Never touch `public/privacy.html`, `public/terms.html`, `public/delete-account.html`.
2. **Queue check:** Load `content-queue/approved.json`. Take the first `"approved"` item. If none, STOP and report "no approved post queued" — never invent a topic.
3. **Create page:** `app/blog/<slug>/page.tsx` following the existing blog pattern:
   - `Metadata`: title, description, openGraph (type `article`, url, og jpg image), canonical `/blog/<slug>/`
   - Inline JSON-LD: `Article` (headline, description, author/publisher Organization with `https://studywithreviso.in/Logo-black.webp`, `datePublished` = publish date, `dateModified` = publish date, mainEntityOfPage) + `BreadcrumbList`. Add `FAQPage` schema only if the post has a visible FAQ section, copying Q&A exactly.
   - Body: `PageSection` + `SectionLabel` (`Blog / <Category>`), `h1`, short intro, content in `max-w-3xl` block, `h2` sections from outline.
   - Internal links: link to the exam pillar (`/for/neet-flashcards`, `/for/jee-flashcards`, `/for/upsc-flashcards`, or `/features/...`) plus 1–2 related blogs. Use existing `Link` underline style.
   - CTA at end: Play Store link with UTM: `https://play.google.com/store/apps/details?id=com.reviso.app&utm_source=website&utm_medium=organic&utm_campaign=seo`
   - Honest content only. No invented competitor prices/features. No guarantees of rank/score.
4. **Wire it up:** Add the post to the `posts` array at the top of `app/blog/page.tsx` (title, href without trailing slash, desc, tag). Add its route line to `app/sitemap.ts` (priority 0.6, monthly, lastModified = publish date).
5. **Build gate:** Run `npm run build`. If it fails, STOP, report the error, do not push.
6. **Commit only this post’s files:** new page, `app/blog/page.tsx`, `app/sitemap.ts`, `content-queue/approved.json`. Message: `Publish blog: <slug>`.
7. **Push:** `git push origin main` (triggers GitHub Pages deploy automatically).
8. **Live verify:** Poll `https://studywithreviso.in/blog/<slug>/` every 15s up to 5 minutes until HTTP 200 and the title is present.
9. **Mark queue:** Set the item to `"status": "published"`, add `publishedUrl` and `publishedDate`, include this change in the same commit if live-verify happened before commit — otherwise make a tiny follow-up commit `Mark blog published: <slug>` and push.
10. **Report** in the session: published URL, commit hash, live status, and a reminder for the owner: (a) Request Indexing for this URL in Google Search Console (manual click), (b) post the matching Short/Reel on YouTube/Instagram today.

## Hard rules
- Never publish if queue is empty or item is not `"approved"`.
- Never publish more than one post per run.
- Never touch privacy/terms/delete-account files.
- Never push a failing build.
- Never commit unrelated working-tree changes.
