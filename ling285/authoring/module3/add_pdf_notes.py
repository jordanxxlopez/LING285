"""Put the Version 7 PDF notes for Lectures 19, 20 and 21 into the Module III layer.

"Version 7 · Your PDF notes" shows the lecture-note PDFs word for word beside the slides.
The PDFs for these lectures are built from the markdown in authoring/notes-v7-module3/ by the
Version 7 notes builder (the same builder that made the Lectures 11 to 18 PDF):

  sources/notes-v7-lecture20.pdf   Lecture 20. Sections 1 to 9 are the Lecture 18 notes for the
                                   slides Lecture 20 repeats (pages 2 to 8). Sections 10 to 16 are
                                   what was said in class about pages 2 to 8. Sections 17 to 27
                                   are pages 9 to 19, with what was said about each slide.
  sources/notes-v7-lecture21.pdf   Lecture 21. Sections 1 to 16 are pages 2 to 17, with what was
                                   said about each slide. Section 17 is the demonstration, page 18.

The notes files and the section-to-page map are written by pdf_notes_md.py. Lecture 19 has the
same slides as Lecture 20, so it uses the Lecture 20 notes. Pages 2 to 8 of Lectures 19 and 20
keep the Lecture 18 Version 7 text they already reuse, and the class sections come after it.
This script reads each section from the markdown, checks that every block is in the PDF in
order, and writes the blocks to module3/modern/transcripts-notes-v7.json.

Run after add_lecture20.py (build_layer.py runs it):
  python3 ling285/authoring/module3/add_pdf_notes.py
"""
from pathlib import Path
import hashlib,json,re,unicodedata
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;OUT=ROOT/'module3'
MAP=json.loads((A/'notes-v7-module3/sections.json').read_text())   # written by pdf_notes_md.py: section number -> page
NOTES={'20':dict(md=A/'notes-v7-module3/20.md',pdf=ROOT/'sources/notes-v7-lecture20.pdf',sections={int(n):p for n,p in MAP['20'].items()},lectures=['lecture19','lecture20']),
       '21':dict(md=A/'notes-v7-module3/21.md',pdf=ROOT/'sources/notes-v7-lecture21.pdf',sections={int(n):p for n,p in MAP['21'].items()},lectures=['lecture21'])}
KEPT=range(2,9)   # pages of Lectures 19 and 20 that keep the Lecture 18 Version 7 text, with the class sections added after it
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
            locked=json.loads((ROOT/'modern/transcripts-notes-v7.json').read_text())['collections']['lecture18']['sections']
            for page in set(note['sections'].values()):
                own=[b for n,p in sorted(note['sections'].items()) if p==page for b in json.loads(json.dumps(secs[n]))]
                base=json.loads(json.dumps(locked[page-1]['teaching'])) if lecture in('lecture19','lecture20') and page in KEPT else []
                by_page[page]['teaching']=base+own
            filled[lecture]=sorted(note['sections'].values())
    payload['availableModules']=['module1','module2','module3']
    payload['pdfNotes']={key:{'file':str(note['pdf'].relative_to(ROOT)),'sha256':hashlib.sha256(note['pdf'].read_bytes()).hexdigest(),
        'source':str(note['md'].relative_to(ROOT)),'lectures':note['lectures'],'sectionToPage':{str(n):p for n,p in note['sections'].items()}} for key,note in NOTES.items()}
    path.write_text(json.dumps(payload,ensure_ascii=False,indent=1)+'\n')
    return filled

if __name__=='__main__':
    for lecture,pages in build().items():print(lecture,'Version 7 PDF notes on pages',pages[0],'to',pages[-1])
