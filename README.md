# NPM Exam Prep

A self-study tool for the Royal College (Canada) Neonatal-Perinatal Medicine written exam, aimed at SEAP candidates.

## What is in it

- **Study guide** with must-know tables, rapid recognition and drug mechanisms
- **CPS statements**: digests of 64 Canadian Paediatric Society statements, each with a recorded audio episode
- **Topic map** of high-yield subjects by system
- **Calculations and graphs** with worked examples
- **Three fixed SAQ papers**, **15 system drills** (one built only from CPS statements) and an **MCQ drill**
- **Generate exam**: random timed papers with self-marking and a saved history

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page, styles, study guide, fixed papers, MCQs |
| `drills.js` | System drill questions |
| `cps.js` | CPS digests, CPS drill questions, audio manifest |
| `more.js` | Topic map, calculations, CPS tab and player, drills, exam generator |
| `audio/` | 64 MP3 episodes, one per CPS statement |

## Running it

It is a static site with no build step. Open `index.html` through any web server, or enable GitHub Pages (Settings → Pages → Deploy from a branch → `main`, root).

Progress, answers and scores are stored only in the visitor's browser.

## Notes

- Practice questions are written for self-study. They are not Royal College questions.
- CPS digests are plain-language summaries. Check thresholds and doses against the current statements at cps.ca.
- The opening password screen is a courtesy gate only. This repository is public, so it does not protect the content.
- Audio was generated with a synthetic voice.
