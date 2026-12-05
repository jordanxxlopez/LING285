# Module III (Lecture 19 onward)

Module III is everything after Exam 2. It starts with Lecture 19 (`Ling285_F26_L19.pptx`, November 17, 2026). Lecture 20 repeats the Lecture 19 slides and is its own collection.

## Lectures 17 and 18 are in Module III too

On November 10 he said the LLM part is kept for the final. Lectures 17 and 18 therefore stay in Module II, unchanged,
and are also listed by Module III (`lectureIds` and `carriedLectureIds` in `module3/data.json`).

- **Individual collections.** The app treats a lecture as part of the open module when that module lists it, so Lectures 17 and 18 open inside Module III with every teaching version. Notes and read marks are saved per slide and are shared with Module II.
- **Workspace panels and quizzes.** `module3/overlay.js` and `module3/modern/content.js` copy the Lecture 17 and 18 questions, Q&A, cards, contrasts, hard topics, connections and guide entries for Module III when the page loads, under ids ending in `-m3`. The copies use the plain wording where Module II has one. Practice progress is kept separately for each module.
- **Study this first, Notes by topic and the review guide.** `make_module3.py` reuses the seven Module II Simpler v3 topics for Lectures 17 and 18 unchanged, then adds the six Lecture 19 topics. A slide that Lecture 19 repeats is shown once and names every lecture it appears in.

## Lecture 20 (the Lecture 19 slides again)

`Ling285_F26_L20.pptx` is the Lecture 19 deck saved again. Only the title slide differs: its last line reads
"LLMs → Multimodal Systems", and it still says "Lecture 19". Pages 2 to 19 have the same slide text, speaker notes and
images, and their rendered pages are byte for byte the same. Lecture 20 is still its own collection, as asked.

- **Collection.** All 19 pages in source order, with its own preserved deck, PDF and rendered pages (`sources/lecture20.*`, `assets/slides/lecture20/`). Page 1 (title) and page 8 (prompt only) stay empty. The click states are the Lecture 19 exports, because the slides are the same.
- **Teaching versions.** Every version reuses its own Lecture 19 text for Lecture 20, the way Lecture 16 reuses Lecture 15. That covers all 14 original-workspace and 22 modern versions and their v2 versions. The v2 versions can be chosen on Lecture 20 as well as Lecture 19.
- **Quiz.** Lecture 20 has its own 50 questions (25 multiple-choice, 25 written) in `authoring/lecture20_practice.py`. None repeats a Lecture 19 question, so the Module III practice test does not ask the same question twice. Two written prompts use his wording from the Final Review (questions 17 and 18). Their answers are written from the slides.
- **Study this first, Notes by topic and the review guide.** Each block that names a Lecture 19 page also names the same Lecture 20 page, and the slide is shown once.
- **How it is built.** `authoring/module3/add_lecture20.py` checks that only the title slide differs and then writes Lecture 20 into the layer. `build_layer.py` runs it after the Lecture 19 steps.

## Lecture 21 (Moshi, a voice assistant)

`Ling285_F26_L21.pptx` has 18 pages and every page is new. Pages 2 to 17 are taught. Page 1 (title) and page 18 (a web link only) stay empty. The deck has no audio or video. There is no class transcript, so the text is written from the slides and their speaker notes only.

- **Built by the standard builders, like Lecture 19.** `build_layer.py` runs Lectures 19 and 21 together (`LECTURES=[19,21]`) and `extract_overlay.py` moves both into the layer. Lecture 20 is still added afterwards by `add_lecture20.py`.
- **Where the text is written.** `lecture21_notes.py` (Versions 1 to 4, 7, 10 and 12), `lecture21_editions.py` with `lecture21_editions_a.py` and `lecture21_editions_b.py` (Versions 14, 16, 18, 20, 21 and 22), `lecture21_modern.py` (the modern versions, concepts, Q&A, cards, contrasts, hard topics, connections, figures and core pages), `notes-v9.1/21-new.md`, `notes-v9/21-new.md` and `notes-v10/21-new.md` with `lecture21_notes_derive.py` (Versions 8 to 10.1), `lecture21_practice.py` (the 50-question quiz) and `module3/lecture21_topics.py` (Study this first, Notes by topic and the review guide).
- **Click states.** `render_lecture21_stages.py` exports the 90 click states of pages 2 to 17 from the original shapes and timing.
- **His two Final Review questions on this lecture** (27, what a duplex conversation system is, and 28, the difficulties of building one) are in the review guide and the quiz in his wording, marked as his. The answers are written from the slides.
- **v2 versions.** The v2 versions belong to the Lecture 19 class of November 17. On Lecture 21 they show the base version's text. When a Lecture 21 class transcript exists, a v2 can be added the same way (`lecture19_transcript.py` and `lecture19_v2.py` are the model).
- **What the slides leave unexplained, and the notes leave unexplained too.** Part four is called "Two LLMs" on page 8 and "Two transformers" on the strip of pages 9 to 15, and page 17 names the Temporal Transformer and the Depth Transformer. No slide says what they do. Page 17 gives "17 tokens every 80 ms" with no breakdown. The page 4 speaker notes mention a dark box with a definition that is not on the slide, so the definition of duplex is built from pages 4 and 12.

## His Final Review sheet (all 33 questions)

`sources/final-review.pdf` is the review sheet he handed out on December 2, 2026 ("answers in class on 12/3/2026"). All 33 questions are the first set in the Module III review guide, in his wording and order, with his five figures (`assets/final-review/`).

- **Where the answers are written.** `module3/final_review.py` holds 31 of them. Questions 27 and 28 are in `module3/lecture21_topics.py`, because they belong to Lecture 21 topics. `make_module3.py` joins them into one set.
- **Cumulative.** Most questions are on Module I and Module II material. Where he repeats a question from the Exam 1 key or the Exam 2 review, the answer agrees with the one already in the studio.
- **Not his answers.** He answers in class on December 3. When Jordan has his answers, compare them and update `final_review.py`, starting with questions 4 and 8.

## The Final review lab and his questions under each slide

`sources/final-review-lab-answer.pdf` is the TA answer key of the Final review lab of November 30, 2026 (the student copy is beside it). Jordan supplied both on December 2 and asked for every final exam question to be reviewed and put on the individual lecture collections, so the notes can be read and then the question asked and answered.

- **Lab questions.** `module3/lab_review.py` holds the lab's 45 questions in its four parts, with the answers from the key written as full sentences, and its figures (`assets/final-review/lab-*.png`). They are the second set in the review guide. Three lab questions are the same as Final Review questions 13, 15 and 16 and are not repeated.
- **Final Review answers checked against the key.** Question 4 (the MRI is the key's "dune" image), question 8 (his rule for where stiffness matters), and questions 12, 15, 16, 30 and 31 were rewritten to agree with it.
- **Under each slide.** `lab_review.py` also lists the slides each question belongs to (`FINAL_PLACES` and each lab item's `places`). `module3/review_on_slides.py` writes `module3/review-questions.js`, which both `index.html` files load. When a lecture collection is open, in either workspace and in any module, it adds "His review questions on this slide" under that slide's notes. A question opens to its figure, and the answer stays hidden until "Show the answer" is pressed. The 78 questions sit on 101 slides in 18 lectures. Nothing in the locked files is changed, and nothing is stored.
- **To move a question or add one.** Edit the places in `lab_review.py`, or add an item, and run `make_module3.py`, `module_template.py` and `review_on_slides.py` (or `build_layer.py`).

## The classes of November 19 and December 1 (v2 versions of Lectures 20 and 21)

Jordan supplied the class transcripts for Lecture 20 (Thursday, November 19, on Zoom) and Lecture 21 (Tuesday, December 1, on Zoom) on December 2, 2026. They are handled the same way as the November 17 class for Lecture 19.

- **Lecture 20's class was not about the multimodal slides.** It was about why an LLM needs so many W's (correlations within a signal and across senses), phonotactics, the next-letter pop quiz, and training a very small LLM on letters. That belongs to pages 13, 6, 7 and 8 of the deck. The multimodal slides were taught on November 17.
- **Class material.** `authoring/lecture20_transcript.py` (pages 6, 7, 8 and 13) and `authoring/lecture21_transcript.py` (pages 2 to 18), each written once per register (FULL, SHORT, PROF, NOTES, ND), like `lecture19_transcript.py`. They were written from a slide-by-slide digest of the transcripts. The raw transcripts are not kept in the repository.
- **v2 versions.** `module3/class_v2.py` runs after `add_lecture20.py`. For Lecture 20, each v2 is the copied Lecture 19 v2 text plus the November 19 class on pages 6, 7, 8 and 13. For Lecture 21, each v2 is the version's own text plus the December 1 class on each slide. Lecture 19's v2 text is unchanged. The v2 label now ends "(with what he said in class)", because three classes are involved.
- **Study this first · v2.** `make_module3.py` adds every NOTES block of those pages to its topic (`CLASS_PAGES`) and 24 questions marked "From class, Nov 19" or "From class, Dec 1" (`CLASS_QUESTIONS_MORE`).
- **His Final Review questions 27 and 28.** Their answers in the review guide and the quiz now use what he said on December 1.
- **Exam cues** from both classes are in the flags of Study this first (what he can ask, what he said he will not ask).
- **Left out because he mis-spoke or it could not be checked.** "Blue pixels" for the egg (yellow was meant), the remarks about a researcher's employer and Shakespeare's English, a company valuation, the names of the Bell Labs people, and the football score in the demonstration.

## Version 7 · Your PDF notes for Lectures 19, 20 and 21

The notes PDFs for Lectures 20 and 21 were written on December 2, 2026 in the Version 7 format (four header lines, numbered sections, bullets with sub-bullets). Like the Lectures 11 to 18 Version 7 notes, they combine the slides with what was said in class.

- **How the notes files are made.** `authoring/notes-v7-module3/20-slides.md` and `21-slides.md` hold the slide-based sections. `module3/pdf_notes_md.py` adds the class material (the NOTES register of the three transcript files) and writes `20.md`, `21.md` and `sections.json` (which section belongs to which page).
- **How the PDFs are built.** Copy `20.md` and `21.md` to `~/Documents/ChatGPT/392 Revisions/ling285-notes-v7/notes/sources/` and run, in that `notes` folder, `NOTES_MANIFEST=manifest_20_21.json NOTES_RENDER=render_sources_20_21 NOTES_BUILT=manifest_built_20_21.json ~/Documents/Codex/2026-11-02/con/work/.pdfenv/bin/python build_notes_pdfs.py`. Then copy the two PDFs to `sources/notes-v7-lecture20.pdf` and `sources/notes-v7-lecture21.pdf`.
- **Lecture 20 (19 pages, 27 sections).** Sections 1 to 9 are the Lecture 18 Version 7 notes for the repeated slides, with "picture" changed to "image" in six places. Sections 10 to 13 are the class of November 17 on pages 2 to 5. Sections 14 to 16 are the class of November 19 on pages 6 to 8. Sections 17 to 27 are pages 9 to 19, each followed by what was said about that slide.
- **Lecture 21 (11 pages, 17 sections).** Sections 1 to 16 are pages 2 to 17, each followed by what was said about that slide. Section 17 is the live demonstration on page 18.
- **Lecture 19** has the same slides as Lecture 20, so it shows the Lecture 20 notes. There is no separate Lecture 19 PDF.
- **In the studio.** `add_pdf_notes.py` reads each section, checks that every block is in the PDF in order, and writes the blocks to `module3/modern/transcripts-notes-v7.json`. Pages 2 to 8 of Lectures 19 and 20 keep the Lecture 18 Version 7 text first, so those pages still say "picture" where the old PDF does, and the class sections come after it.

## The v2 versions (Lecture 19 with the class of November 17)

The first Lecture 19 text was written before a class transcript existed. Every version keeps that text. Each version also
has a second version, named with "· v2", that adds what was taught in class on November 17 to the slide it belongs to.

- **Source.** `LING285_2026-11-17_transcript.txt`, read in full and mapped to the slides. Pages 2 to 5, 9, 10 and 13 to 19 have class material. Pages 6, 7 and 8 were skipped in class, and pages 11 and 12 were not gone through separately, so they keep the original text.
- **Writing.** `authoring/lecture19_transcript.py` holds the class material once per writing register (FULL, SHORT, PROF, NOTES, ND). `authoring/lecture19_v2.py` adds the matching register to each version and writes `module3/transcripts-<id>-t2.json` and `module3/modern/transcripts-<id>-t2.json` (14 original-workspace and 21 modern versions). Versions that share a register get the same added blocks on top of their own text.
- **Loading.** `module3/overlay.js` builds a v2 version from its base version plus the v2 Lecture 19 text. `module3/modern/editions-t2.js` lists the modern v2 versions, and `LECTURE19_V2` in `app.js` lists the original-workspace ones. They appear in Module III only, and in the original workspace on Lecture 19 only.
- **Study this first.** A third version, "Study this first · v2", adds the class material and 12 questions marked "From class, Nov 17" to the topics (`class_nov17.json`, written by `make_module3.py`). The first two versions are unchanged.

## Why Module III is a separate layer

The studio files for Lectures 01 to 18 (`data.json`, every `transcripts-*.json`, `modern/content.js` and about
thirty more) are locked by hash in the tests, so that nothing already studied can change. Writing a new lecture
into those files breaks the locks. Module III is therefore published from `ling285/module3/`:

- `module3/data.json` holds the Module III module, the Lecture 19 collection (all 19 pages), its 50 questions and its guide entries.
- `module3/transcripts-*.json` and `module3/modern/transcripts-*.json` hold Lecture 19 for each teaching version (14 original-workspace versions and 22 modern versions).
- `module3/modern/content.js` adds the Lecture 19 concepts, Q&A, quiz questions, cards, contrasts and summaries to the modern content pack.
- `module3/overlay.js` merges the layer into the course data and into each teaching version as the app loads them. Both `index.html` files load it before the app.
- `modern/module3.js` holds Study this first, Notes by topic and the review guide, built by the per-module study template.

Saved notes, read marks and practice keep their keys. `tests/module3.test.cjs` checks the layer and confirms the locked files still end at Lecture 18.

## What Lecture 19 contains

Pages 2 to 8 are the Lecture 18 slides unchanged (same slide XML, same rendered pixels), so every version reuses its own
Lecture 18 teaching for them. Pages 9 to 19 are new: what an LLM learns, text, speech and images as rows of vectors,
one row with three senses, the three cute puppies example, three training examples, the table of clues, and talking back.
Page 1 (title) and page 8 (prompt only) stay empty.

There is no class transcript for November 17. The new pages are written from the slides and their speaker notes only.

## Where each version's Lecture 19 text is written

| Versions | Source |
|---|---|
| Original workspace 1 to 4, 7, 10, 12 | `authoring/lecture19_notes.py` (five paragraphs a page, plus the extras in `lecture19_editions.py`) |
| Original workspace 14, 16, 18, Iskarous A, B, C (20, 21, 22) | `authoring/lecture19_editions.py`, one text per version |
| Version 24 and Version B | Copies of Versions 22 and 21 for the new pages (`module3/extra_editions.py`) |
| Modern Professor, B, C, Version 23, Version 20 | `CONCEPTS` in `authoring/lecture19_modern.py` |
| Modern Original C, D | The Version 22 text, with one added sub-bullet a page for D |
| Modern Original C Version 2, D Version 2, Original C Version 3 | `CV2` and `VIS` in `authoring/lecture19_modern.py` |
| Modern notes 9.1, 9 and 10 | Hand-written in `authoring/notes-v9.1/19-new.md`, `notes-v9/19-new.md`, `notes-v10/19-new.md` |
| Modern notes 9.2, 9.3, 9.4, 10.1 | Derived by the edit lists in `authoring/lecture19_notes_derive.py` |
| Modern notes 8, 8.1, 8.2 | The 9.1 and 9.4 text in the Version 8 section layout |
| Modern Version 7 Version 2 | The Version 16 text with two added sub-bullets a page |
| Modern Version 7 · Your PDF notes | The notes PDFs, added by `module3/add_pdf_notes.py` (see above) |
| Study this first, Notes by topic, review guide | `authoring/module3/make_module3.py` |
| Practice (25 multiple-choice, 25 written) | `authoring/lecture19_practice.py` |

## Rebuild

```sh
python3 ling285/authoring/module3/build_layer.py
node --test ling285/tests/module3.test.cjs ling285/tests/modern-content.test.cjs
```

`build_layer.py` runs the standard builders on a working copy that temporarily includes Lecture 19, moves the Lecture 19
parts into `module3/`, and restores every locked file. It stops if an earlier lecture would change. It needs LibreOffice
and Tesseract. Add `--stages` to re-render the click states.

To add another lecture with new slides, follow Lecture 21: add its number to `LECTURES` in `build_layer.py`, to `KEYS` in `extra_editions.py` and `extract_overlay.py`, to the two lecture lists in `build_studio.py`, to `REVIEW` in `build_weekly_teaching.py` and to `MODULE3_LECTURES` and `EMPTY_OK` in `check_v9.py`. Then add its deck to the upload manifest step in `build_layer.py`, write its `lectureNN_notes.py`,
editions, notes and practice the same way, add its topics to `make_module3.py`, and rebuild.

## Known limits

- The original workspace offers Practice Version 1 for Module III. Practice Version 2 questions for Lecture 19 are written (`authoring/practice-v2-lecture19.json`) but the Version 2 and 3 practice screens are built for Module II only.
- A modern lecture quiz in Module III draws 20 of the 50 questions at a time, as in Module I. Module II uses all 50.
- The studio still opens on Module II by default.
- Board report: `authoring/module3/board.md`.
