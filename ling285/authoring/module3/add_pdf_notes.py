"""Put the Version 7 PDF notes for Lectures 19, 20 and 21 into the Module III layer.

"Version 7 · Your PDF notes" shows the lecture-note PDFs word for word beside the slides.
The PDFs for these lectures are built from the markdown in authoring/notes-v7-module3/ by the
Version 7 notes builder (the same builder that made the Lectures 11 to 18 PDF):

  sources/notes-v7-lecture20.pdf   Lecture 20. Sections 1 to 9 are the Lecture 18 notes for the
                                   slides Lecture 20 repeats (pages 2 to 8). Sections 10 to 20
                                   are new, one for each of pages 9 to 19.
  sources/notes-v7-lecture21.pdf   Lecture 21. Sections 1 to 16, one for each of pages 2 to 17.

Lecture 19 has the same slides as Lecture 20, so its pages 9 to 19 use the Lecture 20 notes.
Pages 2 to 8 of Lectures 19 and 20 keep the Lecture 18 Version 7 text they already reuse.
This script reads each section from the markdown, checks that every block is in the PDF in
order, and writes the blocks to module3/modern/transcripts-notes-v7.json.

Run after add_lecture20.py (build_layer.py runs it):
  python3 ling285/authoring/module3/add_pdf_notes.py
"""
from pathlib import Path
import hashlib,json,re,unicodedata
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;OUT=ROOT/'module3'
NOTES={'20':dict(md=A/'notes-v7-module3/20.md',pdf=ROOT/'sources/notes-v7-lecture20.pdf',sections={n:n-1 for n in range(10,21)},lectures=['lecture19','lecture20']),
       '21':dict(md=A/'notes-v7-module3/21.md',pdf=ROOT/'sources/notes-v7-lecture21.pdf',sections={n:n+1 for n in range(1,17)},lectures=['lecture21'])}
BANNED=re.compile(r"\bneed not\b|\blawful\b|\b(?:slides?|the lecture|this lecture|the professor|the class|he said|this shows|shows that|illustrat\w*|demonstrat\w*|let.s|remember that|the key (?:point|finding|takeaway)|the diagram)\b|\bpictur|[;→=×:]",re.I)

def canon(text):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKC',text).lower())

def sections(path):
    """{section number: [{'text', 'children'}]} from a notes file with '**Section N: Title**' headings."""
    out={};current=None
    for line in path.read_text().split('\n'):
        heading=re.match(r'\*\*Section (\d+): .+\*\*$',line)
        if heading:current=out.setdefault(int(heading.group(1)),[]);continue
        if current is None or not line.strip():continue
        if line.startswith('- '):current.append({'text':line[2:].strip(),'children':[]})
        elif line.startswith('  - '):current[-1]['children'].append(line[4:].strip())
        else:raise ValueError(('unexpected line',path.name,line[:80]))
    return out

def in_pdf(pdf,blocks):
    """Every block must appear in the PDF, in order, so the studio text is the PDF text word for word."""
    import fitz
    text=canon(''.join(re.sub(r'\n\s*\d+\s*$','',page.get_text()) for page in fitz.open(pdf)));cursor=0
    for line in blocks:
        target=canon(line.replace('**',''));where=text.find(target,cursor)
        assert where>=0,('not in the PDF, or out of order',pdf.name,line[:90])
        cursor=where+len(target)

def build():
    path=OUT/'modern/transcripts-notes-v7.json';payload=json.loads(path.read_text());filled={}
    for key,note in NOTES.items():
        secs=sections(note['md']);lines=[]
        for n in sorted(note['sections']):
            assert secs.get(n),(key,'missing section',n)
            for block in secs[n]:
                for line in [block['text'],*block['children']]:
                    assert not BANNED.search(line) and line.count('**')%2==0,(key,n,line[:90])
                    lines.append(line)
        in_pdf(note['pdf'],lines)
        for lecture in note['lectures']:
            by_page={s['page']:s for s in payload['collections'][lecture]['sections']}
            for n,page in note['sections'].items():by_page[page]['teaching']=json.loads(json.dumps(secs[n]))
            filled[lecture]=sorted(note['sections'].values())
    payload['availableModules']=['module1','module2','module3']
    payload['pdfNotes']={key:{'file':str(note['pdf'].relative_to(ROOT)),'sha256':hashlib.sha256(note['pdf'].read_bytes()).hexdigest(),
        'source':str(note['md'].relative_to(ROOT)),'lectures':note['lectures'],'sectionToPage':{str(n):p for n,p in note['sections'].items()}} for key,note in NOTES.items()}
    path.write_text(json.dumps(payload,ensure_ascii=False,indent=1)+'\n')
    return filled

if __name__=='__main__':
    for lecture,pages in build().items():print(lecture,'Version 7 PDF notes on pages',pages[0],'to',pages[-1])
