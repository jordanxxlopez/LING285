"""Write the Module III inputs for the per-module study template (see ../module_template.py).

Module III starts with Lecture 19 (Nov 17, 2026), the first lecture after Exam 2. Lecture 20 repeats the
Lecture 19 slides (only its title slide differs), so every block that names a Lecture 19 page also names
the same Lecture 20 page and the slide is taught once.
  topics_1.json  the new material, Lecture 19 pages 9 to 19, written here
  topics_2.json  the Lecture 18 slides that Lecture 19 repeats (pages 2 to 8). Their notes and
                 questions are the Module II "Study this first" Simpler v3 text, reused unchanged,
                 with each block pointed at its Lecture 19 slide
  exam.json      every question with its answer, for the review guide
  meta.json      titles, scope and flags

Run: python3 ling285/authoring/module3/make_module3.py
     python3 ling285/authoring/module_template.py ling285/authoring/module3
"""
from pathlib import Path
import json,sys
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[1]
sys.path.insert(0,str(HERE))
from lecture21_topics import TOPICS21   # Lecture 21 (Moshi), written from its slides and speaker notes
from lab_review import LAB             # the Final review lab of November 30 with the TA answer key
from final_review import FINAL         # his Final Review sheet, all 33 questions (27 and 28 are answered in the Lecture 21 topics)

NEW='New on November 17';OLD='Kept for the final'
P='Predicted'
def q(question,answer):return dict(source=P,q=question,a=answer)

TOPICS=[
dict(id='m3-hidden-word',tier=NEW,lectures='Lectures 19 and 20',title='What an LLM learns: guessing a hidden word',
 blocks=[
  dict(ref='Lecture 19 · p9',
   main='**An LLM (large language model) learns by guessing a hidden word and then changing its weights a little.** In the sentence "The chef cracks the," the last word is hidden. The model reads the four words before the gap. Then it has to predict the word that fills the gap.',
   sub=['Each word before the gap gives a clue about the hidden word. These clue relationships are called **interdependencies** (one part of a sequence helps predict another part).',
        'The model does not know the answer, so it spreads its bets. A bet is the probability the model gives to one word. It bets the most on "egg," less on "nut" and the least on "code."',
        '**Learning means nudging the weights (changing each weight a little) so that these guesses get better.** After the true word is revealed, the weights change a little. Because of that change, the right word gets a bigger bet next time.'],
   end='The same idea holds when the signal (the sequence the model reads) contains words, sounds and images. The model still guesses a hidden piece and nudges its weights, so the way it learns stays the same.'),
 ],
 questions=[
  q('How does an LLM learn from the sentence "The chef cracks the ?"','An LLM learns from this sentence by guessing the hidden last word and then changing its weights a little.\n\nThis is because each word before the gap gives a clue about the hidden word. So the model bets the most on "egg," less on "nut" and the least on "code." When the true word is revealed, the weights are nudged. So the right word gets a bigger bet next time.'),
  q('Why does the model give "egg," "nut" and "code" different bets instead of one answer?','The model gives three different bets because it does not know the hidden word. All three words could follow "The chef cracks the." The words before the gap make "egg" the most likely. So "egg" gets the largest bet, "nut" gets a smaller bet and "code" gets the smallest bet.'),
  q('What does learning change in an LLM, and in which direction?','Learning changes the weights. Each weight is nudged, which means it changes a little. The weights change in the direction that gives the right word a bigger bet the next time.'),
 ]),
dict(id='m3-conversion',tier=NEW,lectures='Lectures 19 and 20',title='Turning speech and images into rows of vectors',
 blocks=[
  dict(ref='Lecture 19 · p10',
   main='**An LLM can only read a row of vectors (lists of numbers), so speech and images have to be converted first.** Text, speech and images arrive in three different forms.',
   sub=['**Text** is already a row of pieces, such as "Now," "crack," "the" and "egg," and each piece can become one vector.',
        '**Speech** is air pressure changing in time, and there are no words in the sound itself.',
        'An **image** is a grid of light, and it contains no words either.'],
   end='So the first job is a conversion. Speech and images both have to become rows of vectors, because that is all the LLM can read.'),
  dict(ref='Lecture 19 · p11',
   main='**Speech is turned into a row of vectors by slicing it in time.** The sound is cut into short slices, and each slice is called a **frame**. Each slice is about 20 milliseconds long.',
   sub=['The slices go through a **speech encoder** (a neural network that was trained on a large amount of audio). One vector comes out for each slice.',
        '**One second of speech becomes 50 vectors.** This is because each slice is about 20 milliseconds long, and 50 slices of that length fill one second. Each slice gives one vector.',
        'The vectors stay in time order. The first slice gives the first vector, and the last slice gives the last vector.'],
   end='So speech is now a row, just like a sentence, and the LLM can read it one vector after another.'),
  dict(ref='Lecture 19 · p12',
   main='**An image is turned into a row of vectors by cutting it into patches.** A **patch** is one small square of the image. A grid cuts the image of an egg in a pan into 16 patches.',
   sub=['The patches are laid out in a row in **reading order** (left to right along the top, then left to right along the next line down). This turns the image into a sequence, like a sentence.',
        'The patches go through a **vision encoder**. One vector comes out for each patch, so 16 patches give 16 vectors.',
        'Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors.'],
   end='So both conversions follow the same steps. The signal is cut into small pieces, the pieces are kept in order, and an encoder gives one vector for each piece.'),
 ],
 questions=[
  q('Why is text easier for an LLM to read than speech or an image?','Text is easier because it is already a row of pieces. Each piece, such as "Now," "crack," "the" or "egg," can become one vector.\n\nSpeech is air pressure changing in time, and an image is a grid of light. Neither one contains words or separate pieces. So both have to be converted into rows of vectors first.'),
  q('How is speech turned into a row of vectors?','Speech is turned into a row of vectors by slicing it in time. First, the sound is cut into short slices called frames, each about 20 milliseconds long. Then the slices go through a speech encoder, which is a neural network trained on a large amount of audio. One vector comes out for each slice, and the vectors stay in time order.'),
  q('Why does one second of speech become 50 vectors?','One second of speech becomes 50 vectors because each slice gives one vector. Each slice is about 20 milliseconds long, and 50 slices of that length fill one second. So one second gives 50 vectors.'),
  q('How is an image turned into a row of vectors?','An image is turned into a row of vectors by cutting it into patches. First, a grid cuts the image into small squares called patches. Then the patches are laid out in a row in reading order, so the image becomes a sequence. Last, a vision encoder gives one vector for each patch.'),
  q('The egg example gives 16 vectors. Why does one image give hundreds of vectors in real systems?','One image gives hundreds of vectors in real systems because real systems use much smaller patches. Their patches are only 14 to 16 pixels. Smaller patches mean more patches for the same image. Each patch gives one vector, so there are hundreds of vectors.'),
  q('What is the similarity between converting speech and converting an image, and what is the difference?','The similarity is that both are cut into small pieces, the pieces are kept in order, and an encoder gives one vector for each piece.\n\nThe difference is what is cut. Speech is cut in time into frames of about 20 milliseconds. An image is cut in space into square patches, which are then placed in reading order.'),
 ]),
dict(id='m3-one-row',tier=NEW,lectures='Lectures 19 and 20',title='One row, three senses: cross-modal dependencies',
 blocks=[
  dict(ref='Lecture 19 · p13',
   main='**Image patches, speech frames and words can all be placed in one row, and the model guesses the hidden piece.** The image patches come first, the speech frames come next, and the words come last. The words are "Now," "crack" and "the," and the word after them is hidden.',
   sub=['The words before the gap still give clues, the same as in a row that holds only text.',
        'Clues now also come from the other senses. A patch that contains an egg helps the model guess the hidden word. The sound of cracking helps too.',
        'A link between two different kinds of signal is called a **cross-modal dependency**.'],
   end='So the game is exactly the same as before. The only new thing is that some of the clues come from other senses.'),
  dict(ref='Lecture 19 · p14',
   main='**"Three cute puppies" is one event given in three forms, and training puts all three in one row.** The first form is an image of three puppies, cut into 18 patches. The second form is the phrase spoken aloud. The third form is the three written words.',
   sub=['The spoken phrase is shown as a **spectrogram** (a display of a sound laid out in time). Time runs from left to right. Higher up means a higher frequency. A darker area means more energy.',
        'Each thin column of the spectrogram is one frame. Each word has its own stretch of time, with "three" first and "puppies" last.',
        'The voice is a speech synthesizer (an MBROLA diphone voice). It is not a recording of a person.'],
   end='So the image, the sound and the words are three views of one event. In training, one piece of the row is hidden, and the model has to guess it.'),
 ],
 questions=[
  q('What is a cross-modal dependency? Give an example.','A cross-modal dependency is a link between two different kinds of signal, in which a piece from one sense helps predict a piece from another sense.\n\nFor example, in "Now crack the ?", an image patch that contains an egg helps the model guess the hidden word. The sound of cracking helps too.'),
  q('When image patches and speech frames are added to the row, what stays the same and what changes?','The game stays the same. The model still guesses the hidden piece from the pieces it can read, and the words before the gap still give clues.\n\nWhat changes is where some of the clues come from. Some clues now come from image patches and speech frames.'),
  q('In the spectrogram of "three cute puppies," what do left to right, height and darkness mean?','Left to right is time, so "three" comes first and "puppies" comes last. Height is frequency, so higher up means a higher frequency. Darkness is energy, so a darker area means more energy. Each thin column is one frame.'),
  q('Why are the image, the spectrogram and the words called three views of one event?','They are called three views of one event because all three describe the same thing, which is three cute puppies. The image gives it as patches, the speech gives it as frames, and the text gives it as words. In training, all three go into one row.'),
 ]),
dict(id='m3-training',tier=NEW,lectures='Lectures 19 and 20',title='The three training examples: hidden word, hidden sound frame, hidden image patch',
 blocks=[
  dict(ref='Lecture 19 · p15',
   main='**In training example 1, the hidden piece is a word, and the image and the sound settle the guess.** The row holds the image, then the sound, then the words "three" and "cute." The word after "cute" is hidden.',
   sub=['With the words alone, the bets are spread out. This is because many endings fit after "three cute," such as "kittens," "puppies" and "babies."',
        'With the image and the sound, the bet piles up on "puppies." This is because the image contains puppies, and the sound contains the spoken word "puppies."',
        'The true word is then revealed, and the model is graded on how much it bet on that word. The model bet 0.85 on "puppies."'],
   end='So the nudge to the weights is small. This is because the model bet a lot on the true word, so the error is small, and a small error moves the weights only a little.'),
  dict(ref='Lecture 19 · p16',
   main='**In training example 2, the hidden piece is a frame of sound, and three clues help the model guess it.** The row is put in a new order, with the image first, then the words, then the sound. This is like teaching the model to speak a sentence it was given. The sound is predicted frame by frame, from left to right.',
   sub=['The frames already heard are the first clue. The voice and the **formants** (frequency regions with strong energy) change smoothly, so the last few frames say a lot about the next one.',
        'The words are the second clue. They say which sound should come next, and here it is the vowel in "pup."',
        'The image is the third clue. It contains puppies, so it backs up the words. It is a weaker clue here.',
        'A frame is a column of numbers. Each number is how much energy there is in one frequency band. The guess is close to the true frame, but it is not exact.'],
   end='So the error is how far each guessed number is from the true number, and that error nudges the weights.'),
  dict(ref='Lecture 19 · p17',
   main='**In training example 3, the hidden piece is a patch of the image, and the biggest error is the colour.** The row is put in a new order again, with the words first, then the sound, then the image. This is like teaching the model to draw what it was told. The patches are predicted in reading order.',
   sub=['The patches already drawn are the first clue. Above the hidden patch is background. To its left are two puppies, so the model has seen what a puppy in this image looks like.',
        'The words are the second clue. "Three" says a third puppy must appear, because only two are drawn. "Puppies" says to expect dog ears.',
        'The sound is the third clue. It carries the same words, so it backs up the text.',
        'The model guesses a blurry puppy ear in the average colour of the first two puppies. The true puppy is dark.'],
   end='So the biggest error is the colour. This is because no clue in the words, the sound or the patches already drawn said the third puppy would be dark. Only systems that also produce images are trained this way.'),
 ],
 questions=[
  q('How do the model\'s bets on the next word change when the image and the sound are added to "three cute"?','With the words alone, the bets are spread out over "kittens," "puppies" and "babies." This is because many endings fit after "three cute."\n\nWith the image and the sound, the bet piles up on "puppies." This is because the image contains puppies, and the sound contains the spoken word "puppies."'),
  q('The model bet 0.85 on "puppies," and the true word is "puppies." Is the nudge to the weights large or small? Why?','The nudge to the weights is small. This is because the model is graded on how much it bet on the true word. It bet 0.85, which is a lot, so the error is small. A small error moves the weights only a little.'),
  q('What would happen to the nudge if the model had bet only a little on "puppies"?','The nudge would be larger. This is because a small bet on the true word is a large error. A larger error moves the weights more, so that the true word gets a bigger bet next time.'),
  q('Name the three clues that help the model predict a hidden sound frame, and say what each one gives.','The first clue is the frames already heard. The voice and the formants change smoothly, so the last few frames say a lot about the next one.\n\nThe second clue is the words. They say which sound should come next, which here is the vowel in "pup."\n\nThe third clue is the image. It contains puppies, so it backs up the words, but it is a weaker clue here.'),
  q('What is the error when the model guesses a sound frame?','The error is how far the guess is from the true frame. A frame is a column of numbers, and each number is how much energy there is in one frequency band. The error is how far apart each guessed number is from the matching true number. That error nudges the weights.'),
  q('In training example 3, why is the colour the biggest error?','The colour is the biggest error because no clue gave the colour of the third puppy. The model guessed a puppy ear in the average colour of the first two puppies. The true puppy is dark. Nothing in the words, the sound or the patches already drawn said the third puppy would be dark.'),
  q('What do the words "three" and "puppies" tell the model about the hidden image patch?','"Three" tells the model that a third puppy must appear, because only two puppies have been drawn so far. "Puppies" tells the model to expect dog ears. So the model guesses a puppy ear for the hidden patch.'),
  q('Are all systems trained to predict image patches?','No. Only systems that also produce images are trained to predict image patches. Systems that only read images usually skip this step. This is because predicting a patch is like teaching the model to draw what it was told.'),
 ]),
dict(id='m3-clues',tier=NEW,lectures='Lectures 19 and 20',title='Every piece can be the hidden one: two kinds of clue',
 blocks=[
  dict(ref='Lecture 19 · p18',
   main='**Any piece of the row can be the hidden one, and each sense gives a clue for it.** The hidden piece can be a word, a sound frame or an image patch.',
   sub=['For a **hidden word**, the words "three cute" call for a plural noun, the sound has just spoken the word, and the image contains puppies.',
        'For a **hidden frame**, the words say which sound comes next, the voice and the formants carry on, and the image backs up which word is being said.',
        'For a **hidden patch**, the word "three" says one more puppy is coming, the sound gives the same words in heard form, and the fur and the background carry on.'],
   end='So a clue from the same sense says how the signal continues, and clues from the other senses say what the thing is. Training on all three senses together helps, because each sense fills gaps that the others leave.'),
 ],
 questions=[
  q('What is the difference between a clue from the same sense as the hidden piece and a clue from another sense?','A clue from the same sense mostly says how the signal continues. Grammar does this for a hidden word, smooth formants do it for a hidden frame, and fur and background do it for a hidden patch.\n\nClues from the other senses mostly say what the thing is. Here they say puppies, three of them.'),
  q('For a hidden sound frame, which clue comes from the same sense, and what does it tell the model?','The clue from the same sense is that the voice and the formants carry on from the frames already heard. It tells the model how the sound continues. The words and the image are the other senses, and they say which word is being said.'),
  q('Why does training on words, sound and images together help?','Training on all three senses together helps because each sense fills gaps that the others leave. A clue from the same sense says how the signal continues. Clues from the other senses say what the thing is. So with all three senses, the model has both kinds of clue for every hidden piece.'),
 ]),
dict(id='m3-talking-back',tier=NEW,lectures='Lectures 19 and 20',title='Talking back, what is new and what stays the same',
 blocks=[
  dict(ref='Lecture 19 · p19',
   main='**The model speaks by predicting codes for sound, and a decoder turns the codes back into sound.** First, sound is compressed into discrete codes (separate numbered units), such as 417, 82 and 903. Each code works like a new word added to the vocabulary.',
   sub=['The model predicts the next code exactly as it predicts the next word. So speaking is the same guessing game again.',
        'A **decoder** then turns the row of predicted codes back into a sound wave that can be heard.'],
   end='So the model gives the codes, and the decoder gives the sound.'),
  dict(ref='Lecture 19 · p19',
   main='**Three things are new when a model is trained on words, sounds and images, and one thing stays the same.** The first new thing is a **shared currency**, in which everything becomes vectors in one row. The second is **data where the senses appear together**. The third is **a schedule that protects what was already learned**.',
   sub=['What stays the same is the learning rule, which is to find the dependencies in the signal.'],
   end='So the model still guesses a hidden piece and nudges its weights. The signal has only become wider, because it now holds words, sounds and images.'),
 ],
 questions=[
  q('How does the model talk back?','The model talks back by predicting codes for sound. First, sound is compressed into discrete codes, and each code works like a new word in the vocabulary. Then the model predicts the next code exactly as it predicts the next word. Last, a decoder turns the codes back into a sound wave.'),
  q('What three things are new when an LLM is trained on words, sounds and images?','The first new thing is a shared currency, in which everything becomes vectors in one row. The second is data where the senses appear together. The third is a schedule that protects what was already learned.'),
  q('What stays the same when the signal holds words, sounds and images?','The learning rule stays the same. The model still finds the dependencies in the signal by guessing a hidden piece and nudging its weights. The signal has only become wider.'),
 ]),
]

# The Module II "Study this first" topics for Lectures 17 and 18, the LLM part that he said is kept for the final.
# Their notes and questions are reused unchanged. A slide that Lecture 19 repeats also names its Lecture 19 page.
CARRIED=['lead-up','llm-sequences','gestalt-cloze','heads-layers','recurrent-dynamical','phonotactics','agentic']
# Blocks marked "Also know" in Module II have no slide of their own. Each is placed beside the slide it belongs with.
ALSO={('lead-up','**Artificial neural networks began'):'Lecture 17 · p2',('lead-up','**GPT works the same way'):'Lecture 17 · p3',
      ('heads-layers',''):'Lecture 18 · p3',('llm-sequences',''):'Lecture 17 · p4 · Lecture 18 · p2',('gestalt-cloze',''):'Lecture 17 · p5 · Lecture 18 · p5',
      ('recurrent-dynamical',''):'Lecture 18 · p4',('agentic',''):'Lecture 17 · p4 · Lecture 18 · p2',
      ('phonotactics','**After pl'):'Lecture 17 · p7 · Lecture 18 · p7',('phonotactics',''):'Lecture 17 · p6 · Lecture 18 · p6'}

def with_lecture19(ref):
    """Lecture 19 pages 2 to 8 are the Lecture 18 slides unchanged."""
    import re
    m=re.search(r'Lecture 18 · p(\d+)',ref)
    return ref+f' · Lecture 19 · p{m.group(1)}' if m and 2<=int(m.group(1))<=8 else ref

def with_lecture20(ref):
    """Lecture 20 pages 2 to 19 are the Lecture 19 slides unchanged, so a block names both pages."""
    import re
    if 'class of Nov 17' in ref or 'Lecture 20' in ref:return ref
    return re.sub(r'Lecture 19 · p(\d+)',lambda m:f'{m.group(0)} · Lecture 20 · p{m.group(1)}',ref)

def carried_topics():
    raw=(ROOT/'modern/essentials.js').read_text();data=json.loads(raw[raw.index('{'):raw.rindex('}')+1])
    old={t['id']:t for t in data['versions']['exam2-v12']['topics']};out=[]
    for tid in CARRIED:
        t=old[tid];blocks=[]
        for b in t['blocks']:
            nb={k:v for k,v in b.items() if k not in('media','ref')}
            if b['ref'].startswith('Also know'):
                ref=next(r for (i,start),r in ALSO.items() if i==tid and b.get('main','').startswith(start))
            else:ref=b['ref']
            nb['ref']=with_lecture20(with_lecture19(ref))
            blocks.append({k:v for k,v in nb.items() if v not in('',[],None) or k=='ref'})
        questions=[dict(source=x['source'],q=x['q'],a=x['a'],**({'img':x['img'],'alt':x.get('alt','')} if x.get('img') else {})) for x in t['questions']]
        repeated=any('Lecture 19' in b['ref'] for b in blocks)
        out.append(dict(id='m3-'+tid,tier=OLD,lectures=t['lectures']+(' · repeated in Lectures 19 and 20' if repeated else ''),title=t['title'],blocks=blocks,questions=questions))
    return out

META={
 'moduleId':'module3','title':'Module III','range':'Lectures 17 to 21',
 'study':{'title':'Study this first · Module III',
  'lead':'If you study only one page of Module III, study this one. It covers the LLM part of the course in order. Lectures 17 and 18 come first, because he said the LLM part is kept for the final. Lecture 19, the first lecture after Exam 2, comes next. Lecture 20 uses the same slides as Lecture 19, so each of those slides is taught once and names both lectures. Lecture 21, on the voice assistant Moshi, comes last. Each topic has what to know, the slide beside the notes, and questions with their answers.',
  'askLead':'Questions on Lectures 17 to 21 in the way he asks them, with answers. His own Lab 9 questions and his two Final Review questions on Lecture 21 are marked. The questions marked Predicted are written from the slides. They are predictions, not confirmed exam questions.',
  'focusLabel':'Module III focus (predicted questions, with answers)'},
 'scope':{'label':'On the final',
  'covers':'Module III is the LLM part of the course. It holds Lectures 17 and 18, which also stay in Module II, and Lecture 19 from November 17, the first lecture after Exam 2. It also holds Lecture 20, which repeats the Lecture 19 slides, and Lecture 21, on the voice assistant Moshi. The final exam is cumulative, so Modules I and II come back too.',
  'final':'',
  'evidence':'On November 10 he said the review and homework questions go up to right before LLMs, and that the LLM part is kept for the final. That part is Lectures 17 and 18. Lecture 19 repeats seven Lecture 18 slides and then adds eleven new slides on training an LLM with words, sounds and images. Lecture 20 is the same deck with a new last line on its title slide, LLMs to Multimodal Systems. Lecture 21 has sixteen new slides on Moshi, a voice assistant that listens and speaks at the same time. His Final Review sheet asks two questions on Lecture 21, which are what a duplex conversation system is and what makes one difficult to build. Every other question on the new slides is marked Predicted. They are predictions, not confirmed exam questions.'},
 'flags':[
  'Lecture 20 has the same slides as Lecture 19. Only its title slide differs, and that slide still says Lecture 19. The notes for those slides are shown once and name both lectures. Lecture 20 has its own quiz of 50 questions, which are different from the Lecture 19 questions.',
  'The notes for Lecture 21 are written from the slides and their speaker notes. His Final Review gives no answers, so the answers to his two questions here are written from the slides and from what he said in class on December 1.',
  'The Lecture 21 slides name the fourth part of Moshi in two ways, Two LLMs and Two transformers, and name the Temporal Transformer and the Depth Transformer. No slide explains what they do, so these notes do not explain it either.',
  'One Lecture 21 slide says the conversation is 17 tokens every 80 milliseconds and does not break that number down. These notes repeat it as given.',
  'The last Lecture 21 slide holds only a web link to a voice demo. It is kept in the lecture and has no notes.',
  'The notes for Lectures 17 and 18 are the same notes as on the Module II study page, shown here again and not rewritten.',
  'On November 17 he said the final exam is cumulative, with material from all three exams, and that at least half of it will be the new LLM material. He called the basic structure of an LLM, which is heads and layers, exam questions.',
  'He also said that agentic systems are not being covered in this course, although he described how they work. They are kept here because the slides teach them.',
  'Class and lab are unofficially canceled the week of November 24. There will be a TA review in lab on the Monday after Thanksgiving and a recorded review from him, and the Tuesday and Thursday after Thanksgiving are new lectures.',
  'The first two Study this first versions are written from the slides and their speaker notes. The version marked v2 adds what he said in class to each topic, from the classes of November 17, November 19 and December 1, and keeps everything else the same.',
  'On December 1 he said what he can and cannot ask about Moshi. He can ask about the idea of compression, which is a lot of information turned into far fewer tokens and then decoded, and about the speech being cut into many small pieces per second. He said he will not ask whether a slice is 80 or 70 milliseconds, or 24,000 against another number. He said the name Helium and its number of weights do not need to be remembered. What needs to be remembered about training is that the system is trained on language by itself, on speech by itself, and then on speech and language together.',
  'On November 19 the class was about why an LLM needs so many weights, phonotactics, and training a very small LLM on letters. He said the seed in that program does not need to be known for the exam. He said the voiced and voiceless pairs from the first week, such as b and p, still have to be known for the final.',
  'On December 1 he said the exam questions will not be exactly the review questions. They are related to the review and depend on understanding it. The full review is in class on Thursday, December 3.',
  'The speech in the three cute puppies example was made with a speech synthesizer (an MBROLA diphone voice). It is not a recording of a person.',
  'The slides call the visual input the picture. These notes say image and image patch.',
  'The last slide lists a schedule that protects what was already learned, and it does not explain the schedule. These notes repeat the item and add nothing from outside the slides.'],
 'versions':[
  {'key':'module3-v1','label':'Module III · Study this first (Lectures 17–21, notes with the slides beside them)','overlay':False,'notes':True},
  {'key':'module3-v2','label':'Module III · Study this first (Lectures 17–21, with a My notes box under each block)','overlay':True,'notes':True},
  {'key':'module3-v3','label':'Module III · Study this first · v2 (Lectures 17–21, with what he said in class added)','overlay':True,'notes':True,'add':'class_nov17.json'}],
 'bytopic':{'title':'Notes by topic · Lectures 17–21','lead':'Each topic brings together every slide that teaches it, from Lectures 17 to 21, said once. Read the notes with their slide beside them, then answer the questions.'},
}

CLASS_BLOCKS={  # topic -> [(Lecture 19 page, block number in lecture19_transcript.NOTES[page])]
 'm3-lead-up':[(2,0)],'m3-llm-sequences':[(5,0),(5,1),(5,2),(2,2)],'m3-heads-layers':[(3,0)],'m3-recurrent-dynamical':[(4,0)],'m3-agentic':[(2,1)],
 'm3-hidden-word':[(9,0)],'m3-conversion':[(10,0)],'m3-one-row':[(13,0),(14,0)],'m3-training':[(15,0),(16,0),(17,0)],'m3-clues':[(18,0)],'m3-talking-back':[(19,0)]}
C='From class, Nov 17'
# The classes of November 19 (Lecture 20) and December 1 (Lecture 21): every NOTES block of the page is added to the topic.
CLASS_PAGES={  # topic -> [(lecture, page)]
 'm3-phonotactics':[(20,6),(20,7),(20,8)],'m3-one-row':[(20,13)],
 'm3-duplex':[(21,2),(21,3),(21,4)],'m3-relay':[(21,5),(21,6)],'m3-moshi':[(21,7),(21,8)],'m3-mimi':[(21,9),(21,10),(21,11)],
 'm3-two-streams':[(21,12),(21,13)],'m3-inner-monologue':[(21,14),(21,15)],'m3-moshi-training':[(21,16),(21,17),(21,18)]}
CLASS_DATE={20:'Nov 19',21:'Dec 1'}
C19='From class, Nov 19';C21='From class, Dec 1'
def cq(source,question,answer):return dict(source=source,q=question,a=answer)
CLASS_QUESTIONS_MORE={
 'm3-one-row':[
  cq(C19,"Why does an LLM need so many W's?","An LLM needs so many W's because there is so much correlation between the different parts of a signal. A correlation is a relationship in which one part goes with another part. In a sentence, \"bark\" goes with \"dogs,\" and \"barks\" goes with \"dog,\" even when many words come between them. In an image, the yellow pixels in the middle go with the white pixels around them, and that relationship is what makes it an egg. The LLM has to learn all of these relationships, so it needs a very large number of W's."),
  cq(C19,'What is the difference between a correlation within one sense and a correlation across senses? Use the egg example.','A correlation within one sense is a relationship between parts of the same kind of signal. In the image of an egg, the yellow pixels go with the white pixels around them.\n\nA correlation across senses is a relationship between parts of different kinds of signal. The sounds of the spoken word \"egg\" go with the yellow and white pixels in the image, and with the written word. A multimodal LLM has to learn both kinds, so it needs even more W\'s.')],
 'm3-phonotactics':[
  cq(C19,'Give an actual word of English, a possible word that is not a word, and an impossible word.','An actual word is \"flat.\" A possible word that is not a word is \"flam.\" It sounds like English, but it happens not to be a word. An impossible word is \"lfat,\" because l followed by f cannot start an English word.'),
  cq(C19,'Why is \"desb\" impossible in English but \"desp\" possible?','\"Desb\" is impossible because s followed by b is not a possible sequence in English. \"Desp\" is possible because s followed by p is a possible sequence. The sound p is the voiceless partner of b. Both are stops made at the lips, and b has voicing while p does not. So changing b to p turns an impossible word into a possible one.'),
  cq(C19,'Why was a small LLM trained on letters, and not on words, speech or images?','It was trained on letters because letters make a small enough problem. English has only about 26 letters, compared with about 30,000 words, and the possible sequences are well known. Training an LLM on language, speech or images takes weeks and a great deal of money, energy and water. A small LLM can learn the letter sequences of English within a few minutes.'),
  cq(C19,'The small LLM first produces words that do not look like English. Why, and what changes?','At first it produces un-English words because it starts with random W\'s, so it knows nothing about which letters can follow which. After each wrong guess, the W\'s are changed so that the true next letter becomes more likely. After many rounds of learning, its words become English-like. Consonants and vowels alternate, and the consonants that sit together are in a legal order.'),
  cq(C19,'The small LLM produces \"m\" and then predicts \"x,\" but the training word is \"mammal.\" What happens to the W\'s?','The W\'s are changed so that \"a\" becomes more likely after \"m.\" This is because the true next letter in \"mammal\" is \"a,\" and the model predicted \"x.\" The next time the model sees \"m,\" it is more likely to produce \"a\" than \"x.\"'),
  cq(C19,'The small LLM has 3 layers and 4 heads in each layer. How many heads does it have, and which work at the same time?','It has 12 heads, because 3 layers with 4 heads in each layer makes 12. The 4 heads inside one layer work at the same time. The 3 layers work one after another.')],
 'm3-duplex':[
  cq(C21,'Why is Moshi called a duplex conversation system?','Moshi is called a duplex conversation system because it is full-duplex. Both directions are open all the time, so both speakers can speak over each other. The speaking and the hearing can happen at the same time.'),
  cq(C21,'What is the difference between language and speech in a conversation?','Language is which words are used. Speech is how the words are pronounced. A conversation is a sequence of both at the same time, so a conversation system has to learn both.'),
  cq(C21,'Why does the very short gap between turns make a conversation system hard to build?','The gap makes it hard because the system has very little time. When there is a gap between two speakers, it is only about one fifth of a second. In that time the system has to hear, work out a reply and start to speak, and an LLM has to do a very large number of inner products to do that. It would be much easier to hear the person out, process what was said, and then respond.'),
  cq(C21,'How can a person tell that a caller is an AI system and not a human?','A person can tell from the lag. The speech and the language of AI systems are now very good. But if the time between the end of one turn and the start of the reply is too long, the caller does not sound like a person, because people answer within about one fifth of a second.')],
 'm3-relay':[
  cq(C21,'Why can the relay not answer within one fifth of a second?','The relay cannot answer that fast because its four systems work one after another. It listens, then it thinks, and then it produces speech, and each system waits for the one before it. So the gap ends up being a second or more.')],
 'm3-mimi':[
  cq(C21,'What is a token?','A token is a possible input to an LLM. Each X vector at the bottom of an LLM is a token. For text, a token stands for something like a word. For sound, Mimi makes the tokens from the speech signal.'),
  cq(C21,'What does Mimi do, in terms of compression?','Mimi compresses speech. Compression means that a lot of information is turned into far fewer pieces of information, which can then be used to get the original back. The encoder turns 24,000 numbers per second into 100 tokens per second. The decoder turns the tokens back into the speech. So the tokens are a code for the speech signal that keeps what matters and leaves out what does not.'),
  cq(C21,'Why must the encoder and the decoder work for any speaker saying anything?','They must work for any speaker because that is what forces them to learn the regularity of speech. Handing one signal straight back would be easy. To compress and rebuild the speech of many speakers saying many things, the two networks have to learn what matters in speech, such as who is speaking and which words are said.'),
  cq(C21,'What is the similarity between a cell phone and Mimi, and what is the difference?','The similarity is that both use an encoder and a decoder. A cell phone does not send the whole sound. It codes the speech into very few numbers, sends them, and the other phone decodes them.\n\nThe difference is meaning. The coding in a phone has nothing to do with meaning, so it cannot hold a conversation. Moshi uses the tokens from Mimi together with meaningful text.'),
  cq(C21,'Why does Mimi cut speech into many small pieces per second?','Mimi cuts speech into many small pieces because speech changes very fast. A speaker produces many speech sounds in one second. So the system has to work at a small timescale to capture how the speech changes in time.')],
 'm3-two-streams':[
  cq(C21,'When is it natural to say \"mm-hm\" while another person is talking?','It is natural toward the middle of what the other person is saying. At the very beginning it sounds like rushing the speaker. At the very end it is also odd. Moshi learns this timing from real conversations.'),
  cq(C21,'When is silence appropriate in a conversation?','Silence is appropriate while letting a person finish what they are saying, apart from a short \"mm-hm.\" Silence between one person\'s turn and the next is also fine, but it has to be very short, about one fifth of a second. So silence is a part of natural conversation that the system has to learn.')],
 'm3-inner-monologue':[
  cq(C21,'What three kinds of regularity does a voice assistant have to learn?','It has to learn the regularities in speech, the regularities in language, and the regularities of the correspondence between speech and language. The correspondence is how a few text tokens line up with many sound tokens. For example, \"how are you\" is 3 or 4 text tokens and about 100 sound tokens.'),
  cq(C21,'Does one word always last for the same number of sound tokens?','No. A longer word lasts for more sound tokens, and a very brief word such as \"are\" can last for one. It also depends on the person, because one person may say \"hello\" in a second and another in half a second. The system learns these correspondences.')],
 'm3-moshi-training':[
  cq(C21,'What kinds of data is Moshi trained on, and in what order?','Moshi is trained on language by itself, then on speech by itself, and then on speech and language together. It needs all three because it has to learn the regularities in language, in speech, and in how the two line up. At every step the job is the same, which is to predict the next tokens.'),
  cq(C21,'Is the timing of a conversation programmed into Moshi?','No. Nobody wrote rules for when to speak or when to pause. Moshi learns the timing from natural conversations with SGD. Nothing else is involved than inner products, SGD with backpropagation, and the structure of an LLM.')],
}
CLASS_QUESTIONS={
 'm3-lead-up':[
  dict(source=C,q='What word follows "The wolves that run around Catalina Island ___," is or are? Why?',a='The word is "are." This is because the verb agrees with its subject, and the subject is "wolves," which is plural. The verb agrees with "wolves" no matter how many words come between them. So knowing English includes knowing relationships between words that are far apart.'),
  dict(source=C,q='A neural network makes a static decision. Why is that not enough for language and speech?',a='It is not enough because language and speech flow in time. A neural network is given one input and makes one decision about it. In language, one word comes after another, and a word can depend on a word far back in the sentence. So a system for language has to work on a sequence that is extended in time.')],
 'm3-agentic':[
  dict(source=C,q='In the agentic system he described, what is the job of each LLM?',a='The first LLM writes an outline, and it is told not to answer the question. The second LLM writes a first draft from the outline. The third LLM criticizes the draft, looking for spelling errors, grammar errors and flaws.\n\nThe draft can go back and forth between the critic and the writer, usually up to a limit of 3 or 4 rounds. Then a final LLM writes the answer.'),
  dict(source=C,q='Why did hallucination drop once LLMs were set up to talk to each other?',a='Hallucination dropped because one LLM checks the work of another. A hallucination is an answer that sounds right but is made up, such as a reference that does not exist. The critic LLM can search the web to check that a reference really exists. So made-up claims are caught before the final answer is written. Hallucination has not completely gone away.')],
 'm3-llm-sequences':[
  dict(source=C,q='An LLM starts with random W\'s. What happens after it predicts an impossible next word?',a='Its W\'s change so that the prediction becomes more like the actual next word. For example, after "The cat that the dog chased ran up the old tree and sat on the," the actual word might be "mat." If the model predicts an impossible word, the W\'s are changed toward "mat." This is repeated millions and billions of times, until the model has the same grasp of English that a speaker has.'),
  dict(source=C,q='The same LLM design works for text, speech, images and proteins. What changes, and what stays the same?',a='What changes is what the vectors stand for. They can stand for words, small pieces of a spectrogram, patches of an image or the amino acids of a protein.\n\nWhat stays the same is the technology. The layers, the heads and the task of predicting the next item are the same in every case.'),
  dict(source=C,q='What is the difference between the verticalist view and the horizontal view of cognition? Which one does the success of LLMs support?',a='The verticalist view says that vision, hearing and language are separate skills, and each has its own part of the brain. The horizontal view says that the same computations are used in every skill.\n\nThe success of LLMs supports the horizontal view. This is because one technology of layers with heads solved language, speech, vision and protein folding.')],
 'm3-one-row':[
  dict(source=C,q='Why can the guessing game be played across modalities?',a='It can be played across modalities because the same technology is used for speech, for vision and for text. Each one is a sequence of vectors. So the image patches, the speech frames and the text vectors can be placed in one sequence, and the model can predict the next word from all of them.'),
  dict(source=C,q='In a multimodal system, what are the W\'s about?',a='The W\'s are about how the modalities relate to each other. They are no longer only about text, only about speech or only about vision. For example, they are about how the image patches of an egg relate to the speech about eggs, and how both relate to the words. After enough training, the W\'s are truly multimodal.')],
 'm3-training':[
  dict(source=C,q='What are the three ways to train a system on one post that has an image, speech and words?',a='The first way gives the system a few of the words, all of the speech and all of the image patches, and asks for the next text word.\n\nThe second way gives it the patches, the words and half of the speech, and asks for the next bit of speech.\n\nThe third way gives it the words, all of the speech and some of the patches, and asks for the next patch.'),
  dict(source=C,q='The image has two puppies so far. Why is a third puppy the most likely next patch, and not a kennel or a person?',a='A third puppy is the most likely because the words and the speech both say "three puppies." From two dogs in the image alone, the next patch could be a kennel, a person or the sun in the background. But the other modalities spell out what is in the image. So the probability of a kennel or a person is very low, and the probability of a third puppy is the highest.')],
 'm3-clues':[
  dict(source=C,q='What does it mean that W\'s are knowledge in a multimodal system?',a='It means that what the system knows is stored in its W\'s. In a multimodal system, the same post is used to train in every direction, such as from speech and vision to text, and from text and vision to speech. So the knowledge in the W\'s is about the bond between several skills, which are speaking, hearing and seeing.')],
}

def class_additions():
    sys.path.insert(0,str(HERE.parent))
    import lecture19_transcript as T
    out={}
    for tid,refs in CLASS_BLOCKS.items():
        blocks=[]
        for page,i in refs:
            b=T.NOTES[page][i];blocks.append(dict(ref=f'Lecture 19 · p{page} · class of Nov 17',main=b[0],sub=list(b[1:])))
        out[tid]=dict(blocks=blocks,questions=CLASS_QUESTIONS.get(tid,[]))
    import importlib
    for tid,pages in CLASS_PAGES.items():
        entry=out.setdefault(tid,dict(blocks=[],questions=[]))
        for lecture,page in pages:
            for b in importlib.import_module(f'lecture{lecture}_transcript').NOTES.get(page,[]):
                entry['blocks'].append(dict(ref=f'Lecture {lecture} · p{page} · class of {CLASS_DATE[lecture]}',main=b[0],sub=list(b[1:])))
        entry['questions']=entry['questions']+CLASS_QUESTIONS_MORE.get(tid,[])
    return out

if __name__=='__main__':
    carried=carried_topics()
    for t in TOPICS:
        for b in t['blocks']:b['ref']=with_lecture20(b['ref'])
    new_items=[];his_items=[];old_items=[];final_items=[];moshi_items=[]
    for t in TOPICS21:
        ids=[]
        for x in t['questions']:
            if x['source']=='Final Review':final_items.append(dict(number=x['number'],question=x['q'],answer=x['a']));ids.append(f"final-{x['number']}")
            else:moshi_items.append(dict(number=len(moshi_items)+1,question=x['q'],answer=x['a']));ids.append(f'moshi-{len(moshi_items)}')
        t['questions']=ids
    for topics in (carried,TOPICS):
        for t in topics:
            ids=[]
            for x in t['questions']:
                # His own questions (Lab 9 and the Lecture 18 exam cue) are kept apart from predictions.
                bucket,prefix=(new_items,'new') if topics is TOPICS else (old_items,'kept') if x['source']=='Predicted' else (his_items,'his')
                bucket.append(dict(number=len(bucket)+1,question=x['q'],answer=x['a'],**({'img':x['img'],'alt':x.get('alt','')} if x.get('img') else {})));ids.append(f'{prefix}-{len(bucket)}')
            t['questions']=ids
    final_items=sorted(final_items+[dict(x) for x in FINAL],key=lambda x:x['number']);assert [x['number'] for x in final_items]==list(range(1,34))
    exam={'review':{'title':'Final exam review guide · Module III',
      'lead':'Every question on Lectures 17 to 21 with its answer, written in plain steps, the answer first and then the reason.',
      'note':'All 33 questions of his Final Review sheet and the 45 questions of the Final review lab are in this guide. The lab answers are from the TA answer key. Each question also appears under the notes of the slide it belongs to, in the lecture collections of all three modules. The questions on the new Lecture 19 slides, which Lecture 20 repeats, are predictions written from the slides. The questions on Lectures 17 and 18 are the ones from the Module II study page, including his Lab 9 questions.',
      'sets':[
       {'id':'final','title':f'His Final Review sheet · all {len(final_items)} questions','about':'Every question on his Final Review sheet, in his wording and in his order, with his figures. The sheet covers the whole course, so questions 1 to 14 and 20 to 26 and 29 to 33 are on material from Modules I and II. The answers here are written from the course material and checked against the TA answer key of the Final review lab, and they agree with the answers already in the studio where he repeats a question from Exam 1 or the Exam 2 review. They were then checked against the answer key for his Final Review sheet, and his example words and drawings were added. On December 1 he said the exam questions will not be exactly these questions.','prefix':'Final Review','items':final_items},
       {'id':'lab','title':f'Final review lab · {len(LAB)} questions with the TA answer key','about':'The questions from the Final review lab of November 30, in its four parts, which are phonetics, fixed-fixed and fixed-free systems, algorithms and neural networks, and neural networks to LLMs to agents. The answers are the ones in the TA answer key, written as full sentences. Three lab questions are the same as Final Review questions 13, 15 and 16, so they are not repeated here.','prefix':'Review lab','items':[dict(number=x['number'],question=x['question'],answer=x['answer'],**({'img':x['img'],'alt':x.get('alt','')} if x.get('img') else {})) for x in LAB]},
       {'id':'his','title':f'Lectures 17 and 18 · {len(his_items)} of his questions','about':'His Lab 9 questions and the heads question he said is on the exam. On November 10 he said the LLM part is kept for the final.','prefix':'His question','items':his_items},
       {'id':'kept','title':f'Lectures 17 and 18 · {len(old_items)} predicted questions','about':'Predicted questions from the Module II study page for Lectures 17 and 18.','prefix':'Predicted (Lectures 17–18)','items':old_items},
       {'id':'new','title':f'Lectures 19 and 20 · new slides · {len(new_items)} predicted questions','about':'Written from pages 9 to 19 of Lectures 19 and 20 in the way he asks questions. These are predictions, not confirmed exam questions.','prefix':'Predicted (Lectures 19–20)','items':new_items},
       {'id':'moshi','title':f'Lecture 21 · {len(moshi_items)} predicted questions','about':'Written from the Lecture 21 slides in the way he asks questions. These are predictions, not confirmed exam questions.','prefix':'Predicted (Lecture 21)','items':moshi_items}]}}
    dump=lambda name,value:(HERE/name).write_text(json.dumps(value,ensure_ascii=False,indent=1)+'\n')
    dump('topics_1.json',carried);dump('topics_2.json',TOPICS);dump('topics_3.json',TOPICS21);dump('class_nov17.json',class_additions());dump('exam.json',exam);dump('meta.json',META)
    print('Module III inputs written:',len(TOPICS21),'Lecture 21 topics,',len(TOPICS),'new topics,',len(carried),'repeated topics,',len(new_items),'+',len(his_items),'+',len(old_items),'questions')
