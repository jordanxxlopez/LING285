"""Write the Module IV inputs for the per-module study template (see ../module_template.py).

Module IV is the cumulative final. It writes no notes of its own. Every topic, block and answer is
taken from a module that already has it:

  Module III  authoring/module3/topics_1|2|3.json and exam.json  (Lectures 17 to 21, his Final Review
              sheet and the Final review lab)
  Module II   modern/essentials.js, version exam2-v12 (Simpler v3), the eleven topics that Module III
              does not already carry, and exam2-review.json (his Exam 2 review, 21 questions)
  Module I    authoring/module1/topics_*.json and exam.json (his Exam 1 review and the Exam 1 key)

What Module IV adds is the order and the emphasis. Each of his Final Review questions and each
Final review lab question is placed first in the topic that teaches its slides (from the slide
places in module3/lab_review.py), and each topic is marked by whether his review sheets ask about it.

Run: python3 ling285/authoring/module4/make_module4.py
     python3 ling285/authoring/module_template.py ling285/authoring/module4
"""
from pathlib import Path
import json,re,shutil,sys
HERE=Path(__file__).resolve().parent;A=HERE.parent;ROOT=A.parent;M1=A/'module1';M3=A/'module3'
sys.path.insert(0,str(A));sys.path.insert(0,str(M3))
from module_media import make_lookup
from lab_review import LAB,FINAL_PLACES
from make_module3 import CARRIED

T_FINAL='On his Final Review';T_LAB='On the review lab';T_NONE='Not on his review sheets'
PART3='the LLM part · at least half of the final';PART2='Exam 2 material';PART1='Exam 1 material'
load=lambda path:json.loads(Path(path).read_text())
# Review lab 6 asks which consonant each MRI shows, so it belongs with the consonants and not with the slide's own topic.
PLACED={'lab-6':'m1-consonants'}
# Topics his review sheets do not ask about, but that he named in class as something he asks.
SAID={'m3-heads-layers':'He called these exam questions',   # November 5 and November 17
      'm3-mimi':'He said this can be asked',                # December 1, the idea of compression and the many small pieces per second
      'm3-moshi-training':'He said this can be asked'}      # December 1, language alone, speech alone, then both together

def module3_topics():
    out=[]
    for name in ('topics_1.json','topics_2.json','topics_3.json'):
        for t in load(M3/name):out.append(dict(t,part=PART3))
    return out

def module2_topics():
    raw=(ROOT/'modern/essentials.js').read_text();data=json.loads(raw[raw.index('{'):raw.rindex('}')+1]);out=[]
    for t in data['versions']['exam2-v12']['topics']:
        if t['id'] in CARRIED:continue   # Module III already carries these, with their Lecture 19 and 20 slides
        blocks=[{k:v for k,v in b.items() if k!='media' and (v not in('',[],None) or k=='ref')} for b in t['blocks']]
        questions=[dict(x,source=re.sub(r'^Review (?=\d)','Exam 2 review ',x['source'])) for x in t['questions']]
        out.append(dict(id='m2-'+t['id'],lectures=t['lectures'],title=t['title'],blocks=blocks,questions=questions,part=PART2))
    return out

def module1_topics():
    return [dict(t,part=PART1) for f in sorted(M1.glob('topics*.json')) for t in load(f)]

def exam_sets():
    m3={s['id']:s for s in load(M3/'exam.json')['review']['sets']};m1={s['id']:s for s in load(M1/'exam.json')['review']['sets']}
    e2=[dict(number=x['number'],question=x['question'],answer=x['answer'],**({'img':x['image'],'alt':x.get('figure','')} if x.get('image') else {})) for x in load(ROOT/'exam2-review.json')['items']]
    final=dict(m3['final'],about='Every question on his Final Review sheet, in his wording and in his order, with his figures. The answers are written from the course material and checked against the TA answer key of the Final review lab. They were then checked against the answer key for his Final Review sheet, and his example words and drawings were added. On December 1 he said the exam questions will not be exactly these questions. They are related to them and depend on understanding them.')
    e2set=dict(id='e2',title=f'Exam 2 review sheet · {len(e2)} questions',about='His review sheet for Exam 2, on Lectures 11 to 16, with the answers from the Exam 2 review guide.',prefix='Exam 2 review',items=e2)
    # Course order: Exam 1, then Exam 2, then the final (Jordan, 2026-12-09).
    return [dict(m1['review'],title='Exam 1 review sheet · 20 questions',prefix='Exam 1 review',about='His review sheet for Exam 1. About 15 of the 25 Exam 1 questions came from this sheet almost word for word.'),
            dict(m1['exam'],title='Exam 1 · the 25 questions and his key',about='The questions that were on Exam 1, on Lectures 01 to 10, with the answers from his own key.'),
            e2set,final,m3['lab'],
            m3['his'],m3['kept'],m3['new'],m3['moshi']]

def place_review(topics):
    """Put each Final Review and review lab question first in the topic that teaches the most of its slides."""
    media=make_lookup();pages=[]
    for t in topics:
        own=set()
        for b in t['blocks']+t.get('more',[]):
            for cid,p in media.pages_for(b.get('ref','')):
                own.add((cid,p))
                if cid=='lecture20':own.add(('lecture19',p))
        pages.append(own)
    words=lambda value:{w for w in re.findall(r'[a-z]{5,}',value.lower())}
    topic_words=[words(t['title']+' '+' '.join(' '.join([b.get('main',''),b.get('end','')]+list(b.get('sub') or [])+list(b.get('items') or [])) for b in t['blocks'])) for t in topics]
    text={f"{s['id']}-{x['number']}":x['question']+' '+x['answer'] for s in load(M3/'exam.json')['review']['sets'] if s['id'] in('final','lab') for x in s['items']}
    listed=[('final',n,FINAL_PLACES[n]) for n in sorted(FINAL_PLACES)]+[('lab',x['number'],x['places']) for x in LAB]
    added=[[] for _ in topics];unplaced=[]
    for kind,number,places in listed:
        qid=f'{kind}-{number}'
        if any(qid in t['questions'] for t in topics):continue   # already in its topic (Final Review 27 and 28)
        score=[len(own & {tuple(p) for p in places}) for own in pages];best=max(score)
        if qid in PLACED:added[[t['id'] for t in topics].index(PLACED[qid])].append(qid);continue
        if not best:unplaced.append(qid);continue
        # Several topics can teach the same slide. Among those, the topic that shares the most words with the question wins.
        tied=[i for i,x in enumerate(score) if x==best]
        added[max(tied,key=lambda i:(len(words(text[qid]) & topic_words[i]),-i))].append(qid)
    for t,more in zip(topics,added):
        t['questions']=more+t['questions']
        ids=[x for x in t['questions'] if isinstance(x,str)]
        t['tier']=T_FINAL if any(x.startswith('final-') for x in ids) else T_LAB if any(x.startswith('lab-') for x in ids) else SAID.get(t['id'],T_NONE)
        t['lectures']=t['lectures']+' · '+t.pop('part')
    return unplaced

META={
 'moduleId':'module4','title':'Module IV','range':'Lectures 01 to 21',
 'study':{'title':'Study this first · Final exam',
  'lead':'If you study only one page for the final, study this one. It holds the whole course in one place, in course order. The Exam 1 material comes first, then the Exam 2 material, then the LLM part, which is Lectures 17 to 21. At least half of the final is on the LLM part. In each topic, the questions from his Final Review sheet and from the Final review lab come first, and each one has its answer. The notes are the same notes as on the study pages of Modules I, II and III.',
  'askLead':'Every question he has given for the final, placed in the topic that teaches it. His Final Review and review lab questions come first in each topic. The questions from the Exam 2 review, the Exam 1 review and Exam 1 itself come next. The questions marked Predicted are written from the slides. They are predictions, not confirmed exam questions.',
  'focusLabel':'Final exam focus (his review questions first, with answers)'},
 'scope':{'label':'On the final',
  'covers':'The final exam is on Thursday, December 10, from 11:00am to 1:00pm. It is cumulative, so it covers Lectures 01 to 21. At least half of it is on the new LLM material, which is Lectures 17 to 21. The other part is on the material of Exam 2, which is Lectures 11 to 16, and of Exam 1, which is Lectures 01 to 10.',
  'final':'',
  'evidence':'He has given two review sheets for the final. The first is his Final Review sheet of 33 questions, and the second is the Final review lab of November 30, which has 45 more questions and a TA answer key. A topic marked On his Final Review has a question from that sheet. A topic marked On the review lab has a question only from the lab. A topic marked Not on his review sheets has neither. Three topics have no review question but were named by him. He called heads and layers exam questions. On December 1 he said he can ask about the idea of compression in Mimi, and that the training of Moshi on language, on speech and then on both together needs to be remembered. On December 1 he said the exam questions will not be exactly the review questions. They are related to them and depend on understanding them. On Exam 1, about 15 of the 25 questions came almost word for word from the review sheet.'},
 'flags':[
  'Module IV adds no new notes. Every topic, note and answer on this page is the same text as on the study page of Module I, II or III. What is new is the order, and that his review questions for the final come first in each topic.',
  'Course order. The topics, the lectures and the review guide all run from Lecture 01 to Lecture 21. His two review sheets for the final come after Lecture 21, as the last two collections of this module. The marks On his Final Review, On the review lab and the three topics he named in class show what to look at first.',
  'On November 17 he said the final is cumulative, with material from all three exams, and that at least half of it is the new LLM material. He called the basic structure of an LLM, which is heads and layers, exam questions.',
  'On December 1 he said the exam questions will not be exactly the review questions. He also said what he can ask about Moshi, which is the idea of compression and that speech is cut into many small pieces per second. He said the exact numbers and the name Helium do not need to be remembered.',
  'On November 19 he said the voiced and voiceless pairs from the first week, such as b and p, still have to be known for the final.',
  'The Final review lab answers are from the TA answer key. The Final Review answers are written from the course material and checked against that key. They were then checked against the answer key for his Final Review sheet, and his example words and drawings were added.',
  'On November 17 he said that agentic systems are not being covered in this course. His Final Review sheet still asks two questions about them, so they are kept.',
  'Lecture 20 has the same slides as Lecture 19, so each of those slides is taught once and names both lectures.',
  'The Exam 1 key is his own. The Exam 2 review answers are from the Exam 2 review guide of Module II.',
  'The practice test of this module draws half of its questions from Lectures 17 to 21, one quarter from Lectures 11 to 16 and one quarter from Lectures 01 to 10.',
  'The version marked with what he said in class adds the class material of November 17, November 19 and December 1 to the topics of Lectures 17 to 21, and keeps everything else the same.'],
 'versions':[
  {'key':'module4-v1','label':'Final exam · Study this first (Lectures 01–21, notes with the slides beside them)','overlay':False,'notes':True},
  {'key':'module4-v2','label':'Final exam · Study this first (Lectures 01–21, slides with the videos played on them)','overlay':True,'notes':True},
  {'key':'module4-v3','label':'Final exam · Study this first · v2 (Lectures 01–21, with what he said in class added)','overlay':True,'notes':True,'add':'class_nov17.json'}],
 'bytopic':{'title':'Notes by topic · Lectures 01–21','lead':'Each topic brings together every slide that teaches it, from the whole course, said once. Read the notes with their slide or video beside them, then answer the questions.'},
}

if __name__=='__main__':
    # Course order (Jordan, 2026-12-09): Module I, then II, then III, each topic placed by the first lecture that teaches it.
    first=lambda t:int(re.search(r'\d+',t['lectures']).group())
    topics=sorted(module1_topics()+module2_topics()+module3_topics(),key=first)
    assert len({t['id'] for t in topics})==len(topics)
    unplaced=place_review(topics);sets=exam_sets()
    exam={'review':{'title':'Final exam review guide · the whole course',
      'lead':'Every question he has given, with its answer, in one place, in course order. His Exam 1 review and Exam 1 come first, then his Exam 2 review, then his two review sheets for the final, and then the predicted questions on Lectures 17 to 21.',
      'note':'Sets 4 and 5 are his review sheets for the final. Each of their questions is also first in its topic on the Study this first page, and under the notes of the slide it belongs to in every lecture collection. The same two sheets can be read page by page as the last two collections of this module.',
      'sets':sets}}
    dump=lambda name,value:(HERE/name).write_text(json.dumps(value,ensure_ascii=False,indent=1)+'\n')
    for old in HERE.glob('topics*.json'):old.unlink()
    dump('topics.json',topics);dump('exam.json',exam);dump('meta.json',META);shutil.copy(M3/'class_nov17.json',HERE/'class_nov17.json')
    from collections import Counter
    print('Module IV inputs written:',len(topics),'topics',dict(Counter(t['tier'] for t in topics)),'· review guide',sum(len(s['items']) for s in sets),'questions · review questions with no topic:',unplaced)
