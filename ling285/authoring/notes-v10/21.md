## p2
- **A voice assistant is a group of LLMs put together to converse with humans.** It is built from three ideas about LLMs.
  - The first idea is that LLMs learn the regularity of sequences. The regularity is what tends to come next, given what has come so far.
  - The second idea is that an LLM is many neural networks working together. Each network does a small part of the job.
  - The third idea is that LLMs are trained by **SGD**. SGD is a small correction, repeated a very great number of times.
- **Only one thing is new in a voice assistant.** The new thing is the kind of sequence that the LLMs learn.
  - The three ideas stay the same. Everything in a voice assistant is built from them.

## p3
- **A conversation is two streams of sound.** A **stream** is one unbroken row of sound that runs through time. Ana's voice is one stream. Ben's voice is the other stream.
  - The two streams run side by side. The diagram has a row for Ana and a row for Ben.
  - A bar marks a time when that person is speaking. Ana has three turns, and Ben has two turns.
- **Ben says "mm-hm" while Ana is still talking.** A small boxed bar sits in Ben's row inside Ana's first turn.
  - Saying "mm-hm" is listening out loud. Ben is not taking the turn.
- **Ben starts before Ana has finished.** A shaded band marks that place in the diagram.
  - Inside the band, both people are speaking at the same time.
- **The gap between turns is very short.** It is only about 0.2 seconds on average. Often there is no gap at all.
- **So people do not take tidy turns.** Both streams keep running side by side the whole time.
  - A tidy turn would mean that one person stops before the other starts.
  - The "mm-hm" and the early start both break that pattern.

## p4
- **Duplex is about the two directions of a conversation.** **Duplex** is an old word from telephone engineering. One direction goes from the first person to the second. The other direction goes back the opposite way.
- **Half-duplex carries one direction at a time.**
  - A walkie-talkie is a **half-duplex** line.
  - One person talks, and the other person waits for the word "over."
  - The diagram has one solid arrow and one dashed arrow. The dashed arrow carries the word "later."
- **Full-duplex keeps both directions open all the time.**
  - A telephone is a **full-duplex** line.
  - Both people can talk and hear at the same moment.
  - The diagram has two solid arrows, one for each direction.
- **A duplex conversation system is never not listening.** It is also never not producing something.
  - Silence counts as something the system produces.
  - So a quiet system is still producing, and it is still listening.
- **Real conversation between people is full-duplex.** People say "mm-hm" while the other person talks. People also start before the other person has finished.
  - Both of these need both directions open at once.

## p5
- **Before 2024, a voice assistant was a relay of four systems.** A **relay** is a chain of systems. Each system does its job and hands its result to the next one, the way runners pass a baton.
  - The diagram has four boxes in a row.
  - The result moves from one box to the next.
- **The four systems work in a fixed order.**
  - The first system is **voice activity detection**. It decides whether the person has stopped talking.
  - The second system is **speech recognition**. It turns the person's speech into text.
  - The third system is a text LLM. It reads the text and writes a reply, and it is the only part that reasons.
  - The fourth system is **speech synthesis**. It turns the written reply into speech.
- **Each system waits for the one before it to finish.** So the four jobs happen one after another.
  - Nothing in the relay happens at the same time.
  - The reply cannot be written until the speech is text.
  - The speech does not become text until the person has stopped talking.

## p6
- **The relay loses three things.** They are time, tone and overlap.
- **Time is the first thing the relay loses.**
  - Every system adds its own delay.
  - The delays add up to seconds.
  - People answer in a fraction of a second, so the relay is much slower.
- **Tone is the second thing the relay loses.**
  - Text carries the words only.
  - So everything that is not a word is gone once speech becomes text.
  - A sigh, a laugh and a worried voice are all lost.
- **Overlap is the third thing the relay loses.**
  - The relay needs clean turns, so it has to know whose turn it is.
  - Real conversation does not work that way.
  - The relay cannot say "mm-hm," and it cannot be interrupted gracefully.
- **Real conversation needs all three.** People answer in a fraction of a second. Their voices carry more than words. They also talk over each other.

## p7
- **Moshi is one single model.** It takes the place of the four systems of the relay.
  - Sound goes in, and that sound is what Moshi hears.
  - Sound comes out, and that sound is what Moshi says.
  - Both happen all the time.
- **The idea behind Moshi has three steps.**
  - A conversation is a sequence.
  - LLMs learn the regularity of sequences.
  - So one LLM can learn the regularity of a conversation directly, in sound, with both voices in it.
- **Four things had to be built for this to work.**
  - Sound had to become tokens.
  - The model had to listen and speak at once.
  - Its words had to stay sensible.
  - It had to be fast enough.
- **Moshi was made by Kyutai.** Kyutai is a research lab in Paris. It released Moshi openly in 2024 (Défossez et al. 2024).

## p8
- **Moshi is made of four parts.** Each part answers one question. The question matters more than the name.
- **Part one is called Mimi.**
  - Its question is how sound becomes tokens.
  - A **token** is one symbol taken from a fixed list. Tokens are the input vectors of an LLM.
- **Part two is the two streams.**
  - Its question is how Moshi can listen and speak at once.
- **Part three is the inner monologue.**
  - Its question is how Moshi keeps its words sensible.
- **Part four is the two LLMs.**
  - Its question is how Moshi can be fast enough.
  - The two LLMs are also called the two transformers. They are named the Temporal Transformer and the Depth Transformer.
- **Training comes after the four parts.** Training is how the whole system learns.
  - Training uses SGD, as with every LLM.

## p9
- **An LLM learns sequences of symbols.** It wants a few symbols per second. Each symbol has to come from a fixed list.
- **Text already comes as symbols.** The words "the," "cat," "sat" and "down" are four symbols from a fixed list.
  - So text is ready for an LLM as it is.
- **Sound does not come as symbols.** A microphone gives 24,000 numbers every second.
  - The numbers measure air pressure. They do not come from a list.
  - So sound has no symbols, and it has far too many numbers.
  - An LLM wants only a few symbols per second.
- **So the first job is to turn sound into tokens.** Something has to stand between the microphone and the LLM.
  - In Moshi, that something is Mimi.

## p10
- **Mimi is Moshi's ear and mouth.** Mimi is two neural networks with a narrow gate between them.
  - The **encoder** is the network that listens. Sound goes into it, and tokens come out.
  - The **decoder** is the network that speaks. Tokens go into it, and sound comes out.
  - Only tokens may pass through the gate in the middle.
  - The diagram goes from sound in, to the encoder, to the tokens, to the decoder, to sound out.
- **SGD trains both networks with one main goal.** What comes out should sound like what went in.
  - The decoder gets only the tokens.
  - So the tokens must carry everything that matters about the sound.
  - If the tokens left something out, the decoder could not put it back.
  - Then the output would not sound like the input.
- **Mimi cuts the sound into slices.** Each slice is 80 milliseconds long. That makes 12.5 slices per second.

## p11
- **One second of speech becomes 100 tokens.** The count comes from two numbers.
  - One slice is 80 milliseconds, so there are 12.5 slices per second.
  - Each slice gives 8 tokens.
  - So 12.5 slices times 8 tokens gives 100 tokens per second.
- **The change in size is large.** Before Mimi, one second is 24,000 numbers. After Mimi, one second is 100 tokens.
  - Each token comes from a fixed list.
- **Speech is now a sequence of tokens.** So an LLM can begin to learn its regularity.
- **The LLM never touches raw sound after this.** It only reads and writes Mimi's tokens.
  - Mimi can turn the tokens back into sound.
  - Mimi's encoder makes the tokens that the LLM reads.
  - Mimi's decoder turns the tokens that the LLM writes into sound.

## p12
- **Moshi keeps two streams on one clock.** This is how it listens and speaks at once.
  - One stream is what Moshi hears. It comes in from the microphone.
  - The other stream is what Moshi says. It goes out to the loudspeaker.
- **The clock ticks every 80 milliseconds.** A **tick** is one step of the clock.
  - Both rows move forward together, one column per tick.
  - So every tick has a cell in both rows.
- **Both streams run all the time.** Nobody is handed the turn.
  - In the diagram, dark cells are speech and pale cells are quiet.
  - A quiet row does not stop. Quiet has its own tokens.
  - Both rows have a cell at every one of the 12 ticks.
- **Silence is made of tokens too.** Silence is not a gap in the sequence.
  - So Moshi is never not listening. It is also never not producing something.
  - That is why Moshi is a duplex system.
- **A relay has to know whose turn it is.** Moshi does not, because both of its rows are always running.

## p13
- **When to speak is learned, not programmed.** Three situations make this clear.
  - Each situation has a line for the user and a line for Moshi.
- **The user pauses in mid-thought.**
  - Moshi stays quiet and waits.
  - In real conversations, a short pause in mid-sentence is usually followed by more speech from the same person.
  - A relay system would jump in at the pause.
- **The user finishes a question.**
  - Moshi answers almost at once.
  - A complete question is followed by an answer.
- **The user cuts in on Moshi.**
  - Moshi stops talking and falls silent.
  - People fall silent when someone speaks over them, and Moshi does the same.
- **Nobody wrote any of these rules.** They are not rules in the program.
  - They are regularities of real conversations.
  - SGD found them in sequences with two streams.
  - This is the first idea at work. LLMs learn the regularity of sequences.

## p14
- **Sound tokens alone are a hard way to learn language.** The reason is the number of tokens.
  - As text, one second of talk is about 3 or 4 tokens. The example is "how are you."
  - As sound, the same second is 100 tokens.
  - So the words are spread thinly over many sound tokens.
  - The diagram has three squares for the text and a block of 100 squares for the sound.
- **The regularity of language is diluted in sound.** The model has to learn that one word follows another.
  - To do that, it must look across hundreds of sound tokens.
  - Those tokens also hold the speaker's voice and the sound of the surrounding room.
- **A model that learns from sound alone talks smoothly.** But what it says makes less sense.
  - The speech sounds smooth, but the order of words is hard to learn.
- **Moshi borrows a skill from text LLMs.** Text LLMs already handle words very well.
  - The makers report that adding a text stream clearly improves the linguistic quality of what Moshi says.

## p15
- **The inner monologue is a third row, and it is text.** In the **inner monologue**, Moshi writes its words as it speaks them.
  - The top row is Moshi's words.
  - The middle row is Moshi's sound.
  - The bottom row is the user's sound.
  - All three rows run over the same 12 ticks.
- **Each word is written at the tick where Moshi begins to say it.** The example row holds "Hello," "how," "are" and "you."
- **The dots in the row are padding.** **Padding** is a token for nothing new to write.
  - Between words there is nothing new to write. So those ticks get a dot.
  - About 65 percent of the row is padding.
- **Inside each tick, the word comes first.** The sound of the word comes second.
  - So Moshi chooses its words in text, where LLMs are strong.
  - The sound then follows the word. That keeps the words sensible.
- **Only Moshi's own words are written.** The user's speech stays as sound.
  - No row of text is kept for the user.
  - The makers call it an inner monologue because Moshi is silently writing what it is saying aloud.

## p16
- **Moshi is trained by SGD in four steps.** Each step builds on the one before it.
- **Step 1 is text only.**
  - Helium is a text LLM with 7 billion weights.
  - It learns language, and it becomes the large transformer.
- **Step 2 is a lot of speech.**
  - The data is 7 million hours of audio, as a single stream.
  - The model learns to speak. It also learns to line words up with sound.
- **Step 3 is two speakers.**
  - First the audio is separated by speaker.
  - Then come 2,000 hours of phone calls. Each side of a call is on its own **channel** (a separate recording for one side).
  - The model learns overlap and interruption.
- **Step 4 is an assistant.**
  - The data is over 20,000 hours of scripted dialogues, spoken by a speech synthesizer.
  - The model learns to help, in one steady voice.
- **The job is the same at every step.** The job is to predict the next tokens.
  - Only the training data changes from step to step.
  - The method is SGD every time.

## p17
- **The three ideas each became something in Moshi.** Nothing was added to the list.
- **The first idea was that LLMs learn sequence regularity.**
  - In Moshi, the sequence is a conversation.
  - It holds 17 tokens every 80 milliseconds, with both voices in it.
- **The second idea was that an LLM is many neural networks.**
  - In Moshi, the networks have names.
  - They are Mimi's encoder and decoder, the Temporal Transformer and the Depth Transformer.
- **The third idea was that LLMs are trained by SGD.**
  - SGD trains all of these networks, step by step.
  - They are always predicting what comes next.
- **Duplex is not an extra feature added on top.** It is what the sequence looks like when both voices are in it.
  - So listening and speaking at once needed no special mechanism.
  - It followed from putting both voices into the sequence.
  - The model then learned that sequence.
