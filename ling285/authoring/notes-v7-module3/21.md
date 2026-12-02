Course: LING285: Human Language and Technology
Title of Lecture: Lecture 21
Date: Tuesday, December 1
Professor: Khalil Iskarous

**Section 1: Three Ideas Behind a Voice Assistant**

- **A voice assistant is a group of LLMs (large language models) put together to converse with humans.** A voice assistant is a system that a person talks with in speech. It is built from three ideas about LLMs.
  - The first idea is that **LLMs learn the regularity of sequences**. A sequence is a row of pieces in order, and its **regularity** is what tends to come next, given what has come so far.
  - The second idea is that **an LLM is many neural networks working together**. Each network does a small part of the job, and no single network does all of it.
  - The third idea is that **they are trained by SGD** (stochastic gradient descent). SGD makes a small correction, and it repeats that correction a very great number of times.

- **A voice assistant is built from these three ideas, and the only new thing is the kind of sequence.** The sequence is now a conversation in sound.
  - The learning stays the same, so the model still learns what tends to come next.

**Section 2: How People Really Talk**

- **A conversation is two streams of sound, running side by side.** A **stream** is one voice over time. Two people, Ana and Ben, are talking, and each of them has a stream.
  - **Ben says "mm-hm" while Ana is still talking.** This is listening out loud. It tells Ana that Ben is listening, and it does not take the turn away from her.
  - **Ben starts before Ana has finished.** For a moment both of them are talking, so one turn does not end cleanly before the next turn begins.
  - **The gap between turns is very short.** It is only about 0.2 seconds on average, and often there is no gap at all.

- **Real conversation is therefore not a tidy alternation.** In a tidy alternation, one person would finish and only then would the other person begin.
  - In real conversation both people can make sound at the same time, so the two streams overlap.

**Section 3: Half-Duplex and Full-Duplex**

- **Duplex describes sound traveling in two directions between two sides.** **Duplex** is an old word from telephone engineering. The two kinds of duplex differ in when each direction is open.
  - **In half-duplex, one direction is open at a time.** A walkie-talkie works this way. One person talks, and the other person waits for the word "over" before answering.
  - **In full-duplex, both directions are open all the time.** A telephone works this way. Both people can talk and hear at the same moment, so nobody has to wait.

- **The two kinds are alike in one way and different in another.** Both carry speech in two directions between two people. In half-duplex the two directions take turns, and in full-duplex they are open together.
  - People talk in full-duplex, because Ben can say "mm-hm" or start early while Ana is still talking.

- **A duplex conversation system listens and speaks at the same time.** There is never a moment when it is not listening, and there is never a moment when it is not producing something.
  - Silence counts as something that the system produces. So a system that is quiet is still producing, and it is still listening.

**Section 4: The Older Voice Assistant as a Relay of Four Systems**

- **Before 2024, most voice assistants were a relay of four systems.** A **relay** means that each system finishes its job and then passes the result to the next system, like passing a baton. The four systems are separate, and they work one after another.
  - First, **voice activity detection** decides whether the person has stopped talking.
  - Next, **speech recognition** turns the speech into text.
  - Then **a text LLM writes a reply**. It is the only part that reasons.
  - Last, **speech synthesis** turns the reply into speech.

- **Each system waits for the one before it to finish.** The reply is heard only after all four systems have done their jobs.

**Section 5: What the Relay Loses**

- **The relay loses three things that real conversation has, which are time, tone and overlap.** Each loss comes from how the relay is built.
  - **The relay loses time because each system adds its own delay.** The delays add up to seconds. People answer in a fraction of a second, so the relay answers much more slowly than a person does.
  - **The relay loses tone because text carries the words only.** Once the speech has become text, everything that is not a word has vanished. A sigh, a laugh and a worried voice are gone.
  - **The relay loses overlap because it needs clean turns.** It has to know whose turn it is, and real conversation does not work that way.

- **Without overlap, the relay cannot do what a human listener does.** It cannot say "mm-hm" while the person is talking, and it cannot be interrupted gracefully.

**Section 6: Moshi as One Model with Sound In and Sound Out**

- **Moshi is one model, with sound going in and sound coming out.** It takes the place of the four systems of the relay. What it hears goes in as sound, and what it says comes out as sound.
  - Both happen all the time. Sound goes into Moshi while sound comes out of it.

- **The idea behind Moshi is that a conversation is a sequence.** LLMs learn the regularity of sequences. So one LLM can learn the regularity of a conversation directly, in sound, with both voices in it.
  - Several things had to be built before one LLM could learn a conversation in sound. Moshi has four parts that do this.
  - Moshi was made by Kyutai, a research lab in Paris, and it was released openly in 2024 (Défossez et al. 2024).

**Section 7: Four Parts of Moshi**

- **Moshi has four parts, and each part answers one question.** The question that a part answers matters more than its name.
  - **The first part is Mimi.** It answers how sound becomes **tokens**, which are the vectors that go into an LLM.
  - **The second part is the two streams.** It answers how Moshi can listen and speak at once.
  - **The third part is the inner monologue.** It answers how Moshi keeps its words sensible.
  - **The fourth part is the two LLMs.** It answers how Moshi can be fast enough. The two LLMs are also called the two transformers, and they are named the Temporal Transformer and the Depth Transformer.

- **These four questions are the difficulties of building an LLM that can hold a duplex conversation.** Sound has to become tokens, the system has to listen and speak at once, its words have to stay sensible, and it has to be fast enough.
  - After the four parts comes the way the whole system is trained.

**Section 8: Sound Does Not Come as Tokens**

- **An LLM learns sequences of symbols.** It wants a few symbols per second, and each symbol has to be taken from a fixed list. A symbol taken from a fixed list is a **token**.
  - **Text already comes as tokens.** The words "the," "cat," "sat" and "down" are already symbols, and each one is taken from a fixed list.
  - **Sound does not come as tokens.** A microphone gives 24,000 numbers every second, and each number is a measurement of air pressure. The numbers are not taken from a list, so sound has no list and no symbols.

- **The first job is therefore to turn sound into tokens.** Something has to stand between the microphone and the LLM.
  - Text and sound are alike because both are sequences. They are different because text arrives as symbols from a fixed list and sound arrives as 24,000 numbers per second.

**Section 9: Mimi Turns Sound into Tokens**

- **Mimi is two neural networks with a narrow gate between them.** Mimi is the ear and the mouth of Moshi.
  - **The encoder listens.** The **encoder** takes the sound that comes in and turns it into tokens.
  - **Only tokens may pass through the gate.** Nothing else from the sound gets through.
  - **The decoder speaks.** The **decoder** takes the tokens and turns them back into sound.

- **SGD trains both networks with one main goal, which is that what comes out should sound like what went in.** Only tokens can pass through the gate, so the decoder has only the tokens to work with.
  - To succeed, the tokens in the middle must therefore carry everything that matters about the sound.

- **Mimi cuts the sound into slices of 80 milliseconds.** That makes 12.5 slices per second.

**Section 10: One Second of Speech Becomes 100 Tokens**

- **After Mimi, one second of speech is 100 tokens.** Before Mimi, one second of speech is 24,000 numbers.
  - Mimi cuts each second into 12.5 slices, and each slice gives 8 tokens. So one second gives 12.5 times 8, which is 100 tokens.
  - Each of the 100 tokens is taken from a fixed list, which is the form that an LLM wants.

- **Speech is now a sequence of tokens, so an LLM can begin to learn its regularity.** Mimi can also turn the tokens back into sound.
  - From this point on, the LLM never touches raw sound. It only reads and writes the tokens that Mimi makes.

**Section 11: Two Streams on One Clock**

- **Moshi listens and speaks at once by keeping two streams on one clock.** One stream is what Moshi hears, which comes in from the microphone. The other stream is what Moshi says, which goes out to the loudspeaker.
  - The clock ticks every 80 milliseconds. A **tick** is one step of the clock.
  - Both streams move forward together, one step at every tick.

- **Both streams run all the time, so nobody is handed the turn.** At every tick each stream holds tokens, whether that voice is speaking or quiet.
  - **Silence is not a gap in the sequence, because silence is tokens too.** When someone is quiet, the stream does not stop, because quiet has its own tokens.

- **The two streams make Moshi a duplex system.** There is never a moment when Moshi is not listening, and there is never a moment when it is not producing something.

**Section 12: When to Speak Is Learned, Not Programmed**

- **Moshi learns when to speak, and no rule in the program tells it.** Three situations make this clear.
  - **When the user pauses in mid-thought, Moshi stays quiet and waits.** This is because, in real conversations, a short pause in the middle of a sentence is usually followed by more speech from the same person. A relay system would jump in at the pause.
  - **When the user finishes a question, Moshi answers almost at once.** The user's question is complete, so an answer follows.
  - **When the user cuts in, Moshi stops talking.** Moshi falls silent because that is what people do when someone speaks over them.

- **Nobody wrote these rules.** They are regularities of real conversations, and SGD found them in sequences with two streams.
  - LLMs learn the regularity of sequences. So a model trained on conversations learns when people wait, when they answer and when they stop.

**Section 13: Sound Tokens Alone Are a Hard Way to Learn Language**

- **One second of talk has far more tokens as sound than as text.** As text, "how are you" is about 3 or 4 tokens. As sound, the same second is 100 tokens.
  - **The words are spread thinly over many sound tokens.** The sound tokens also hold the voice of the speaker and the sound of the room.
  - To learn that one word follows another, the model must look across hundreds of sound tokens. So the regularity of language is diluted, which means it is thinned out among many tokens.

- **A model that learns from sound alone talks smoothly, but what it says makes less sense.**
  - Text LLMs already handle words very well, so Moshi borrows that skill. The makers of Moshi report that adding a text stream clearly improves the linguistic quality of what the model says.

**Section 14: Inner Monologue**

- **In the inner monologue, Moshi writes its words as it speaks them.** The **inner monologue** is a third row, added to the row for the sound Moshi makes and the row for the sound of the user. It holds the text of what Moshi itself is saying.
  - Each word is written at the tick where Moshi begins to say it.
  - Between words there is nothing new to write, so the row is filled with **padding**, which is a token that means nothing new. About 65 percent of the row is padding.

- **Inside each tick the word comes first, then its sound.** Moshi first settles the word, and then it produces the sound of that word.
  - So the choice of words is made in text, where LLMs are strong, and the sound follows. This is how Moshi keeps its words sensible.
  - Only the words of Moshi itself are written. The speech of the user stays as sound.

- **It is called an inner monologue because Moshi is silently writing what it is saying aloud.**

**Section 15: Training in Four Steps**

- **Moshi is trained with the same SGD in four steps, and each step builds on the one before.**
  - **Step 1 is text only.** Helium, a text LLM with 7 billion weights, learns language. Helium becomes the large transformer.
  - **Step 2 is a lot of speech.** The data is 7 million hours of audio as a single stream. The model learns to speak, and to line words up with sound.
  - **Step 3 is two speakers.** The audio is separated by speaker. Then come 2,000 hours of phone calls with each side on its own **channel**, which is a separate recording for each person. The model learns overlap and interruption.
  - **Step 4 is an assistant.** The data is over 20,000 hours of scripted dialogues, spoken by a speech synthesizer. The model learns to help, in one steady voice.

- **At every step the job is the same, which is to predict the next tokens.** Only the training data changes from step to step.
  - The audio in step 2 has only one row. To learn two rows, the model needs recordings in which each person has a separate row, and step 3 supplies them.

**Section 16: What the Three Ideas Became**

- **Each of the three ideas about LLMs became something specific in Moshi.**
  - The idea that LLMs learn sequence regularity became a conversation as the sequence. The sequence has 17 tokens every 80 milliseconds, with both voices in it.
  - The idea of many neural networks became the encoder and the decoder of Mimi, the Temporal Transformer and the Depth Transformer.
  - The idea of training by SGD became all of them trained step by step, always predicting what comes next.

- **Duplex is not an extra feature added on top.** It is what the sequence looks like when both voices are in it.
  - Listening and speaking at the same time did not need a special mechanism. It came from putting both voices into the sequence and letting the model learn it.
