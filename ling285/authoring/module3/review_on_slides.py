"""Put his review questions under the notes of the slides they belong to.

Writes ling285/module3/review-questions.js. The file holds every Final Review question and every
Final review lab question, with its answer, its figure and the slides it belongs to (from
PLACES in lab_review.py). When a lecture collection is open, in either workspace, the script
adds a "His review questions on this slide" block under that slide's notes. Each question is
closed until it is opened, and its answer stays hidden until it is asked for, so the notes can
be read first, the question tried, and the answer checked after.

Lecture 20 repeats the Lecture 19 slides, so a question placed on a Lecture 19 slide is also
placed on the same Lecture 20 slide. Each question is also placed on the page of his review sheet
that asks it (the two Module IV collections), so the sheet can be worked through page by page.

Run after make_module3.py (build_layer.py runs it):
  python3 ling285/authoring/module3/review_on_slides.py
"""
from pathlib import Path
import json,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent
sys.path.insert(0,str(HERE));sys.path.insert(0,str(A))
from lab_review import LAB,FINAL_PLACES
from studio_data import load
sys.path.insert(0,str(A/'module4'))
from build_module4 import sheet_places   # the pages of his two review sheets (Module IV collections)

# The drawings from the answer key for his Final Review sheet (sources/final-review-answer-key.pdf).
# The key's drawing for question 23 is left out, because its two curves are labelled the wrong way round.
KEY_DRAWINGS={10:('assets/final-review/key-q10-spectrum.png','The spectrum from the answer key. Amplitude is on the vertical axis and frequency in Hz is on the horizontal axis. There are three spikes of the same height, for Mode 1 at 150, Mode 2 at 300 and Mode 3 at 450.'),
              11:('assets/final-review/key-q11-spectrogram.png','The spectrogram from the answer key. Frequency is on the vertical axis and time is on the horizontal axis. The lines for Mode 1 and Mode 3 are flat and then slope down. The line for Mode 2 stays flat.'),
              25:('assets/final-review/key-q25-spectrum.png','The spectrum from the answer key for a fixed-fixed system. There are three spikes of the same height, for Mode 1 at 200 Hz, Mode 2 at 400 Hz and Mode 3 at 600 Hz.')}

def final_items():
    exam=json.loads((HERE/'exam.json').read_text())['review']['sets']
    return next(s for s in exam if s['id']=='final')['items']

def build():
    data=load();pages={(c['id'],s['page']) for c in data['collections'] for s in c['sections']}
    def places(listed):
        out=[]
        for collection,page in listed:
            for target in ([collection,'lecture20'] if collection=='lecture19' else [collection]):
                assert (target,page) in pages,('no such slide',target,page)
                key=f'{target}-p{page:03}'
                if key not in out:out.append(key)
        return out
    items=[]
    for it in final_items():
        items.append(dict(id=f'final-{it["number"]}',source=f'Final Review {it["number"]}',kind='His Final Review sheet',q=it['question'],a=it['answer'].split('\n\n'),
                          **({'img':it['img'],'alt':it.get('alt','')} if it.get('img') else {}),
                          **({'aimg':KEY_DRAWINGS[it['number']][0],'aalt':KEY_DRAWINGS[it['number']][1]} if it['number'] in KEY_DRAWINGS else {}),places=places(FINAL_PLACES[it['number']])))
    assert len(items)==33
    for it in LAB:
        items.append(dict(id=f'lab-{it["number"]}',source=f'Review lab {it["number"]}',kind='Final review lab · '+it['part'],q=it['question'],a=it['answer'].split('\n\n'),
                          **({'img':it['img'],'alt':it.get('alt','')} if it.get('img') else {}),places=places(it['places'])))
    sheets=sheet_places()
    for it in items:it['places']=it['places']+sheets.get(it['id'],[])
    assert all(any(p.startswith('final-review') for p in it['places']) for it in items),'every question is on a sheet page'
    for it in items:
        for k in ('img','aimg'):
            if it.get(k):assert (ROOT/it[k]).exists(),it[k]
    script=TEMPLATE.replace('__ITEMS__',json.dumps(items,ensure_ascii=False,indent=1))
    (ROOT/'module3/review-questions.js').write_text(script)
    slides={p for it in items for p in it['places'] if not p.startswith('final-review')}
    return len(items),len(slides),len({p.rsplit('-p',1)[0] for p in slides})

TEMPLATE=r"""/* His review questions, shown under the notes of the slide each one belongs to.

   Written by authoring/module3/review_on_slides.py. The questions are from his Final Review sheet
   (December 2, 2026), checked against its answer key, and from the Final review lab of November 30
   with its TA answer key. Each
   question stays closed until it is opened, so the notes can be read first. Nothing is stored. */
(() => {
  'use strict';
  if (window.LING285_REVIEW_QUESTIONS) return;
  const items = __ITEMS__;
  window.LING285_REVIEW_QUESTIONS = items;
  const bySlide = new Map();
  for (const item of items) for (const place of item.places) {
    if (!bySlide.has(place)) bySlide.set(place, []);
    bySlide.get(place).push(item);
  }
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const style = document.createElement('style');
  style.textContent = `
    .review-qs{margin:18px 0 4px;padding:14px 16px;border:1px solid rgba(122,31,61,.22);border-radius:14px;background:rgba(255,255,255,.72)}
    .review-qs>h4{margin:0 0 4px;font-size:.95rem;letter-spacing:.01em}
    .review-qs>p{margin:0 0 10px;font-size:.84rem;opacity:.75}
    .review-qs details{border-top:1px solid rgba(122,31,61,.14);padding:9px 0}
    .review-qs summary{cursor:pointer;font-weight:600;line-height:1.45;list-style-position:outside}
    .review-qs .review-src{display:inline-block;margin-right:8px;padding:1px 8px;border-radius:999px;background:rgba(122,31,61,.1);font-size:.74rem;font-weight:700;white-space:nowrap}
    .review-qs figure{margin:10px 0}
    .review-qs img{max-width:min(100%,560px);height:auto;border-radius:8px;background:#fff}
    .review-qs .review-answer p{margin:8px 0;line-height:1.6}
    .review-qs .review-kind{font-size:.76rem;opacity:.7;margin-top:6px}
    .review-qs details.review-reveal{border-top:0;padding:4px 0 2px}
    .review-qs details.review-reveal>summary{display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid rgba(122,31,61,.35);font-size:.84rem;font-weight:700;list-style:none}
    .review-qs details.review-reveal>summary::-webkit-details-marker{display:none}
    .review-qs details.review-reveal[open]>summary{opacity:.6}
    @media print{.review-qs details:not([open]){display:none}}
  `;
  document.head.appendChild(style);
  const card = item => `<details data-review-question="${esc(item.id)}"><summary><span class="review-src">${esc(item.source)}</span>${esc(item.q)}</summary>` +
    (item.img ? `<figure><img src="${esc(item.img)}" alt="${esc(item.alt || 'Figure for this question')}" loading="lazy"></figure>` : '') +
    `<details class="review-reveal"><summary>Show the answer</summary><div class="review-answer">${item.a.map(p => `<p>${esc(p)}</p>`).join('')}${item.aimg ? `<figure><img src="${esc(item.aimg)}" alt="${esc(item.aalt)}" loading="lazy"><figcaption class="review-kind">The drawing from the answer key</figcaption></figure>` : ''}<div class="review-kind">${esc(item.kind)}</div></div></details></details>`;
  function place() {
    for (const section of document.querySelectorAll('details.source-section[data-section]')) {
      const list = bySlide.get(section.dataset.section);
      if (!list || section.querySelector('.review-qs')) continue;
      const body = section.querySelector('.section-body') || section;
      const pair = body.querySelector('.section-pair');
      const block = document.createElement('div');
      block.className = 'review-qs';
      const sheet = section.dataset.section.startsWith('final-review');
      block.innerHTML = (sheet ? `<h4>The questions on this page, with their answers · ${list.length}</h4><p>Open a question, answer it yourself, then show the answer.</p>`
        : `<h4>His review questions on this slide · ${list.length}</h4><p>Read the notes first. Open a question, answer it yourself, then show the answer.</p>`) + list.map(card).join('');
      if (pair && pair.nextSibling) body.insertBefore(block, pair.nextSibling); else body.appendChild(block);
    }
  }
  let queued = false;
  const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; place(); }); };
  const start = () => { new MutationObserver(schedule).observe(document.body, {childList: true, subtree: true}); place(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
"""

if __name__=='__main__':
    n,slides,lectures=build()
    print('review questions on slides ·',n,'questions on',slides,'slides in',lectures,'lectures')
