"""Lecture 19 for the three original-workspace editions that have no standing builder.

Version 4 takes authoring/teaching-v4-lecture19.json. Version 24 takes the Version 22 text
and Version B takes the Version 21 text for the new pages 9 to 19, and each reuses its own
Lecture 18 text for the repeated pages 2 to 8. Run during Module III generation, after the
standard builders and before extract_overlay.py (see module3/README.md).
"""
from copy import deepcopy
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
KEYS=['lecture19','lecture21']   # lectures built by the standard builders; Lecture 20 is added by add_lecture20.py
REPEATS={'lecture19':('lecture18',range(2,9))}   # pages that are an earlier lecture's slides unchanged
def read(rel):return json.loads((ROOT/rel).read_text())
def write(rel,value):(ROOT/rel).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')

def build(part='all'):
    data=read('data.json')
    for KEY in KEYS:
        original=next(c for c in data['collections'] if c['id']==KEY)
        if part in('all','v4'):version4(original,KEY)
        if part in('all','copies'):copies(KEY)

def version4(original,KEY):
    v4=read('transcripts-v4.json');authored=read(f'authoring/teaching-v4-{KEY}.json')[KEY];sections=[]
    for old,current in zip(original['sections'],authored['sections']):
        assert all(old[f]==current[f] for f in ['page','title','kind']),old['page']
        sections.append({**{f:old[f] for f in ['id','page','title','kind']},'teaching':current['teaching']})
    v4['collections'][KEY]={'title':original['title'],'sections':sections};write('transcripts-v4.json',v4)

def copies(KEY):
    for target,source in [('transcripts-v24.json','transcripts-v22.json'),('transcripts-vB.json','transcripts-v21.json')]:
        payload=read(target);collection=deepcopy(read(source)['collections'][KEY]);earlier,pages=REPEATS.get(KEY,(None,()))
        for section in collection['sections']:
            if section['page'] in pages:section['teaching']=deepcopy(payload['collections'][earlier]['sections'][section['page']-1]['teaching'])
        payload['collections'][KEY]=collection;write(target,payload)

if __name__=='__main__':
    import sys
    build(sys.argv[1] if len(sys.argv)>1 else 'all')
