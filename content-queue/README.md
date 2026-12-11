# Content Queue — Sunday Approval

The Mon/Tue 11 AM publisher routine only publishes items in `approved.json` whose status is `"approved"`.

## How to add a post for next week
1. Add an item to `posts` in `approved.json` with `"status": "draft"`.
2. Sunday evening: review it, change status to `"approved"`.
3. Monday 11 AM publishes the first approved item, Tuesday 11 AM the next one. After publishing, the routine marks them `"published"`.

## Example item

```json
{
  "slug": "neet-biology-diagrams-revision",
  "title": "NEET Biology Diagrams Revision — NCERT Flashcards",
  "metaDescription": "Revise NEET Biology diagrams from NCERT with AI flashcards and FSRS spaced repetition. Free for NEET aspirants.",
  "exam": "NEET",
  "targetKeyword": "neet biology diagrams revision",
  "outline": ["Why diagrams carry marks", "High-weight diagram chapters", "How to turn a diagram page into flashcards", "7-day diagram revision plan"],
  "internalLinks": ["/for/neet-flashcards", "/blog/convert-ncert-notes-to-flashcards"],
  "status": "draft"
}
```

**Empty queue = nothing publishes.** The routine stops safely and reports instead of inventing a topic.
