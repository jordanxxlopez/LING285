// Module IV is the cumulative final. It owns no lecture: it lists every lecture of Modules I, II and III, adds his
// two review sheets as collections, and builds its study pages from the text the other modules already have.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),text=f=>fs.readFileSync(path.join(root,f),'utf8'),read=f=>JSON.parse(text(f));
const layer=read('module4/data.json'),module4=layer.modules[0],locked=read('data.json'),third=read('module3/data.json');
const win={};vm.runInNewContext(text('modern/module4.js'),{window:win});const M=win.LING285_MODULE4;
const BANNED=/\b(?:the lecture|this lecture|the professor|in class)\b|\bpictur|[;→]/i;

// Both layers merged the way the page does it: module3/overlay.js first, then module4/overlay.js.
async function merged(){
 const files=async url=>{const f=String(url).replace(/^.*\/ling285\//,'').split('?')[0];const full=path.join(root,f);
  return fs.existsSync(full)?{ok:true,json:async()=>JSON.parse(fs.readFileSync(full,'utf8'))}:{ok:false};};
 class Res{constructor(body){this.body=body;this.ok=true;}async json(){return JSON.parse(this.body);}}
 const ctx={window:{fetch:files},document:{baseURI:'http://x/ling285/'},URL,Response:Res,Promise,JSON,Array,Object,Set};ctx.window.window=ctx.window;
 vm.runInNewContext(text('module3/overlay.js'),ctx);vm.runInNewContext(text('module4/overlay.js'),ctx);
 return {data:await (await ctx.window.fetch('data.json')).json(),fetch:ctx.window.fetch};
}

test('the layer lists the whole course and puts his two review sheets first',()=>{
 assert.deepEqual(layer.modules.map(m=>m.id),['module4']);assert.equal(module4.cumulative,true);assert.equal(layer.questions.length,0);
 assert.deepEqual(module4.lectureIds.slice(0,2),['final-review','final-review-lab']);
 const every=[...locked.modules.flatMap(m=>m.lectureIds),...third.modules[0].lectureIds];
 assert.deepEqual([...module4.carriedLectureIds].sort(),[...new Set(every)].sort(),'every lecture of Modules I, II and III, once');
 assert.deepEqual(module4.lectureIds.slice(2,7),['lecture17','lecture18','lecture19','lecture20','lecture21'],'the LLM part comes right after the sheets');
 assert(!locked.modules.some(m=>m.id==='module4')&&!locked.collections.some(c=>/^final-review/.test(c.id)),'the locked course data is untouched');
 const w=module4.assessmentPolicy.weights;assert.equal(w.reduce((a,g)=>a+g.share,0),1);assert(w[0].share>=.5&&w[0].lectures.includes('lecture21'),'at least half on Lectures 17 to 21');
 assert.deepEqual(w.flatMap(g=>g.lectures).sort(),[...module4.carriedLectureIds].sort());
});

test('each sheet is a collection of its own pages, and every one of his questions is on a page',()=>{
 const [final,lab]=layer.collections;assert.equal(final.sections.length,5);assert.equal(lab.sections.length,15);
 for(const c of layer.collections)for(const [i,s] of c.sections.entries()){
  assert.equal(s.page,i+1);assert.equal(s.id,`${c.id}-p${String(i+1).padStart(3,'0')}`);assert(fs.existsSync(path.join(root,s.image)),s.image);
  assert(s.teaching.length>=1&&s.sourceText.length>20,s.id);
  for(const t of s.teaching){assert.match(t.text,/^\*\*(Final Review|Review lab) \d+\.\*\* /);assert.equal(t.children.length,0,'the answer stays behind Show the answer');}
 }
 assert(fs.existsSync(path.join(root,final.pdfFile))&&fs.existsSync(path.join(root,lab.pdfFile)));
 const w={};vm.runInNewContext(text('module3/review-questions.js'),{window:w,document:{createElement:()=>({}),head:{appendChild(){}},readyState:'loading',addEventListener(){}},requestAnimationFrame(){},MutationObserver:function(){}});
 const pages=new Set(layer.collections.flatMap(c=>c.sections.map(s=>s.id))),used=new Set();
 for(const it of w.LING285_REVIEW_QUESTIONS){const own=it.places.filter(p=>/^final-review/.test(p));assert(own.length>=1,it.id);for(const p of own){assert(pages.has(p),p);used.add(p);}
  if(/^final-/.test(it.id))assert(own.some(p=>/^final-review-p/.test(p)),it.id+' is on the Final Review sheet');else assert(own.some(p=>/^final-review-lab-p/.test(p)),it.id+' is on the lab sheet');}
 assert.equal(used.size,20,'every sheet page has its questions');
 // A sheet page lists as many questions as it has answers under it.
 for(const c of layer.collections)for(const s of c.sections)assert.equal(s.teaching.length,w.LING285_REVIEW_QUESTIONS.filter(it=>it.places.includes(s.id)).length,s.id);
});

test('the overlay adds Module IV after Module III and copies the practice questions under their own ids',async()=>{
 const {data,fetch}=await merged();
 assert.deepEqual(data.modules.map(m=>m.id),['module1','module2','module3','module4']);
 const own=data.questions.filter(q=>q.moduleId==='module4');assert.equal(new Set(data.questions.map(q=>q.id)).size,data.questions.length);
 assert(own.every(q=>q.id.endsWith('-m4')));assert.equal(data.modules[3].questionCount,own.length);
 const lec=q=>q.lectureId||q.sources[0].collection,count=id=>own.filter(q=>lec(q)===id).length;
 for(const id of module4.carriedLectureIds)assert(count(id)>0,id+' has practice questions in Module IV');
 // Lectures 17 and 18 come from the Module III copies only, so no question appears twice.
 assert.equal(count('lecture17'),data.questions.filter(q=>q.moduleId==='module3'&&q.lectureId==='lecture17').length);
 assert.equal(own.length,data.questions.filter(q=>q.moduleId==='module1'&&module4.carriedLectureIds.includes(lec(q))).length+data.questions.filter(q=>q.moduleId==='module3').length+data.questions.filter(q=>q.moduleId==='module2'&&!['lecture17','lecture18'].includes(q.lectureId)).length);
 for(const id of ['final-review','final-review-lab','lecture01','lecture21'])assert(data.collections.some(c=>c.id===id),id);
 assert(data.guide.some(g=>(g.moduleIds||[]).includes('module4')));
 // The other modules are exactly as they were without the Module IV layer.
 assert.equal(data.questions.filter(q=>q.moduleId==='module2').length,locked.questions.filter(q=>q.moduleId==='module2').length);
 // A teaching version that names its modules is offered in Module IV too. Versions without a list are left alone.
 const notes=await (await fetch('modern/transcripts-notes-v10-1.json')).json();assert(notes.availableModules.includes('module4')&&notes.collections.lecture19&&notes.collections.lecture01);
 const plain=await (await fetch('transcripts-v18.json')).json();assert.equal(plain.availableModules,undefined);assert(plain.collections.lecture21);
});

test('the study page reuses the text of Modules I, II and III and adds nothing of its own',()=>{
 assert.equal(M.moduleId,'module4');assert.equal(Object.keys(M.versions).join(),'module4-v1,module4-v2,module4-v3');
 const topics=M.versions['module4-v1'].topics;assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
 const main=t=>t.blocks.map(b=>b.main||(b.items||[]).join(' ')).join('|');
 const w3={};vm.runInNewContext(text('modern/module3.js'),{window:w3});const w1={};vm.runInNewContext(text('modern/module1.js'),{window:w1});const w2={};vm.runInNewContext(text('modern/essentials.js'),{window:w2});
 const source=new Map([...w3.LING285_MODULE3.versions['module3-v1'].topics.map(t=>[t.id,t]),...w1.LING285_MODULE1.versions['module1-v1'].topics.map(t=>[t.id,t]),...w2.LING285_ESSENTIALS.versions['exam2-v12'].topics.map(t=>['m2-'+t.id,t])]);
 for(const t of topics){const s=source.get(t.id);assert(s,t.id+' comes from another module');assert.equal(t.title,s.title);assert.equal(main(t),main(s),t.id+' notes are unchanged');
  for(const q of s.questions)assert(t.questions.some(x=>x.q===q.q&&x.a===q.a),`${t.id} keeps "${q.q.slice(0,40)}"`);}
 assert.equal(topics.length,w3.LING285_MODULE3.versions['module3-v1'].topics.length+w1.LING285_MODULE1.versions['module1-v1'].topics.length+11);
 // The LLM part comes first, then the Exam 2 material, then the Exam 1 material.
 const part=t=>t.id.slice(0,2);assert.equal([...new Set(topics.map(part))].join(),'m3,m2,m1');
 // The class version adds what he said in class to the Lecture 17 to 21 topics only.
 const v3=M.versions['module4-v3'].topics;assert(v3.find(t=>t.id==='m3-duplex').blocks.length>topics.find(t=>t.id==='m3-duplex').blocks.length);
 assert.equal(v3.find(t=>t.id==='m1-consonants').blocks.length,topics.find(t=>t.id==='m1-consonants').blocks.length);
});

test('his review questions for the final come first in their topic, each one once, and set the topic\'s mark',()=>{
 const topics=M.versions['module4-v1'].topics,his=q=>/^(Final Review|Review lab) \d+$/.test(q.source),seen=[];
 for(const t of topics){
  const flags=t.questions.map(his),first=flags.indexOf(false);
  if(first>=0)assert(!flags.slice(first).some(Boolean)||t.id.startsWith('m3-'),t.id+' has his review questions first');
  const mine=t.questions.filter(his).map(q=>q.source);seen.push(...mine);
  const said={'m3-heads-layers':'He called these exam questions','m3-mimi':'He said this can be asked','m3-moshi-training':'He said this can be asked'};
  assert.equal(t.tier,mine.some(s=>s.startsWith('Final Review'))?'On his Final Review':mine.length?'On the review lab':said[t.id]||'Not on his review sheets',t.id);
  for(const q of t.questions){assert(q.q.trim()&&q.a.trim());assert(!BANNED.test(q.a),`${t.id}: ${q.a.slice(0,60)}`);if(q.img)assert(fs.existsSync(path.join(root,q.img)),q.img);if(q.ansImg)assert(fs.existsSync(path.join(root,q.ansImg)),q.ansImg);}
 }
 assert.equal(seen.length,78);assert.equal(new Set(seen).size,78,'33 Final Review and 45 review lab questions, each in one topic');
 assert(topics.some(t=>t.questions.some(q=>q.ansImg)),'the drawn answers from the Exam 2 review are kept');
 const sets=M.review.sets;assert.equal(sets.map(s=>s.id).join(),'final,lab,e2,exam,review,his,kept,new,moshi');
 assert.equal(sets.slice(0,5).map(s=>s.items.length).join(),'33,45,21,25,20');
 for(const s of sets)for(const it of s.items)if(it.img)assert(fs.existsSync(path.join(root,it.img)),it.img);
 for(const text of [M.study.lead,M.study.askLead,M.review.lead,M.review.note,M.bytopic.lead])assert(!/\bpictur|[;→=]/i.test(text));
});

test('the modern workspace copies every panel entry for Module IV, and both pages load the layer in order',()=>{
 const ctx={window:{}};vm.createContext(ctx);for(const f of ['modern/plain.js','modern/content.js','module3/modern/content.js'])vm.runInContext(text(f),ctx);
 const before=JSON.parse(JSON.stringify(ctx.window.LING285_MODERN));vm.runInContext(text('module4/modern/content.js'),ctx);const pack=ctx.window.LING285_MODERN;
 const kept=new Set(['lecture17','lecture18']),lectures=x=>x.lectureId||x.collection?[x.lectureId||x.collection]:[...(x.points||[]),...(x.sources||[])].map(y=>y.collection).filter(Boolean);
 for(const key of ['qa','guides','asked','cards','contrasts','hard','connections','figures','questions','writing']){
  const want=before[key].filter(x=>x.moduleId==='module1'||x.moduleId==='module3'||(x.moduleId==='module2'&&!(lectures(x).length&&lectures(x).every(id=>kept.has(id))))).length+
   (key==='asked'?before.guides.filter(g=>g.moduleId==='module1').length:0);   // Module I's ask page is its guide questions
  assert.equal(pack[key].filter(x=>x.moduleId==='module4').length,want,key);
  assert.equal(pack[key].filter(x=>x.moduleId!=='module4').length,before[key].length,key+' keeps the other modules as they were');
  const ids=pack[key].map(x=>x.id).filter(Boolean);assert.equal(new Set(ids).size,ids.length,key+' ids are unique');
 }
 const q=pack.questions.filter(x=>x.moduleId==='module4');for(const id of module4.carriedLectureIds)assert(q.some(x=>x.lectureId===id),id);
 assert.equal(q.filter(x=>x.lectureId==='lecture17').length,50,'Lecture 17 once, from the Module III copies');
 assert(pack.summaries['final-review']&&pack.summaries['final-review-lab']);
 const modern=text('modern/index.html'),original=text('index.html');
 for(const html of [modern,original])assert(html.indexOf('module3/overlay.js')<html.indexOf('module4/overlay.js')&&html.indexOf('module4/overlay.js')<html.indexOf('app.js?'));
 assert(modern.indexOf('modern/module4.js')>0&&modern.indexOf('module3/modern/content.js')<modern.indexOf('module4/modern/content.js')&&modern.indexOf('module4/modern/content.js')<modern.indexOf('modern/app.js'));
 assert.match(text('modern/app.js'),/module4:window\.LING285_MODULE4/);assert.match(fs.readFileSync(path.join(root,'..','course-module-buttons.js'),'utf8'),/Module IV · Cumulative final/);
 for(const f of ['app.js','modern/app.js'])assert.match(text(f),/function weightedModuleSample/);
});

// The order switch (module4/order.js). Original is the default and leaves Module IV as built. Organized puts the same
// text in lecture order, Lecture 01 to Lecture 21, inside each topic too, with his review sheets last.
test('the order switch keeps every note and question and only changes the order',()=>{
 const run=mode=>{const w={};vm.runInNewContext(text('modern/module4.js'),{window:w});const before=JSON.stringify(w.LING285_MODULE4);
  vm.runInNewContext(text('module4/order.js'),{window:w,localStorage:{getItem:()=>mode}});return [JSON.parse(before),w.LING285_MODULE4];};
 const [o1,same]=run(null);assert.equal(JSON.stringify(same),JSON.stringify(o1));
 const [o,N]=run('organized'),bag=ts=>ts.flatMap(t=>[t.id,...(t.blocks||[]).map(b=>JSON.stringify(b)),...(t.questions||[]).map(q=>JSON.stringify(q))]).sort();
 const first=s=>+(String(s).match(/Lectures? (\d+)/)||[0,-1])[1];
 for(const [a,b] of [...Object.keys(N.versions).map(k=>[o.versions[k].topics,N.versions[k].topics]),[o.bytopic.topics,N.bytopic.topics]]){
  assert.equal(bag(b).join('\n'),bag(a).join('\n'));
  const L=b.map(t=>first(t.lectures));assert.equal(L.join(),[...L].sort((x,y)=>x-y).join());
 }
 assert.deepEqual([...N.review.sets.map(s=>s.id)].slice(-2),['final','lab']);
 const n=id=>+id.match(/\d+/)[0],ids=module4.lectureIds;assert.deepEqual(ids.slice(0,2),['final-review','final-review-lab']);
 const organized=[...module4.carriedLectureIds.slice().sort((a,b)=>n(a)-n(b)),...ids.filter(id=>!module4.carriedLectureIds.includes(id))];
 assert.deepEqual(organized.slice(0,2),['lecture01','lecture02']);assert.deepEqual(organized.slice(-2),['final-review','final-review-lab']);
});
