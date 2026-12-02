"""Write the notes files that the Version 7 PDFs for Lectures 20 and 21 are built from.

Each file is the slide-based notes (notes-v7-module3/NN-slides.md) with what was taught in
class added, the way the Lectures 11 to 18 Version 7 notes combine the slides with the class.
The class material is the NOTES register of lecture19_transcript.py (November 17),
lecture20_transcript.py (November 19) and lecture21_transcript.py (December 1).

  20.md  Sections 1 to 9   the Lecture 18 notes for the repeated slides (pages 2 to 8)
         Sections 10 to 13 the class of November 17 on pages 2 to 5
         Sections 14 to 16 the class of November 19 on pages 6 to 8
         Sections 17 to 27 pages 9 to 19, each followed by what was said about that slide
  21.md  Sections 1 to 16  pages 2 to 17, each followed by what was said about that slide
         Section 17        the live demonstration on page 18

It also writes sections.json, which tells add_pdf_notes.py which section belongs to which page.
Run:  python3 ling285/authoring/module3/pdf_notes_md.py
Then build the PDFs with the Version 7 notes builder (see module3/README.md).
"""
from pathlib import Path
import json,re,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;D=A/'notes-v7-module3'
sys.path.insert(0,str(A))
import lecture19_transcript as T19,lecture20_transcript as T20,lecture21_transcript as T21

def split(path):
    """(header text, [(title, body)]) from a notes file with '**Section N: Title**' headings."""
    text=path.read_text();parts=re.split(r'^\*\*Section \d+: (.+)\*\*$',text,flags=re.M)
    return parts[0].strip(),[(parts[i],parts[i+1].strip()) for i in range(1,len(parts),2)]

def bullets(blocks):
    return '\n\n'.join('\n'.join(['- '+b[0],*['  - '+c for c in b[1:]]]) for b in blocks)

def write(name,header,sections):
    out=[header,'']
    for n,(title,body) in enumerate(sections,1):out+=[f'**Section {n}: {title}**','',body,'']
    (D/name).write_text('\n'.join(out).rstrip('\n')+'\n')

def lecture20():
    header,old=split(D/'20-slides.md');assert len(old)==20
    sections=list(old[:9]);pages={}
    for page,title,T in [(2,'Sequences in Time, Agentic Systems and Translation',T19),(3,'Heads and Layers as Networks That Decide',T19),(4,'The LLM as a Dynamical System',T19),
                         (5,'One Design for Text, Speech, Images and Proteins',T19),(6,'Phonotactics as Correlated Sequences of Letters',T20),(7,'Guessing the Next Letter',T20),(8,'Training a Small LLM on Letters',T20)]:
        sections.append((title,bullets(T.NOTES[page])));pages[len(sections)]=page
    for page,(title,body) in zip(range(9,20),old[9:]):
        more=T19.NOTES.get(page,[])+T20.NOTES.get(page,[])
        sections.append((title,body+('\n\n'+bullets(more) if more else '')));pages[len(sections)]=page
    write('20.md',header,sections);return pages

def lecture21():
    header,old=split(D/'21-slides.md');assert len(old)==16
    sections=[];pages={}
    for page,(title,body) in zip(range(2,18),old):
        more=T21.NOTES.get(page,[])
        sections.append((title,body+('\n\n'+bullets(more) if more else '')));pages[len(sections)]=page
    sections.append(('Trying a Live Voice Assistant',bullets(T21.NOTES[18])));pages[len(sections)]=18
    write('21.md',header,sections);return pages

if __name__=='__main__':
    mapping={'20':lecture20(),'21':lecture21()}
    (D/'sections.json').write_text(json.dumps(mapping,indent=1)+'\n')
    for key,pages in mapping.items():print(f'{key}.md',len(split(D/f"{key}.md")[1]),'sections ·',len((D/f"{key}.md").read_text().split()),'words')
