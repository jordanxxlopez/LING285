## p2
- **A voice assistant is a group of LLMs put together to converse with humans, and it is built from three ideas.** LLMs learn the regularity of sequences, which is what tends to come next given what has come so far.
  - An LLM is many neural networks working together, and each one does a small part of the job.
  - LLMs are trained by **SGD**, which is a small correction repeated a very great number of times.
- **The only new thing is the kind of sequence.** Everything else in a voice assistant comes from these three ideas.

## p3
- **A conversation is two streams of sound running side by side.** A **stream** is one unbroken row of sound through time, and here Ana's voice and Ben's voice are the two streams.
  - Ben says "mm-hm" while Ana is still talking, which is listening out loud. Ben also starts a turn before Ana has finished hers.
  - Between turns, the gap is only about 0.2 seconds on average, and often there is no gap at all.
  - Ana has three turns and Ben has two, and Ben's first turn begins while Ana is still speaking.
- **So a conversation is not a tidy alternation.** Both people often make sound at the same time.

## p4
- **Duplex is a word from telephone engineering for how a line carries two directions.** A walkie-talkie is **half-duplex**, because it carries one direction at a time and each person waits for "over."
  - A telephone is **full-duplex**, because both directions are open all the time.
  - On a walkie-talkie the reply travels later, only after the first direction has stopped. On a telephone neither direction has to stop.
- **A duplex conversation system is never not listening and never not producing something.** Silence counts as something it produces, so a quiet system is still producing.

## p5
- **Before 2024, a voice assistant was a relay of four systems.** A **relay** is a chain in which each system hands its result to the next, the way runners pass a baton.
  - **Voice activity detection** decides whether the person has stopped talking, and **speech recognition** turns the speech into text.
  - A text LLM writes a reply and is the only part that reasons. **Speech synthesis** then turns the reply into speech.
- **Each system waits for the one before it to finish.** So the four jobs happen one after another.

## p6
- **The relay loses time, tone and overlap.** It loses time because the delays of the four systems add up to seconds, and people answer in a fraction of a second.
  - It loses tone because text carries the words only. A sigh, a laugh and a worried voice are gone.
  - It loses overlap because it needs clean turns. It cannot say "mm-hm," and it cannot be interrupted gracefully.
- **Real conversation has fast answers, tone and overlap.** So the relay is missing things that people use all the time.

## p7
- **Moshi is one model with sound going in and sound coming out.** It takes the place of the four systems, and it hears and speaks all the time.
  - A conversation is a sequence, so one LLM can learn its regularity directly, in sound, with both voices in it.
  - For this to work, sound must become tokens, Moshi must listen and speak at once, its words must stay sensible, and it must be fast enough.
- **Moshi was made by Kyutai, a research lab in Paris.** It was released openly in 2024 (Défossez et al. 2024).

## p8
- **Moshi has four parts, and each part answers one question.** Mimi answers how sound becomes **tokens** (symbols from a fixed list that an LLM takes as input).
  - The two streams answer how Moshi can listen and speak at once. The inner monologue answers how Moshi keeps its words sensible.
  - The two LLMs answer how Moshi can be fast enough. They are also called the two transformers, named the Temporal Transformer and the Depth Transformer.
- **After the four parts comes training.** Training is how the whole system learns.

## p9
- **An LLM wants a few symbols per second, each taken from a fixed list, and sound does not come that way.** Text already comes as symbols, such as "the," "cat," "sat" and "down."
  - Sound comes as 24,000 numbers every second, with no list and no symbols.
  - There are also far too many numbers, because an LLM wants only a few symbols per second.
- **So the first job is to turn sound into tokens.** In Moshi, Mimi stands between the microphone and the LLM.

## p10
- **Mimi is Moshi's ear and mouth, made of two neural networks with a narrow gate between them.** The **encoder** listens and gives tokens, and the **decoder** takes tokens and speaks. Only tokens may pass through the gate.
  - SGD trains both networks so that what comes out sounds like what went in. So the tokens must carry everything that matters about the sound.
  - If the tokens left out something that matters, the decoder could not put it back.
- **Mimi cuts the sound into slices of 80 milliseconds.** That makes 12.5 slices per second.

## p11
- **One second of speech goes from 24,000 numbers to 100 tokens.** There are 12.5 slices per second and each slice gives 8 tokens, so 12.5 slices times 8 tokens gives 100 tokens.
  - Speech is now a sequence of tokens, so an LLM can begin to learn its regularity.
- **The LLM never touches raw sound after this.** It only reads and writes Mimi's tokens, and Mimi turns the tokens back into sound.

## p12
- **Moshi listens and speaks at once by keeping two streams on one clock.** One stream is what Moshi hears and the other is what Moshi says, and the clock ticks every 80 milliseconds. A **tick** is one step of the clock.
  - Both streams advance together at every tick, so both run all the time and nobody is handed the turn.
  - At every tick each stream holds tokens, whether that voice is speaking or quiet.
- **Silence is not a gap in the sequence, because silence is tokens too.** So Moshi is never not listening and never not producing something, which is what duplex is.

## p13
- **Moshi learns when to speak, and nobody programs it.** When the user pauses in mid-thought, Moshi waits, because a short pause in mid-sentence is usually followed by more speech from the same person.
  - When the user finishes a question, Moshi answers almost at once. When the user cuts in, Moshi stops talking, because that is what people do.
  - A relay system would jump in at the pause, and Moshi usually does not.
- **Nobody wrote these rules into the program.** They are regularities of real conversations, and SGD found them.

## p14
- **Sound tokens alone are a hard way to learn language.** One second of talk is about 3 or 4 tokens as text and 100 tokens as sound, so the words are spread thinly.
  - To learn that one word follows another, the model must look across hundreds of sound tokens. So a model that learns from sound alone talks smoothly, but what it says makes less sense.
- **Text LLMs already handle words very well, so Moshi borrows that skill.** Adding a text stream clearly improves the linguistic quality of what the model says.

## p15
- **In the inner monologue, Moshi writes its words as it speaks them.** The **inner monologue** is a row of text above the two rows of sound, and each word is written at the tick where Moshi begins to say it.
  - The dots between words are **padding** (a token for nothing new to write), and about 65 percent of the row is padding.
- **Inside each tick, the word comes first, and then its sound.** So the choice of words is made in text, where LLMs are strong.
  - Only Moshi's own words are written, and the user's speech stays as sound.
  - The makers call it an inner monologue because Moshi is silently writing what it is saying aloud.

## p16
- **Moshi is trained by the same SGD in four steps.** In step 1, Helium, a text LLM with 7 billion weights, learns language. In step 2, the model learns to speak from 7 million hours of audio as a single stream.
  - In step 3, the audio is separated by speaker, and 2,000 hours of phone calls have each side on its own **channel** (a separate recording). The model learns overlap and interruption.
  - In step 4, over 20,000 hours of scripted dialogues teach it to help, in one steady voice.
- **At every step the job is the same, which is to predict the next tokens.** Only the training data changes.

## p17
- **Each of the three ideas became something in Moshi.** The sequence became a conversation, with 17 tokens every 80 milliseconds and both voices in it.
  - The many neural networks are Mimi's encoder and decoder, the Temporal Transformer and the Depth Transformer. SGD trained all of them, step by step.
- **Duplex is not an extra feature added on top.** It is what the sequence looks like when both voices are in it.
  - Listening and speaking at the same time needed no special mechanism, because it followed from putting both voices into the sequence.
