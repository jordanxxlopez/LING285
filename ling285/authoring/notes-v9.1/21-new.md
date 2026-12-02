## p2
- **A voice assistant is built from three ideas about LLMs.** A voice assistant is a group of LLMs put together to converse with humans.
  - All three ideas are already familiar from LLMs that work on text. The only new thing in a voice assistant is the kind of sequence.
- **The first idea is that LLMs learn the regularity of sequences.** The regularity of a sequence is what tends to come next, given what has come so far.
  - An LLM reads what has come so far, and it predicts what tends to come next.
- **The second idea is that an LLM is many neural networks working together.** Each neural network does a small part of the job.
  - The whole job gets done because all the small parts are put together.
- **The third idea is that LLMs are trained by SGD.** **SGD** is a small correction to the weights, repeated a very great number of times.
  - One correction changes the model only a little. The model gets good because the correction is repeated so many times.
- **Everything in a voice assistant is built from these three ideas.** The sequence is new, and the way of learning it is the same.
  - Moshi is the voice assistant that is taken apart here. Each of its parts goes back to one of the three ideas.

## p3
- **A conversation is two streams of sound running side by side.** A **stream** is one unbroken row of sound that runs through time. Ana's voice is one stream, and Ben's voice is the other stream.
  - The diagram has one row for Ana and one row for Ben, and time runs from left to right. A bar in a row marks a stretch of time when that person is speaking.
  - Ana has three turns, and Ben has two turns.
- **People listen out loud while the other person talks.** A small boxed bar sits in Ben's row while Ana is still in her first turn. That bar is Ben saying "mm-hm."
  - Saying "mm-hm" is listening out loud. Ben does not take the turn, so for that moment both people are making sound.
- **People start before the other person has finished.** A shaded band marks the place where Ben begins his turn before Ana has ended hers.
  - Inside the band, both rows have a bar, so both people are speaking at the same time.
- **The gap between turns is very short.** Between turns, the gap is only about 0.2 seconds on average, which is about 230 milliseconds. Often there is no gap at all.
- **So a conversation is not a tidy alternation.** In a tidy alternation, one person would finish, and only then would the other person begin.
  - Real talk has "mm-hm," early starts and almost no gaps. So it is two streams side by side.
  - Two things in the diagram cannot happen in a tidy alternation. One is Ben saying "mm-hm" inside Ana's turn, and the other is Ben starting before Ana has finished.

## p4
- **Duplex describes how a line carries the two directions of a conversation.** **Duplex** is an old word from telephone engineering. One direction runs from the first person to the second, and the other direction runs back.
- **In half-duplex, the line carries one direction at a time.** A walkie-talkie is a **half-duplex** line. One person talks, and the other person waits for the word "over" before answering.
  - The diagram has one solid arrow and one dashed arrow. The dashed arrow carries the word "later," because the reply can travel only after the first direction has stopped.
- **In full-duplex, both directions are open all the time.** A telephone is a **full-duplex** line. Both people can talk and hear at the same moment, so nobody waits for "over."
  - The diagram has two solid arrows, one for each direction, because both directions work at once.
- **A duplex conversation system keeps both directions open all the time.** It is never not listening, and it is never not producing something.
  - Silence counts as something the system produces. So a system that is quiet is still producing, and it is still listening.
- **Real conversation between people is full-duplex.** People say "mm-hm" and start before the other person has finished, and both of these need both directions open at once.
  - On a half-duplex line, a person who is talking cannot hear the other person until the direction changes. So a half-duplex conversation system could not hear the user while it was speaking, and the user could not cut in.

## p5
- **Before 2024, a voice assistant was a relay of four systems.** A **relay** is a chain in which each system does its job and then hands its result to the next system, the way runners pass a baton.
  - The diagram has four boxes in a row, and the result moves from left to right through them. The third box, the text LLM, is the only dark box.
- **The first system is voice activity detection.** **Voice activity detection** decides whether the person has stopped talking.
- **The second system is speech recognition.** **Speech recognition** turns the person's speech into text.
- **The third system is a text LLM.** The text LLM reads that text and writes a reply, which is also text.
  - The text LLM is the only part of the relay that reasons.
- **The fourth system is speech synthesis.** **Speech synthesis** turns the written reply into speech.
- **Each system waits for the one before it to finish.** The reply cannot be written until the speech is text, and the speech does not become text until the person has stopped talking.
  - So the four jobs happen one after another, and never at the same time.
  - The person's speech goes in at one end. The assistant's speech comes out at the other end only after all four jobs are done.

## p6
- **The relay loses three things, which are time, tone and overlap.** Each loss comes from the way the relay is built.
- **The relay loses time because the delays add up.** Every stage adds its own delay, and each stage waits for the one before it. So the delays add up to seconds.
  - People answer in a fraction of a second, so the relay is much slower than a person.
- **The relay loses tone because text carries the words only.** Once the speech has been turned into text, everything that is not a word has vanished.
  - A sigh, a laugh and a worried voice are all gone. The text LLM reads only the text, so it never receives them.
- **The relay loses overlap because it needs clean turns.** The relay has to know whose turn it is, and real conversation does not work that way.
  - So the relay cannot say "mm-hm" while the person is talking, and it cannot be interrupted gracefully.
- **Real conversation has all three of these things.** People answer in a fraction of a second, their voices carry more than words, and they talk over each other. So the relay is missing things that people use all the time.

## p7
- **Moshi is one model, with sound going in and sound coming out.** Moshi replaces the four systems of the relay with a single model. What it hears goes in as sound, and what it says comes out as sound.
  - Both happen all the time, so Moshi hears and speaks without waiting for a turn.
  - In the diagram, Moshi is one box. Sound marked "what it hears" goes into the box, and sound marked "what it says" comes out of it.
- **The idea behind Moshi is that a conversation is a sequence.** LLMs learn the regularity of sequences, so one LLM can learn the regularity of a conversation.
  - The LLM learns that regularity directly, in sound. The sequence has both voices in it, which are the user's voice and Moshi's own voice.
- **Several things had to be built before this idea could work.** Sound had to become tokens, and the model had to listen and speak at once. Its words had to stay sensible, and it had to be fast enough.
  - Each of these is one difficulty in building an LLM for duplex conversation. Each difficulty is answered by one part of Moshi.
- **Moshi was made by Kyutai, a research lab in Paris.** Kyutai released it openly in 2024, and it is described in Défossez et al. 2024.

## p8
- **Moshi has four parts, and each part answers one question.** The question matters more than the name of the part, because the part exists to answer it.
- **Part one is Mimi, and it answers how sound becomes tokens.** A **token** is one symbol taken from a fixed list. Tokens are what an LLM takes as its input vectors.
- **Part two is the two streams, and it answers how Moshi can listen and speak at once.** One stream holds what Moshi hears, and the other holds what Moshi says.
- **Part three is the inner monologue, and it answers how Moshi keeps its words sensible.** In the inner monologue, Moshi writes its words as it speaks them.
- **Part four is the two LLMs, and it answers how Moshi can be fast enough.** The two LLMs are also called the two transformers. Their names are the Temporal Transformer and the Depth Transformer.
- **After the four parts comes the training of the whole system.** Training is done by SGD, as with every LLM.
  - The four questions are also four difficulties. Sound has to become tokens, listening and speaking have to happen at once, the words have to stay sensible, and the system has to be fast enough.

## p9
- **An LLM learns sequences of symbols, and sound does not come as symbols.** An LLM wants a few symbols per second, and each symbol has to be taken from a fixed list.
- **Text already comes as symbols.** The words "the," "cat," "sat" and "down" are four symbols, and each one is taken from a fixed list.
  - So text can go into an LLM as it is, with nothing in between.
- **Sound comes as 24,000 numbers every second.** A microphone gives 24,000 measurements of air pressure each second.
  - These numbers are not taken from a list, so they are not symbols.
  - There are also far too many of them, because an LLM wants only a few symbols per second.
- **Text and sound differ in two ways.** Text is already symbols, and sound is numbers that come from no list. Text has only a few symbols for each second of talk, and sound has 24,000 numbers for each second.
- **So the first job is to turn sound into tokens.** Something has to stand between the microphone and the LLM, and in Moshi that is Mimi.

## p10
- **Mimi turns sound into tokens, and it turns tokens back into sound.** Mimi is Moshi's ear and mouth. It is made of two neural networks with a narrow gate between them.
  - The **encoder** is the neural network that listens. It takes sound in and gives tokens out.
  - The **decoder** is the neural network that speaks. It takes tokens in and gives sound out.
  - The diagram runs from left to right. Sound goes in, then comes the encoder, then four token squares, then the decoder, and then sound comes out.
- **Only tokens may pass through the gate.** The sound itself cannot go from the encoder to the decoder. So the decoder has only the tokens to work with.
- **SGD trains both networks with one main goal.** The goal is that what comes out should sound like what went in.
  - The decoder can rebuild the sound only from the tokens. So the tokens in the middle must carry everything that matters about the sound.
  - If the tokens left out something that matters, the decoder could not put it back. Then the sound coming out would not sound like the sound that went in.
- **Mimi cuts the sound into slices of 80 milliseconds.** That makes 12.5 slices per second, because 12.5 slices of 80 milliseconds fill one second.

## p11
- **After Mimi, one second of speech is 100 tokens.** Before Mimi, one second of speech is 24,000 numbers.
  - One slice is 80 milliseconds long, so there are 12.5 slices per second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens gives 100 tokens per second.
  - So Mimi brings one second of speech down from 24,000 numbers to 100 tokens.
- **Each of the 100 tokens is taken from a fixed list.** So speech is now a sequence of tokens, which is the form that an LLM needs.
  - An LLM can now begin to learn the regularity of speech.
  - The first of the four questions is now answered, because sound has become tokens.
- **Mimi can also turn the tokens back into sound.** Its decoder takes tokens in and gives sound out.
- **After this, the LLM never touches raw sound.** The LLM only reads and writes Mimi's tokens.
  - Mimi's encoder makes the tokens that the LLM reads. Mimi's decoder turns the tokens that the LLM writes into sound.

## p12
- **Moshi listens and speaks at once by keeping two streams on one clock.** One stream is what Moshi hears, which comes in from the microphone. The other stream is what Moshi says, which goes out to the loudspeaker.
- **The clock ticks every 80 milliseconds.** A **tick** is one step of the clock.
  - The two rows advance together, one column per tick. So at every tick there is one cell for what Moshi hears and one cell for what Moshi says.
- **Both streams run all the time, so nobody is handed the turn.** In the diagram, dark cells are speech and pale cells are quiet. Both rows have a cell at every one of the 12 ticks.
  - When someone is quiet, the row does not stop, because quiet has its own tokens.
  - In the row for what Moshi hears, a stretch of dark cells is followed by pale cells and then by dark cells again. In the row for what Moshi says, some dark cells sit under dark cells of the other row, so at those ticks both voices are speaking.
- **Silence is not a gap in the sequence, because silence is tokens too.** When Moshi is not talking, it still produces tokens, and they are tokens of silence.
- **The two streams are what make Moshi a duplex system.** There is never a moment when Moshi is not listening, and there is never a moment when it is not producing something.
  - A half-duplex system opens one direction at a time. Moshi keeps both directions open all the time, so it is full-duplex.

## p13
- **Moshi learns when to speak, and nobody programs it.** Moshi behaves the way people do in three situations.
  - Each situation has its own small panel, with one line for the user and one line for Moshi. A bar on a line marks speech.
- **When the user pauses in mid-thought, Moshi stays quiet and waits.** The user stops for a moment in the middle of a sentence and then carries on.
  - Moshi usually waits because, in real conversations, a short pause in mid-sentence is usually followed by more speech from the same person.
  - A relay system would jump in at the pause.
- **When the user finishes a question, Moshi answers almost at once.** A complete question is followed by an answer in real conversations, so Moshi gives one.
- **When the user cuts in, Moshi stops talking.** The user speaks over Moshi, and Moshi falls silent, because that is what people do.
- **Nobody wrote these rules into Moshi.** None of the three behaviours is a rule in the program. They are regularities of real conversations, and SGD found them.
  - Moshi's sequence has two streams. So the regularity that Moshi learns covers when each voice speaks and when each voice is quiet.
  - This is the first of the three ideas at work, because LLMs learn the regularity of sequences.
  - A relay needs a separate system to decide that the person has stopped talking. Moshi has no such system, because its timing comes from the regularity it has learned.

## p14
- **Sound tokens alone are a hard way to learn language.** One second of talk can be written as text or as sound, and the two forms have very different lengths.
- **As text, one second of talk is about 3 or 4 tokens.** The example is "how are you," which is three words.
- **As sound, the same second of talk is 100 tokens.** So the words are spread thinly over many sound tokens.
  - The diagram has three squares for the text and a block of 100 squares for the sound.
- **In the sound sequence, the regularity of language is diluted.** To learn that one word follows another, the model must look across hundreds of sound tokens.
  - Those sound tokens carry the speaker's voice and the sound of the surrounding room as well as the words.
- **A model that learns from sound alone talks smoothly, but what it says makes less sense.** The words are the part that suffers.
  - The speech sounds smooth, but the order of words is hard to learn from so many sound tokens.
- **Text LLMs already handle words very well, so Moshi borrows that skill.** The makers of Moshi report that adding a text stream clearly improves the linguistic quality of what the model says.

## p15
- **In the inner monologue, Moshi writes its words as it speaks them.** The **inner monologue** is a third row, made of text, that is added on top of the two rows of sound. It holds the text of what Moshi itself is saying.
  - The three rows are Moshi's words, Moshi's sound and the user's sound. All three rows run over the same 12 ticks.
- **Each word is written at the tick where Moshi begins to say it.** In the example, the row of words holds "Hello," "how," "are" and "you," with dots at the other ticks.
  - "Hello" is written at the second tick, and the dark cells of Moshi's sound also begin at the second tick.
- **The dots in the row are padding.** **Padding** is a token for a tick where there is nothing new to write. Between words there is nothing new to write, so the row is filled with padding.
  - About 65 percent of this row is padding.
- **Inside each tick, the word comes first, and then its sound.** Moshi first settles the word, and then it produces the sound of that word.
  - So the choice of words is made in text, where LLMs are strong, and the sound follows. That is how Moshi keeps its words sensible.
- **Only Moshi's own words are written.** The user's speech stays as sound, and no row of text is kept for it.
  - The makers call it an inner monologue because Moshi is silently writing what it is saying aloud.
  - A small marker token also comes just before each new word, and the diagram leaves it out.

## p16
- **Moshi is trained by the same SGD, in four steps.** Each step builds on the step before it.
  - The diagram draws the four steps as rising stairs, with each step standing higher than the one before it.
- **Step 1 uses text only.** Helium is a text LLM with 7 billion weights, and it learns language. Helium becomes the large transformer in Moshi.
- **Step 2 uses a lot of speech.** The model trains on 7 million hours of audio, given as a single stream. It learns to speak, and it learns to line words up with sound.
  - That audio has only one row, so the model has not yet learned to handle two voices.
- **Step 3 uses two speakers.** First the audio is separated by speaker. Then come 2,000 hours of phone calls, with each side on its own **channel** (a separate recording for one side of the call).
  - With each voice in its own row, the model learns overlap and interruption.
- **Step 4 makes an assistant.** The model trains on over 20,000 hours of scripted dialogues, spoken by a speech synthesizer. It learns to help, and it does so in one steady voice.
- **At every step the job is the same, which is to predict the next tokens.** Only the training data changes from step to step.
  - The method is SGD at every step, which is the third of the three ideas.

## p17
- **Each of the three ideas became a part of Moshi.** Nothing was added to the list of three ideas.
- **LLMs learn sequence regularity, and in Moshi the sequence is a conversation.** The sequence holds 17 tokens every 80 milliseconds, and it has both voices in it.
- **An LLM is many neural networks, and in Moshi the networks have names.** They are Mimi's encoder, Mimi's decoder, the Temporal Transformer and the Depth Transformer.
- **LLMs are trained by SGD, and SGD trains all of Moshi's networks.** They are trained step by step, and they are always predicting what comes next.
- **Duplex is not an extra feature added on top.** Duplex is what the sequence looks like when both voices are in it.
  - Listening and speaking at the same time did not need a special mechanism. It followed from putting both voices into the sequence and letting the model learn it.
  - So a duplex conversation system can be described as an LLM whose sequence holds both voices at every tick, with their silence included.
