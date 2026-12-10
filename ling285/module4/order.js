/* Order switch for Module IV (added 2026-12-09 at Jordan's request).
   "Course order" (the default) runs Lecture 01 to Lecture 21, then his two review sheets.
   "Original order" is the first study order: his review sheets, then Lectures 17 to 21, 11 to 16 and 01 to 10.
   The choice is saved in this browser. The lecture list is reordered by module4/overlay.js, and the study pages
   (window.LING285_MODULE4, modern workspace) are reordered here before the app reads them. */
(() => {
  'use strict';
  const KEY = 'ling285-module4-order';
  let mode = 'course';
  try { if (localStorage.getItem(KEY) === 'original') mode = 'original'; } catch { /* storage blocked */ }
  window.LING285_MODULE4_ORDER = mode;

  const M = window.LING285_MODULE4;
  if (M && mode === 'original') {
    const part = t => ({m3: 0, m2: 1, m1: 2})[String(t.id).slice(0, 2)] ?? 3;
    for (const v of Object.values(M.versions || {})) {
      if (Array.isArray(v.topics)) v.topics = v.topics.map((t, i) => [t, i]).sort((a, b) => part(a[0]) - part(b[0]) || a[1] - b[1]).map(x => x[0]);
    }
    if (M.study) M.study.lead = 'If you study only one page for the final, study this one. It holds the whole course in one place. The LLM part comes first, which is Lectures 17 to 21, because at least half of the final is on it. The Exam 2 material comes next, and the Exam 1 material comes last. In each topic, the questions from his Final Review sheet and from the Final review lab come first, and each one has its answer. The notes are the same notes as on the study pages of Modules I, II and III.';
    const sets = M.review && M.review.sets;
    if (Array.isArray(sets)) {
      const first = ['final', 'lab', 'e2', 'exam', 'review'];
      M.review.sets = [...first.map(id => sets.find(s => s.id === id)).filter(Boolean), ...sets.filter(s => !first.includes(s.id))];
      M.review.lead = 'Every question he has given, with its answer, in one place. His two review sheets for the final come first, then his Exam 2 review, Exam 1 and his Exam 1 review, and then the predicted questions on Lectures 17 to 21.';
      M.review.note = 'The first two sets are his review sheets for the final. Each of their questions is also first in its topic on the Study this first page, and under the notes of the slide it belongs to in every lecture collection. The same two sheets can be read page by page as the first two collections of this module.';
    }
  }

  // The switch sits under the module buttons while Module IV is open.
  const place = () => {
    const box = document.getElementById('courseModuleButtons');
    const old = document.getElementById('module4Order');
    if (!box || box.dataset.active !== '4') { if (old) old.remove(); return; }
    if (old && old.previousElementSibling === box) return;
    if (old) old.remove();
    const label = document.createElement('label');
    label.id = 'module4Order';
    label.style.cssText = 'display:flex;flex-direction:column;gap:4px;margin:10px 10px 4px;font-size:.85em';
    label.innerHTML = '<span>Module IV order</span><select aria-label="Module IV order">' +
      '<option value="course">Course order · Lecture 01 to 21</option>' +
      '<option value="original">Original order · review sheets and newest lectures first</option></select>';
    const select = label.querySelector('select');
    select.value = mode;
    select.addEventListener('change', () => {
      try { localStorage.setItem(KEY, select.value); } catch { /* storage blocked */ }
      location.reload();
    });
    box.after(label);
  };
  const start = () => { place(); new MutationObserver(place).observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['data-active']}); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
