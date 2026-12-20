# Usage guide

learnthai ("Thai Tone Snap") has two games. No account or login is
needed; scores are kept in the browser session only and reset on
reload.

| Route | Game |
| --- | --- |
| `/` | Landing page, links to Thai Tone Snap |
| `/game/snap` | Thai Tone Snap — guess the tone of a syllable |
| `/game` | Thai Diphthongs Matching Game — match symbols to pronunciations |

Pronunciation audio is streamed from an external Thai text-to-speech
service (`tts.cuddle.bar`), so audio needs an internet connection.

## Thai Tone Snap (`/game/snap`)

Goal: work out the tone of a Thai syllable from its spelling — initial
consonant class, vowel length, ending type and any tone mark.

1. **Select a lesson** from the dropdown. Lessons come from the
   database (seed data: "Tone Basics", "Consonant Classes"). Nothing is
   shown until a lesson is chosen.
2. A random syllable from that lesson appears in large type, with the
   word it belongs to underneath ("From: …") when it is part of a word.
3. Tap **▶️** to hear the syllable pronounced.
4. Optionally tap **Show Hint** to reveal the ingredients, e.g.
   "Low class consonant + long vowel + live ending = ? tone".
5. **Select the tone**: Mid, Low, High, Falling or Rising.
6. Tap **Check Answer**. You get immediate feedback — "Correct!" or
   "Incorrect. The correct tone is …".
7. Tap **Next** for another random syllable from the same lesson.
   Change the lesson in the dropdown at any time.

The score banner shows **Correct: X/Y** for the current session. It is
not saved to the database.

### Tone rules reference

The hamburger menu (top left) opens a **Tone Rules** drawer:

- A syllable is **live** if it ends with a vowel or a sonorant
  (ม น ง ว ย); **dead** if it ends with a stop (ก ด บ) or has a short
  vowel with no ending.
- Summary rules as shown in the app:
  - Mid-class: live = mid; dead + short vowel = low; dead + long
    vowel = mid.
  - Low-class: live = mid; dead + short = high; dead + long = falling.
  - High-class: live = rising; dead = low.
- A table cross-references consonant class against vowel/ending type
  and the tone marks Mai Tho (ไม้โท), Mai Chattawa (ไม้จัตวา) and
  Mai Tri (ไม้ตรี), using tone contour symbols (`–` mid, `\` low,
  `/` rising, `^` falling, `v` rising–falling shape as drawn).

## Diphthongs Matching Game (`/game`)

Goal: pair each Thai symbol card with its pronunciation card.

1. On the home screen, **select a set** (sets and items come from the
   database `set` / `item` tables).
2. Two shuffled rows of face-down cards appear: Thai **symbol** cards
   on top, **pronunciation** cards (romanisation + IPA, with a
   short/long length indicator) below.
3. Flip a **symbol card first** — flipping a pronunciation card first
   is rejected with "Please flip a Thai alphabet card first!". Flipping
   a card also plays audio of its example word.
4. Flip a pronunciation card. If the pronunciations match, both cards
   stay face up, you hear the symbol pronounced, and feedback shows the
   match with example words, translations, emoji and the mnemonic.
   If not, "Try again!" is shown and both cards flip back after a
   second.
5. Progress is shown as **Matches found: X/Y**. Matching every pair
   shows "Congratulations! You found all matches."
6. **Try Again** reshuffles the same set; **Back to Home** returns to
   set selection.

### Study mode

The home screen's **Study Mode** button lists items as
`symbol - pronunciation/IPA, mnemonic (e.g. example - translation) emoji`
with a **Play** button per item for pronunciation audio. Note: the list
shows the currently selected set, so start a set first, go back home,
then open Study Mode — opening it before selecting a set shows an
empty list.

## Troubleshooting

- **"Loading lessons…" / empty lesson dropdown, or "No syllables in
  this lesson"** — the database is unreachable or unseeded. Check
  `DATABASE_URL`, run migrations and `node prisma/seed.mjs`
  (see [README](../README.md#quick-start); seeding resets the lesson
  tables).
- **Matching game shows "No data available" / no sets** — the
  `set` / `item` / `example` tables are empty; they are populated from
  the SQL dumps, not by `seed.mjs`.
- **No audio** — pronunciation is fetched from `tts.cuddle.bar`;
  check internet access and browser autoplay permissions.
- **Dev URLs 404** — in development the app is served under the
  `/absproxy/3233` base path (see
  [technical docs](technical.md#environment-variables)).
