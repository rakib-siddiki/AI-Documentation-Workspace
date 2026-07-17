# 12 — Quiz UI — Question Flow, Score Screen, Attempt History

## What to build

Build the quiz experience at `app/(dashboard)/quiz/[topicId]`. Users can take a freshly generated quiz on any MCP topic, see their score with correct/incorrect breakdowns, and review past attempt history.

**Topic selection entry point:** The progress dashboard (issue #10) and the main quiz index page `app/(dashboard)/quiz` link to each topic's quiz page. "Building an MCP Server" and "Building an MCP Client" are listed first.

**Quiz start screen:** A `Card` showing the topic name, a short description, best past score (from attempt history), and a "Start Quiz" `Button`. If no chunks exist for the topic yet (quiz generation would fail), show an informational `Alert`.

**Question flow:** After "Start Quiz" calls `POST /quiz/:topicId/generate`:
- Display one question at a time inside a `Card`
- A `Progress` bar at the top shows current question number (e.g., "Question 3 of 5")
- Four answer options rendered as a `RadioGroup` with `RadioGroupItem` for each option
- A "Next" `Button` (disabled until an option is selected) advances to the next question
- No going back — forward-only navigation
- All selected answers are held in local state until the final submit

**Score screen:** After submitting answers to `POST /quiz/:topicId/attempt`:
- Show total score prominently (e.g., "4 / 5")
- List all 5 questions with the user's answer highlighted: green `Badge` for correct, red `Badge` for incorrect
- Show the `explanation` for each question below the options
- Two action buttons: "Retake Quiz" (calls generate again) and "Back to Progress"

**Attempt history:** A collapsible `Accordion` section below the score screen (or accessible via a tab) lists past attempts: date, score, `Badge` for pass/fail threshold (≥ 80% = pass). Uses `GET /quiz/:topicId/attempts`.

**Loading states:** `Skeleton` for the start card while fetching attempt history; a `Spinner` inside the "Start Quiz" button while generation is in progress.

## Acceptance criteria

- [ ] Quiz index page lists all topics; "Building an MCP Server" and "Building an MCP Client" appear first
- [ ] "Start Quiz" button calls generate and transitions to the question flow
- [ ] `Progress` bar correctly reflects current question position
- [ ] `RadioGroup` options are rendered; Next button is disabled until one is selected
- [ ] All 5 questions can be answered and submitted
- [ ] Score screen shows correct/incorrect per question with explanations and color-coded `Badge`
- [ ] "Retake Quiz" on the score screen generates a fresh set of questions
- [ ] Past attempt history is shown in the `Accordion`, newest first
- [ ] `Skeleton` and `Spinner` loading states are present at appropriate points
- [ ] An `Alert` is shown if quiz generation fails or no chunks exist for the topic
- [ ] UI renders correctly in light and dark mode

## Blocked by

- `02-supabase-auth.md`
- `11-quiz-api.md`

## Status
Pending
