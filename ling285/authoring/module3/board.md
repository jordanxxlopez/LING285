# Advisory board report · Lecture 19 and Module III (2026-11-17)

**Goal (Margaret, Chair).** Add Lecture 19 to the Study Studio as the first lecture of Module III, in every teaching
version, with practice and the Module III study pages, without changing anything for Lectures 01 to 18.
**Rules in force.** The 25-section teaching notes prompt, the LING285 teaching notes rules, the writing style guide and
its simpler-explanations section, plain everyday wording, the picture rule, source-only content, and the studio rule
that existing versions and saved study state are never changed.

## Issues logged and what was done

| Member | Where | Problem | Fix |
|---|---|---|---|
| Gideon | Slides and speaker notes say "the picture" throughout | "Picture" as a noun breaks the picture rule | Every version says image and image patch. A test rejects the word on the new pages |
| Gideon | Study this first, pages 10 and 18 | Lines shaped "Text: …" and "Hidden word: …" are label lines | Rewritten as full sentences. The labeled list is kept only in Versions 9.4 and 10.1, which are the labeled editions |
| Gideon | Version 20, page 14 | "We now use…" is banned wording | Reworded |
| Gideon | Notes 9.x | "Earlier words, earlier frames" trips the checker's ban on "earlier" | Reworded as "the words before the gap", "the frames already heard", "the patches already drawn" |
| Vera | Versions 16 and 22, page 11 | "Many frames fit inside one spoken word" is true but is not on the slide | Removed |
| Vera | Notes 9.1, page 11 | "If the slices were longer there would be fewer vectors" is my own inference | Removed from the notes. It stays only as a practice question, where questions are marked as predictions |
| Vera | Versions 24 and B | Pages 2 to 8 were copied from Versions 22 and 21 instead of each version's own Lecture 18 text | Fixed, and a test now checks it for all 36 versions |
| Sage | Page 16 | Formants needed the same gloss as in Module II | "Formants (frequency regions with strong energy)" used throughout |
| Rook | Whole lecture | There is no class transcript, so nothing shows what he stressed or said he would test | Stated in the scope box, the flags and the README. Every question on the new slides is marked Predicted |
| Rook | Version list | Some versions are copies or edits of others (24, B, 23, Original C, 8, 8.1, 8.2, 9.2 to 9.4, 10.1) | This matches how those versions are defined for other lectures. Listed in the README table so it is not hidden |
| Flint | Locked files | Writing Lecture 19 into the locked files broke 11 more tests | Lecture 19 moved to a separate Module III layer. All older test results are unchanged |
| Ada | Study order | The new slides matter more than the repeated ones for the final | Study this first puts the six new topics first and the five repeated topics after them |
| Cato | Process | One writer played every role, so no member was independent | Flagged to Jordan here. Automated checks back the review: the builders' banned-wording rules, `check_v9.py`, and `tests/module3.test.cjs` |

## For Jordan (kept out of the notes)

1. **Things in the notes that go one step past the slide.** "A smaller bet on the true word would be a larger error and a larger nudge" is the reverse of what the slide says, and "an image has no order of its own" explains why reading order is used. Both follow directly from the slides, but he did not write them.
2. **"A schedule that protects what was already learned"** is listed on the last slide with no explanation. Outside the slides, this usually means training in stages, with parts of the model kept fixed at first so new training does not erase earlier learning. That explanation is not in the notes because it is not in the source.
3. **Numbers checked against outside sources.** About 20 milliseconds a frame and 50 vectors a second, patches of 14 to 16 pixels giving hundreds of vectors, and sound codes with a decoder all match how current systems work. Nothing needed correcting.
4. **The speech in the puppies example is synthesized** (an MBROLA diphone voice, per the speaker notes). The notes say so.
5. **Carried over from Lecture 18.** The speaker notes date Jordan's network to 1986, and Lecture 17 said 1985. The reused text keeps the note already in the studio.

## Unresolved

- No class transcript for November 17. When there is one, the 9.x and 10.x notes should be revised with what he said.
- Version 7 · Your PDF notes is empty for the new slides until Jordan's own PDF notes exist.
- The notes PDFs and the outputs folder (`LING285 Notes vN`) have not been updated for Lecture 19.
- Nothing is committed or pushed. The work is on the local branch `lecture19-module3`.

**Sign-off (Margaret).** The content follows the source order, every instructional page is taught in every version, and
the rules above hold on the new pages. Signed off with the unresolved items listed.

---

# Board report · v2 versions with the class of November 17 (2026-11-17)

**Goal (Margaret).** Keep every existing version and add a v2 of each that follows the same guidelines and includes
what he said in class on November 17. Add the same to Study this first as a new version.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Gideon | All registers | Class material must not say "in class" or "he said" inside teaching text | Written as direct statements. The builder and the tests reject those phrases |
| Gideon | Iskarous C and Original C | These versions allow no figures written as digits and no short bold labels | The PROF register was written to those rules and passes the same checks as Version 22 |
| Vera | Page 2 | He listed the DNA bases as C, G, A and U. DNA has T, and U belongs to RNA | The notes say "the DNA from a tumor" and list no letters |
| Vera | Page 2 | "ChatGPT6 has 6 trillion W's", then "nobody knows, probably 5 to 10 trillion" | Written as "the largest current systems are thought to have trillions" |
| Vera | Page 2 | The story that one company fixed arithmetic within a year and a half, and the dates for Siri | Left out, because they could not be checked and are not needed for the idea |
| Sage | Page 5 | "Based entirely on LLMs" for protein folding overstates it | Written as "the same game" and "this work received the 2024 Nobel Prize in Chemistry" |
| Rook | Whole set | Versions that share a register get the same added blocks, so the v2 additions are not written 35 separate ways | Stated in the README. Each v2 still differs, because the added blocks sit on each version's own text |
| Flint | Dropdown | 43 entries is long | v2 entries are shown in Module III only, after the originals |
| Ada | Study this first | His exam cues should change what is studied first | Scope and flags now record the cumulative final, "at least half new LLM material", heads and layers as exam questions, and that agentic systems are "not covered in this course" |
| Cato | Process | One writer played every role again | Flagged. The checks are automated in `lecture19_v2.py` and `tests/module3.test.cjs` |

## For Jordan (kept out of the notes)

1. **He said agentic systems are not covered in this course**, right before explaining them. They are still on the slides, and your Lab 9 questions ask about them, so I kept them and flagged it.
2. **He called heads and layers "exam questions"** on November 17, as he did on November 5.
3. **The final:** cumulative, at least half new LLM material. TA review in lab the Monday after Thanksgiving, plus a recorded review. Class and lab are unofficially canceled the week of November 24.
4. **What he did not say.** He never mentioned the 20 millisecond frames, the 50 vectors, the 0.85 bet, the colour error, the table of clues or the sound codes. Those stay in the notes from the slides. His version of the third training example is about the third puppy against a kennel or a person, not about colour.
5. **Thursday (Nov 19):** he said the class will train an LLM and speak to it.

**Sign-off (Margaret).** Signed off with the notes above.

---

# Board report · Lecture 20 as its own collection (2026-12-02)

**Goal (Margaret).** Add Lecture 20 to Module III as its own collection in both workspaces, in every teaching version, with
a quiz and the study pages, without changing anything for Lectures 01 to 19.
**Rules in force.** The studio rules (every source slide in order, empty title and prompt-only pages, older versions never
changed, a 50-question quiz for each lecture with 25 of each kind), the reuse rule for repeated slides, source-only content,
the writing style guide and its simpler-explanations section, and the picture rule.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Vera | The deck | "Basically the same as Lecture 19" had to be checked, not assumed | The two decks were compared part by part. Only the title slide's last line differs. Slides 9 to 19 differ only in how the file was saved. The speaker notes and images are identical, and the rendered pages 2 to 19 are byte for byte the same. `add_lecture20.py` and a test stop the build if this stops being true |
| Vera | Title slide | The file is named L20 and the slide says "Lecture 19" | Both labels are kept and the difference is stated on the collection |
| Gideon | Quiz | Copying the 50 Lecture 19 questions would have put the same question twice in the Module III test | Lecture 20 has 50 different questions. A test rejects any prompt that repeats a Lecture 19 prompt |
| Gideon | Quiz wording | Questions must follow the same banned-wording rules as the notes | A test checks every prompt, answer, option and feedback line for colons, semicolons, equals signs, arrows, "picture", and lecture or professor mentions. All pass |
| Vera | Quiz, spectrogram questions | "Each word covers many frames" is not on the slide. The same line was removed from the Lecture 19 notes | Removed from the answer and the feedback |
| Vera | Quiz, speech encoder | The slide does not call the vision encoder a network | Feedback reworded to "Images go through the vision encoder" |
| Sage | Quiz, clue table | Formants needed the same gloss used elsewhere | "Formants (frequency regions with strong energy)" |
| Rook | Version text | Lecture 20 has no text of its own | That is the rule for repeated slides. Each version reuses its own Lecture 19 text, and a test checks it for all 70 version files |
| Rook | v2 versions | The class of November 17 was the Lecture 19 class | The slides are the same, so the v2 text is shown on Lecture 20 as well. The label still says "with the Nov 17 class" |
| Flint | Size | Pages 2 to 19 are stored twice as images | 1.7 MB in total. Kept, so the collection has its own pages |
| Ada | Study pages | Showing every slide twice would double the reading | Each slide is taught once and names both lectures |
| Cato | Process | One writer played every role again | Flagged. The checks are automated in `add_lecture20.py` and `tests/module3.test.cjs` |

## For Jordan (kept out of the notes)

1. **The date of the Lecture 20 class is not stated anywhere in the deck**, so the studio does not give one. The file was last saved on November 17, fifteen minutes after the Lecture 19 file.
2. **Two quiz answers go one step past the slide.** "The two puppies already drawn are the only clue about colour" and "because everything is a vector in the same row, a piece from one sense can be a clue for another" both follow from the slides, but he did not write them.
3. **Two written questions use his Final Review wording** ("How are GPT systems for text trained?" and "How are multimodal systems trained?"). The answers are written from the slides. He gives his own answers in class on December 3, and these should be checked against them.
4. **Not done here.** The Final Review sheet is not in the review guide yet. Lecture 21 is not added. There is no class transcript for Lecture 20. Version 7 · Your PDF notes stays empty for these slides. The notes PDFs and the outputs folder are not updated.

**Sign-off (Margaret).** Every page is present in source order, every version carries the lecture, the quiz is complete and
does not repeat Lecture 19, and the older files are unchanged. Signed off with the items above.

---

# Board report · Lecture 21, Moshi, a voice assistant (2026-12-02)

**Goal (Margaret).** Add Lecture 21 to Module III with everything the newest lecture has: every teaching version in both
workspaces, a 50-question quiz with three wordings, the workspace panels, Study this first, Notes by topic and the review
guide, without changing anything for Lectures 01 to 20.
**Rules in force.** The 25-section teaching notes prompt, the LING285 teaching notes rules, the writing style guide and
its simpler-explanations section, plain everyday wording, the picture rule, source-only content, full parity for a new
lecture, and the studio rule that existing versions and saved study state are never changed.

## Issues logged and what was done

| Member | Where | Problem | Fix |
|---|---|---|---|
| Gideon | Notes 8 to 10.1, Versions 3, 4, 7, 10, 12, 18 and 20 | Lines described how the diagram looks ("the diagram has four boxes", "a shaded band marks", "dark cells are speech"). Figure narration is banned, and Lecture 19 has none | Rewritten to state the content directly. The brief given to the writers had listed what is on each slide, which invited it |
| Gideon | Base notes, page 13 | "The question is complete" matched the banned opener "The question is" | Reworded to "The user's question is complete" |
| Gideon | Slide title "The whole picture" | "Picture" as a noun | The page is titled "What the three ideas became". A test rejects the word in every version |
| Gideon | Slide title "Mimi squeezes sound" | "Squeeze" is on the list of homemade stand-ins | Every version says narrow gate, which is his own image |
| Gideon | Quiz | "No single part is blamed" used a borrowed idea | Reworded to "The delay does not come from one part" |
| Vera | Page 14, base notes | "The talk is smooth because the model learns how speech sounds" is not in the slides or notes | Replaced with the reason the slide gives, that the words are spread thinly over the sound tokens |
| Vera | Quiz, padding | "Saying one word takes several ticks" is read off the drawing, not stated | Replaced with the note's wording, that between words there is nothing new to write |
| Vera | All versions | Outside facts about Moshi would be easy to add | An automated scan of all 110,000 words found no breakdown of the 17 tokens, no description of what either transformer does, and no outside technical terms |
| Vera | Page 3 | The slide says about 0.2 seconds and the speaker notes say about 230 milliseconds | Every version says about 0.2 seconds. Version 20 and the 9.1 family add about 230 milliseconds once |
| Sage | Page 4 | The speaker notes point to a dark box with a working definition that is not on the slide | The definition of a duplex system is built from pages 4 and 12 only, and the difference is recorded on the page |
| Sage | Part four | It has two names and no explanation | Every version gives its question, both names and the two transformer names, and nothing more |
| Rook | Whole lecture | No class transcript, so nothing shows what he stressed | Stated in the flags. Every question is marked Predicted except his two Final Review questions |
| Rook | Final Review 27 and 28 | His sheet gives no answers, and he answers in class on December 3 | The answers are written from the slides and marked as such in the review guide |
| Flint | The note about part four | It was repeated on seven pages | Kept on pages 8 and 9 only |
| Flint | v2 versions | There is no Lecture 21 class to add | The v2 versions show the base text on Lecture 21 |
| Ada | Study order and emphasis | The final asks what a duplex system is and what makes one hard to build | Study this first opens Lecture 21 with duplex, and the four parts are taught as the four difficulties |
| Cato | Process | The versions were written by four separate writers working from one brief, then checked by one reviewer. The reviewer read the base notes, the quiz, Study this first and sample pages from six other versions in full, and checked the rest by automated scans. Not every line of every version was read by a second person | Flagged to Jordan here. The automated checks are in the builders, `check_v9.py` and `tests/module3.test.cjs` |

## For Jordan (kept out of the notes)

1. **Things in the notes that go one step past the slide.** These follow from the slides, but he did not write them: real conversation is full-duplex (pages 3 and 4 together); the four questions on page 8 are the difficulties of building a duplex system; a tick is the same 80 milliseconds as one of Mimi's slices; "four named networks" on page 17 is a count he does not give; "1,000 divided by 80 is 12.5" spells out his 12.5; similarities in the similarity-and-difference answers (for example that half-duplex and full-duplex both carry speech in two directions).
2. **17 tokens every 80 milliseconds.** The slide does not break the number down, so the notes do not either. From the other slides it would be 8 sound tokens for Moshi, 8 for the user and 1 text token, which adds to 17. That is my reading, not his.
3. **The two transformers.** Outside the slides, the Temporal Transformer is the large model that works across time and the Depth Transformer is a small one that produces the tokens within one time step, which is part of how Moshi answers quickly. None of this is on the slides, so it is not in the notes.
4. **The last slide links to Sesame, a different voice demo, not to Moshi.** It is kept as an empty page.
5. **Date.** The deck gives no date. The Version 8 header says Tuesday, December 1, taken from the syllabus line for Voice Assistants.
6. **Lecture 19 question scores.** Rebuilding with a third lecture recalculated the study-ranking score of 47 Lecture 19 questions by a tiny amount. Their wording, ids and saved answers are unchanged.

## Unresolved

- No class transcript for Lecture 21. When there is one, a v2 of each version can be added.
- Version 7 · Your PDF notes is empty for Lecture 21 until Jordan's own PDF notes exist.
- The notes PDFs and the outputs folder are not updated for Lectures 19, 20 and 21.
- The rest of the Final Review sheet (questions 1 to 26 and 29 to 33) is not in a review guide yet.
- Practice Version 2 questions for Lecture 21 are written (`authoring/practice-v2-lecture21.json`) but, as for Lecture 19, the Version 2 practice screens are built for Module II only.

**Sign-off (Margaret).** Every page is present in source order, every version teaches pages 2 to 17 in its own wording,
the quiz and study pages are complete, and the older lectures are unchanged. Signed off with the items above.

---

# Board report · Notes PDFs for Lectures 20 and 21 (2026-12-02)

**Goal (Margaret).** Write the notes for Lectures 20 and 21 as PDFs in the Version 7 format, then add them to the studio
as Version 7 · Your PDF notes.
**Rules in force.** The 25-section teaching notes prompt (header lines, numbered sections, bullets and sub-bullets, source
order, visible content only), the writing style guide, the picture rule and source-only content.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Gideon | Lecture 20, reused Lecture 18 sections | The Lecture 18 Version 7 notes say "picture" six times | Changed to "image" in the new PDF. The older PDF and the studio text for Lecture 18 are not touched |
| Gideon | Lecture 21, section 12 | "The question is complete" matched a banned opener | "The user's question is complete" |
| Vera | Lecture 20, section 10 | "The model is not told a rule about chefs or eggs" is not on the slide | Removed |
| Vera | Lecture 20, section 12 | "If each slice were longer there would be fewer vectors" is an inference that was already removed from the Lecture 19 notes | Removed |
| Vera | Studio text against the PDF | "Your PDF notes" must be the PDF's words | `add_pdf_notes.py` checks every block against the PDF text in order, and a test checks every block against the notes file |
| Sage | Lecture 20 | Formants needed the usual gloss | "Formants (frequency regions with strong energy)" |
| Rook | Lecture 21 length | About 2,600 words, shorter than the Lectures 11 to 18 notes | Those notes drew on class transcripts. This deck is light and has no transcript, and nothing was added to reach a length |
| Flint | Lecture 19 | It has no PDF of its own | Its slides are Lecture 20's slides, so its Version 7 pages show the Lecture 20 notes |
| Ada | Order of sections | One section for each slide keeps the notes beside the right slide in the studio | Done for all new sections |
| Cato | Process | One writer played every role | Flagged. The PDF builder verifies that all text reached the PDF, and the studio step verifies the text against the PDF |

## For Jordan (kept out of the notes)

1. **The date on the Lecture 20 PDF, Thursday, November 19, is my inference.** The deck gives no date. Lecture 19 was Tuesday, November 17, the week of November 24 was canceled and Lecture 21 was December 1. Tell me if it should be different.
2. **The Lecture 20 PDF repeats your Lecture 18 notes for slides 2 to 8**, because those slides are the same. Only "picture" was changed to "image".
3. **One sentence goes a step past the slide.** "An image has no order of its own, so reading order gives it one" explains why reading order is used.
4. **Only the Version 7 set was made.** The Version 8, 8.1, 9 and 10 PDF sets in the outputs folder still stop at Lecture 18. Their text for Lectures 19 to 21 already exists in the studio and can be built into PDFs.

**Sign-off (Margaret).** Both PDFs follow the Version 7 format, every block is verified in the PDF, and the studio shows
them beside the right slides. Signed off with the items above.

---

# Board report · The classes of November 19 and December 1 (2026-12-02)

**Goal (Margaret).** Jordan supplied the class transcripts for Lectures 20 and 21 and asked for the material to be aligned
with what he said, the way the November 17 transcript was handled. Add the class material to a v2 of every version, to
Study this first, to the answers to his own questions, and to the notes PDFs.
**Rules in force.** The same as for the Lecture 19 v2 versions: existing versions keep their text, class material is added
after it on the slide it belongs to, nothing says "in class" or "he said", and the source-against-truth rule for anything
he said that is wrong or cannot be checked.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Ada | Lecture 20 | Jordan noticed the Lecture 20 notes were about a different topic from the class. The deck is the multimodal deck, but the class of November 19 was about correlations, phonotactics and training a small LLM | The class material is placed on the slides it belongs to (pages 13, 6, 7 and 8). The PDF now has those sections, and Study this first v2 has them under phonotactics and the one-row topic |
| Vera | November 19, egg example | He said "white pixels and the blue pixels" | Written as yellow and white, which is what he meant and what the image has |
| Vera | November 19 | He said a well-known researcher "works currently at Anthropic", that Shakespeare wrote "some kind of middle English", and gave a company valuation. None of this could be checked and none is needed | Left out |
| Vera | November 19 | "Are there 26 or 28 letters" | Written as about 26 letters |
| Vera | December 1 | He named three people at Bell Labs in 1970 for linear predictive coding. One name did not match the record | Written as "worked out at Bell Labs around 1970", with no names |
| Vera | December 1, Mimi's tokens | He described the tokens as holding who the speaker is and which words were said. That is his simplification of what a learned code holds | Recorded as he said it, because it is what he taught. Noted here |
| Gideon | All class blocks | Class material must not say "in class", "he said" or use student names | An automated check rejects those phrases in every register, and students are "one speaker" and "a different speaker" |
| Gideon | v2 label | "(with the Nov 17 class)" would be wrong on Lecture 21 | The label is now "(with what he said in class)" |
| Sage | Final Review 27 and 28 | The answers were written from the slides only | Rewritten with his own explanation from December 1: full-duplex with both directions open, and the difficulties he named (overlap, the fifth of a second, sound not coming as tokens, the correspondence between text and sound tokens, timing that has to be learned) |
| Rook | Lecture 19 v2 | The November 19 class was on slides that Lecture 19 also has | Lecture 19's v2 is left exactly as it was. The November 19 material is on Lecture 20, the lecture it was taught in. The Version 7 notes, which are one PDF for both lectures, carry it for both |
| Flint | Study this first v2 | Adding every class block makes the v2 study page long | Only the v2 version has them. The first two versions are unchanged |
| Cato | Process | The class blocks were written by two writers from a digest I made of the transcripts, not from the raw transcripts. I read the digest against the transcripts and read the key pages of both files in full (correlations, the small LLM, duplex, compression, training order). The other pages were checked by automated rules only | Flagged to Jordan here |

## For Jordan (kept out of the notes)

1. **What he said he can ask about Moshi:** the idea of compression (a lot of information turned into far fewer tokens and then decoded), and that speech is cut into many small pieces per second because speech changes fast.
2. **What he said he will not ask:** whether a slice is 80 or 70 milliseconds, 12 or 15 slices, 24,000 against another number, the name Helium or its number of weights, the details of the training steps, and the seed in the small LLM program.
3. **What he said must be remembered about training:** language by itself, speech by itself, then speech and language together.
4. **From the first week, still needed for the final:** voiced and voiceless pairs such as b and p.
5. **The exam will not repeat the review questions.** He said the questions are related to the review and depend on understanding it. The full review is in class on Thursday, December 3.
6. **Two statements about English that are true of sounds but not of spelling.** "F cannot follow sp" (the letters do in "sphere", where the sound is f) and "three vowels in a row are not English" (spellings such as "beautiful" have three vowel letters). Recorded as he taught them.
7. **Lecture 19 and 21 quiz scores.** Rebuilding recalculated study-ranking scores again. Wording and ids are unchanged, except the two Final Review answers in the Lecture 21 quiz.

**Sign-off (Margaret).** The class material is on the slides it belongs to, existing text is unchanged, and the items above
are flagged. Signed off.

---

# Board report · His Final Review sheet (2026-12-02)

**Goal (Margaret).** Put all 33 questions of his Final Review sheet into the review guide, in his wording, with his
figures and with answers, before he gives his own answers on December 3.
**Rules in force.** Answers in the approved shape (the direct answer first, then "This is because", one step at a time),
agreement with answers already in the studio for repeated questions, and no answer stated with more confidence than
the material supports.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Vera | Question 4 | The vowel has to be read from a small MRI image, and I could not match it to an image in the studio | The answer gives the way to decide (tongue height and frontness), reads the image as a back vowel, and says to check it against his answer |
| Vera | Question 8 | The course teaches that stiffness matters where the string is stretched and does nothing at the top of a bump. Point B is the only marked point that is never at the top of a bump, so the answer is yes, point B. He may answer it differently | The answer gives the reasoning and says to check it |
| Vera | Question 20 | It looks like the Exam 1 question, but the lists are different. On Exam 1 the valid list was (b). Here it is (a) | Answered from the lists on this sheet, with the sum of each list |
| Vera | Questions 30 and 31 | The sheet's caption says points A, B, C and D are marked, but the figure marks X, one third, two thirds and the lips | The answers use the figure as it is |
| Sage | Question 13 | The table has two different numberings, the printed step numbers and the order to write | The answer gives both: the order of the listed steps, and the numbers to write going down the table |
| Sage | Question 26 | "Squeeze" is his word. The course term is constriction | The answer says constriction (a narrowing) and gives the rule that it adds both mass and stiffness |
| Gideon | All answers | Writing rules | The study template's own checker passed every answer (no labels, arrows, equals signs, semicolons, or mentions of the lecture or professor) |
| Rook | Questions 15 and 16 | On November 17 he said agentic systems are not covered in this course, and they are on his review | Answered in full. This is flagged because it changes what to study |
| Flint | Placement | The sheet is cumulative, and the guide it sits in is the Module III guide | It is the final exam guide, so it is the first set there. The about line says which questions are on Modules I and II |
| Ada | Timing | His answers arrive tomorrow | The answers are marked as written from the course material, and the README says which to compare first |
| Cato | Process | One writer played every role | Flagged. I read each answer against the matching answer already in the studio where there was one |

## For Jordan (kept out of the guide)

1. **Check questions 4 and 8 against his answers first.** Those are the two I am least sure of.
2. **Agentic systems are on the review** (questions 15 and 16), although he said on November 17 that they are not covered. Study them.
3. **Question 21 is split on the sheet.** Its first words are printed at the end of question 20's line, on the page before.
4. **New kinds of question on this sheet** that were not on the earlier reviews: putting scrambled steps in order (13), drawing a spectrogram of frequencies that change over time (11), and saying what goes in and out of a neuron, a network and an LLM as scalars and vectors (29).

**Sign-off (Margaret).** All 33 questions are in the guide in his order with his figures. Signed off with questions 4 and 8
marked for checking.

---

# Board report · The Final review lab and questions under each slide (2026-12-04)

**Goal (Margaret).** Jordan supplied the Final review lab with its TA answer key and asked for all the final exam
questions to be reviewed, corrected from his sheets, and put on the individual lecture collections, so the notes can be
read first and the question asked and answered after.
**Rules in force.** His sheets are the authority for the answers. Answers keep the approved shape. Nothing already
studied changes, and the locked Lecture 01 to 18 files are not touched.

| Member | Where | Problem | Fix |
|---|---|---|---|
| Vera | Final Review 4 | I had read the small MRI image as a back vowel and could not confirm it | The image is identical to the image the answer key labels "dune". The answer now says so |
| Vera | Final Review 8 | I had answered "yes, point B". The key's rule is that stiffness matters most where a point does not move, a little where there is some stretching, and not at all where there is none | Rewritten. Among A, B and C no point acts like a spring in all three modes. Only the fixed ends never move. Point B gets the largest rise in Mode 3 and a small rise in Modes 1 and 2 |
| Vera | Final Review 30 and 31 | The sheet's caption names points A to D, and the sheet's figure does not | The key's figure names them. D is the lips (dune) and C is two thirds (dean). The answers now use those names |
| Vera | Lab, dynamic programming | The key's numbers had to be checked against the graph | Every value was recomputed from the costs on the graph. They agree with the key |
| Gideon | Lab, forward and backward pass | The key says "assign credit/blame", which is a borrowed idea Jordan rejected | Written as "works out which weights are good and which are bad", which is the key's own gloss |
| Gideon | Lab, last question | The key says "picture description" | Written as "image description" |
| Gideon | Lab answers | Equals signs and multiplication signs in the key's arithmetic | Written in words, such as "3 plus 3 plus 4 plus 2, which is 12" |
| Sage | Where questions go | A question belongs beside the slide that teaches it, and several slides repeat across lectures | Each question is placed on one to three slides, the main one first. A question on a Lecture 19 slide is also on the same Lecture 20 slide |
| Rook | Answers visible too early | Opening a question first showed the figure and the answer together | The answer is now behind its own "Show the answer" button |
| Rook | Locked files | Module I and II collections are locked | The questions are added on the page by a separate script. No locked file changes, and a test confirms every place is a real slide |
| Flint | Length on busy slides | One slide (Lecture 12, page 11) has ten questions | They are closed by default, so the slide stays short until a question is opened |
| Ada | Study flow | Jordan asked to read, then ask, then get the answer | That is the order on the page: notes, then the closed questions, then each answer on request |
| Cato | Process | One writer played every role. The lab answers restate the key and were checked against it line by line. The slide placement is my judgment | Flagged to Jordan here |

## For Jordan (kept out of the guide)

1. **The lab key is the TAs' key, not his.** He gave his own answers in class on December 3. If any of his differ, his win, and I will change them.
2. **Final Review 8 is still the one to check.** The key gives the rule and I applied it, but the key does not ask this exact question.
3. **The key's figure names the vocal tract points.** A is near the glottis, B is one third (don), C is two thirds (dean), D is the lips (dune). Constricting at A or B raises F1, and at C or D lowers it. Constricting at A or C raises F2, and at B or D lowers it.

**Sign-off (Margaret).** The Final Review answers agree with the key, the lab questions are in the guide, and each question
is under the notes of its slide. Signed off.


## Module IV · the cumulative final (2026-12-04)

**Margaret (Chair).** Goal: one module for the cumulative final that brings Modules I, II and III together and puts his review sheets first, modeled on the LING406 Module IV. Rules in force: source-only, no existing text changes, locked Lecture 01 to 18 files untouched, plain wording rules for every new sentence, full workspace parity, tests against the known baseline.

| Member | Where | Problem | Fix |
| --- | --- | --- | --- |
| Gideon | sheet collections | The first build wrote the same notes into 36 teaching version files that the apps never read for these pages. | Removed. The sheet pages are not versioned collections, so one copy in `module4/data.json` is enough. |
| Gideon | sheet pages | Answers sat in the notes in plain view, so a question could not be tried first. | Notes list the questions only. Answers are behind "Show the answer", the same block used under the lecture slides. |
| Vera | practice test | The first weighted test gave 32, 14 and 14, because a question was counted by the slides it cites and not by its own lecture. | Counted by its own lecture. Checked on screen as 30, 15 and 15. |
| Vera | modern pack copies | Module II questions on Lectures 17 and 18 that cite a Lecture 16 slide were copied beside their Module III copies, so they appeared twice. | An entry is placed by its own lecture. The test fixes Lecture 17 at 50 questions. |
| Sage | topic placement | Final Review 15 and 16 (agentic systems) landed in the LLM sequences topic, because two topics teach the same slide. | Ties go to the topic that shares the most words with the question. Review lab 6 is placed by hand with the consonants. |
| Rook | topic marks | Heads and layers was marked Not on his review sheets, which reads as low priority although he called them exam questions. | Three topics he named in class carry their own mark, and the scope text says why. |
| Flint | template | Drawn answers of the Exam 2 review (three spectra) were dropped by the template. | The template passes `ansImg` through. Modules I and III have none, so their files are unchanged. |
| Ada | test and quiz wording | The Module IV practice page said first-half archive, and the two sheets showed as empty quizzes. | Module IV has its own wording, and collections without questions are left out of its quiz list. |
| Cato | process | The test size of 60 and the split of one half, one quarter and one quarter are choices made here. Only "at least half new material" is his. | Reported to Jordan as a choice that can be changed in one line. No halt. |

**Unresolved, reported to Jordan.** His own answers from December 3 are still not in the studio. The Final Review answers remain written from the course material and checked against the TA key. The studio still opens on the module last used, and on Module II for a new browser.

**Sign-off.** Margaret. 93 tests, 73 pass, the same 20 known failures as before. Both workspaces checked on screen with no console errors.

## Answer key for his Final Review sheet · December 4, 2026

Jordan supplied `LING285_Fa26_Exam 3 Review_tensor.pdf` (kept as `sources/final-review-answer-key.pdf`), the answer key for the 33 questions.

**Compared, question by question.** 32 of 33 answers already agreed. No answer in the studio was wrong.

**Added from the key.** Its example words (nose, goat, dune), effective stiffness (6), the 150 Hz spectrum (10), the three parts of the name SGD (12), the 1 in 10 baseline (14), pipeline (15), next-token prediction and the cloze task (17), neural encoder and joint training (18), local relationships and multilingual models (19), stiffness as the learning rate (23), nods (27), and three more difficulties (28). Its drawings for questions 10, 11 and 25 are under those answers.

**Vera, source against fact.**
1. Question 9. The key says that raising the mass at point B "increases frequency for mode 1 and mode 2." This contradicts question 7 of the same key and the course, where added mass at a place that moves lowers the frequency. The studio keeps "go down." Flagged to Jordan.
2. Question 23c. In the key's drawing the fast curve is labelled lower stiffness or learning rate and the slow curve is labelled high. Its own text says the opposite. The drawing is left out. Flagged to Jordan.
3. Question 12. The key's descent equation has x[1] on both sides. The studio gives the step in words.
4. Question 8. The key answers "No" and adds that the question is not carefully worded. The studio answers no for the three marked points.

**Cato.** Nothing dropped. The two discrepancies are reported, not silently corrected.
