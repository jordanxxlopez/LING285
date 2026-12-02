"""Add Lecture 20 to the Module III layer as its own collection.

Lecture 20 (`Ling285_F26_L20.pptx`) is the Lecture 19 deck saved again. Only the title slide
differs: its last line reads "LLMs -> Multimodal Systems" (it still says "Lecture 19"). Pages
2 to 19 have the same text, speaker notes and images, so every teaching version reuses its
own Lecture 19 text for them, the way Lecture 16 reuses Lecture 15 and Lecture 19 reuses
Lecture 18. This script checks that the two decks really match and then writes Lecture 20
into the layer:

  module3/data.json                  the collection (19 pages), its 50 questions, the module entry
  module3/**/transcripts-*.json      Lecture 20 in every teaching version, v2 versions included
  module3/modern/content.js          page concepts, summary, core pages, reading questions, the quiz
  module3/source-manifest.json       the preserved deck and its hashes

The quiz is Lecture 20's own bank (authoring/lecture20_practice.py), with different questions
from the Lecture 19 bank. Run after the Lecture 19 layer exists (build_layer.py runs it):
  python3 ling285/authoring/lecture20_practice.py     (from ling285/authoring)
  python3 ling285/authoring/module3/add_lecture20.py
"""
from copy import deepcopy
from pathlib import Path
import hashlib,json,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;OUT=ROOT/'module3'
sys.path.insert(0,str(A))
SRC='lecture19';KEY='lecture20';TITLE='LLMs and Multimodal Systems'
SAME=list(range(2,20))   # pages that are the Lecture 19 slides unchanged
NOTE='The uploaded file is labeled L20, but its title slide still says Lecture 19. Both labels are kept. Pages 2 to 19 are the Lecture 19 slides unchanged.'

def read(path):return json.loads(Path(path).read_text())
def dump(path,value,indent=1):Path(path).write_text(json.dumps(value,ensure_ascii=False,indent=indent)+'\n')
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def stable(text):return hashlib.sha256(text.encode()).hexdigest()[:14]

def check_same_deck():
    """Stop unless pages 2 to 19 carry the same slide text and speaker notes in both decks."""
    a=read(A/f'extracted/{SRC}-native.json');b=read(A/f'extracted/{KEY}-native.json')
    assert len(a)==len(b)==19,(len(a),len(b))
    differ=[x['page'] for x,y in zip(a,b) if x!=y]
    assert differ==[1],('only the title slide may differ',differ)
    return read(A/f'extracted/{KEY}-pages.json')

def collection(pages):
    data=read(OUT/'data.json');source=next(c for c in data['collections'] if c['id']==SRC)
    c=deepcopy(source)
    c.update(id=KEY,title=TITLE,number='20',label='Lecture 20',sourceFile=f'sources/{KEY}.pptx',pdfFile=f'sources/{KEY}.pdf',originalFilename='Ling285_F26_L20.pptx',issues=[NOTE])
    for s in c['sections']:
        s['id']=s['id'].replace(SRC,KEY);s['image']=f'assets/slides/{KEY}/{s["page"]:03}.webp'
        assert (ROOT/s['image']).exists(),s['image']
    first=c['sections'][0]
    first.update(title='LLMs and multimodal systems',sourceText=pages[0]['text'].strip('\n'),issues=[NOTE]);assert first['teaching']==[]
    # The module, the collection, the questions and the guide entries.
    module=data['modules'][0]
    bank=read(A/f'module3-{KEY}-practice.json')['questions']
    assert len(bank)==50 and sum(q['type']=='mcq' for q in bank)==25
    questions=[q for q in data['questions'] if q['lectureId']!=KEY]
    taken={q['prompt'] for q in questions}
    assert not [q['prompt'] for q in bank if q['prompt'] in taken],'a Lecture 20 question repeats a Lecture 19 question'
    questions+=[dict(q,edition=questions[0]['edition'],priority=1.0) for q in bank]
    lectures=sorted(set(module['lectureIds'])|{KEY});last=int(lectures[-1][7:])
    module.update(lectureIds=lectures,lectureRange=f'Lectures 17–{last} so far',
        description=f'The LLM part kept for the final · Lectures 17 and 18, then Lectures 19 to {last} from after Exam 2. Later lectures will be added here.',
        questionCount=len(questions),mcqCount=sum(q['type']=='mcq' for q in questions),writtenCount=sum(q['type']!='mcq' for q in questions))
    for g in data['guide']:
        g['refs']=[r for r in g['refs'] if r['collection']!=KEY]
        g['refs']+=[dict(collection=KEY,page=r['page']) for r in g['refs'] if r['collection']==SRC]
    others=[x for x in data['collections'] if x['id']!=KEY];at=next(i for i,x in enumerate(others) if x['id']==SRC)+1
    data['collections']=others[:at]+[c]+others[at:];data['questions']=questions
    dump(OUT/'data.json',data)
    return c,bank

def editions():
    """Every teaching version reuses its own Lecture 19 text for Lecture 20."""
    files=sorted(OUT.glob('transcripts-*.json'))+sorted((OUT/'modern').glob('transcripts-*.json'))
    for path in files:
        payload=read(path);own=deepcopy(payload['collections'][SRC]);own['title']=TITLE
        for s in own['sections']:
            s['id']=s['id'].replace(SRC,KEY)
            if s['page']==1:s['title']='LLMs and multimodal systems';assert not s['teaching'],path.name
        payload['collections']={k:v for k,v in payload['collections'].items() if k!=KEY};payload['collections'][KEY]=own
        dump(path,payload)
    return len(files)

def content(c,bank):
    import lecture19_modern as L,lecture20_practice as P
    path=OUT/'modern/content.js';raw=path.read_text();start=raw.index('const add = ')+len('const add = ');end=raw.index(';\n const pack')
    add=json.loads(raw[start:end])
    for key in ('pageConcepts','summaries','core'):add[key][KEY]=deepcopy(add[key][SRC])
    # Reading questions for the Lecture 20 view are the Lecture 19 ones, pointed at the Lecture 20 pages.
    add['qa']=[q for q in add['qa'] if q['lectureId']!=KEY]
    add['qa']+=[dict(deepcopy(q),id=q['id'].replace(SRC,KEY),lectureId=KEY,sources=[dict(collection=KEY,page=s['page']) for s in q['sources']])
                for q in add['qa'] if q['lectureId']==SRC and q['kind']=='slides']
    # The Lecture 20 quiz in the modern format, built the same way as the Lecture 19 one.
    add['questions']=[q for q in add['questions'] if q['lectureId']!=KEY];add['writing']=[w for w in add['writing'] if w['lectureId']!=KEY]
    by_page={s['page']:s for s in c['sections']}
    for page,topic,pattern,p1,p2,correct,wrong in P.M:
        concept=L.PAGE_CONCEPT[page];h=stable('mcq'+p1);lead='**'+correct.rstrip('.')+'**. '+L.CONCEPTS[concept]['mechanism']
        options=[dict(id='correct',text=correct,feedback=lead)]+[dict(id=f'alt-{i}',text=t,feedback=f) for i,(t,f) in enumerate(wrong,1)]
        add['questions'].append(dict(id=f'modern-{KEY}-mcq-{concept}-{h[:10]}',lectureId=KEY,moduleId='module3',type='mcq',topic=topic.lower(),concept=concept,prompt=p1,
            wordings=dict(original=p1,college=p1,simple=p2),answer=lead,rubric=[],sources=[dict(collection=KEY,page=page)],options=options,correctOption='correct',
            origin='new slide-linked question',priority=1.0,edition='ling285-modern-1',bankKey=f'mcq-{KEY}-{h}',image=by_page[page].get('image','')))
    for page,topic,pattern,p1,p2,answer,rubric in P.W:
        concept=L.PAGE_CONCEPT[page];h=stable('written'+p1)
        add['questions'].append(dict(id=f'modern-{KEY}-written-{h}',lectureId=KEY,moduleId='module3',type='written',topic=topic.lower(),concept=concept,prompt=p1,
            wordings=dict(original=p1,college=p1,simple=p2),answer=answer,rubric=[],sources=[dict(collection=KEY,page=page)],origin='new slide-linked explanation',priority=1.0,
            edition='ling285-modern-1',bankKey=f'written-{KEY}-{h}'))
        add['writing'].append(dict(id='modern-writing-'+stable('writing'+p1)+'20',lectureId=KEY,moduleId='module3',concept=concept,prompt=p1,answer=answer,
            sources=[dict(collection=KEY,page=page)],type='written',topic=topic.lower(),kind='Generated practice',image='',wordings=dict(original=p1,college=p1,simple=p2),priority=1.0))
    assert len({q['id'] for q in add['questions']})==len(add['questions']) and len({w['id'] for w in add['writing']})==len(add['writing'])
    # extract_overlay.py writes the coverage without Lecture 20, so its 19 pages are added once per build.
    if not add['coverage'].get('lecture20Counted'):
        add['coverage']['modulePages']['module3']+=19;add['coverage']['sourcePages']+=19;add['coverage']['lecture20Counted']=True
    path.write_text(raw[:start]+json.dumps(add,ensure_ascii=False,indent=1)+raw[end:])

def manifest():
    path=OUT/'source-manifest.json';m=read(path)
    m[KEY]={'key':KEY,'original':'Ling285_F26_L20.pptx','file':f'sources/{KEY}.pptx','sha256':sha(ROOT/f'sources/{KEY}.pptx'),'bytes':(ROOT/f'sources/{KEY}.pptx').stat().st_size,
            'role':'lecture','slides':19,'pages':19,'rendered_pdf':f'sources/{KEY}.pdf','pdfSha256':sha(ROOT/f'sources/{KEY}.pdf'),'repeats':{SRC:SAME},
            'note':'The deck is the Lecture 19 deck saved again. Only the title slide differs.'}
    dump(path,m)

if __name__=='__main__':
    pages=check_same_deck();c,bank=collection(pages);n=editions();content(c,bank);manifest()
    print('Lecture 20 added to the Module III layer ·',len(c['sections']),'pages ·',n,'teaching version files ·',len(bank),'questions')
