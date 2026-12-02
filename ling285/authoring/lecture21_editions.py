"""Lecture 21 text for the bulleted editions (Versions 7 to 18) and the Iskarous editions (20, 21, 22).

Every instructional page of Lecture 21 is new, so nothing is aliased to or copied from an
earlier lecture. Pages 2 to 17 are written here, once per edition, from the slides and
speaker notes only (no Lecture 21 classroom transcript was supplied). Pages 1 and 18 stay
empty (the title page and the page that holds only a web link).

The bulk text lives in two helper modules in this folder. lecture21_editions_a.py holds
Versions 14, 16 and 18, and lecture21_editions_b.py holds Versions 20, 21 and 22.

Run: python3 ling285/authoring/lecture21_editions.py
"""
from pathlib import Path
import lecture21_notes as N
from lecture21_editions_a import V14,V16,V18
from lecture21_editions_b import V20,V21,V22
A=Path(__file__).resolve().parent
NEW=range(2,18)

# Extra sub-bullets. X1 goes to Versions 7 and 12 (demonstration values), X2 to Version 12 only.
X1={
2:'The first idea asks one thing of any sequence, which is what tends to come next given what has come so far.',
3:'Ana has three turns and Ben has two, and Ben’s short “mm-hm” falls inside Ana’s first turn.',
4:'In half-duplex, one direction is open now and the other direction opens later. In full-duplex, both directions are open together.',
5:'The text LLM is the third system of the four, and it is the only one that reasons.',
6:'A sigh, a laugh and a worried voice are three things that text cannot hold.',
7:'What Moshi hears goes into the one model as sound, and what Moshi says comes out of it as sound.',
8:'The four parts are Mimi, the two streams, the inner monologue and the two LLMs, in that order.',
9:'The text example is “the cat sat down,” which is four symbols that are each taken from a fixed list.',
10:'Four tokens stand between the encoder and the decoder, and nothing else passes from one network to the other.',
11:'Before Mimi, one second of sound is many thousands of numbers. After Mimi, the same second is a short row of tokens.',
12:'The clock has 12 ticks in the example, and both rows have a cell at every one of the 12 ticks.',
13:'In the three cases, Moshi stays quiet and waits, answers almost at once, and stops talking.',
14:'One second of talk is “how are you” as text, and the same second as sound fills a block of tokens many times larger.',
15:'In the example, Moshi’s words are “Hello,” “how,” “are” and “you,” and every other position in that row is padding.',
16:'The four steps are named text only, a lot of speech, two speakers and an assistant.',
17:'The many neural networks are Mimi’s encoder, Mimi’s decoder, the Temporal Transformer and the Depth Transformer.',
}
X2={
2:'Because the three ideas stay the same, the only new thing in a voice assistant is the kind of sequence the LLMs learn.',
3:'Because the two streams run side by side, a conversation is not a tidy alternation in which one person stops before the other starts.',
4:'A system that listens and produces something at every moment has no point at which it must wait for the word “over.”',
5:'Because each system waits for the one before it, the reply cannot start until all four systems have finished in order.',
6:'Each loss has its own cause. The delays come from the stages, the lost tone comes from the text, and the lost overlap comes from the clean turns.',
7:'The regularity is learned directly in sound, so the model takes in sound and gives out sound without a relay of separate systems.',
8:'Each part exists because of one question, so knowing the question matters more than knowing the name of the part.',
9:'Something has to stand between the microphone and the LLM, because the microphone gives measurements of air pressure and the LLM learns sequences of symbols.',
10:'The encoder listens and the decoder speaks, which is why Mimi is called Moshi’s ear and mouth.',
11:'Once speech is tokens, the LLM never touches raw sound. It only reads and writes Mimi’s tokens.',
12:'Both rows move forward together by one column at each tick, so neither row ever gets ahead of the other.',
13:'A relay system would start talking at the mid-sentence pause, because its first system only checks whether the person has stopped.',
14:'The makers of Moshi report that adding a text stream clearly improves the linguistic quality of what the model says.',
15:'The name inner monologue fits because Moshi is silently writing what it is saying aloud.',
16:'Each step builds on the one before it, and the method in every step is SGD.',
17:'Listening and speaking at once did not need a special mechanism, because it came from putting both voices into the sequence and letting the model learn it.',
}

def family(page,extra1=False,extra2=False):
    """Versions 7, 10 and 12 share the five teaching paragraphs, grouped as three bullets."""
    p=N.PAGES[page][2]
    b1=[p[0],p[1]];b2=[p[2],p[3]];b3=[p[4]]
    if extra1:b2.append(X1[page])
    if extra2:b3.append(X2[page])
    if len(b3)==1 and not extra1:b2,b3=[p[2]],[p[3],p[4]]  # Version 10 keeps a sub-bullet under its last point
    return [b1,b2,b3]

def fmt(blocks):return ' || '.join(' >> '.join(b) for b in blocks)

def rows_for(pages):
    """Page 1 (title) and page 18 (web link only) stay empty. Pages 2 to 17 are all written out."""
    return ['1|']+[f'{p}|{fmt(pages[p])}' for p in NEW]+['18|']

def write_bulleted(version,pages):
    (A/f'transcripts-v{version}/lecture21.txt').write_text('\n'.join(rows_for(pages))+'\n')

def write_iskarous(version,pages):
    # Lecture 21 reuses no earlier pages, so nothing is copied from another lecture's file.
    (A/f'transcripts-v{version}/lecture21.txt').write_text('\n'.join(rows_for(pages))+'\n')

if __name__=='__main__':
    write_bulleted(7,{p:family(p,extra1=True) for p in NEW})
    write_bulleted(10,{p:family(p) for p in NEW})
    write_bulleted(12,{p:family(p,extra1=True,extra2=True) for p in NEW})
    write_bulleted(14,V14);write_bulleted(16,V16);write_bulleted(18,V18)
    write_iskarous(20,V20);write_iskarous(21,V21);write_iskarous(22,V22)
    print('Lecture 21 edition files written')
