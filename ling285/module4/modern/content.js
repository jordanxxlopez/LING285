// Module IV (the cumulative final) in the modern workspace. Module IV owns no workspace entries. Every Q&A
// item, card, comparison, figure, practice question and writing prompt of Modules I, II and III is copied for
// Module IV under a new id, so the panels show the whole course and practice in Module IV is saved on its own.
(() => {
 const pack = window.LING285_MODERN;
 if (!pack || pack.module4Merged) return;
 pack.summaries = {...pack.summaries,
  'final-review': 'His **Final Review sheet** for the cumulative final, with all 33 questions. Each page shows the sheet, and the notes under it give every question on that page with its answer.',
  'final-review-lab': 'The **Final review lab** of November 30, with 45 questions in four parts. Each page shows the lab sheet, and the notes under it give every question on that page with the answer from the TA answer key.'};
 // Lectures 17 and 18 already have Module III copies in the plain wording, so their Module II originals are left out.
 const kept = new Set(['lecture17', 'lecture18']);
 // An entry belongs to its own lecture. Only an entry without one (a guide or a connection) is placed by the slides it cites.
 const lecturesOf = item => item.lectureId || item.collection ? [item.lectureId || item.collection] : [...(item.points || []), ...(item.sources || [])].map(x => x.collection).filter(Boolean);
 const wanted = item => item.moduleId === 'module3' || item.moduleId === 'module1' ||
  (item.moduleId === 'module2' && !(lecturesOf(item).length && lecturesOf(item).every(id => kept.has(id))));
 const order = {module3: 0, module2: 1, module1: 2};   // the LLM part first, then the Exam 2 and Exam 1 material
 // Order switch (module4/order.js): "organized" runs from Lecture 01 to Lecture 21 instead.
 const organized = window.LING285_MODULE4_ORDER === 'organized';
 const lectureNumber = item => { const id = lecturesOf(item)[0]; const m = id && String(id).match(/\d+/); return m ? +m[0] : null; };
 const arrange = list => {
  if (!organized) return list.sort((a, b) => order[a.moduleId] - order[b.moduleId]);
  const rank = {module1: 0, module2: 1, module3: 2};
  let last = 0;
  return list.map((item, i) => { const n = lectureNumber(item); if (n !== null) last = n; return {item, i, n: last, r: rank[item.moduleId] ?? 3}; })
   .sort((a, b) => a.r - b.r || a.n - b.n || a.i - b.i).map(x => x.item);
 };
 for (const key of ['qa', 'guides', 'asked', 'cards', 'contrasts', 'hard', 'connections', 'figures', 'questions', 'writing']) {
  const copies = arrange((pack[key] || []).filter(wanted)).map(item => ({
   ...JSON.parse(JSON.stringify(item)), id: item.id ? item.id + '-m4' : undefined, moduleId: 'module4',
   ...(item.bankKey ? {bankKey: item.bankKey + '-m4'} : {})}));
  pack[key] = [...pack[key], ...copies];
 }
 pack.module4Merged = true;
})();
