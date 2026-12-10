# Cram Mode

A fun, comprehensive exam reviewer for five subjects, built as a single static website with no dependencies.

**Live site:** https://vanicleef.github.io/cram-mode/

**Subjects:** Oracle II (Database Management Systems), EAPP (Outlining / Critical Writing / Concept Paper), PE (Camping / Outdoor Recreational Skills), Oracle III (Introduction to MySQL), Oracle IV (PHP Programming).

## Open it

Double-click `index.html` (or open it in any modern browser). It works offline from `file://` - no server, no install, no internet needed.

## What's inside

- **Learn tab per subject** - condensed notes from the class materials plus a flip-card deck of key terms.
- **Practice tab per subject** - all questions in random order with instant feedback and an explanation after every answer.
- **Smart Study (EAPP & PE)** - every practice round also generates 12 brand-new questions from the key terms and the PE packing list, so there is always something fresh to answer.
- **Missed-question drill** - after a round, practice only the questions you got wrong before.
- **Final boss** - 50 random questions mixed across all five subjects, double XP, with a rank at the end.
- **Progress that sticks** - XP, levels, best scores and mastered questions are saved in your browser (`localStorage`), so closing the tab doesn't lose anything.
- **Light and dark themes**, responsive layout, keyboard support, and confetti for the wins.

190 questions total: Oracle II 50, EAPP 40, PE 40, Oracle III 30, Oracle IV 30.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1` - `4` | Pick an answer |
| `Enter` | Next question (after answering) |

## Project structure

```
index.html              page shell (topbar, main, footer, confetti canvas)
assets/css/styles.css   all styling, light + dark themes
assets/js/data.js       content: subjects, notes, key terms, questions
assets/js/app.js        app logic: routing, quiz engine, progress, sound, confetti
assets/fonts/           self-hosted Space Grotesk and JetBrains Mono
```

## Editing content

Everything the reviewer shows comes from `assets/js/data.js` (`window.REVIEW_DATA`). Each subject is:

```js
{
  id: "oracle4",
  name: "Oracle IV",
  subtitle: "PHP Programming",
  tag: "PHP",
  mark: "IV",
  color: "#C2417B",
  time: "10:45 - 12:00",
  notes: [{ title, kicker, bullets: [] }],
  terms: [{ term, def }],
  questions: [{ id, topic, q, code, options: [], answer, explain }]
}
```

`answer` is the 0-based index of the correct option. `code` is optional and renders as a code block. Add or edit questions there and the app updates automatically.

## Notes on the source material

Content was built from the class PDFs and PE slide decks. One correction was made on purpose: the printed answer key for Oracle IV question 5 says `# Comment #` is a multi-line comment, but in PHP only `/* ... */` is multi-line (`#` and `//` are single-line). The reviewer keys the correct answer `C` and explains the correction.
