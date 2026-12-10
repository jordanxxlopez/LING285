/* Order switch for Module IV (added 2026-12-09 at Jordan's request).
   "Original" (the default) is Module IV exactly as it was built: his review sheets first, then Lectures 17 to 21,
   11 to 16 and 01 to 10, with his review questions first in each topic.
   "Organized" shows the same text in lecture order, Lecture 01 to Lecture 21, with his two review sheets last.
   Inside each topic the notes and the questions are put in lecture order too. No note, question or answer is
   changed. Only the few sentences that describe the order are swapped for ones that match the new order.
   The choice is saved in this browser. The lecture list and the collections are reordered by module4/overlay.js,
   the workspace panels by module4/modern/content.js, and the study pages (window.LING285_MODULE4) here. */
(() => {
  'use strict';
  const KEY = 'ling285-module4-order';
  let mode = 'original';
  try { if (localStorage.getItem(KEY) === 'organized') mode = 'organized'; } catch { /* storage blocked */ }
  window.LING285_MODULE4_ORDER = mode;

  // A stable sort that gives an item with no key the key of the item before it, so a Predicted question
  // stays right after the question it was written from.
  const ordered = (list, keyOf) => {
    let last = [-1];
    return list.map((item, i) => { const k = keyOf(item); if (k) last = k; return {item, i, k: last}; })
      .sort((a, b) => { for (let j = 0; j < Math.max(a.k.length, b.k.length); j++) { const d = (a.k[j] ?? 0) - (b.k[j] ?? 0); if (d) return d; } return a.i - b.i; })
      .map(x => x.item);
  };
  const firstLecture = text => { const m = String(text || '').match(/Lectures? (\d+)/); return m ? [+m[1]] : null; };
  // A note card goes by the first slide it names, for example "Lecture 17 · p5" or "Also know · Lectures 12, 13 and 14".
  const blockKey = b => { const m = String(b.ref || '').match(/Lectures? (\d+)(?:[^·]*· p(\d+))?/); return m ? [+m[1], m[2] ? +m[2] : 999] : null; };
  // A question goes by when it was given. His review sheets for the final come after Lecture 21.
  const questionKey = q => {
    const s = String(q.source || '');
    if (/^Exam 1/.test(s)) return [1];
    if (/^(Lab|Based on HW5|Exam 2)/.test(s)) return [11];
    if (/^(His question|Predicted \(Lectures 17)/.test(s)) return [17];
    if (/^(Predicted \(Lectures 19|From class, Nov 17)/.test(s)) return [19];
    if (/^From class, Nov 19/.test(s)) return [20];
    if (/^(Predicted \(Lecture 21|From class, Dec)/.test(s)) return [21];
    if (/^(Final Review|Review lab)/.test(s)) return [30];
    return null;   // a plain Predicted question stays with the one before it
  };
  const organizeTopics = topics => ordered(topics, t => firstLecture(t.lectures)).map(t => ({...t,
    ...(Array.isArray(t.blocks) ? {blocks: ordered(t.blocks, blockKey)} : {}),
    ...(Array.isArray(t.questions) ? {questions: ordered(t.questions, questionKey)} : {})}));
  window.LING285_MODULE4_ORGANIZE = {ordered, blockKey, questionKey, organizeTopics};

  const M = window.LING285_MODULE4;
  if (M && mode === 'organized') {
    for (const v of Object.values(M.versions || {})) {
      if (Array.isArray(v.topics)) v.topics = organizeTopics(v.topics);
      if (Array.isArray(v.flags)) v.flags = v.flags.map(f => f
        .replace('What is new is the order, and that his review questions for the final come first in each topic.',
          'What is new is that the whole course is in one place, and that his review questions for the final are placed in the topic that teaches them.')
        .replace(/^Study order\. .*$/,
          'Lecture order. The topics, the notes and questions in each topic, the lectures and the review guide all run from Lecture 01 to Lecture 21. His two review sheets for the final come after Lecture 21, as the last two collections of this module. The marks On his Final Review, On the review lab and the three topics he named in class show what to look at first.'));
    }
    if (M.bytopic && Array.isArray(M.bytopic.topics)) M.bytopic.topics = organizeTopics(M.bytopic.topics);
    if (M.study) {
      M.study.lead = 'If you study only one page for the final, study this one. It holds the whole course in one place, in lecture order. The Exam 1 material comes first, then the Exam 2 material, then the LLM part, which is Lectures 17 to 21. At least half of the final is on the LLM part. In each topic the notes and the questions also run in lecture order, so the questions from his Final Review sheet and from the Final review lab come last. Each question has its answer. The notes are the same notes as on the study pages of Modules I, II and III.';
      M.study.askLead = 'Every question he has given for the final, placed in the topic that teaches it. In each topic the questions run in lecture order. The questions from the Exam 1 review and Exam 1 come first, then the Exam 2 questions, then the questions on Lectures 17 to 21. His Final Review and review lab questions come last. The questions marked Predicted are written from the slides. They are predictions, not confirmed exam questions.';
      M.study.focusLabel = 'Final exam focus (his review questions, with answers)';
    }
    const sets = M.review && M.review.sets;
    if (Array.isArray(sets)) {
      const order = ['review', 'exam', 'e2', 'his', 'kept', 'new', 'moshi', 'final', 'lab'];
      M.review.sets = [...order.map(id => sets.find(s => s.id === id)).filter(Boolean), ...sets.filter(s => !order.includes(s.id))];
      M.review.lead = 'Every question he has given, with its answer, in one place, in lecture order. His Exam 1 review and Exam 1 come first, then his Exam 2 review, then the questions on Lectures 17 to 21, and then his two review sheets for the final.';
      M.review.note = 'The last two sets are his review sheets for the final. Each of their questions is also in its topic on the Study this first page, and under the notes of the slide it belongs to in every lecture collection. The same two sheets can be read page by page as the last two collections of this module.';
    }
  }

  if (typeof document === 'undefined') return;
  // The switch sits under the module buttons while Module IV is open.
  const place = () => {
    const box = document.getElementById('courseModuleButtons');
    const old = document.getElementById('module4Order');
    if (!box || box.dataset.active !== '4') { if (old) old.remove(); return; }
    if (old && old.previousElementSibling === box) return;
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'module4Order';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Module IV order');
    wrap.innerHTML = '<span class="m4o-title">Module IV order</span><div class="m4o-row">' +
      '<button type="button" data-order="original">Original</button>' +
      '<button type="button" data-order="organized">Organized · Lecture 01 to 21</button></div>';
    for (const b of wrap.querySelectorAll('button')) {
      b.setAttribute('aria-pressed', String(b.dataset.order === mode));
      b.addEventListener('click', () => {
        if (b.dataset.order === mode) return;
        try { localStorage.setItem(KEY, b.dataset.order); } catch { /* storage blocked */ }
        location.reload();
      });
    }
    box.after(wrap);
  };
  const style = document.createElement('style');
  style.textContent = `
    #module4Order{display:flex;flex-direction:column;gap:6px;margin:10px 10px 4px;font-size:.85em}
    #module4Order .m4o-title{font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:.78em;opacity:.8}
    #module4Order .m4o-row{display:flex;flex-wrap:wrap;gap:6px}
    #module4Order button{font:inherit;cursor:pointer;padding:6px 12px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;opacity:.75}
    #module4Order button[aria-pressed="true"]{opacity:1;font-weight:700;background:rgba(127,127,127,.22)}`;
  const start = () => {
    document.head.appendChild(style);
    place();
    new MutationObserver(place).observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['data-active']});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
