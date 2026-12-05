// Module III (Lecture 19 onward) is published from ling285/module3/ and merged at load time.
// These checks cover the layer itself and confirm the locked Lecture 01 to 18 files do not hold it.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8')),text=f=>fs.readFileSync(path.join(root,f),'utf8');
const layer=read('module3/data.json'),locked=read('data.json'),c=layer.collections[0];
const flat=t=>t.flatMap(b=>typeof b==='string'?[b]:[b.text,...b.children]);
const ORIGINAL=['v2','v3','v4','v7','v10','v12','v14','v16','v18','v20','v21','v22','v24','vB'];
const MODERN=['professor','b','c','follow','v20','original-c','d','original-c-v2','d-v2','original-c-v3','notes-v7','notes-v7-v2','notes-v8','notes-v8-1','notes-v8-2','notes-v9','notes-v9-1','notes-v9-2','notes-v9-3','notes-v9-4','notes-v10','notes-v10-1'];

test('Lecture 19 keeps all nineteen original pages, in order, with its source file and images',()=>{
 const s=read('module3/source-manifest.json').lecture19;
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,s.file))).digest('hex'),s.sha256);
 assert.equal(c.id,'lecture19');assert.equal(c.moduleId,'module3');assert.equal(c.sections.length,19);
 const native=read('authoring/extracted/lecture19-native.json');
 for(const [i,p] of c.sections.entries()){
  assert.equal(p.page,i+1);assert.equal(p.id,`lecture19-p${String(i+1).padStart(3,'0')}`);assert.equal(p.speakerNotes,native[i].speakerNotes);
  assert(fs.existsSync(path.join(root,p.image)),p.image);for(const a of p.assets)assert(fs.existsSync(path.join(root,a.file)),a.file);
 }
 assert.equal(c.sections[0].teaching.length,0,'title page stays empty');assert.equal(c.sections[7].teaching.length,0,'prompt-only page stays empty');
 for(const n of [9,10,11,12,13,14,15,16,17,18,19])assert(c.sections[n-1].assets.some(a=>a.sourceDerived),'click states for page '+n);
});

test('the locked course files still end at Lecture 18, and the layer adds Module III beside them',()=>{
 assert(!locked.collections.some(x=>x.id==='lecture19'));assert.deepEqual(locked.modules.map(m=>m.id),['module1','module2']);
 assert.deepEqual(layer.modules.map(m=>m.id),['module3']);assert.deepEqual(layer.modules[0].lectureIds,['lecture17','lecture18','lecture19','lecture20','lecture21']);assert.deepEqual(layer.modules[0].carriedLectureIds,['lecture17','lecture18']);
 assert.equal(locked.collections.find(x=>x.id==='lecture17').moduleId,'module2','Lectures 17 and 18 stay in Module II');
 for(const v of ORIGINAL)for(const k of ['lecture19','lecture20','lecture21'])assert(!read(`transcripts-${v}.json`).collections[k],v);
 for(const v of MODERN)for(const k of ['lecture19','lecture20','lecture21'])assert(!read(`modern/transcripts-${v}.json`).collections[k],v);
});

test('pages 2 to 8 reuse the Lecture 18 teaching, because the slides are identical',()=>{
 const l18=locked.collections.find(x=>x.id==='lecture18');
 for(let p=2;p<=8;p++)assert.deepEqual(c.sections[p-1].teaching,l18.sections[p-1].teaching,'data page '+p);
 for(const [dir,ids] of [['',ORIGINAL],['modern/',MODERN]])for(const v of ids){
  const own=read(`${dir}transcripts-${v}.json`).collections.lecture18.sections,added=read(`module3/${dir}transcripts-${v}.json`).collections.lecture19.sections;
  for(let p=2;p<=8;p++)assert.deepEqual(v==='notes-v7'?added[p-1].teaching.slice(0,own[p-1].teaching.length):added[p-1].teaching,own[p-1].teaching,`${dir}${v} page ${p}`);
 }
});

test('every teaching version covers Lecture 19 in source order with its own text for the new pages',()=>{
 const seen=new Map();
 for(const [dir,ids] of [['',ORIGINAL],['modern/',MODERN]])for(const v of ids){
  const s=read(`module3/${dir}transcripts-${v}.json`).collections.lecture19.sections;
  assert.deepEqual(s.map(x=>[x.id,Number(x.page)]),c.sections.map(x=>[x.id,x.page]),dir+v);assert.equal(s[0].teaching.length,0,dir+v);
  for(let p=9;p<=19;p++){
   const t=flat(s[p-1].teaching);assert(t.length>0,`${dir}${v} page ${p}`);
   for(const line of t){
    assert.equal((line.match(/\*\*/g)||[]).length%2,0,`${dir}${v} p${p} unbalanced bold`);
    assert(!/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|the class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that|the key (?:point|finding|takeaway))\b|[;→=]/i.test(line),`${dir}${v} p${p}: ${line.slice(0,70)}`);
    assert(!/\bpictur/i.test(line),`${dir}${v} p${p} uses picture: ${line.slice(0,70)}`);
    const body=/^(?:Hidden (?:word|frame|patch)): /.test(line)?line.replace(/^[^:]+: /,''):line;
    assert(!body.includes(':'),`${dir}${v} p${p} colon: ${line.slice(0,70)}`);
   }
  }
  seen.set(dir+v,JSON.stringify(s.slice(8).map(x=>x.teaching)));
 }
 // Versions that are defined as copies of another version are the only ones allowed to match.
 const copies=new Set(['v24','vB','modern/follow','modern/original-c','modern/notes-v8','modern/notes-v8-1','modern/notes-v8-2']);
 const texts=[...seen].filter(([k])=>!copies.has(k)&&k!=='modern/notes-v7');
 assert.equal(new Set(texts.map(([,t])=>t)).size,texts.length,'each version has its own wording');
});

test('Lecture 19 has a complete quiz of 25 multiple-choice and 25 written questions on the new pages',()=>{
 const qs=layer.questions.filter(q=>q.lectureId==='lecture19');assert.equal(qs.length,50);assert.equal(qs.filter(q=>q.type==='mcq').length,25);assert.equal(new Set(qs.map(q=>q.id)).size,50);
 const old=new Set(locked.questions.map(q=>q.id));
 for(const q of qs){
  assert(!old.has(q.id));assert.equal(q.moduleId,'module3');assert.equal(q.lectureId,'lecture19');
  assert(q.sources.every(s=>s.collection==='lecture19'&&s.page>=9&&s.page<=19));
  if(q.type==='mcq'){assert.equal(q.options.length,4);assert(q.options.every(o=>o.text&&o.feedback));assert(q.options.some(o=>o.id===q.correctOption));}
  else assert(q.answer&&q.rubric.length>=2);
 }
});

test('the modern workspace gets Module III study pages and loads the layer before the app',()=>{
 const ctx={window:{}};require('node:vm').runInNewContext(text('modern/module3.js'),ctx);const m=ctx.window.LING285_MODULE3;
 assert.equal(m.moduleId,'module3');const v=Object.values(m.versions)[0];
 assert.equal(v.topics.length,20);assert(v.topics.slice(0,7).every(t=>t.tier==='Kept for the final'));assert(v.topics.slice(7,13).every(t=>t.tier==='New on November 17'));assert(v.topics.slice(13).every(t=>t.tier==='New in Lecture 21'));assert(v.topics.every(t=>t.blocks.length&&t.questions.length));
 assert(v.topics.every(t=>t.blocks.every(b=>/Lecture (?:1[789]|21) · p\d+/.test(b.ref)&&b.media&&fs.existsSync(path.join(root,b.media.image||b.media.poster)))));
 assert.equal(m.review.sets.reduce((n,s)=>n+s.items.length,0),171);assert.equal(m.review.sets[1].id,'lab');assert.equal(m.review.sets[1].items.length,45);
 // His Final Review sheet: all 33 questions in his order, first in the guide, each with an answer, and his figures where he gives one.
 const fr=m.review.sets[0];assert.equal(fr.id,'final');assert.equal(fr.items.map(i=>i.number).join(),Array.from({length:33},(_,i)=>i+1).join());
 for(const it of fr.items){assert(it.question.length>15&&it.answer.length>60,'Final Review '+it.number);if(it.img)assert(fs.existsSync(path.join(root,it.img)),it.img);}
 assert.equal(fr.items.filter(i=>i.img).map(i=>i.number).join(),'4,7,8,9,10,11,14,15,16,25,30,31');assert(fs.existsSync(path.join(root,'sources/final-review.pdf')));
 for(const [file,app] of [['index.html','app.js'],['modern/index.html','modern/app.js']]){
  const html=text(file);assert(html.indexOf('module3/overlay.js')>0&&html.indexOf('module3/overlay.js')<html.indexOf(`src="${app}`),file);
 }
 const html=text('modern/index.html');assert(html.indexOf('modern/content.js')<html.indexOf('module3/modern/content.js')&&html.indexOf('module3/modern/content.js')<html.indexOf('src="modern/app.js'));
 assert(text('app.js').includes("'lecture18','lecture19','lecture20','lecture21']"));
 for(const f of ['app.js','modern/app.js'])assert(text(f).includes('const open=moduleMap?.get(state.activeModule);if(open && (open.lectureIds || []).includes(id))return open.id;'),f);
 assert(text('module3/overlay.js').includes("id: question.id + '-m3'"));assert(text('module3/modern/content.js').includes("const kept = new Set(['lecture17', 'lecture18'])"));assert(text('modern/app.js').includes('module3:window.LING285_MODULE3'));
});

test('each version has a v2 that keeps its Lecture 19 text and adds the class of November 17',()=>{
 const listed=read('module3/editions-t2.json');
 assert.equal(Object.keys(listed.original).length,14);assert.equal(Object.keys(listed.modern).length,21);
 const banned=/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|in class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that)\b|\bpictur|[;→=]/i;
 for(const [dir,ids] of [['',ORIGINAL.filter(v=>!['v24','vB'].includes(v)).concat('v1')],['modern/',MODERN.filter(v=>v!=='notes-v7')]])for(const v of ids){
  const second=read(`module3/${dir}transcripts-${v}-t2.json`),first=v==='v1'?c.sections:read(`module3/${dir}transcripts-${v}.json`).collections.lecture19.sections;
  assert.equal(second.id,v+'-t2');assert.equal(second.base,v);assert.deepEqual(second.availableModules,['module3']);assert.match(second.label,/ · v2 /);
  assert.equal((dir?listed.modern:listed.original)[second.id],second.label);
  const s2=second.collections.lecture19.sections;assert.equal(s2.length,19);
  for(const [i,a] of first.entries()){
   const b=s2[i],page=i+1;assert.equal(b.id,a.id);
   // The original text stays first and unchanged; class material is only added after it.
   assert.deepEqual(b.teaching.slice(0,a.teaching.length),a.teaching,`${dir}${v} p${page} keeps its text`);
   const taught=[2,3,4,5,9,10,13,14,15,16,17,18,19].includes(page);
   assert.equal(b.teaching.length>a.teaching.length,taught,`${dir}${v} p${page}`);
   for(const line of flat(b.teaching.slice(a.teaching.length))){assert(!banned.test(line),`${dir}${v} p${page}: ${line.slice(0,70)}`);assert.equal((line.match(/\*\*/g)||[]).length%2,0);assert(!line.includes(':'),line.slice(0,60));}
  }
 }
 const html=text('modern/index.html');assert(html.indexOf('module3/modern/content.js')<html.indexOf('module3/modern/editions-t2.js')&&html.indexOf('module3/modern/editions-t2.js')<html.indexOf('src="modern/app.js'));
 assert(text('module3/overlay.js').includes('secondVersion'));assert(text('app.js').includes('const LECTURE19_V2='));
 const ctx={window:{}};require('node:vm').runInNewContext(text('modern/module3.js'),ctx);const versions=ctx.window.LING285_MODULE3.versions;
 assert.equal(Object.keys(versions).length,3);const [one,,three]=Object.values(versions);
 for(const [i,t] of one.topics.entries()){const u=three.topics[i];assert.equal(JSON.stringify(u.blocks.slice(0,t.blocks.length).map(b=>b.main)),JSON.stringify(t.blocks.map(b=>b.main)));assert(u.blocks.length>=t.blocks.length&&u.questions.length>=t.questions.length);}
 assert(three.topics.reduce((n,t)=>n+t.blocks.length,0)>one.topics.reduce((n,t)=>n+t.blocks.length,0));
});

test('Lecture 20 is its own collection that reuses each version\'s Lecture 19 text, with its own quiz',()=>{
 const m=read('module3/source-manifest.json').lecture20,l20=layer.collections.find(x=>x.id==='lecture20');
 for(const [file,hash] of [[m.file,m.sha256],[m.rendered_pdf,m.pdfSha256]])assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),hash);
 assert.deepEqual(layer.collections.map(x=>x.id),['lecture19','lecture20','lecture21']);assert.equal(l20.moduleId,'module3');assert.equal(l20.number,'20');assert.equal(l20.sections.length,19);
 assert(!locked.collections.some(x=>x.id==='lecture20'));assert.match(l20.issues[0],/still says Lecture 19/);
 // Only the title slide differs between the two decks, so the extracted text and notes of pages 2 to 19 must match.
 const n19=read('authoring/extracted/lecture19-native.json'),n20=read('authoring/extracted/lecture20-native.json');
 assert.deepEqual(n20.filter((p,i)=>JSON.stringify(p)!==JSON.stringify(n19[i])).map(p=>p.page),[1]);assert.deepEqual(m.repeats.lecture19,[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
 for(const [i,p] of l20.sections.entries()){
  const q=c.sections[i];assert.equal(p.page,i+1);assert.equal(p.id,`lecture20-p${String(i+1).padStart(3,'0')}`);assert.equal(p.image,`assets/slides/lecture20/${String(i+1).padStart(3,'0')}.webp`);
  assert(fs.existsSync(path.join(root,p.image)),p.image);for(const a of p.assets)assert(fs.existsSync(path.join(root,a.file)),a.file);
  assert.deepEqual(p.teaching,q.teaching,'page '+(i+1));assert.equal(p.speakerNotes,q.speakerNotes);if(i)assert.equal(p.sourceText,q.sourceText);
 }
 assert.equal(l20.sections[0].teaching.length,0);assert.match(l20.sections[0].sourceText,/Multimodal Systems/);assert.equal(l20.sections[7].teaching.length,0);
 // Every teaching version, the v2 versions included, carries Lecture 20 with that version's own Lecture 19 text.
 const files=[...fs.readdirSync(path.join(root,'module3')).filter(f=>/^transcripts-.*\.json$/.test(f)).map(f=>'module3/'+f),...fs.readdirSync(path.join(root,'module3/modern')).filter(f=>/^transcripts-.*\.json$/.test(f)).map(f=>'module3/modern/'+f)];
 assert.equal(files.length,70);
 for(const f of files){
  const e=read(f).collections;assert(e.lecture20,f);
  assert.deepEqual(e.lecture20.sections.map(s=>[s.id,Number(s.page)]),l20.sections.map(s=>[s.id,s.page]),f);
  const extra=/-t2\.json$/.test(f)?[6,7,8,13]:[];
  for(const [i,s] of e.lecture20.sections.entries()){const a=e.lecture19.sections[i].teaching;assert.deepEqual(s.teaching.slice(0,a.length),a,`${f} p${i+1}`);assert.equal(s.teaching.length>a.length,extra.includes(i+1),`${f} p${i+1} class of November 19`);}
 }
 // Its quiz has 25 multiple-choice and 25 written questions, and none repeats a Lecture 19 question.
 const qs=layer.questions.filter(q=>q.lectureId==='lecture20'),taken=new Set(layer.questions.filter(q=>q.lectureId==='lecture19').map(q=>q.prompt));
 assert.equal(qs.length,50);assert.equal(qs.filter(q=>q.type==='mcq').length,25);assert.equal(new Set(layer.questions.map(q=>q.id)).size,150);
 assert.equal(layer.modules[0].questionCount,150);assert.equal(layer.modules[0].mcqCount,75);
 const banned=/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|the class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that)\b|\bpictur|[;→=:]/i;
 for(const q of qs){
  assert.equal(q.moduleId,'module3');assert(!taken.has(q.prompt),q.prompt);assert(q.sources.every(s=>s.collection==='lecture20'&&s.page>=9&&s.page<=19));
  const lines=[q.prompt,q.answer,...(q.options||[]).flatMap(o=>[o.text,o.feedback])];for(const line of lines)assert(!banned.test(line),`${q.id}: ${line.slice(0,70)}`);
  if(q.type==='mcq'){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.text)).size,4);assert(q.options.every(o=>o.text&&o.feedback));assert(q.options.some(o=>o.id===q.correctOption&&o.text===q.answer));}
  else assert(q.answer&&q.rubric.length>=2);
 }
 // The modern workspace: page concepts, summary, core pages, reading questions and the quiz with three wordings.
 const ctx={window:{LING285_MODERN:{concepts:{},guides:[],asked:[],qa:[],pageConcepts:{},cards:[],contrasts:[],hard:[],core:{},connections:[],figures:[],questions:[],writing:[],summaries:{},coverage:{}}}};
 require('node:vm').runInNewContext(text('module3/modern/content.js'),ctx);const pack=ctx.window.LING285_MODERN;
 assert.deepEqual(pack.pageConcepts.lecture20,pack.pageConcepts.lecture19);assert.deepEqual(pack.core.lecture20,pack.core.lecture19);assert(pack.summaries.lecture20);
 const mq=pack.questions.filter(q=>q.lectureId==='lecture20');assert.equal(mq.length,50);assert.equal(mq.filter(q=>q.type==='mcq').length,25);assert.equal(pack.writing.filter(w=>w.lectureId==='lecture20').length,25);
 for(const q of mq){assert(q.wordings.original&&q.wordings.college&&q.wordings.simple);assert.notEqual(q.wordings.simple,q.wordings.original);if(q.type==='mcq')assert(fs.existsSync(path.join(root,q.image)),q.image);}
 assert.equal(pack.qa.filter(q=>q.lectureId==='lecture20').length,pack.qa.filter(q=>q.lectureId==='lecture19'&&q.kind==='slides').length);
 assert.equal(pack.coverage.modulePages.module3,56);
 // Study this first and Notes by topic name the Lecture 20 page beside every Lecture 19 page.
 const mctx={window:{}};require('node:vm').runInNewContext(text('modern/module3.js'),mctx);const v=Object.values(mctx.window.LING285_MODULE3.versions)[0];
 for(const b of v.topics.flatMap(t=>t.blocks)){const a=[...b.ref.matchAll(/Lecture 19 · p(\d+)/g)].map(x=>x[1]),z=[...b.ref.matchAll(/Lecture 20 · p(\d+)/g)].map(x=>x[1]);assert.deepEqual(z,a,b.ref);}
 for(const f of ['app.js','modern/app.js'])assert(text(f).includes("['lecture19','lecture20','lecture21'].includes(selected)"),f);
});

test('Lecture 21 keeps all eighteen pages and is taught in every version, with a quiz and modern study content',()=>{
 const m=read('module3/source-manifest.json').lecture21,l21=layer.collections.find(x=>x.id==='lecture21');
 for(const [file,hash] of [[m.file,m.sha256],[m.rendered_pdf,m.pdfSha256]])assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),hash);
 assert.equal(l21.moduleId,'module3');assert.equal(l21.number,'21');assert.equal(l21.sections.length,18);assert(!locked.collections.some(x=>x.id==='lecture21'));
 const native=read('authoring/extracted/lecture21-native.json'),TEACH=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17];
 for(const [i,p] of l21.sections.entries()){
  assert.equal(p.page,i+1);assert.equal(p.id,`lecture21-p${String(i+1).padStart(3,'0')}`);assert.equal(p.speakerNotes,native[i].speakerNotes);
  assert(fs.existsSync(path.join(root,p.image)),p.image);for(const a of p.assets)assert(fs.existsSync(path.join(root,a.file)),a.file);
  assert(!p.title.includes(':')&&!/pictur/i.test(p.title),p.title);
 }
 assert.equal(l21.sections[0].teaching.length,0,'title page stays empty');assert.equal(l21.sections[17].teaching.length,0,'the link-only page stays empty');
 for(const n of TEACH)assert(l21.sections[n-1].assets.some(a=>a.sourceDerived),'click states for page '+n);
 const banned=/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|the class|the talk|the audience|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that|the key (?:point|finding|takeaway))\b|[;→=×]/i;
 const LABELED=new Set(['modern/notes-v8-2','modern/notes-v9-4','modern/notes-v10-1']),seen=new Map();
 for(const [dir,ids] of [['',ORIGINAL],['modern/',MODERN]])for(const v of ids){
  const s=read(`module3/${dir}transcripts-${v}.json`).collections.lecture21.sections;
  assert.deepEqual(s.map(x=>[x.id,Number(x.page)]),l21.sections.map(x=>[x.id,x.page]),dir+v);assert.equal(s[0].teaching.length,0,dir+v);assert.equal(s[17].teaching.length>0,v==='notes-v7',dir+v);
  for(const n of TEACH){
   const t=flat(s[n-1].teaching);assert(t.length>0,`${dir}${v} page ${n}`);
   for(const line of t){
    assert.equal((line.match(/\*\*/g)||[]).length%2,0,`${dir}${v} p${n} unbalanced bold`);
    assert(!banned.test(line),`${dir}${v} p${n}: ${line.slice(0,80)}`);assert(!/\bpictur/i.test(line),`${dir}${v} p${n} uses picture`);
    // The labeled editions (8.2, 9.4 and 10.1) may open a parallel list item with a short label.
    const body=LABELED.has(dir+v)?line.replace(/^(?:\*\*)?[^:*]{1,45}(?:\*\*)?: /,''):line;
    assert(!body.includes(':'),`${dir}${v} p${n} colon: ${line.slice(0,80)}`);
   }
  }
  seen.set(dir+v,JSON.stringify(TEACH.map(n=>s[n-1].teaching)));
 }
 const copies=new Set(['v24','vB','modern/follow','modern/original-c','modern/notes-v8','modern/notes-v8-1','modern/notes-v8-2']);
 const texts=[...seen].filter(([k])=>!copies.has(k));
 assert.equal(new Set(texts.map(([,t])=>t)).size,texts.length,'each version has its own wording');
 // Each v2 version keeps its Lecture 21 text and adds the class of December 1 after it, on pages 2 to 18.
 const v2banned=/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|in class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that)\b|\bpictur|[;→=:]/i;
 for(const [dir,ids] of [['',ORIGINAL.filter(v=>!['v24','vB'].includes(v))],['modern/',MODERN.filter(v=>v!=='notes-v7')]])for(const v of ids){
  const first=read(`module3/${dir}transcripts-${v}.json`).collections.lecture21.sections,second=read(`module3/${dir}transcripts-${v}-t2.json`).collections.lecture21.sections;
  assert.equal(second.length,18);
  for(const [i,a] of first.entries()){
   const b=second[i];assert.equal(b.id,a.id);assert.deepEqual(b.teaching.slice(0,a.teaching.length),a.teaching,`${dir}${v} p${i+1} keeps its text`);
   assert.equal(b.teaching.length>a.teaching.length,i>=1,`${dir}${v} p${i+1}`);
   for(const line of flat(b.teaching.slice(a.teaching.length))){assert(!v2banned.test(line),`${dir}${v} p${i+1}: ${line.slice(0,70)}`);assert.equal((line.match(/\*\*/g)||[]).length%2,0);}
  }
 }
 const v1=read('module3/transcripts-v1-t2.json').collections;assert.equal(v1.lecture21.sections.length,18);assert(v1.lecture21.sections[9].teaching.length>l21.sections[9].teaching.length);
 // Quiz: 25 multiple-choice and 25 written, all on the teaching pages.
 const qs=layer.questions.filter(q=>q.lectureId==='lecture21');assert.equal(qs.length,50);assert.equal(qs.filter(q=>q.type==='mcq').length,25);
 const qb=/\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|the class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that)\b|\bpictur|[;→=:×]/i;
 for(const q of qs){
  assert.equal(q.moduleId,'module3');assert(q.sources.every(s=>s.collection==='lecture21'&&s.page>=2&&s.page<=17));
  for(const line of [q.prompt,q.answer,...(q.options||[]).flatMap(o=>[o.text,o.feedback])])assert(!qb.test(line),`${q.id}: ${line.slice(0,70)}`);
  if(q.type==='mcq'){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.text)).size,4);assert(q.options.some(o=>o.id===q.correctOption&&o.text===q.answer));}
  else assert(q.answer&&q.rubric.length>=2);
 }
 for(const his of ['What is a Duplex Conversation System?','Name some of the difficulties involved in constructing an LLM for duplex conversation.'])assert(qs.some(q=>q.prompt===his),his);
 // Modern workspace content.
 const ctx={window:{LING285_MODERN:{concepts:{},guides:[],asked:[],qa:[],pageConcepts:{},cards:[],contrasts:[],hard:[],core:{},connections:[],figures:[],questions:[],writing:[],summaries:{},coverage:{}}}};
 require('node:vm').runInNewContext(text('module3/modern/content.js'),ctx);const pack=ctx.window.LING285_MODERN;
 assert.deepEqual(Object.keys(pack.pageConcepts.lecture21).map(Number),TEACH);for(const k of Object.values(pack.pageConcepts.lecture21))assert(pack.concepts[k],k);
 assert(pack.summaries.lecture21);assert(pack.core.lecture21.length>=4&&pack.core.lecture21.every(n=>TEACH.includes(n)));
 const mq=pack.questions.filter(q=>q.lectureId==='lecture21');assert.equal(mq.length,50);assert.equal(pack.writing.filter(w=>w.lectureId==='lecture21').length,25);
 for(const q of mq)assert(q.wordings.original&&q.wordings.college&&q.wordings.simple&&q.wordings.simple!==q.wordings.original,q.id);
 assert(pack.qa.filter(q=>q.lectureId==='lecture21'&&q.kind==='slides').length>=32);
 const on21=x=>JSON.stringify(x).includes('lecture21');
 for(const [k,min] of [['guides',4],['asked',3],['cards',3],['contrasts',3],['hard',2],['connections',2],['figures',3]])assert(pack[k].filter(on21).length>=min,k);
 for(const k of ['guides','cards','contrasts','hard','connections','figures','qa','questions','writing'])assert.equal(new Set(pack[k].map(x=>x.id)).size,pack[k].length,k+' ids are unique');
 // Study this first: seven Lecture 21 topics, each block beside its slide.
 const mctx={window:{}};require('node:vm').runInNewContext(text('modern/module3.js'),mctx);const topics=Object.values(mctx.window.LING285_MODULE3.versions)[0].topics.slice(13);
 assert.equal(topics.length,7);assert.deepEqual([...new Set(topics.flatMap(t=>t.blocks).flatMap(b=>[...b.ref.matchAll(/Lecture 21 · p(\d+)/g)].map(x=>Number(x[1]))))].sort((a,b)=>a-b),TEACH);
 assert(topics.every(t=>t.blocks.every(b=>b.media&&fs.existsSync(path.join(root,b.media.image||b.media.poster)))&&t.questions.length>=4));
 assert(topics.flatMap(t=>t.questions).some(q=>/^Final Review 27/.test(q.source))&&topics.flatMap(t=>t.questions).some(q=>/^Final Review 28/.test(q.source)));
});

test('Version 7 · Your PDF notes holds the Lecture 20 and 21 notes PDFs word for word',()=>{
 const e=read('module3/modern/transcripts-notes-v7.json');assert.deepEqual(e.availableModules,['module1','module2','module3']);
 const canon=t=>t.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g,'');
 for(const [key,pages,lectures] of [['20',[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],['lecture19','lecture20']],['21',[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],['lecture21']]]){
  const note=e.pdfNotes[key];assert.deepEqual(note.lectures,lectures);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,note.file))).digest('hex'),note.sha256);
  const md=canon(text(note.source).replace(/\*\*/g,''));assert.deepEqual([...new Set(Object.values(note.sectionToPage))].sort((a,b)=>a-b),pages);
  for(const lecture of lectures){
   const s=e.collections[lecture].sections;
   for(const p of pages){
    const lines=flat(s[p-1].teaching);assert(lines.length>=2,`${lecture} page ${p}`);
    // Every block is a block of the notes file the PDF was built from.
    // Pages 2 to 8 of Lectures 19 and 20 start with the Lecture 18 Version 7 text, which is in the notes file too (with picture changed to image).
    for(const line of lines)assert(md.includes(canon(line.replace(/\*\*/g,'').replace(/pictures?/gi,m=>m.toLowerCase()==='picture'?'image':'images').replace(/\ba (image)\b/gi,'an $1'))),`${lecture} p${p}: ${line.slice(0,60)}`);
   }
   assert.equal(s[0].teaching.length,0);
  }
 }
 // Pages 2 to 8 of Lectures 19 and 20 keep the Lecture 18 Version 7 text.
 const l18=read('modern/transcripts-notes-v7.json').collections.lecture18.sections;
 for(const lecture of ['lecture19','lecture20'])for(let p=2;p<=8;p++){const t=e.collections[lecture].sections[p-1].teaching;assert.deepEqual(t.slice(0,l18[p-1].teaching.length),l18[p-1].teaching,`${lecture} page ${p}`);assert(t.length>l18[p-1].teaching.length,`${lecture} page ${p} has the class section`);}
 assert(e.collections.lecture21.sections[17].teaching.length>0,'the demonstration is on page 18');
});

test('his review questions sit under the notes of the slides they belong to, in every module',()=>{
 const win={};const doc={createElement:()=>({}),head:{appendChild(){}},readyState:'loading',addEventListener(){}};
 require('node:vm').runInNewContext(text('module3/review-questions.js'),{window:win,document:doc,requestAnimationFrame(){},MutationObserver:function(){}});
 const items=win.LING285_REVIEW_QUESTIONS;assert.equal(items.length,78);assert.equal(new Set(items.map(i=>i.id)).size,78);
 assert.equal(items.filter(i=>/^final-/.test(i.id)).length,33);assert.equal(items.filter(i=>/^lab-/.test(i.id)).length,45);
 // Every place is a real slide of a lecture collection, in the locked course or in the Module III layer, or a page of his own review sheets (Module IV).
 const slides=new Set([...locked.collections,...layer.collections,...read('module4/data.json').collections].flatMap(col=>col.sections.map(s=>s.id)));
 const lectures=new Set();
 for(const it of items){
  assert(it.q.length>15&&it.a.length>=1&&it.a.join(' ').length>40,it.id);assert(it.places.length>=1,it.id);
  for(const place of it.places){assert(slides.has(place),`${it.id} ${place}`);lectures.add(place.replace(/-p\d+$/,''));}
  assert(it.places.some(place=>/^lecture/.test(place))&&it.places.some(place=>/^final-review/.test(place)),it.id+' is on a slide and on a sheet page');
  if(it.img)assert(fs.existsSync(path.join(root,it.img)),it.img);
  for(const line of [it.q,...it.a])assert(!/\b(?:the lecture|this lecture|the professor|he said|in class)\b|\bpictur|[;→=]/i.test(line),`${it.id}: ${line.slice(0,70)}`);
 }
 // The questions reach all three modules, and a Lecture 19 slide's questions are on the same Lecture 20 slide.
 for(const id of ['lecture01','lecture04','lecture12','lecture14','lecture15','lecture19','lecture21'])assert(lectures.has(id),id);
 for(const it of items)for(const place of it.places)if(place.startsWith('lecture19-'))assert(it.places.includes(place.replace('lecture19','lecture20')),it.id);
 // The answers agree with the TA answer key on the points it settles.
 const by=id=>items.find(i=>i.id===id).a.join(' ');
 assert.match(by('final-4'),/dune/);assert.match(by('final-7'),/point A/);assert.match(by('final-13'),/3, 5, 1, 7, 4, 6, 2/);assert.match(by('final-20'),/Only \(a\)/);
 assert.match(by('lab-14'),/200 Hz.*300 Hz/);assert.match(by('lab-18'),/300 Hz.*500 Hz/);assert.match(by('lab-19'),/450 Hz.*750 Hz/);assert.match(by('lab-27'),/costs 11/);assert.match(by('lab-30'),/is 47/);
 for(const f of ['index.html','modern/index.html']){const html=text(f);assert(html.indexOf('module3/overlay.js')<html.indexOf('module3/review-questions.js')&&html.indexOf('module3/review-questions.js')>0,f);}
});
