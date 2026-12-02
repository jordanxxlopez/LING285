"""Add what was taught in class to the "v2" versions of Lectures 20 and 21.

lecture19_v2.py builds each v2 version for Lecture 19 (its own text plus the class of
November 17). add_lecture20.py then copies that to Lecture 20, because the slides are the
same. This script finishes the job for the two later classes:

  Lecture 20  the copied Lecture 19 v2 text, plus the class of November 19 on the slides that
              class was about (pages 6, 7, 8 and 13), from lecture20_transcript.py
  Lecture 21  the version's own Lecture 21 text, plus the class of December 1 on each slide,
              from lecture21_transcript.py

The class material is added after the existing text, in the register that matches the
version's style, exactly as for Lecture 19. Nothing already there is changed.

Run after add_lecture20.py (build_layer.py runs it):  python3 ling285/authoring/module3/class_v2.py
"""
from copy import deepcopy
from pathlib import Path
import hashlib,json,re,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;OUT=ROOT/'module3'
sys.path.insert(0,str(A))
import lecture19_v2 as V
import lecture20_transcript as T20
import lecture21_transcript as T21
CLASSES={'lecture20':T20,'lecture21':T21}

def added(T,page,register,shape):
    blocks=T.REGISTERS[register].get(page,[])
    if shape=='text':return [' '.join(b) for b in blocks]
    return [dict(text=b[0],children=list(b[1:])) for b in blocks]

def extend(sections,T,register,shape,where):
    """Append the class blocks for each page to that page's teaching."""
    for section in sections:
        more=added(T,section['page'],register,shape)
        if not more:continue
        if section['teaching'] and isinstance(section['teaching'][0],str) and shape=='blocks':more=[' '.join([b['text'],*b['children']]) for b in more]
        V.check(register,[m for m in more if isinstance(m,dict)],f'{where} p{section["page"]}')
        section['teaching']=section['teaching']+more

def build_one(rel,register,shape):
    base=json.loads((OUT/rel).read_text());path=OUT/rel.replace('.json','-t2.json');second=json.loads(path.read_text())
    assert 'lecture20' in second['collections'],(rel,'run add_lecture20.py first')
    twenty=deepcopy(second['collections']['lecture19']);twenty['title']=base['collections']['lecture20']['title']
    for s,b in zip(twenty['sections'],base['collections']['lecture20']['sections']):s['id']=b['id'];s['title']=b['title']
    extend(twenty['sections'],T20,register,shape,rel+' lecture20')
    twentyone=deepcopy(base['collections']['lecture21']);extend(twentyone['sections'],T21,register,shape,rel+' lecture21')
    second['collections']['lecture20']=twenty;second['collections']['lecture21']=twentyone
    second['origin']='The original text of this version with what was taught in class added on each slide (November 17 for Lecture 19, November 17 and 19 for Lecture 20, December 1 for Lecture 21).'
    path.write_text(json.dumps(second,ensure_ascii=False,indent=1)+'\n')

def version1():
    """Version 1 is the course data's own teaching, so its v2 is built from the collections themselves."""
    data=json.loads((OUT/'data.json').read_text());path=OUT/'transcripts-v1-t2.json';second=json.loads(path.read_text())
    by={c['id']:c for c in data['collections']}
    twenty=deepcopy(second['collections']['lecture19']);twenty['title']=by['lecture20']['title']
    for s,b in zip(twenty['sections'],by['lecture20']['sections']):s['id']=b['id'];s['title']=b['title']
    extend(twenty['sections'],T20,'SHORT','text','v1 lecture20')
    c=by['lecture21'];sections=[dict(id=s['id'],page=s['page'],title=s['title'],kind=s.get('kind'),teaching=list(s['teaching'])) for s in c['sections']]
    extend(sections,T21,'SHORT','text','v1 lecture21')
    second['collections']['lecture20']=twenty;second['collections']['lecture21']=dict(title=c['title'],sections=sections)
    path.write_text(json.dumps(second,ensure_ascii=False,indent=1)+'\n')

def app_labels():
    """The original workspace lists the v2 labels in app.js. Keep that list equal to editions-t2.json."""
    labels=json.loads((OUT/'editions-t2.json').read_text())['original'];literal=json.dumps(labels,ensure_ascii=False)
    for rel in ('app.js','modern/app.js'):
        path=ROOT/rel;text=path.read_text();new,n=re.subn(r'const LECTURE19_V2=\{[^}]*\};',lambda m:'const LECTURE19_V2='+literal+';',text)
        assert n==1,rel
        if new!=text:path.write_text(new)
    manifest=ROOT/'modern/build-manifest.json';raw=manifest.read_text();digest=hashlib.sha256((ROOT/'app.js').read_bytes()).hexdigest()
    manifest.write_text(re.sub(r'"sourceAppSha256": "[0-9a-f]{64}"',f'"sourceAppSha256": "{digest}"',raw))

if __name__=='__main__':
    for T in CLASSES.values():assert set(T.REGISTERS)=={'FULL','SHORT','PROF','NOTES','ND'}
    version1()
    for vid,(register,shape) in V.ORIGINAL.items():build_one(f'transcripts-{vid}.json',register,shape)
    for vid,(register,shape) in V.MODERN.items():build_one(f'modern/transcripts-{vid}.json',register,shape)
    app_labels()
    print('v2 versions extended for Lectures 20 and 21 ·',1+len(V.ORIGINAL),'original workspace,',len(V.MODERN),'modern workspace')
