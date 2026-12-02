"""Add Lecture 21 (Module III) to the modern workspace without rebuilding earlier lectures.

The modern editions were assembled once for Lectures 01 to 18 and several are locked by
hash. Lectures 19 and 20 were then added as separate layers. This script inserts only a
`lecture21` collection into each modern/transcripts-*.json file and appends the Lecture 21
concepts, questions and summaries to modern/content.js. Every earlier lecture, and every
Lecture 19 and Lecture 20 entry, stays as it was (check with authoring/check_additive.py).

Lecture 21 reuses no earlier slide. Pages 2 to 17 are written here or in the files named
below. Pages 1 (title) and 18 (a web link only) have no teaching.

Run: python3 ling285/authoring/lecture21_modern.py
"""
from copy import deepcopy
from pathlib import Path
import hashlib,json,re,sys
A=Path(__file__).resolve().parent;ROOT=A.parent;OUT=ROOT/'modern'
sys.path.insert(0,str(A))
import lecture21_editions as E
import lecture21_practice as P
from check_v9 import parse
NEW=list(range(2,18));KEY='lecture21'

# Concept text for the five concept-based editions (Professor, B, C, Version 23, Version 20).
CONCEPTS={
'three-ideas':dict(page=2,
 opening='**A voice assistant is built from three ideas about LLMs**, and none of the three is new. LLMs learn the regularity of sequences, an LLM is many neural networks working together, and those networks are trained by SGD.',
 mechanism='Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.',
 consequence='A voice assistant is a group of LLMs put together to converse with humans. The three ideas stay the same, and the only new thing is the kind of sequence.',
 plain='An LLM learns what tends to come next in a sequence. It is made of many neural networks that each do a small part of the job, and SGD trains them with a small correction repeated a very great number of times.',
 natural='**Three familiar ideas are enough to build a voice assistant**. An LLM learns what tends to come next, it is many neural networks working together, and SGD trains it by small repeated corrections.',
 questions=['Why can a voice assistant be built from the same ideas as a text LLM?','Describe in your own words what it means for an LLM to learn the regularity of a sequence.'],
 answers=['A voice assistant can be built from the same ideas because it is a group of LLMs put together to converse with humans. **The only new thing is the kind of sequence the LLMs learn**.',
          'Learning the regularity of a sequence is learning what tends to come next, given what has come so far. **The LLM goes by what is already in the sequence to predict what follows**.']),
'real-talk':dict(page=3,
 opening='**People in a conversation do not take tidy turns**. Ana speaks three times and Ben speaks twice, and their speech overlaps in two places.',
 mechanism='Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.',
 consequence='A conversation is therefore two streams of sound running side by side. A **stream** is one continuous run of sound over time, and each person has one.',
 plain='Ana talks and Ben talks, but they do not wait neatly for each other. Ben says “mm-hm” while Ana is speaking and starts talking before she has finished, so their voices overlap.',
 natural='**Real conversation is two streams of sound, side by side**. Ben says “mm-hm” inside Ana’s turn and starts before she has finished, and the gap between turns is only about 0.2 seconds on average.',
 questions=['Why is a conversation two streams of sound and not one speaker after another?','Describe in your own words how people really take turns in a conversation.'],
 answers=['A conversation is two streams of sound because both people can make sound at the same time. **Ben says “mm-hm” while Ana is talking and starts before she has finished**, so the two voices run side by side.',
          'People do not take clean turns. **The gap between turns is only about 0.2 seconds on average, and often there is no gap at all**, because one person can start before the other has finished or say “mm-hm” while listening.']),
'duplex':dict(page=4,
 opening='**Duplex** is an old word from telephone engineering for a line that carries sound in two directions. **In half-duplex only one direction is open at a time, and in full-duplex both directions are open all the time**.',
 mechanism='A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.',
 consequence='A duplex conversation system keeps both directions open all the time, so it is never not listening and never not producing something. Silence counts as something it produces.',
 plain='On a walkie-talkie only one person can talk at a time, and the other waits for “over.” On a telephone both people can talk and listen at once, and a duplex conversation system works like the telephone.',
 natural='**Half-duplex opens one direction at a time, and full-duplex opens both all the time**. The walkie-talkie makes each person wait for “over,” while the telephone lets both talk and hear at once.',
 questions=['What is a similarity and a difference between half-duplex and full-duplex?','What is a Duplex Conversation System?'],
 answers=['Both carry sound in two directions between two sides. **Half-duplex opens one direction at a time, while full-duplex keeps both directions open all the time**, so only full-duplex lets both sides talk and hear at once.',
          'A duplex conversation system is a system in which both directions are open all the time. **It is never not listening and never not producing something**, and silence counts as something it produces.']),
'relay':dict(page=5,
 opening='**Before 2024, a voice assistant was a relay of four systems**. A **relay** is a chain in which each system does its job and then passes the result to the next, like runners passing a baton.',
 mechanism='**Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.',
 consequence='Each system waits for the one before it to finish. The text LLM is the only part that reasons, and what reaches it is text.',
 plain='Four separate systems work one after another. The first decides that the person has stopped talking, the second turns the speech into text, the third is a text LLM that writes a reply, and the fourth turns the reply into speech.',
 natural='**Four systems pass the conversation along like a baton**. Voice activity detection waits for the person to stop, speech recognition writes the speech as text, a text LLM replies, and speech synthesis speaks the reply.',
 questions=['Describe in your own words how the older voice assistant produces a spoken reply.','Why does nothing else in the relay start until the person has stopped talking?'],
 answers=['The older voice assistant produces a spoken reply by passing the work through four systems in order. **Voice activity detection decides the person has stopped, speech recognition turns the speech into text, a text LLM writes a reply, and speech synthesis turns the reply into speech**.',
          'Nothing else starts because each system waits for the one before it to finish. **The first system is voice activity detection, and its job is to decide whether the person has stopped talking**, so the other three systems wait for that decision.']),
'relay-loss':dict(page=6,
 opening='**The relay loses time, tone and overlap**. Each loss comes from passing speech through four separate systems with text in the middle.',
 mechanism='Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.',
 consequence='The relay also needs clean turns because it has to know whose turn it is. It cannot say “mm-hm” and it cannot be interrupted gracefully, so it cannot overlap the way people do.',
 plain='The relay is slow because four delays add up to seconds. It also drops everything that is not a word, such as a sigh or a laugh, and it cannot deal with two voices at once.',
 natural='**Passing speech through four systems costs time, tone and overlap**. The delays add up to seconds, the text keeps only the words, and the relay needs clean turns that real conversation does not have.',
 questions=['Why does the relay lose the tone of a voice?','What happens if a person says “mm-hm” or cuts in while a relay system is working?'],
 answers=['The relay loses the tone of a voice because it turns the speech into text. **Text carries the words only**, so a sigh, a laugh or a worried voice is gone.',
          'The relay cannot deal with it gracefully. This is because the relay needs clean turns and has to know whose turn it is. **Overlap is lost, so the relay cannot say “mm-hm” and cannot be interrupted gracefully**.']),
'moshi-one-model':dict(page=7,
 opening='**Moshi is one model with sound going in and sound coming out**. It takes the place of the four systems of the relay, and the hearing and the speaking both happen all the time.',
 mechanism='A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence.',
 consequence='What Moshi hears is sound and what Moshi says is sound, so the speech does not have to become text in between. Moshi was made by Kyutai, a research lab in Paris, and was released openly in 2024 (Défossez et al. 2024).',
 plain='Moshi does not pass speech through four systems. It is one model that takes sound in and gives sound out, and it learns the regularity of a conversation with both voices in it.',
 natural='**A conversation is a sequence, so one LLM can learn it directly in sound**. Moshi takes in what it hears and gives out what it says, with both voices in the same sequence.',
 questions=['What is a similarity and a difference between the relay and Moshi?','Why can one LLM learn a conversation?'],
 answers=['Both take in a person’s speech and answer in speech. **The relay passes the speech through four separate systems with text in the middle, while Moshi is one model with sound in and sound out**, so Moshi learns the conversation directly in sound.',
          'One LLM can learn a conversation because a conversation is a sequence. **LLMs learn the regularity of sequences**, so an LLM can learn what tends to come next when both voices are in the sequence.']),
'four-parts':dict(page=8,
 opening='**Moshi has four parts, and each part answers one question**. The parts are Mimi, the two streams, the inner monologue and the two LLMs.',
 mechanism='Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible.',
 consequence='The two LLMs, which are also called the two transformers, answer how Moshi can be fast enough. Each question is a difficulty that had to be solved before one model could hold a conversation in sound.',
 plain='Each part of Moshi is there to answer one question. Mimi turns sound into tokens, the two streams let Moshi listen and speak at once, the inner monologue keeps its words sensible, and the two LLMs make it fast enough.',
 natural='**Each of Moshi’s four parts exists because of one question**. The questions are how sound becomes tokens, how to listen and speak at once, how to keep the words sensible, and how to be fast enough.',
 questions=['Why does Moshi need four parts?','Describe in your own words what part four of Moshi is for.'],
 answers=['Moshi needs four parts because four questions had to be answered. **Sound has to become tokens, the model has to listen and speak at once, its words have to stay sensible, and it has to be fast enough**.',
          'Part four answers how Moshi can be fast enough. **Its answer is two LLMs, which are also called the two transformers**, and they are named the Temporal Transformer and the Depth Transformer.']),
'sound-not-tokens':dict(page=9,
 opening='**Sound does not come as tokens, and an LLM learns sequences of tokens**. A token is one symbol taken from a fixed list.',
 mechanism='Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols.',
 consequence='An LLM wants a few symbols per second, each one taken from a fixed list. So the first job is to turn sound into tokens, and something has to stand between the microphone and the LLM.',
 plain='Words are already symbols from a fixed list, so text is ready for an LLM. Sound is 24,000 numbers every second with no list behind them, so it has to be turned into tokens first.',
 natural='**Text arrives as tokens for free, and sound does not**. A microphone gives 24,000 numbers every second, while an LLM wants a few symbols per second from a fixed list.',
 questions=['What is a similarity and a difference between text and sound as input for an LLM?','Why is turning sound into tokens the first job?'],
 answers=['Both text and sound can hold the same words. **Text is already symbols taken from a fixed list, while sound is 24,000 numbers every second with no list and no symbols**, so only sound has to be turned into tokens first.',
          'Turning sound into tokens is the first job because an LLM learns sequences of symbols. **Sound gives 24,000 numbers every second and none of them comes from a fixed list**, so the LLM cannot learn from sound until it becomes tokens.']),
'mimi':dict(page=10,
 opening='**Mimi turns sound into tokens and turns tokens back into sound**. It is two neural networks with a narrow gate between them, and only tokens may pass through the gate.',
 mechanism='The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.',
 consequence='Only tokens pass the gate, so the tokens must carry everything that matters about the sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second.',
 plain='Mimi is Moshi’s ear and mouth. Its encoder listens and turns sound into tokens, and its decoder turns tokens back into sound, so the tokens have to hold everything that matters about the sound.',
 natural='**Mimi sends sound through a narrow gate that only tokens may pass**. The encoder listens, the decoder speaks, and SGD trains both so that the sound coming out is like the sound going in.',
 questions=['Why must Mimi’s tokens carry everything that matters about the sound?','What is a similarity and a difference between Mimi’s encoder and decoder?'],
 answers=['The tokens must carry everything that matters because only tokens may pass from the encoder to the decoder. **The sound that comes out has to sound like the sound that went in**, so the decoder has to rebuild the sound from the tokens alone.',
          'Both are neural networks, and SGD trains both with the same main goal. **The encoder turns sound into tokens, while the decoder turns tokens back into sound**, so the encoder is the ear and the decoder is the mouth.']),
'hundred-tokens':dict(page=11,
 opening='**After Mimi, one second of speech is 100 tokens**. Before Mimi, the same second was 24,000 numbers.',
 mechanism='One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second.',
 consequence='Speech is now a sequence of tokens, each from a fixed list, so an LLM can begin to learn its regularity. From here on the LLM never touches raw sound and only reads and writes Mimi’s tokens.',
 plain='Mimi cuts each second into 12.5 slices and gives 8 tokens for each slice. That makes 100 tokens for one second of speech, in place of 24,000 numbers.',
 natural='**Mimi brings one second of speech down from 24,000 numbers to 100 tokens**. Each of the 12.5 slices gives 8 tokens, and each token comes from a fixed list.',
 questions=['Why does one second of speech become 100 tokens?','What happens to the LLM’s input once Mimi has turned speech into tokens?'],
 answers=['One second of speech becomes 100 tokens because Mimi cuts it into slices of 80 milliseconds and gives 8 tokens for each slice. A second holds 12.5 slices of that length. **So 12.5 slices times 8 tokens is 100 tokens per second**.',
          'The LLM’s input becomes a sequence of tokens, each from a fixed list. **The LLM never touches raw sound and only reads and writes Mimi’s tokens**, so it can begin to learn the regularity of speech.']),
'two-streams':dict(page=12,
 opening='**Moshi listens and speaks at once by keeping two streams on one clock**. One stream is what Moshi hears from the microphone, and the other is what Moshi says to the loudspeaker.',
 mechanism='The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.',
 consequence='When someone is quiet the stream does not stop, because silence is tokens too. So Moshi is never not listening and never not producing something, which is what makes it a duplex system.',
 plain='Moshi keeps two rows of tokens, one for what it hears and one for what it says. Both rows get new tokens every 80 milliseconds, even when someone is quiet, so Moshi is always listening and always producing something.',
 natural='**Two streams run all the time, and nobody is handed the turn**. Every 80 milliseconds both the hearing stream and the speaking stream get tokens, and silence gets tokens as well.',
 questions=['Describe in your own words how Moshi can listen and speak at once.','Why is silence made of tokens too?'],
 answers=['Moshi listens and speaks at once by keeping two streams that move forward on the same clock. **At every tick of 80 milliseconds, one stream gets tokens for what Moshi hears and the other gets tokens for what Moshi says**.',
          'Silence is made of tokens because a stream does not stop when someone is quiet. **Quiet has its own tokens, so silence is not a gap in the sequence**, and both streams have tokens at every tick.']),
'learned-timing':dict(page=13,
 opening='**Moshi learns when to speak, and nobody programs it**. It handles a pause in mid-thought, a finished question and an interruption in three different ways.',
 mechanism='When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.',
 consequence='None of this is a rule in the program. These are regularities of real conversations with two streams, and SGD found them, while a relay system would jump in at the pause.',
 plain='Moshi waits when the user pauses in the middle of a thought, answers almost at once when a question is finished, and stops talking when the user cuts in. Nobody wrote these as rules, because Moshi learned them from real conversations.',
 natural='**The timing of speech is a regularity that SGD found**. Moshi waits through a pause in mid-thought, answers a finished question almost at once, and stops when the user cuts in.',
 questions=['Why does Moshi stay quiet when the user pauses in mid-thought?','What happens if the user starts talking while Moshi is speaking?'],
 answers=['Moshi stays quiet because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. **Moshi learned this regularity from two-stream sequences**, so it waits, while a relay system would jump in.',
          'Moshi stops talking. This is because people fall silent when someone speaks over them, and that is a regularity of real conversations. **Nobody wrote it as a rule, and SGD found it**.']),
'sound-alone':dict(page=14,
 opening='**Sound tokens alone are a hard way to learn language**, because the words are spread thinly over many sound tokens. One second of talk is about 3 or 4 tokens as text and 100 tokens as sound.',
 mechanism='As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens.',
 consequence='A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill by adding a text stream.',
 plain='One second of talk is 3 or 4 tokens as text but 100 tokens as sound. The words are spread thinly over the sound tokens, so a model that learns from sound alone talks smoothly but makes less sense.',
 natural='**In sound, the regularity of language is diluted**. The second that is “how are you” in 3 or 4 text tokens is 100 sound tokens, so one word and the next are many tokens apart.',
 questions=['Why does a model that learns from sound alone make less sense?','What is a similarity and a difference between one second of talk as text and as sound?'],
 answers=['A model that learns from sound alone makes less sense because the words are spread thinly over many sound tokens. **To learn that one word follows another, the model must look across hundreds of sound tokens of voice and room**, so the regularity of language is hard to find.',
          'Both hold the same words, such as “how are you.” **As text the second is about 3 or 4 tokens, while as sound it is 100 tokens**, so the words are spread thinly in sound.']),
'inner-monologue':dict(page=15,
 opening='**Moshi writes its own words as text while it speaks them**, and this third stream is the **inner monologue**. It runs on the same clock as the two sound streams.',
 mechanism='Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.',
 consequence='Inside each tick the word comes first and its sound comes after. So the choice of words is made in text, where LLMs are strong, and the sound follows. Only Moshi’s own words are written, and the user’s speech stays as sound.',
 plain='Moshi silently writes each word at the moment it starts to say it. It settles the word first and then makes the sound of it, so its words stay sensible.',
 natural='**The inner monologue lets Moshi choose its words in text**. Each word is written at the tick where its sound begins, the word comes before its sound, and the ticks between words hold padding.',
 questions=['Why does the inner monologue keep Moshi’s words sensible?','What is a similarity and a difference between how Moshi’s speech and the user’s speech are kept?'],
 answers=['The inner monologue keeps Moshi’s words sensible because inside each tick the word comes first and its sound comes after. **The choice of words is made in text, where LLMs are strong**, and the sound follows the word.',
          'Both are kept as sound tokens on the same clock. **Only Moshi’s own words are also written as text, while the user’s speech stays as sound**.']),
'training-steps':dict(page=16,
 opening='**Moshi is trained by the same SGD in four steps**, and each step builds on the one before. At every step the job is the same, which is to predict the next tokens.',
 mechanism='First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound.',
 consequence='Next the audio is separated by speaker, followed by 2,000 hours of phone calls with each side on its own **channel** (its own separate recording), so the model learns overlap and interruption. Last, over 20,000 hours of scripted dialogues spoken by a speech synthesizer teach it to help in one steady voice.',
 plain='Moshi learns in four steps. It learns language from text, then learns to speak from a great deal of audio, then learns overlap from recordings that keep the two speakers apart, and last learns to help from scripted dialogues.',
 natural='**Four steps of training add one skill at a time**. The model learns language, then speaking, then overlap between two speakers, and then helping in one steady voice.',
 questions=['Why are the phone calls recorded with each side on its own channel?','Describe in your own words what stays the same across the four steps of training.'],
 answers=['Each side is on its own channel because the model has to learn two streams. **The 7 million hours of audio are a single stream, while the phone calls keep the two speakers apart**, so the phone calls are where the model learns overlap and interruption.',
          'The job and the method stay the same at every step. **The model always predicts the next tokens, and SGD corrects its weights**, while the data changes from text to speech to two speakers to scripted dialogues.']),
'ideas-became':dict(page=17,
 opening='**Each of the three ideas became a part of Moshi**, and nothing was added to the list. The sequence became a conversation, the many networks got names, and SGD trained all of them.',
 mechanism='The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next.',
 consequence='Duplex is not an extra feature added on top. It is what the sequence looks like when both voices are in it, so listening and speaking at the same time did not need a special mechanism.',
 plain='Moshi learns a sequence, and the sequence is a conversation with both voices in it. Moshi is many neural networks, and SGD trains all of them to predict what comes next.',
 natural='**Duplex comes from putting both voices into one sequence**. The LLM learns a conversation of 17 tokens every 80 milliseconds, and no extra feature is added for listening and speaking at once.',
 questions=['Why is duplex not an extra feature added on top of Moshi?','Describe in your own words what each of the three ideas became in Moshi.'],
 answers=['Duplex is not an extra feature because it is what the sequence looks like when both voices are in it. **Listening and speaking at the same time came from putting both voices into the sequence and letting the model learn it**, so no special mechanism was needed.',
          'Each idea became a part of Moshi. **The sequence became a conversation with both voices in it, the many neural networks became Mimi’s encoder and decoder and the two transformers, and SGD trained all of them** to predict what comes next.']),
}
PAGE_CONCEPT={c['page']:k for k,c in CONCEPTS.items()}
SUMMARY='Explain what a duplex conversation system is, what the older relay of four systems loses, and how Moshi turns sound into tokens, listens and speaks on two streams, keeps its words sensible and is trained.'

# Original C Version 2: three plain paragraphs per page. D Version 2 adds sub-bullets.
CV2={
2:['An LLM learns the **regularity of sequences**, which is what tends to come next given what has come so far.',
   'An LLM is **many neural networks** working together, and each one does a small part of the job. **SGD** trains them with a small correction repeated a very great number of times.',
   'A **voice assistant** is a group of LLMs put together to converse with humans. It is built from these three ideas, and only the kind of sequence is new.'],
3:['Ana and Ben talk over a stretch of time, and each has a row of speech. Ana has three turns and Ben has two.',
   'Ben says **“mm-hm”** during Ana’s first turn, which is listening out loud. Ben also **starts before Ana has finished**, so their speech overlaps.',
   'Between turns the gap is only **about 0.2 seconds** on average, and often there is no gap. A conversation is **two streams of sound** running side by side.'],
4:['**Duplex** is a word from telephone engineering about the two directions of a line. A **half-duplex** line carries one direction at a time, as on a walkie-talkie.',
   'On a walkie-talkie one side talks, and the other waits for “over” and replies later. A **full-duplex** line keeps both directions open all the time, as on a telephone.',
   'A **duplex conversation system** is full-duplex. It is never not listening and never not producing something, and silence counts as something it produces.'],
5:['Before 2024 a voice assistant was a **relay**, which is four separate systems that hand the work on in order. **Voice activity detection** comes first and decides whether the person has stopped talking.',
   '**Speech recognition** turns the speech into text. A **text LLM** then writes a reply, and it is the only part that reasons.',
   '**Speech synthesis** turns the written reply into speech. Each system **waits for the one before it to finish**.'],
6:['The relay loses **time**. Every system adds a delay, so the delays add up to seconds, while people answer in a fraction of a second.',
   'The relay loses **tone**. Text carries the words only, so a sigh, a laugh and a worried voice are gone.',
   'The relay loses **overlap**. It needs clean turns, so it cannot say “mm-hm” and cannot be interrupted gracefully.'],
7:['**Moshi** is one model, where the relay was four systems. Sound goes in as what Moshi hears, and sound comes out as what Moshi says.',
   'A conversation is a **sequence**. One LLM can therefore learn its regularity directly in sound, with **both voices** in the sequence.',
   'Kyutai, a research lab in Paris, made Moshi and released it openly in 2024 (Défossez et al. 2024).'],
8:['Moshi has **four parts**, and each one answers one question. **Mimi** answers how sound becomes tokens, which are the input an LLM reads.',
   'The **two streams** answer how Moshi can listen and speak at once. The **inner monologue** answers how Moshi keeps its words sensible.',
   'The **two LLMs** answer how Moshi can be fast enough, and they are also called the two transformers. The training of the whole model comes after the four parts.'],
9:['A **token** is a symbol taken from a fixed list. Text is already tokens, as in “the cat sat down.”',
   '**Sound** is 24,000 numbers every second from a microphone. It has no list and no symbols.',
   'An LLM wants **a few symbols per second**, each from a fixed list. Sound therefore has to be turned into tokens before the LLM can learn from it.'],
10:['**Mimi** is two neural networks with a narrow gate between them. The **encoder** takes sound in, and the **decoder** gives sound out.',
   'Only **tokens** may pass through the gate. SGD trains both networks so that what comes out sounds like what went in.',
   'The tokens must therefore carry **everything that matters about the sound**. Mimi cuts the sound into slices of 80 milliseconds, so there are 12.5 slices per second.'],
11:['Before Mimi, one second of speech is **24,000 numbers**. After Mimi, it is **100 tokens**.',
   'A slice lasts 80 milliseconds, so one second holds 12.5 slices. Each slice gives **8 tokens**, and 12.5 slices times 8 tokens is 100.',
   'Speech is now a **sequence of tokens**. An LLM can begin to learn its regularity, and it reads and writes only Mimi’s tokens.'],
12:['A **stream** is a row of tokens that moves forward in time. Moshi keeps one stream for **what it hears** and one for **what it says**.',
   'A **tick** is one step of the clock, and the clock ticks every 80 milliseconds. Both streams get tokens at every tick, so nobody is handed the turn.',
   '**Silence is tokens too**, so a quiet stream does not stop. Moshi is always listening and always producing something.'],
13:['When the user **pauses in mid-thought**, Moshi stays quiet and waits. A short pause in mid-sentence is usually followed by more speech from the same person.',
   'When the user **finishes a question**, Moshi answers almost at once. When the user **cuts in**, Moshi stops talking, as people do.',
   'Nobody wrote these rules. They are **regularities of real conversations**, and SGD found them in sequences with two streams.'],
14:['One second of talk as **text** is “how are you,” which is about 3 or 4 tokens. The same second as **sound** is 100 tokens.',
   'The words are **spread thinly** over the sound tokens. To learn that one word follows another, the model has to look across hundreds of tokens of voice and room.',
   'A model that learns from sound alone talks smoothly, but what it says makes less sense. **Text LLMs** already handle words very well, and Moshi borrows that skill.'],
15:['The **inner monologue** is a text stream of the words Moshi itself is saying. Each word is written at the tick where Moshi begins to say it.',
   '**Padding** fills the ticks where there is nothing new to write, and about 65 percent of the text stream is padding.',
   'Inside each tick **the word comes first**, and its sound comes after. Only Moshi’s own words are written, and the user’s speech stays as sound.'],
16:['Step one trains **Helium**, a text LLM with 7 billion weights, on text only, so it learns language. Step two uses **7 million hours of audio** as a single stream, so the model learns to speak and to line words up with sound.',
   'Step three uses audio separated by speaker and then **2,000 hours of phone calls** with each side on its own channel. The model learns overlap.',
   'Step four uses over **20,000 hours of scripted dialogues** spoken by a speech synthesizer, so the model learns to help in one steady voice. At every step the job is to **predict the next tokens**.'],
17:['The first idea is that LLMs learn sequence regularity. In Moshi the sequence is a **conversation**, with 17 tokens every 80 milliseconds and both voices in it.',
   'The second idea is many neural networks. In Moshi they are **Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer**.',
   'The third idea is training by SGD, which trains all of them step by step. **Duplex** is what the sequence looks like when both voices are in it.'],
}
# Original C Version 3 explains what the parts of each figure stand for.
VIS={
2:['The three cards are the three ideas, and each card gives the idea first and its meaning under it.','The sentence under the cards names the voice assistant as a group of LLMs put together to converse with humans.'],
3:['The upper row is Ana’s speech and the lower row is Ben’s speech, with time running from left to right.','The small boxed bar in Ben’s row is “mm-hm,” and the shaded band marks where Ben starts before Ana has finished.'],
4:['For half-duplex, the solid arrow is the direction open now, and the dashed arrow marked “later” is the direction that has to wait.','For full-duplex, the two solid arrows are the two directions open at the same time.'],
5:['The four boxes in a row are the four systems, in the order the speech passes through them.','The dark third box is the text LLM, marked as the only part that reasons.'],
6:['The three cards are the three losses, which are time, tone and overlap.','The sentence on each card gives the cause of that loss.'],
7:['The box in the middle is Moshi, with one wave for what it hears and one wave for what it says.','Both waves are sound, so no text appears on either side of the model.'],
8:['The four numbered boxes are the four parts, each with its name above the question it answers.','The fourth box is named “Two LLMs,” and the same part is also called the two transformers.'],
9:['The four boxes are the words “the,” “cat,” “sat” and “down,” each already a symbol from a fixed list.','The wave is the sound, which is 24,000 numbers every second with no list behind it.'],
10:['From left to right the parts are the sound going in, the encoder, the gate, the decoder and the sound coming out.','The four squares in the gate are tokens, and the gate is marked “only tokens may pass.”'],
11:['The large number 24,000 is the count of numbers per second before Mimi, and the large number 100 is the count of tokens per second after Mimi.','The small label under the 100 gives where it comes from, which is 12.5 slices times 8 tokens.'],
12:['The top row is the clock with 12 ticks, one every 80 milliseconds, and the two rows under it are what Moshi hears and what Moshi says.','Dark cells are speech and pale cells are quiet, and both rows have a cell at every tick.'],
13:['Each of the three panels has a row for the user and a row for Moshi.','The panels are a pause in mid-thought where Moshi waits, a finished question that Moshi answers almost at once, and a cut-in where Moshi stops talking.'],
14:['The three boxes “how,” “are” and “you” are one second of talk as text, about 3 or 4 tokens.','The block of 100 small squares is the same second as sound tokens.'],
15:['The three rows are Moshi’s words, Moshi’s sound and the user’s sound, over the same 12 ticks.','In the top row each word sits at the tick where Moshi begins to say it, and each dot is padding.'],
16:['The four rising steps are the four stages of training, in order from text only to an assistant.','Each step names its data and what the model learns from that data.'],
17:['The three boxes are the three ideas, and the text in each box is what that idea became in Moshi.','The two sentences under the boxes say that duplex is what the sequence looks like when both voices are in it.'],
}

# Module III entries for the side panels (What to know by the end, What you can be asked,
# cards, contrasts, hard topics, connections, core review and figures). Every id holds
# "m3-l21" so that no entry collides with Lecture 19 or Lecture 20.
K='lecture21'
GUIDES=[
 dict(id='modern-guide-m3-l21-duplex',moduleId='module3',title='Explain what a duplex conversation system is.',
  points=[dict(concept='real-talk',collection=K,pages=[3]),dict(concept='duplex',collection=K,pages=[4]),dict(concept='two-streams',collection=K,pages=[12])],
  question='What is a Duplex Conversation System?',
  answer='A duplex conversation system keeps both directions open all the time, as a telephone does. **It is never not listening and never not producing something**, and silence counts as something it produces. Moshi does this with two streams that both get tokens at every tick.'),
 dict(id='modern-guide-m3-l21-relay',moduleId='module3',title='Explain how the older relay of four systems works and what it loses.',
  points=[dict(concept='relay',collection=K,pages=[5]),dict(concept='relay-loss',collection=K,pages=[6]),dict(concept='moshi-one-model',collection=K,pages=[7])],
  question='What happens to a conversation when it is passed through a relay of four systems?',
  answer='The conversation loses time, tone and overlap. **The delays of four systems add up to seconds, text carries the words only, and the relay needs clean turns**. Moshi is one model with sound in and sound out, so the speech does not pass through four systems.'),
 dict(id='modern-guide-m3-l21-difficulties',moduleId='module3',title='Name the difficulties of constructing an LLM for duplex conversation and the part of Moshi that answers each.',
  points=[dict(concept='four-parts',collection=K,pages=[8]),dict(concept='sound-not-tokens',collection=K,pages=[9]),dict(concept='two-streams',collection=K,pages=[12]),dict(concept='sound-alone',collection=K,pages=[14])],
  question='Name some of the difficulties involved in constructing an LLM for duplex conversation?',
  answer='One difficulty is that sound does not come as tokens, so Mimi has to turn sound into tokens. **The model also has to listen and speak at once, keep its words sensible and be fast enough**. Two streams on one clock, the inner monologue and the two LLMs answer these three.'),
 dict(id='modern-guide-m3-l21-tokens',moduleId='module3',title='Follow sound through Mimi until one second of speech is 100 tokens.',
  points=[dict(concept='mimi',collection=K,pages=[10]),dict(concept='hundred-tokens',collection=K,pages=[11])],
  question='Why can an LLM learn from speech after Mimi but not before?',
  answer='An LLM can learn from speech after Mimi because the speech is then a sequence of tokens from a fixed list. **Before Mimi one second is 24,000 numbers with no list, and after Mimi it is 100 tokens**. Mimi’s decoder can also turn the tokens back into sound.'),
 dict(id='modern-guide-m3-l21-learning',moduleId='module3',title='Explain what Moshi learns from data, from when to speak to how to help.',
  points=[dict(concept='three-ideas',collection=K,pages=[2]),dict(concept='learned-timing',collection=K,pages=[13]),dict(concept='inner-monologue',collection=K,pages=[15]),dict(concept='training-steps',collection=K,pages=[16]),dict(concept='ideas-became',collection=K,pages=[17])],
  question='Why does Moshi have no written rule for when to speak?',
  answer='Moshi has no written rule because when to speak is a regularity of real conversations. **SGD found these regularities in sequences with two streams**, so Moshi waits at a pause in mid-thought, answers a finished question and stops when the user cuts in.'),
]
ASKED=[
 dict(concept='duplex',collection=K,pages=[3,4,12],title='Explain duplex and how two streams make a system duplex.',moduleId='module3',items=[
  dict(question='What is a Duplex Conversation System?',answer='A duplex conversation system is a system in which both directions are open all the time. **It is never not listening and never not producing something**. Silence counts as something it produces, because silence is tokens too.'),
  dict(question='What is a similarity and a difference between a walkie-talkie and a telephone?',answer='Both carry speech between two people in two directions. **The walkie-talkie is half-duplex, so one direction is open at a time, while the telephone is full-duplex, so both directions are open all the time**.'),
  dict(question='What happens to Moshi’s two streams when nobody is speaking?',answer='Both streams keep running. This is because silence is not a gap in the sequence. **Silence is tokens too, so each stream still gets tokens at every tick**.')]),
 dict(concept='sound-not-tokens',collection=K,pages=[8,9,12,14],title='Name the difficulties of constructing an LLM for duplex conversation.',moduleId='module3',items=[
  dict(question='Name some of the difficulties involved in constructing an LLM for duplex conversation?',answer='Sound does not come as tokens, so it has to be turned into tokens first. **The model must also listen and speak at once, keep its words sensible when the words are spread thinly over sound tokens, and be fast enough**. The older relay could not do this, because it loses time, tone and overlap.'),
  dict(question='Why is sound harder for an LLM to read than text?',answer='Sound is harder to read because it does not come as tokens. **Text is already symbols from a fixed list, while sound is 24,000 numbers every second with no list and no symbols**, and an LLM wants a few symbols per second.'),
  dict(question='Why is it hard to learn language from sound tokens alone?',answer='It is hard because one second of talk is 100 sound tokens and only about 3 or 4 text tokens. **The words are spread thinly over the sound tokens**, so the model must look across hundreds of tokens to learn that one word follows another.')]),
 dict(concept='relay-loss',collection=K,pages=[5,6,7],title='Explain the relay of four systems and what it loses.',moduleId='module3',items=[
  dict(question='Which of the four systems in the relay reasons?',answer='The text LLM is the only part that reasons. **It writes the reply after speech recognition has turned the speech into text**, and the other three systems detect the end of speech, write the speech as text and speak the reply.'),
  dict(question='Why does the relay answer more slowly than a person?',answer='The relay answers more slowly because each system waits for the one before it to finish. **Every system adds a delay, so the delays add up to seconds**, while people answer in a fraction of a second.'),
  dict(question='What does Moshi do differently from the relay?',answer='Moshi is one model with sound in and sound out. **The relay passes speech through four systems with text in the middle, while Moshi learns the conversation directly in sound with both voices in it**.')]),
 dict(concept='inner-monologue',collection=K,pages=[13,15,16,17],title='Explain what Moshi learns and how its words stay sensible.',moduleId='module3',items=[
  dict(question='What happens if the user pauses in the middle of a sentence?',answer='Moshi stays quiet and waits. This is because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. **Moshi learned that regularity, while a relay system would jump in**.'),
  dict(question='Why does the word come before its sound inside each tick?',answer='The word comes first so that the choice of words is made in text. **LLMs are strong in text**, so Moshi settles the word first and the sound of the word follows.'),
  dict(question='What does Moshi learn at each of the four steps of training?',answer='Moshi learns language first, from text only. **It then learns to speak, then learns overlap between two speakers, and last learns to help in one steady voice**. At every step the job is to predict the next tokens.')]),
]
CARDS=[
 dict(id='modern-card-m3-l21-ana-ben',concept='real-talk',collection=K,pages=[3],moduleId='module3',title='What do Ana and Ben do that tidy turns would not allow?',kind='Source example',
  explain='Ana’s speech and Ben’s speech are laid out over time, one row for each. Ana has three turns and Ben has two.',
  outcome='Ben says “mm-hm” inside Ana’s first turn, and he starts one turn before Ana has finished. **The two voices overlap, and the gap between turns is only about 0.2 seconds on average**.',
  interpret='A conversation is two streams of sound running side by side. “Mm-hm” is listening out loud, so Ben is making sound while Ana still has the turn.'),
 dict(id='modern-card-m3-l21-three-cases',concept='learned-timing',collection=K,pages=[13],moduleId='module3',title='What does Moshi do when the user pauses, finishes a question or cuts in?',kind='Source example',
  explain='There are three situations, each with a row for the user and a row for Moshi. The user pauses in mid-thought, the user finishes a question, and the user cuts in.',
  outcome='Moshi stays quiet and waits at the pause, answers almost at once after the question, and stops talking when the user cuts in. **Nobody wrote these rules, and SGD found them**.',
  interpret='The three behaviours are regularities of real conversations. A short pause in mid-sentence is usually followed by more speech from the same person, so waiting is what the sequences taught.'),
 dict(id='modern-card-m3-l21-one-second',concept='sound-alone',collection=K,pages=[14],moduleId='module3',title='How many tokens is one second of talk as text and as sound?',kind='Source example',
  explain='One second of talk is “how are you.” As text it is three words, and as sound it is a block of sound tokens from Mimi.',
  outcome='As text the second is about 3 or 4 tokens, and as sound it is 100 tokens. **The words are spread thinly over many sound tokens**.',
  interpret='A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill.'),
 dict(id='modern-card-m3-l21-hello',concept='inner-monologue',collection=K,pages=[15],moduleId='module3',title='Where do the words “Hello how are you” sit in Moshi’s text stream?',kind='Source example',
  explain='Three rows run over the same 12 ticks, which are Moshi’s words, Moshi’s sound and the user’s sound. The words are “Hello,” “how,” “are” and “you.”',
  outcome='Each word is written at the tick where Moshi begins to say it, and the other ticks hold a dot. **The dots are padding, and about 65 percent of the row is padding**.',
  interpret='Inside each tick the word comes first and its sound comes after, so the words are chosen in text. Only Moshi’s own words are written, and the user’s row stays as sound.'),
]
CONTRASTS=[
 dict(id='modern-contrast-m3-l21-half-full',concept='duplex',collection=K,pages=[4],moduleId='module3',title='Half-duplex opens one direction at a time, and full-duplex opens both all the time.',
  left=dict(term='Half-duplex',text='In **half-duplex** the line carries one direction at a time. On a walkie-talkie one person talks and the other waits for “over.”'),
  right=dict(term='Full-duplex',text='In **full-duplex** both directions are open all the time. On a telephone both people can talk and hear at once.'),
  paragraphs=['Both carry speech between two sides in two directions. The difference is whether the two directions can be open at the same moment.','A duplex conversation system is full-duplex, so it is never not listening and never not producing something.']),
 dict(id='modern-contrast-m3-l21-relay-moshi',concept='moshi-one-model',collection=K,pages=[5,6,7],moduleId='module3',title='The relay is four systems with text in the middle, and Moshi is one model in sound.',
  left=dict(term='Relay',text='The **relay** passes speech through voice activity detection, speech recognition, a text LLM and speech synthesis. Each system waits for the one before it.'),
  right=dict(term='Moshi',text='**Moshi** is one model with sound in and sound out. It learns the regularity of the conversation directly in sound, with both voices in it.'),
  paragraphs=['Both hear a person and answer in speech, and both use an LLM. In the relay the LLM reads only text, so time, tone and overlap are lost.','In Moshi both voices are in the sequence all the time, so Moshi can wait, answer almost at once or stop when the user cuts in.']),
 dict(id='modern-contrast-m3-l21-text-sound',concept='sound-alone',collection=K,pages=[9,11,14],moduleId='module3',title='Text tokens hold the words closely, and sound tokens spread the words thinly.',
  left=dict(term='Text tokens',text='**Text tokens** are symbols that text already has, taken from a fixed list. One second of talk is about 3 or 4 of them.'),
  right=dict(term='Sound tokens',text='**Sound tokens** are made by Mimi from 24,000 numbers per second. One second of talk is 100 of them, and they also hold voice and room.'),
  paragraphs=['Both are symbols from a fixed list, so an LLM can learn the regularity of either one.','The words are spread thinly over the sound tokens, so language is harder to learn from sound alone. Moshi therefore writes its own words as text while it speaks.']),
 dict(id='modern-contrast-m3-l21-one-two-streams',concept='two-streams',collection=K,pages=[12,16],moduleId='module3',title='A single stream holds all the speech in one row, and two streams give each voice its own row.',
  left=dict(term='Single stream',text='In a **single stream** all the audio is in one row. The 7 million hours of audio are a single stream, and they teach the model to speak.'),
  right=dict(term='Two streams',text='With **two streams** what Moshi hears and what Moshi says each have a row on the same clock. Phone calls with each side on its own channel teach this.'),
  paragraphs=['Both are sequences of sound tokens, and in both the job is to predict the next tokens.','Only two streams keep the voices apart at every tick, so only they can teach overlap and interruption.']),
]
HARD=[
 dict(id='modern-hard-m3-l21-silence',concept='two-streams',collection=K,pages=[4,12],moduleId='module3',title='Why does silence count as something Moshi produces?',
  paragraphs=['Moshi keeps one stream for what it hears and one for what it says. The clock ticks every 80 milliseconds, and both streams get tokens at every tick.',
   'When someone is quiet, the stream does not stop. Quiet has its own tokens, so the stream still gets tokens at that tick.',
   '**Silence is therefore not a gap in the sequence, because silence is tokens too**. When Moshi is quiet, it is still producing tokens, and they are the tokens for quiet.',
   'So there is never a moment when Moshi is not listening, and never a moment when it is not producing something. That is what makes Moshi a duplex system.'],
  question='What happens in the stream of what Moshi says while the user is talking and Moshi is quiet?',
  answer='The stream keeps getting tokens at every tick. **The tokens are the ones for quiet, because silence is tokens too**, so Moshi is still producing something while it listens.'),
 dict(id='modern-hard-m3-l21-thin-words',concept='sound-alone',collection=K,pages=[14,15],moduleId='module3',title='Why does a model that learns from sound alone talk smoothly but make less sense?',
  paragraphs=['One second of talk is about 3 or 4 tokens as text. The same second is 100 tokens as sound, and those tokens also hold voice and room.',
   'The words are spread thinly over the sound tokens. To learn that one word follows another, the model must look across hundreds of sound tokens.',
   '**The regularity of language is diluted in sound, so it is hard to learn from sound tokens alone**. The model still learns how speech sounds, so it talks smoothly.',
   'Moshi adds a text stream of its own words. Inside each tick the word comes first and its sound comes after, so the words are chosen in text, where LLMs are strong.'],
  question='Why does adding a text stream make what Moshi says more sensible?',
  answer='Adding a text stream makes the words more sensible because the choice of words is then made in text. **Text LLMs already handle words very well**, and inside each tick the word comes first and the sound follows.'),
 dict(id='modern-hard-m3-l21-no-rules',concept='learned-timing',collection=K,pages=[13,17],moduleId='module3',title='Why does Moshi have no special mechanism for taking turns?',
  paragraphs=['An LLM learns the regularity of sequences, which is what tends to come next. Moshi’s sequence is a conversation with both voices in it.',
   'Real conversations have regularities of timing. A short pause in mid-sentence is usually followed by more speech from the same person, an answer follows a finished question, and people fall silent when someone speaks over them.',
   '**SGD found these regularities in two-stream sequences, so nobody had to write them as rules**. Moshi waits, answers or stops because that is what tends to come next.',
   'Duplex is therefore not an extra feature added on top. It is what the sequence looks like when both voices are in it.'],
  question='What is a similarity and a difference between how a relay and Moshi decide when to speak?',
  answer='Both have to settle when the assistant speaks. **The relay has a separate system that decides the person has stopped, while Moshi learned when to speak from real conversations**, so the relay would jump in at a pause in mid-thought and Moshi waits.'),
]
CONNECTIONS=[
 dict(id='modern-link-m3-l21-ideas',moduleId='module3',title='The three ideas about LLMs come back as the three parts of what Moshi is.',
  sources=[dict(collection=K,page=2),dict(collection=K,page=16),dict(collection=K,page=17)],
  paragraphs=['LLMs learn the regularity of sequences, an LLM is many neural networks working together, and the networks are trained by SGD.',
   'In Moshi the sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer.',
   '**SGD trains all of them in four steps, and at every step the job is to predict the next tokens**. Nothing was added to the three ideas.'],
  question='What is new in Moshi compared with a text LLM, and what stays the same?',
  answer='The kind of sequence is new, because it is a conversation in sound with both voices in it. **Learning the regularity of the sequence, many neural networks and training by SGD stay the same**.'),
 dict(id='modern-link-m3-l21-overlap',moduleId='module3',title='How people really talk, full-duplex and two streams on one clock are the same idea.',
  sources=[dict(collection=K,page=3),dict(collection=K,page=4),dict(collection=K,page=12)],
  paragraphs=['Ana and Ben overlap, so a conversation is two streams of sound running side by side.',
   'A full-duplex line has both directions open all the time, which is what two people who overlap are doing.',
   '**Moshi keeps a stream for what it hears and a stream for what it says, and both get tokens at every tick**. So the machine has the same two streams that a human conversation has.'],
  question='Why does a voice assistant have to be full-duplex to talk the way people do?',
  answer='It has to be full-duplex because people overlap. **Ben says “mm-hm” and starts before Ana has finished, so both directions must be open all the time**, and a half-duplex system opens only one direction at a time.'),
 dict(id='modern-link-m3-l21-losses',moduleId='module3',title='Each thing the relay loses is kept by a part of Moshi.',
  sources=[dict(collection=K,page=6),dict(collection=K,page=7),dict(collection=K,page=12),dict(collection=K,page=13)],
  paragraphs=['The relay loses time because the delays of four systems add up to seconds. It loses tone because text carries the words only, and it loses overlap because it needs clean turns.',
   'Moshi is one model with sound in and sound out, so the speech it hears stays as sound.',
   '**Moshi’s two streams run all the time, so overlap is part of the sequence**. Moshi answers a finished question almost at once and stops talking when the user cuts in.'],
  question='What happens to overlap in the relay and in Moshi?',
  answer='Overlap is lost in the relay and kept in Moshi. **The relay needs clean turns, while Moshi’s two streams both run all the time**, so Moshi can be interrupted and the relay cannot be interrupted gracefully.'),
]
FIGURES=[
 dict(id='modern-figure-m3-l21-ana-ben',concept='real-talk',collection=K,pages=[3],moduleId='module3',title='Read the two rows of Ana’s and Ben’s speech over time.',takeaway='**The small boxed bar is Ben’s “mm-hm” inside Ana’s turn, and the shaded band is where Ben starts before Ana has finished**. Both mark overlap, so the conversation is two streams side by side.'),
 dict(id='modern-figure-m3-l21-arrows',concept='duplex',collection=K,pages=[4],moduleId='module3',title='Compare the arrows for half-duplex and full-duplex.',takeaway='**Half-duplex has one solid arrow and one dashed arrow marked “later,” and full-duplex has two solid arrows**. A solid arrow is a direction that is open now.'),
 dict(id='modern-figure-m3-l21-relay',concept='relay',collection=K,pages=[5],moduleId='module3',title='Read the four boxes of the relay in order.',takeaway='**The speech passes through voice activity detection, speech recognition, a text LLM and speech synthesis**. The dark third box is the text LLM, the only part that reasons.'),
 dict(id='modern-figure-m3-l21-gate',concept='mimi',collection=K,pages=[10],moduleId='module3',title='Follow sound through Mimi’s encoder, gate and decoder.',takeaway='**Only tokens may pass between the encoder and the decoder**. The sound coming out has to sound like the sound going in, so the tokens must carry everything that matters.'),
 dict(id='modern-figure-m3-l21-clock',concept='two-streams',collection=K,pages=[12],moduleId='module3',title='Read the clock and the two streams under it.',takeaway='**Both rows have a cell at every tick, dark for speech and pale for quiet**. The pale cells are tokens too, so neither stream ever stops.'),
 dict(id='modern-figure-m3-l21-monologue',concept='inner-monologue',collection=K,pages=[15],moduleId='module3',title='Read the three rows of Moshi’s words, Moshi’s sound and the user’s sound.',takeaway='**Each word sits at the tick where Moshi begins to say it, and each dot is padding**. Only Moshi has a row of words, and the user’s speech stays as sound.'),
]
# Core review is a justified selection. Page 4 defines duplex, page 6 gives what the relay
# loses, page 10 is how sound becomes tokens, page 12 is how listening and speaking happen
# at once, page 13 is learned timing, page 15 is how the words stay sensible, and page 17
# ties duplex to the sequence with both voices in it.
CORE21=[4,6,10,12,13,15,17]

def blocks(pairs):return [dict(text=b[0],children=list(b[1:])) for b in pairs]
def plain(paragraphs):return [dict(text=t,children=[]) for t in paragraphs]
def md_pages(folder):return parse(A/folder/'21.md')

def new_teaching(edition):
    """Teaching for pages 2 to 17 in one modern edition, as {page: teaching}."""
    c=lambda p:CONCEPTS[PAGE_CONCEPT[p]]
    if edition=='professor':return {p:[c(p)['opening'],c(p)['mechanism'],c(p)['consequence']] for p in NEW}
    if edition=='b':return {p:[c(p)['opening'],c(p)['mechanism']] for p in NEW}
    if edition in('c','follow'):return {p:[c(p)['plain'],c(p)['mechanism'],c(p)['consequence']] for p in NEW}
    if edition=='v20':return {p:[dict(text=c(p)['natural'],children=[c(p)['mechanism']]),dict(text=c(p)['consequence'],children=[])] for p in NEW}
    if edition=='original-c':return {p:blocks(E.V22[p]) for p in NEW}
    if edition=='d':
        out={}
        for p in NEW:
            b=blocks(E.V22[p]);b[-1]['children'].append(E.X2[p]);out[p]=b
        return out
    if edition=='original-c-v2':return {p:plain(CV2[p]) for p in NEW}
    if edition=='d-v2':
        out={}
        for p in NEW:
            b=plain(CV2[p]);b[1]['children'].append(E.X1[p]);b[2]['children'].append(E.X2[p]);out[p]=b
        return out
    if edition=='original-c-v3':
        out={}
        for p in NEW:
            b=plain(CV2[p]);b[0]['children'].append(VIS[p][0]);b[-1]['children'].append(VIS[p][1]);out[p]=b
        return out
    if edition=='notes-v7':return {p:[] for p in NEW}   # no PDF notes were supplied for Lecture 21
    if edition=='notes-v7-v2':
        out={}
        for p in NEW:
            b=blocks(E.V16[p]);b[0]['children'].append(E.X1[p]);b[-1]['children'].append(E.X2[p]);out[p]=b
        return out
    folder={'notes-v8':'notes-v9.1','notes-v8-1':'notes-v9.1','notes-v8-2':'notes-v9.4','notes-v9':'notes-v9','notes-v9-1':'notes-v9.1',
            'notes-v9-2':'notes-v9.2','notes-v9-3':'notes-v9.3','notes-v9-4':'notes-v9.4','notes-v10':'notes-v10','notes-v10-1':'notes-v10.1'}[edition]
    pages=md_pages(folder)
    return {p:pages[p] for p in NEW}

EDITIONS=['professor','b','c','follow','v20','original-c','d','original-c-v2','d-v2','original-c-v3','notes-v7','notes-v7-v2','notes-v8','notes-v8-1','notes-v8-2',
          'notes-v9','notes-v9-1','notes-v9-2','notes-v9-3','notes-v9-4','notes-v10','notes-v10-1']
NOTES_WITH_L21=[e for e in EDITIONS if e.startswith('notes-') and e!='notes-v7']

def dump(path,value):path.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')

def add_editions(data):
    source=next(c for c in data['collections'] if c['id']==KEY)
    for edition in EDITIONS:
        path=OUT/f'transcripts-{edition}.json';payload=json.loads(path.read_text())
        # Lecture 18's first section is only a template for the shape of a section.
        template=payload['collections']['lecture18']['sections'][0];new=new_teaching(edition);sections=[]
        for s in source['sections']:
            page=s['page']
            # Pages 2 to 17 take the new teaching. Pages 1 and 18 have none.
            teaching=deepcopy(new.get(page,[]))
            section={k:deepcopy(v) for k,v in template.items()}
            for k in list(section):
                if k in s and k!='teaching':section[k]=deepcopy(s[k])
            section.update(id=s['id'],page=page,title=s['title'],kind=s.get('kind'),teaching=teaching)
            for k in ('evidence','coverage','additions','sourceIdeas','origin'):section.pop(k,None)
            sections.append(section)
        payload['collections'][KEY]=dict(title=source['title'],sections=sections)
        if 'availableModules' in payload and edition in NOTES_WITH_L21 and 'module3' not in payload['availableModules']:
            payload['availableModules']=payload['availableModules']+['module3']
        dump(path,payload)
    print('Lecture 21 added to',len(EDITIONS),'modern editions')

def stable(text):return hashlib.sha256(text.encode()).hexdigest()[:14]

def is_l21(x):
    """True for a side-panel entry that belongs to Lecture 21 (and to no other lecture)."""
    return 'm3-l21' in str(x.get('id','')) or KEY in str(x.get('id','')) or x.get('collection')==KEY

def add_content(data):
    path=OUT/'content.js';raw=path.read_text();head='window.LING285_MODERN = '
    assert raw.startswith(head);pack=json.loads(raw[len(head):].rstrip().rstrip(';'))
    # Concepts and the page map. Every page concept is Lecture 21's own.
    for k,c in CONCEPTS.items():
        assert k not in pack['concepts'] or pack['pageConcepts'].get(KEY,{}).get(str(c['page']))==k,f'concept key already used: {k}'
        pack['concepts'][k]={f:c[f] for f in ('opening','mechanism','consequence','plain')}
    pack['pageConcepts'][KEY]={str(p):PAGE_CONCEPT[p] for p in NEW}
    pack['summaries'][KEY]=SUMMARY
    # Questions with answers for the lecture's reading view.
    pack['qa']=[q for q in pack['qa'] if q['lectureId']!=KEY]
    for k,c in CONCEPTS.items():
        for i,(question,answer) in enumerate(zip(c['questions'],c['answers']),1):
            pack['qa'].append(dict(id=f'modern-qa-{KEY}-{k}-{i}',moduleId='module3',lectureId=KEY,concept=k,kind='slides',question=question,
                                   answer=[answer,c['mechanism'],c['consequence']],sources=[dict(collection=KEY,page=c['page'])]))
    # Practice: the Lecture 21 bank in the modern format, 25 multiple-choice and 25 written.
    pack['questions']=[q for q in pack['questions'] if q['lectureId']!=KEY]
    by_page={(s['page']):s for s in next(c for c in data['collections'] if c['id']==KEY)['sections']}
    for page,topic,pattern,p1,p2,correct,wrong in P.M:
        concept=PAGE_CONCEPT[page];h=stable('mcq'+p1)
        options=[dict(id='correct',text=correct,feedback='**'+correct.rstrip('.')+'**. '+CONCEPTS[concept]['mechanism'])]+[dict(id=f'alt-{i}',text=t,feedback=f) for i,(t,f) in enumerate(wrong,1)]
        image='' if any(a['type']=='video' for a in by_page[page].get('assets',[])) else by_page[page].get('image','')
        pack['questions'].append(dict(id=f'modern-{KEY}-mcq-{concept}-{h[:10]}',lectureId=KEY,moduleId='module3',type='mcq',topic=topic.lower(),concept=concept,prompt=p1,
            wordings=dict(original=p1,college=p1,simple=p2),answer='**'+correct.rstrip('.')+'**. '+CONCEPTS[concept]['mechanism'],rubric=[],sources=[dict(collection=KEY,page=page)],
            options=options,correctOption='correct',origin='new slide-linked question',priority=1.0,edition='ling285-modern-1',bankKey=f'mcq-{KEY}-{h}',image=image))
    pack['writing']=[w for w in pack['writing'] if w['lectureId']!=KEY]
    for page,topic,pattern,p1,p2,answer,rubric in P.W:
        concept=PAGE_CONCEPT[page];h=stable('written'+p1)
        pack['questions'].append(dict(id=f'modern-{KEY}-written-{h}',lectureId=KEY,moduleId='module3',type='written',topic=topic.lower(),concept=concept,prompt=p1,
            wordings=dict(original=p1,college=p1,simple=p2),answer=answer,rubric=[],sources=[dict(collection=KEY,page=page)],origin='new slide-linked explanation',priority=1.0,
            edition='ling285-modern-1',bankKey=f'written-{KEY}-{h}'))
        pack['writing'].append(dict(id='modern-writing-'+stable('writing'+p1)+'21',lectureId=KEY,moduleId='module3',concept=concept,prompt=p1,answer=answer,
            sources=[dict(collection=KEY,page=page)],type='written',topic=topic.lower(),kind='Generated practice',image='',wordings=dict(original=p1,college=p1,simple=p2),priority=1.0))
    # Side panels. Only Lecture 21's own entries are replaced, so the Module III entries of
    # Lecture 19 and Lecture 20 stay in place.
    for name,items in [('guides',GUIDES),('asked',ASKED),('cards',CARDS),('contrasts',CONTRASTS),('hard',HARD),('connections',CONNECTIONS),('figures',FIGURES)]:
        pack[name]=[x for x in pack[name] if not is_l21(x)]+deepcopy(items)
    for g in GUIDES:
        pack['qa'].append(dict(id=g['id'].replace('modern-guide-','modern-connection-'),moduleId='module3',lectureId=KEY,concept=g['points'][0]['concept'],kind='connections',
                               question=g['question'],answer=[g['answer']],sources=[dict(collection=p['collection'],page=n) for p in g['points'] for n in p['pages']]))
    pack['core'][KEY]=CORE21
    lecture_pages={m['id']:sum(len(c['sections']) for c in data['collections'] if c['role']=='lecture' and c['moduleId']==m['id']) for m in data['modules']}
    pack['coverage']['modulePages']=lecture_pages;pack['coverage']['sourcePages']=sum(lecture_pages.values())
    assert len({q['id'] for q in pack['questions']})==len(pack['questions'])
    assert len({q['id'] for q in pack['qa']})==len(pack['qa'])
    path.write_text(head+json.dumps(pack,ensure_ascii=False,indent=1)+';\n')
    print('content.js: concepts',len(pack['concepts']),'qa',len(pack['qa']),'questions',len(pack['questions']),'writing',len(pack['writing']))

if __name__=='__main__':
    data=json.loads((ROOT/'data.json').read_text())
    add_editions(data);add_content(data)
