"""Assemble the Lecture 21 files of the slide-by-slide notes editions (Versions 8 to 10.1).

Hand-written parents for pages 2 to 17 (page 1 is the title and page 18 holds only a web link):
  notes-v9.1/21-new.md   full slide-by-slide notes
  notes-v9/21-new.md     shorter slide-by-slide notes
  notes-v10/21-new.md    neurodivergent-friendly notes
Derived, as explicit edit lists (the script fails if a parent sentence drifts):
  9.2  = 9.1 with plainer everyday wording
  9.3  = 9.2 with answer-first sentences and "This is because" steps
  9.4  = 9.3 with parallel labeled lists and the technical term glossed
  10.1 = 10 with the same labeled lists and glosses
Lecture 21 reuses no pages from another lecture, so each 21.md holds pages 2 to 17 only.
Versions 8 and 8.1 take the 9.1 text and Version 8.2 the 9.4 text, regrouped into numbered
sections, as was done for Lectures 01 to 10 and for Lecture 19.

This script writes only notes-<v>/21.md in the ten notes folders.

Run: python3 ling285/authoring/lecture21_notes_derive.py
"""
from pathlib import Path
import re
A=Path(__file__).resolve().parent
PAGES=list(range(2,18))

def apply(text,edits,name):
    for old,new in edits:
        assert text.count(old)>=1,(name,'parent sentence not found',old[:70])
        text=text.replace(old,new)
    return text

E92=[
 # p2
 ('A voice assistant is a group of LLMs put together to converse with humans.','A voice assistant is a group of LLMs put together to talk with people.'),
 # p3
 ('**So a conversation is not a tidy alternation.** In a tidy alternation, one person would finish',
  '**So a conversation is not a tidy alternation (a neat taking of turns).** In a neat taking of turns, one person would finish'),
 # p4
 ('It is never not listening, and it is never not producing something.',
  'There is no moment when it is not listening, and there is no moment when it is not producing something.'),
 # p5
 ('each system does its job and then hands its result to the next system','each system does its job and then passes its result on to the next system'),
 # p6
 ('Each loss comes from the way the relay is built.','Each loss comes from how the relay is put together.'),
 # p7
 ('Moshi replaces the four systems of the relay with a single model.','Moshi uses a single model in place of the four systems of the relay.'),
 # p8
 ('The question matters more than the name of the part, because the part exists to answer it.',
  'Each question is more important than the name of its part, because the part is there to answer it.'),
 # p9
 ('A microphone gives 24,000 measurements of air pressure each second.','A microphone measures the air pressure 24,000 times each second.'),
 # p10
 ('The decoder can rebuild the sound only from the tokens.','The decoder can make the sound again only from the tokens.'),
 # p11
 ('**After this, the LLM never touches raw sound.**','**After this, the LLM never works with raw sound.**'),
 # p12
 ('The two rows advance together, one column per tick.','The two rows move forward together, one column per tick.'),
 # p13
 ('Moshi behaves the way people do in three situations.','In three situations, Moshi does what people do.'),
 # p14
 ('and the two forms have very different lengths.','and one form is much longer than the other.'),
 # p15
 ('Moshi first settles the word, and then it produces the sound of that word.','Moshi first decides on the word, and then it makes the sound of that word.'),
 # p16
 ('Each step builds on the step before it.','Each step adds to what the step before it taught.'),
 # p17
 ('Listening and speaking at the same time did not need a special mechanism.','Listening and speaking at the same time did not need a special part built for it.'),
]
E93=[
 # p2
 ('  - One correction changes the model only a little. The model gets good because the correction is repeated so many times.',
  '  - The model gets good even though one correction changes it only a little. This is because the correction is repeated so many times.'),
 # p3
 ('  - Inside the band, both rows have a bar, so both people are speaking at the same time.',
  '  - Both people are speaking at the same time inside the band. This is because both rows have a bar there.'),
 # p4
 ('  - Silence counts as something the system produces. So a system that is quiet is still producing, and it is still listening.',
  '  - A system that is quiet is still producing something. This is because silence counts as something the system produces. The quiet system is also still listening.'),
 # p5
 ('  - So the four jobs happen one after another, and never at the same time.',
  '  - The four jobs never happen at the same time. This is because each system needs the finished result of the one before it, so the jobs happen one after another.'),
 # p6
 ('Each loss comes from how the relay is put together.',
  'This is because of how the relay is put together, with four systems that wait for each other and a text LLM that reads only text.'),
 # p7
 ('LLMs learn the regularity of sequences, so one LLM can learn the regularity of a conversation.',
  'One LLM can learn the regularity of a conversation. This is because a conversation is a sequence, and LLMs learn the regularity of sequences.'),
 # p8
 ('Training is done by SGD, as with every LLM.','The training of Moshi uses SGD. This is because Moshi is built from LLMs, and LLMs are trained by SGD.'),
 # p9
 ('  - So text can go into an LLM as it is, with nothing in between.',
  '  - Text can go into an LLM as it is, with nothing in between. This is because text is already made of symbols from a fixed list.'),
 # p10
 ('  - The decoder can make the sound again only from the tokens. So the tokens in the middle must carry everything that matters about the sound.',
  '  - The tokens in the middle must carry everything that matters about the sound. This is because the decoder can make the sound again only from the tokens.'),
 # p11
 ('  - An LLM can now begin to learn the regularity of speech.',
  '  - An LLM can now begin to learn the regularity of speech. This is because speech has become a sequence of tokens from a fixed list, as text is.'),
 # p12
 ('  - When someone is quiet, the row does not stop, because quiet has its own tokens.',
  '  - The row does not stop when someone is quiet. This is because quiet has its own tokens.'),
 # p13
 ("  - Moshi's sequence has two streams. So the regularity that Moshi learns covers when each voice speaks and when each voice is quiet.",
  "  - The regularity that Moshi learns covers when each voice speaks and when each voice is quiet. This is because Moshi's sequence has two streams, with one voice in each."),
 # p14
 ('  - The speech sounds smooth, but the order of words is hard to learn from so many sound tokens.',
  '  - This is because the order of words is hard to learn when the words are spread over so many sound tokens. The sound of the speech is still smooth.'),
 # p15
 ('  - So the choice of words is made in text, where LLMs are strong, and the sound follows. That is how Moshi keeps its words sensible.',
  '  - Moshi keeps its words sensible in this way. This is because the choice of words is made in text, where LLMs are strong, and the sound follows.'),
 # p16
 ('Only the training data changes from step to step.',
  'The method does not change at all. This is because every step uses SGD on the same job, so only the training data is different.'),
 # p17
 ('Listening and speaking at the same time did not need a special part built for it. It followed from putting both voices into the sequence and letting the model learn it.',
  'Listening and speaking at the same time did not need a special part built for it. This is because it followed from putting both voices into the sequence and letting the model learn it.'),
]

# Parallel item lists with labels, approved only for lists whose items answer the same question.
LABELED_4_TO=('- **Half-duplex and full-duplex differ in how many directions are open at one time.**\n'
 '  - Half-duplex: A **half-duplex** line carries one direction at a time, as on a walkie-talkie. One person talks, and the other person waits for the word "over" before answering. The diagram has one solid arrow and one dashed arrow marked "later," because the reply can travel only after the first direction has stopped.\n'
 '  - Full-duplex: A **full-duplex** line keeps both directions open all the time, as on a telephone. Both people can talk and hear at the same moment, so nobody waits for "over." The diagram has two solid arrows, one for each direction.\n')
LABELED_5_TO=('- **The relay has four systems in a fixed order, and each one does one job.**\n'
 '  - Voice activity detection: **Voice activity detection** decides whether the person has stopped talking.\n'
 "  - Speech recognition: **Speech recognition** turns the person's speech into text.\n"
 '  - Text LLM: A text LLM reads that text and writes a reply, which is also text. It is the only part of the relay that reasons.\n'
 '  - Speech synthesis: **Speech synthesis** turns the written reply into speech.\n')
LABELED_6_TO=('- **Each of the three losses has its own cause.**\n'
 '  - Time: The delays of the four systems add up to seconds, and people answer in a fraction of a second.\n'
 '  - Tone: Text carries the words only, so a sigh, a laugh and a worried voice are gone once the speech has been turned into text.\n'
 '  - Overlap: The relay needs clean turns, so it cannot say "mm-hm" while the person is talking, and it cannot be interrupted gracefully.\n')
LABELED_8_TO=('- **Each of the four parts answers one question.**\n'
 '  - Mimi: Part one answers how sound becomes tokens. A **token** is one symbol taken from a fixed list, and tokens are what an LLM takes as its input vectors.\n'
 '  - Two streams: Part two answers how Moshi can listen and speak at once. One stream holds what Moshi hears, and the other holds what Moshi says.\n'
 '  - Inner monologue: Part three answers how Moshi keeps its words sensible. In the inner monologue, Moshi writes its words as it speaks them.\n'
 '  - Two LLMs: Part four answers how Moshi can be fast enough. The two LLMs are also called the two transformers, and their names are the Temporal Transformer and the Depth Transformer.\n')
LABELED_13_TO=('- **In each of three situations, Moshi does what people usually do.**\n'
 '  - Pause in mid-thought: The user stops for a moment in the middle of a sentence, and Moshi stays quiet and waits. In real conversations, a short pause in mid-sentence is usually followed by more speech from the same person. A relay system would jump in at the pause.\n'
 '  - Finished question: The user finishes a question, and Moshi answers almost at once, because a complete question is followed by an answer.\n'
 '  - Cutting in: The user speaks over Moshi, and Moshi stops talking, because that is what people do.\n')
LABELED_16_TO=('- **Each of the four steps uses different data and teaches one thing.**\n'
 '  - Step 1, text only: Helium is a text LLM with 7 billion weights, and it learns language. Helium becomes the large transformer in Moshi.\n'
 '  - Step 2, a lot of speech: The model trains on 7 million hours of audio, given as a single stream. It learns to speak, and it learns to line words up with sound.\n'
 '  - Step 3, two speakers: The audio is separated by speaker, and then come 2,000 hours of phone calls with each side on its own **channel** (a separate recording for one side of the call). The model learns overlap and interruption.\n'
 '  - Step 4, an assistant: The model trains on over 20,000 hours of scripted dialogues, spoken by a speech synthesizer. It learns to help, in one steady voice.\n')
LABELED_17_TO=('- **Each of the three ideas turned into one thing in Moshi.**\n'
 '  - Sequence regularity: The sequence is a conversation. It holds 17 tokens every 80 milliseconds, and it has both voices in it.\n'
 "  - Many neural networks: The networks are Mimi's encoder, Mimi's decoder, the Temporal Transformer and the Depth Transformer.\n"
 '  - Training by SGD: SGD trains all of these networks, step by step, and they are always predicting what comes next.\n')

E94=[
 # p2
 ('**SGD** is a small correction to the weights, repeated a very great number of times.',
  '**SGD** is a training method. It makes a small correction to the weights, and it repeats that correction a very great number of times.'),
 # p3
 ('  - Ana has three turns, and Ben has two turns.',
  '  - A turn is one stretch of speech by one person. Ana has three turns, and Ben has two turns.'),
 # p4
 ('- **In half-duplex, the line carries one direction at a time.** A walkie-talkie is a **half-duplex** line. One person talks, and the other person waits for the word "over" before answering.\n'
  '  - The diagram has one solid arrow and one dashed arrow. The dashed arrow carries the word "later," because the reply can travel only after the first direction has stopped.\n'
  '- **In full-duplex, both directions are open all the time.** A telephone is a **full-duplex** line. Both people can talk and hear at the same moment, so nobody waits for "over."\n'
  '  - The diagram has two solid arrows, one for each direction, because both directions work at once.\n',
  LABELED_4_TO),
 # p5
 ('- **The first system is voice activity detection.** **Voice activity detection** decides whether the person has stopped talking.\n'
  "- **The second system is speech recognition.** **Speech recognition** turns the person's speech into text.\n"
  '- **The third system is a text LLM.** The text LLM reads that text and writes a reply, which is also text.\n'
  '  - The text LLM is the only part of the relay that reasons.\n'
  '- **The fourth system is speech synthesis.** **Speech synthesis** turns the written reply into speech.\n',
  LABELED_5_TO),
 # p6
 ('- **The relay loses time because the delays add up.** Every stage adds its own delay, and each stage waits for the one before it. So the delays add up to seconds.\n'
  '  - People answer in a fraction of a second, so the relay is much slower than a person.\n'
  '- **The relay loses tone because text carries the words only.** Once the speech has been turned into text, everything that is not a word has vanished.\n'
  '  - A sigh, a laugh and a worried voice are all gone. The text LLM reads only the text, so it never receives them.\n'
  '- **The relay loses overlap because it needs clean turns.** The relay has to know whose turn it is, and real conversation does not work that way.\n'
  '  - So the relay cannot say "mm-hm" while the person is talking, and it cannot be interrupted gracefully.\n',
  LABELED_6_TO),
 # p7
 ('  - The LLM learns that regularity directly, in sound.','  - The LLM learns that regularity (what tends to come next) directly, in sound.'),
 # p8
 ('- **Part one is Mimi, and it answers how sound becomes tokens.** A **token** is one symbol taken from a fixed list. Tokens are what an LLM takes as its input vectors.\n'
  '- **Part two is the two streams, and it answers how Moshi can listen and speak at once.** One stream holds what Moshi hears, and the other holds what Moshi says.\n'
  '- **Part three is the inner monologue, and it answers how Moshi keeps its words sensible.** In the inner monologue, Moshi writes its words as it speaks them.\n'
  '- **Part four is the two LLMs, and it answers how Moshi can be fast enough.** The two LLMs are also called the two transformers. Their names are the Temporal Transformer and the Depth Transformer.\n',
  LABELED_8_TO),
 # p9
 ('An LLM wants a few symbols per second, and each symbol has to be taken from a fixed list.',
  'An LLM wants a few symbols (tokens) per second, and each symbol has to be taken from a fixed list.'),
 # p10
 ('It is made of two neural networks with a narrow gate between them.',
  'It is made of two neural networks with a narrow gate (a point that only tokens can go through) between them.'),
 # p11
 ("The LLM only reads and writes Mimi's tokens.",
  "Raw sound is the 24,000 numbers per second that come from the microphone. The LLM only reads and writes Mimi's tokens."),
 # p12
 ('A **tick** is one step of the clock.',
  "A **tick** is one step of the clock. One tick lasts 80 milliseconds, which is the same length as one of Mimi's slices of sound."),
 # p13
 ('- **When the user pauses in mid-thought, Moshi stays quiet and waits.** The user stops for a moment in the middle of a sentence and then carries on.\n'
  '  - Moshi usually waits because, in real conversations, a short pause in mid-sentence is usually followed by more speech from the same person.\n'
  '  - A relay system would jump in at the pause.\n'
  '- **When the user finishes a question, Moshi answers almost at once.** A complete question is followed by an answer in real conversations, so Moshi gives one.\n'
  '- **When the user cuts in, Moshi stops talking.** The user speaks over Moshi, and Moshi falls silent, because that is what people do.\n',
  LABELED_13_TO),
 # p14
 ('**In the sound sequence, the regularity of language is diluted.**','**In the sound sequence, the regularity of language is diluted (spread thin).**'),
 ('clearly improves the linguistic quality of what the model says.','clearly improves the linguistic quality (how good the language is) of what the model says.'),
 # p15
 ('  - About 65 percent of this row is padding.',
  '  - About 65 percent of this row is padding, so most ticks in the row of words hold a dot and not a word.'),
 # p16
 ('- **Step 1 uses text only.** Helium is a text LLM with 7 billion weights, and it learns language. Helium becomes the large transformer in Moshi.\n'
  '- **Step 2 uses a lot of speech.** The model trains on 7 million hours of audio, given as a single stream. It learns to speak, and it learns to line words up with sound.\n'
  '  - That audio has only one row, so the model has not yet learned to handle two voices.\n'
  '- **Step 3 uses two speakers.** First the audio is separated by speaker. Then come 2,000 hours of phone calls, with each side on its own **channel** (a separate recording for one side of the call).\n'
  '  - With each voice in its own row, the model learns overlap and interruption.\n'
  '- **Step 4 makes an assistant.** The model trains on over 20,000 hours of scripted dialogues, spoken by a speech synthesizer. It learns to help, and it does so in one steady voice.\n',
  LABELED_16_TO),
 # p17
 ('- **LLMs learn sequence regularity, and in Moshi the sequence is a conversation.** The sequence holds 17 tokens every 80 milliseconds, and it has both voices in it.\n'
  "- **An LLM is many neural networks, and in Moshi the networks have names.** They are Mimi's encoder, Mimi's decoder, the Temporal Transformer and the Depth Transformer.\n"
  "- **LLMs are trained by SGD, and SGD trains all of Moshi's networks.** They are trained step by step, and they are always predicting what comes next.\n",
  LABELED_17_TO),
]
E101=[
 # p2
 ('SGD is a small correction, repeated a very great number of times.',
  'SGD is a training method. It makes a small correction to the weights, and it repeats that correction a very great number of times.'),
 # p3
 ('  - A bar marks a time when that person is speaking. Ana has three turns, and Ben has two turns.',
  '  - A bar marks a time when that person is speaking. A turn is one stretch of speech by one person. Ana has three turns, and Ben has two turns.'),
 # p4
 ('- **Half-duplex carries one direction at a time.**\n'
  '  - A walkie-talkie is a **half-duplex** line.\n'
  '  - One person talks, and the other person waits for the word "over."\n'
  '  - The diagram has one solid arrow and one dashed arrow. The dashed arrow carries the word "later."\n'
  '- **Full-duplex keeps both directions open all the time.**\n'
  '  - A telephone is a **full-duplex** line.\n'
  '  - Both people can talk and hear at the same moment.\n'
  '  - The diagram has two solid arrows, one for each direction.\n',
  LABELED_4_TO),
 # p5
 ('- **The four systems work in a fixed order.**\n'
  '  - The first system is **voice activity detection**. It decides whether the person has stopped talking.\n'
  "  - The second system is **speech recognition**. It turns the person's speech into text.\n"
  '  - The third system is a text LLM. It reads the text and writes a reply, and it is the only part that reasons.\n'
  '  - The fourth system is **speech synthesis**. It turns the written reply into speech.\n',
  LABELED_5_TO),
 # p6
 ('- **Time is the first thing the relay loses.**\n'
  '  - Every system adds its own delay.\n'
  '  - The delays add up to seconds.\n'
  '  - People answer in a fraction of a second, so the relay is much slower.\n'
  '- **Tone is the second thing the relay loses.**\n'
  '  - Text carries the words only.\n'
  '  - So everything that is not a word is gone once speech becomes text.\n'
  '  - A sigh, a laugh and a worried voice are all lost.\n'
  '- **Overlap is the third thing the relay loses.**\n'
  '  - The relay needs clean turns, so it has to know whose turn it is.\n'
  '  - Real conversation does not work that way.\n'
  '  - The relay cannot say "mm-hm," and it cannot be interrupted gracefully.\n',
  LABELED_6_TO),
 # p7
 ('  - LLMs learn the regularity of sequences.\n','  - LLMs learn the regularity (what tends to come next) of sequences.\n'),
 # p8
 ('- **Part one is called Mimi.**\n'
  '  - Its question is how sound becomes tokens.\n'
  '  - A **token** is one symbol taken from a fixed list. Tokens are the input vectors of an LLM.\n'
  '- **Part two is the two streams.**\n'
  '  - Its question is how Moshi can listen and speak at once.\n'
  '- **Part three is the inner monologue.**\n'
  '  - Its question is how Moshi keeps its words sensible.\n'
  '- **Part four is the two LLMs.**\n'
  '  - Its question is how Moshi can be fast enough.\n'
  '  - The two LLMs are also called the two transformers. They are named the Temporal Transformer and the Depth Transformer.\n',
  LABELED_8_TO),
 # p9
 ('It wants a few symbols per second.','It wants a few symbols (tokens) per second.'),
 # p10
 ('Mimi is two neural networks with a narrow gate between them.',
  'Mimi is two neural networks with a narrow gate (a point that only tokens can go through) between them.'),
 # p11
 ("It only reads and writes Mimi's tokens.",
  "Raw sound is the 24,000 numbers per second from the microphone. The LLM only reads and writes Mimi's tokens."),
 # p12
 ('A **tick** is one step of the clock.',
  "A **tick** is one step of the clock. One tick lasts 80 milliseconds, the same as one of Mimi's slices."),
 # p13
 ('- **The user pauses in mid-thought.**\n'
  '  - Moshi stays quiet and waits.\n'
  '  - In real conversations, a short pause in mid-sentence is usually followed by more speech from the same person.\n'
  '  - A relay system would jump in at the pause.\n'
  '- **The user finishes a question.**\n'
  '  - Moshi answers almost at once.\n'
  '  - A complete question is followed by an answer.\n'
  '- **The user cuts in on Moshi.**\n'
  '  - Moshi stops talking and falls silent.\n'
  '  - People fall silent when someone speaks over them, and Moshi does the same.\n',
  LABELED_13_TO),
 # p14
 ('**The regularity of language is diluted in sound.**','**The regularity of language is diluted (spread thin) in sound.**'),
 # p15
 ('  - About 65 percent of the row is padding.',
  '  - About 65 percent of the row is padding. So most ticks hold a dot and not a word.'),
 # p16
 ('- **Step 1 is text only.**\n'
  '  - Helium is a text LLM with 7 billion weights.\n'
  '  - It learns language, and it becomes the large transformer.\n'
  '- **Step 2 is a lot of speech.**\n'
  '  - The data is 7 million hours of audio, as a single stream.\n'
  '  - The model learns to speak. It also learns to line words up with sound.\n'
  '- **Step 3 is two speakers.**\n'
  '  - First the audio is separated by speaker.\n'
  '  - Then come 2,000 hours of phone calls. Each side of a call is on its own **channel** (a separate recording for one side).\n'
  '  - The model learns overlap and interruption.\n'
  '- **Step 4 is an assistant.**\n'
  '  - The data is over 20,000 hours of scripted dialogues, spoken by a speech synthesizer.\n'
  '  - The model learns to help, in one steady voice.\n',
  LABELED_16_TO),
 # p17
 ('- **The first idea was that LLMs learn sequence regularity.**\n'
  '  - In Moshi, the sequence is a conversation.\n'
  '  - It holds 17 tokens every 80 milliseconds, with both voices in it.\n'
  '- **The second idea was that an LLM is many neural networks.**\n'
  '  - In Moshi, the networks have names.\n'
  "  - They are Mimi's encoder and decoder, the Temporal Transformer and the Depth Transformer.\n"
  '- **The third idea was that LLMs are trained by SGD.**\n'
  '  - SGD trains all of these networks, step by step.\n'
  '  - They are always predicting what comes next.\n',
  LABELED_17_TO),
]

def by_page(text):
    """{page: text} for one edition's new pages."""
    out={}
    for part in re.split(r'(?m)^(?=## p\d+$)',text):
        m=re.match(r'## p(\d+)\n',part)
        if m:out[int(m[1])]=part.split('\n',1)[1].strip()
    return out

TITLES={2:'Three ideas behind a voice assistant',3:'How people really talk',4:'Half-duplex and full-duplex',5:'The older voice assistant as a relay of four systems',
        6:'What the relay loses',7:'Moshi as one model with sound in and sound out',8:'Four parts of Moshi',9:'Sound does not come as tokens',
        10:'Mimi turns sound into tokens',11:'One second of speech becomes 100 tokens',12:'Two streams on one clock',13:'When to speak is learned',
        14:'Sound tokens alone are a hard way to learn language',15:'Inner monologue',16:'Training in four steps',17:'What the three ideas became'}

def sectioned(new_text,date='Tuesday, December 1',continue_before=None):
    """Version 8 layout: the four header lines, then one numbered section per content slide."""
    out=['Course: LING285: Human Language and Technology','Title of Lecture: Lecture 21',f'Date: {date}','Professor: Khalil Iskarous','']
    n=0
    for part in re.split(r'(?m)^(?=## p\d+$)',new_text):
        m=re.match(r'## p(\d+)\n',part)
        if not m:continue
        if continue_before==int(m[1]):out.append('[CONTINUE]\n')
        n+=1;out.append(f'**Section {n}: {TITLES[int(m[1])]}**\n\n'+part.split('\n',1)[1].rstrip()+'\n')
    assert n==len(PAGES),n
    return '\n'.join(out)

if __name__=='__main__':
    n91=(A/'notes-v9.1/21-new.md').read_text();n9=(A/'notes-v9/21-new.md').read_text();n10=(A/'notes-v10/21-new.md').read_text()
    n92=apply(n91,E92,'9.2');n93=apply(n92,E93,'9.3');n94=apply(n93,E94,'9.4');n101=apply(n10,E101,'10.1')
    new={'notes-v9.1':n91,'notes-v9':n9,'notes-v10':n10,'notes-v9.2':n92,'notes-v9.3':n93,'notes-v9.4':n94,'notes-v10.1':n101}
    pages={folder:by_page(text) for folder,text in new.items()}
    for folder,pg in pages.items():
        assert list(pg)==PAGES,(folder,list(pg))
    # Every edition has its own wording on every page.
    names=list(pages)
    for i,a in enumerate(names):
        for b in names[i+1:]:
            same=[p for p in PAGES if pages[a][p]==pages[b][p]]
            assert not same,(a,b,'identical pages',same)
    for folder,text in new.items():
        (A/folder/'21.md').write_text(text)
        print(folder,'21.md',len(text.split()),'words on pages 2 to 17')
    # Version 8 is delivered in two outputs split by [CONTINUE], as its Lecture 19 file is.
    for folder,parent,cont in [('notes-v8','notes-v9.1',10),('notes-v8.1','notes-v9.1',None),('notes-v8.2','notes-v9.4',None)]:
        (A/folder/'21.md').write_text(sectioned(new[parent],continue_before=cont))
        print(folder,'21.md (sectioned from',parent+')')
