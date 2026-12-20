# Kiroku (記録)

> A day-by-day Japanese SRS that doesn't teach you anything — it just makes sure the AI that *does* teach you never forgets what it already covered.

**GitHub →** [github.com/late-shine/Kiroku](https://github.com/late-shine/Kiroku) · **Live app →** [usekiroku.vercel.app](https://usekiroku.vercel.app/)

**Status:** Active personal project. The core lessons, quiz, writing practice, photo check, rewards, writing stats, AI check-ins, Friends and cross-device sync are built. The newest photo-check behavior, including the Gemini 4 models added to it in December, is still being observed through normal daily study. Remaining ideas are in the [Roadmap](#roadmap).

![A Kiroku lesson: grammar point, progress ring and the curriculum list](README_images/lesson-overview.png)

If you know a little Japanese: 記録 (*kiroku*) means "record." That wasn't a branding decision — it's just what the app is. (It was called Komorebi, 木漏れ日, until the rebrand on September 30.) It doesn't correct your grammar or grade your speaking. It remembers.

---

## The Story

This didn't start as a plan. It started as a worry.

I'm learning Japanese with ChatGPT, following a 6-part daily lesson structure — the same one Kiroku stores now. I'd already built Astra-chan by this point, and it's good, genuinely — but for the actual day-to-day of being taught by an AI, it worked more like a bonus feature. The real learning was happening in an ordinary, ever-growing ChatGPT conversation.

I was on Day 13 when I got nervous. The conversation had been stretching on for a while, and the thought hit me: what if ChatGPT quietly forgets Day 3's grammar by the time we're on Day 20? Long conversations drift. So I copied out everything I'd learned so far and took it to Grok, just to get a quick `.md` file out of it — somewhere to keep the lessons that wasn't the chat itself.

The plan, at first, was small: keep updating that one markdown file, and paste the whole thing back into ChatGPT every five lessons or so, just to keep it honest about what it had and hadn't taught me.

Then the thought came back, bigger: *"What if I just made this a simple HTML file? Not something big — just enough to replay the quiz in a calm atmosphere?"* Astra-chan already did something close to that. But it didn't have quite this — the exact words, the exact day-by-day shape I was actually using with ChatGPT.

So I asked Claude to build something. Gave it some details. It made me something simple — and honestly, it wasn't very impressive. I already had Astra-chan's feature set in my head, so the bar was higher than it should've been for a first pass.

From there I went to Google AI Studio and rebuilt it with more systems and more ideas. Downloaded that zip, handed it to Lovable, and told it to redesign the whole thing from scratch. It did — simple, a little better. I took that same zip to a second Lovable session and asked for another redesign: better design, transparent glass panels, specific fonts, how the toggles should look.

All of that happened in one day.

This README picks up on day two. That's where Kiroku stopped being a from-scratch build and became a debugging-and-fixing project instead, one phase and one message-limit at a time. It reached GitHub and Vercel on October 4.

## Why This Exists

I'm a CST diploma student from Bangladesh, working toward KOSEN admission and a longer path toward Japan. Astra-chan exists because my friend Ashraful once said, basically in passing, "Claude can add sound effects and stuff it seems." That was the whole spark — I built Astra-chan alone from there. He went and built his own separate Japanese-learning app around the same time, and since then we've just been borrowing ideas off each other's apps, not building them together.

Kiroku is the same kind of solo, accidental thing, just smaller and more selfish in scope: I was actually learning Japanese, today, and got scared the AI teaching me would forget what it had already taught.

Kiroku doesn't try to be a second Astra-chan. It doesn't teach anything. It's the notebook: the thing that remembers what any AI has already covered, writes the next prompt so that AI doesn't repeat itself or skip ahead, and turns whatever comes back into a saved lesson you can quiz and review. The AI is still the teacher. Kiroku just makes sure it doesn't forget.

The difference from Astra-chan, in one line: Astra drills cards. Kiroku feeds the words you keep missing back into your AI's *next lesson*.

---

## What it does

### The loop: build a prompt, learn, paste it back

1. **Build a prompt** in the AI Lesson Studio (the robot button in the header; it's a full page, and it keeps your pasted reply if you leave and come back). Pick the day, a tone (Gentle & Cozy, Strict Sensei, Casual Japanese Friend, Anime / Manga Companion), a JLPT level (N5, N4 or N3), how many vocab words (5, 10 or 15), how many kanji (1, 3 or 5) and grammar points (1, 2 or 3) per day, a lesson focus, romaji on or off, and an optional custom focus.
2. **Paste it into any AI** — ChatGPT, Claude, Gemini, whichever you like. The prompt already carries what you've saved (grammar and kanji in full, vocabulary as Japanese only with repeats removed), so the AI can't repeat itself or assume something you haven't learned. From Day 2 on, the prompt opens by asking the AI to check what you already know and confirm that today's kanji are new and that no grammar point is an empty repeat before it starts teaching.
3. **Paste the reply back.** Kiroku finds the structured block in it, checks it, shows you a preview, and saves it as a new day. Nothing is saved until you confirm.

There are three modes:

- **Learn + Save** (recommended) — the AI teaches a normal, readable lesson, then adds a small block at the end for Kiroku. Paste the whole reply back.
- **Learn only** — just the lesson, no block. Good for follow-up questions before you save anything.
- **Save only** — turns a lesson you already learned into Kiroku's format. You paste the lesson text in first, because a fresh AI chat can't remember it, and the prompt tells the AI to stop and ask rather than invent one.

No account or API key is required for any of this. Manual copy and paste is the permanent default.

**Optional accounts and sync.** Kiroku is local-first, but you can optionally sign in with Google and sync across devices when Firebase is configured. The first sync offers **Merge**, **Use my account's data** or **Use this device's data**; after that, automatic sync runs on app start, when the tab regains focus, when the connection returns and after local changes. **Sync now** and **Choose how to sync…** remain available. Sync includes lessons, completed days, stars and weak-word state, review memory, quiz counters, the 7-day study log, writing records, the writing day log, earned badges, pending and saved check-ins, your name and avatar, and selected display preferences. Writing preferences, check-in reminder settings, the daily review goal and due order, drafts, stamps, accent choice, photo-check counters, the Gemini key, music, active quiz state, voice choice and particle setting stay on the device. Deleting or replacing a day is announced to your other devices, so old state can't sneak back in. Restoring a backup adds to the account; it does not delete account-only days. Unchecking a finished day or removing a star syncs too, so it doesn't come back from another copy.

**Optional Gemini help.** If you add your own Gemini API key, two buttons appear: *Fix with Gemini* repairs a reply that failed the check, and *Save with Gemini* does the Save-only step for you from pasted lesson text. Free-tier models are often busy, so Kiroku tries a chain of six in turn, newest first (45 seconds each), and shows you the trail. As of December 2026 the chain runs Gemini 4 Hydrogen, Gemini Helium, 3.8 Flash and 3.6 Flash, then 3.5 Flash Lite and 3.1 Flash Lite as last resorts, which have a much bigger daily allowance. Google changes these models often (3.7 Flash and 3.5 Flash have already gone), so the list lives in one place, `src/lib/gemini-models.ts`, and a retired model is a one-line fix. The result still goes through the same preview before anything is saved.

### Lessons

Each day has grammar, kanji, vocab, a natural phrase, a pattern and a culture corner — shown across Overview, Grammar, Kanji and Vocab tabs. A day can hold up to 3 grammar points and 5 kanji; when it has several, a row of chips switches between them. There's a furigana toggle, on'yomi and kun'yomi on every kanji, speaker buttons on kanji compounds, grammar examples and the natural phrase, and "Mark done" for finished days. On a phone, a small day stepper sits at the top of the lesson.

You can delete a day or select several and delete them together. Day numbers never shift: delete Day 14 and the list reads 13, 15, the arrows skip the gap, and the stepper says things like "Day 15 · lesson 14 of 16". The dialog tells you that the day's review words go with it. If you rebuild a day that already exists, Kiroku asks first and clears that day's review and mastery records, so old progress can't attach to different words. If you pick a deleted day in the Studio, it warns you that the original lesson can't be recovered without a backup. A new visitor starts empty and sees a welcome panel that explains the loop, not a sample course.

![Kiroku's Lesson Studio for building the next AI lesson](README_images/lesson-studio.png)

### Writing practice

Writing practice is optional and off by default. Turn it on in Profile and a **Write** tab appears. Each page gives you three kanji you can read but cannot yet write, with a short cue for each. Write them on paper from memory, reveal the answers, and mark yourself **right** or **not yet**. Your mark is the only one that counts. A kanji is *carved* once you get it right on two different days; missed ones come back first.

![Kiroku's optional photo check for a handwritten page](README_images/writing-photo-check.png)

If you add your own Gemini key in Profile, you can photograph the page for a second opinion. Ticks show where Gemini read the same answer you marked, and you can still override it. The photo goes to Google through Kiroku's relay for that one check, and Kiroku never keeps it. The photo check has its own, shorter chain of five models (Gemini 4 Hydrogen, Gemini Helium, 3.8 Flash, 3.6 Flash and 3.1 Flash Lite), and only the full models can show a tick: if the answer comes from the Lite model, you see plain text and mark it yourself.

Pages earn a writing rank and badges, a rank stamp (Ink, Moss or Paper), and accent colours that unlock with badges. Once you have saved a page, the Write page also shows seven days of marks and your recent right, photo-checked and by-hand totals.

![Kiroku's writing results and seven-day writing stats](README_images/writing-results.png)

### Quiz and review

A quiz is a **round** — 10 words, 20, or all of them — and it ends with a score, the words you missed and a *Retry missed* button. Pick the scope: This day, All days, a Day range, or **Due today**.

Every answer updates a small record for that word. It's a Leitner system: five boxes, with gaps of 1, 3, 7, 14 and 30 days. A wrong answer steps the word down to about half its box, rounded up (5 → 3, 4 → 2, 3 → 2, 2 → 1), so one slip doesn't erase all your progress. A right answer only moves it up a box if the word was actually due, so quizzing "All days" can't rush words up the ladder. A word in the top box counts as mastered, and your own star ("I already know this") works as a manual override.

**Nothing is due until you say so.** A word enters review when you add it (the + on a word, or *Add this day's words to review* on the Vocab tab), answer it in any quiz, or miss it. A wrong answer says when the word returns ("Stepped back in review — back in 3 days."). Restoring a backup doesn't dump a wall of cards on you. The Quiz tab shows a small badge with what's left of today's goal.

**A calm daily goal.** Pick 10, 20 (the default), 30 or All. A due word answered in any scope counts toward it, and a Due today round never runs past what's left. When you reach the goal with words still waiting, you can stop there or tap *Review 10 more*. The **Order** setting decides what comes first: **Balanced** (the default: two recently due words, then one of the oldest), **Fresh first** or **Oldest first**.

**Backlog piling up?** From 40 due words, *Spread out backlog* moves the extra ones across the next 7 or 14 days without changing their boxes.

**Questions get harder as a word climbs.** Boxes 1–2 ask you to pick the meaning, box 3 asks you to choose the Japanese word, and boxes 4–5 ask you to type the reading in kana (katakana is accepted for hiragana; romaji isn't). A *Question style* row lets you force one style in any scope — "Choose the word" is the way out if you don't have a Japanese keyboard.

**The words you keep missing reach into your next lesson.** A word is brought back only after you've missed it on two separate days in a row (a same-day retry doesn't count, and a right answer on a later day clears it), and only while your last answer on it is no more than 14 days old. When you build the next Learn prompt, up to three such words from earlier days go in, highest miss streak first and then the longest-waiting, as Japanese only. A note asks the AI to use them naturally in the new lesson's examples and phrases, not to teach them again and not to count them as new vocabulary. The spaced repetition happens inside real lessons, which a flashcard deck can't do. Ordinary Leitner review stays in the Quiz, and Save only and repair prompts never get this section.

### AI check-ins

The **AI check-in** text-and-arrow link beside **Build Day N** in AI Lesson Studio opens its own glass-panel screen. It wraps below the heading on narrow phones. If you have no saved lessons, the screen points you to creating/importing a lesson or restoring a backup instead of offering an empty test.

Choose the latest five completed lessons, all completed lessons, or a lesson-number range (up to 20 saved lessons), then **5 or 10 questions**. The prompt uses readable, deduplicated lists of Japanese vocabulary, grammar titles, kanji characters and Japanese expressions — no per-item day metadata, source readings, meanings or explanations. A small question-to-target map preserves lesson references for importing results; saved lesson and check-in data stay unchanged. The AI must ask questions first, keep your latest numbered answer if you revise it, and wait for **SUBMIT in a separate message** before giving a readable review and the result block. If earlier questions or answers are missing from its context, it must ask you to paste them rather than invent a result, then wait for a fresh SUBMIT. Paste the final reply back, preview it, then choose **Save to journal**.

Results live in **Progress → Check-in journal**, with scores, feedback and expandable answers. Later lesson edits or deletions do not rewrite them, and AI scores never change quiz totals, mastery or Friends data. The Studio link can suggest a check-in after five more completed lessons or resume a pending one; reminders can be snoozed or turned off and stay device-only.

### Progress

The Progress tab shows your days, mastered words, answers and word count, plus a **7-day rhythm chart** drawn from a real per-day study log (right and wrong answers, today last; it starts filling from the first answer after it was added, because earlier days can't be reconstructed). Below it, a **Memory block** shows how many words sit in each of the five boxes and when the words in review come due: today, tomorrow, in 2–7 days, later. The word list has a search box and filters (All, Due, Weak, Mastered, Not in review) with counts, and each word shows its box and any Due or Weak mark.

![Kiroku's Progress archive with rhythm and review memory](README_images/progress-archive.png)

### Profile and backup

The avatar button in the header opens your Profile page: a name, an avatar (a Google photo, one of eight kanji glyphs — 記 猫 月 葉 花 星 蛍 苔 — or a picture you upload, shrunk to a tiny square in your browser first), an at-a-glance line (streak, due today, mastered), the account and sync controls, your data, preferences and a danger zone.

**Export** saves `kiroku-backup.json` — versioned (currently v7), with your lessons, progress, writing records, writing day log, earned badges, review records (including the optional miss streak behind targeted reinforcement), study log, and pending and saved check-ins. Check-in questions, answers, scores and feedback are preserved; backup files contain readable answers. The *Restore a backup* buttons elsewhere in the app open your Profile and highlight this section. **Restore** checks the file first, tells you what's in it, and asks before replacing anything; a damaged or too-new file is refused and changes nothing. Older backups from before versions still restore; backups without check-ins restore an empty journal. Writing preferences, check-in reminder settings, the daily review goal and due order, drafts, stamps, accent choice, photo-check counters, music settings, the voice choice, the particle setting and your Gemini key are never in the file. Resetting everything (you type "reset" to confirm) is in the Danger zone.

### Friends

Friends is optional and needs a signed-in account. Trade a 10-character code or an invite link from your Profile page; you can have up to 12 friends, and you can remove or block anyone.

- **Your card:** when sharing is on, accepted friends see your rank, study streak, kanji carved, words mastered, lesson, kanji and vocabulary counts, badges, your last 7 days of quiz answers and writing marks, and the card look you chose. Your uploaded avatar is included unless you opt out.
- **Your look:** the Profile page has a name card you can dress up: ten avatar frames, card borders, small details, a status line (a preset or your own words) and an uploaded banner you crop yourself. Some choices unlock with badges, and a card can carry one gentle, short-lived effect that stays still if your system asks for reduced motion. Friends see the same card.
- **Side by side:** a **Friends** tab appears in the header once you have a friend or a request. Compare a week of study, mastery rings, writing ranks and shared badges with a friend, and send a small cheer (one per friend per day).
- **What stays private:** your email, Google sign-in picture, lesson text, word lists and Gemini key are never shared. Nothing is shared until you save your sharing choice, and you can turn sharing off at any time.

Stats on a card are self-reported, not verified achievements.

### Atmosphere, music and voice

- **Atmosphere:** six background scenes in their own scrolling list (swipe sideways on phones), with a reading-contrast slider, a Slow / Medium / Still setting for the gentle drift, an optional theme cycle that crossfades to the next scene every 24 seconds, and a quiet particle effect per scene — fireflies, falling leaves, mist, pollen, condensation drips and soft bokeh — set to Off, Subtle or Lively. With reduced motion turned on in your system there are no particles at all. These settings are per device. Profile card backgrounds still offer the first four scenes.
- **Music:** a 10-song player in the corner. Every song comes in slowed, normal and sped-up versions, switching speed keeps your place, and shuffle randomizes the speed as well as the song. It has its own volume and loop.
- **Voice:** pick which Japanese voice your browser uses for the Listen buttons, with a short sample when you tap one. The list comes from your browser and operating system, so it differs from device to device.

### Help when you're new

Besides the welcome panel, there are small dismissible tip cards on the Quiz, Progress, Atmosphere and Profile pages and inside the Lesson Studio, and a **?** button in the header that explains the Studio flow any time. "Show tips again" brings them back.

---

## Your data and your key

- **Local-first by default.** Without Firebase configuration, lessons and progress live in your browser's `localStorage`. Clear your browser data and they're gone, so export a backup now and then.
- **Optional Firebase sync.** A signed-in account can sync lessons, progress, review memory, the 7-day study log, writing records, the writing day log, earned badges, pending and saved check-ins, your name and avatar, and selected display preferences between devices. Writing preferences, check-in reminder settings, the daily review goal and due order, drafts, stamps, accent choice, photo-check counters and the Gemini key are not backed up or synced. The Firebase web configuration is public by design; access is protected by `firebase/database.rules.json`, which must be published in the Firebase console.
- **Your Gemini key (optional) stays in your browser.** The app's one server function relays each request to Google and is built not to store or log the key. The key is never part of a backup, and it's never in the code.

## Known limits

- Without a configured, signed-in account, everything is per browser. Sync is not a live realtime feed: another device's changes arrive on app start, tab focus, reconnect, or the next local change.
- Voices depend on what your browser and OS provide, and the selected voice is intentionally per device. Typing readings needs a Japanese keyboard (or switch the Question style to "Choose the word").
- Free-tier Gemini models get busy and have daily limits (on the free tier, about 20 requests a day on the full models and 500 on Flash Lite, as of December 2026); the fallback chain helps but can't promise an answer. Kiroku itself allows three photo checks a day.
- Kiroku doesn't teach, so it can't enforce what the AI teaches. The prompt asks for the level you picked, but an AI can still drift (I once got an N4 kanji in an N5 lesson). Reading the Check section at the top of a reply is the cheap guard.
- The prompt still grows with your history, although known vocabulary is now deduplicated and sent as Japanese only. A very long course can still make a prompt that's awkward to copy on a phone, and there's no chunked or downloadable prompt yet.
- Reinforcement is deliberately small: at most three words, sent as Japanese only (a word with several readings can look ambiguous to the AI), with no rotation or random scheduling yet.
- Rebuilding an older day gives the AI only the lessons before it, not the ones after, so it can repeat something you've since learned.
- The study log began with the 7-day chart, so earlier answers don't appear in it.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | TanStack Start (React 19 + TypeScript), built with Vite 8 |
| Styling | Tailwind CSS v4, shadcn/ui + Radix primitives |
| Validation | Zod |
| Icons | lucide-react |
| Server | Nitro (Vercel preset); one server function relays the optional Gemini calls |
| Storage | Browser localStorage by default; optional Firebase Realtime Database sync |
| AI | Any chat AI by copy and paste; optional Google Gemini, bring-your-own-key |
| Hosting | Vercel, deployed from GitHub |
| Package manager | npm |

---

## How it was built

Same honest answer as Astra-chan: I didn't write the code, and there was no senior-engineer workflow behind any of this at the start. Most of it was "huh, what does this tool even do" followed immediately by using it for something real. The models wrote the code. What stayed with me was deciding what was worth building, using the real app, and noticing what nobody had asked about.

A few of those moments, because they're the actual work:

- **The prompt only asked for JSON.** Early on, the prompt Kiroku generated just asked the AI for a data block. Paste that into ChatGPT and you'd get a file meant for Kiroku, not a lesson you could read. The models built what I'd asked for, and none of them noticed. That became Learn + Save.
- **Save only trusted a chat that didn't exist.** It told the AI to convert "the lessons you wrote above", but a fresh chat has nothing above. That's why Save only now takes the lesson text, and why the prompt tells the AI to stop and ask instead of inventing one. (Given a chat that never taught that day, ChatGPT declined and asked for the text, which is the point.)
- **The quiz had no end.** It repeated the same questions and remembered nothing. No model brought that up; I did. That turned into rounds, per-word memory, Due today and the harder question types.
- **The wall of 130 cards.** The first review mode counted every untouched word as due, so restoring 13 days showed "Due today · 130." I suggested that words should join review only when you add them, which is also what keeps Kiroku from being a second Astra-chan.
- **Tips.** I borrowed the idea from how Google and similar products introduce themselves: small hints you can dismiss. Kiroku is easy if you know the system and confusing if you don't, especially the AI-prompt step.
- **Things only real use finds.** Delete freezing the page, a dropdown that opened as an unreadable white list, and two songs whose "normal" version was named wrong all came from using the running app, not from a clean build.
- **A visual polish pass.** Glass panels, typography, navigation, vocabulary, quiz, welcome and music controls were refined without changing the lesson, review or sync model. The optional Ethereal Theme Cycle gives each scene one gentle zoom cycle before the next 24-second crossfade.
- **A safer startup pass.** Local lessons, progress and music preferences now restore after client mount, while account cleanup waits for a real sign-out. This avoids SSR hydration mismatches, protects local data during startup and keeps Firebase optional when it is not configured.

### How I work with AI

The work is split into numbered phases. Each starts as a written plan with a narrow scope: what to build, which files to touch, what must not change. The plans come first. For the polish pass (Phases 16–21) several models each drafted their own plan — Sonnet 5.5 (Claude), Opus 4.6 (through Google Antigravity), Grok and GPT 6 Sol (through Lovable), among others — and Sonnet 5.5 merged them into the single plan the later phases followed.

A builder AI works from that plan and a standing context file (the rules every new session reads first, because a chat isn't memory but files are), and ends with a handoff note: what changed, what was and wasn't checked, what it left alone. A different AI then verifies the phase against the plan and the code. It can update the plan and context, but it asks me before fixing a bug. I test the result in the running app, with screenshots, before it goes into the real project. None of these documents are part of the app, so they live outside this repo. Until Phase 15 there was no git, so I kept every phase as a zip plus a recovery copy.

Two rules do most of the work. Builders can't claim what they couldn't see: every handoff lists the checks that ran and the ones that didn't. And when a builder does more than the plan says, it has to say so, under "Where I went beyond the plan", so I can undo it.

**A bug, start to finish: deleting Day 14.** While studying I noticed the AI had taught me an N4 kanji in an N5 lesson, so I deleted that day. The day list now read 13, then 15, and clicking 14 opened Day 1's lesson. I reported it like any bug: what I did, what I saw, what I didn't know (would its review words come back? what happens to the progress bar?) and where we were in the plan.

- **The verifier read the code first.** Deleting a day removes its lesson and review words on purpose, and quiz totals stay. The real bug was navigation assuming day numbers never have gaps. It wrote the finding into the plan and changed no code until I said so.
- **A builder fixed it.** Arrows walk the days that exist, a missing day never falls back to Day 1, and the stepper reads "Day 15 · lesson 14 of 16". A 33-case check covers a deleted middle day.
- **The audit found two things I hadn't.** The Studio would rebuild a missing day from only the lessons that remained. Replacing an existing day also left the old words' review state attached to the new ones.
- **Then a call that was mine.** I was worried about making Kiroku complex for new people. I said: fix it properly, extra manual rules are fine, and if it gets too complex I'll plan a simplification later. The fix added a small "replaced day" record to sync, so a replaced day stays replaced on every device, and a warning in the Studio for missing days.
- **One other thing I'd raised was parked on purpose:** keeping the AI to the chosen JLPT level. It was written down so it didn't get lost.

**What the AI can't see: the crossfade that wasn't.** Phase 21, built by Kimi K3, added particles to each background scene and made the images load lighter. Every automated check passed, and the builder said plainly it couldn't see the app. In my browser the old picture vanished and the new one faded in from the plain background. The outgoing image was being remembered one render too late, so it was removed before it could fade. The fix was small, and the check that came with it fails on the old code and passes on the new. A clean build can't tell you the screen looks right.

### Timeline

Dates up to Oct 28 come from my local handoff notes. Later ones come from the Git history, so they show the day a phase was pushed to GitHub.

| Date | What landed |
|---|---|
| First days | Music player (Phase 1), AI Lesson Studio (2), day-scoped quiz and furigana (3a) |
| Sept 27 | The teach-then-save prompt with its three modes (3b) |
| Sept 28 | Gemini smart import with a fallback chain (3c) |
| Sept 28–29 | Delete a day, multi-select delete and reset (3d) |
| Sept 29 | Repo cleanup; shuffle that randomizes speed, quiz day ranges, more songs (5, 6) |
| Sept 30 | Rebrand to Kiroku, the welcome screen, the voice picker (4, 11a, 8) |
| Oct 1 | Tip cards, the Astra-chan link, versioned and validated backup (11b, 12, 13) |
| Oct 2 | Quiz rounds (14a) |
| Oct 3 | Review memory, calm intake, review words in the prompt, harder questions (14b–14d) |
| Oct 4 | Left Lovable; moved to GitHub and Vercel (15) |
| Oct 4–6 | Google sign-in, manual sync, then automatic cross-device sync (9a–9c) |
| Oct 7 | Visual polish (glass panels, typography, navigation), the 24-second ethereal theme cycle, and hydration/account cleanup fixes |
| Oct 10 | The merged polish plan for Phases 16–21 |
| Oct 11 | Styling foundation; steadier phone background, music-pill clearance and scroll locking (16a, 16b) |
| Oct 12 | "Added to review" feedback and speaker buttons, settings that stick, 44 px touch targets, several kanji and grammar points per day with the Check prompt (16c–16e, 17) |
| Oct 13–14 | The per-day study log and the real 7-day chart (18a, 18b) |
| Oct 15 | Profile page with a synced name and avatar, then picture upload (19a) |
| Oct 16 | The deleted-day navigation fix |
| Oct 17 | Studio warning for missing days, safe day replacement on one device and across devices, the Progress Memory block and word filters (19b) |
| Oct 18 | The Lesson Studio as a page, scene particles and lighter image loading, the crossfade fix (20, 21, 21a) |
| Oct 25–28 | Prompt history made lighter (Japanese-only, deduplicated known vocabulary); the old due-review block replaced by targeted reinforcement of up to three recently, repeatedly missed words |
| Oct 30–Nov 3 | Optional Writing practice: three-kanji pages with the carve rule, the Gemini photo check, ranks and badges, rank stamps, accent colours, seven-day writing stats and writing sync (Q1–Q10) |
| Nov 5–6 | Friends: codes and requests, shared cards, the dressable name card (frames, status, uploaded banner, gentle effects), the Friends tab with side-by-side comparison, and cheers (F1–F6) |
| Nov 14 | Friends screens updated: add-friend drawer, tabs, comparison and cheers |
| Nov 18 | AI check-ins and the check-in journal, with sync schema 4 |
| Nov 20 | Two more background images (fallen leaves, orchid conservatory) and an update to the scene particles |
| Nov 22–23 | Calm review pacing (daily goal, due order, backlog spreading), the gentler step-down after a wrong answer, and fixes across the quiz, word list and welcome screens |
| Dec 4 | Sync fix: unchecking a finished day or removing a star now stays that way on every device |
| Dec 18 | The Profile card effects expanded; README refreshed and the check scripts moved out of the repository |
| Dec 20 | Gemini model lists refreshed for the Gemini 4 models: a text chain of six and a photo-check chain of five |

### AI tools used

| Tool | Role |
|---|---|
| **ChatGPT** | My actual Japanese tutor, and one of the AIs I run Kiroku's prompts through |
| **Grok** | The very first `.md` export — the idea that started all of this. Later one of the planners for the polish pass, and the builder of the deleted-day navigation fix |
| **Claude** | Built the first rough version; since then a builder and verifier in separate sessions per phase because of daily message limits. Sonnet 5.5 drafted one of the polish plans and merged all of them into the current plan, and in December refreshed the Gemini model lists and this README |
| **Kimi K3** | Builder for Phases 20 and 21 (the Studio as a page, scene particles and lighter image loading) and for the 21a crossfade fix |
| **Google AI Studio + Gemini** | Rebuilt the first version with more features and structure; Gemini is also the optional API behind Fix / Save with Gemini |
| **OpenAI Codex (GPT-5)** | Independent verifier: compared phase changes with the project context and handoffs, reviewed diffs, and ran targeted typecheck, lint and production-build checks before changes were applied |
| **Google Antigravity (Opus 4.6)** | Drafted one of the plans that were merged into the polish plan |
| **Lovable** | Two full redesigns — the second one is the current visual style. GPT 6 Sol, through Lovable, drafted one of the polish plans. Kiroku no longer depends on it. |

---

## Run it locally

Needs Node 20.19+ or 22.12+ (what Vite 8 asks for).

```bash
git clone https://github.com/late-shine/Kiroku.git
cd Kiroku
npm install
npm run dev        # http://localhost:8080
```

The app works without a `.env` file and stays local-only when Firebase is not configured. To enable optional Google accounts and cross-device sync locally, copy `.env.example` to `.env` and fill in these six public Firebase web-config values:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_DATABASE_URL=
```

In Firebase, enable Google sign-in, create or enable Realtime Database, and publish the repository's `firebase/database.rules.json` under Realtime Database → Rules. Add `localhost` and the deployed site domain to Authentication → Settings → Authorized domains. Restart the dev server after changing `.env`. The Account UI stays hidden when the Firebase configuration is missing. The Gemini key remains optional and is entered in the app.

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run format`.

### Checks

The checks available in a clean clone are:

```bash
npx tsc --noEmit -p tsconfig.json
npm run build
npm run lint
```

The planning documents, the handoff notes and the small check scripts that go with each phase are working files kept outside this repository, so they are not in a normal clone. Most of the checks are plain `tsx` scripts over the pure logic (sync and the Firebase rules shape, backup, the quiz, the prompt, day navigation and replacement, the study log), and a few UI checks run under Vitest and jsdom with temporary packages. None of them can see the app, which is why I still test every phase in the running one.

`npm run lint` currently reports no errors and a few warnings, mostly React hook dependency notes. The source is formatted with Prettier.

## Deploy

Push to GitHub and connect the repo to Vercel. `npm run build` uses Nitro's `vercel` preset, which writes the whole Vercel output itself, so there's no `vercel.json`. The Gemini relay runs as a Vercel Function; its worst case, six models in a row, is about 270 seconds (the photo check's chain of five is about 225), and Vercel's Hobby plan allows 300.

For accounts and sync, add the same six `VITE_FIREBASE_*` variables from `.env.example` to the Vercel project's Environment Variables (Production, and Preview if wanted) before redeploying; Vite bakes them into the client build. Add the production domain to Firebase Authentication's authorized domains and publish the current `firebase/database.rules.json` in Realtime Database → Rules. Random Vercel preview URLs are not automatically authorized for Google sign-in. When a release changes `firebase/database.rules.json`, publish the new rules before any device runs the new build, then hard-refresh open tabs so an old cached one can't sync without the new fields. Targeted reinforcement is such a release: it adds the optional `memory/$id/streak` field and raises the sync schema to 2, so publish the current rules first. An older cached tab then refuses to sync until it's reloaded, rather than silently dropping the streaks.

Writing sync is another rules-changing release: it adds `progress/writing`, `progress/writingLog` and `progress/badges` and raises the sync schema to 3. Older cached tabs refuse to sync until reloaded rather than silently dropping writing history.

**AI check-ins require the current rules too:** they add private `progress/checkins` and raise the sync schema to **4**. Publish the updated rules before releasing this build; older rules reject uploads containing check-ins. Older cached clients refuse schema 4 rather than dropping the journal. Sync uses conditional writes so concurrent devices re-read and merge instead of overwriting each other's changes.

**Friends is a rules-changing release too.** It adds a `friends` tree (codes, requests, links, settings, cards, photos, banners and cheers) next to `users`, and later Friends updates tightened those rules. Publish the complete current `firebase/database.rules.json` before the app that uses it, then refresh any older open tabs.

Vercel refuses to build versions of TanStack Start that have a known security advisory. Phase 15 hit exactly that. The fix is to upgrade `@tanstack/react-start`, `@tanstack/react-router` and `@tanstack/router-plugin` together, then re-run the checks.

---

## Roadmap

- [x] AI Lesson Studio with three prompt modes and a day-aware prompt
- [x] Optional Gemini repair and Save-only automation with a fallback chain
- [x] Delete days (single and multi-select) and full reset
- [x] Welcome screen, tip cards and a help button
- [x] Versioned, validated backup and restore
- [x] Quiz rounds, per-word Leitner memory, Due today, calm intake
- [x] Targeted reinforcement: up to three recently, repeatedly missed words carried naturally into the next Learn prompt
- [x] Harder question types as a word moves up
- [x] Music player, voice picker, atmosphere
- [x] Leave Lovable; GitHub and Vercel
- [x] AI check-ins: lesson ranges, question-first prompts, gentle reminders and a backed-up, privately synced journal
- [x] Calm review pacing: daily goal, due order and backlog spreading
- [x] Friends: invite codes, shared cards with a dressable card look, side-by-side comparison and cheers
- [ ] Built-in quiz beyond vocabulary — kanji, grammar points and phrases
- [x] Atmosphere: optional 24-second automatic theme cycling
- [x] Atmosphere: a few gentle particles, one effect per scene
- [ ] A friendlier guided tour for the Lesson Studio (Next / Skip all)
- [x] Accounts: Google sign-in and automatic cross-device sync
- [x] Several kanji and grammar points per day, with a Check step at the top of the prompt
- [x] A real 7-day study chart and a Memory block with word filters in Progress
- [x] Profile page with a synced name, avatar and uploaded picture
- [x] Optional paper-based Writing practice with photo check, ranks, badges and writing stats
- [x] Writing records, writing log and earned badges synced across devices
- [x] Safe day deletion and replacement, on one device and across devices
- [x] The Lesson Studio as a full page
- [ ] Prompt that keeps the AI to the chosen JLPT level and says so when that level is already covered
- [ ] Downloadable or chunked prompts for very long histories
- [ ] A bridge between Kiroku and Astra-chan, so each can suggest the other

---

## Credits

- **Fonts:** Libre Baskerville and IBM Plex Sans, via Google Fonts.
- **Built on:** TanStack Start, React, Tailwind CSS, shadcn/ui, Radix, Zod, lucide-react and Firebase (Auth and Realtime Database).
- **Backgrounds:** AI-generated images, plus a couple from Pinterest that came with no artist credit. Swap in your own under `src/assets/images/`.
- **Also by me:** [Astra-chan](https://astra-kanji-tutor.vercel.app) ([GitHub](https://github.com/late-shine/astra-chan-app)), the other Japanese-learning app. Kiroku links to it from the bottom of the Atmosphere tab.

## Built By

**Shahriya** — CST Diploma student, Bangladesh. Building this while actually using it, one day of Japanese at a time.


