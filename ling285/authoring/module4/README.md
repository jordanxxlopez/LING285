# Module IV · the cumulative final

Module IV brings the whole course together for the final (Thursday, December 10, 2026, 11:00am to 1:00pm).
It owns no lecture and no notes. Everything it shows is taken from Modules I, II and III, so an answer is
written in one place only.

## What it adds

- **His two review sheets as collections.** `final-review` (5 pages, 33 questions) and `final-review-lab`
  (15 pages, 45 questions, the student copy). Each page shows the sheet and lists its questions. Each answer
  is under the page behind "Show the answer".
- **Every lecture, in study order.** The sheets, then Lectures 17 to 21, then 11 to 16, then 01 to 10.
- **Study this first · Final exam, Notes by topic and the review guide** (`modern/module4.js`). 47 topics. His
  Final Review and review lab questions come first in the topic that teaches their slides. Each topic is marked
  On his Final Review, On the review lab, He called these exam questions, He said this can be asked, or Not on
  his review sheets.
- **A weighted practice test.** 60 questions, half from Lectures 17 to 21, one quarter from 11 to 16 and one
  quarter from 01 to 10 (`assessmentPolicy.weights` in `module4/data.json`, `weightedModuleSample` in both apps).
- **Its own practice record.** Questions and panel entries are copied at load with ids ending `-m4`.

## Files

| File | What it is |
| --- | --- |
| `authoring/module4/build_module4.py` | writes `module4/data.json` and renders the sheet pages to `assets/slides/final-review*/` |
| `authoring/module4/make_module4.py` | writes `topics.json`, `exam.json`, `meta.json` here from the other modules, for `module_template.py` |
| `module4/overlay.js` | merges the layer into `data.json` at load, after `module3/overlay.js` |
| `module4/modern/content.js` | copies the modern panel entries of Modules I to III for Module IV |
| `modern/module4.js` | generated study pages (`window.LING285_MODULE4`) |
| `tests/module4.test.cjs` | six checks, including that no note text differs from its source module |

## Rebuild

```
python3 ling285/authoring/module4/build_module4.py
python3 ling285/authoring/module4/make_module4.py
python3 ling285/authoring/module_template.py ling285/authoring/module4
python3 ling285/authoring/module3/review_on_slides.py
node --test ling285/tests/module4.test.cjs ling285/tests/module3.test.cjs
```

Run these after any change to Module III (`build_layer.py`), to a review answer in
`module3/final_review.py` or `module3/lab_review.py`, or to the Module I topics. Then raise the `?v=module4-N`
number in both `index.html` files. If `app.js` changed, update `sourceAppSha256` in `modern/build-manifest.json`.

## Adding to it

- A new lecture in Module III appears here once it is added to `LECTURES` in `build_module4.py`.
- A question moved to another topic goes in `PLACED` in `make_module4.py`. A topic he names in class goes in `SAID`.
- The answer key for his Final Review sheet (`sources/final-review-answer-key.pdf`) was folded into the Module III answer files on December 4. Any later answers of his go into the same files, and Module IV follows on rebuild.
