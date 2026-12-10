/* Module IV layer for the LING285 Study Studio: the cumulative final.

   Module IV owns no lecture. It lists every lecture of Modules I, II and III, and it adds his two
   review sheets as collections (module4/data.json, written by authoring/module4/build_module4.py).
   This script runs after module3/overlay.js and merges the Module IV entry into the course data as
   the app loads it. The practice questions and guide entries of the listed lectures are copied for
   Module IV under new ids, so practice in Module IV is saved apart from the other modules. */
(() => {
  'use strict';
  if (window.LING285_MODULE4_LAYER) return;
  window.LING285_MODULE4_LAYER = true;
  const earlier = window.fetch.bind(window);   // already merges the Module III layer
  const base = new URL('module4/', document.baseURI);
  let layer = null;
  const loadLayer = async () => {
    if (layer) return layer;
    try { const response = await earlier(new URL('data.json', base), {cache: 'no-cache'}); layer = response.ok ? await response.json() : null; } catch { layer = null; }
    return layer;
  };
  const has = (list, id) => list.some(item => item.id === id);
  function mergeData(data, add) {
    const module = (add.modules || [])[0];
    if (!module || has(data.modules, module.id)) return data;
    const listed = new Set(module.carriedLectureIds || []);
    // Lectures 17 and 18 were already copied for Module III in the plain wording. Module IV uses those copies.
    const third = data.modules.find(m => m.id === 'module3'), keptByThird = new Set(third?.carriedLectureIds || []);
    const lectureOf = q => q.lectureId || (q.sources || [])[0]?.collection;
    const wanted = q => listed.has(lectureOf(q)) && (q.moduleId === 'module3' || !(q.moduleId === 'module2' && third && keptByThird.has(lectureOf(q))));
    const questions = data.questions.filter(q => q.moduleId !== module.id && wanted(q)).map(q => ({...q, id: q.id + '-m4', moduleId: module.id}));
    data.questions.push(...questions.filter(q => !has(data.questions, q.id)));
    const seen = new Set();
    for (const entry of [...data.guide]) {
      const refs = entry.refs || [];
      if (seen.has(entry.title) || !refs.length || !refs.every(ref => listed.has(ref.collection))) continue;
      seen.add(entry.title);
      data.guide.push({...entry, moduleIds: [module.id]});
    }
    for (const collection of add.collections || []) {
      if (has(data.collections, collection.id)) continue;
      let lastLecture = -1;
      data.collections.forEach((item, index) => { if (item.role === 'lecture') lastLecture = index; });
      data.collections.splice(lastLecture + 1, 0, collection);
    }
    // Order switch (module4/order.js): "original" keeps the first study order, his sheets and then the newest lectures first.
    let lectureIds = module.lectureIds;
    try {
      if (localStorage.getItem('ling285-module4-order') === 'original') {
        const ids = module.carriedLectureIds || [], n = id => parseInt(id.replace(/\D/g, ''), 10);
        lectureIds = [...lectureIds.filter(id => !ids.includes(id)), ...[[17, 21], [11, 16], [1, 10]].flatMap(([a, b]) => ids.filter(id => n(id) >= a && n(id) <= b))];
      }
    } catch { /* storage blocked: keep course order */ }
    data.modules.push({...module, lectureIds, questionCount: questions.length, mcqCount: questions.filter(q => q.type === 'mcq').length,
      writtenCount: questions.filter(q => q.type !== 'mcq').length});
    return data;
  }
  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : input && input.url;
    const match = typeof url === 'string' && !/module[34]\//.test(url) &&
      url.split('?')[0].match(/^(?:\.\/)?((?:modern\/)?transcripts-[\w.-]+\.json|data\.json)$/);
    if (!match) return earlier(input, init);
    const [response, add] = await Promise.all([earlier(input, init), loadLayer()]);
    if (!response.ok || !add) return response;
    const body = await response.json();
    if (match[1] === 'data.json') mergeData(body, add);
    // A teaching version that names its modules is also offered in Module IV.
    else if (Array.isArray(body.availableModules) && !body.availableModules.includes('module4')) body.availableModules = [...body.availableModules, 'module4'];
    return new Response(JSON.stringify(body), {status: 200, headers: {'Content-Type': 'application/json'}});
  };
})();
