"""Build the Module IV data layer (ling285/module4/): the cumulative final module.

Module IV adds no new notes. It lists every lecture of Modules I, II and III, and it adds his two
review sheets as collections that can be read page by page:

  final-review      his Final Review sheet (5 pages, 33 questions)
  final-review-lab  the Final review lab of November 30 (15 pages), shown as the student copy

On a sheet page, the notes list the questions on that page, and each answer is under the page behind
"Show the answer" (module3/review_on_slides.py places it there, using sheet_places() below). So an
answer is written in one place and appears in the review guide, under each slide, and on the sheet page.

Writes  module4/data.json                       the module entry and the two sheet collections
        assets/slides/final-review*/NNN.webp     the rendered sheet pages
The sheet pages are not in the apps' list of versioned collections, so every teaching version shows
these same notes on them and no per-version files are needed.
Run:    python3 ling285/authoring/module4/build_module4.py   (after the Module III layer is built)
"""
from pathlib import Path
import json,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;OUT=ROOT/'module4';M3=ROOT/'module3'
sys.path.insert(0,str(A/'module3'));sys.path.insert(0,str(A))
from lab_review import LAB

# Course order, first lecture to last (Jordan, 2026-12-09). His two review sheets for the final come after Lecture 21.
LECTURES=['lecture01','lecture02','lecture03','lecture04','lecture05-06','lecture07','lecture08','lecture09','lecture10',
          'lecture11','lecture12','lecture13','lecture14','lecture15','lecture16','lecture17','lecture18','lecture19','lecture20','lecture21']
EXAM1,EXAM2,LLM=LECTURES[:9],LECTURES[9:15],LECTURES[15:]
SHEETS=[dict(id='final-review',number='R1',label='Review sheet 1',title='His Final Review sheet',pdf='sources/final-review.pdf',original='Ling 285 Final Review.pdf',
             pages={1:('Final Review · questions 1 to 12',[('final',n) for n in range(1,13)]),2:('Final Review · questions 13 to 20',[('final',n) for n in range(13,21)]),
                    3:('Final Review · questions 21 to 25',[('final',n) for n in range(21,26)]),4:('Final Review · questions 26 to 32',[('final',n) for n in range(26,33)]),5:('Final Review · question 33',[('final',33)])}),
        dict(id='final-review-lab',number='R2',label='Review sheet 2',title='Final review lab · November 30',pdf='sources/final-review-lab-student.pdf',original='LING 285 - Final review lab - student.pdf',
             pages={1:('Part 1 · Phonetics · consonants and vowels',[('lab',n) for n in (1,2,3)]),2:('Part 1 · Phonetics · vowels and MRIs',[('lab',n) for n in (4,5,6)]),
                    3:('Part 2 · Fixed-fixed system · motion and stretching',[('lab',7)]),4:('Part 2 · Fixed-fixed system · points A, B and C',[('lab',n) for n in range(8,15)]),
                    5:('Part 2 · Harmonics, and the fixed-free system',[('lab',15)]),6:('Part 2 · Fixed-free system and formants',[('lab',n) for n in range(16,20)]),
                    7:('Part 2 · Constriction in the vocal tract',[('lab',n) for n in range(20,25)]),8:('Part 3 · Stochastic gradient descent',[('final',12),('final',13),('lab',25)]),
                    9:('Part 3 · Dynamic programming',[('lab',n) for n in range(26,30)]),10:('Part 3 · Neural network and training',[('lab',30),('lab',31)]),
                    11:('Part 3 · Backpropagation and the sigmoid',[('lab',n) for n in (32,33,34)]),12:('Part 4 · Neuron, neural network, LLM and agentic system',[('lab',35),('final',15),('final',16)]),
                    13:('Part 4 · Completing sequences in text',[('lab',n) for n in range(36,41)]),14:('Part 4 · Speech and images as sequences',[('lab',41),('lab',42)]),
                    15:('Part 4 · Multimodal training',[('lab',n) for n in (43,44,45)])})]

def sheet_places():
    """Which sheet pages show each question, as {'final-12': ['final-review-p001', 'final-review-lab-p008']}."""
    out={}
    for sheet in SHEETS:
        for page,(title,refs) in sheet['pages'].items():
            for k,n in refs:out.setdefault(f'{k}-{n}',[]).append(f'{sheet["id"]}-p{page:03}')
    return out

def dump(path,value):path.parent.mkdir(parents=True,exist_ok=True);path.write_text(json.dumps(value,ensure_ascii=False,indent=1)+'\n')

def answers():
    final={x['number']:x for x in next(s for s in json.loads((A/'module3/exam.json').read_text())['review']['sets'] if s['id']=='final')['items']}
    return dict(final={n:dict(tag=f'Final Review {n}',q=x['question'],a=x['answer']) for n,x in final.items()},
                lab={x['number']:dict(tag=f'Review lab {x["number"]}',q=x['question'],a=x['answer']) for x in LAB})

def render(sheet):
    import fitz
    from PIL import Image
    doc=fitz.open(ROOT/sheet['pdf']);target=ROOT/'assets/slides'/sheet['id'];target.mkdir(parents=True,exist_ok=True);texts=[]
    for i,page in enumerate(doc,1):
        factor=1400/page.rect.width;pix=page.get_pixmap(matrix=fitz.Matrix(factor,factor),alpha=False)
        Image.frombytes('RGB',[pix.width,pix.height],pix.samples).save(target/f'{i:03}.webp','WEBP',quality=90);texts.append(page.get_text().strip())
    return texts

def collections():
    bank=answers();out=[]
    for sheet in SHEETS:
        texts=render(sheet);assert len(texts)==len(sheet['pages']),sheet['id'];sections=[]
        for page,(title,refs) in sheet['pages'].items():
            # The notes list the questions only. Each answer sits under the page behind "Show the answer" (module3/review-questions.js).
            teaching=[dict(text=f'**{bank[k][n]["tag"]}.** {bank[k][n]["q"]}',children=[]) for k,n in refs]
            sections.append(dict(id=f'{sheet["id"]}-p{page:03}',page=page,title=title,kind='review',teaching=teaching,image=f'assets/slides/{sheet["id"]}/{page:03}.webp',
                                 assets=[],sourceText=texts[page-1],speakerNotes='',issues=[],core=False,coreReason=''))
        out.append(dict(id=sheet['id'],title=sheet['title'],number=sheet['number'],label=sheet['label'],role='lecture',sourceFile=sheet['pdf'],pdfFile=sheet['pdf'],
                        originalFilename=sheet['original'],issues=['The notes on each page list the questions on that page. Each answer is under the page, behind Show the answer. The lab answers are from the TA answer key. The Final Review answers are written from the course material and checked against that key. They were then checked against the answer key for his Final Review sheet, and his example words and drawings were added.'],
                        sections=sections,moduleId='module4',workspaceGroup='lectures'))
    return out

def build():
    cols=collections()
    module=dict(id='module4',title='Module IV',subtitle='Cumulative final',lectureIds=LECTURES+[c['id'] for c in cols],carriedLectureIds=LECTURES,cumulative=True,
                supplementIds=[],meadowsIds=[],lectureRange='Lectures 01–21 and his review sheets',
                description='The cumulative final · Thursday, December 10, 11:00am to 1:00pm. Lectures 01 to 21 in course order, then his two review sheets. Lectures 17 to 21 are at least half of the final.',
                futureNote='Every lecture keeps its own notes, read marks and saved notes. Practice in Module IV is saved separately from the other modules.',
                assessmentPolicy=dict(currentTestSize=60,lectureQuizSize=20,mcqShare=.5,weights=[
                    dict(lectures=EXAM1,share=.25),dict(lectures=EXAM2,share=.25),dict(lectures=LLM,share=.5)]),questionCount=0,mcqCount=0,writtenCount=0)
    dump(OUT/'data.json',dict(modules=[module],collections=cols,questions=[],guide=[]))
    return len(cols),sum(len(c['sections']) for c in cols)

if __name__=='__main__':
    n,pages=build();print('Module IV layer ·',n,'review sheets ·',pages,'pages ·',len(LECTURES),'lectures listed')
