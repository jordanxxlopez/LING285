// Module III additions to the modern content pack. Lists are appended and keyed entries are added.
(() => {
 const add = {
 "concepts": {
  "hidden-word": {
   "opening": "**An LLM learns by predicting a hidden word from the words before it**, and each of those words supplies a clue. The relationships between the clue words and the hidden word are interdependencies.",
   "mechanism": "The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "consequence": "The same procedure applies when the signal contains sounds and images as well as words. The content of the signal changes, while guessing a hidden piece and adjusting the weights stays the same.",
   "plain": "The model reads “The chef cracks the” and has to guess the next word. It bets most on “egg,” and after the answer is revealed its weights change a little so the next guess is better."
  },
  "three-forms": {
   "opening": "**Text, speech and images arrive in three different forms**, and only text is already a row of pieces. Speech is air pressure changing in time, and an image is a grid of light.",
   "mechanism": "An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
   "consequence": "The conversion comes before any learning from speech or images. Once all three forms are rows of vectors, one model can read them together.",
   "plain": "Text is easy because “Now crack the egg” is already four pieces in a row. Speech and images have no pieces like that, so they have to be changed into rows of vectors."
  },
  "speech-frames": {
   "opening": "**Speech becomes a row of vectors by slicing time into short frames**, each about 20 milliseconds long. A speech encoder then gives one vector for each slice.",
   "mechanism": "The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "consequence": "One second of speech becomes 50 vectors in time order. The speech is then a row, just like a sentence, so the model can read it one vector after another.",
   "plain": "The sound is cut into slices of about 20 milliseconds. A speech encoder changes each slice into a vector, so one second of speech becomes 50 vectors in order."
  },
  "image-patches": {
   "opening": "**An image becomes a row of vectors by cutting it into patches**, which are small squares of the image. The patches are laid out in reading order, and a vision encoder gives one vector for each patch.",
   "mechanism": "Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "consequence": "Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors.",
   "plain": "The image is cut into small squares called patches. The patches are placed in a row in reading order, and a vision encoder changes each patch into a vector."
  },
  "cross-modal": {
   "opening": "**Image patches, speech frames and words can be placed in one row**, with the last word hidden. The earlier words still give clues, and the other senses now give clues as well.",
   "mechanism": "A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "consequence": "The game is the same as with text alone. The model guesses the hidden piece from the pieces it can read, and the only change is that some clues come from other senses.",
   "plain": "The patches, the frames and the words all sit in one row. The model still guesses the hidden word, and now an image patch or a sound can help as well as the earlier words."
  },
  "three-views": {
   "opening": "**“Three cute puppies” is one event given in three forms**, an image, the spoken phrase and the written words. Training places all three in one row.",
   "mechanism": "The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "consequence": "Because the three forms describe the same event, a piece hidden in one form can be guessed with help from the other two. The speech in the example was made with a speech synthesizer.",
   "plain": "The same phrase is given as an image, as speech and as text. All three are put in one row, and the model has to guess whichever piece is hidden."
  },
  "train-word": {
   "opening": "**In the first training example the hidden piece is the word after “three cute”**, and the image and the sound settle the guess. The row holds the image, the sound and the words.",
   "mechanism": "With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "consequence": "The model bet 0.85 on the true word, so the error is small and the weights move only a little. A smaller bet on the true word would be a larger error and would move the weights more.",
   "plain": "From the words “three cute” alone, the model cannot tell which ending is right. The image and the sound point to “puppies,” so the model bets most on it, and its weights then need only a small change."
  },
  "train-frame": {
   "opening": "**In the second training example the hidden piece is a frame of sound**, predicted from left to right. This is like teaching the model to speak a sentence it was given.",
   "mechanism": "The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "consequence": "A frame is a column of numbers for the energy in each frequency band. The guess is close but not exact, and the difference between the guess and the truth is the error that nudges the weights.",
   "plain": "The model guesses the next slice of sound. The sound so far helps the most, the words say which sound comes next, and the image backs up the words."
  },
  "train-patch": {
   "opening": "**In the third training example the hidden piece is a patch of the image**, predicted in reading order. This is like teaching the model to draw what it was told.",
   "mechanism": "The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
   "consequence": "The guess is a puppy ear in the average colour of the first two puppies, but the true puppy is dark. The colour is the biggest error because no clue gave it. Only systems that also produce images are trained this way.",
   "plain": "The model guesses the next square of the image. The earlier squares and the words tell it a puppy ear belongs there, but nothing tells it the colour."
  },
  "clue-table": {
   "opening": "**Any piece of the row can be the hidden one**, and the words, the sound and the image each give a clue for it. The clue from the same sense does a different job from the other two.",
   "mechanism": "A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
   "consequence": "Training on all three senses together helps because each sense fills gaps the others leave. A model with one sense alone would have only the clues about how the signal continues.",
   "plain": "Whatever piece is hidden, each sense gives a clue. The same sense says how the signal carries on, and the other senses say what is being described."
  },
  "talking-back": {
   "opening": "**The model speaks by predicting codes for sound**. Sound is compressed into discrete codes that work like new words in the vocabulary, and a decoder turns the predicted codes back into sound.",
   "mechanism": "The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
   "consequence": "Three things are new, which are a shared currency of vectors in one row, data where the senses appear together, and a schedule that protects what was already learned. What stays the same is finding the dependencies in the signal.",
   "plain": "Sound is changed into codes, and the model guesses the next code the same way it guesses the next word. A decoder then changes the codes back into sound."
  },
  "three-ideas": {
   "opening": "**A voice assistant is built from three ideas about LLMs**, and none of the three is new. LLMs learn the regularity of sequences, an LLM is many neural networks working together, and those networks are trained by SGD.",
   "mechanism": "Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.",
   "consequence": "A voice assistant is a group of LLMs put together to converse with humans. The three ideas stay the same, and the only new thing is the kind of sequence.",
   "plain": "An LLM learns what tends to come next in a sequence. It is made of many neural networks that each do a small part of the job, and SGD trains them with a small correction repeated a very great number of times."
  },
  "real-talk": {
   "opening": "**People in a conversation do not take tidy turns**. Ana speaks three times and Ben speaks twice, and their speech overlaps in two places.",
   "mechanism": "Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.",
   "consequence": "A conversation is therefore two streams of sound running side by side. A **stream** is one continuous run of sound over time, and each person has one.",
   "plain": "Ana talks and Ben talks, but they do not wait neatly for each other. Ben says “mm-hm” while Ana is speaking and starts talking before she has finished, so their voices overlap."
  },
  "duplex": {
   "opening": "**Duplex** is an old word from telephone engineering for a line that carries sound in two directions. **In half-duplex only one direction is open at a time, and in full-duplex both directions are open all the time**.",
   "mechanism": "A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.",
   "consequence": "A duplex conversation system keeps both directions open all the time, so it is never not listening and never not producing something. Silence counts as something it produces.",
   "plain": "On a walkie-talkie only one person can talk at a time, and the other waits for “over.” On a telephone both people can talk and listen at once, and a duplex conversation system works like the telephone."
  },
  "relay": {
   "opening": "**Before 2024, a voice assistant was a relay of four systems**. A **relay** is a chain in which each system does its job and then passes the result to the next, like runners passing a baton.",
   "mechanism": "**Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.",
   "consequence": "Each system waits for the one before it to finish. The text LLM is the only part that reasons, and what reaches it is text.",
   "plain": "Four separate systems work one after another. The first decides that the person has stopped talking, the second turns the speech into text, the third is a text LLM that writes a reply, and the fourth turns the reply into speech."
  },
  "relay-loss": {
   "opening": "**The relay loses time, tone and overlap**. Each loss comes from passing speech through four separate systems with text in the middle.",
   "mechanism": "Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.",
   "consequence": "The relay also needs clean turns because it has to know whose turn it is. It cannot say “mm-hm” and it cannot be interrupted gracefully, so it cannot overlap the way people do.",
   "plain": "The relay is slow because four delays add up to seconds. It also drops everything that is not a word, such as a sigh or a laugh, and it cannot deal with two voices at once."
  },
  "moshi-one-model": {
   "opening": "**Moshi is one model with sound going in and sound coming out**. It takes the place of the four systems of the relay, and the hearing and the speaking both happen all the time.",
   "mechanism": "A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence.",
   "consequence": "What Moshi hears is sound and what Moshi says is sound, so the speech does not have to become text in between. Moshi was made by Kyutai, a research lab in Paris, and was released openly in 2024 (Défossez et al. 2024).",
   "plain": "Moshi does not pass speech through four systems. It is one model that takes sound in and gives sound out, and it learns the regularity of a conversation with both voices in it."
  },
  "four-parts": {
   "opening": "**Moshi has four parts, and each part answers one question**. The parts are Mimi, the two streams, the inner monologue and the two LLMs.",
   "mechanism": "Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible.",
   "consequence": "The two LLMs, which are also called the two transformers, answer how Moshi can be fast enough. Each question is a difficulty that had to be solved before one model could hold a conversation in sound.",
   "plain": "Each part of Moshi is there to answer one question. Mimi turns sound into tokens, the two streams let Moshi listen and speak at once, the inner monologue keeps its words sensible, and the two LLMs make it fast enough."
  },
  "sound-not-tokens": {
   "opening": "**Sound does not come as tokens, and an LLM learns sequences of tokens**. A token is one symbol taken from a fixed list.",
   "mechanism": "Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols.",
   "consequence": "An LLM wants a few symbols per second, each one taken from a fixed list. So the first job is to turn sound into tokens, and something has to stand between the microphone and the LLM.",
   "plain": "Words are already symbols from a fixed list, so text is ready for an LLM. Sound is 24,000 numbers every second with no list behind them, so it has to be turned into tokens first."
  },
  "mimi": {
   "opening": "**Mimi turns sound into tokens and turns tokens back into sound**. It is two neural networks with a narrow gate between them, and only tokens may pass through the gate.",
   "mechanism": "The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.",
   "consequence": "Only tokens pass the gate, so the tokens must carry everything that matters about the sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second.",
   "plain": "Mimi is Moshi’s ear and mouth. Its encoder listens and turns sound into tokens, and its decoder turns tokens back into sound, so the tokens have to hold everything that matters about the sound."
  },
  "hundred-tokens": {
   "opening": "**After Mimi, one second of speech is 100 tokens**. Before Mimi, the same second was 24,000 numbers.",
   "mechanism": "One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second.",
   "consequence": "Speech is now a sequence of tokens, each from a fixed list, so an LLM can begin to learn its regularity. From here on the LLM never touches raw sound and only reads and writes Mimi’s tokens.",
   "plain": "Mimi cuts each second into 12.5 slices and gives 8 tokens for each slice. That makes 100 tokens for one second of speech, in place of 24,000 numbers."
  },
  "two-streams": {
   "opening": "**Moshi listens and speaks at once by keeping two streams on one clock**. One stream is what Moshi hears from the microphone, and the other is what Moshi says to the loudspeaker.",
   "mechanism": "The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.",
   "consequence": "When someone is quiet the stream does not stop, because silence is tokens too. So Moshi is never not listening and never not producing something, which is what makes it a duplex system.",
   "plain": "Moshi keeps two rows of tokens, one for what it hears and one for what it says. Both rows get new tokens every 80 milliseconds, even when someone is quiet, so Moshi is always listening and always producing something."
  },
  "learned-timing": {
   "opening": "**Moshi learns when to speak, and nobody programs it**. It handles a pause in mid-thought, a finished question and an interruption in three different ways.",
   "mechanism": "When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.",
   "consequence": "None of this is a rule in the program. These are regularities of real conversations with two streams, and SGD found them, while a relay system would jump in at the pause.",
   "plain": "Moshi waits when the user pauses in the middle of a thought, answers almost at once when a question is finished, and stops talking when the user cuts in. Nobody wrote these as rules, because Moshi learned them from real conversations."
  },
  "sound-alone": {
   "opening": "**Sound tokens alone are a hard way to learn language**, because the words are spread thinly over many sound tokens. One second of talk is about 3 or 4 tokens as text and 100 tokens as sound.",
   "mechanism": "As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens.",
   "consequence": "A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill by adding a text stream.",
   "plain": "One second of talk is 3 or 4 tokens as text but 100 tokens as sound. The words are spread thinly over the sound tokens, so a model that learns from sound alone talks smoothly but makes less sense."
  },
  "inner-monologue": {
   "opening": "**Moshi writes its own words as text while it speaks them**, and this third stream is the **inner monologue**. It runs on the same clock as the two sound streams.",
   "mechanism": "Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.",
   "consequence": "Inside each tick the word comes first and its sound comes after. So the choice of words is made in text, where LLMs are strong, and the sound follows. Only Moshi’s own words are written, and the user’s speech stays as sound.",
   "plain": "Moshi silently writes each word at the moment it starts to say it. It settles the word first and then makes the sound of it, so its words stay sensible."
  },
  "training-steps": {
   "opening": "**Moshi is trained by the same SGD in four steps**, and each step builds on the one before. At every step the job is the same, which is to predict the next tokens.",
   "mechanism": "First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound.",
   "consequence": "Next the audio is separated by speaker, followed by 2,000 hours of phone calls with each side on its own **channel** (its own separate recording), so the model learns overlap and interruption. Last, over 20,000 hours of scripted dialogues spoken by a speech synthesizer teach it to help in one steady voice.",
   "plain": "Moshi learns in four steps. It learns language from text, then learns to speak from a great deal of audio, then learns overlap from recordings that keep the two speakers apart, and last learns to help from scripted dialogues."
  },
  "ideas-became": {
   "opening": "**Each of the three ideas became a part of Moshi**, and nothing was added to the list. The sequence became a conversation, the many networks got names, and SGD trained all of them.",
   "mechanism": "The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next.",
   "consequence": "Duplex is not an extra feature added on top. It is what the sequence looks like when both voices are in it, so listening and speaking at the same time did not need a special mechanism.",
   "plain": "Moshi learns a sequence, and the sequence is a conversation with both voices in it. Moshi is many neural networks, and SGD trains all of them to predict what comes next."
  }
 },
 "guides": [
  {
   "id": "modern-guide-m3-conversion",
   "moduleId": "module3",
   "title": "Explain how speech and images become rows of vectors.",
   "points": [
    {
     "concept": "three-forms",
     "collection": "lecture19",
     "pages": [
      10
     ]
    },
    {
     "concept": "speech-frames",
     "collection": "lecture19",
     "pages": [
      11
     ]
    },
    {
     "concept": "image-patches",
     "collection": "lecture19",
     "pages": [
      12
     ]
    }
   ],
   "question": "What do the conversion of speech and the conversion of an image have in common?",
   "answer": "Both are cut into small pieces that stay in order, and an encoder gives **one vector for each piece**. Speech is cut in time into frames, and an image is cut in space into patches."
  },
  {
   "id": "modern-guide-m3-cross-modal",
   "moduleId": "module3",
   "title": "Explain how clues cross from one sense to another.",
   "points": [
    {
     "concept": "hidden-word",
     "collection": "lecture19",
     "pages": [
      9
     ]
    },
    {
     "concept": "cross-modal",
     "collection": "lecture19",
     "pages": [
      13
     ]
    },
    {
     "concept": "three-views",
     "collection": "lecture19",
     "pages": [
      14
     ]
    }
   ],
   "question": "What changes when image patches and speech frames are placed in the same row as the words?",
   "answer": "The game stays the same, because the model still guesses the hidden piece. **Some of the clues now come from other senses**, and these links are cross-modal dependencies."
  },
  {
   "id": "modern-guide-m3-training",
   "moduleId": "module3",
   "title": "Follow a hidden word, a hidden sound frame and a hidden image patch through training.",
   "points": [
    {
     "concept": "train-word",
     "collection": "lecture19",
     "pages": [
      15
     ]
    },
    {
     "concept": "train-frame",
     "collection": "lecture19",
     "pages": [
      16
     ]
    },
    {
     "concept": "train-patch",
     "collection": "lecture19",
     "pages": [
      17
     ]
    }
   ],
   "question": "In all three training examples, what decides how much the weights change?",
   "answer": "The size of the error decides it. **A guess close to the truth gives a small error and a small nudge**, and a guess far from the truth gives a larger error and a larger nudge."
  },
  {
   "id": "modern-guide-m3-clues",
   "moduleId": "module3",
   "title": "Separate same-sense clues from other-sense clues, and explain how the model talks back.",
   "points": [
    {
     "concept": "clue-table",
     "collection": "lecture19",
     "pages": [
      18
     ]
    },
    {
     "concept": "talking-back",
     "collection": "lecture19",
     "pages": [
      19
     ]
    }
   ],
   "question": "Why does training on words, sound and images together help?",
   "answer": "A clue from the same sense says how the signal continues, and clues from the other senses say what the thing is. **Each sense fills gaps the others leave**."
  },
  {
   "id": "modern-guide-m3-l21-duplex",
   "moduleId": "module3",
   "title": "Explain what a duplex conversation system is.",
   "points": [
    {
     "concept": "real-talk",
     "collection": "lecture21",
     "pages": [
      3
     ]
    },
    {
     "concept": "duplex",
     "collection": "lecture21",
     "pages": [
      4
     ]
    },
    {
     "concept": "two-streams",
     "collection": "lecture21",
     "pages": [
      12
     ]
    }
   ],
   "question": "What is a Duplex Conversation System?",
   "answer": "A duplex conversation system keeps both directions open all the time, as a telephone does. **It is never not listening and never not producing something**, and silence counts as something it produces. Moshi does this with two streams that both get tokens at every tick."
  },
  {
   "id": "modern-guide-m3-l21-relay",
   "moduleId": "module3",
   "title": "Explain how the older relay of four systems works and what it loses.",
   "points": [
    {
     "concept": "relay",
     "collection": "lecture21",
     "pages": [
      5
     ]
    },
    {
     "concept": "relay-loss",
     "collection": "lecture21",
     "pages": [
      6
     ]
    },
    {
     "concept": "moshi-one-model",
     "collection": "lecture21",
     "pages": [
      7
     ]
    }
   ],
   "question": "What happens to a conversation when it is passed through a relay of four systems?",
   "answer": "The conversation loses time, tone and overlap. **The delays of four systems add up to seconds, text carries the words only, and the relay needs clean turns**. Moshi is one model with sound in and sound out, so the speech does not pass through four systems."
  },
  {
   "id": "modern-guide-m3-l21-difficulties",
   "moduleId": "module3",
   "title": "Name the difficulties of constructing an LLM for duplex conversation and the part of Moshi that answers each.",
   "points": [
    {
     "concept": "four-parts",
     "collection": "lecture21",
     "pages": [
      8
     ]
    },
    {
     "concept": "sound-not-tokens",
     "collection": "lecture21",
     "pages": [
      9
     ]
    },
    {
     "concept": "two-streams",
     "collection": "lecture21",
     "pages": [
      12
     ]
    },
    {
     "concept": "sound-alone",
     "collection": "lecture21",
     "pages": [
      14
     ]
    }
   ],
   "question": "Name some of the difficulties involved in constructing an LLM for duplex conversation?",
   "answer": "One difficulty is that sound does not come as tokens, so Mimi has to turn sound into tokens. **The model also has to listen and speak at once, keep its words sensible and be fast enough**. Two streams on one clock, the inner monologue and the two LLMs answer these three."
  },
  {
   "id": "modern-guide-m3-l21-tokens",
   "moduleId": "module3",
   "title": "Follow sound through Mimi until one second of speech is 100 tokens.",
   "points": [
    {
     "concept": "mimi",
     "collection": "lecture21",
     "pages": [
      10
     ]
    },
    {
     "concept": "hundred-tokens",
     "collection": "lecture21",
     "pages": [
      11
     ]
    }
   ],
   "question": "Why can an LLM learn from speech after Mimi but not before?",
   "answer": "An LLM can learn from speech after Mimi because the speech is then a sequence of tokens from a fixed list. **Before Mimi one second is 24,000 numbers with no list, and after Mimi it is 100 tokens**. Mimi’s decoder can also turn the tokens back into sound."
  },
  {
   "id": "modern-guide-m3-l21-learning",
   "moduleId": "module3",
   "title": "Explain what Moshi learns from data, from when to speak to how to help.",
   "points": [
    {
     "concept": "three-ideas",
     "collection": "lecture21",
     "pages": [
      2
     ]
    },
    {
     "concept": "learned-timing",
     "collection": "lecture21",
     "pages": [
      13
     ]
    },
    {
     "concept": "inner-monologue",
     "collection": "lecture21",
     "pages": [
      15
     ]
    },
    {
     "concept": "training-steps",
     "collection": "lecture21",
     "pages": [
      16
     ]
    },
    {
     "concept": "ideas-became",
     "collection": "lecture21",
     "pages": [
      17
     ]
    }
   ],
   "question": "Why does Moshi have no written rule for when to speak?",
   "answer": "Moshi has no written rule because when to speak is a regularity of real conversations. **SGD found these regularities in sequences with two streams**, so Moshi waits at a pause in mid-thought, answers a finished question and stops when the user cuts in."
  }
 ],
 "asked": [
  {
   "concept": "speech-frames",
   "collection": "lecture19",
   "pages": [
    10,
    11,
    12
   ],
   "title": "Explain the conversion of speech and images into rows of vectors.",
   "moduleId": "module3",
   "items": [
    {
     "question": "How many vectors does one second of speech become, and why?",
     "answer": "One second of speech becomes 50 vectors. **Each slice of about 20 milliseconds gives one vector**, and 50 slices of that length fill one second."
    },
    {
     "question": "Why are the patches of an image laid out in reading order?",
     "answer": "Reading order gives the patches a first piece and a last piece. **The image becomes a sequence**, like a sentence, that the model can read as a row."
    },
    {
     "question": "What happens to the number of vectors when the patches are made smaller?",
     "answer": "The number of vectors goes up. **Smaller patches mean more patches for the same image**, and each patch gives one vector."
    }
   ]
  },
  {
   "concept": "train-word",
   "collection": "lecture19",
   "pages": [
    15,
    16,
    17
   ],
   "title": "Explain what each clue gives and how the error changes the weights.",
   "moduleId": "module3",
   "items": [
    {
     "question": "Why are the bets spread out when the model has only the words “three cute”?",
     "answer": "Many endings fit after “three cute,” such as “kittens,” “puppies” and “babies.” **The words alone do not say which ending is right**."
    },
    {
     "question": "The model bet 0.85 on the true word. Is the nudge to the weights large or small?",
     "answer": "The nudge is small. **A large bet on the truth is a small error**, and a small error moves the weights only a little."
    },
    {
     "question": "Why did the model get the colour of the third puppy wrong?",
     "answer": "It guessed the average colour of the first two puppies. **No clue in the words, the sound or the earlier patches said the third puppy would be dark**."
    }
   ]
  },
  {
   "concept": "clue-table",
   "collection": "lecture19",
   "pages": [
    13,
    18,
    19
   ],
   "title": "Explain the two kinds of clue and what stays the same.",
   "moduleId": "module3",
   "items": [
    {
     "question": "What does a clue from the same sense tell the model?",
     "answer": "It tells the model how the signal continues. **Grammar, smooth formants, and fur and background are the three examples**."
    },
    {
     "question": "What do clues from the other senses tell the model?",
     "answer": "They tell the model what the thing is. **Here they say puppies, three of them**."
    },
    {
     "question": "What stays the same when the signal holds words, sounds and images?",
     "answer": "The learning rule stays the same. **The model still finds the dependencies in the signal** by guessing a hidden piece and nudging its weights."
    }
   ]
  },
  {
   "concept": "duplex",
   "collection": "lecture21",
   "pages": [
    3,
    4,
    12
   ],
   "title": "Explain duplex and how two streams make a system duplex.",
   "moduleId": "module3",
   "items": [
    {
     "question": "What is a Duplex Conversation System?",
     "answer": "A duplex conversation system is a system in which both directions are open all the time. **It is never not listening and never not producing something**. Silence counts as something it produces, because silence is tokens too."
    },
    {
     "question": "What is a similarity and a difference between a walkie-talkie and a telephone?",
     "answer": "Both carry speech between two people in two directions. **The walkie-talkie is half-duplex, so one direction is open at a time, while the telephone is full-duplex, so both directions are open all the time**."
    },
    {
     "question": "What happens to Moshi’s two streams when nobody is speaking?",
     "answer": "Both streams keep running. This is because silence is not a gap in the sequence. **Silence is tokens too, so each stream still gets tokens at every tick**."
    }
   ]
  },
  {
   "concept": "sound-not-tokens",
   "collection": "lecture21",
   "pages": [
    8,
    9,
    12,
    14
   ],
   "title": "Name the difficulties of constructing an LLM for duplex conversation.",
   "moduleId": "module3",
   "items": [
    {
     "question": "Name some of the difficulties involved in constructing an LLM for duplex conversation?",
     "answer": "Sound does not come as tokens, so it has to be turned into tokens first. **The model must also listen and speak at once, keep its words sensible when the words are spread thinly over sound tokens, and be fast enough**. The older relay could not do this, because it loses time, tone and overlap."
    },
    {
     "question": "Why is sound harder for an LLM to read than text?",
     "answer": "Sound is harder to read because it does not come as tokens. **Text is already symbols from a fixed list, while sound is 24,000 numbers every second with no list and no symbols**, and an LLM wants a few symbols per second."
    },
    {
     "question": "Why is it hard to learn language from sound tokens alone?",
     "answer": "It is hard because one second of talk is 100 sound tokens and only about 3 or 4 text tokens. **The words are spread thinly over the sound tokens**, so the model must look across hundreds of tokens to learn that one word follows another."
    }
   ]
  },
  {
   "concept": "relay-loss",
   "collection": "lecture21",
   "pages": [
    5,
    6,
    7
   ],
   "title": "Explain the relay of four systems and what it loses.",
   "moduleId": "module3",
   "items": [
    {
     "question": "Which of the four systems in the relay reasons?",
     "answer": "The text LLM is the only part that reasons. **It writes the reply after speech recognition has turned the speech into text**, and the other three systems detect the end of speech, write the speech as text and speak the reply."
    },
    {
     "question": "Why does the relay answer more slowly than a person?",
     "answer": "The relay answers more slowly because each system waits for the one before it to finish. **Every system adds a delay, so the delays add up to seconds**, while people answer in a fraction of a second."
    },
    {
     "question": "What does Moshi do differently from the relay?",
     "answer": "Moshi is one model with sound in and sound out. **The relay passes speech through four systems with text in the middle, while Moshi learns the conversation directly in sound with both voices in it**."
    }
   ]
  },
  {
   "concept": "inner-monologue",
   "collection": "lecture21",
   "pages": [
    13,
    15,
    16,
    17
   ],
   "title": "Explain what Moshi learns and how its words stay sensible.",
   "moduleId": "module3",
   "items": [
    {
     "question": "What happens if the user pauses in the middle of a sentence?",
     "answer": "Moshi stays quiet and waits. This is because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. **Moshi learned that regularity, while a relay system would jump in**."
    },
    {
     "question": "Why does the word come before its sound inside each tick?",
     "answer": "The word comes first so that the choice of words is made in text. **LLMs are strong in text**, so Moshi settles the word first and the sound of the word follows."
    },
    {
     "question": "What does Moshi learn at each of the four steps of training?",
     "answer": "Moshi learns language first, from text only. **It then learns to speak, then learns overlap between two speakers, and last learns to help in one steady voice**. At every step the job is to predict the next tokens."
    }
   ]
  }
 ],
 "qa": [
  {
   "id": "modern-qa-lecture19-levels-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "levels",
   "kind": "slides",
   "question": "How do a neuron, a network and an agentic system describe different levels of organization?",
   "answer": [
    "A neuron combines inputs, a network combines processing stages and an agentic system connects task-performing models. **They describe different levels of organization**.",
    "An agentic system connects models through messages and assigned tasks. Its graph of interactions sits outside the hidden processing layers of an individual model.",
    "Shared numerical operations can remain useful as the organization becomes more complex. Adding a higher level does not make the lower-level operations disappear."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-levels-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "levels",
   "kind": "slides",
   "question": "Why do lower-level computations remain relevant as a system gains more organization?",
   "answer": [
    "The higher organization is built from the lower computations. **A larger system still relies on the weighted transformations performed inside its models**.",
    "An agentic system connects models through messages and assigned tasks. Its graph of interactions sits outside the hidden processing layers of an individual model.",
    "Shared numerical operations can remain useful as the organization becomes more complex. Adding a higher level does not make the lower-level operations disappear."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-heads-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "heads",
   "kind": "slides",
   "question": "How do parallel attention heads differ from successive layers?",
   "answer": [
    "Heads contribute alongside one another within a layer, while layers transform representations successively. **Parallel contribution differs from depth**.",
    "A layer combines information from its heads before passing representations onward. The next layer can then operate on information that already incorporates those relationships.",
    "The expert analogy describes specialized computational contributions rather than separate people or guaranteed interpretable skills. Multiple heads in one layer are not the same as multiple complete agents exchanging messages."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-heads-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "heads",
   "kind": "slides",
   "question": "Why is an attention head different from an agent assigned a checking task?",
   "answer": [
    "A head is part of internal model processing, while an agent is a model assigned a task in a larger system. **The two belong to different levels of organization**.",
    "A layer combines information from its heads before passing representations onward. The next layer can then operate on information that already incorporates those relationships.",
    "The expert analogy describes specialized computational contributions rather than separate people or guaranteed interpretable skills. Multiple heads in one layer are not the same as multiple complete agents exchanging messages."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-dynamic-depth-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "dynamic-depth",
   "kind": "slides",
   "question": "What relationship connects repeated state updates with transformation through network depth?",
   "answer": [
    "The output state of one transformation becomes the input to another. **Repeated change is the useful common relationship**.",
    "Following one value through the layers makes the changing representation visible. Different layers can have different learned weights, so the analogy concerns repeated transformation rather than identical numerical rules at every layer.",
    "An output can become the input to another processing step in both cases. The comparison links physical change and learned computation without requiring an LLM layer to be a physical spring."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-dynamic-depth-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "dynamic-depth",
   "kind": "slides",
   "question": "Why does the dynamical-system analogy not require every layer to have identical weights?",
   "answer": [
    "Different layers can apply different learned transformations. **The analogy concerns a sequence of states rather than one identical numerical matrix**.",
    "Following one value through the layers makes the changing representation visible. Different layers can have different learned weights, so the analogy concerns repeated transformation rather than identical numerical rules at every layer.",
    "An output can become the input to another processing step in both cases. The comparison links physical change and learned computation without requiring an LLM layer to be a physical spring."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-next-token-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "next-token",
   "kind": "slides",
   "question": "What stays the same when next-item prediction is applied to different kinds of vectors?",
   "answer": [
    "The items are represented as ordered vectors and the task predicts a continuation from context. **Their original materials can differ without changing that general organization**.",
    "The model uses the available context to assign probabilities to possible continuations. Learning improves those probabilities when the actual continuation supplies feedback.",
    "A token’s position in the sequence and its context help determine what should come next. The prediction task stays recognizable even when the represented material changes from words to another kind of signal."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-next-token-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "next-token",
   "kind": "slides",
   "question": "How does the available context shape a distribution over continuations?",
   "answer": [
    "Context changes which continuations fit and how strongly each is supported. **A distribution can express both restriction and appropriate uncertainty**.",
    "The model uses the available context to assign probabilities to possible continuations. Learning improves those probabilities when the actual continuation supplies feedback.",
    "A token’s position in the sequence and its context help determine what should come next. The prediction task stays recognizable even when the represented material changes from words to another kind of signal."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-phonotactics-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "phonotactics",
   "kind": "slides",
   "question": "How do onset, vowel and coda position constrain a possible English sound sequence?",
   "answer": [
    "The syllable position changes which combinations fit, with onset before the vowel and coda after it. **Allowed sound sequences depend on that structure**.",
    "An onset occurs before a syllable’s vowel, and a coda occurs after it. A cluster that works across a syllable boundary does not necessarily work at the beginning of a syllable.",
    "The spelling examples provide clues to these restrictions, but letters and speech sounds are different units. The beginning of knee, for example, contains written k even though its ordinary pronunciation does not begin with /k/."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-phonotactics-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "phonotactics",
   "kind": "slides",
   "question": "Why can a cluster allowed across a syllable boundary fail within an onset?",
   "answer": [
    "A boundary can put the consonants into different syllable positions. **A cross-boundary cluster does not have to be a valid single onset**.",
    "An onset occurs before a syllable’s vowel, and a coda occurs after it. A cluster that works across a syllable boundary does not necessarily work at the beginning of a syllable.",
    "The spelling examples provide clues to these restrictions, but letters and speech sounds are different units. The beginning of knee, for example, contains written k even though its ordinary pronunciation does not begin with /k/."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-letter-guess-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "letter-guess",
   "kind": "slides",
   "question": "How does guessing a next letter expose learned restrictions on word beginnings?",
   "answer": [
    "A beginning limits which completions fit familiar word patterns. **Correct prediction reflects sensitivity to those learned restrictions**.",
    "Some beginnings permit many continuations while others sharply restrict the possibilities. A probability distribution can express that difference by spreading probability broadly or concentrating it on fewer choices.",
    "Learning from many such completions can capture regularities without receiving a separate verbal rule for each one. The spelling exercise probes useful language knowledge while remaining distinct from a complete description of English phonology."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-letter-guess-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "letter-guess",
   "kind": "slides",
   "question": "Why are some continuation distributions broad while others are concentrated?",
   "answer": [
    "Some contexts permit many plausible continuations and others permit few. **The distribution should reflect that difference in uncertainty**.",
    "Some beginnings permit many continuations while others sharply restrict the possibilities. A probability distribution can express that difference by spreading probability broadly or concentrating it on fewer choices.",
    "Learning from many such completions can capture regularities without receiving a separate verbal rule for each one. The spelling exercise probes useful language knowledge while remaining distinct from a complete description of English phonology."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-software-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "software",
   "kind": "slides",
   "question": "How do explicit programs, learned weights and communicating agents organize a task differently?",
   "answer": [
    "Explicit procedures state operations, learned parameters encode relationships from examples, and communicating models organize connected tasks. **The categories distinguish how task behavior is supplied**.",
    "An explicitly written program specifies operations in a language such as Python. A trained network instead stores useful input-to-output relationships in its weights, while an agentic arrangement can ask models to draft, check and revise the result.",
    "These forms can work together in one system rather than replacing every earlier operation. Natural-language instructions can organize agents that still rely on trained parameters and executable software."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-software-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "software",
   "kind": "slides",
   "question": "Why can Software 1.0, 2.0 and 3.0 work together rather than replacing one another?",
   "answer": [
    "An agentic arrangement can use trained models that run through executable programs. **The three forms can therefore contribute to one system together**.",
    "An explicitly written program specifies operations in a language such as Python. A trained network instead stores useful input-to-output relationships in its weights, while an agentic arrangement can ask models to draft, check and revise the result.",
    "These forms can work together in one system rather than replacing every earlier operation. Natural-language instructions can organize agents that still rely on trained parameters and executable software."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-hidden-word-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "hidden-word",
   "kind": "slides",
   "question": "How does an LLM learn from the sentence “The chef cracks the ?”",
   "answer": [
    "It guesses the hidden word from the earlier words and then adjusts its weights. **Each revealed answer nudges the weights so the right word gets a bigger bet**.",
    "The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
    "The same procedure applies when the signal contains sounds and images as well as words. The content of the signal changes, while guessing a hidden piece and adjusting the weights stays the same."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-hidden-word-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "hidden-word",
   "kind": "slides",
   "question": "Why does the model spread its bets over “egg,” “nut” and “code”?",
   "answer": [
    "The model does not know the hidden word, and several words could follow. **The earlier words make “egg” the most likely, so it receives the largest bet**.",
    "The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
    "The same procedure applies when the signal contains sounds and images as well as words. The content of the signal changes, while guessing a hidden piece and adjusting the weights stays the same."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-three-forms-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "three-forms",
   "kind": "slides",
   "question": "Why is text easier for an LLM to read than speech or an image?",
   "answer": [
    "Text is already a row of pieces, and each piece can become a vector. **Speech and images do not arrive as rows of pieces**.",
    "An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
    "The conversion comes before any learning from speech or images. Once all three forms are rows of vectors, one model can read them together."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-three-forms-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "three-forms",
   "kind": "slides",
   "question": "Why do speech and images have to be converted before an LLM can use them?",
   "answer": [
    "An LLM can read only a row of vectors. **Speech is air pressure changing in time and an image is a grid of light, so neither is a row of vectors until it is converted**.",
    "An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
    "The conversion comes before any learning from speech or images. Once all three forms are rows of vectors, one model can read them together."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-speech-frames-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "speech-frames",
   "kind": "slides",
   "question": "How is speech turned into a row of vectors?",
   "answer": [
    "The sound is cut into frames of about 20 milliseconds and passed through a speech encoder. **One vector comes out for each slice, in time order**.",
    "The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
    "One second of speech becomes 50 vectors in time order. The speech is then a row, just like a sentence, so the model can read it one vector after another."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-speech-frames-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "speech-frames",
   "kind": "slides",
   "question": "Why does one second of speech become 50 vectors?",
   "answer": [
    "Each slice gives one vector. **Fifty slices of about 20 milliseconds fill one second, so one second gives 50 vectors**.",
    "The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
    "One second of speech becomes 50 vectors in time order. The speech is then a row, just like a sentence, so the model can read it one vector after another."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-image-patches-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "image-patches",
   "kind": "slides",
   "question": "How is an image turned into a row of vectors?",
   "answer": [
    "A grid cuts the image into patches, and the patches are laid out in reading order. **A vision encoder then gives one vector for each patch**.",
    "Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
    "Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-image-patches-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "image-patches",
   "kind": "slides",
   "question": "Why does one image give hundreds of vectors in real systems?",
   "answer": [
    "Real systems use patches of only 14 to 16 pixels. **Smaller patches mean many more patches for the same image, so there are hundreds of vectors**.",
    "Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
    "Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-cross-modal-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "cross-modal",
   "kind": "slides",
   "question": "What is a cross-modal dependency?",
   "answer": [
    "It is a link in which a piece from one sense helps predict a piece from another sense. **A patch containing an egg helping to predict a word is one example**.",
    "A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
    "The game is the same as with text alone. The model guesses the hidden piece from the pieces it can read, and the only change is that some clues come from other senses."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-cross-modal-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "cross-modal",
   "kind": "slides",
   "question": "What stays the same when image patches and speech frames join the words in one row?",
   "answer": [
    "The game stays the same. **The model still guesses the hidden piece from the pieces it can read, and the earlier words still give clues**.",
    "A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
    "The game is the same as with text alone. The model guesses the hidden piece from the pieces it can read, and the only change is that some clues come from other senses."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-three-views-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "three-views",
   "kind": "slides",
   "question": "What do the image, the spectrogram and the words of “three cute puppies” have in common?",
   "answer": [
    "They are three views of one event. **Training puts all three into one row and hides one piece for the model to guess**.",
    "The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
    "Because the three forms describe the same event, a piece hidden in one form can be guessed with help from the other two. The speech in the example was made with a speech synthesizer."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-three-views-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "three-views",
   "kind": "slides",
   "question": "How is the spectrogram of the spoken phrase read?",
   "answer": [
    "Time runs from left to right and a higher position means a higher frequency. **A darker area means more energy, and each thin column is one frame**.",
    "The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
    "Because the three forms describe the same event, a piece hidden in one form can be guessed with help from the other two. The speech in the example was made with a speech synthesizer."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-word-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-word",
   "kind": "slides",
   "question": "How do the model’s bets change when the image and the sound are added to “three cute”?",
   "answer": [
    "With the words alone the bets are spread over several endings. **With the image and the sound, the bet piles up on “puppies”**.",
    "With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
    "The model bet 0.85 on the true word, so the error is small and the weights move only a little. A smaller bet on the true word would be a larger error and would move the weights more."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-word-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-word",
   "kind": "slides",
   "question": "Why is the nudge to the weights small in the first training example?",
   "answer": [
    "The model is graded on how much it bet on the true word. **It bet 0.85 on “puppies,” so the error is small and the weights move only a little**.",
    "With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
    "The model bet 0.85 on the true word, so the error is small and the weights move only a little. A smaller bet on the true word would be a larger error and would move the weights more."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-frame-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-frame",
   "kind": "slides",
   "question": "Which clues help the model predict a hidden sound frame?",
   "answer": [
    "The earlier frames, the words and the image all help. **The earlier frames help most because the voice and the formants change smoothly**.",
    "The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
    "A frame is a column of numbers for the energy in each frequency band. The guess is close but not exact, and the difference between the guess and the truth is the error that nudges the weights."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-frame-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-frame",
   "kind": "slides",
   "question": "What is the error when the model guesses a sound frame?",
   "answer": [
    "A frame is a column of energy values, one for each frequency band. **The error is how far each guessed value is from the true value**.",
    "The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
    "A frame is a column of numbers for the energy in each frequency band. The guess is close but not exact, and the difference between the guess and the truth is the error that nudges the weights."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-patch-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-patch",
   "kind": "slides",
   "question": "Which clues help the model predict a hidden image patch?",
   "answer": [
    "The earlier patches, the words and the sound all help. **The earlier patches give two puppies, and “three” says one more must appear**.",
    "The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
    "The guess is a puppy ear in the average colour of the first two puppies, but the true puppy is dark. The colour is the biggest error because no clue gave it. Only systems that also produce images are trained this way."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-train-patch-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-patch",
   "kind": "slides",
   "question": "Why is the colour the biggest error in the third training example?",
   "answer": [
    "The model guessed the average colour of the first two puppies. **No clue in the words, the sound or the earlier patches said the third puppy would be dark**.",
    "The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
    "The guess is a puppy ear in the average colour of the first two puppies, but the true puppy is dark. The colour is the biggest error because no clue gave it. Only systems that also produce images are trained this way."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-clue-table-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "clue-table",
   "kind": "slides",
   "question": "What does a clue from the same sense as the hidden piece mostly say?",
   "answer": [
    "It mostly says how the signal continues. **Clues from the other senses mostly say what the thing is**.",
    "A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
    "Training on all three senses together helps because each sense fills gaps the others leave. A model with one sense alone would have only the clues about how the signal continues."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-clue-table-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "clue-table",
   "kind": "slides",
   "question": "Why does training on words, sound and images together help?",
   "answer": [
    "Each sense gives a kind of clue the others do not. **Each sense fills gaps the others leave**.",
    "A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
    "Training on all three senses together helps because each sense fills gaps the others leave. A model with one sense alone would have only the clues about how the signal continues."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-talking-back-1",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "talking-back",
   "kind": "slides",
   "question": "How does the model talk back?",
   "answer": [
    "Sound is compressed into discrete codes that work like new words. **The model predicts the next code like the next word, and a decoder turns the codes back into sound**.",
    "The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
    "Three things are new, which are a shared currency of vectors in one row, data where the senses appear together, and a schedule that protects what was already learned. What stays the same is finding the dependencies in the signal."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ]
  },
  {
   "id": "modern-qa-lecture19-talking-back-2",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "talking-back",
   "kind": "slides",
   "question": "What is new and what stays the same when a model is trained on words, sounds and images?",
   "answer": [
    "The new things are a shared currency of vectors, data where the senses appear together, and a schedule that protects what was learned. **The learning rule stays the same, which is finding the dependencies in the signal**.",
    "The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
    "Three things are new, which are a shared currency of vectors in one row, data where the senses appear together, and a schedule that protects what was already learned. What stays the same is finding the dependencies in the signal."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ]
  },
  {
   "id": "modern-connection-m3-conversion",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "three-forms",
   "kind": "connections",
   "question": "What do the conversion of speech and the conversion of an image have in common?",
   "answer": [
    "Both are cut into small pieces that stay in order, and an encoder gives **one vector for each piece**. Speech is cut in time into frames, and an image is cut in space into patches."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    },
    {
     "collection": "lecture19",
     "page": 11
    },
    {
     "collection": "lecture19",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-connection-m3-cross-modal",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "hidden-word",
   "kind": "connections",
   "question": "What changes when image patches and speech frames are placed in the same row as the words?",
   "answer": [
    "The game stays the same, because the model still guesses the hidden piece. **Some of the clues now come from other senses**, and these links are cross-modal dependencies."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    },
    {
     "collection": "lecture19",
     "page": 13
    },
    {
     "collection": "lecture19",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-connection-m3-training",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "train-word",
   "kind": "connections",
   "question": "In all three training examples, what decides how much the weights change?",
   "answer": [
    "The size of the error decides it. **A guess close to the truth gives a small error and a small nudge**, and a guess far from the truth gives a larger error and a larger nudge."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    },
    {
     "collection": "lecture19",
     "page": 16
    },
    {
     "collection": "lecture19",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-connection-m3-clues",
   "moduleId": "module3",
   "lectureId": "lecture19",
   "concept": "clue-table",
   "kind": "connections",
   "question": "Why does training on words, sound and images together help?",
   "answer": [
    "A clue from the same sense says how the signal continues, and clues from the other senses say what the thing is. **Each sense fills gaps the others leave**."
   ],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    },
    {
     "collection": "lecture19",
     "page": 19
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-three-ideas-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "three-ideas",
   "kind": "slides",
   "question": "Why can a voice assistant be built from the same ideas as a text LLM?",
   "answer": [
    "A voice assistant can be built from the same ideas because it is a group of LLMs put together to converse with humans. **The only new thing is the kind of sequence the LLMs learn**.",
    "Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.",
    "A voice assistant is a group of LLMs put together to converse with humans. The three ideas stay the same, and the only new thing is the kind of sequence."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-three-ideas-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "three-ideas",
   "kind": "slides",
   "question": "Describe in your own words what it means for an LLM to learn the regularity of a sequence.",
   "answer": [
    "Learning the regularity of a sequence is learning what tends to come next, given what has come so far. **The LLM goes by what is already in the sequence to predict what follows**.",
    "Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.",
    "A voice assistant is a group of LLMs put together to converse with humans. The three ideas stay the same, and the only new thing is the kind of sequence."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-real-talk-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "real-talk",
   "kind": "slides",
   "question": "Why is a conversation two streams of sound and not one speaker after another?",
   "answer": [
    "A conversation is two streams of sound because both people can make sound at the same time. **Ben says “mm-hm” while Ana is talking and starts before she has finished**, so the two voices run side by side.",
    "Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.",
    "A conversation is therefore two streams of sound running side by side. A **stream** is one continuous run of sound over time, and each person has one."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-real-talk-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "real-talk",
   "kind": "slides",
   "question": "Describe in your own words how people really take turns in a conversation.",
   "answer": [
    "People do not take clean turns. **The gap between turns is only about 0.2 seconds on average, and often there is no gap at all**, because one person can start before the other has finished or say “mm-hm” while listening.",
    "Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.",
    "A conversation is therefore two streams of sound running side by side. A **stream** is one continuous run of sound over time, and each person has one."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-duplex-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "duplex",
   "kind": "slides",
   "question": "What is a similarity and a difference between half-duplex and full-duplex?",
   "answer": [
    "Both carry sound in two directions between two sides. **Half-duplex opens one direction at a time, while full-duplex keeps both directions open all the time**, so only full-duplex lets both sides talk and hear at once.",
    "A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.",
    "A duplex conversation system keeps both directions open all the time, so it is never not listening and never not producing something. Silence counts as something it produces."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-duplex-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "duplex",
   "kind": "slides",
   "question": "What is a Duplex Conversation System?",
   "answer": [
    "A duplex conversation system is a system in which both directions are open all the time. **It is never not listening and never not producing something**, and silence counts as something it produces.",
    "A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.",
    "A duplex conversation system keeps both directions open all the time, so it is never not listening and never not producing something. Silence counts as something it produces."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-relay-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "relay",
   "kind": "slides",
   "question": "Describe in your own words how the older voice assistant produces a spoken reply.",
   "answer": [
    "The older voice assistant produces a spoken reply by passing the work through four systems in order. **Voice activity detection decides the person has stopped, speech recognition turns the speech into text, a text LLM writes a reply, and speech synthesis turns the reply into speech**.",
    "**Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.",
    "Each system waits for the one before it to finish. The text LLM is the only part that reasons, and what reaches it is text."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-relay-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "relay",
   "kind": "slides",
   "question": "Why does nothing else in the relay start until the person has stopped talking?",
   "answer": [
    "Nothing else starts because each system waits for the one before it to finish. **The first system is voice activity detection, and its job is to decide whether the person has stopped talking**, so the other three systems wait for that decision.",
    "**Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.",
    "Each system waits for the one before it to finish. The text LLM is the only part that reasons, and what reaches it is text."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-relay-loss-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "relay-loss",
   "kind": "slides",
   "question": "Why does the relay lose the tone of a voice?",
   "answer": [
    "The relay loses the tone of a voice because it turns the speech into text. **Text carries the words only**, so a sigh, a laugh or a worried voice is gone.",
    "Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.",
    "The relay also needs clean turns because it has to know whose turn it is. It cannot say “mm-hm” and it cannot be interrupted gracefully, so it cannot overlap the way people do."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-relay-loss-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "relay-loss",
   "kind": "slides",
   "question": "What happens if a person says “mm-hm” or cuts in while a relay system is working?",
   "answer": [
    "The relay cannot deal with it gracefully. This is because the relay needs clean turns and has to know whose turn it is. **Overlap is lost, so the relay cannot say “mm-hm” and cannot be interrupted gracefully**.",
    "Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.",
    "The relay also needs clean turns because it has to know whose turn it is. It cannot say “mm-hm” and it cannot be interrupted gracefully, so it cannot overlap the way people do."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-moshi-one-model-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "moshi-one-model",
   "kind": "slides",
   "question": "What is a similarity and a difference between the relay and Moshi?",
   "answer": [
    "Both take in a person’s speech and answer in speech. **The relay passes the speech through four separate systems with text in the middle, while Moshi is one model with sound in and sound out**, so Moshi learns the conversation directly in sound.",
    "A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence.",
    "What Moshi hears is sound and what Moshi says is sound, so the speech does not have to become text in between. Moshi was made by Kyutai, a research lab in Paris, and was released openly in 2024 (Défossez et al. 2024)."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-moshi-one-model-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "moshi-one-model",
   "kind": "slides",
   "question": "Why can one LLM learn a conversation?",
   "answer": [
    "One LLM can learn a conversation because a conversation is a sequence. **LLMs learn the regularity of sequences**, so an LLM can learn what tends to come next when both voices are in the sequence.",
    "A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence.",
    "What Moshi hears is sound and what Moshi says is sound, so the speech does not have to become text in between. Moshi was made by Kyutai, a research lab in Paris, and was released openly in 2024 (Défossez et al. 2024)."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-four-parts-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "four-parts",
   "kind": "slides",
   "question": "Why does Moshi need four parts?",
   "answer": [
    "Moshi needs four parts because four questions had to be answered. **Sound has to become tokens, the model has to listen and speak at once, its words have to stay sensible, and it has to be fast enough**.",
    "Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible.",
    "The two LLMs, which are also called the two transformers, answer how Moshi can be fast enough. Each question is a difficulty that had to be solved before one model could hold a conversation in sound."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-four-parts-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "four-parts",
   "kind": "slides",
   "question": "Describe in your own words what part four of Moshi is for.",
   "answer": [
    "Part four answers how Moshi can be fast enough. **Its answer is two LLMs, which are also called the two transformers**, and they are named the Temporal Transformer and the Depth Transformer.",
    "Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible.",
    "The two LLMs, which are also called the two transformers, answer how Moshi can be fast enough. Each question is a difficulty that had to be solved before one model could hold a conversation in sound."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-sound-not-tokens-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "sound-not-tokens",
   "kind": "slides",
   "question": "What is a similarity and a difference between text and sound as input for an LLM?",
   "answer": [
    "Both text and sound can hold the same words. **Text is already symbols taken from a fixed list, while sound is 24,000 numbers every second with no list and no symbols**, so only sound has to be turned into tokens first.",
    "Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols.",
    "An LLM wants a few symbols per second, each one taken from a fixed list. So the first job is to turn sound into tokens, and something has to stand between the microphone and the LLM."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-sound-not-tokens-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "sound-not-tokens",
   "kind": "slides",
   "question": "Why is turning sound into tokens the first job?",
   "answer": [
    "Turning sound into tokens is the first job because an LLM learns sequences of symbols. **Sound gives 24,000 numbers every second and none of them comes from a fixed list**, so the LLM cannot learn from sound until it becomes tokens.",
    "Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols.",
    "An LLM wants a few symbols per second, each one taken from a fixed list. So the first job is to turn sound into tokens, and something has to stand between the microphone and the LLM."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-mimi-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "mimi",
   "kind": "slides",
   "question": "Why must Mimi’s tokens carry everything that matters about the sound?",
   "answer": [
    "The tokens must carry everything that matters because only tokens may pass from the encoder to the decoder. **The sound that comes out has to sound like the sound that went in**, so the decoder has to rebuild the sound from the tokens alone.",
    "The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.",
    "Only tokens pass the gate, so the tokens must carry everything that matters about the sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-mimi-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "mimi",
   "kind": "slides",
   "question": "What is a similarity and a difference between Mimi’s encoder and decoder?",
   "answer": [
    "Both are neural networks, and SGD trains both with the same main goal. **The encoder turns sound into tokens, while the decoder turns tokens back into sound**, so the encoder is the ear and the decoder is the mouth.",
    "The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.",
    "Only tokens pass the gate, so the tokens must carry everything that matters about the sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-hundred-tokens-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "hundred-tokens",
   "kind": "slides",
   "question": "Why does one second of speech become 100 tokens?",
   "answer": [
    "One second of speech becomes 100 tokens because Mimi cuts it into slices of 80 milliseconds and gives 8 tokens for each slice. A second holds 12.5 slices of that length. **So 12.5 slices times 8 tokens is 100 tokens per second**.",
    "One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second.",
    "Speech is now a sequence of tokens, each from a fixed list, so an LLM can begin to learn its regularity. From here on the LLM never touches raw sound and only reads and writes Mimi’s tokens."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-hundred-tokens-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "hundred-tokens",
   "kind": "slides",
   "question": "What happens to the LLM’s input once Mimi has turned speech into tokens?",
   "answer": [
    "The LLM’s input becomes a sequence of tokens, each from a fixed list. **The LLM never touches raw sound and only reads and writes Mimi’s tokens**, so it can begin to learn the regularity of speech.",
    "One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second.",
    "Speech is now a sequence of tokens, each from a fixed list, so an LLM can begin to learn its regularity. From here on the LLM never touches raw sound and only reads and writes Mimi’s tokens."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-two-streams-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "two-streams",
   "kind": "slides",
   "question": "Describe in your own words how Moshi can listen and speak at once.",
   "answer": [
    "Moshi listens and speaks at once by keeping two streams that move forward on the same clock. **At every tick of 80 milliseconds, one stream gets tokens for what Moshi hears and the other gets tokens for what Moshi says**.",
    "The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.",
    "When someone is quiet the stream does not stop, because silence is tokens too. So Moshi is never not listening and never not producing something, which is what makes it a duplex system."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-two-streams-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "two-streams",
   "kind": "slides",
   "question": "Why is silence made of tokens too?",
   "answer": [
    "Silence is made of tokens because a stream does not stop when someone is quiet. **Quiet has its own tokens, so silence is not a gap in the sequence**, and both streams have tokens at every tick.",
    "The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.",
    "When someone is quiet the stream does not stop, because silence is tokens too. So Moshi is never not listening and never not producing something, which is what makes it a duplex system."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-learned-timing-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "learned-timing",
   "kind": "slides",
   "question": "Why does Moshi stay quiet when the user pauses in mid-thought?",
   "answer": [
    "Moshi stays quiet because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. **Moshi learned this regularity from two-stream sequences**, so it waits, while a relay system would jump in.",
    "When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.",
    "None of this is a rule in the program. These are regularities of real conversations with two streams, and SGD found them, while a relay system would jump in at the pause."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-learned-timing-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "learned-timing",
   "kind": "slides",
   "question": "What happens if the user starts talking while Moshi is speaking?",
   "answer": [
    "Moshi stops talking. This is because people fall silent when someone speaks over them, and that is a regularity of real conversations. **Nobody wrote it as a rule, and SGD found it**.",
    "When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.",
    "None of this is a rule in the program. These are regularities of real conversations with two streams, and SGD found them, while a relay system would jump in at the pause."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-sound-alone-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "sound-alone",
   "kind": "slides",
   "question": "Why does a model that learns from sound alone make less sense?",
   "answer": [
    "A model that learns from sound alone makes less sense because the words are spread thinly over many sound tokens. **To learn that one word follows another, the model must look across hundreds of sound tokens of voice and room**, so the regularity of language is hard to find.",
    "As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens.",
    "A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill by adding a text stream."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-sound-alone-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "sound-alone",
   "kind": "slides",
   "question": "What is a similarity and a difference between one second of talk as text and as sound?",
   "answer": [
    "Both hold the same words, such as “how are you.” **As text the second is about 3 or 4 tokens, while as sound it is 100 tokens**, so the words are spread thinly in sound.",
    "As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens.",
    "A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill by adding a text stream."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-inner-monologue-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "inner-monologue",
   "kind": "slides",
   "question": "Why does the inner monologue keep Moshi’s words sensible?",
   "answer": [
    "The inner monologue keeps Moshi’s words sensible because inside each tick the word comes first and its sound comes after. **The choice of words is made in text, where LLMs are strong**, and the sound follows the word.",
    "Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.",
    "Inside each tick the word comes first and its sound comes after. So the choice of words is made in text, where LLMs are strong, and the sound follows. Only Moshi’s own words are written, and the user’s speech stays as sound."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-inner-monologue-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "inner-monologue",
   "kind": "slides",
   "question": "What is a similarity and a difference between how Moshi’s speech and the user’s speech are kept?",
   "answer": [
    "Both are kept as sound tokens on the same clock. **Only Moshi’s own words are also written as text, while the user’s speech stays as sound**.",
    "Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.",
    "Inside each tick the word comes first and its sound comes after. So the choice of words is made in text, where LLMs are strong, and the sound follows. Only Moshi’s own words are written, and the user’s speech stays as sound."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-training-steps-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "training-steps",
   "kind": "slides",
   "question": "Why are the phone calls recorded with each side on its own channel?",
   "answer": [
    "Each side is on its own channel because the model has to learn two streams. **The 7 million hours of audio are a single stream, while the phone calls keep the two speakers apart**, so the phone calls are where the model learns overlap and interruption.",
    "First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound.",
    "Next the audio is separated by speaker, followed by 2,000 hours of phone calls with each side on its own **channel** (its own separate recording), so the model learns overlap and interruption. Last, over 20,000 hours of scripted dialogues spoken by a speech synthesizer teach it to help in one steady voice."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-training-steps-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "training-steps",
   "kind": "slides",
   "question": "Describe in your own words what stays the same across the four steps of training.",
   "answer": [
    "The job and the method stay the same at every step. **The model always predicts the next tokens, and SGD corrects its weights**, while the data changes from text to speech to two speakers to scripted dialogues.",
    "First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound.",
    "Next the audio is separated by speaker, followed by 2,000 hours of phone calls with each side on its own **channel** (its own separate recording), so the model learns overlap and interruption. Last, over 20,000 hours of scripted dialogues spoken by a speech synthesizer teach it to help in one steady voice."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-ideas-became-1",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "ideas-became",
   "kind": "slides",
   "question": "Why is duplex not an extra feature added on top of Moshi?",
   "answer": [
    "Duplex is not an extra feature because it is what the sequence looks like when both voices are in it. **Listening and speaking at the same time came from putting both voices into the sequence and letting the model learn it**, so no special mechanism was needed.",
    "The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next.",
    "Duplex is not an extra feature added on top. It is what the sequence looks like when both voices are in it, so listening and speaking at the same time did not need a special mechanism."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture21-ideas-became-2",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "ideas-became",
   "kind": "slides",
   "question": "Describe in your own words what each of the three ideas became in Moshi.",
   "answer": [
    "Each idea became a part of Moshi. **The sequence became a conversation with both voices in it, the many neural networks became Mimi’s encoder and decoder and the two transformers, and SGD trained all of them** to predict what comes next.",
    "The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next.",
    "Duplex is not an extra feature added on top. It is what the sequence looks like when both voices are in it, so listening and speaking at the same time did not need a special mechanism."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-connection-m3-l21-duplex",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "real-talk",
   "kind": "connections",
   "question": "What is a Duplex Conversation System?",
   "answer": [
    "A duplex conversation system keeps both directions open all the time, as a telephone does. **It is never not listening and never not producing something**, and silence counts as something it produces. Moshi does this with two streams that both get tokens at every tick."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    },
    {
     "collection": "lecture21",
     "page": 4
    },
    {
     "collection": "lecture21",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-connection-m3-l21-relay",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "relay",
   "kind": "connections",
   "question": "What happens to a conversation when it is passed through a relay of four systems?",
   "answer": [
    "The conversation loses time, tone and overlap. **The delays of four systems add up to seconds, text carries the words only, and the relay needs clean turns**. Moshi is one model with sound in and sound out, so the speech does not pass through four systems."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    },
    {
     "collection": "lecture21",
     "page": 6
    },
    {
     "collection": "lecture21",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-connection-m3-l21-difficulties",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "four-parts",
   "kind": "connections",
   "question": "Name some of the difficulties involved in constructing an LLM for duplex conversation?",
   "answer": [
    "One difficulty is that sound does not come as tokens, so Mimi has to turn sound into tokens. **The model also has to listen and speak at once, keep its words sensible and be fast enough**. Two streams on one clock, the inner monologue and the two LLMs answer these three."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    },
    {
     "collection": "lecture21",
     "page": 9
    },
    {
     "collection": "lecture21",
     "page": 12
    },
    {
     "collection": "lecture21",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-connection-m3-l21-tokens",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "mimi",
   "kind": "connections",
   "question": "Why can an LLM learn from speech after Mimi but not before?",
   "answer": [
    "An LLM can learn from speech after Mimi because the speech is then a sequence of tokens from a fixed list. **Before Mimi one second is 24,000 numbers with no list, and after Mimi it is 100 tokens**. Mimi’s decoder can also turn the tokens back into sound."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    },
    {
     "collection": "lecture21",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-connection-m3-l21-learning",
   "moduleId": "module3",
   "lectureId": "lecture21",
   "concept": "three-ideas",
   "kind": "connections",
   "question": "Why does Moshi have no written rule for when to speak?",
   "answer": [
    "Moshi has no written rule because when to speak is a regularity of real conversations. **SGD found these regularities in sequences with two streams**, so Moshi waits at a pause in mid-thought, answers a finished question and stops when the user cuts in."
   ],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    },
    {
     "collection": "lecture21",
     "page": 13
    },
    {
     "collection": "lecture21",
     "page": 15
    },
    {
     "collection": "lecture21",
     "page": 16
    },
    {
     "collection": "lecture21",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-levels-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "levels",
   "kind": "slides",
   "question": "How do a neuron, a network and an agentic system describe different levels of organization?",
   "answer": [
    "A neuron combines inputs, a network combines processing stages and an agentic system connects task-performing models. **They describe different levels of organization**.",
    "An agentic system connects models through messages and assigned tasks. Its graph of interactions sits outside the hidden processing layers of an individual model.",
    "Shared numerical operations can remain useful as the organization becomes more complex. Adding a higher level does not make the lower-level operations disappear."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-levels-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "levels",
   "kind": "slides",
   "question": "Why do lower-level computations remain relevant as a system gains more organization?",
   "answer": [
    "The higher organization is built from the lower computations. **A larger system still relies on the weighted transformations performed inside its models**.",
    "An agentic system connects models through messages and assigned tasks. Its graph of interactions sits outside the hidden processing layers of an individual model.",
    "Shared numerical operations can remain useful as the organization becomes more complex. Adding a higher level does not make the lower-level operations disappear."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 2
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-heads-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "heads",
   "kind": "slides",
   "question": "How do parallel attention heads differ from successive layers?",
   "answer": [
    "Heads contribute alongside one another within a layer, while layers transform representations successively. **Parallel contribution differs from depth**.",
    "A layer combines information from its heads before passing representations onward. The next layer can then operate on information that already incorporates those relationships.",
    "The expert analogy describes specialized computational contributions rather than separate people or guaranteed interpretable skills. Multiple heads in one layer are not the same as multiple complete agents exchanging messages."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-heads-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "heads",
   "kind": "slides",
   "question": "Why is an attention head different from an agent assigned a checking task?",
   "answer": [
    "A head is part of internal model processing, while an agent is a model assigned a task in a larger system. **The two belong to different levels of organization**.",
    "A layer combines information from its heads before passing representations onward. The next layer can then operate on information that already incorporates those relationships.",
    "The expert analogy describes specialized computational contributions rather than separate people or guaranteed interpretable skills. Multiple heads in one layer are not the same as multiple complete agents exchanging messages."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 3
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-dynamic-depth-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "dynamic-depth",
   "kind": "slides",
   "question": "What relationship connects repeated state updates with transformation through network depth?",
   "answer": [
    "The output state of one transformation becomes the input to another. **Repeated change is the useful common relationship**.",
    "Following one value through the layers makes the changing representation visible. Different layers can have different learned weights, so the analogy concerns repeated transformation rather than identical numerical rules at every layer.",
    "An output can become the input to another processing step in both cases. The comparison links physical change and learned computation without requiring an LLM layer to be a physical spring."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-dynamic-depth-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "dynamic-depth",
   "kind": "slides",
   "question": "Why does the dynamical-system analogy not require every layer to have identical weights?",
   "answer": [
    "Different layers can apply different learned transformations. **The analogy concerns a sequence of states rather than one identical numerical matrix**.",
    "Following one value through the layers makes the changing representation visible. Different layers can have different learned weights, so the analogy concerns repeated transformation rather than identical numerical rules at every layer.",
    "An output can become the input to another processing step in both cases. The comparison links physical change and learned computation without requiring an LLM layer to be a physical spring."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 4
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-next-token-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "next-token",
   "kind": "slides",
   "question": "What stays the same when next-item prediction is applied to different kinds of vectors?",
   "answer": [
    "The items are represented as ordered vectors and the task predicts a continuation from context. **Their original materials can differ without changing that general organization**.",
    "The model uses the available context to assign probabilities to possible continuations. Learning improves those probabilities when the actual continuation supplies feedback.",
    "A token’s position in the sequence and its context help determine what should come next. The prediction task stays recognizable even when the represented material changes from words to another kind of signal."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-next-token-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "next-token",
   "kind": "slides",
   "question": "How does the available context shape a distribution over continuations?",
   "answer": [
    "Context changes which continuations fit and how strongly each is supported. **A distribution can express both restriction and appropriate uncertainty**.",
    "The model uses the available context to assign probabilities to possible continuations. Learning improves those probabilities when the actual continuation supplies feedback.",
    "A token’s position in the sequence and its context help determine what should come next. The prediction task stays recognizable even when the represented material changes from words to another kind of signal."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 5
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-phonotactics-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "phonotactics",
   "kind": "slides",
   "question": "How do onset, vowel and coda position constrain a possible English sound sequence?",
   "answer": [
    "The syllable position changes which combinations fit, with onset before the vowel and coda after it. **Allowed sound sequences depend on that structure**.",
    "An onset occurs before a syllable’s vowel, and a coda occurs after it. A cluster that works across a syllable boundary does not necessarily work at the beginning of a syllable.",
    "The spelling examples provide clues to these restrictions, but letters and speech sounds are different units. The beginning of knee, for example, contains written k even though its ordinary pronunciation does not begin with /k/."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-phonotactics-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "phonotactics",
   "kind": "slides",
   "question": "Why can a cluster allowed across a syllable boundary fail within an onset?",
   "answer": [
    "A boundary can put the consonants into different syllable positions. **A cross-boundary cluster does not have to be a valid single onset**.",
    "An onset occurs before a syllable’s vowel, and a coda occurs after it. A cluster that works across a syllable boundary does not necessarily work at the beginning of a syllable.",
    "The spelling examples provide clues to these restrictions, but letters and speech sounds are different units. The beginning of knee, for example, contains written k even though its ordinary pronunciation does not begin with /k/."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 6
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-letter-guess-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "letter-guess",
   "kind": "slides",
   "question": "How does guessing a next letter expose learned restrictions on word beginnings?",
   "answer": [
    "A beginning limits which completions fit familiar word patterns. **Correct prediction reflects sensitivity to those learned restrictions**.",
    "Some beginnings permit many continuations while others sharply restrict the possibilities. A probability distribution can express that difference by spreading probability broadly or concentrating it on fewer choices.",
    "Learning from many such completions can capture regularities without receiving a separate verbal rule for each one. The spelling exercise probes useful language knowledge while remaining distinct from a complete description of English phonology."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-letter-guess-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "letter-guess",
   "kind": "slides",
   "question": "Why are some continuation distributions broad while others are concentrated?",
   "answer": [
    "Some contexts permit many plausible continuations and others permit few. **The distribution should reflect that difference in uncertainty**.",
    "Some beginnings permit many continuations while others sharply restrict the possibilities. A probability distribution can express that difference by spreading probability broadly or concentrating it on fewer choices.",
    "Learning from many such completions can capture regularities without receiving a separate verbal rule for each one. The spelling exercise probes useful language knowledge while remaining distinct from a complete description of English phonology."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 7
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-software-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "software",
   "kind": "slides",
   "question": "How do explicit programs, learned weights and communicating agents organize a task differently?",
   "answer": [
    "Explicit procedures state operations, learned parameters encode relationships from examples, and communicating models organize connected tasks. **The categories distinguish how task behavior is supplied**.",
    "An explicitly written program specifies operations in a language such as Python. A trained network instead stores useful input-to-output relationships in its weights, while an agentic arrangement can ask models to draft, check and revise the result.",
    "These forms can work together in one system rather than replacing every earlier operation. Natural-language instructions can organize agents that still rely on trained parameters and executable software."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-software-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "software",
   "kind": "slides",
   "question": "Why can Software 1.0, 2.0 and 3.0 work together rather than replacing one another?",
   "answer": [
    "An agentic arrangement can use trained models that run through executable programs. **The three forms can therefore contribute to one system together**.",
    "An explicitly written program specifies operations in a language such as Python. A trained network instead stores useful input-to-output relationships in its weights, while an agentic arrangement can ask models to draft, check and revise the result.",
    "These forms can work together in one system rather than replacing every earlier operation. Natural-language instructions can organize agents that still rely on trained parameters and executable software."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 8
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-hidden-word-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "hidden-word",
   "kind": "slides",
   "question": "How does an LLM learn from the sentence “The chef cracks the ?”",
   "answer": [
    "It guesses the hidden word from the earlier words and then adjusts its weights. **Each revealed answer nudges the weights so the right word gets a bigger bet**.",
    "The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
    "The same procedure applies when the signal contains sounds and images as well as words. The content of the signal changes, while guessing a hidden piece and adjusting the weights stays the same."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-hidden-word-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "hidden-word",
   "kind": "slides",
   "question": "Why does the model spread its bets over “egg,” “nut” and “code”?",
   "answer": [
    "The model does not know the hidden word, and several words could follow. **The earlier words make “egg” the most likely, so it receives the largest bet**.",
    "The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
    "The same procedure applies when the signal contains sounds and images as well as words. The content of the signal changes, while guessing a hidden piece and adjusting the weights stays the same."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-three-forms-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "three-forms",
   "kind": "slides",
   "question": "Why is text easier for an LLM to read than speech or an image?",
   "answer": [
    "Text is already a row of pieces, and each piece can become a vector. **Speech and images do not arrive as rows of pieces**.",
    "An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
    "The conversion comes before any learning from speech or images. Once all three forms are rows of vectors, one model can read them together."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-three-forms-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "three-forms",
   "kind": "slides",
   "question": "Why do speech and images have to be converted before an LLM can use them?",
   "answer": [
    "An LLM can read only a row of vectors. **Speech is air pressure changing in time and an image is a grid of light, so neither is a row of vectors until it is converted**.",
    "An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
    "The conversion comes before any learning from speech or images. Once all three forms are rows of vectors, one model can read them together."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-speech-frames-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "speech-frames",
   "kind": "slides",
   "question": "How is speech turned into a row of vectors?",
   "answer": [
    "The sound is cut into frames of about 20 milliseconds and passed through a speech encoder. **One vector comes out for each slice, in time order**.",
    "The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
    "One second of speech becomes 50 vectors in time order. The speech is then a row, just like a sentence, so the model can read it one vector after another."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-speech-frames-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "speech-frames",
   "kind": "slides",
   "question": "Why does one second of speech become 50 vectors?",
   "answer": [
    "Each slice gives one vector. **Fifty slices of about 20 milliseconds fill one second, so one second gives 50 vectors**.",
    "The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
    "One second of speech becomes 50 vectors in time order. The speech is then a row, just like a sentence, so the model can read it one vector after another."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-image-patches-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "image-patches",
   "kind": "slides",
   "question": "How is an image turned into a row of vectors?",
   "answer": [
    "A grid cuts the image into patches, and the patches are laid out in reading order. **A vision encoder then gives one vector for each patch**.",
    "Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
    "Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-image-patches-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "image-patches",
   "kind": "slides",
   "question": "Why does one image give hundreds of vectors in real systems?",
   "answer": [
    "Real systems use patches of only 14 to 16 pixels. **Smaller patches mean many more patches for the same image, so there are hundreds of vectors**.",
    "Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
    "Real systems use much smaller patches of 14 to 16 pixels. Smaller patches mean more patches for the same image, so one image gives hundreds of vectors."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-cross-modal-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "cross-modal",
   "kind": "slides",
   "question": "What is a cross-modal dependency?",
   "answer": [
    "It is a link in which a piece from one sense helps predict a piece from another sense. **A patch containing an egg helping to predict a word is one example**.",
    "A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
    "The game is the same as with text alone. The model guesses the hidden piece from the pieces it can read, and the only change is that some clues come from other senses."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-cross-modal-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "cross-modal",
   "kind": "slides",
   "question": "What stays the same when image patches and speech frames join the words in one row?",
   "answer": [
    "The game stays the same. **The model still guesses the hidden piece from the pieces it can read, and the earlier words still give clues**.",
    "A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
    "The game is the same as with text alone. The model guesses the hidden piece from the pieces it can read, and the only change is that some clues come from other senses."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-three-views-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "three-views",
   "kind": "slides",
   "question": "What do the image, the spectrogram and the words of “three cute puppies” have in common?",
   "answer": [
    "They are three views of one event. **Training puts all three into one row and hides one piece for the model to guess**.",
    "The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
    "Because the three forms describe the same event, a piece hidden in one form can be guessed with help from the other two. The speech in the example was made with a speech synthesizer."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-three-views-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "three-views",
   "kind": "slides",
   "question": "How is the spectrogram of the spoken phrase read?",
   "answer": [
    "Time runs from left to right and a higher position means a higher frequency. **A darker area means more energy, and each thin column is one frame**.",
    "The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
    "Because the three forms describe the same event, a piece hidden in one form can be guessed with help from the other two. The speech in the example was made with a speech synthesizer."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-word-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-word",
   "kind": "slides",
   "question": "How do the model’s bets change when the image and the sound are added to “three cute”?",
   "answer": [
    "With the words alone the bets are spread over several endings. **With the image and the sound, the bet piles up on “puppies”**.",
    "With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
    "The model bet 0.85 on the true word, so the error is small and the weights move only a little. A smaller bet on the true word would be a larger error and would move the weights more."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-word-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-word",
   "kind": "slides",
   "question": "Why is the nudge to the weights small in the first training example?",
   "answer": [
    "The model is graded on how much it bet on the true word. **It bet 0.85 on “puppies,” so the error is small and the weights move only a little**.",
    "With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
    "The model bet 0.85 on the true word, so the error is small and the weights move only a little. A smaller bet on the true word would be a larger error and would move the weights more."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-frame-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-frame",
   "kind": "slides",
   "question": "Which clues help the model predict a hidden sound frame?",
   "answer": [
    "The earlier frames, the words and the image all help. **The earlier frames help most because the voice and the formants change smoothly**.",
    "The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
    "A frame is a column of numbers for the energy in each frequency band. The guess is close but not exact, and the difference between the guess and the truth is the error that nudges the weights."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-frame-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-frame",
   "kind": "slides",
   "question": "What is the error when the model guesses a sound frame?",
   "answer": [
    "A frame is a column of energy values, one for each frequency band. **The error is how far each guessed value is from the true value**.",
    "The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
    "A frame is a column of numbers for the energy in each frequency band. The guess is close but not exact, and the difference between the guess and the truth is the error that nudges the weights."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-patch-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-patch",
   "kind": "slides",
   "question": "Which clues help the model predict a hidden image patch?",
   "answer": [
    "The earlier patches, the words and the sound all help. **The earlier patches give two puppies, and “three” says one more must appear**.",
    "The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
    "The guess is a puppy ear in the average colour of the first two puppies, but the true puppy is dark. The colour is the biggest error because no clue gave it. Only systems that also produce images are trained this way."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-train-patch-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "train-patch",
   "kind": "slides",
   "question": "Why is the colour the biggest error in the third training example?",
   "answer": [
    "The model guessed the average colour of the first two puppies. **No clue in the words, the sound or the earlier patches said the third puppy would be dark**.",
    "The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
    "The guess is a puppy ear in the average colour of the first two puppies, but the true puppy is dark. The colour is the biggest error because no clue gave it. Only systems that also produce images are trained this way."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-clue-table-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "clue-table",
   "kind": "slides",
   "question": "What does a clue from the same sense as the hidden piece mostly say?",
   "answer": [
    "It mostly says how the signal continues. **Clues from the other senses mostly say what the thing is**.",
    "A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
    "Training on all three senses together helps because each sense fills gaps the others leave. A model with one sense alone would have only the clues about how the signal continues."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-clue-table-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "clue-table",
   "kind": "slides",
   "question": "Why does training on words, sound and images together help?",
   "answer": [
    "Each sense gives a kind of clue the others do not. **Each sense fills gaps the others leave**.",
    "A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
    "Training on all three senses together helps because each sense fills gaps the others leave. A model with one sense alone would have only the clues about how the signal continues."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-talking-back-1",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "talking-back",
   "kind": "slides",
   "question": "How does the model talk back?",
   "answer": [
    "Sound is compressed into discrete codes that work like new words. **The model predicts the next code like the next word, and a decoder turns the codes back into sound**.",
    "The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
    "Three things are new, which are a shared currency of vectors in one row, data where the senses appear together, and a schedule that protects what was already learned. What stays the same is finding the dependencies in the signal."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ]
  },
  {
   "id": "modern-qa-lecture20-talking-back-2",
   "moduleId": "module3",
   "lectureId": "lecture20",
   "concept": "talking-back",
   "kind": "slides",
   "question": "What is new and what stays the same when a model is trained on words, sounds and images?",
   "answer": [
    "The new things are a shared currency of vectors, data where the senses appear together, and a schedule that protects what was learned. **The learning rule stays the same, which is finding the dependencies in the signal**.",
    "The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
    "Three things are new, which are a shared currency of vectors in one row, data where the senses appear together, and a schedule that protects what was already learned. What stays the same is finding the dependencies in the signal."
   ],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ]
  }
 ],
 "pageConcepts": {
  "lecture19": {
   "2": "levels",
   "3": "heads",
   "4": "dynamic-depth",
   "5": "next-token",
   "6": "phonotactics",
   "7": "letter-guess",
   "8": "software",
   "9": "hidden-word",
   "10": "three-forms",
   "11": "speech-frames",
   "12": "image-patches",
   "13": "cross-modal",
   "14": "three-views",
   "15": "train-word",
   "16": "train-frame",
   "17": "train-patch",
   "18": "clue-table",
   "19": "talking-back"
  },
  "lecture21": {
   "2": "three-ideas",
   "3": "real-talk",
   "4": "duplex",
   "5": "relay",
   "6": "relay-loss",
   "7": "moshi-one-model",
   "8": "four-parts",
   "9": "sound-not-tokens",
   "10": "mimi",
   "11": "hundred-tokens",
   "12": "two-streams",
   "13": "learned-timing",
   "14": "sound-alone",
   "15": "inner-monologue",
   "16": "training-steps",
   "17": "ideas-became"
  },
  "lecture20": {
   "2": "levels",
   "3": "heads",
   "4": "dynamic-depth",
   "5": "next-token",
   "6": "phonotactics",
   "7": "letter-guess",
   "8": "software",
   "9": "hidden-word",
   "10": "three-forms",
   "11": "speech-frames",
   "12": "image-patches",
   "13": "cross-modal",
   "14": "three-views",
   "15": "train-word",
   "16": "train-frame",
   "17": "train-patch",
   "18": "clue-table",
   "19": "talking-back"
  }
 },
 "cards": [
  {
   "id": "modern-card-m3-word",
   "concept": "train-word",
   "collection": "lecture19",
   "pages": [
    15
   ],
   "moduleId": "module3",
   "title": "What happens to the bets when the image and the sound are added?",
   "kind": "Source training example",
   "explain": "The row holds an image of three puppies, the spoken phrase and the words “three cute,” and the next word is hidden. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.”",
   "outcome": "With the image and the sound, the bet piles up on “puppies.” **The model bet 0.85 on the true word, so the nudge to the weights is small**.",
   "interpret": "The image and the sound are clues from other senses. The bars are an example of how the bets move, and only the 0.85 is given as a number."
  },
  {
   "id": "modern-card-m3-frame",
   "concept": "train-frame",
   "collection": "lecture19",
   "pages": [
    16
   ],
   "moduleId": "module3",
   "title": "How close is the guess for the next sound frame?",
   "kind": "Source training example",
   "explain": "The sound is predicted frame by frame from left to right. The earlier frames, the words and the image each give a clue about the next frame.",
   "outcome": "The guess is close to the true frame but not exact. **The error is how far each guessed energy value is from the true value**, and that error nudges the weights.",
   "interpret": "The earlier frames are the strongest clue because the voice and the formants change smoothly. The image is the weakest clue here."
  },
  {
   "id": "modern-card-m3-patch",
   "concept": "train-patch",
   "collection": "lecture19",
   "pages": [
    17
   ],
   "moduleId": "module3",
   "title": "What does the model get right and wrong about the hidden patch?",
   "kind": "Source training example",
   "explain": "The patches are predicted in reading order. Two puppies are already drawn, “three” calls for one more puppy, and “puppies” calls for dog ears.",
   "outcome": "The model guesses a blurry puppy ear in the average colour of the first two puppies, and the true puppy is dark. **The biggest error is the colour**.",
   "interpret": "The clues gave the content of the patch but not its colour. Only systems that also produce images are trained this way."
  },
  {
   "id": "modern-card-m3-l21-ana-ben",
   "concept": "real-talk",
   "collection": "lecture21",
   "pages": [
    3
   ],
   "moduleId": "module3",
   "title": "What do Ana and Ben do that tidy turns would not allow?",
   "kind": "Source example",
   "explain": "Ana’s speech and Ben’s speech are laid out over time, one row for each. Ana has three turns and Ben has two.",
   "outcome": "Ben says “mm-hm” inside Ana’s first turn, and he starts one turn before Ana has finished. **The two voices overlap, and the gap between turns is only about 0.2 seconds on average**.",
   "interpret": "A conversation is two streams of sound running side by side. “Mm-hm” is listening out loud, so Ben is making sound while Ana still has the turn."
  },
  {
   "id": "modern-card-m3-l21-three-cases",
   "concept": "learned-timing",
   "collection": "lecture21",
   "pages": [
    13
   ],
   "moduleId": "module3",
   "title": "What does Moshi do when the user pauses, finishes a question or cuts in?",
   "kind": "Source example",
   "explain": "There are three situations, each with a row for the user and a row for Moshi. The user pauses in mid-thought, the user finishes a question, and the user cuts in.",
   "outcome": "Moshi stays quiet and waits at the pause, answers almost at once after the question, and stops talking when the user cuts in. **Nobody wrote these rules, and SGD found them**.",
   "interpret": "The three behaviours are regularities of real conversations. A short pause in mid-sentence is usually followed by more speech from the same person, so waiting is what the sequences taught."
  },
  {
   "id": "modern-card-m3-l21-one-second",
   "concept": "sound-alone",
   "collection": "lecture21",
   "pages": [
    14
   ],
   "moduleId": "module3",
   "title": "How many tokens is one second of talk as text and as sound?",
   "kind": "Source example",
   "explain": "One second of talk is “how are you.” As text it is three words, and as sound it is a block of sound tokens from Mimi.",
   "outcome": "As text the second is about 3 or 4 tokens, and as sound it is 100 tokens. **The words are spread thinly over many sound tokens**.",
   "interpret": "A model that learns from sound alone talks smoothly, but what it says makes less sense. Text LLMs already handle words very well, so Moshi borrows that skill."
  },
  {
   "id": "modern-card-m3-l21-hello",
   "concept": "inner-monologue",
   "collection": "lecture21",
   "pages": [
    15
   ],
   "moduleId": "module3",
   "title": "Where do the words “Hello how are you” sit in Moshi’s text stream?",
   "kind": "Source example",
   "explain": "Three rows run over the same 12 ticks, which are Moshi’s words, Moshi’s sound and the user’s sound. The words are “Hello,” “how,” “are” and “you.”",
   "outcome": "Each word is written at the tick where Moshi begins to say it, and the other ticks hold a dot. **The dots are padding, and about 65 percent of the row is padding**.",
   "interpret": "Inside each tick the word comes first and its sound comes after, so the words are chosen in text. Only Moshi’s own words are written, and the user’s row stays as sound."
  }
 ],
 "contrasts": [
  {
   "id": "modern-contrast-m3-frame-patch",
   "concept": "speech-frames",
   "collection": "lecture19",
   "pages": [
    11,
    12
   ],
   "moduleId": "module3",
   "title": "A frame is a piece of time, and a patch is a piece of space.",
   "left": {
    "term": "Frame",
    "text": "A **frame** is a slice of speech about 20 milliseconds long. Frames follow one another in time order."
   },
   "right": {
    "term": "Patch",
    "text": "A **patch** is a small square of an image. Patches are placed in reading order to make a row."
   },
   "paragraphs": [
    "Both are small pieces that an encoder changes into one vector each. Speech already has an order, which is time, so its frames only have to be kept in that order.",
    "An image has no order of its own, so reading order is used to give its patches a first piece and a last piece."
   ]
  },
  {
   "id": "modern-contrast-m3-clues",
   "concept": "clue-table",
   "collection": "lecture19",
   "pages": [
    18
   ],
   "moduleId": "module3",
   "title": "A same-sense clue and an other-sense clue answer different questions.",
   "left": {
    "term": "Same sense",
    "text": "A clue from **the same sense** as the hidden piece says how the signal continues, as grammar, smooth formants, and fur and background do."
   },
   "right": {
    "term": "Other senses",
    "text": "Clues from **the other senses** say what the thing is, which here is puppies, three of them."
   },
   "paragraphs": [
    "Every hidden piece gets both kinds of clue when all three senses are in the row.",
    "Each sense fills gaps the others leave, which is why training on all three together helps."
   ]
  },
  {
   "id": "modern-contrast-m3-word-code",
   "concept": "talking-back",
   "collection": "lecture19",
   "pages": [
    9,
    19
   ],
   "moduleId": "module3",
   "title": "Predicting the next code is the same game as predicting the next word.",
   "left": {
    "term": "Next word",
    "text": "For text, the model predicts the **next word** from the words before it."
   },
   "right": {
    "term": "Next code",
    "text": "For speech output, the model predicts the **next code** from the codes before it, and each code stands for a short piece of sound."
   },
   "paragraphs": [
    "Codes work like new words added to the vocabulary, so the model predicts them in the same way.",
    "The difference comes after the prediction. A decoder has to turn the codes back into a sound wave before anything can be heard."
   ]
  },
  {
   "id": "modern-contrast-m3-l21-half-full",
   "concept": "duplex",
   "collection": "lecture21",
   "pages": [
    4
   ],
   "moduleId": "module3",
   "title": "Half-duplex opens one direction at a time, and full-duplex opens both all the time.",
   "left": {
    "term": "Half-duplex",
    "text": "In **half-duplex** the line carries one direction at a time. On a walkie-talkie one person talks and the other waits for “over.”"
   },
   "right": {
    "term": "Full-duplex",
    "text": "In **full-duplex** both directions are open all the time. On a telephone both people can talk and hear at once."
   },
   "paragraphs": [
    "Both carry speech between two sides in two directions. The difference is whether the two directions can be open at the same moment.",
    "A duplex conversation system is full-duplex, so it is never not listening and never not producing something."
   ]
  },
  {
   "id": "modern-contrast-m3-l21-relay-moshi",
   "concept": "moshi-one-model",
   "collection": "lecture21",
   "pages": [
    5,
    6,
    7
   ],
   "moduleId": "module3",
   "title": "The relay is four systems with text in the middle, and Moshi is one model in sound.",
   "left": {
    "term": "Relay",
    "text": "The **relay** passes speech through voice activity detection, speech recognition, a text LLM and speech synthesis. Each system waits for the one before it."
   },
   "right": {
    "term": "Moshi",
    "text": "**Moshi** is one model with sound in and sound out. It learns the regularity of the conversation directly in sound, with both voices in it."
   },
   "paragraphs": [
    "Both hear a person and answer in speech, and both use an LLM. In the relay the LLM reads only text, so time, tone and overlap are lost.",
    "In Moshi both voices are in the sequence all the time, so Moshi can wait, answer almost at once or stop when the user cuts in."
   ]
  },
  {
   "id": "modern-contrast-m3-l21-text-sound",
   "concept": "sound-alone",
   "collection": "lecture21",
   "pages": [
    9,
    11,
    14
   ],
   "moduleId": "module3",
   "title": "Text tokens hold the words closely, and sound tokens spread the words thinly.",
   "left": {
    "term": "Text tokens",
    "text": "**Text tokens** are symbols that text already has, taken from a fixed list. One second of talk is about 3 or 4 of them."
   },
   "right": {
    "term": "Sound tokens",
    "text": "**Sound tokens** are made by Mimi from 24,000 numbers per second. One second of talk is 100 of them, and they also hold voice and room."
   },
   "paragraphs": [
    "Both are symbols from a fixed list, so an LLM can learn the regularity of either one.",
    "The words are spread thinly over the sound tokens, so language is harder to learn from sound alone. Moshi therefore writes its own words as text while it speaks."
   ]
  },
  {
   "id": "modern-contrast-m3-l21-one-two-streams",
   "concept": "two-streams",
   "collection": "lecture21",
   "pages": [
    12,
    16
   ],
   "moduleId": "module3",
   "title": "A single stream holds all the speech in one row, and two streams give each voice its own row.",
   "left": {
    "term": "Single stream",
    "text": "In a **single stream** all the audio is in one row. The 7 million hours of audio are a single stream, and they teach the model to speak."
   },
   "right": {
    "term": "Two streams",
    "text": "With **two streams** what Moshi hears and what Moshi says each have a row on the same clock. Phone calls with each side on its own channel teach this."
   },
   "paragraphs": [
    "Both are sequences of sound tokens, and in both the job is to predict the next tokens.",
    "Only two streams keep the voices apart at every tick, so only they can teach overlap and interruption."
   ]
  }
 ],
 "hard": [
  {
   "id": "modern-hard-m3-nudge",
   "concept": "train-word",
   "collection": "lecture19",
   "pages": [
    15
   ],
   "moduleId": "module3",
   "title": "Why does a good guess change the weights only a little?",
   "paragraphs": [
    "The model is graded on how much it bet on the true word. A large bet on the true word means the guess was already close to right.",
    "The error measures how far the guess was from the truth. When the bet on the truth is large, the error is small.",
    "The weights are nudged according to the error. **A small error moves the weights only a little**, and a larger error moves them more.",
    "In the example, the model bet 0.85 on “puppies,” and “puppies” was the true word. So there was little to correct."
   ],
   "question": "What would happen to the nudge if the model had bet only a little on the true word?",
   "answer": "The nudge would be larger. **A small bet on the truth is a large error**, and a larger error moves the weights more."
  },
  {
   "id": "modern-hard-m3-colour",
   "concept": "train-patch",
   "collection": "lecture19",
   "pages": [
    17
   ],
   "moduleId": "module3",
   "title": "Why is the colour the biggest error for the hidden patch?",
   "paragraphs": [
    "Each clue gives the model part of the answer. The earlier patches give background and two puppies, “three” says one more puppy must appear, and “puppies” says to expect dog ears.",
    "Together these clues say that a puppy ear belongs in the hidden patch. None of them says what colour the third puppy is.",
    "With no clue about colour, the model guesses the average colour of the first two puppies. **The true puppy is dark, so the colour is the biggest error**.",
    "That error nudges the weights."
   ],
   "question": "Which part of the hidden patch did the clues predict well, and which part did they miss?",
   "answer": "The clues predicted the content well, which is a puppy ear. **They missed the colour**, because no clue said the third puppy would be dark."
  },
  {
   "id": "modern-hard-m3-l21-silence",
   "concept": "two-streams",
   "collection": "lecture21",
   "pages": [
    4,
    12
   ],
   "moduleId": "module3",
   "title": "Why does silence count as something Moshi produces?",
   "paragraphs": [
    "Moshi keeps one stream for what it hears and one for what it says. The clock ticks every 80 milliseconds, and both streams get tokens at every tick.",
    "When someone is quiet, the stream does not stop. Quiet has its own tokens, so the stream still gets tokens at that tick.",
    "**Silence is therefore not a gap in the sequence, because silence is tokens too**. When Moshi is quiet, it is still producing tokens, and they are the tokens for quiet.",
    "So there is never a moment when Moshi is not listening, and never a moment when it is not producing something. That is what makes Moshi a duplex system."
   ],
   "question": "What happens in the stream of what Moshi says while the user is talking and Moshi is quiet?",
   "answer": "The stream keeps getting tokens at every tick. **The tokens are the ones for quiet, because silence is tokens too**, so Moshi is still producing something while it listens."
  },
  {
   "id": "modern-hard-m3-l21-thin-words",
   "concept": "sound-alone",
   "collection": "lecture21",
   "pages": [
    14,
    15
   ],
   "moduleId": "module3",
   "title": "Why does a model that learns from sound alone talk smoothly but make less sense?",
   "paragraphs": [
    "One second of talk is about 3 or 4 tokens as text. The same second is 100 tokens as sound, and those tokens also hold voice and room.",
    "The words are spread thinly over the sound tokens. To learn that one word follows another, the model must look across hundreds of sound tokens.",
    "**The regularity of language is diluted in sound, so it is hard to learn from sound tokens alone**. The model still learns how speech sounds, so it talks smoothly.",
    "Moshi adds a text stream of its own words. Inside each tick the word comes first and its sound comes after, so the words are chosen in text, where LLMs are strong."
   ],
   "question": "Why does adding a text stream make what Moshi says more sensible?",
   "answer": "Adding a text stream makes the words more sensible because the choice of words is then made in text. **Text LLMs already handle words very well**, and inside each tick the word comes first and the sound follows."
  },
  {
   "id": "modern-hard-m3-l21-no-rules",
   "concept": "learned-timing",
   "collection": "lecture21",
   "pages": [
    13,
    17
   ],
   "moduleId": "module3",
   "title": "Why does Moshi have no special mechanism for taking turns?",
   "paragraphs": [
    "An LLM learns the regularity of sequences, which is what tends to come next. Moshi’s sequence is a conversation with both voices in it.",
    "Real conversations have regularities of timing. A short pause in mid-sentence is usually followed by more speech from the same person, an answer follows a finished question, and people fall silent when someone speaks over them.",
    "**SGD found these regularities in two-stream sequences, so nobody had to write them as rules**. Moshi waits, answers or stops because that is what tends to come next.",
    "Duplex is therefore not an extra feature added on top. It is what the sequence looks like when both voices are in it."
   ],
   "question": "What is a similarity and a difference between how a relay and Moshi decide when to speak?",
   "answer": "Both have to settle when the assistant speaks. **The relay has a separate system that decides the person has stopped, while Moshi learned when to speak from real conversations**, so the relay would jump in at a pause in mid-thought and Moshi waits."
  }
 ],
 "core": {
  "lecture19": [
   13,
   15,
   18,
   19
  ],
  "lecture21": [
   4,
   6,
   10,
   12,
   13,
   15,
   17
  ],
  "lecture20": [
   13,
   15,
   18,
   19
  ]
 },
 "connections": [
  {
   "id": "modern-link-m3-vectors",
   "moduleId": "module3",
   "title": "The frames and patches here are the same vectors as in “15 vectors. Vectors of what?”",
   "sources": [
    {
     "collection": "lecture19",
     "page": 5
    },
    {
     "collection": "lecture19",
     "page": 11
    },
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "paragraphs": [
    "An LLM is given a sequence of vectors and predicts the next one, and the vectors can stand for words, frames of a spectrogram or patches of an image.",
    "**Slicing speech into frames and cutting an image into patches are how those vectors are made**. A speech encoder gives one vector for each frame, and a vision encoder gives one vector for each patch.",
    "So the machine only ever reads vectors, and the sequence can come from text, sound or an image."
   ],
   "question": "Why can one LLM design work for text, speech and images?",
   "answer": "The model only reads rows of vectors. **Text, speech and images can all be converted into rows of vectors**, so the same next-item prediction applies to each."
  },
  {
   "id": "modern-link-m3-game",
   "moduleId": "module3",
   "title": "Guessing the next letter, the next word, the next frame, the next patch and the next code are one game.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 7
    },
    {
     "collection": "lecture19",
     "page": 9
    },
    {
     "collection": "lecture19",
     "page": 15
    },
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "paragraphs": [
    "In the next-letter quiz, a hidden letter is guessed from the letters before it. In “The chef cracks the,” a hidden word is guessed from the words before it.",
    "The training examples hide a word, a sound frame and an image patch in turn, and the model talks back by predicting the next sound code.",
    "**In every case the model guesses a hidden piece from the other pieces and then nudges its weights**. What changes is only what the pieces are."
   ],
   "question": "What stays the same across all of these guessing tasks?",
   "answer": "The learning rule stays the same. **The model finds the dependencies in the signal** by guessing a hidden piece and nudging its weights."
  },
  {
   "id": "modern-link-m3-l21-ideas",
   "moduleId": "module3",
   "title": "The three ideas about LLMs come back as the three parts of what Moshi is.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    },
    {
     "collection": "lecture21",
     "page": 16
    },
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "paragraphs": [
    "LLMs learn the regularity of sequences, an LLM is many neural networks working together, and the networks are trained by SGD.",
    "In Moshi the sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer.",
    "**SGD trains all of them in four steps, and at every step the job is to predict the next tokens**. Nothing was added to the three ideas."
   ],
   "question": "What is new in Moshi compared with a text LLM, and what stays the same?",
   "answer": "The kind of sequence is new, because it is a conversation in sound with both voices in it. **Learning the regularity of the sequence, many neural networks and training by SGD stay the same**."
  },
  {
   "id": "modern-link-m3-l21-overlap",
   "moduleId": "module3",
   "title": "How people really talk, full-duplex and two streams on one clock are the same idea.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    },
    {
     "collection": "lecture21",
     "page": 4
    },
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "paragraphs": [
    "Ana and Ben overlap, so a conversation is two streams of sound running side by side.",
    "A full-duplex line has both directions open all the time, which is what two people who overlap are doing.",
    "**Moshi keeps a stream for what it hears and a stream for what it says, and both get tokens at every tick**. So the machine has the same two streams that a human conversation has."
   ],
   "question": "Why does a voice assistant have to be full-duplex to talk the way people do?",
   "answer": "It has to be full-duplex because people overlap. **Ben says “mm-hm” and starts before Ana has finished, so both directions must be open all the time**, and a half-duplex system opens only one direction at a time."
  },
  {
   "id": "modern-link-m3-l21-losses",
   "moduleId": "module3",
   "title": "Each thing the relay loses is kept by a part of Moshi.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    },
    {
     "collection": "lecture21",
     "page": 7
    },
    {
     "collection": "lecture21",
     "page": 12
    },
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "paragraphs": [
    "The relay loses time because the delays of four systems add up to seconds. It loses tone because text carries the words only, and it loses overlap because it needs clean turns.",
    "Moshi is one model with sound in and sound out, so the speech it hears stays as sound.",
    "**Moshi’s two streams run all the time, so overlap is part of the sequence**. Moshi answers a finished question almost at once and stops talking when the user cuts in."
   ],
   "question": "What happens to overlap in the relay and in Moshi?",
   "answer": "Overlap is lost in the relay and kept in Moshi. **The relay needs clean turns, while Moshi’s two streams both run all the time**, so Moshi can be interrupted and the relay cannot be interrupted gracefully."
  }
 ],
 "figures": [
  {
   "id": "modern-figure-m3-one-row",
   "concept": "cross-modal",
   "collection": "lecture19",
   "pages": [
    13
   ],
   "moduleId": "module3",
   "title": "Read the row of image patches, speech frames and words.",
   "takeaway": "**Clues reach the hidden word from the earlier words and from the other senses**. The long links from an image patch and a speech frame are the cross-modal dependencies."
  },
  {
   "id": "modern-figure-m3-bets",
   "concept": "train-word",
   "collection": "lecture19",
   "pages": [
    15
   ],
   "moduleId": "module3",
   "title": "Compare the bets from text alone with the bets after the image and sound are added.",
   "takeaway": "**With text alone the bets are spread out, and with the image and the sound the bet piles up on “puppies.”** The model bet 0.85 on the true word, so the nudge is small."
  },
  {
   "id": "modern-figure-m3-table",
   "concept": "clue-table",
   "collection": "lecture19",
   "pages": [
    18
   ],
   "moduleId": "module3",
   "title": "Read the table of clues for a hidden word, frame and patch.",
   "takeaway": "**The outlined clues come from the same sense and say how the signal continues**. The other clues come from the other senses and say what the thing is."
  },
  {
   "id": "modern-figure-m3-l21-ana-ben",
   "concept": "real-talk",
   "collection": "lecture21",
   "pages": [
    3
   ],
   "moduleId": "module3",
   "title": "Read the two rows of Ana’s and Ben’s speech over time.",
   "takeaway": "**The small boxed bar is Ben’s “mm-hm” inside Ana’s turn, and the shaded band is where Ben starts before Ana has finished**. Both mark overlap, so the conversation is two streams side by side."
  },
  {
   "id": "modern-figure-m3-l21-arrows",
   "concept": "duplex",
   "collection": "lecture21",
   "pages": [
    4
   ],
   "moduleId": "module3",
   "title": "Compare the arrows for half-duplex and full-duplex.",
   "takeaway": "**Half-duplex has one solid arrow and one dashed arrow marked “later,” and full-duplex has two solid arrows**. A solid arrow is a direction that is open now."
  },
  {
   "id": "modern-figure-m3-l21-relay",
   "concept": "relay",
   "collection": "lecture21",
   "pages": [
    5
   ],
   "moduleId": "module3",
   "title": "Read the four boxes of the relay in order.",
   "takeaway": "**The speech passes through voice activity detection, speech recognition, a text LLM and speech synthesis**. The dark third box is the text LLM, the only part that reasons."
  },
  {
   "id": "modern-figure-m3-l21-gate",
   "concept": "mimi",
   "collection": "lecture21",
   "pages": [
    10
   ],
   "moduleId": "module3",
   "title": "Follow sound through Mimi’s encoder, gate and decoder.",
   "takeaway": "**Only tokens may pass between the encoder and the decoder**. The sound coming out has to sound like the sound going in, so the tokens must carry everything that matters."
  },
  {
   "id": "modern-figure-m3-l21-clock",
   "concept": "two-streams",
   "collection": "lecture21",
   "pages": [
    12
   ],
   "moduleId": "module3",
   "title": "Read the clock and the two streams under it.",
   "takeaway": "**Both rows have a cell at every tick, dark for speech and pale for quiet**. The pale cells are tokens too, so neither stream ever stops."
  },
  {
   "id": "modern-figure-m3-l21-monologue",
   "concept": "inner-monologue",
   "collection": "lecture21",
   "pages": [
    15
   ],
   "moduleId": "module3",
   "title": "Read the three rows of Moshi’s words, Moshi’s sound and the user’s sound.",
   "takeaway": "**Each word sits at the tick where Moshi begins to say it, and each dot is padding**. Only Moshi has a row of words, and the user’s speech stays as sound."
  }
 ],
 "questions": [
  {
   "id": "modern-lecture19-mcq-hidden-word-824ebf6945",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "spreading bets",
   "concept": "hidden-word",
   "prompt": "In “The chef cracks the ?”, what does the model do when it does not know the hidden word?",
   "wordings": {
    "original": "In “The chef cracks the ?”, what does the model do when it does not know the hidden word?",
    "college": "In “The chef cracks the ?”, what does the model do when it does not know the hidden word?",
    "simple": "How does the model respond to the hidden last word in “The chef cracks the ?”"
   },
   "answer": "**It spreads its bets, giving “egg” the largest probability and “nut” and “code” smaller ones**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "It spreads its bets, giving “egg” the largest probability and “nut” and “code” smaller ones.",
     "feedback": "**It spreads its bets, giving “egg” the largest probability and “nut” and “code” smaller ones**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time."
    },
    {
     "id": "alt-1",
     "text": "It leaves the slot empty until the true word is revealed.",
     "feedback": "The model always makes a guess. It gives each possible word a probability before the truth is revealed."
    },
    {
     "id": "alt-2",
     "text": "It gives “egg,” “nut” and “code” exactly equal probabilities.",
     "feedback": "The bets are unequal. The earlier words make “egg” the most likely, so it gets the largest bet."
    },
    {
     "id": "alt-3",
     "text": "It picks one word and gives every other word a probability of zero.",
     "feedback": "The model spreads its bets over several words. “Nut” and “code” still receive smaller bets."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-824ebf6945befb",
   "image": "assets/slides/lecture19/009.webp"
  },
  {
   "id": "modern-lecture19-mcq-hidden-word-15859c3a3a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "learning",
   "concept": "hidden-word",
   "prompt": "What does learning change so that the guesses get better?",
   "wordings": {
    "original": "What does learning change so that the guesses get better?",
    "college": "What does learning change so that the guesses get better?",
    "simple": "Which part of the model changes when it learns from a hidden word?"
   },
   "answer": "**The weights are nudged, so the right word gets a bigger bet next time**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The weights are nudged, so the right word gets a bigger bet next time.",
     "feedback": "**The weights are nudged, so the right word gets a bigger bet next time**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time."
    },
    {
     "id": "alt-1",
     "text": "The sentence is rewritten so the hidden word is easier.",
     "feedback": "The training sentence stays the same. The weights are what change."
    },
    {
     "id": "alt-2",
     "text": "The hidden word is replaced with the model’s own guess.",
     "feedback": "The true word is revealed and kept. The model changes its weights to bet more on that true word."
    },
    {
     "id": "alt-3",
     "text": "The earlier words are removed one at a time.",
     "feedback": "The earlier words stay because they are the clues. Learning changes the weights."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-15859c3a3a9e3a",
   "image": "assets/slides/lecture19/009.webp"
  },
  {
   "id": "modern-lecture19-mcq-hidden-word-99d628a546",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "interdependencies",
   "concept": "hidden-word",
   "prompt": "What do the links from “The,” “chef,” “cracks” and “the” to the hidden slot stand for?",
   "wordings": {
    "original": "What do the links from “The,” “chef,” “cracks” and “the” to the hidden slot stand for?",
    "college": "What do the links from “The,” “chef,” “cracks” and “the” to the hidden slot stand for?",
    "simple": "Why is every earlier word linked to the hidden word?"
   },
   "answer": "**Each earlier word gives a clue about the hidden word**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Each earlier word gives a clue about the hidden word.",
     "feedback": "**Each earlier word gives a clue about the hidden word**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time."
    },
    {
     "id": "alt-1",
     "text": "Each earlier word is copied into the hidden slot.",
     "feedback": "The words are not copied. Each one helps predict which word comes next."
    },
    {
     "id": "alt-2",
     "text": "The hidden word changes the earlier words.",
     "feedback": "The clues run from the earlier words to the hidden word, because the model reads the earlier words first."
    },
    {
     "id": "alt-3",
     "text": "Only the word right before the slot matters.",
     "feedback": "All four earlier words are linked to the slot, so each one gives a clue."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-99d628a546a8e8",
   "image": "assets/slides/lecture19/009.webp"
  },
  {
   "id": "modern-lecture19-mcq-three-forms-23488d507f",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "text",
   "concept": "three-forms",
   "prompt": "Why is text the easy case for an LLM?",
   "wordings": {
    "original": "Why is text the easy case for an LLM?",
    "college": "Why is text the easy case for an LLM?",
    "simple": "Why does text need less conversion than speech or an image?"
   },
   "answer": "**Text already comes as a row of pieces, and each piece can become a vector**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Text already comes as a row of pieces, and each piece can become a vector.",
     "feedback": "**Text already comes as a row of pieces, and each piece can become a vector**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first."
    },
    {
     "id": "alt-1",
     "text": "Text contains more information than speech or an image.",
     "feedback": "The amount of information is not the reason. Text is easy because it is already a row of pieces."
    },
    {
     "id": "alt-2",
     "text": "Text does not have to become vectors at all.",
     "feedback": "Text still becomes vectors. It is easy because each piece is already separate and in order."
    },
    {
     "id": "alt-3",
     "text": "Text is a grid of light.",
     "feedback": "A grid of light describes an image. Text is a row of pieces."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-23488d507f51dd",
   "image": "assets/slides/lecture19/010.webp"
  },
  {
   "id": "modern-lecture19-mcq-three-forms-663c10e830",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "speech",
   "concept": "three-forms",
   "prompt": "What is speech before it is converted for an LLM?",
   "wordings": {
    "original": "What is speech before it is converted for an LLM?",
    "college": "What is speech before it is converted for an LLM?",
    "simple": "In what form does speech reach the system before conversion?"
   },
   "answer": "**Air pressure changing in time, with no words in it**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Air pressure changing in time, with no words in it.",
     "feedback": "**Air pressure changing in time, with no words in it**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first."
    },
    {
     "id": "alt-1",
     "text": "A row of separate words with gaps between them.",
     "feedback": "The sound has no marked words. It is air pressure going up and down in time."
    },
    {
     "id": "alt-2",
     "text": "A grid of light.",
     "feedback": "A grid of light describes an image. Speech is air pressure changing in time."
    },
    {
     "id": "alt-3",
     "text": "A row of vectors that the LLM can already read.",
     "feedback": "Speech becomes a row of vectors only after it is sliced and passed through a speech encoder."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-663c10e8301d8f",
   "image": "assets/slides/lecture19/010.webp"
  },
  {
   "id": "modern-lecture19-mcq-speech-frames-e7df05d32f",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "frames",
   "concept": "speech-frames",
   "prompt": "About how long is each slice when speech is cut into frames?",
   "wordings": {
    "original": "About how long is each slice when speech is cut into frames?",
    "college": "About how long is each slice when speech is cut into frames?",
    "simple": "What length of sound does one frame hold?"
   },
   "answer": "**About 20 milliseconds**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "About 20 milliseconds.",
     "feedback": "**About 20 milliseconds**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers."
    },
    {
     "id": "alt-1",
     "text": "About one second.",
     "feedback": "One second holds about 50 slices. Each slice is about 20 milliseconds."
    },
    {
     "id": "alt-2",
     "text": "About 50 milliseconds.",
     "feedback": "The number 50 is how many vectors one second gives. Each slice is about 20 milliseconds."
    },
    {
     "id": "alt-3",
     "text": "One whole word.",
     "feedback": "The slices are cut by time, not by words. Each one is about 20 milliseconds."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-e7df05d32f0a9c",
   "image": "assets/slides/lecture19/011.webp"
  },
  {
   "id": "modern-lecture19-mcq-speech-frames-033c30a3b1",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "vectors per second",
   "concept": "speech-frames",
   "prompt": "How many vectors does one second of speech become?",
   "wordings": {
    "original": "How many vectors does one second of speech become?",
    "college": "How many vectors does one second of speech become?",
    "simple": "After the speech encoder, how many vectors stand for one second of speech?"
   },
   "answer": "**50 vectors, in time order**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "50 vectors, in time order.",
     "feedback": "**50 vectors, in time order**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers."
    },
    {
     "id": "alt-1",
     "text": "20 vectors.",
     "feedback": "The number 20 is the length of a slice in milliseconds. One second gives 50 vectors."
    },
    {
     "id": "alt-2",
     "text": "16 vectors.",
     "feedback": "The number 16 belongs to the image example, which has 16 patches. One second of speech gives 50 vectors."
    },
    {
     "id": "alt-3",
     "text": "One vector.",
     "feedback": "Each slice gets its own vector, and one second holds about 50 slices."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-033c30a3b169c7",
   "image": "assets/slides/lecture19/011.webp"
  },
  {
   "id": "modern-lecture19-mcq-speech-frames-a44a979475",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "longer slices",
   "concept": "speech-frames",
   "prompt": "If each slice were longer than 20 milliseconds, what would happen to the number of vectors for one second of speech?",
   "wordings": {
    "original": "If each slice were longer than 20 milliseconds, what would happen to the number of vectors for one second of speech?",
    "college": "If each slice were longer than 20 milliseconds, what would happen to the number of vectors for one second of speech?",
    "simple": "Suppose the frames were made longer. How would the number of vectors per second change?"
   },
   "answer": "**It would go down, because fewer slices fit in one second**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "It would go down, because fewer slices fit in one second.",
     "feedback": "**It would go down, because fewer slices fit in one second**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers."
    },
    {
     "id": "alt-1",
     "text": "It would go up, because longer slices hold more sound.",
     "feedback": "Each slice still gives one vector. Longer slices mean fewer slices in a second, so fewer vectors."
    },
    {
     "id": "alt-2",
     "text": "It would stay at 50, because the encoder always gives 50.",
     "feedback": "The 50 comes from how many slices of about 20 milliseconds fit in one second. Longer slices change that count."
    },
    {
     "id": "alt-3",
     "text": "It would drop to zero, because the encoder needs 20 milliseconds exactly.",
     "feedback": "Nothing says the encoder stops working. There would be fewer slices, so fewer vectors."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-a44a979475a530",
   "image": "assets/slides/lecture19/011.webp"
  },
  {
   "id": "modern-lecture19-mcq-image-patches-2c452c0f3a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "patches",
   "concept": "image-patches",
   "prompt": "What is a patch?",
   "wordings": {
    "original": "What is a patch?",
    "college": "What is a patch?",
    "simple": "What does the grid cut the image into?"
   },
   "answer": "**One small square of the image**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "One small square of the image.",
     "feedback": "**One small square of the image**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order."
    },
    {
     "id": "alt-1",
     "text": "One slice of sound about 20 milliseconds long.",
     "feedback": "That describes a frame of speech. A patch is a small square of an image."
    },
    {
     "id": "alt-2",
     "text": "One word of a sentence.",
     "feedback": "A word is a piece of text. A patch is a small square of an image."
    },
    {
     "id": "alt-3",
     "text": "The whole image turned into a single vector.",
     "feedback": "The image is cut into many patches, and each patch gets its own vector."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-2c452c0f3afff2",
   "image": "assets/slides/lecture19/012.webp"
  },
  {
   "id": "modern-lecture19-mcq-image-patches-1e18edbccf",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "reading order",
   "concept": "image-patches",
   "prompt": "Why are the patches laid out in reading order?",
   "wordings": {
    "original": "Why are the patches laid out in reading order?",
    "college": "Why are the patches laid out in reading order?",
    "simple": "What does putting the patches in reading order do to the image?"
   },
   "answer": "**It turns the image into a sequence with a fixed order, like a sentence**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "It turns the image into a sequence with a fixed order, like a sentence.",
     "feedback": "**It turns the image into a sequence with a fixed order, like a sentence**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order."
    },
    {
     "id": "alt-1",
     "text": "It makes the image smaller.",
     "feedback": "The image keeps all its patches. Reading order arranges them as a row."
    },
    {
     "id": "alt-2",
     "text": "It removes the background patches.",
     "feedback": "No patch is removed. All 16 patches are placed in the row."
    },
    {
     "id": "alt-3",
     "text": "It sorts the patches from darkest to lightest.",
     "feedback": "The order follows position in the image, left to right and then down, not brightness."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-1e18edbccf541d",
   "image": "assets/slides/lecture19/012.webp"
  },
  {
   "id": "modern-lecture19-mcq-image-patches-3de657b2ae",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "real systems",
   "concept": "image-patches",
   "prompt": "Why does one image give hundreds of vectors in real systems?",
   "wordings": {
    "original": "Why does one image give hundreds of vectors in real systems?",
    "college": "Why does one image give hundreds of vectors in real systems?",
    "simple": "The example grid gives 16 vectors. Why do real systems get hundreds from one image?"
   },
   "answer": "**Real systems use small patches of 14 to 16 pixels, so one image is cut into many more patches**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Real systems use small patches of 14 to 16 pixels, so one image is cut into many more patches.",
     "feedback": "**Real systems use small patches of 14 to 16 pixels, so one image is cut into many more patches**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order."
    },
    {
     "id": "alt-1",
     "text": "Real systems give each patch hundreds of vectors.",
     "feedback": "Each patch still gives one vector. There are more vectors because there are more patches."
    },
    {
     "id": "alt-2",
     "text": "Real systems read each image hundreds of times.",
     "feedback": "The image is read once. It is cut into many small patches."
    },
    {
     "id": "alt-3",
     "text": "Real systems use larger patches than the example.",
     "feedback": "Larger patches would give fewer vectors. Real systems use small patches of 14 to 16 pixels."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-3de657b2ae6b47",
   "image": "assets/slides/lecture19/012.webp"
  },
  {
   "id": "modern-lecture19-mcq-cross-modal-0b3e8d2ec2",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "cross-modal dependencies",
   "concept": "cross-modal",
   "prompt": "What is a cross-modal dependency?",
   "wordings": {
    "original": "What is a cross-modal dependency?",
    "college": "What is a cross-modal dependency?",
    "simple": "Which of these is a cross-modal dependency?"
   },
   "answer": "**A link in which a piece from one sense, such as an image patch containing an egg, helps predict a piece from another sense, such as a word**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A link in which a piece from one sense, such as an image patch containing an egg, helps predict a piece from another sense, such as a word.",
     "feedback": "**A link in which a piece from one sense, such as an image patch containing an egg, helps predict a piece from another sense, such as a word**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency."
    },
    {
     "id": "alt-1",
     "text": "A link between two words in the same sentence.",
     "feedback": "A link between two words stays inside one sense. Cross-modal means the clue comes from a different sense."
    },
    {
     "id": "alt-2",
     "text": "A link between two layers of the model.",
     "feedback": "Layers are parts of the model. A cross-modal dependency is a link between pieces of the signal from different senses."
    },
    {
     "id": "alt-3",
     "text": "A rule that keeps images and words in separate rows.",
     "feedback": "The image patches, speech frames and words are placed in one row, which is what lets one sense help predict another."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-0b3e8d2ec20026",
   "image": "assets/slides/lecture19/013.webp"
  },
  {
   "id": "modern-lecture19-mcq-cross-modal-285a63253f",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "same game",
   "concept": "cross-modal",
   "prompt": "When image patches and speech frames join the words in one row, what stays the same?",
   "wordings": {
    "original": "When image patches and speech frames join the words in one row, what stays the same?",
    "college": "When image patches and speech frames join the words in one row, what stays the same?",
    "simple": "What does not change when the row holds three senses instead of text alone?"
   },
   "answer": "**The game stays the same. The model still guesses the hidden piece from the other pieces**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The game stays the same. The model still guesses the hidden piece from the other pieces.",
     "feedback": "**The game stays the same. The model still guesses the hidden piece from the other pieces**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency."
    },
    {
     "id": "alt-1",
     "text": "The row holds only words, as before.",
     "feedback": "The row now also holds image patches and speech frames. The guessing game is what stays the same."
    },
    {
     "id": "alt-2",
     "text": "Every clue still comes from a word.",
     "feedback": "Some clues now come from image patches and speech frames."
    },
    {
     "id": "alt-3",
     "text": "The model stops using the earlier words.",
     "feedback": "The earlier words still give clues. The other senses add more clues."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-285a63253fd87f",
   "image": "assets/slides/lecture19/013.webp"
  },
  {
   "id": "modern-lecture19-mcq-three-views-81775d7c38",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "spectrogram",
   "concept": "three-views",
   "prompt": "In the spectrogram of “three cute puppies,” what does a darker area mean?",
   "wordings": {
    "original": "In the spectrogram of “three cute puppies,” what does a darker area mean?",
    "college": "In the spectrogram of “three cute puppies,” what does a darker area mean?",
    "simple": "How is energy displayed in the spectrogram?"
   },
   "answer": "**More energy at that time and frequency**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "More energy at that time and frequency.",
     "feedback": "**More energy at that time and frequency**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame."
    },
    {
     "id": "alt-1",
     "text": "A higher frequency.",
     "feedback": "Frequency is given by height. Darkness gives the amount of energy."
    },
    {
     "id": "alt-2",
     "text": "A later time.",
     "feedback": "Time runs from left to right. Darkness gives the amount of energy."
    },
    {
     "id": "alt-3",
     "text": "A silent stretch.",
     "feedback": "A silent stretch has little energy, so it is light, not dark."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-81775d7c383ea3",
   "image": "assets/slides/lecture19/014.webp"
  },
  {
   "id": "modern-lecture19-mcq-three-views-3ec8dcd286",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "patch count",
   "concept": "three-views",
   "prompt": "How many patches is the puppy image cut into?",
   "wordings": {
    "original": "How many patches is the puppy image cut into?",
    "college": "How many patches is the puppy image cut into?",
    "simple": "The puppy image is cut by a grid with 3 rows of 6. How many patches is that?"
   },
   "answer": "**18 patches**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "18 patches.",
     "feedback": "**18 patches**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame."
    },
    {
     "id": "alt-1",
     "text": "16 patches.",
     "feedback": "The egg image has 16 patches. The puppy image has 3 rows of 6, which is 18."
    },
    {
     "id": "alt-2",
     "text": "50 patches.",
     "feedback": "The number 50 is the count of speech vectors in one second. The puppy image has 18 patches."
    },
    {
     "id": "alt-3",
     "text": "3 patches, one for each puppy.",
     "feedback": "The grid does not follow the puppies. It cuts the image into 3 rows of 6 squares."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-3ec8dcd286d422",
   "image": "assets/slides/lecture19/014.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-word-eed1535e27",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "text alone",
   "concept": "train-word",
   "prompt": "With only the words “three cute,” how does the model bet on the next word?",
   "wordings": {
    "original": "With only the words “three cute,” how does the model bet on the next word?",
    "college": "With only the words “three cute,” how does the model bet on the next word?",
    "simple": "What do the bets look like when the model has the text alone?"
   },
   "answer": "**The bets are spread out over “kittens,” “puppies” and “babies,” because many endings fit**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The bets are spread out over “kittens,” “puppies” and “babies,” because many endings fit.",
     "feedback": "**The bets are spread out over “kittens,” “puppies” and “babies,” because many endings fit**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "Almost the whole bet is on “puppies.”",
     "feedback": "That happens only after the image and the sound are added. With text alone the bets are spread out."
    },
    {
     "id": "alt-2",
     "text": "The model cannot bet without the image.",
     "feedback": "The model can bet from the words alone. The bets are just spread over several endings."
    },
    {
     "id": "alt-3",
     "text": "The whole bet is on “kittens.”",
     "feedback": "“Kittens” is only slightly ahead. “Puppies” and “babies” get similar bets."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-eed1535e27cd23",
   "image": "assets/slides/lecture19/015.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-word-3dc0fc8998",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "small nudge",
   "concept": "train-word",
   "prompt": "Why is the nudge to the weights small in the first training example?",
   "wordings": {
    "original": "Why is the nudge to the weights small in the first training example?",
    "college": "Why is the nudge to the weights small in the first training example?",
    "simple": "The true word is “puppies.” Why do the weights move only a little?"
   },
   "answer": "**The model bet 0.85 on the true word, so the error is small**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The model bet 0.85 on the true word, so the error is small.",
     "feedback": "**The model bet 0.85 on the true word, so the error is small**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "The model bet 0.85 on the wrong word.",
     "feedback": "The 0.85 was on “puppies,” which is the true word. That is why the error is small."
    },
    {
     "id": "alt-2",
     "text": "The weights never change when the hidden piece is a word.",
     "feedback": "The weights do change. They change only a little here because the error is small."
    },
    {
     "id": "alt-3",
     "text": "The image and the sound were ignored.",
     "feedback": "The image and the sound are the reason the bet piled up on “puppies.”"
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-3dc0fc89988cf8",
   "image": "assets/slides/lecture19/015.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-word-524fddc6cc",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "low bet",
   "concept": "train-word",
   "prompt": "If the model had bet only a little on “puppies,” how would the nudge to the weights change?",
   "wordings": {
    "original": "If the model had bet only a little on “puppies,” how would the nudge to the weights change?",
    "college": "If the model had bet only a little on “puppies,” how would the nudge to the weights change?",
    "simple": "Suppose the bet on the true word were small. What would happen to the error and the nudge?"
   },
   "answer": "**The error would be larger, so the nudge to the weights would be larger**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The error would be larger, so the nudge to the weights would be larger.",
     "feedback": "**The error would be larger, so the nudge to the weights would be larger**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "The nudge would be smaller, because the bet was smaller.",
     "feedback": "A small bet on the truth is a large error. A larger error moves the weights more."
    },
    {
     "id": "alt-2",
     "text": "The nudge would stay the same, because the truth is still “puppies.”",
     "feedback": "The nudge depends on how much the model bet on the truth. A smaller bet gives a larger error."
    },
    {
     "id": "alt-3",
     "text": "There would be no nudge, because the model was wrong.",
     "feedback": "Being wrong is when the weights most need to change. The larger error gives a larger nudge."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-524fddc6ccb7de",
   "image": "assets/slides/lecture19/015.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-frame-3ce3211b6e",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "earlier frames",
   "concept": "train-frame",
   "prompt": "Why do the last few frames say a lot about the next sound frame?",
   "wordings": {
    "original": "Why do the last few frames say a lot about the next sound frame?",
    "college": "Why do the last few frames say a lot about the next sound frame?",
    "simple": "Why are the earlier frames a strong clue for a hidden sound frame?"
   },
   "answer": "**The speaker’s voice and the formants change smoothly from one frame to the next**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The speaker’s voice and the formants change smoothly from one frame to the next.",
     "feedback": "**The speaker’s voice and the formants change smoothly from one frame to the next**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue."
    },
    {
     "id": "alt-1",
     "text": "The earlier frames contain the written words.",
     "feedback": "The written words are a separate clue. The earlier frames help because the sound changes smoothly."
    },
    {
     "id": "alt-2",
     "text": "Every frame of speech is identical.",
     "feedback": "The frames differ. They change smoothly, which is why recent frames predict the next one well."
    },
    {
     "id": "alt-3",
     "text": "The earlier frames come from the image.",
     "feedback": "The earlier frames are sound. The image is a separate and weaker clue here."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-3ce3211b6e0963",
   "image": "assets/slides/lecture19/016.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-frame-584cbe361c",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "frame as numbers",
   "concept": "train-frame",
   "prompt": "What is a sound frame made of when the model predicts it?",
   "wordings": {
    "original": "What is a sound frame made of when the model predicts it?",
    "college": "What is a sound frame made of when the model predicts it?",
    "simple": "What does the model compare when it checks its guess for a frame?"
   },
   "answer": "**A column of numbers giving how much energy is in each frequency band**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A column of numbers giving how much energy is in each frequency band.",
     "feedback": "**A column of numbers giving how much energy is in each frequency band**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue."
    },
    {
     "id": "alt-1",
     "text": "A single word.",
     "feedback": "A frame is a short slice of sound, far shorter than a word. It is a column of energy values."
    },
    {
     "id": "alt-2",
     "text": "A small square of the image.",
     "feedback": "That is a patch. A frame is a column of numbers for the energy in each frequency band."
    },
    {
     "id": "alt-3",
     "text": "One probability for each word in the vocabulary.",
     "feedback": "That describes a guess for a hidden word. A frame is a column of energy values, one per frequency band."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-584cbe361c15dc",
   "image": "assets/slides/lecture19/016.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-patch-1d8fa9dbf5",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "colour error",
   "concept": "train-patch",
   "prompt": "In the third training example, why is the colour the biggest error?",
   "wordings": {
    "original": "In the third training example, why is the colour the biggest error?",
    "college": "In the third training example, why is the colour the biggest error?",
    "simple": "Why does the model get the colour of the third puppy wrong?"
   },
   "answer": "**No clue in the words, the sound or the earlier patches said the third puppy would be dark**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "No clue in the words, the sound or the earlier patches said the third puppy would be dark.",
     "feedback": "**No clue in the words, the sound or the earlier patches said the third puppy would be dark**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup."
    },
    {
     "id": "alt-1",
     "text": "The words said the third puppy is light.",
     "feedback": "The words say “three cute puppies.” They say nothing about colour."
    },
    {
     "id": "alt-2",
     "text": "The model cannot predict colour at all.",
     "feedback": "The model did predict a colour, the average of the first two puppies. It was wrong because no clue gave the true colour."
    },
    {
     "id": "alt-3",
     "text": "The earlier patches were hidden from the model.",
     "feedback": "The earlier patches were available. They gave the colours of the first two puppies, not the third."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-1d8fa9dbf5f7bd",
   "image": "assets/slides/lecture19/017.webp"
  },
  {
   "id": "modern-lecture19-mcq-train-patch-98477c29cb",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "word clue",
   "concept": "train-patch",
   "prompt": "What does the word “three” tell the model about the hidden patch?",
   "wordings": {
    "original": "What does the word “three” tell the model about the hidden patch?",
    "college": "What does the word “three” tell the model about the hidden patch?",
    "simple": "How does “three” help when only two puppies have been drawn?"
   },
   "answer": "**A third puppy must appear, because only two have been drawn so far**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A third puppy must appear, because only two have been drawn so far.",
     "feedback": "**A third puppy must appear, because only two have been drawn so far**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup."
    },
    {
     "id": "alt-1",
     "text": "The patch should be background.",
     "feedback": "Background comes from the earlier patches above. “Three” says one more puppy is coming."
    },
    {
     "id": "alt-2",
     "text": "The third puppy is dark.",
     "feedback": "No clue gives the colour. “Three” only says that another puppy must appear."
    },
    {
     "id": "alt-3",
     "text": "The image has three patches.",
     "feedback": "The image has 18 patches. “Three” is the number of puppies."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-98477c29cbc5cd",
   "image": "assets/slides/lecture19/017.webp"
  },
  {
   "id": "modern-lecture19-mcq-clue-table-6da0d0a26a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "same sense",
   "concept": "clue-table",
   "prompt": "What does a clue from the same sense as the hidden piece mostly say?",
   "wordings": {
    "original": "What does a clue from the same sense as the hidden piece mostly say?",
    "college": "What does a clue from the same sense as the hidden piece mostly say?",
    "simple": "Compare a same-sense clue with a clue from another sense. What does the same-sense clue give?"
   },
   "answer": "**How the signal continues, while the other senses say what the thing is**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "How the signal continues, while the other senses say what the thing is.",
     "feedback": "**How the signal continues, while the other senses say what the thing is**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is."
    },
    {
     "id": "alt-1",
     "text": "What the thing is, while the other senses say how the signal continues.",
     "feedback": "That is reversed. The same sense says how the signal continues, and the other senses say what the thing is."
    },
    {
     "id": "alt-2",
     "text": "Nothing, because only the other senses help.",
     "feedback": "The same sense helps a great deal. Grammar, smooth formants, and fur and background all come from the same sense."
    },
    {
     "id": "alt-3",
     "text": "The colour of the third puppy.",
     "feedback": "No clue gave that colour, which is why it was the biggest error."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-6da0d0a26a8260",
   "image": "assets/slides/lecture19/018.webp"
  },
  {
   "id": "modern-lecture19-mcq-clue-table-82e0f7e75a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "hidden frame",
   "concept": "clue-table",
   "prompt": "For a hidden sound frame, which clue comes from the same sense?",
   "wordings": {
    "original": "For a hidden sound frame, which clue comes from the same sense?",
    "college": "For a hidden sound frame, which clue comes from the same sense?",
    "simple": "Which clue for a hidden frame comes from the sound itself?"
   },
   "answer": "**The voice and the formants carry on**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The voice and the formants carry on.",
     "feedback": "**The voice and the formants carry on**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is."
    },
    {
     "id": "alt-1",
     "text": "“Three cute” calls for a plural noun.",
     "feedback": "That is a clue from the words for a hidden word."
    },
    {
     "id": "alt-2",
     "text": "The image contains puppies.",
     "feedback": "That is a clue from the image, which is a different sense from sound."
    },
    {
     "id": "alt-3",
     "text": "The fur and the background carry on.",
     "feedback": "That is the same-sense clue for a hidden image patch."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-82e0f7e75a6d68",
   "image": "assets/slides/lecture19/018.webp"
  },
  {
   "id": "modern-lecture19-mcq-talking-back-e55afea560",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "talking back",
   "concept": "talking-back",
   "prompt": "How does the model produce speech?",
   "wordings": {
    "original": "How does the model produce speech?",
    "college": "How does the model produce speech?",
    "simple": "Which sequence describes how the model talks back?"
   },
   "answer": "**Sound is compressed into codes, the model predicts the next code like the next word, and a decoder turns the codes back into sound**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Sound is compressed into codes, the model predicts the next code like the next word, and a decoder turns the codes back into sound.",
     "feedback": "**Sound is compressed into codes, the model predicts the next code like the next word, and a decoder turns the codes back into sound**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave."
    },
    {
     "id": "alt-1",
     "text": "The model predicts air pressure directly, with no codes.",
     "feedback": "Sound is first compressed into discrete codes, and the model predicts those codes."
    },
    {
     "id": "alt-2",
     "text": "A decoder turns the image patches into sound.",
     "feedback": "The decoder turns sound codes back into a sound wave. It does not use image patches."
    },
    {
     "id": "alt-3",
     "text": "The model replays the speech it heard during training.",
     "feedback": "The model predicts new codes one at a time, in the same way it predicts the next word."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture19-e55afea560ebe9",
   "image": "assets/slides/lecture19/019.webp"
  },
  {
   "id": "modern-lecture19-written-a841d9a999f2a9",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "learning from a hidden word",
   "concept": "hidden-word",
   "prompt": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
   "wordings": {
    "original": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
    "college": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
    "simple": "Describe what happens, step by step, when an LLM trains on “The chef cracks the ?”."
   },
   "answer": "The LLM learns by guessing the hidden last word and then changing its weights. Each earlier word gives a clue about the hidden word, so the model bets most on “egg” and less on “nut” and “code.” When the true word is revealed, the weights are nudged so the right word gets a bigger bet next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-a841d9a999f2a9"
  },
  {
   "id": "modern-lecture19-written-b7e40ae24e9e8d",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "bets",
   "concept": "hidden-word",
   "prompt": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
   "wordings": {
    "original": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
    "college": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
    "simple": "The model gives three words different bets. Explain why."
   },
   "answer": "The model spreads its bets because it does not know the hidden word. All three words could follow “The chef cracks the.” The earlier words make “egg” the most likely, so “egg” gets the largest bet, “nut” gets a smaller one and “code” gets the smallest.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-b7e40ae24e9e8d"
  },
  {
   "id": "modern-lecture19-written-f5aa3987bd87c1",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "three forms",
   "concept": "three-forms",
   "prompt": "Compare the forms in which text, speech and an image arrive before conversion.",
   "wordings": {
    "original": "Compare the forms in which text, speech and an image arrive before conversion.",
    "college": "Compare the forms in which text, speech and an image arrive before conversion.",
    "simple": "How do text, speech and an image differ before they are turned into vectors?"
   },
   "answer": "Text is already a row of pieces, such as “Now,” “crack,” “the” and “egg.” Speech is air pressure changing in time, and an image is a grid of light. Speech and images contain no words, so they are not yet in a form the LLM can read.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-f5aa3987bd87c1"
  },
  {
   "id": "modern-lecture19-written-90ab6261c1dd14",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "conversion",
   "concept": "three-forms",
   "prompt": "Why do speech and images have to be converted before an LLM can use them?",
   "wordings": {
    "original": "Why do speech and images have to be converted before an LLM can use them?",
    "college": "Why do speech and images have to be converted before an LLM can use them?",
    "simple": "Explain why the first job with speech and images is a conversion."
   },
   "answer": "Speech and images have to be converted because a row of vectors is all the LLM can read. Speech is air pressure changing in time, and an image is a grid of light, so neither one is a row of vectors. Once they are converted, the model can read them in one row together with text.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-90ab6261c1dd14"
  },
  {
   "id": "modern-lecture19-written-49ee520d8ea56a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "speech to vectors",
   "concept": "speech-frames",
   "prompt": "Describe how speech is turned into a row of vectors.",
   "wordings": {
    "original": "Describe how speech is turned into a row of vectors.",
    "college": "Describe how speech is turned into a row of vectors.",
    "simple": "Explain the steps that turn a stretch of speech into vectors an LLM can read."
   },
   "answer": "Speech is turned into vectors by slicing it in time. First the sound is cut into short slices called frames, each about 20 milliseconds long. Then the slices go through a speech encoder, which is a network trained on a large amount of audio. One vector comes out for each slice, and the vectors stay in time order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-49ee520d8ea56a"
  },
  {
   "id": "modern-lecture19-written-d863a9077afc3e",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "fifty vectors",
   "concept": "speech-frames",
   "prompt": "Why does one second of speech become 50 vectors?",
   "wordings": {
    "original": "Why does one second of speech become 50 vectors?",
    "college": "Why does one second of speech become 50 vectors?",
    "simple": "Explain where the 50 vectors for one second of speech come from."
   },
   "answer": "One second of speech becomes 50 vectors because each slice gets one vector. Each slice is about 20 milliseconds long, and 50 slices of that length fill one second. The speech encoder gives one vector per slice, so one second gives 50 vectors.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-d863a9077afc3e"
  },
  {
   "id": "modern-lecture19-written-381aeab55c3fab",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "image to vectors",
   "concept": "image-patches",
   "prompt": "Describe how an image is turned into a row of vectors.",
   "wordings": {
    "original": "Describe how an image is turned into a row of vectors.",
    "college": "Describe how an image is turned into a row of vectors.",
    "simple": "Explain the steps that turn the image of an egg in a pan into vectors."
   },
   "answer": "An image is turned into vectors by cutting it into patches. First a grid cuts the image into small squares called patches, 16 of them in the egg example. Then the patches are laid out in a row in reading order, so the image becomes a sequence. A vision encoder then gives one vector for each patch.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-381aeab55c3fab"
  },
  {
   "id": "modern-lecture19-written-a009aa035d8366",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "speech and image conversion",
   "concept": "image-patches",
   "prompt": "Give one similarity and one difference between converting speech and converting an image.",
   "wordings": {
    "original": "Give one similarity and one difference between converting speech and converting an image.",
    "college": "Give one similarity and one difference between converting speech and converting an image.",
    "simple": "How is turning speech into vectors like turning an image into vectors, and how is it different?"
   },
   "answer": "The similarity is that both are cut into small pieces, and an encoder gives one vector for each piece, in order. The difference is what is cut. Speech is cut in time into frames of about 20 milliseconds. An image is cut in space into square patches, which are then placed in reading order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-a009aa035d8366"
  },
  {
   "id": "modern-lecture19-written-0278704830c147",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "cross-modal dependency",
   "concept": "cross-modal",
   "prompt": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
   "wordings": {
    "original": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
    "college": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
    "simple": "Explain cross-modal dependencies using the row with image patches, speech frames and words."
   },
   "answer": "A cross-modal dependency is a link in which a piece from one sense helps predict a piece from another sense. In “Now crack the ?”, an image patch containing an egg helps predict the hidden word. The sound of cracking helps too. These clues come from the image and the sound, not from the earlier words.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-0278704830c147"
  },
  {
   "id": "modern-lecture19-written-6c16eccf06bc69",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "same and different",
   "concept": "cross-modal",
   "prompt": "When the row holds three senses, what is the same as with text alone, and what is different?",
   "wordings": {
    "original": "When the row holds three senses, what is the same as with text alone, and what is different?",
    "college": "When the row holds three senses, what is the same as with text alone, and what is different?",
    "simple": "Compare guessing a hidden word in a text-only row with guessing it in a row that also holds image patches and speech frames."
   },
   "answer": "The game is the same. The model still guesses the hidden piece from the pieces it can read, and the earlier words still give clues. The difference is where the clues come from. With three senses in the row, some clues come from image patches and speech frames.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-6c16eccf06bc69"
  },
  {
   "id": "modern-lecture19-written-6981a64b4a9720",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "reading a spectrogram",
   "concept": "three-views",
   "prompt": "Explain how to read the spectrogram of “three cute puppies.”",
   "wordings": {
    "original": "Explain how to read the spectrogram of “three cute puppies.”",
    "college": "Explain how to read the spectrogram of “three cute puppies.”",
    "simple": "What do left to right, height and darkness mean in the spectrogram?"
   },
   "answer": "In the spectrogram, time runs from left to right, so “three” comes first and “puppies” comes last. A higher position means a higher frequency. A darker area means more energy. Each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-6981a64b4a9720"
  },
  {
   "id": "modern-lecture19-written-dcf07b00f896e6",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "three views",
   "concept": "three-views",
   "prompt": "What does “three views of one event” mean for “three cute puppies”?",
   "wordings": {
    "original": "What does “three views of one event” mean for “three cute puppies”?",
    "college": "What does “three views of one event” mean for “three cute puppies”?",
    "simple": "Explain why the image, the spectrogram and the words are called three views of one event."
   },
   "answer": "The image, the spoken phrase and the written words all describe the same thing, which is three cute puppies. The image gives it as patches, the speech gives it as frames, and the text gives it as words. In training, all three go into one row, and the model guesses a hidden piece of that row.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-dcf07b00f896e6"
  },
  {
   "id": "modern-lecture19-written-fc2123a0004508",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "adding the other senses",
   "concept": "train-word",
   "prompt": "Compare the model’s bets with text alone and with the image and sound added.",
   "wordings": {
    "original": "Compare the model’s bets with text alone and with the image and sound added.",
    "college": "Compare the model’s bets with text alone and with the image and sound added.",
    "simple": "How do the bets on the next word change when the image and the sound are added to “three cute”?"
   },
   "answer": "With text alone, the bets are spread out over “kittens,” “puppies” and “babies,” because many endings fit “three cute.” With the image and the sound, the bet piles up on “puppies.” This is because the image contains puppies and the sound contains the spoken word “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-fc2123a0004508"
  },
  {
   "id": "modern-lecture19-written-a44488ff524be6",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "small nudge",
   "concept": "train-word",
   "prompt": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
   "wordings": {
    "original": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
    "college": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
    "simple": "Explain why the weights move only a little after the first training example."
   },
   "answer": "The nudge is small because the error is small. The model is graded on how much it bet on the true word. It bet 0.85 on “puppies,” which is a lot, so there is little to correct and the weights move only a little.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-a44488ff524be6"
  },
  {
   "id": "modern-lecture19-written-d3c27ecb648cb4",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "low bet",
   "concept": "train-word",
   "prompt": "What would happen to the nudge if the model had bet only a little on “puppies”?",
   "wordings": {
    "original": "What would happen to the nudge if the model had bet only a little on “puppies”?",
    "college": "What would happen to the nudge if the model had bet only a little on “puppies”?",
    "simple": "Predict how the error and the nudge would change if the bet on the true word were small."
   },
   "answer": "The nudge would be larger. A small bet on the true word means a large error. A larger error moves the weights more, so that next time the true word gets a bigger bet.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-d3c27ecb648cb4"
  },
  {
   "id": "modern-lecture19-written-ab54c818fc789a",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "clues for a frame",
   "concept": "train-frame",
   "prompt": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
   "wordings": {
    "original": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
    "college": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
    "simple": "Explain how the earlier frames, the words and the image each help predict the next sound frame."
   },
   "answer": "The earlier frames help because the voice and the formants change smoothly, so the last few frames say a lot about the next one. The words say which sound should come next, which here is the vowel in “pup.” The image contains puppies, so it backs up the words, but it is a weaker clue here.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-ab54c818fc789a"
  },
  {
   "id": "modern-lecture19-written-600bcb2ac4ff3e",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "frame error",
   "concept": "train-frame",
   "prompt": "What is the error when the model guesses a sound frame?",
   "wordings": {
    "original": "What is the error when the model guesses a sound frame?",
    "college": "What is the error when the model guesses a sound frame?",
    "simple": "Explain how the model’s guess for a frame is compared with the truth."
   },
   "answer": "A frame is a column of numbers, and each number is how much energy there is in one frequency band. The model’s guess is another column of numbers. The error is how far apart each number in the guess is from the matching number in the true frame. That error nudges the weights.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-600bcb2ac4ff3e"
  },
  {
   "id": "modern-lecture19-written-8a99ab919d2117",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "clues for a patch",
   "concept": "train-patch",
   "prompt": "Explain what each clue gives the model when it predicts the hidden image patch.",
   "wordings": {
    "original": "Explain what each clue gives the model when it predicts the hidden image patch.",
    "college": "Explain what each clue gives the model when it predicts the hidden image patch.",
    "simple": "How do the earlier patches, the words and the sound help predict the hidden patch?"
   },
   "answer": "The earlier patches give background above and two puppies to the left, so the model has seen what a puppy in this image looks like. The word “three” says a third puppy must appear, and “puppies” says to expect dog ears. The sound carries the same words, so it backs up the text.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-8a99ab919d2117"
  },
  {
   "id": "modern-lecture19-written-f09c1e7f05f7da",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "colour error",
   "concept": "train-patch",
   "prompt": "Why is the colour the biggest error when the model guesses the hidden patch?",
   "wordings": {
    "original": "Why is the colour the biggest error when the model guesses the hidden patch?",
    "college": "Why is the colour the biggest error when the model guesses the hidden patch?",
    "simple": "The model guesses a light brown ear, but the true patch is dark. Explain why."
   },
   "answer": "The colour is the biggest error because no clue gave the colour of the third puppy. The model guessed a puppy ear in the average colour of the first two puppies. The true puppy is dark, and nothing in the words, the sound or the earlier patches said so.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-f09c1e7f05f7da"
  },
  {
   "id": "modern-lecture19-written-eba34a3d35eae0",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "which systems",
   "concept": "train-patch",
   "prompt": "Which systems are trained to predict image patches, and which usually are not?",
   "wordings": {
    "original": "Which systems are trained to predict image patches, and which usually are not?",
    "college": "Which systems are trained to predict image patches, and which usually are not?",
    "simple": "Is every system trained to predict a hidden image patch? Explain."
   },
   "answer": "Only systems that also produce images are trained to predict image patches. Systems that only read images usually skip this step. Predicting a patch is like teaching the model to draw what it was told, so it matters only when the system has to draw.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-eba34a3d35eae0"
  },
  {
   "id": "modern-lecture19-written-e83cbc0427df86",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "two kinds of clue",
   "concept": "clue-table",
   "prompt": "What is the difference between a clue from the same sense and a clue from another sense?",
   "wordings": {
    "original": "What is the difference between a clue from the same sense and a clue from another sense?",
    "college": "What is the difference between a clue from the same sense and a clue from another sense?",
    "simple": "Compare what same-sense clues and other-sense clues tell the model about a hidden piece."
   },
   "answer": "A clue from the same sense mostly says how the signal continues. Grammar does this for a hidden word, smooth formants do it for a hidden frame, and fur and background do it for a hidden patch. Clues from the other senses mostly say what the thing is, which here is puppies, three of them.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-e83cbc0427df86"
  },
  {
   "id": "modern-lecture19-written-c232c4340a6aa3",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "all three senses",
   "concept": "clue-table",
   "prompt": "Why does training on words, sound and images together help?",
   "wordings": {
    "original": "Why does training on words, sound and images together help?",
    "college": "Why does training on words, sound and images together help?",
    "simple": "Explain why the model learns better from all three senses in one row."
   },
   "answer": "Training on all three senses together helps because each sense fills gaps the others leave. A clue from the same sense says how the signal continues. Clues from the other senses say what the thing is. With all three, the model has both kinds of clue for every hidden piece.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-c232c4340a6aa3"
  },
  {
   "id": "modern-lecture19-written-ef667bffd61e6c",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "talking back",
   "concept": "talking-back",
   "prompt": "Explain how the model talks back.",
   "wordings": {
    "original": "Explain how the model talks back.",
    "college": "Explain how the model talks back.",
    "simple": "Describe the steps that let the model produce speech."
   },
   "answer": "The model talks back by predicting sound codes. First, sound is compressed into discrete codes, and each code works like a new word in the vocabulary. Then the model predicts the next code exactly as it predicts the next word. Last, a decoder turns the codes back into a sound wave.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-ef667bffd61e6c"
  },
  {
   "id": "modern-lecture19-written-f7665126311595",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "what is new",
   "concept": "talking-back",
   "prompt": "What three things are new when an LLM is trained on words, sounds and images?",
   "wordings": {
    "original": "What three things are new when an LLM is trained on words, sounds and images?",
    "college": "What three things are new when an LLM is trained on words, sounds and images?",
    "simple": "List the three new requirements for training on three senses."
   },
   "answer": "The first new thing is a shared currency, in which everything becomes vectors in one row. The second is data where the senses appear together. The third is a schedule that protects what was already learned.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-f7665126311595"
  },
  {
   "id": "modern-lecture19-written-9dcd4ddf2c3f38",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "type": "written",
   "topic": "what stays the same",
   "concept": "talking-back",
   "prompt": "What stays the same when the signal holds words, sounds and images?",
   "wordings": {
    "original": "What stays the same when the signal holds words, sounds and images?",
    "college": "What stays the same when the signal holds words, sounds and images?",
    "simple": "When sounds and images are added to the signal, what does not change?"
   },
   "answer": "The learning rule stays the same. The model still finds the dependencies in the signal by guessing a hidden piece and nudging its weights. The signal has become wider, because it now holds words, sounds and images.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture19-9dcd4ddf2c3f38"
  },
  {
   "id": "modern-lecture21-mcq-three-ideas-f460d1062e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "sequence regularity",
   "concept": "three-ideas",
   "prompt": "What does an LLM learn about a sequence?",
   "wordings": {
    "original": "What does an LLM learn about a sequence?",
    "college": "What does an LLM learn about a sequence?",
    "simple": "Which description fits what an LLM learns?"
   },
   "answer": "**Its regularity, which is what tends to come next given what has come so far**. Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Its regularity, which is what tends to come next given what has come so far.",
     "feedback": "**Its regularity, which is what tends to come next given what has come so far**. Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times."
    },
    {
     "id": "alt-1",
     "text": "A fixed list of rules that a person wrote for it.",
     "feedback": "Nobody writes the rules. The LLM learns what tends to come next from the sequences it is trained on."
    },
    {
     "id": "alt-2",
     "text": "Only the first item of each sequence.",
     "feedback": "The LLM uses everything that has come so far to predict what tends to come next."
    },
    {
     "id": "alt-3",
     "text": "The meaning of each word, one word at a time, with no order.",
     "feedback": "Order is the point. The LLM learns what tends to come next in the sequence."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-f460d1062e77b9",
   "image": "assets/slides/lecture21/002.webp"
  },
  {
   "id": "modern-lecture21-mcq-three-ideas-74fac120ee",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "voice assistant",
   "concept": "three-ideas",
   "prompt": "In terms of LLMs, what is a voice assistant?",
   "wordings": {
    "original": "In terms of LLMs, what is a voice assistant?",
    "college": "In terms of LLMs, what is a voice assistant?",
    "simple": "How is a voice assistant described in terms of LLMs?"
   },
   "answer": "**A group of LLMs put together to converse with humans**. Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A group of LLMs put together to converse with humans.",
     "feedback": "**A group of LLMs put together to converse with humans**. Learning the regularity of a sequence is learning what tends to come next, given what has come so far. Each neural network does a small part of the job, and SGD makes a small correction to the weights a very great number of times."
    },
    {
     "id": "alt-1",
     "text": "One neuron with a very large number of weights.",
     "feedback": "A voice assistant is a group of LLMs, and each LLM is many neural networks working together."
    },
    {
     "id": "alt-2",
     "text": "A list of recorded answers that are played back.",
     "feedback": "Nothing is played back from a list. A group of LLMs produces the conversation."
    },
    {
     "id": "alt-3",
     "text": "A text LLM with no sound in it.",
     "feedback": "A voice assistant converses with humans in sound. It is a group of LLMs put together for that job."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-74fac120eeec58",
   "image": "assets/slides/lecture21/002.webp"
  },
  {
   "id": "modern-lecture21-mcq-real-talk-0040649ef5",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "listening out loud",
   "concept": "real-talk",
   "prompt": "Ben says “mm-hm” while Ana is still talking. What is Ben doing?",
   "wordings": {
    "original": "Ben says “mm-hm” while Ana is still talking. What is Ben doing?",
    "college": "Ben says “mm-hm” while Ana is still talking. What is Ben doing?",
    "simple": "What does a short “mm-hm” inside the other person’s turn do?"
   },
   "answer": "**He is listening out loud**. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "He is listening out loud.",
     "feedback": "**He is listening out loud**. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all."
    },
    {
     "id": "alt-1",
     "text": "He is taking the turn away from Ana.",
     "feedback": "Ana keeps talking. The “mm-hm” only tells her that Ben is listening."
    },
    {
     "id": "alt-2",
     "text": "He is waiting for Ana to say “over.”",
     "feedback": "Saying “over” belongs to a walkie-talkie. In real talk Ben can make a sound while Ana is speaking."
    },
    {
     "id": "alt-3",
     "text": "He has stopped listening.",
     "feedback": "The “mm-hm” means the opposite. Ben is listening, and he says so out loud."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-0040649ef511d3",
   "image": "assets/slides/lecture21/003.webp"
  },
  {
   "id": "modern-lecture21-mcq-real-talk-daa4ff7661",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "gap between turns",
   "concept": "real-talk",
   "prompt": "About how long is the gap between turns when people talk?",
   "wordings": {
    "original": "About how long is the gap between turns when people talk?",
    "college": "About how long is the gap between turns when people talk?",
    "simple": "How much silence is there, on average, between one person’s turn and the next?"
   },
   "answer": "**About 0.2 seconds on average, and often there is no gap at all**. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "About 0.2 seconds on average, and often there is no gap at all.",
     "feedback": "**About 0.2 seconds on average, and often there is no gap at all**. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts one of his turns before Ana has finished, and between turns the gap is only about 0.2 seconds on average and often there is no gap at all."
    },
    {
     "id": "alt-1",
     "text": "About 2 seconds on average.",
     "feedback": "People answer in a fraction of a second. The average gap is about 0.2 seconds."
    },
    {
     "id": "alt-2",
     "text": "About 80 milliseconds, every time.",
     "feedback": "The number 80 milliseconds is the length of one of Mimi’s slices. The average gap between turns is about 0.2 seconds."
    },
    {
     "id": "alt-3",
     "text": "There is always a long, clean gap.",
     "feedback": "Often there is no gap at all, and one person can start before the other has finished."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-daa4ff76619089",
   "image": "assets/slides/lecture21/003.webp"
  },
  {
   "id": "modern-lecture21-mcq-duplex-3701e730ed",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "half-duplex",
   "concept": "duplex",
   "prompt": "What does half-duplex mean?",
   "wordings": {
    "original": "What does half-duplex mean?",
    "college": "What does half-duplex mean?",
    "simple": "Which description fits a half-duplex line?"
   },
   "answer": "**One direction is open at a time, as on a walkie-talkie**. A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "One direction is open at a time, as on a walkie-talkie.",
     "feedback": "**One direction is open at a time, as on a walkie-talkie**. A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment."
    },
    {
     "id": "alt-1",
     "text": "Both directions are open all the time.",
     "feedback": "That is full-duplex, as on a telephone. Half-duplex carries one direction at a time."
    },
    {
     "id": "alt-2",
     "text": "Half of the words are lost.",
     "feedback": "Half-duplex is about direction. One direction is open at a time, and the other waits."
    },
    {
     "id": "alt-3",
     "text": "Two people share one voice.",
     "feedback": "Each person has a voice. They take turns because only one direction is open at a time."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-3701e730ed2ce0",
   "image": "assets/slides/lecture21/004.webp"
  },
  {
   "id": "modern-lecture21-mcq-duplex-3e978ec796",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "full-duplex",
   "concept": "duplex",
   "prompt": "What does full-duplex mean?",
   "wordings": {
    "original": "What does full-duplex mean?",
    "college": "What does full-duplex mean?",
    "simple": "Which description fits a full-duplex line?"
   },
   "answer": "**Both directions are open all the time, as on a telephone**. A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Both directions are open all the time, as on a telephone.",
     "feedback": "**Both directions are open all the time, as on a telephone**. A walkie-talkie is half-duplex, so one person talks and the other waits to hear “over” before answering later. A telephone is full-duplex, so both people can talk and hear at the same moment."
    },
    {
     "id": "alt-1",
     "text": "One direction is open at a time.",
     "feedback": "That is half-duplex, as on a walkie-talkie. In full-duplex both directions are open all the time."
    },
    {
     "id": "alt-2",
     "text": "Each person waits for the other to say “over.”",
     "feedback": "Waiting for “over” belongs to half-duplex. In full-duplex nobody has to wait."
    },
    {
     "id": "alt-3",
     "text": "The line is open only while someone is silent.",
     "feedback": "Both directions stay open all the time, whether a person is talking or silent."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-3e978ec79678e8",
   "image": "assets/slides/lecture21/004.webp"
  },
  {
   "id": "modern-lecture21-mcq-relay-eec3f083df",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "order of the relay",
   "concept": "relay",
   "prompt": "In the relay of four systems, which order do the systems work in?",
   "wordings": {
    "original": "In the relay of four systems, which order do the systems work in?",
    "college": "In the relay of four systems, which order do the systems work in?",
    "simple": "What is the order of the four systems in the older voice assistant?"
   },
   "answer": "**Voice activity detection, then speech recognition, then a text LLM, then speech synthesis**. **Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Voice activity detection, then speech recognition, then a text LLM, then speech synthesis.",
     "feedback": "**Voice activity detection, then speech recognition, then a text LLM, then speech synthesis**. **Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech."
    },
    {
     "id": "alt-1",
     "text": "Speech synthesis, then a text LLM, then speech recognition, then voice activity detection.",
     "feedback": "That is the order backward. The relay starts by deciding that the person has stopped talking and ends by turning the reply into speech."
    },
    {
     "id": "alt-2",
     "text": "Speech recognition, then voice activity detection, then speech synthesis, then a text LLM.",
     "feedback": "The relay first decides that the person has stopped talking. The text LLM writes the reply before it is turned into speech."
    },
    {
     "id": "alt-3",
     "text": "All four systems work at the same time.",
     "feedback": "Each system waits for the one before it to finish, so they work one after another."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-eec3f083df9bde",
   "image": "assets/slides/lecture21/005.webp"
  },
  {
   "id": "modern-lecture21-mcq-relay-a74e6faf7e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "the part that reasons",
   "concept": "relay",
   "prompt": "In the relay of four systems, which part reasons?",
   "wordings": {
    "original": "In the relay of four systems, which part reasons?",
    "college": "In the relay of four systems, which part reasons?",
    "simple": "Which of the four systems in the relay does the reasoning?"
   },
   "answer": "**The text LLM that writes the reply**. **Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The text LLM that writes the reply.",
     "feedback": "**The text LLM that writes the reply**. **Voice activity detection** decides whether the person has stopped talking. **Speech recognition** then turns the speech into text, a text LLM writes a reply, and **speech synthesis** turns the reply into speech."
    },
    {
     "id": "alt-1",
     "text": "Voice activity detection.",
     "feedback": "Voice activity detection only decides whether the person has stopped talking."
    },
    {
     "id": "alt-2",
     "text": "Speech recognition.",
     "feedback": "Speech recognition only turns the speech into text."
    },
    {
     "id": "alt-3",
     "text": "Speech synthesis.",
     "feedback": "Speech synthesis only turns the reply into speech."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-a74e6faf7ef1c9",
   "image": "assets/slides/lecture21/005.webp"
  },
  {
   "id": "modern-lecture21-mcq-relay-loss-295ecf4e5a",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "tone",
   "concept": "relay-loss",
   "prompt": "Why does the relay lose the tone of a voice?",
   "wordings": {
    "original": "Why does the relay lose the tone of a voice?",
    "college": "Why does the relay lose the tone of a voice?",
    "simple": "What makes a sigh, a laugh or a worried voice disappear in the relay?"
   },
   "answer": "**The speech is turned into text, and text carries the words only**. Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The speech is turned into text, and text carries the words only.",
     "feedback": "**The speech is turned into text, and text carries the words only**. Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text."
    },
    {
     "id": "alt-1",
     "text": "The microphone cannot pick up a sigh or a laugh.",
     "feedback": "The sound is picked up. The tone is lost at the step where speech becomes text."
    },
    {
     "id": "alt-2",
     "text": "The text LLM removes the tone on purpose.",
     "feedback": "The text LLM never receives the tone. Text carries the words only."
    },
    {
     "id": "alt-3",
     "text": "The delays between the systems add up.",
     "feedback": "The delays explain the loss of time. Tone is lost because text carries the words only."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-295ecf4e5a5b3e",
   "image": "assets/slides/lecture21/006.webp"
  },
  {
   "id": "modern-lecture21-mcq-relay-loss-461fb5a2ec",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "time",
   "concept": "relay-loss",
   "prompt": "Why does the relay answer more slowly than a person?",
   "wordings": {
    "original": "Why does the relay answer more slowly than a person?",
    "college": "Why does the relay answer more slowly than a person?",
    "simple": "What makes the relay slow to answer?"
   },
   "answer": "**Each system waits for the one before it, so the delays add up to seconds**. Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Each system waits for the one before it, so the delays add up to seconds.",
     "feedback": "**Each system waits for the one before it, so the delays add up to seconds**. Every system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. Text carries the words only, so a sigh, a laugh or a worried voice is gone once speech becomes text."
    },
    {
     "id": "alt-1",
     "text": "The text LLM needs seconds to choose each word.",
     "feedback": "The delay does not come from one part. Each of the four systems adds its own delay, and the delays add up."
    },
    {
     "id": "alt-2",
     "text": "People answer slowly too, so the relay matches them.",
     "feedback": "People answer in a fraction of a second. The relay takes seconds."
    },
    {
     "id": "alt-3",
     "text": "The relay waits for the person to say “over.”",
     "feedback": "The relay waits for its own systems. Each one has to finish before the next one starts."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-461fb5a2ecbf70",
   "image": "assets/slides/lecture21/006.webp"
  },
  {
   "id": "modern-lecture21-mcq-moshi-one-model-bca09a759f",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "one model",
   "concept": "moshi-one-model",
   "prompt": "What is the idea behind Moshi?",
   "wordings": {
    "original": "What is the idea behind Moshi?",
    "college": "What is the idea behind Moshi?",
    "simple": "Which statement gives the idea that Moshi is built on?"
   },
   "answer": "**A conversation is a sequence, so one LLM can learn its regularity directly in sound, with both voices in it**. A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 7
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A conversation is a sequence, so one LLM can learn its regularity directly in sound, with both voices in it.",
     "feedback": "**A conversation is a sequence, so one LLM can learn its regularity directly in sound, with both voices in it**. A conversation is a sequence, and an LLM learns the regularity of sequences. So one LLM can learn the regularity of a conversation directly in sound, with both voices in the sequence."
    },
    {
     "id": "alt-1",
     "text": "A conversation is text, so four systems pass it along.",
     "feedback": "Passing text along four systems is the relay. Moshi is one model with sound in and sound out."
    },
    {
     "id": "alt-2",
     "text": "A conversation is a set of rules, so a person writes them into the program.",
     "feedback": "Nobody writes the rules. One LLM learns the regularity of the conversation."
    },
    {
     "id": "alt-3",
     "text": "A conversation has one voice at a time, so the other voice is left out.",
     "feedback": "Both voices are in the sequence that Moshi learns."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-bca09a759ff25e",
   "image": "assets/slides/lecture21/007.webp"
  },
  {
   "id": "modern-lecture21-mcq-four-parts-7082f7c111",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "two streams",
   "concept": "four-parts",
   "prompt": "Which of the four parts of Moshi answers the question of how it can listen and speak at once?",
   "wordings": {
    "original": "Which of the four parts of Moshi answers the question of how it can listen and speak at once?",
    "college": "Which of the four parts of Moshi answers the question of how it can listen and speak at once?",
    "simple": "Which part of Moshi lets it listen and speak at the same time?"
   },
   "answer": "**The two streams**. Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The two streams.",
     "feedback": "**The two streams**. Mimi answers how sound becomes **tokens** (symbols taken from a fixed list, which become the vector input to an LLM). The two streams answer how Moshi can listen and speak at once, and the inner monologue answers how it keeps its words sensible."
    },
    {
     "id": "alt-1",
     "text": "Mimi.",
     "feedback": "Mimi answers a different question, which is how sound becomes tokens."
    },
    {
     "id": "alt-2",
     "text": "The inner monologue.",
     "feedback": "The inner monologue answers how Moshi keeps its words sensible."
    },
    {
     "id": "alt-3",
     "text": "The two LLMs.",
     "feedback": "The two LLMs answer how Moshi can be fast enough."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-7082f7c111e52d",
   "image": "assets/slides/lecture21/008.webp"
  },
  {
   "id": "modern-lecture21-mcq-sound-not-tokens-4a0d3f1d2d",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "sound as numbers",
   "concept": "sound-not-tokens",
   "prompt": "Why can an LLM not read sound the way it reads text?",
   "wordings": {
    "original": "Why can an LLM not read sound the way it reads text?",
    "college": "Why can an LLM not read sound the way it reads text?",
    "simple": "What makes raw sound unready for an LLM?"
   },
   "answer": "**Sound is 24,000 numbers every second, with no fixed list and no symbols**. Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Sound is 24,000 numbers every second, with no fixed list and no symbols.",
     "feedback": "**Sound is 24,000 numbers every second, with no fixed list and no symbols**. Text such as “the cat sat down” is already symbols taken from a fixed list. Sound from a microphone is 24,000 measurements of air pressure every second, with no list and no symbols."
    },
    {
     "id": "alt-1",
     "text": "Sound has too few numbers for an LLM to use.",
     "feedback": "Sound has a great many numbers, 24,000 every second, and none of them is taken from a fixed list."
    },
    {
     "id": "alt-2",
     "text": "Sound is already a short row of symbols.",
     "feedback": "That describes text. Sound is 24,000 numbers every second, with no list and no symbols."
    },
    {
     "id": "alt-3",
     "text": "Sound cannot be measured.",
     "feedback": "A microphone measures it 24,000 times every second. The problem is that the measurements are not symbols."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-4a0d3f1d2dcfa1",
   "image": "assets/slides/lecture21/009.webp"
  },
  {
   "id": "modern-lecture21-mcq-mimi-828539ee95",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "the narrow gate",
   "concept": "mimi",
   "prompt": "In Mimi, what may pass between the encoder and the decoder?",
   "wordings": {
    "original": "In Mimi, what may pass between the encoder and the decoder?",
    "college": "In Mimi, what may pass between the encoder and the decoder?",
    "simple": "What is allowed through the narrow gate in the middle of Mimi?"
   },
   "answer": "**Only tokens**. The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Only tokens.",
     "feedback": "**Only tokens**. The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in."
    },
    {
     "id": "alt-1",
     "text": "The raw sound.",
     "feedback": "The raw sound stops at the encoder. Only tokens may pass to the decoder."
    },
    {
     "id": "alt-2",
     "text": "Written words.",
     "feedback": "Mimi does not pass words. Only tokens may pass."
    },
    {
     "id": "alt-3",
     "text": "Anything, because the gate is wide.",
     "feedback": "The gate is narrow. Only tokens may pass through it."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-828539ee95c2af",
   "image": "assets/slides/lecture21/010.webp"
  },
  {
   "id": "modern-lecture21-mcq-mimi-2273f694c3",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "goal of mimi",
   "concept": "mimi",
   "prompt": "With what main goal does SGD train Mimi’s two networks?",
   "wordings": {
    "original": "With what main goal does SGD train Mimi’s two networks?",
    "college": "With what main goal does SGD train Mimi’s two networks?",
    "simple": "What is Mimi trained to do?"
   },
   "answer": "**What comes out should sound like what went in**. The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "What comes out should sound like what went in.",
     "feedback": "**What comes out should sound like what went in**. The **encoder** is the network that takes sound in and gives tokens, and the **decoder** is the network that takes tokens and gives sound out. SGD trains both networks with one main goal, which is that what comes out should sound like what went in."
    },
    {
     "id": "alt-1",
     "text": "What comes out should be text.",
     "feedback": "Mimi gives back sound. The goal is that the sound coming out matches the sound going in."
    },
    {
     "id": "alt-2",
     "text": "What comes out should be silence.",
     "feedback": "The goal is a match. The sound coming out should be like the sound going in."
    },
    {
     "id": "alt-3",
     "text": "What comes out should be louder than what went in.",
     "feedback": "Loudness is not the goal. The sound coming out should be like the sound going in."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-2273f694c3f945",
   "image": "assets/slides/lecture21/010.webp"
  },
  {
   "id": "modern-lecture21-mcq-hundred-tokens-d4b506c972",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "tokens per second",
   "concept": "hundred-tokens",
   "prompt": "After Mimi, how many tokens stand for one second of speech?",
   "wordings": {
    "original": "After Mimi, how many tokens stand for one second of speech?",
    "college": "After Mimi, how many tokens stand for one second of speech?",
    "simple": "How many tokens does one second of speech become?"
   },
   "answer": "**100 tokens, which is 12.5 slices times 8 tokens**. One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "100 tokens, which is 12.5 slices times 8 tokens.",
     "feedback": "**100 tokens, which is 12.5 slices times 8 tokens**. One slice lasts 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens, so 12.5 slices times 8 tokens is 100 tokens per second."
    },
    {
     "id": "alt-1",
     "text": "24,000 tokens.",
     "feedback": "The number 24,000 is the count of numbers per second before Mimi. After Mimi there are 100 tokens."
    },
    {
     "id": "alt-2",
     "text": "12.5 tokens.",
     "feedback": "There are 12.5 slices per second. Each slice gives 8 tokens, so one second gives 100 tokens."
    },
    {
     "id": "alt-3",
     "text": "3 or 4 tokens.",
     "feedback": "That is one second of talk as text. As sound, one second is 100 tokens."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-d4b506c972ecc2",
   "image": "assets/slides/lecture21/011.webp"
  },
  {
   "id": "modern-lecture21-mcq-two-streams-8f4dc86af7",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "silence",
   "concept": "two-streams",
   "prompt": "When one voice is quiet, what happens in its stream?",
   "wordings": {
    "original": "When one voice is quiet, what happens in its stream?",
    "college": "When one voice is quiet, what happens in its stream?",
    "simple": "What does a stream hold while that voice is silent?"
   },
   "answer": "**The stream keeps going, because silence is tokens too**. The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The stream keeps going, because silence is tokens too.",
     "feedback": "**The stream keeps going, because silence is tokens too**. The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn."
    },
    {
     "id": "alt-1",
     "text": "The stream stops until the voice starts again.",
     "feedback": "The stream does not stop. Quiet has its own tokens."
    },
    {
     "id": "alt-2",
     "text": "The stream is handed to the other voice.",
     "feedback": "Nobody is handed the turn. Both streams run all the time."
    },
    {
     "id": "alt-3",
     "text": "The clock stops ticking.",
     "feedback": "The clock keeps ticking every 80 milliseconds, and each tick holds tokens for both streams."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-8f4dc86af71002",
   "image": "assets/slides/lecture21/012.webp"
  },
  {
   "id": "modern-lecture21-mcq-two-streams-d02e5f706a",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "the clock",
   "concept": "two-streams",
   "prompt": "How often does the clock tick for Moshi’s two streams?",
   "wordings": {
    "original": "How often does the clock tick for Moshi’s two streams?",
    "college": "How often does the clock tick for Moshi’s two streams?",
    "simple": "What is the length of one tick of the clock?"
   },
   "answer": "**Every 80 milliseconds**. The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Every 80 milliseconds.",
     "feedback": "**Every 80 milliseconds**. The clock ticks every 80 milliseconds, and a **tick** is one step of the clock. At every tick each stream gets its tokens, so both streams move forward together and nobody is handed the turn."
    },
    {
     "id": "alt-1",
     "text": "Every 20 milliseconds.",
     "feedback": "One tick is 80 milliseconds, the same length as one of Mimi’s slices."
    },
    {
     "id": "alt-2",
     "text": "Every 0.2 seconds.",
     "feedback": "About 0.2 seconds is the average gap between human turns. The clock ticks every 80 milliseconds."
    },
    {
     "id": "alt-3",
     "text": "Once per second.",
     "feedback": "One second holds 12.5 ticks, because each tick is 80 milliseconds."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-d02e5f706aab2a",
   "image": "assets/slides/lecture21/012.webp"
  },
  {
   "id": "modern-lecture21-mcq-learned-timing-02767f1c77",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "mid-thought pause",
   "concept": "learned-timing",
   "prompt": "The user pauses in the middle of a thought. What does Moshi do?",
   "wordings": {
    "original": "The user pauses in the middle of a thought. What does Moshi do?",
    "college": "The user pauses in the middle of a thought. What does Moshi do?",
    "simple": "What happens when the user stops for a moment in mid-sentence?"
   },
   "answer": "**Moshi stays quiet and waits**. When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Moshi stays quiet and waits.",
     "feedback": "**Moshi stays quiet and waits**. When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do."
    },
    {
     "id": "alt-1",
     "text": "Moshi answers almost at once.",
     "feedback": "That is what Moshi does when the user finishes a question. After a pause in mid-thought it waits."
    },
    {
     "id": "alt-2",
     "text": "Moshi stops talking.",
     "feedback": "Moshi was not talking. It stays quiet and waits for the user to go on."
    },
    {
     "id": "alt-3",
     "text": "Moshi asks the user to say “over.”",
     "feedback": "Nobody has to say “over.” Moshi waits because more speech usually follows a pause in mid-sentence."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-02767f1c771c88",
   "image": "assets/slides/lecture21/013.webp"
  },
  {
   "id": "modern-lecture21-mcq-learned-timing-bbb987547b",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "learned timing",
   "concept": "learned-timing",
   "prompt": "Where does Moshi’s sense of when to speak come from?",
   "wordings": {
    "original": "Where does Moshi’s sense of when to speak come from?",
    "college": "Where does Moshi’s sense of when to speak come from?",
    "simple": "How does Moshi know when to wait, answer or stop?"
   },
   "answer": "**From the regularities of real conversations, which SGD found**. When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "From the regularities of real conversations, which SGD found.",
     "feedback": "**From the regularities of real conversations, which SGD found**. When the user pauses in mid-thought, Moshi stays quiet and waits, because in real conversations a short pause in mid-sentence is usually followed by more speech from the same person. When the user finishes a question, Moshi answers almost at once, and when the user cuts in, Moshi stops talking because that is what people do."
    },
    {
     "id": "alt-1",
     "text": "From rules that the programmers wrote.",
     "feedback": "Nobody wrote these rules. They are regularities of real conversations, and SGD found them."
    },
    {
     "id": "alt-2",
     "text": "From voice activity detection.",
     "feedback": "Voice activity detection belongs to the relay. Moshi learned its timing from real conversations."
    },
    {
     "id": "alt-3",
     "text": "From a timer that waits a fixed number of seconds.",
     "feedback": "There is no fixed timer. The timing is a regularity that SGD found in real conversations."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-bbb987547b8611",
   "image": "assets/slides/lecture21/013.webp"
  },
  {
   "id": "modern-lecture21-mcq-sound-alone-06be57d5f4",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "sound alone",
   "concept": "sound-alone",
   "prompt": "What happens to a model that learns from sound tokens alone?",
   "wordings": {
    "original": "What happens to a model that learns from sound tokens alone?",
    "college": "What happens to a model that learns from sound tokens alone?",
    "simple": "How does a model trained only on sound tokens talk?"
   },
   "answer": "**It talks smoothly, but what it says makes less sense**. As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "It talks smoothly, but what it says makes less sense.",
     "feedback": "**It talks smoothly, but what it says makes less sense**. As text, “how are you” is about 3 or 4 tokens. As sound, the same second is 100 tokens that also hold voice and room, so to learn that one word follows another the model must look across hundreds of sound tokens."
    },
    {
     "id": "alt-1",
     "text": "It makes good sense, but it talks in a broken way.",
     "feedback": "It is the other way around. The talk is smooth, and the sense is weaker."
    },
    {
     "id": "alt-2",
     "text": "It cannot produce any sound.",
     "feedback": "It does produce smooth talk. What suffers is the sense of the words."
    },
    {
     "id": "alt-3",
     "text": "It learns language faster than a text LLM.",
     "feedback": "Sound tokens alone are a hard way to learn language, because the words are spread thinly over many tokens."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-06be57d5f412dc",
   "image": "assets/slides/lecture21/014.webp"
  },
  {
   "id": "modern-lecture21-mcq-inner-monologue-7f9e64014b",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "word first",
   "concept": "inner-monologue",
   "prompt": "Inside each tick, which comes first, the word or its sound?",
   "wordings": {
    "original": "Inside each tick, which comes first, the word or its sound?",
    "college": "Inside each tick, which comes first, the word or its sound?",
    "simple": "In what order does Moshi produce a word and its sound inside one tick?"
   },
   "answer": "**The word comes first, then its sound**. Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The word comes first, then its sound.",
     "feedback": "**The word comes first, then its sound**. Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding."
    },
    {
     "id": "alt-1",
     "text": "The sound comes first, then the word.",
     "feedback": "Moshi settles the word first. The sound of the word follows."
    },
    {
     "id": "alt-2",
     "text": "They come at exactly the same moment, with no order.",
     "feedback": "There is an order inside the tick. The word comes first, then its sound."
    },
    {
     "id": "alt-3",
     "text": "Only the sound is produced, and no word is written.",
     "feedback": "Moshi writes each of its own words at the tick where it begins to say it."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-7f9e64014b3e13",
   "image": "assets/slides/lecture21/015.webp"
  },
  {
   "id": "modern-lecture21-mcq-inner-monologue-0920704d34",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "whose words",
   "concept": "inner-monologue",
   "prompt": "In the inner monologue, whose words are written as text?",
   "wordings": {
    "original": "In the inner monologue, whose words are written as text?",
    "college": "In the inner monologue, whose words are written as text?",
    "simple": "Which voice has a text row in the inner monologue?"
   },
   "answer": "**Only Moshi’s own words**. Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Only Moshi’s own words.",
     "feedback": "**Only Moshi’s own words**. Each word is written at the tick where Moshi begins to say it. Between words there is nothing new to write, so the stream is filled with **padding** (a token that stands for nothing new), and about 65 percent of the stream is padding."
    },
    {
     "id": "alt-1",
     "text": "Only the user’s words.",
     "feedback": "The user’s speech stays as sound. Only Moshi’s own words are written."
    },
    {
     "id": "alt-2",
     "text": "The words of both voices.",
     "feedback": "There is one text row, and it holds Moshi’s words. The user’s speech stays as sound."
    },
    {
     "id": "alt-3",
     "text": "Nobody’s words.",
     "feedback": "Moshi writes its own words as it speaks them."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-0920704d342c3b",
   "image": "assets/slides/lecture21/015.webp"
  },
  {
   "id": "modern-lecture21-mcq-training-steps-56ec3c2626",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "learning overlap",
   "concept": "training-steps",
   "prompt": "Which training step teaches Moshi overlap?",
   "wordings": {
    "original": "Which training step teaches Moshi overlap?",
    "college": "Which training step teaches Moshi overlap?",
    "simple": "At which of the four training steps does Moshi learn overlap?"
   },
   "answer": "**Step 3, with audio separated by speaker and 2,000 hours of phone calls with each side on its own channel**. First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Step 3, with audio separated by speaker and 2,000 hours of phone calls with each side on its own channel.",
     "feedback": "**Step 3, with audio separated by speaker and 2,000 hours of phone calls with each side on its own channel**. First Helium, a text LLM with 7 billion weights, learns language from text only, and it becomes the large transformer. Then 7 million hours of audio as a single stream teach the model to speak and to line words up with sound."
    },
    {
     "id": "alt-1",
     "text": "Step 1, with text only.",
     "feedback": "Step 1 trains Helium, a text LLM. It learns language there, not overlap."
    },
    {
     "id": "alt-2",
     "text": "Step 2, with 7 million hours of audio as a single stream.",
     "feedback": "A single stream has one row. Overlap needs two rows, which come in step 3."
    },
    {
     "id": "alt-3",
     "text": "Step 4, with scripted dialogues.",
     "feedback": "Step 4 teaches Moshi to help, in one steady voice. Overlap is learned in step 3."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-56ec3c2626a9bf",
   "image": "assets/slides/lecture21/016.webp"
  },
  {
   "id": "modern-lecture21-mcq-ideas-became-d56661eb19",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "duplex",
   "concept": "ideas-became",
   "prompt": "Is duplex an extra feature added on top of Moshi?",
   "wordings": {
    "original": "Is duplex an extra feature added on top of Moshi?",
    "college": "Is duplex an extra feature added on top of Moshi?",
    "simple": "How does duplex arise in Moshi?"
   },
   "answer": "**No. It is what the sequence looks like when both voices are in it**. The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "No. It is what the sequence looks like when both voices are in it.",
     "feedback": "**No. It is what the sequence looks like when both voices are in it**. The sequence is a conversation of 17 tokens every 80 milliseconds, with both voices in it. The many neural networks are Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer, and SGD trains all of them step by step, always predicting what comes next."
    },
    {
     "id": "alt-1",
     "text": "Yes. A separate system for interruptions was added at the end.",
     "feedback": "No separate system was added. Duplex follows from having both voices in the sequence."
    },
    {
     "id": "alt-2",
     "text": "Yes. It comes from voice activity detection.",
     "feedback": "Voice activity detection belongs to the relay. Moshi has both voices in one sequence."
    },
    {
     "id": "alt-3",
     "text": "No. Moshi is half-duplex.",
     "feedback": "Moshi listens and speaks at the same time. That comes from both voices being in the sequence."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture21-d56661eb19e0bf",
   "image": "assets/slides/lecture21/017.webp"
  },
  {
   "id": "modern-lecture21-written-d5e30a23ca0f9e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "three ideas",
   "concept": "three-ideas",
   "prompt": "Name the three ideas that a voice assistant is built from.",
   "wordings": {
    "original": "Name the three ideas that a voice assistant is built from.",
    "college": "Name the three ideas that a voice assistant is built from.",
    "simple": "Which three ideas about LLMs lie behind a voice assistant?"
   },
   "answer": "The first idea is that LLMs learn the regularity of sequences, which is what tends to come next given what has come so far. The second idea is that an LLM is many neural networks working together, and each one does a small part of the job. The third idea is that they are trained by SGD, which is a small correction repeated a very great number of times.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-d5e30a23ca0f9e"
  },
  {
   "id": "modern-lecture21-written-e8f1cf942a0b25",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "two streams of sound",
   "concept": "real-talk",
   "prompt": "Why is a conversation described as two streams of sound running side by side?",
   "wordings": {
    "original": "Why is a conversation described as two streams of sound running side by side?",
    "college": "Why is a conversation described as two streams of sound running side by side?",
    "simple": "Why is real conversation not a tidy exchange of turns?"
   },
   "answer": "A conversation is two streams of sound because both people can make sound at the same time. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts before Ana has finished. Between turns the gap is only about 0.2 seconds on average, and often there is no gap at all.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-e8f1cf942a0b25"
  },
  {
   "id": "modern-lecture21-written-cca645c5c284de",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "half and full",
   "concept": "duplex",
   "prompt": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
   "wordings": {
    "original": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
    "college": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
    "simple": "Compare a walkie-talkie line with a telephone line."
   },
   "answer": "The similarity is that both carry speech in two directions between two people. The difference is when each direction is open. In half-duplex only one direction is open at a time, so each person waits for the other to say “over,” as on a walkie-talkie. In full-duplex both directions are open all the time, as on a telephone.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-cca645c5c284de"
  },
  {
   "id": "modern-lecture21-written-681c81be1746de",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "duplex conversation system",
   "concept": "two-streams",
   "prompt": "What is a Duplex Conversation System?",
   "wordings": {
    "original": "What is a Duplex Conversation System?",
    "college": "What is a Duplex Conversation System?",
    "simple": "Describe a duplex conversation system in your own words."
   },
   "answer": "A duplex conversation system is a voice assistant in which both directions are open all the time, so it can hear and speak at the same time. This is called full-duplex, and a telephone works this way. In half-duplex, which is how a walkie-talkie works, one person speaks and the other person speaks later. People talk in full-duplex. A listener says \"mm-hm\" while the other person is still talking, and the next speaker starts before the first speaker has finished. Moshi is a duplex conversation system because the speech going in, the speech going out and the thinking in text all happen at the same time. It keeps two streams running on one clock, one for what it hears and one for what it says, and silence is tokens too. So there is never a moment when it is not listening, and never a moment when it is not producing something.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-681c81be1746de"
  },
  {
   "id": "modern-lecture21-written-f2bd909dd65d3c",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "the relay",
   "concept": "relay",
   "prompt": "Describe the relay of four systems in the order they work.",
   "wordings": {
    "original": "Describe the relay of four systems in the order they work.",
    "college": "Describe the relay of four systems in the order they work.",
    "simple": "Explain, step by step, how the older voice assistant produces a reply."
   },
   "answer": "The relay is four separate systems that work one after another. First, voice activity detection decides whether the person has stopped talking. Next, speech recognition turns the speech into text. Then a text LLM writes a reply, and it is the only part that reasons. Last, speech synthesis turns the reply into speech. Each system waits for the one before it to finish.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-f2bd909dd65d3c"
  },
  {
   "id": "modern-lecture21-written-a98b22d40d091c",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "three losses",
   "concept": "relay-loss",
   "prompt": "Name the three things the relay loses, and say why each one is lost.",
   "wordings": {
    "original": "Name the three things the relay loses, and say why each one is lost.",
    "college": "Name the three things the relay loses, and say why each one is lost.",
    "simple": "What does the relay lose, and what causes each loss?"
   },
   "answer": "The relay loses time, tone and overlap. It loses time because each system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. It loses tone because text carries the words only, so a sigh, a laugh or a worried voice is gone. It loses overlap because it needs clean turns, so it cannot say “mm-hm” and cannot be interrupted gracefully.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-a98b22d40d091c"
  },
  {
   "id": "modern-lecture21-written-08bde6164045c9",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "clean turns",
   "concept": "relay-loss",
   "prompt": "Why can the relay not say “mm-hm” while a person is talking?",
   "wordings": {
    "original": "Why can the relay not say “mm-hm” while a person is talking?",
    "college": "Why can the relay not say “mm-hm” while a person is talking?",
    "simple": "Why does overlap not work in the relay?"
   },
   "answer": "The relay cannot say “mm-hm” because it needs clean turns. It has to know that the person has stopped talking before the next system can start. In real conversation both people can make sound at the same time, so the relay cannot do what people do.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-08bde6164045c9"
  },
  {
   "id": "modern-lecture21-written-d965dcb93dffd3",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "relay and moshi",
   "concept": "moshi-one-model",
   "prompt": "What is the similarity between the relay and Moshi, and what is the difference?",
   "wordings": {
    "original": "What is the similarity between the relay and Moshi, and what is the difference?",
    "college": "What is the similarity between the relay and Moshi, and what is the difference?",
    "simple": "Compare the older voice assistant with Moshi."
   },
   "answer": "The similarity is that both take in a person’s speech and give speech back. The difference is how many systems do the work and what they pass along. The relay is four systems that wait for each other, and it turns the speech into text in the middle. Moshi is one model with sound in and sound out, and both happen all the time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 7
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-d965dcb93dffd3"
  },
  {
   "id": "modern-lecture21-written-fd9c571359afa6",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "difficulties of duplex",
   "concept": "four-parts",
   "prompt": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
   "wordings": {
    "original": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
    "college": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
    "simple": "What problems have to be solved to build an LLM that can hold a duplex conversation?"
   },
   "answer": "The first difficulty is overlap. In a real conversation the speech of two people happens at the same time, so the system has to hear and produce speech at the same time. The second difficulty is speed. The gap between turns is only about one fifth of a second, so the system has to respond that fast, and an LLM has to do a very large number of inner products in that time. A relay of four systems, where each one waits for the one before it, ends up with a gap of a second or more. The third difficulty is that sound does not come as tokens. Speech is 24,000 numbers every second, it is continuous, and it varies a great deal from person to person. So it has to be compressed into a small number of tokens, which is what Mimi does. The fourth difficulty is keeping the words sensible. The system has to learn the correspondence between a few text tokens and about 100 sound tokens per second, which is what the inner monologue is for. The fifth difficulty is timing. When to speak, when to stay silent and when to say \"mm-hm\" cannot be written as rules, so the system has to learn them from a very large amount of real conversation.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-fd9c571359afa6"
  },
  {
   "id": "modern-lecture21-written-d2be827ccbbbe0",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "four parts",
   "concept": "four-parts",
   "prompt": "Name the four parts of Moshi and the question each one answers.",
   "wordings": {
    "original": "Name the four parts of Moshi and the question each one answers.",
    "college": "Name the four parts of Moshi and the question each one answers.",
    "simple": "List Moshi’s four parts with the problem each one solves."
   },
   "answer": "The first part is Mimi, which answers how sound becomes tokens. The second part is the two streams, which answer how Moshi can listen and speak at once. The third part is the inner monologue, which answers how Moshi keeps its words sensible. The fourth part is the two LLMs, which answer how Moshi can be fast enough.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-d2be827ccbbbe0"
  },
  {
   "id": "modern-lecture21-written-01a36d62ee4331",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "text and sound",
   "concept": "sound-not-tokens",
   "prompt": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
   "wordings": {
    "original": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
    "college": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
    "simple": "Compare how text and sound arrive at an LLM."
   },
   "answer": "The similarity is that both are sequences that an LLM could learn the regularity of. The difference is the form they arrive in. Text is already symbols, and each symbol is taken from a fixed list. Sound is 24,000 numbers every second, with no list and no symbols. So sound has to be turned into tokens before an LLM can learn from it.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 9
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-01a36d62ee4331"
  },
  {
   "id": "modern-lecture21-written-301c488074059e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "how mimi works",
   "concept": "mimi",
   "prompt": "Describe how Mimi turns sound into tokens and back into sound.",
   "wordings": {
    "original": "Describe how Mimi turns sound into tokens and back into sound.",
    "college": "Describe how Mimi turns sound into tokens and back into sound.",
    "simple": "Explain what the encoder and the decoder in Mimi do."
   },
   "answer": "Mimi is two neural networks with a narrow gate between them. The encoder takes the sound in and turns it into tokens. Only tokens may pass through the gate. The decoder takes the tokens and turns them back into sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-301c488074059e"
  },
  {
   "id": "modern-lecture21-written-9caf2dc333011e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "what the tokens carry",
   "concept": "mimi",
   "prompt": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
   "wordings": {
    "original": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
    "college": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
    "simple": "Why do Mimi’s tokens end up holding all that matters about the sound?"
   },
   "answer": "The tokens must carry everything that matters because of how Mimi is trained. SGD trains both networks so that what comes out sounds like what went in. Only tokens may pass from the encoder to the decoder. So the decoder can only rebuild the sound from what the tokens hold.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-9caf2dc333011e"
  },
  {
   "id": "modern-lecture21-written-1f0b60a9da049b",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "one hundred tokens",
   "concept": "hundred-tokens",
   "prompt": "Why does one second of speech become 100 tokens?",
   "wordings": {
    "original": "Why does one second of speech become 100 tokens?",
    "college": "Why does one second of speech become 100 tokens?",
    "simple": "Where does the number 100 tokens per second come from?"
   },
   "answer": "One second of speech becomes 100 tokens because of how Mimi slices the sound. Each slice is 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens. So one second gives 12.5 times 8, which is 100 tokens.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 11
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-1f0b60a9da049b"
  },
  {
   "id": "modern-lecture21-written-132d494fd3b2cf",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "listening and speaking at once",
   "concept": "two-streams",
   "prompt": "How can Moshi listen and speak at the same time?",
   "wordings": {
    "original": "How can Moshi listen and speak at the same time?",
    "college": "How can Moshi listen and speak at the same time?",
    "simple": "What lets Moshi hear the user while it is talking?"
   },
   "answer": "Moshi can listen and speak at the same time because it keeps two streams on one clock. One stream is what Moshi hears, and the other stream is what Moshi says. The clock ticks every 80 milliseconds, and both streams move forward together at every tick. Both streams run all the time, so nobody is handed the turn.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-132d494fd3b2cf"
  },
  {
   "id": "modern-lecture21-written-dce7dcaa548d15",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "silence is tokens",
   "concept": "two-streams",
   "prompt": "What does it mean that silence is tokens too?",
   "wordings": {
    "original": "What does it mean that silence is tokens too?",
    "college": "What does it mean that silence is tokens too?",
    "simple": "How is silence handled in Moshi’s streams?"
   },
   "answer": "It means that a quiet moment is still written into the sequence. When someone is quiet, the stream does not stop, because quiet has its own tokens. So silence is not a gap in the sequence. This is why Moshi is always listening and always producing something, even when what it produces is silence.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-dce7dcaa548d15"
  },
  {
   "id": "modern-lecture21-written-72332b94b51587",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "three situations",
   "concept": "learned-timing",
   "prompt": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
   "wordings": {
    "original": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
    "college": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
    "simple": "How does Moshi respond in each of the three timing situations?"
   },
   "answer": "When the user pauses in mid-thought, Moshi stays quiet and waits. When the user finishes a question, Moshi answers almost at once. When the user cuts in while Moshi is talking, Moshi stops talking. Nobody wrote these rules. They are regularities of real conversations, and SGD found them.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-72332b94b51587"
  },
  {
   "id": "modern-lecture21-written-ff26f88505d74e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "waiting after a pause",
   "concept": "learned-timing",
   "prompt": "Why does Moshi wait when the user pauses in the middle of a sentence?",
   "wordings": {
    "original": "Why does Moshi wait when the user pauses in the middle of a sentence?",
    "college": "Why does Moshi wait when the user pauses in the middle of a sentence?",
    "simple": "What makes Moshi stay quiet after a short pause in mid-sentence?"
   },
   "answer": "Moshi waits because of a regularity in real conversations. A short pause in the middle of a sentence is usually followed by more speech from the same person. Moshi learned this from sequences with two streams, so it stays quiet. A relay system would jump in at the pause.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-ff26f88505d74e"
  },
  {
   "id": "modern-lecture21-written-49bd2a35960ee0",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "sound tokens alone",
   "concept": "sound-alone",
   "prompt": "Why are sound tokens alone a hard way to learn language?",
   "wordings": {
    "original": "Why are sound tokens alone a hard way to learn language?",
    "college": "Why are sound tokens alone a hard way to learn language?",
    "simple": "Why does learning from sound tokens alone give weaker language?"
   },
   "answer": "Sound tokens alone are a hard way to learn language because the words are spread thinly over many sound tokens. One second of talk is about 3 or 4 tokens as text, and the same second is 100 tokens as sound. So to learn that one word follows another, the model has to look across hundreds of sound tokens. A model that learns from sound alone talks smoothly, but what it says makes less sense.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 14
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-49bd2a35960ee0"
  },
  {
   "id": "modern-lecture21-written-9680b9eccdf2a7",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "inner monologue",
   "concept": "inner-monologue",
   "prompt": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
   "wordings": {
    "original": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
    "college": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
    "simple": "Explain how writing its words helps Moshi say sensible things."
   },
   "answer": "The inner monologue is a text row in which Moshi writes its own words as it speaks them. Each word is written at the tick where Moshi begins to say it. Inside each tick the word comes first, and then its sound. So the choice of words is made in text, where LLMs already handle words very well, and the sound follows.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-9680b9eccdf2a7"
  },
  {
   "id": "modern-lecture21-written-c881b009e9c13e",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "padding",
   "concept": "inner-monologue",
   "prompt": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
   "wordings": {
    "original": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
    "college": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
    "simple": "What is padding in the inner monologue?"
   },
   "answer": "The dots are padding, which means there is nothing new to write at that tick. A word is written only at the tick where Moshi begins to say it. Between words there is nothing new to write, so those ticks hold padding. About 65 percent of the row is padding.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-c881b009e9c13e"
  },
  {
   "id": "modern-lecture21-written-209cd6ae4ef275",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "order of training",
   "concept": "training-steps",
   "prompt": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
   "wordings": {
    "original": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
    "college": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
    "simple": "Put Moshi’s training steps in order and name what each one teaches. (a) Two speakers. (b) Text only. (c) An assistant. (d) A lot of speech."
   },
   "answer": "The right order is (b), (d), (a), (c). First, Helium, a text LLM, is trained on text only and learns language. Next, the model is trained on 7 million hours of audio as a single stream, and it learns to speak and to line words up with sound. Then it is trained on audio separated by speaker and on 2,000 hours of phone calls with each side on its own channel, and it learns overlap. Last, it is trained on over 20,000 hours of scripted dialogues, and it learns to help, in one steady voice.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-209cd6ae4ef275"
  },
  {
   "id": "modern-lecture21-written-3811d54ecea5db",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "same job",
   "concept": "training-steps",
   "prompt": "What stays the same at every one of the four training steps?",
   "wordings": {
    "original": "What stays the same at every one of the four training steps?",
    "college": "What stays the same at every one of the four training steps?",
    "simple": "What do all four of Moshi’s training steps have in common?"
   },
   "answer": "The job stays the same at every step. The model predicts the next tokens, and SGD corrects it. Only the training data changes from step to step, from text, to speech, to two speakers, to scripted dialogues.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-3811d54ecea5db"
  },
  {
   "id": "modern-lecture21-written-425046ca669b3a",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "what the ideas became",
   "concept": "ideas-became",
   "prompt": "What did each of the three ideas become in Moshi?",
   "wordings": {
    "original": "What did each of the three ideas become in Moshi?",
    "college": "What did each of the three ideas become in Moshi?",
    "simple": "Match each of the three ideas about LLMs to its form in Moshi."
   },
   "answer": "The idea that LLMs learn sequence regularity became a conversation as the sequence, with 17 tokens every 80 milliseconds and both voices in it. The idea of many neural networks became Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer. The idea of training by SGD became all of them trained step by step, always predicting what comes next.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-425046ca669b3a"
  },
  {
   "id": "modern-lecture21-written-41229e8ed1fc8a",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "type": "written",
   "topic": "not an extra feature",
   "concept": "ideas-became",
   "prompt": "Why is duplex not an extra feature added on top of Moshi?",
   "wordings": {
    "original": "Why is duplex not an extra feature added on top of Moshi?",
    "college": "Why is duplex not an extra feature added on top of Moshi?",
    "simple": "Why did listening and speaking at once not need a special mechanism?"
   },
   "answer": "Duplex is not an extra feature because it follows from the sequence itself. Both voices are put into the sequence, and the model learns the regularity of that sequence. So listening and speaking at the same time is what the sequence looks like when both voices are in it.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture21-41229e8ed1fc8a"
  },
  {
   "id": "modern-lecture20-mcq-hidden-word-5caa744546",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "smallest bet",
   "concept": "hidden-word",
   "prompt": "In “The chef cracks the ?”, which word gets the smallest bet?",
   "wordings": {
    "original": "In “The chef cracks the ?”, which word gets the smallest bet?",
    "college": "In “The chef cracks the ?”, which word gets the smallest bet?",
    "simple": "Which of the three guesses for “The chef cracks the ?” does the model think is least likely?"
   },
   "answer": "**“Code” gets the smallest bet**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "“Code” gets the smallest bet.",
     "feedback": "**“Code” gets the smallest bet**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time."
    },
    {
     "id": "alt-1",
     "text": "“Egg” gets the smallest bet.",
     "feedback": "“Egg” gets the largest bet, because the earlier words make it the most likely word."
    },
    {
     "id": "alt-2",
     "text": "“Nut” gets the smallest bet.",
     "feedback": "“Nut” gets a middle bet. It is less likely than “egg” and more likely than “code.”"
    },
    {
     "id": "alt-3",
     "text": "All three words get the same bet.",
     "feedback": "The bets are unequal. The model bets the most on “egg,” less on “nut” and the least on “code.”"
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-5caa7445466f55",
   "image": "assets/slides/lecture20/009.webp"
  },
  {
   "id": "modern-lecture20-mcq-hidden-word-82d86df88a",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "what changes",
   "concept": "hidden-word",
   "prompt": "When the signal holds sounds and images as well as words, what changes about how the model learns?",
   "wordings": {
    "original": "When the signal holds sounds and images as well as words, what changes about how the model learns?",
    "college": "When the signal holds sounds and images as well as words, what changes about how the model learns?",
    "simple": "What is different about learning once sounds and images are in the signal?"
   },
   "answer": "**Only the signal changes. The model still guesses a hidden piece and nudges its weights**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "Only the signal changes. The model still guesses a hidden piece and nudges its weights.",
     "feedback": "**Only the signal changes. The model still guesses a hidden piece and nudges its weights**. The model gives a probability to each possible next word, with the most on “egg,” less on “nut” and the least on “code.” After the true word is revealed, the weights are nudged so that the right word receives a larger probability next time."
    },
    {
     "id": "alt-1",
     "text": "The model stops guessing and is told each answer.",
     "feedback": "The model still guesses the hidden piece. Only the signal is different."
    },
    {
     "id": "alt-2",
     "text": "The weights are no longer changed.",
     "feedback": "Learning still means nudging the weights so the guesses get better."
    },
    {
     "id": "alt-3",
     "text": "The model learns each sense with a different rule.",
     "feedback": "The rule is the same for every sense. The model guesses a hidden piece and nudges its weights."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-82d86df88ad997",
   "image": "assets/slides/lecture20/009.webp"
  },
  {
   "id": "modern-lecture20-mcq-three-forms-598f3b9133",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "image",
   "concept": "three-forms",
   "prompt": "What is an image before it is converted for an LLM?",
   "wordings": {
    "original": "What is an image before it is converted for an LLM?",
    "college": "What is an image before it is converted for an LLM?",
    "simple": "In what form does an image reach the system before conversion?"
   },
   "answer": "**A grid of light, with no words in it**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A grid of light, with no words in it.",
     "feedback": "**A grid of light, with no words in it**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first."
    },
    {
     "id": "alt-1",
     "text": "A row of pieces that is already in order.",
     "feedback": "A row of pieces describes text. An image is a grid of light."
    },
    {
     "id": "alt-2",
     "text": "Air pressure changing in time.",
     "feedback": "Air pressure changing in time describes speech. An image is a grid of light."
    },
    {
     "id": "alt-3",
     "text": "A row of vectors that the LLM can already read.",
     "feedback": "An image becomes a row of vectors only after it is cut into patches and passed through a vision encoder."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-598f3b9133f70b",
   "image": "assets/slides/lecture20/010.webp"
  },
  {
   "id": "modern-lecture20-mcq-three-forms-a1ac9a46e6",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "row of vectors",
   "concept": "three-forms",
   "prompt": "What form must text, speech and images all take before an LLM can read them?",
   "wordings": {
    "original": "What form must text, speech and images all take before an LLM can read them?",
    "college": "What form must text, speech and images all take before an LLM can read them?",
    "simple": "What does everything have to become so that an LLM can read it?"
   },
   "answer": "**A row of vectors**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A row of vectors.",
     "feedback": "**A row of vectors**. An LLM reads a row of vectors. Each piece of text can become one vector directly, while speech and images contain no words and no separate pieces, so they have to be converted into rows of vectors first."
    },
    {
     "id": "alt-1",
     "text": "A row of written words.",
     "feedback": "Speech and images have no words in them. Each one has to become a row of vectors."
    },
    {
     "id": "alt-2",
     "text": "A grid of light.",
     "feedback": "A grid of light is the form an image starts in. The LLM reads a row of vectors."
    },
    {
     "id": "alt-3",
     "text": "One single vector for the whole signal.",
     "feedback": "Each piece gets its own vector, so the signal becomes a row of many vectors."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-a1ac9a46e658c8",
   "image": "assets/slides/lecture20/010.webp"
  },
  {
   "id": "modern-lecture20-mcq-speech-frames-3a1198b9cb",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "encoder output",
   "concept": "speech-frames",
   "prompt": "What does the speech encoder give back for each slice of speech?",
   "wordings": {
    "original": "What does the speech encoder give back for each slice of speech?",
    "college": "What does the speech encoder give back for each slice of speech?",
    "simple": "What comes out of the speech encoder for one slice?"
   },
   "answer": "**One vector for each slice**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "One vector for each slice.",
     "feedback": "**One vector for each slice**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers."
    },
    {
     "id": "alt-1",
     "text": "One word for each slice.",
     "feedback": "The encoder does not give back words. It gives back one vector for each slice."
    },
    {
     "id": "alt-2",
     "text": "One vector for each whole second.",
     "feedback": "Each slice is about 20 milliseconds, and each slice gets its own vector."
    },
    {
     "id": "alt-3",
     "text": "One patch for each slice.",
     "feedback": "Patches belong to images. A slice of speech becomes one vector."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-3a1198b9cbe737",
   "image": "assets/slides/lecture20/011.webp"
  },
  {
   "id": "modern-lecture20-mcq-speech-frames-25397597c0",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "speech encoder",
   "concept": "speech-frames",
   "prompt": "What is the speech encoder?",
   "wordings": {
    "original": "What is the speech encoder?",
    "college": "What is the speech encoder?",
    "simple": "Which description fits the speech encoder?"
   },
   "answer": "**A network that was trained on lots of audio**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A network that was trained on lots of audio.",
     "feedback": "**A network that was trained on lots of audio**. The speech encoder is a neural network trained on a large amount of audio. Each slice of sound goes in and one vector comes out, and slices with different sounds give vectors with different numbers."
    },
    {
     "id": "alt-1",
     "text": "A list of rules that a person wrote by hand.",
     "feedback": "The speech encoder is a network. It was trained on lots of audio."
    },
    {
     "id": "alt-2",
     "text": "A decoder that turns codes back into sound.",
     "feedback": "A decoder produces sound at the output. The speech encoder takes slices of sound in and gives vectors back."
    },
    {
     "id": "alt-3",
     "text": "A network that was trained only on images.",
     "feedback": "Images go through the vision encoder. The speech encoder was trained on audio."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-25397597c01ec9",
   "image": "assets/slides/lecture20/011.webp"
  },
  {
   "id": "modern-lecture20-mcq-image-patches-19d175e0fa",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "egg grid",
   "concept": "image-patches",
   "prompt": "How many patches is the image of the egg in a pan cut into?",
   "wordings": {
    "original": "How many patches is the image of the egg in a pan cut into?",
    "college": "How many patches is the image of the egg in a pan cut into?",
    "simple": "How large is the grid of patches in the egg example?"
   },
   "answer": "**16 patches, in a grid of 4 by 4**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "16 patches, in a grid of 4 by 4.",
     "feedback": "**16 patches, in a grid of 4 by 4**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order."
    },
    {
     "id": "alt-1",
     "text": "18 patches, in 3 rows of 6.",
     "feedback": "The grid with 18 patches belongs to the puppy image. The egg image has 16 patches."
    },
    {
     "id": "alt-2",
     "text": "50 patches.",
     "feedback": "The number 50 is how many vectors one second of speech gives. The egg image has 16 patches."
    },
    {
     "id": "alt-3",
     "text": "Hundreds of patches.",
     "feedback": "Real systems give hundreds of vectors for one image. The egg example uses only 16 patches to keep it simple."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-19d175e0facf22",
   "image": "assets/slides/lecture20/012.webp"
  },
  {
   "id": "modern-lecture20-mcq-image-patches-f899fddd4b",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "vision encoder",
   "concept": "image-patches",
   "prompt": "What does the vision encoder give back?",
   "wordings": {
    "original": "What does the vision encoder give back?",
    "college": "What does the vision encoder give back?",
    "simple": "What comes out of the vision encoder?"
   },
   "answer": "**One vector for each patch**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "One vector for each patch.",
     "feedback": "**One vector for each patch**. Reading order gives the patches a first piece and a last piece, so the image becomes a sequence like a sentence. The 16 patches of the egg image become 16 vectors in the same order."
    },
    {
     "id": "alt-1",
     "text": "One vector for the whole image.",
     "feedback": "Each patch gets its own vector, so the egg image gives 16 vectors."
    },
    {
     "id": "alt-2",
     "text": "One word for each patch.",
     "feedback": "The encoder does not give back words. It gives back one vector for each patch."
    },
    {
     "id": "alt-3",
     "text": "One frame for each patch.",
     "feedback": "Frames belong to speech. A patch of an image becomes one vector."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-f899fddd4beb43",
   "image": "assets/slides/lecture20/012.webp"
  },
  {
   "id": "modern-lecture20-mcq-cross-modal-940577ecea",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "row order",
   "concept": "cross-modal",
   "prompt": "In the one row for “Now crack the ?”, in what order are the three kinds of pieces placed?",
   "wordings": {
    "original": "In the one row for “Now crack the ?”, in what order are the three kinds of pieces placed?",
    "college": "In the one row for “Now crack the ?”, in what order are the three kinds of pieces placed?",
    "simple": "How is the single row for “Now crack the ?” ordered?"
   },
   "answer": "**The image patches come first, then the speech frames, then the words with the last one hidden**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The image patches come first, then the speech frames, then the words with the last one hidden.",
     "feedback": "**The image patches come first, then the speech frames, then the words with the last one hidden**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency."
    },
    {
     "id": "alt-1",
     "text": "The words come first, then the speech frames, then the image patches.",
     "feedback": "In this row the image patches come first and the words come last, with the last word hidden."
    },
    {
     "id": "alt-2",
     "text": "The three kinds of pieces are mixed in a random order.",
     "feedback": "The row has a fixed order. The image patches come first, then the speech frames, then the words."
    },
    {
     "id": "alt-3",
     "text": "Each sense is kept in its own separate row.",
     "feedback": "Everything is put into one row, so that a piece from one sense can help predict a piece from another."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-940577ecea7c12",
   "image": "assets/slides/lecture20/013.webp"
  },
  {
   "id": "modern-lecture20-mcq-cross-modal-5d83985238",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "old clues",
   "concept": "cross-modal",
   "prompt": "When image patches and speech frames are added to the row, which clue was already there with text alone?",
   "wordings": {
    "original": "When image patches and speech frames are added to the row, which clue was already there with text alone?",
    "college": "When image patches and speech frames are added to the row, which clue was already there with text alone?",
    "simple": "Which clue for the hidden word is not new when other senses are added?"
   },
   "answer": "**The earlier words still help guess the hidden word**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The earlier words still help guess the hidden word.",
     "feedback": "**The earlier words still help guess the hidden word**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency."
    },
    {
     "id": "alt-1",
     "text": "An image patch containing an egg.",
     "feedback": "A patch containing an egg is a new clue. It comes from another sense."
    },
    {
     "id": "alt-2",
     "text": "The sound of cracking.",
     "feedback": "The sound of cracking is a new clue. It comes from another sense."
    },
    {
     "id": "alt-3",
     "text": "No clue was there before, because text alone gives none.",
     "feedback": "With text alone, each earlier word already gives a clue about the hidden word."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-5d83985238b85e",
   "image": "assets/slides/lecture20/013.webp"
  },
  {
   "id": "modern-lecture20-mcq-cross-modal-9e679f9932",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "cross-modal clues",
   "concept": "cross-modal",
   "prompt": "In “Now crack the ?”, which two clues from other senses help the model guess the hidden word?",
   "wordings": {
    "original": "In “Now crack the ?”, which two clues from other senses help the model guess the hidden word?",
    "college": "In “Now crack the ?”, which two clues from other senses help the model guess the hidden word?",
    "simple": "Which clues for the hidden word in “Now crack the ?” do not come from the words?"
   },
   "answer": "**An image patch containing an egg and the sound of cracking**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "An image patch containing an egg and the sound of cracking.",
     "feedback": "**An image patch containing an egg and the sound of cracking**. A patch containing an egg and the sound of cracking both help predict the hidden word. A link between two different kinds of signal is a cross-modal dependency."
    },
    {
     "id": "alt-1",
     "text": "The words “Now” and “crack.”",
     "feedback": "Those are the earlier words. They are clues from the same sense as the hidden word."
    },
    {
     "id": "alt-2",
     "text": "The length of each slice and the size of each patch.",
     "feedback": "The clues are what the pieces contain. A patch contains an egg, and the sound is the sound of cracking."
    },
    {
     "id": "alt-3",
     "text": "A patch containing a puppy and the spoken word “puppies.”",
     "feedback": "Those clues belong to the “three cute puppies” example. Here the clues are the egg patch and the cracking sound."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-9e679f9932358b",
   "image": "assets/slides/lecture20/013.webp"
  },
  {
   "id": "modern-lecture20-mcq-three-views-dbbac47601",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "height in a spectrogram",
   "concept": "three-views",
   "prompt": "In the spectrogram of “three cute puppies,” what does a point higher up stand for?",
   "wordings": {
    "original": "In the spectrogram of “three cute puppies,” what does a point higher up stand for?",
    "college": "In the spectrogram of “three cute puppies,” what does a point higher up stand for?",
    "simple": "What does height mean in the spectrogram of the spoken phrase?"
   },
   "answer": "**A higher frequency**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A higher frequency.",
     "feedback": "**A higher frequency**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame."
    },
    {
     "id": "alt-1",
     "text": "A later moment in time.",
     "feedback": "Time runs from left to right. Height stands for frequency."
    },
    {
     "id": "alt-2",
     "text": "More energy.",
     "feedback": "Darkness stands for energy. Height stands for frequency."
    },
    {
     "id": "alt-3",
     "text": "A louder speaker.",
     "feedback": "Height does not stand for loudness. It stands for frequency."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-dbbac47601ddd7",
   "image": "assets/slides/lecture20/014.webp"
  },
  {
   "id": "modern-lecture20-mcq-three-views-c020d484e7",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "frame",
   "concept": "three-views",
   "prompt": "What is each thin column of the spectrogram?",
   "wordings": {
    "original": "What is each thin column of the spectrogram?",
    "college": "What is each thin column of the spectrogram?",
    "simple": "In the spectrogram of the spoken phrase, what is one thin column?"
   },
   "answer": "**A frame**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A frame.",
     "feedback": "**A frame**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame."
    },
    {
     "id": "alt-1",
     "text": "A patch.",
     "feedback": "Patches are the small squares of an image. A thin column of the spectrogram is a frame."
    },
    {
     "id": "alt-2",
     "text": "A whole word.",
     "feedback": "A word sits across a stretch of time. One thin column is one frame."
    },
    {
     "id": "alt-3",
     "text": "A weight.",
     "feedback": "Weights belong to the model. A thin column of the spectrogram is a frame of sound."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-c020d484e79a4a",
   "image": "assets/slides/lecture20/014.webp"
  },
  {
   "id": "modern-lecture20-mcq-three-views-faa15c3e04",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "three views",
   "concept": "three-views",
   "prompt": "What are the three views of one event in the “three cute puppies” example?",
   "wordings": {
    "original": "What are the three views of one event in the “three cute puppies” example?",
    "college": "What are the three views of one event in the “three cute puppies” example?",
    "simple": "Which three things count as views of the same event in the puppy example?"
   },
   "answer": "**The image of three puppies, the spoken phrase and the words as text**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The image of three puppies, the spoken phrase and the words as text.",
     "feedback": "**The image of three puppies, the spoken phrase and the words as text**. The image is cut into 18 patches. The spoken phrase is a spectrogram in which time runs from left to right, a higher position means a higher frequency and a darker area means more energy, and each thin column is one frame."
    },
    {
     "id": "alt-1",
     "text": "Three different images of puppies.",
     "feedback": "There is one image. The other two views are the spoken phrase and the words as text."
    },
    {
     "id": "alt-2",
     "text": "The words “three,” “cute” and “puppies.”",
     "feedback": "Those are the three words of one view, the text. The other views are the image and the spoken phrase."
    },
    {
     "id": "alt-3",
     "text": "The guess, the truth and the error.",
     "feedback": "Those belong to grading one hidden piece. The three views are the image, the spoken phrase and the text."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-faa15c3e048ad1",
   "image": "assets/slides/lecture20/014.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-word-380307fb2c",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "row in example 1",
   "concept": "train-word",
   "prompt": "In training example 1, how is the row ordered?",
   "wordings": {
    "original": "In training example 1, how is the row ordered?",
    "college": "In training example 1, how is the row ordered?",
    "simple": "What comes first, second and last in the row for training example 1?"
   },
   "answer": "**The image comes first, then the sound, then the words, with the last word hidden**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The image comes first, then the sound, then the words, with the last word hidden.",
     "feedback": "**The image comes first, then the sound, then the words, with the last word hidden**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "The words come first, then the sound, then the image.",
     "feedback": "That is the order in training example 3, where an image patch is hidden."
    },
    {
     "id": "alt-2",
     "text": "The image comes first, then the words, then the sound.",
     "feedback": "That is the order in training example 2, where a sound frame is hidden."
    },
    {
     "id": "alt-3",
     "text": "Only the words are in the row.",
     "feedback": "The row holds all three senses. The image and the sound come before the words."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-380307fb2cc951",
   "image": "assets/slides/lecture20/015.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-word-2bf239eff1",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "grading",
   "concept": "train-word",
   "prompt": "After the true word is revealed in training example 1, what is the model graded on?",
   "wordings": {
    "original": "After the true word is revealed in training example 1, what is the model graded on?",
    "college": "After the true word is revealed in training example 1, what is the model graded on?",
    "simple": "How is the model’s guess graded once the true word is known?"
   },
   "answer": "**How much it bet on the true word**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "How much it bet on the true word.",
     "feedback": "**How much it bet on the true word**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "How many words it bet on.",
     "feedback": "The grade does not count the words. It depends on how much the model bet on the true word."
    },
    {
     "id": "alt-2",
     "text": "How quickly it made its guess.",
     "feedback": "Speed is not graded. The model is graded on how much it bet on the true word."
    },
    {
     "id": "alt-3",
     "text": "Whether it used the image or the sound.",
     "feedback": "The grade depends on the bet on the true word, not on which clue was used."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-2bf239eff16440",
   "image": "assets/slides/lecture20/015.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-word-84586af1ea",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "bet piles up",
   "concept": "train-word",
   "prompt": "Why does the bet pile up on “puppies” once the image and the sound are added?",
   "wordings": {
    "original": "Why does the bet pile up on “puppies” once the image and the sound are added?",
    "college": "Why does the bet pile up on “puppies” once the image and the sound are added?",
    "simple": "What makes the model bet so much on “puppies” when it has all three senses?"
   },
   "answer": "**The image contains puppies, and the sound contains the spoken word “puppies.”**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The image contains puppies, and the sound contains the spoken word “puppies.”",
     "feedback": "**The image contains puppies, and the sound contains the spoken word “puppies.”**. With the words alone, the bets are spread over “kittens,” “puppies” and “babies.” The image contains puppies and the sound contains the spoken word, so with those clues the bet piles up on “puppies.”"
    },
    {
     "id": "alt-1",
     "text": "The word “puppies” is longer than “kittens” and “babies.”",
     "feedback": "Word length is not a clue. The image and the sound both point to puppies."
    },
    {
     "id": "alt-2",
     "text": "The words “three cute” fit only “puppies.”",
     "feedback": "With the words alone, “kittens,” “puppies” and “babies” all fit. The image and the sound are what settle it."
    },
    {
     "id": "alt-3",
     "text": "The weights were already nudged for this example.",
     "feedback": "The bet is made before the weights are nudged. It piles up because of the clues from the image and the sound."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-84586af1eaa3a6",
   "image": "assets/slides/lecture20/015.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-frame-6f531ece21",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "row in example 2",
   "concept": "train-frame",
   "prompt": "In training example 2 the row is ordered as image, words, then sound. What is this like teaching the model to do?",
   "wordings": {
    "original": "In training example 2 the row is ordered as image, words, then sound. What is this like teaching the model to do?",
    "college": "In training example 2 the row is ordered as image, words, then sound. What is this like teaching the model to do?",
    "simple": "What skill does the row order of training example 2 teach?"
   },
   "answer": "**To speak a sentence it was given**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "To speak a sentence it was given.",
     "feedback": "**To speak a sentence it was given**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue."
    },
    {
     "id": "alt-1",
     "text": "To draw what it was told.",
     "feedback": "That describes training example 3, where the image comes last and a patch is hidden."
    },
    {
     "id": "alt-2",
     "text": "To read a sentence it was shown.",
     "feedback": "The words are already given in the row. The model predicts the sound of those words."
    },
    {
     "id": "alt-3",
     "text": "To pick the next word.",
     "feedback": "That describes training example 1. Here the hidden piece is a sound frame."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-6f531ece216acb",
   "image": "assets/slides/lecture20/016.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-frame-78b725d9e2",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "weaker clue",
   "concept": "train-frame",
   "prompt": "For the hidden sound frame, which clue is the weaker one?",
   "wordings": {
    "original": "For the hidden sound frame, which clue is the weaker one?",
    "college": "For the hidden sound frame, which clue is the weaker one?",
    "simple": "Which of the three clues helps least with the hidden sound frame?"
   },
   "answer": "**The image, which backs up the words**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The image, which backs up the words.",
     "feedback": "**The image, which backs up the words**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue."
    },
    {
     "id": "alt-1",
     "text": "The earlier frames.",
     "feedback": "The last few frames say a lot about the next one, because the voice and the formants change smoothly."
    },
    {
     "id": "alt-2",
     "text": "The words.",
     "feedback": "The words say which sound should come next. Here it is the vowel in “pup.”"
    },
    {
     "id": "alt-3",
     "text": "All three clues are equally strong.",
     "feedback": "The image only backs up the words, so it is the weaker clue for a sound frame."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-78b725d9e22043",
   "image": "assets/slides/lecture20/016.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-frame-8c02a73090",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "word clue for a frame",
   "concept": "train-frame",
   "prompt": "What do the words tell the model about the hidden sound frame?",
   "wordings": {
    "original": "What do the words tell the model about the hidden sound frame?",
    "college": "What do the words tell the model about the hidden sound frame?",
    "simple": "How do the words help with the hidden sound frame?"
   },
   "answer": "**They say which sound should come next, which is the vowel in “pup.”**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "They say which sound should come next, which is the vowel in “pup.”",
     "feedback": "**They say which sound should come next, which is the vowel in “pup.”**. The earlier frames help because the voice and the formants change smoothly. The words say the next sound is the vowel in “pup,” and the image backs up the words as a weaker clue."
    },
    {
     "id": "alt-1",
     "text": "They say how loud the frame should be.",
     "feedback": "The words do not give loudness. They say which sound should come next."
    },
    {
     "id": "alt-2",
     "text": "They say what colour the third puppy is.",
     "feedback": "Colour belongs to the image example. For a sound frame, the words say which sound should come next."
    },
    {
     "id": "alt-3",
     "text": "They say nothing, because words are not sound.",
     "feedback": "Words are a clue from another sense. They say which sound should come next."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-8c02a73090957b",
   "image": "assets/slides/lecture20/016.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-patch-80a63bd9fa",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "row in example 3",
   "concept": "train-patch",
   "prompt": "In training example 3 the row is ordered as words, sound, then image. What is this like teaching the model to do?",
   "wordings": {
    "original": "In training example 3 the row is ordered as words, sound, then image. What is this like teaching the model to do?",
    "college": "In training example 3 the row is ordered as words, sound, then image. What is this like teaching the model to do?",
    "simple": "What skill does the row order of training example 3 teach?"
   },
   "answer": "**To draw what it was told**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "To draw what it was told.",
     "feedback": "**To draw what it was told**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup."
    },
    {
     "id": "alt-1",
     "text": "To speak a sentence it was given.",
     "feedback": "That describes training example 2, where the sound comes last and a frame is hidden."
    },
    {
     "id": "alt-2",
     "text": "To pick the next word.",
     "feedback": "That describes training example 1. Here the hidden piece is an image patch."
    },
    {
     "id": "alt-3",
     "text": "To cut an image into patches.",
     "feedback": "Cutting the image into patches is part of the conversion. Here the model predicts a patch."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-80a63bd9fa0dac",
   "image": "assets/slides/lecture20/017.webp"
  },
  {
   "id": "modern-lecture20-mcq-train-patch-745102237a",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "patch guess",
   "concept": "train-patch",
   "prompt": "What does the model’s guess for the hidden patch look like?",
   "wordings": {
    "original": "What does the model’s guess for the hidden patch look like?",
    "college": "What does the model’s guess for the hidden patch look like?",
    "simple": "What does the model draw for the hidden patch?"
   },
   "answer": "**A blurry puppy ear in the average colour of the first two puppies**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A blurry puppy ear in the average colour of the first two puppies.",
     "feedback": "**A blurry puppy ear in the average colour of the first two puppies**. The earlier patches give background above and two puppies to the left. “Three” says a third puppy must appear, “puppies” says to expect dog ears, and the sound carries the same words as a backup."
    },
    {
     "id": "alt-1",
     "text": "A sharp, dark puppy ear that matches the truth exactly.",
     "feedback": "The guess is blurry and has the wrong colour. The true patch is a dark puppy."
    },
    {
     "id": "alt-2",
     "text": "Plain background with no puppy in it.",
     "feedback": "The clues say a third puppy must appear, so the guess is a puppy ear and not plain background."
    },
    {
     "id": "alt-3",
     "text": "A kitten ear.",
     "feedback": "The word “puppies” tells the model to expect dog ears."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-745102237a5785",
   "image": "assets/slides/lecture20/017.webp"
  },
  {
   "id": "modern-lecture20-mcq-clue-table-badead9c9c",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "same sense for a word",
   "concept": "clue-table",
   "prompt": "For a hidden word, which clue comes from the same sense?",
   "wordings": {
    "original": "For a hidden word, which clue comes from the same sense?",
    "college": "For a hidden word, which clue comes from the same sense?",
    "simple": "Which clue for the hidden word comes from the words themselves?"
   },
   "answer": "**The words “three cute” want a plural noun**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "The words “three cute” want a plural noun.",
     "feedback": "**The words “three cute” want a plural noun**. A clue from the same sense says how the signal continues, as grammar does for a hidden word, smooth formants do for a hidden frame, and fur and background do for a hidden patch. Clues from the other senses say what the thing is."
    },
    {
     "id": "alt-1",
     "text": "The image contains puppies.",
     "feedback": "That clue comes from another sense. It says what the thing is."
    },
    {
     "id": "alt-2",
     "text": "The word was just spoken.",
     "feedback": "That clue comes from the sound, which is another sense."
    },
    {
     "id": "alt-3",
     "text": "The fur and the background carry on.",
     "feedback": "That is the clue from the same sense for a hidden image patch, not for a hidden word."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-badead9c9c3362",
   "image": "assets/slides/lecture20/018.webp"
  },
  {
   "id": "modern-lecture20-mcq-talking-back-8ed2110081",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "sound codes",
   "concept": "talking-back",
   "prompt": "When sound is compressed into codes, what is each code like?",
   "wordings": {
    "original": "When sound is compressed into codes, what is each code like?",
    "college": "When sound is compressed into codes, what is each code like?",
    "simple": "How does the model treat one sound code?"
   },
   "answer": "**A new word added to the vocabulary**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "A new word added to the vocabulary.",
     "feedback": "**A new word added to the vocabulary**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave."
    },
    {
     "id": "alt-1",
     "text": "A new weight added to the model.",
     "feedback": "A code is not a weight. It is like a new word that the model can predict."
    },
    {
     "id": "alt-2",
     "text": "A new patch added to the image.",
     "feedback": "Patches belong to images. A sound code is like a new word in the vocabulary."
    },
    {
     "id": "alt-3",
     "text": "A whole sentence.",
     "feedback": "One code is one small piece of sound. It is like one new word, not a sentence."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-8ed2110081b707",
   "image": "assets/slides/lecture20/019.webp"
  },
  {
   "id": "modern-lecture20-mcq-talking-back-1f63764de8",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "mcq",
   "topic": "decoder",
   "concept": "talking-back",
   "prompt": "What does the decoder do when the model talks back?",
   "wordings": {
    "original": "What does the decoder do when the model talks back?",
    "college": "What does the decoder do when the model talks back?",
    "simple": "What is the job of the decoder at the output?"
   },
   "answer": "**It turns the codes back into a sound wave**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "options": [
    {
     "id": "correct",
     "text": "It turns the codes back into a sound wave.",
     "feedback": "**It turns the codes back into a sound wave**. The model predicts the next code exactly as it predicts the next word. The decoder then takes the row of codes and produces a sound wave."
    },
    {
     "id": "alt-1",
     "text": "It cuts the sound into slices of about 20 milliseconds.",
     "feedback": "Slicing happens when speech comes in. The decoder turns codes back into a sound wave."
    },
    {
     "id": "alt-2",
     "text": "It predicts the next code.",
     "feedback": "The model predicts the next code. The decoder then turns the codes back into a sound wave."
    },
    {
     "id": "alt-3",
     "text": "It turns the codes into text.",
     "feedback": "The decoder produces sound. It turns the codes back into a sound wave."
    }
   ],
   "correctOption": "correct",
   "origin": "new slide-linked question",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "mcq-lecture20-1f63764de85917",
   "image": "assets/slides/lecture20/019.webp"
  },
  {
   "id": "modern-lecture20-written-58d0641c9029b9",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "interdependencies",
   "concept": "hidden-word",
   "prompt": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
   "wordings": {
    "original": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
    "college": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
    "simple": "Explain what an interdependency is, using “The chef cracks the ?”."
   },
   "answer": "Interdependencies are the links between the parts of a sequence, in which one part helps predict another part. In “The chef cracks the ?”, each of the four earlier words gives a clue about the hidden word. This is why the model can bet more on “egg” than on “nut” or “code.”",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-58d0641c9029b9"
  },
  {
   "id": "modern-lecture20-written-523fbb0800aa70",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "training on text",
   "concept": "hidden-word",
   "prompt": "How are GPT systems for text trained?",
   "wordings": {
    "original": "How are GPT systems for text trained?",
    "college": "How are GPT systems for text trained?",
    "simple": "Describe how a GPT system learns from text."
   },
   "answer": "GPT systems for text are trained by hiding a word and making the model guess it. The model reads the words before the gap and spreads its bets over the words that could come next. Then the true word is revealed, and the weights are nudged so the right word gets a bigger bet next time.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-523fbb0800aa70"
  },
  {
   "id": "modern-lecture20-written-38d57448d6d14c",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "speech and image before conversion",
   "concept": "three-forms",
   "prompt": "What is the similarity between speech and an image before conversion, and what is the difference?",
   "wordings": {
    "original": "What is the similarity between speech and an image before conversion, and what is the difference?",
    "college": "What is the similarity between speech and an image before conversion, and what is the difference?",
    "simple": "Give one way speech and an image are alike before conversion, and one way they differ."
   },
   "answer": "The similarity is that neither one has words in it, so neither is a row of pieces that an LLM can read. The difference is the form each one arrives in. Speech is air pressure changing in time, and an image is a grid of light.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-38d57448d6d14c"
  },
  {
   "id": "modern-lecture20-written-70586d5450b597",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "the speech encoder",
   "concept": "speech-frames",
   "prompt": "What does the speech encoder do, and why is it able to do it?",
   "wordings": {
    "original": "What does the speech encoder do, and why is it able to do it?",
    "college": "What does the speech encoder do, and why is it able to do it?",
    "simple": "Explain the job of the speech encoder and where its ability comes from."
   },
   "answer": "The speech encoder takes the short slices of speech and gives back one vector for each slice. It is able to do this because it is a network that was trained on lots of audio. The result is a row of vectors in time order.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-70586d5450b597"
  },
  {
   "id": "modern-lecture20-written-728610f4524f9f",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "speech as a row",
   "concept": "speech-frames",
   "prompt": "Why is a row of speech vectors like a sentence?",
   "wordings": {
    "original": "Why is a row of speech vectors like a sentence?",
    "college": "Why is a row of speech vectors like a sentence?",
    "simple": "In what way does converted speech resemble a sentence?"
   },
   "answer": "A row of speech vectors is like a sentence because both are a row of pieces in a fixed order. In a sentence the pieces are the words. In speech the pieces are the vectors, one for each slice, placed in time order. This lets the LLM read speech the same way it reads text.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-728610f4524f9f"
  },
  {
   "id": "modern-lecture20-written-c48df7395c216e",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "order of the image steps",
   "concept": "image-patches",
   "prompt": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
   "wordings": {
    "original": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
    "college": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
    "simple": "Put these image steps in order. (a) One vector comes out for each patch. (b) The patches are put in a row in reading order. (c) The image is cut into patches. (d) The patches enter the vision encoder."
   },
   "answer": "The right order is (c), (b), (d), (a). First the image is cut into a grid of small squares called patches. Next the patches are laid out in a row, in reading order, so the image becomes a sequence. Then the patches go through the vision encoder, and one vector comes out for each patch.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-c48df7395c216e"
  },
  {
   "id": "modern-lecture20-written-2db4a17e266aa0",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "sixteen and eighteen",
   "concept": "image-patches",
   "prompt": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
   "wordings": {
    "original": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
    "college": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
    "simple": "Why does the puppy image give more vectors than the egg image?"
   },
   "answer": "The two numbers are different because the two images are cut into different grids. The egg image is cut into a grid of 4 by 4, which makes 16 patches. The puppy image is cut into 3 rows of 6, which makes 18 patches. Each patch becomes one vector, so the number of vectors equals the number of patches.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-2db4a17e266aa0"
  },
  {
   "id": "modern-lecture20-written-11a882dbd665ff",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "old and new clues",
   "concept": "cross-modal",
   "prompt": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
   "wordings": {
    "original": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
    "college": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
    "simple": "For the hidden word in “Now crack the ?”, which clue is old and which two are new?"
   },
   "answer": "The clue that was already there is the earlier words, which help guess the hidden word. The two new clues come from other senses. One is an image patch containing an egg, and the other is the sound of cracking.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-11a882dbd665ff"
  },
  {
   "id": "modern-lecture20-written-8ab1461ec40cc6",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "training on several senses",
   "concept": "cross-modal",
   "prompt": "How are multimodal systems trained?",
   "wordings": {
    "original": "How are multimodal systems trained?",
    "college": "How are multimodal systems trained?",
    "simple": "Describe how a system is trained on words, sounds and images together."
   },
   "answer": "Multimodal systems are trained with the same guessing game as text systems, on a row that holds more than one sense. First, speech is cut into frames and an image is cut into patches, and each piece becomes a vector, so everything sits in one row with the words. Then one piece is hidden, which can be a word, a sound frame or an image patch. The model guesses the hidden piece from the other pieces, including pieces from other senses, and the error nudges the weights.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-8ab1461ec40cc6"
  },
  {
   "id": "modern-lecture20-written-57df8e803cc7ab",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "words in the spectrogram",
   "concept": "three-views",
   "prompt": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
   "wordings": {
    "original": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
    "college": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
    "simple": "How are the words and the frames laid out in the spectrogram of the spoken phrase?"
   },
   "answer": "Each word sits in its own stretch of time, and time runs from left to right, so “three” comes first and “puppies” comes last. A frame is one thin column of the spectrogram.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-57df8e803cc7ab"
  },
  {
   "id": "modern-lecture20-written-471554f0cd541c",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "one row in training",
   "concept": "three-views",
   "prompt": "What does training do with the three views of “three cute puppies”?",
   "wordings": {
    "original": "What does training do with the three views of “three cute puppies”?",
    "college": "What does training do with the three views of “three cute puppies”?",
    "simple": "How are the image, the spoken phrase and the text used in training?"
   },
   "answer": "Training puts all three views into one row. The model then plays the hide-and-guess game on that row. One piece is hidden, and the model guesses it from the other pieces.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-471554f0cd541c"
  },
  {
   "id": "modern-lecture20-written-7321ee3a19acf0",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "spread bets with text alone",
   "concept": "train-word",
   "prompt": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
   "wordings": {
    "original": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
    "college": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
    "simple": "Why can the model not settle on one word after “three cute” when it has only text?"
   },
   "answer": "All three words get a bet because many endings fit the words “three cute.” The text alone does not say which ending is the true one. So the model spreads its bets over the endings that fit.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-7321ee3a19acf0"
  },
  {
   "id": "modern-lecture20-written-4facae10cec24f",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "clues before the hidden word",
   "concept": "train-word",
   "prompt": "In training example 1, where is the hidden piece in the row, and what comes before it?",
   "wordings": {
    "original": "In training example 1, where is the hidden piece in the row, and what comes before it?",
    "college": "In training example 1, where is the hidden piece in the row, and what comes before it?",
    "simple": "What does the model already have in the row when it guesses the hidden word in training example 1?"
   },
   "answer": "The hidden piece is the last word in the row. The image comes first, then the sound, then the words “three cute.” So the model has the image patches, the sound frames and the two earlier words as clues before it guesses.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-4facae10cec24f"
  },
  {
   "id": "modern-lecture20-written-2129a7f8274872",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "learning to speak",
   "concept": "train-frame",
   "prompt": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
   "wordings": {
    "original": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
    "college": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
    "simple": "Why is predicting a sound frame like learning to speak a given sentence?"
   },
   "answer": "It is like teaching the model to speak because the words are already given in the row, and the model has to produce their sound. The row is ordered as image, then words, then sound. The sound is predicted frame by frame, from left to right, and the frames to the right have not been heard yet.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-2129a7f8274872"
  },
  {
   "id": "modern-lecture20-written-b40e4b5281a531",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "words and image as clues for a frame",
   "concept": "train-frame",
   "prompt": "For a hidden sound frame, why are the words a stronger clue than the image?",
   "wordings": {
    "original": "For a hidden sound frame, why are the words a stronger clue than the image?",
    "college": "For a hidden sound frame, why are the words a stronger clue than the image?",
    "simple": "Compare what the words and the image give the model when it predicts a sound frame."
   },
   "answer": "The words are a stronger clue because they say which sound should come next. Here that sound is the vowel in “pup.” The image only contains puppies, so it backs up the words. It is the weaker clue for a sound frame.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-b40e4b5281a531"
  },
  {
   "id": "modern-lecture20-written-43935f06fd41a0",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "predicting a code",
   "concept": "train-frame",
   "prompt": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
   "wordings": {
    "original": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
    "college": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
    "simple": "What do some systems predict in place of the numbers in a frame?"
   },
   "answer": "Some systems predict a code for each frame. A code is one item from a set of discrete sound codes. This is the idea behind talking back, in which the model predicts the next code and a decoder turns the codes back into sound.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-43935f06fd41a0"
  },
  {
   "id": "modern-lecture20-written-81a4caaaad0d33",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "learning to draw",
   "concept": "train-patch",
   "prompt": "Training example 3 is like teaching the model to draw what it was told. Why?",
   "wordings": {
    "original": "Training example 3 is like teaching the model to draw what it was told. Why?",
    "college": "Training example 3 is like teaching the model to draw what it was told. Why?",
    "simple": "Why is predicting an image patch like learning to draw from a description?"
   },
   "answer": "It is like teaching the model to draw because the words and the sound come first in the row, and the image comes last. The model has been told “three cute puppies,” and it has to produce the image. The patches are predicted in reading order, and the patches that come later have not been drawn yet.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-81a4caaaad0d33"
  },
  {
   "id": "modern-lecture20-written-526619e1dde569",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "earlier patches",
   "concept": "train-patch",
   "prompt": "What do the earlier patches tell the model about the hidden patch?",
   "wordings": {
    "original": "What do the earlier patches tell the model about the hidden patch?",
    "college": "What do the earlier patches tell the model about the hidden patch?",
    "simple": "How do the patches already drawn help with the hidden patch?"
   },
   "answer": "The earlier patches tell the model what is around the hidden patch. The patches above it are background. The patches to the left contain two puppies, so the model has seen what a puppy in this image looks like.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-526619e1dde569"
  },
  {
   "id": "modern-lecture20-written-daf2947ec56cb5",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "why the average colour",
   "concept": "train-patch",
   "prompt": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
   "wordings": {
    "original": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
    "college": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
    "simple": "Why is the guessed patch in the average colour of the two puppies already drawn?"
   },
   "answer": "The model guesses the average colour because the two puppies already drawn are the only clue it has about colour. No clue in the words, the sound or the earlier patches said that the third puppy is dark. So the guess has the wrong colour, and the colour is the biggest error.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-daf2947ec56cb5"
  },
  {
   "id": "modern-lecture20-written-36c85721695ddf",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "examples 2 and 3",
   "concept": "train-patch",
   "prompt": "What is the similarity between training example 2 and training example 3, and what is the difference?",
   "wordings": {
    "original": "What is the similarity between training example 2 and training example 3, and what is the difference?",
    "college": "What is the similarity between training example 2 and training example 3, and what is the difference?",
    "simple": "Compare predicting a sound frame with predicting an image patch."
   },
   "answer": "The similarity is that in both, the hidden piece is not a word, and the model guesses it from earlier pieces of the same sense and from the other senses. In both, the error between the guess and the truth nudges the weights. The difference is the hidden piece and the order of the row. In example 2 a sound frame is hidden and the sound comes last. In example 3 an image patch is hidden and the image comes last.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-36c85721695ddf"
  },
  {
   "id": "modern-lecture20-written-634d6c87e5129d",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "clues from the same sense",
   "concept": "clue-table",
   "prompt": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
   "wordings": {
    "original": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
    "college": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
    "simple": "What is the same-sense clue for each of the three kinds of hidden piece?"
   },
   "answer": "For a hidden word, the clue from the same sense is that the words “three cute” want a plural noun. For a hidden sound frame, it is that the voice and the formants (frequency regions with strong energy) carry on. For a hidden image patch, it is that the fur and the background carry on. Each of these says how the signal continues.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-634d6c87e5129d"
  },
  {
   "id": "modern-lecture20-written-2a0050c865a67a",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "clues for a hidden patch",
   "concept": "clue-table",
   "prompt": "For a hidden image patch, what do the words give the model, and what does the sound give?",
   "wordings": {
    "original": "For a hidden image patch, what do the words give the model, and what does the sound give?",
    "college": "For a hidden image patch, what do the words give the model, and what does the sound give?",
    "simple": "How do the words and the sound each help with a hidden image patch?"
   },
   "answer": "The words give the model the word “three,” which says one more puppy must appear. The sound gives the same words, heard. Both are clues from other senses, so they say what the thing is.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-2a0050c865a67a"
  },
  {
   "id": "modern-lecture20-written-e76270ad1e6632",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "order of talking back",
   "concept": "talking-back",
   "prompt": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
   "wordings": {
    "original": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
    "college": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
    "simple": "Put these steps for talking back in order. (a) The decoder makes a sound wave from the codes. (b) Sound becomes discrete codes. (c) The next code is predicted."
   },
   "answer": "The right order is (b), (c), (a). First, sound is compressed into discrete codes. Next, the model predicts the next code, exactly as it predicts the next word. Last, a decoder turns the codes back into a sound wave.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-e76270ad1e6632"
  },
  {
   "id": "modern-lecture20-written-d044d86eab7f4b",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "codes as words",
   "concept": "talking-back",
   "prompt": "Why is a sound code described as a new word in the vocabulary?",
   "wordings": {
    "original": "Why is a sound code described as a new word in the vocabulary?",
    "college": "Why is a sound code described as a new word in the vocabulary?",
    "simple": "In what way does a sound code work like a word?"
   },
   "answer": "A sound code is described as a new word because the model treats it the same way as a word. Each code is one discrete item, like a word in the vocabulary. The model predicts the next code exactly as it predicts the next word.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-d044d86eab7f4b"
  },
  {
   "id": "modern-lecture20-written-e028b1c14e3322",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "type": "written",
   "topic": "shared currency",
   "concept": "talking-back",
   "prompt": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
   "wordings": {
    "original": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
    "college": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
    "simple": "Explain the shared currency that the three senses use."
   },
   "answer": "A shared currency means that everything becomes vectors in one row. Words, sound frames and image patches each become a vector. Because they are all vectors in the same row, a piece from one sense can be a clue for a piece from another sense.",
   "rubric": [],
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "origin": "new slide-linked explanation",
   "priority": 1.0,
   "edition": "ling285-modern-1",
   "bankKey": "written-lecture20-e028b1c14e3322"
  }
 ],
 "writing": [
  {
   "id": "modern-writing-66bbf02ee1678d19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "hidden-word",
   "prompt": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
   "answer": "The LLM learns by guessing the hidden last word and then changing its weights. Each earlier word gives a clue about the hidden word, so the model bets most on “egg” and less on “nut” and “code.” When the true word is revealed, the weights are nudged so the right word gets a bigger bet next time.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "type": "written",
   "topic": "learning from a hidden word",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
    "college": "Explain how an LLM learns from the sentence “The chef cracks the ?”.",
    "simple": "Describe what happens, step by step, when an LLM trains on “The chef cracks the ?”."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-f59e78e897c46819",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "hidden-word",
   "prompt": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
   "answer": "The model spreads its bets because it does not know the hidden word. All three words could follow “The chef cracks the.” The earlier words make “egg” the most likely, so “egg” gets the largest bet, “nut” gets a smaller one and “code” gets the smallest.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 9
    }
   ],
   "type": "written",
   "topic": "bets",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
    "college": "Why does the model bet on “egg,” “nut” and “code” instead of giving one answer?",
    "simple": "The model gives three words different bets. Explain why."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-51bf2f8394226f19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "three-forms",
   "prompt": "Compare the forms in which text, speech and an image arrive before conversion.",
   "answer": "Text is already a row of pieces, such as “Now,” “crack,” “the” and “egg.” Speech is air pressure changing in time, and an image is a grid of light. Speech and images contain no words, so they are not yet in a form the LLM can read.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "type": "written",
   "topic": "three forms",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Compare the forms in which text, speech and an image arrive before conversion.",
    "college": "Compare the forms in which text, speech and an image arrive before conversion.",
    "simple": "How do text, speech and an image differ before they are turned into vectors?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-7a974d45f3dd6f19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "three-forms",
   "prompt": "Why do speech and images have to be converted before an LLM can use them?",
   "answer": "Speech and images have to be converted because a row of vectors is all the LLM can read. Speech is air pressure changing in time, and an image is a grid of light, so neither one is a row of vectors. Once they are converted, the model can read them in one row together with text.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 10
    }
   ],
   "type": "written",
   "topic": "conversion",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why do speech and images have to be converted before an LLM can use them?",
    "college": "Why do speech and images have to be converted before an LLM can use them?",
    "simple": "Explain why the first job with speech and images is a conversion."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-7d986f48e8253419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "speech-frames",
   "prompt": "Describe how speech is turned into a row of vectors.",
   "answer": "Speech is turned into vectors by slicing it in time. First the sound is cut into short slices called frames, each about 20 milliseconds long. Then the slices go through a speech encoder, which is a network trained on a large amount of audio. One vector comes out for each slice, and the vectors stay in time order.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "type": "written",
   "topic": "speech to vectors",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Describe how speech is turned into a row of vectors.",
    "college": "Describe how speech is turned into a row of vectors.",
    "simple": "Explain the steps that turn a stretch of speech into vectors an LLM can read."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-fa96bf6d3e850c19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "speech-frames",
   "prompt": "Why does one second of speech become 50 vectors?",
   "answer": "One second of speech becomes 50 vectors because each slice gets one vector. Each slice is about 20 milliseconds long, and 50 slices of that length fill one second. The speech encoder gives one vector per slice, so one second gives 50 vectors.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 11
    }
   ],
   "type": "written",
   "topic": "fifty vectors",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why does one second of speech become 50 vectors?",
    "college": "Why does one second of speech become 50 vectors?",
    "simple": "Explain where the 50 vectors for one second of speech come from."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-2459accaaa873819",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "image-patches",
   "prompt": "Describe how an image is turned into a row of vectors.",
   "answer": "An image is turned into vectors by cutting it into patches. First a grid cuts the image into small squares called patches, 16 of them in the egg example. Then the patches are laid out in a row in reading order, so the image becomes a sequence. A vision encoder then gives one vector for each patch.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "image to vectors",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Describe how an image is turned into a row of vectors.",
    "college": "Describe how an image is turned into a row of vectors.",
    "simple": "Explain the steps that turn the image of an egg in a pan into vectors."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-6861027e5a6a6e19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "image-patches",
   "prompt": "Give one similarity and one difference between converting speech and converting an image.",
   "answer": "The similarity is that both are cut into small pieces, and an encoder gives one vector for each piece, in order. The difference is what is cut. Speech is cut in time into frames of about 20 milliseconds. An image is cut in space into square patches, which are then placed in reading order.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "speech and image conversion",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Give one similarity and one difference between converting speech and converting an image.",
    "college": "Give one similarity and one difference between converting speech and converting an image.",
    "simple": "How is turning speech into vectors like turning an image into vectors, and how is it different?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-13abac5e550ed419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "cross-modal",
   "prompt": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
   "answer": "A cross-modal dependency is a link in which a piece from one sense helps predict a piece from another sense. In “Now crack the ?”, an image patch containing an egg helps predict the hidden word. The sound of cracking helps too. These clues come from the image and the sound, not from the earlier words.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "cross-modal dependency",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
    "college": "What is a cross-modal dependency? Give an example from “Now crack the ?”.",
    "simple": "Explain cross-modal dependencies using the row with image patches, speech frames and words."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-b799f597c4ad9b19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "cross-modal",
   "prompt": "When the row holds three senses, what is the same as with text alone, and what is different?",
   "answer": "The game is the same. The model still guesses the hidden piece from the pieces it can read, and the earlier words still give clues. The difference is where the clues come from. With three senses in the row, some clues come from image patches and speech frames.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "same and different",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "When the row holds three senses, what is the same as with text alone, and what is different?",
    "college": "When the row holds three senses, what is the same as with text alone, and what is different?",
    "simple": "Compare guessing a hidden word in a text-only row with guessing it in a row that also holds image patches and speech frames."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-096b9a4b54df0e19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "three-views",
   "prompt": "Explain how to read the spectrogram of “three cute puppies.”",
   "answer": "In the spectrogram, time runs from left to right, so “three” comes first and “puppies” comes last. A higher position means a higher frequency. A darker area means more energy. Each thin column is one frame.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "type": "written",
   "topic": "reading a spectrogram",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Explain how to read the spectrogram of “three cute puppies.”",
    "college": "Explain how to read the spectrogram of “three cute puppies.”",
    "simple": "What do left to right, height and darkness mean in the spectrogram?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-cee98704a908de19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "three-views",
   "prompt": "What does “three views of one event” mean for “three cute puppies”?",
   "answer": "The image, the spoken phrase and the written words all describe the same thing, which is three cute puppies. The image gives it as patches, the speech gives it as frames, and the text gives it as words. In training, all three go into one row, and the model guesses a hidden piece of that row.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 14
    }
   ],
   "type": "written",
   "topic": "three views",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What does “three views of one event” mean for “three cute puppies”?",
    "college": "What does “three views of one event” mean for “three cute puppies”?",
    "simple": "Explain why the image, the spectrogram and the words are called three views of one event."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-b3f2d6082a45e419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-word",
   "prompt": "Compare the model’s bets with text alone and with the image and sound added.",
   "answer": "With text alone, the bets are spread out over “kittens,” “puppies” and “babies,” because many endings fit “three cute.” With the image and the sound, the bet piles up on “puppies.” This is because the image contains puppies and the sound contains the spoken word “puppies.”",
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "adding the other senses",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Compare the model’s bets with text alone and with the image and sound added.",
    "college": "Compare the model’s bets with text alone and with the image and sound added.",
    "simple": "How do the bets on the next word change when the image and the sound are added to “three cute”?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-0db6643a80b3b119",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-word",
   "prompt": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
   "answer": "The nudge is small because the error is small. The model is graded on how much it bet on the true word. It bet 0.85 on “puppies,” which is a lot, so there is little to correct and the weights move only a little.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "small nudge",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
    "college": "The model bet 0.85 on “puppies.” Why is the nudge to the weights small?",
    "simple": "Explain why the weights move only a little after the first training example."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-6e6d5d41960b4719",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-word",
   "prompt": "What would happen to the nudge if the model had bet only a little on “puppies”?",
   "answer": "The nudge would be larger. A small bet on the true word means a large error. A larger error moves the weights more, so that next time the true word gets a bigger bet.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "low bet",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What would happen to the nudge if the model had bet only a little on “puppies”?",
    "college": "What would happen to the nudge if the model had bet only a little on “puppies”?",
    "simple": "Predict how the error and the nudge would change if the bet on the true word were small."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-02d982de5e9c5619",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-frame",
   "prompt": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
   "answer": "The earlier frames help because the voice and the formants change smoothly, so the last few frames say a lot about the next one. The words say which sound should come next, which here is the vowel in “pup.” The image contains puppies, so it backs up the words, but it is a weaker clue here.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "clues for a frame",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
    "college": "Name the three clues the model uses to predict a hidden sound frame, and say what each one gives.",
    "simple": "Explain how the earlier frames, the words and the image each help predict the next sound frame."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-371b271192497219",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-frame",
   "prompt": "What is the error when the model guesses a sound frame?",
   "answer": "A frame is a column of numbers, and each number is how much energy there is in one frequency band. The model’s guess is another column of numbers. The error is how far apart each number in the guess is from the matching number in the true frame. That error nudges the weights.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "frame error",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the error when the model guesses a sound frame?",
    "college": "What is the error when the model guesses a sound frame?",
    "simple": "Explain how the model’s guess for a frame is compared with the truth."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-7c2a64a143bb8e19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "Explain what each clue gives the model when it predicts the hidden image patch.",
   "answer": "The earlier patches give background above and two puppies to the left, so the model has seen what a puppy in this image looks like. The word “three” says a third puppy must appear, and “puppies” says to expect dog ears. The sound carries the same words, so it backs up the text.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "clues for a patch",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Explain what each clue gives the model when it predicts the hidden image patch.",
    "college": "Explain what each clue gives the model when it predicts the hidden image patch.",
    "simple": "How do the earlier patches, the words and the sound help predict the hidden patch?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-138d442605a7f419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "Why is the colour the biggest error when the model guesses the hidden patch?",
   "answer": "The colour is the biggest error because no clue gave the colour of the third puppy. The model guessed a puppy ear in the average colour of the first two puppies. The true puppy is dark, and nothing in the words, the sound or the earlier patches said so.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "colour error",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why is the colour the biggest error when the model guesses the hidden patch?",
    "college": "Why is the colour the biggest error when the model guesses the hidden patch?",
    "simple": "The model guesses a light brown ear, but the true patch is dark. Explain why."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-00280e9bfd6c0419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "Which systems are trained to predict image patches, and which usually are not?",
   "answer": "Only systems that also produce images are trained to predict image patches. Systems that only read images usually skip this step. Predicting a patch is like teaching the model to draw what it was told, so it matters only when the system has to draw.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "which systems",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Which systems are trained to predict image patches, and which usually are not?",
    "college": "Which systems are trained to predict image patches, and which usually are not?",
    "simple": "Is every system trained to predict a hidden image patch? Explain."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-8913f380d9159019",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "clue-table",
   "prompt": "What is the difference between a clue from the same sense and a clue from another sense?",
   "answer": "A clue from the same sense mostly says how the signal continues. Grammar does this for a hidden word, smooth formants do it for a hidden frame, and fur and background do it for a hidden patch. Clues from the other senses mostly say what the thing is, which here is puppies, three of them.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "type": "written",
   "topic": "two kinds of clue",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the difference between a clue from the same sense and a clue from another sense?",
    "college": "What is the difference between a clue from the same sense and a clue from another sense?",
    "simple": "Compare what same-sense clues and other-sense clues tell the model about a hidden piece."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-1fdcdff146cf9d19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "clue-table",
   "prompt": "Why does training on words, sound and images together help?",
   "answer": "Training on all three senses together helps because each sense fills gaps the others leave. A clue from the same sense says how the signal continues. Clues from the other senses say what the thing is. With all three, the model has both kinds of clue for every hidden piece.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 18
    }
   ],
   "type": "written",
   "topic": "all three senses",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why does training on words, sound and images together help?",
    "college": "Why does training on words, sound and images together help?",
    "simple": "Explain why the model learns better from all three senses in one row."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-4fbb1235d37cca19",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "Explain how the model talks back.",
   "answer": "The model talks back by predicting sound codes. First, sound is compressed into discrete codes, and each code works like a new word in the vocabulary. Then the model predicts the next code exactly as it predicts the next word. Last, a decoder turns the codes back into a sound wave.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "talking back",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Explain how the model talks back.",
    "college": "Explain how the model talks back.",
    "simple": "Describe the steps that let the model produce speech."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-ca3638659a27b019",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "What three things are new when an LLM is trained on words, sounds and images?",
   "answer": "The first new thing is a shared currency, in which everything becomes vectors in one row. The second is data where the senses appear together. The third is a schedule that protects what was already learned.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "what is new",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What three things are new when an LLM is trained on words, sounds and images?",
    "college": "What three things are new when an LLM is trained on words, sounds and images?",
    "simple": "List the three new requirements for training on three senses."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-e75917ca2fac9419",
   "lectureId": "lecture19",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "What stays the same when the signal holds words, sounds and images?",
   "answer": "The learning rule stays the same. The model still finds the dependencies in the signal by guessing a hidden piece and nudging its weights. The signal has become wider, because it now holds words, sounds and images.",
   "sources": [
    {
     "collection": "lecture19",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "what stays the same",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What stays the same when the signal holds words, sounds and images?",
    "college": "What stays the same when the signal holds words, sounds and images?",
    "simple": "When sounds and images are added to the signal, what does not change?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-3c0c83e5f8564721",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "three-ideas",
   "prompt": "Name the three ideas that a voice assistant is built from.",
   "answer": "The first idea is that LLMs learn the regularity of sequences, which is what tends to come next given what has come so far. The second idea is that an LLM is many neural networks working together, and each one does a small part of the job. The third idea is that they are trained by SGD, which is a small correction repeated a very great number of times.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 2
    }
   ],
   "type": "written",
   "topic": "three ideas",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Name the three ideas that a voice assistant is built from.",
    "college": "Name the three ideas that a voice assistant is built from.",
    "simple": "Which three ideas about LLMs lie behind a voice assistant?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-095fea6618bd4421",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "real-talk",
   "prompt": "Why is a conversation described as two streams of sound running side by side?",
   "answer": "A conversation is two streams of sound because both people can make sound at the same time. Ben says “mm-hm” while Ana is still talking, which is listening out loud. Ben also starts before Ana has finished. Between turns the gap is only about 0.2 seconds on average, and often there is no gap at all.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 3
    }
   ],
   "type": "written",
   "topic": "two streams of sound",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why is a conversation described as two streams of sound running side by side?",
    "college": "Why is a conversation described as two streams of sound running side by side?",
    "simple": "Why is real conversation not a tidy exchange of turns?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-294f186968b56c21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "duplex",
   "prompt": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
   "answer": "The similarity is that both carry speech in two directions between two people. The difference is when each direction is open. In half-duplex only one direction is open at a time, so each person waits for the other to say “over,” as on a walkie-talkie. In full-duplex both directions are open all the time, as on a telephone.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 4
    }
   ],
   "type": "written",
   "topic": "half and full",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
    "college": "What is the similarity between half-duplex and full-duplex, and what is the difference?",
    "simple": "Compare a walkie-talkie line with a telephone line."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-f129746410e8e721",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "two-streams",
   "prompt": "What is a Duplex Conversation System?",
   "answer": "A duplex conversation system is a voice assistant in which both directions are open all the time, so it can hear and speak at the same time. This is called full-duplex, and a telephone works this way. In half-duplex, which is how a walkie-talkie works, one person speaks and the other person speaks later. People talk in full-duplex. A listener says \"mm-hm\" while the other person is still talking, and the next speaker starts before the first speaker has finished. Moshi is a duplex conversation system because the speech going in, the speech going out and the thinking in text all happen at the same time. It keeps two streams running on one clock, one for what it hears and one for what it says, and silence is tokens too. So there is never a moment when it is not listening, and never a moment when it is not producing something.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "duplex conversation system",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is a Duplex Conversation System?",
    "college": "What is a Duplex Conversation System?",
    "simple": "Describe a duplex conversation system in your own words."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-e4c8c913276c2121",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "relay",
   "prompt": "Describe the relay of four systems in the order they work.",
   "answer": "The relay is four separate systems that work one after another. First, voice activity detection decides whether the person has stopped talking. Next, speech recognition turns the speech into text. Then a text LLM writes a reply, and it is the only part that reasons. Last, speech synthesis turns the reply into speech. Each system waits for the one before it to finish.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 5
    }
   ],
   "type": "written",
   "topic": "the relay",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Describe the relay of four systems in the order they work.",
    "college": "Describe the relay of four systems in the order they work.",
    "simple": "Explain, step by step, how the older voice assistant produces a reply."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-18f01a945ae48a21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "relay-loss",
   "prompt": "Name the three things the relay loses, and say why each one is lost.",
   "answer": "The relay loses time, tone and overlap. It loses time because each system adds its own delay, so the delays add up to seconds, while people answer in a fraction of a second. It loses tone because text carries the words only, so a sigh, a laugh or a worried voice is gone. It loses overlap because it needs clean turns, so it cannot say “mm-hm” and cannot be interrupted gracefully.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "type": "written",
   "topic": "three losses",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Name the three things the relay loses, and say why each one is lost.",
    "college": "Name the three things the relay loses, and say why each one is lost.",
    "simple": "What does the relay lose, and what causes each loss?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-27cb0baf772d4e21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "relay-loss",
   "prompt": "Why can the relay not say “mm-hm” while a person is talking?",
   "answer": "The relay cannot say “mm-hm” because it needs clean turns. It has to know that the person has stopped talking before the next system can start. In real conversation both people can make sound at the same time, so the relay cannot do what people do.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 6
    }
   ],
   "type": "written",
   "topic": "clean turns",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why can the relay not say “mm-hm” while a person is talking?",
    "college": "Why can the relay not say “mm-hm” while a person is talking?",
    "simple": "Why does overlap not work in the relay?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-d4a76db5f241c521",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "moshi-one-model",
   "prompt": "What is the similarity between the relay and Moshi, and what is the difference?",
   "answer": "The similarity is that both take in a person’s speech and give speech back. The difference is how many systems do the work and what they pass along. The relay is four systems that wait for each other, and it turns the speech into text in the middle. Moshi is one model with sound in and sound out, and both happen all the time.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 7
    }
   ],
   "type": "written",
   "topic": "relay and moshi",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the similarity between the relay and Moshi, and what is the difference?",
    "college": "What is the similarity between the relay and Moshi, and what is the difference?",
    "simple": "Compare the older voice assistant with Moshi."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-c54f24b4c4e45121",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "four-parts",
   "prompt": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
   "answer": "The first difficulty is overlap. In a real conversation the speech of two people happens at the same time, so the system has to hear and produce speech at the same time. The second difficulty is speed. The gap between turns is only about one fifth of a second, so the system has to respond that fast, and an LLM has to do a very large number of inner products in that time. A relay of four systems, where each one waits for the one before it, ends up with a gap of a second or more. The third difficulty is that sound does not come as tokens. Speech is 24,000 numbers every second, it is continuous, and it varies a great deal from person to person. So it has to be compressed into a small number of tokens, which is what Mimi does. The fourth difficulty is keeping the words sensible. The system has to learn the correspondence between a few text tokens and about 100 sound tokens per second, which is what the inner monologue is for. The fifth difficulty is timing. When to speak, when to stay silent and when to say \"mm-hm\" cannot be written as rules, so the system has to learn them from a very large amount of real conversation.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ],
   "type": "written",
   "topic": "difficulties of duplex",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
    "college": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
    "simple": "What problems have to be solved to build an LLM that can hold a duplex conversation?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-3aa19ecb82d29421",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "four-parts",
   "prompt": "Name the four parts of Moshi and the question each one answers.",
   "answer": "The first part is Mimi, which answers how sound becomes tokens. The second part is the two streams, which answer how Moshi can listen and speak at once. The third part is the inner monologue, which answers how Moshi keeps its words sensible. The fourth part is the two LLMs, which answer how Moshi can be fast enough.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 8
    }
   ],
   "type": "written",
   "topic": "four parts",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Name the four parts of Moshi and the question each one answers.",
    "college": "Name the four parts of Moshi and the question each one answers.",
    "simple": "List Moshi’s four parts with the problem each one solves."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-b954995ec737db21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "sound-not-tokens",
   "prompt": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
   "answer": "The similarity is that both are sequences that an LLM could learn the regularity of. The difference is the form they arrive in. Text is already symbols, and each symbol is taken from a fixed list. Sound is 24,000 numbers every second, with no list and no symbols. So sound has to be turned into tokens before an LLM can learn from it.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 9
    }
   ],
   "type": "written",
   "topic": "text and sound",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
    "college": "What is the similarity between text and sound as input for an LLM, and what is the difference?",
    "simple": "Compare how text and sound arrive at an LLM."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-f87925d48ee27b21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "mimi",
   "prompt": "Describe how Mimi turns sound into tokens and back into sound.",
   "answer": "Mimi is two neural networks with a narrow gate between them. The encoder takes the sound in and turns it into tokens. Only tokens may pass through the gate. The decoder takes the tokens and turns them back into sound. Mimi cuts the sound into slices of 80 milliseconds, which makes 12.5 slices per second.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "type": "written",
   "topic": "how mimi works",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Describe how Mimi turns sound into tokens and back into sound.",
    "college": "Describe how Mimi turns sound into tokens and back into sound.",
    "simple": "Explain what the encoder and the decoder in Mimi do."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-a2980458c337d521",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "mimi",
   "prompt": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
   "answer": "The tokens must carry everything that matters because of how Mimi is trained. SGD trains both networks so that what comes out sounds like what went in. Only tokens may pass from the encoder to the decoder. So the decoder can only rebuild the sound from what the tokens hold.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 10
    }
   ],
   "type": "written",
   "topic": "what the tokens carry",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
    "college": "Why must the tokens in the middle of Mimi carry everything that matters about the sound?",
    "simple": "Why do Mimi’s tokens end up holding all that matters about the sound?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-27bfd91812ca7c21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "hundred-tokens",
   "prompt": "Why does one second of speech become 100 tokens?",
   "answer": "One second of speech becomes 100 tokens because of how Mimi slices the sound. Each slice is 80 milliseconds, so there are 12.5 slices in one second. Each slice gives 8 tokens. So one second gives 12.5 times 8, which is 100 tokens.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 11
    }
   ],
   "type": "written",
   "topic": "one hundred tokens",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why does one second of speech become 100 tokens?",
    "college": "Why does one second of speech become 100 tokens?",
    "simple": "Where does the number 100 tokens per second come from?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-008e7bd657e72421",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "two-streams",
   "prompt": "How can Moshi listen and speak at the same time?",
   "answer": "Moshi can listen and speak at the same time because it keeps two streams on one clock. One stream is what Moshi hears, and the other stream is what Moshi says. The clock ticks every 80 milliseconds, and both streams move forward together at every tick. Both streams run all the time, so nobody is handed the turn.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "listening and speaking at once",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "How can Moshi listen and speak at the same time?",
    "college": "How can Moshi listen and speak at the same time?",
    "simple": "What lets Moshi hear the user while it is talking?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-21dcdecf1e54e421",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "two-streams",
   "prompt": "What does it mean that silence is tokens too?",
   "answer": "It means that a quiet moment is still written into the sequence. When someone is quiet, the stream does not stop, because quiet has its own tokens. So silence is not a gap in the sequence. This is why Moshi is always listening and always producing something, even when what it produces is silence.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "silence is tokens",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What does it mean that silence is tokens too?",
    "college": "What does it mean that silence is tokens too?",
    "simple": "How is silence handled in Moshi’s streams?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-67213c0975eb8b21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "learned-timing",
   "prompt": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
   "answer": "When the user pauses in mid-thought, Moshi stays quiet and waits. When the user finishes a question, Moshi answers almost at once. When the user cuts in while Moshi is talking, Moshi stops talking. Nobody wrote these rules. They are regularities of real conversations, and SGD found them.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "three situations",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
    "college": "Describe what Moshi does when the user pauses in mid-thought, finishes a question, and cuts in.",
    "simple": "How does Moshi respond in each of the three timing situations?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-be2b449212b62b21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "learned-timing",
   "prompt": "Why does Moshi wait when the user pauses in the middle of a sentence?",
   "answer": "Moshi waits because of a regularity in real conversations. A short pause in the middle of a sentence is usually followed by more speech from the same person. Moshi learned this from sequences with two streams, so it stays quiet. A relay system would jump in at the pause.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "waiting after a pause",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why does Moshi wait when the user pauses in the middle of a sentence?",
    "college": "Why does Moshi wait when the user pauses in the middle of a sentence?",
    "simple": "What makes Moshi stay quiet after a short pause in mid-sentence?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-fae17cefb1c3d721",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "sound-alone",
   "prompt": "Why are sound tokens alone a hard way to learn language?",
   "answer": "Sound tokens alone are a hard way to learn language because the words are spread thinly over many sound tokens. One second of talk is about 3 or 4 tokens as text, and the same second is 100 tokens as sound. So to learn that one word follows another, the model has to look across hundreds of sound tokens. A model that learns from sound alone talks smoothly, but what it says makes less sense.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 14
    }
   ],
   "type": "written",
   "topic": "sound tokens alone",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why are sound tokens alone a hard way to learn language?",
    "college": "Why are sound tokens alone a hard way to learn language?",
    "simple": "Why does learning from sound tokens alone give weaker language?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-52f71e3d32239821",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "inner-monologue",
   "prompt": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
   "answer": "The inner monologue is a text row in which Moshi writes its own words as it speaks them. Each word is written at the tick where Moshi begins to say it. Inside each tick the word comes first, and then its sound. So the choice of words is made in text, where LLMs already handle words very well, and the sound follows.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "inner monologue",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
    "college": "What is the inner monologue, and how does it keep Moshi’s words sensible?",
    "simple": "Explain how writing its words helps Moshi say sensible things."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-50eb757666966d21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "inner-monologue",
   "prompt": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
   "answer": "The dots are padding, which means there is nothing new to write at that tick. A word is written only at the tick where Moshi begins to say it. Between words there is nothing new to write, so those ticks hold padding. About 65 percent of the row is padding.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "padding",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
    "college": "In the row of Moshi’s words, what are the dots, and why is most of the row dots?",
    "simple": "What is padding in the inner monologue?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-406a6297081fab21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "training-steps",
   "prompt": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
   "answer": "The right order is (b), (d), (a), (c). First, Helium, a text LLM, is trained on text only and learns language. Next, the model is trained on 7 million hours of audio as a single stream, and it learns to speak and to line words up with sound. Then it is trained on audio separated by speaker and on 2,000 hours of phone calls with each side on its own channel, and it learns overlap. Last, it is trained on over 20,000 hours of scripted dialogues, and it learns to help, in one steady voice.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "order of training",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
    "college": "These are the four training steps, out of order. (a) Audio separated by speaker, then phone calls with each side on its own channel. (b) Text only, with Helium. (c) Scripted dialogues spoken by a speech synthesizer. (d) A lot of speech as a single stream. Put them in the right order and say what is learned at each step.",
    "simple": "Put Moshi’s training steps in order and name what each one teaches. (a) Two speakers. (b) Text only. (c) An assistant. (d) A lot of speech."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-792081d106e4fa21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "training-steps",
   "prompt": "What stays the same at every one of the four training steps?",
   "answer": "The job stays the same at every step. The model predicts the next tokens, and SGD corrects it. Only the training data changes from step to step, from text, to speech, to two speakers, to scripted dialogues.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "same job",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What stays the same at every one of the four training steps?",
    "college": "What stays the same at every one of the four training steps?",
    "simple": "What do all four of Moshi’s training steps have in common?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-14290ffb8bd4c821",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "ideas-became",
   "prompt": "What did each of the three ideas become in Moshi?",
   "answer": "The idea that LLMs learn sequence regularity became a conversation as the sequence, with 17 tokens every 80 milliseconds and both voices in it. The idea of many neural networks became Mimi’s encoder and decoder, the Temporal Transformer and the Depth Transformer. The idea of training by SGD became all of them trained step by step, always predicting what comes next.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "what the ideas became",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What did each of the three ideas become in Moshi?",
    "college": "What did each of the three ideas become in Moshi?",
    "simple": "Match each of the three ideas about LLMs to its form in Moshi."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-b1677af5a7f48b21",
   "lectureId": "lecture21",
   "moduleId": "module3",
   "concept": "ideas-became",
   "prompt": "Why is duplex not an extra feature added on top of Moshi?",
   "answer": "Duplex is not an extra feature because it follows from the sequence itself. Both voices are put into the sequence, and the model learns the regularity of that sequence. So listening and speaking at the same time is what the sequence looks like when both voices are in it.",
   "sources": [
    {
     "collection": "lecture21",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "not an extra feature",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why is duplex not an extra feature added on top of Moshi?",
    "college": "Why is duplex not an extra feature added on top of Moshi?",
    "simple": "Why did listening and speaking at once not need a special mechanism?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-468c156134049120",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "hidden-word",
   "prompt": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
   "answer": "Interdependencies are the links between the parts of a sequence, in which one part helps predict another part. In “The chef cracks the ?”, each of the four earlier words gives a clue about the hidden word. This is why the model can bet more on “egg” than on “nut” or “code.”",
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "type": "written",
   "topic": "interdependencies",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
    "college": "What are interdependencies in a sentence? Use “The chef cracks the ?” as the example.",
    "simple": "Explain what an interdependency is, using “The chef cracks the ?”."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-0cbaeb44b1294620",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "hidden-word",
   "prompt": "How are GPT systems for text trained?",
   "answer": "GPT systems for text are trained by hiding a word and making the model guess it. The model reads the words before the gap and spreads its bets over the words that could come next. Then the true word is revealed, and the weights are nudged so the right word gets a bigger bet next time.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 9
    }
   ],
   "type": "written",
   "topic": "training on text",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "How are GPT systems for text trained?",
    "college": "How are GPT systems for text trained?",
    "simple": "Describe how a GPT system learns from text."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-ba9894586f98cf20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "three-forms",
   "prompt": "What is the similarity between speech and an image before conversion, and what is the difference?",
   "answer": "The similarity is that neither one has words in it, so neither is a row of pieces that an LLM can read. The difference is the form each one arrives in. Speech is air pressure changing in time, and an image is a grid of light.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 10
    }
   ],
   "type": "written",
   "topic": "speech and image before conversion",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the similarity between speech and an image before conversion, and what is the difference?",
    "college": "What is the similarity between speech and an image before conversion, and what is the difference?",
    "simple": "Give one way speech and an image are alike before conversion, and one way they differ."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-a82962883c31e620",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "speech-frames",
   "prompt": "What does the speech encoder do, and why is it able to do it?",
   "answer": "The speech encoder takes the short slices of speech and gives back one vector for each slice. It is able to do this because it is a network that was trained on lots of audio. The result is a row of vectors in time order.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "type": "written",
   "topic": "the speech encoder",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What does the speech encoder do, and why is it able to do it?",
    "college": "What does the speech encoder do, and why is it able to do it?",
    "simple": "Explain the job of the speech encoder and where its ability comes from."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-8c4b3f4801584e20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "speech-frames",
   "prompt": "Why is a row of speech vectors like a sentence?",
   "answer": "A row of speech vectors is like a sentence because both are a row of pieces in a fixed order. In a sentence the pieces are the words. In speech the pieces are the vectors, one for each slice, placed in time order. This lets the LLM read speech the same way it reads text.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 11
    }
   ],
   "type": "written",
   "topic": "speech as a row",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why is a row of speech vectors like a sentence?",
    "college": "Why is a row of speech vectors like a sentence?",
    "simple": "In what way does converted speech resemble a sentence?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-5cc89ee1a3f1b220",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "image-patches",
   "prompt": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
   "answer": "The right order is (c), (b), (d), (a). First the image is cut into a grid of small squares called patches. Next the patches are laid out in a row, in reading order, so the image becomes a sequence. Then the patches go through the vision encoder, and one vector comes out for each patch.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "order of the image steps",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
    "college": "These steps turn an image into a row of vectors, but they are out of order. (a) The vision encoder gives one vector for each patch. (b) The patches are laid out in a row, in reading order. (c) The image is cut into a grid of patches. (d) The patches go through the vision encoder. Put the steps in the right order.",
    "simple": "Put these image steps in order. (a) One vector comes out for each patch. (b) The patches are put in a row in reading order. (c) The image is cut into patches. (d) The patches enter the vision encoder."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-e8439686c19c7820",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "image-patches",
   "prompt": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
   "answer": "The two numbers are different because the two images are cut into different grids. The egg image is cut into a grid of 4 by 4, which makes 16 patches. The puppy image is cut into 3 rows of 6, which makes 18 patches. Each patch becomes one vector, so the number of vectors equals the number of patches.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 12
    }
   ],
   "type": "written",
   "topic": "sixteen and eighteen",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
    "college": "The egg image gives 16 vectors and the puppy image gives 18. Why are the two numbers different?",
    "simple": "Why does the puppy image give more vectors than the egg image?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-52721c55a30f4720",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "cross-modal",
   "prompt": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
   "answer": "The clue that was already there is the earlier words, which help guess the hidden word. The two new clues come from other senses. One is an image patch containing an egg, and the other is the sound of cracking.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "old and new clues",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
    "college": "In “Now crack the ?”, name the clue that was already there with text alone and the two clues that are new.",
    "simple": "For the hidden word in “Now crack the ?”, which clue is old and which two are new?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-b4396dd3c1503a20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "cross-modal",
   "prompt": "How are multimodal systems trained?",
   "answer": "Multimodal systems are trained with the same guessing game as text systems, on a row that holds more than one sense. First, speech is cut into frames and an image is cut into patches, and each piece becomes a vector, so everything sits in one row with the words. Then one piece is hidden, which can be a word, a sound frame or an image patch. The model guesses the hidden piece from the other pieces, including pieces from other senses, and the error nudges the weights.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 13
    }
   ],
   "type": "written",
   "topic": "training on several senses",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "How are multimodal systems trained?",
    "college": "How are multimodal systems trained?",
    "simple": "Describe how a system is trained on words, sounds and images together."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-9d06cbe7b0c26920",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "three-views",
   "prompt": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
   "answer": "Each word sits in its own stretch of time, and time runs from left to right, so “three” comes first and “puppies” comes last. A frame is one thin column of the spectrogram.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "type": "written",
   "topic": "words in the spectrogram",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
    "college": "In the spectrogram of “three cute puppies,” where does each word sit, and what is a frame?",
    "simple": "How are the words and the frames laid out in the spectrogram of the spoken phrase?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-35af90eb23ebc520",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "three-views",
   "prompt": "What does training do with the three views of “three cute puppies”?",
   "answer": "Training puts all three views into one row. The model then plays the hide-and-guess game on that row. One piece is hidden, and the model guesses it from the other pieces.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 14
    }
   ],
   "type": "written",
   "topic": "one row in training",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What does training do with the three views of “three cute puppies”?",
    "college": "What does training do with the three views of “three cute puppies”?",
    "simple": "How are the image, the spoken phrase and the text used in training?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-804280998e8db120",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-word",
   "prompt": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
   "answer": "All three words get a bet because many endings fit the words “three cute.” The text alone does not say which ending is the true one. So the model spreads its bets over the endings that fit.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "spread bets with text alone",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
    "college": "With only the words “three cute,” why do “kittens,” “puppies” and “babies” all get a bet?",
    "simple": "Why can the model not settle on one word after “three cute” when it has only text?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-1d590832af731620",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-word",
   "prompt": "In training example 1, where is the hidden piece in the row, and what comes before it?",
   "answer": "The hidden piece is the last word in the row. The image comes first, then the sound, then the words “three cute.” So the model has the image patches, the sound frames and the two earlier words as clues before it guesses.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 15
    }
   ],
   "type": "written",
   "topic": "clues before the hidden word",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "In training example 1, where is the hidden piece in the row, and what comes before it?",
    "college": "In training example 1, where is the hidden piece in the row, and what comes before it?",
    "simple": "What does the model already have in the row when it guesses the hidden word in training example 1?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-5365fa2263445020",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-frame",
   "prompt": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
   "answer": "It is like teaching the model to speak because the words are already given in the row, and the model has to produce their sound. The row is ordered as image, then words, then sound. The sound is predicted frame by frame, from left to right, and the frames to the right have not been heard yet.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "learning to speak",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
    "college": "Training example 2 is like teaching the model to speak a sentence it was given. Why?",
    "simple": "Why is predicting a sound frame like learning to speak a given sentence?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-23973d412129a920",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-frame",
   "prompt": "For a hidden sound frame, why are the words a stronger clue than the image?",
   "answer": "The words are a stronger clue because they say which sound should come next. Here that sound is the vowel in “pup.” The image only contains puppies, so it backs up the words. It is the weaker clue for a sound frame.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "words and image as clues for a frame",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "For a hidden sound frame, why are the words a stronger clue than the image?",
    "college": "For a hidden sound frame, why are the words a stronger clue than the image?",
    "simple": "Compare what the words and the image give the model when it predicts a sound frame."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-0275236d104f3320",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-frame",
   "prompt": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
   "answer": "Some systems predict a code for each frame. A code is one item from a set of discrete sound codes. This is the idea behind talking back, in which the model predicts the next code and a decoder turns the codes back into sound.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 16
    }
   ],
   "type": "written",
   "topic": "predicting a code",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
    "college": "Some systems do not predict the raw numbers of a sound frame. What do they predict, and which idea does that lead to?",
    "simple": "What do some systems predict in place of the numbers in a frame?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-8168f066b3de9020",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "Training example 3 is like teaching the model to draw what it was told. Why?",
   "answer": "It is like teaching the model to draw because the words and the sound come first in the row, and the image comes last. The model has been told “three cute puppies,” and it has to produce the image. The patches are predicted in reading order, and the patches that come later have not been drawn yet.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "learning to draw",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Training example 3 is like teaching the model to draw what it was told. Why?",
    "college": "Training example 3 is like teaching the model to draw what it was told. Why?",
    "simple": "Why is predicting an image patch like learning to draw from a description?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-0c035ea46b4f5c20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "What do the earlier patches tell the model about the hidden patch?",
   "answer": "The earlier patches tell the model what is around the hidden patch. The patches above it are background. The patches to the left contain two puppies, so the model has seen what a puppy in this image looks like.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "earlier patches",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What do the earlier patches tell the model about the hidden patch?",
    "college": "What do the earlier patches tell the model about the hidden patch?",
    "simple": "How do the patches already drawn help with the hidden patch?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-6017c14a7c350920",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
   "answer": "The model guesses the average colour because the two puppies already drawn are the only clue it has about colour. No clue in the words, the sound or the earlier patches said that the third puppy is dark. So the guess has the wrong colour, and the colour is the biggest error.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "why the average colour",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
    "college": "The model guesses a puppy ear in the average colour of the first two puppies. Why does it guess that colour?",
    "simple": "Why is the guessed patch in the average colour of the two puppies already drawn?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-990d6df7a3cd8520",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "train-patch",
   "prompt": "What is the similarity between training example 2 and training example 3, and what is the difference?",
   "answer": "The similarity is that in both, the hidden piece is not a word, and the model guesses it from earlier pieces of the same sense and from the other senses. In both, the error between the guess and the truth nudges the weights. The difference is the hidden piece and the order of the row. In example 2 a sound frame is hidden and the sound comes last. In example 3 an image patch is hidden and the image comes last.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 17
    }
   ],
   "type": "written",
   "topic": "examples 2 and 3",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What is the similarity between training example 2 and training example 3, and what is the difference?",
    "college": "What is the similarity between training example 2 and training example 3, and what is the difference?",
    "simple": "Compare predicting a sound frame with predicting an image patch."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-15fb9c8ffb8f6220",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "clue-table",
   "prompt": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
   "answer": "For a hidden word, the clue from the same sense is that the words “three cute” want a plural noun. For a hidden sound frame, it is that the voice and the formants (frequency regions with strong energy) carry on. For a hidden image patch, it is that the fur and the background carry on. Each of these says how the signal continues.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ],
   "type": "written",
   "topic": "clues from the same sense",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
    "college": "For a hidden word, a hidden sound frame and a hidden image patch, name the clue that comes from the same sense.",
    "simple": "What is the same-sense clue for each of the three kinds of hidden piece?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-f768293c034de120",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "clue-table",
   "prompt": "For a hidden image patch, what do the words give the model, and what does the sound give?",
   "answer": "The words give the model the word “three,” which says one more puppy must appear. The sound gives the same words, heard. Both are clues from other senses, so they say what the thing is.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 18
    }
   ],
   "type": "written",
   "topic": "clues for a hidden patch",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "For a hidden image patch, what do the words give the model, and what does the sound give?",
    "college": "For a hidden image patch, what do the words give the model, and what does the sound give?",
    "simple": "How do the words and the sound each help with a hidden image patch?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-65115229f5063220",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
   "answer": "The right order is (b), (c), (a). First, sound is compressed into discrete codes. Next, the model predicts the next code, exactly as it predicts the next word. Last, a decoder turns the codes back into a sound wave.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "order of talking back",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
    "college": "These steps let the model talk back, but they are out of order. (a) A decoder turns the codes back into a sound wave. (b) Sound is compressed into discrete codes. (c) The model predicts the next code. Put the steps in the right order.",
    "simple": "Put these steps for talking back in order. (a) The decoder makes a sound wave from the codes. (b) Sound becomes discrete codes. (c) The next code is predicted."
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-a347968ddea29a20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "Why is a sound code described as a new word in the vocabulary?",
   "answer": "A sound code is described as a new word because the model treats it the same way as a word. Each code is one discrete item, like a word in the vocabulary. The model predicts the next code exactly as it predicts the next word.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "codes as words",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "Why is a sound code described as a new word in the vocabulary?",
    "college": "Why is a sound code described as a new word in the vocabulary?",
    "simple": "In what way does a sound code work like a word?"
   },
   "priority": 1.0
  },
  {
   "id": "modern-writing-28bf05a8cbd37c20",
   "lectureId": "lecture20",
   "moduleId": "module3",
   "concept": "talking-back",
   "prompt": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
   "answer": "A shared currency means that everything becomes vectors in one row. Words, sound frames and image patches each become a vector. Because they are all vectors in the same row, a piece from one sense can be a clue for a piece from another sense.",
   "sources": [
    {
     "collection": "lecture20",
     "page": 19
    }
   ],
   "type": "written",
   "topic": "shared currency",
   "kind": "Generated practice",
   "image": "",
   "wordings": {
    "original": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
    "college": "What does a shared currency mean when an LLM is trained on words, sounds and images?",
    "simple": "Explain the shared currency that the three senses use."
   },
   "priority": 1.0
  }
 ],
 "summaries": {
  "lecture19": "Explain how speech and images become rows of vectors, how clues cross from one sense to another, and how a hidden word, sound frame or image patch each trains the same model.",
  "lecture21": "Explain what a duplex conversation system is, what the older relay of four systems loses, and how Moshi turns sound into tokens, listens and speaks on two streams, keeps its words sensible and is trained.",
  "lecture20": "Explain how speech and images become rows of vectors, how clues cross from one sense to another, and how a hidden word, sound frame or image patch each trains the same model."
 },
 "coverage": {
  "sourcePages": 342,
  "teachingPages": 236,
  "modulePages": {
   "module1": 155,
   "module2": 131,
   "module3": 56
  },
  "currentQuestions": 400,
  "distinctWritingPrompts": 244,
  "sourceReview": "Existing full-page extraction and media inventories are retained. New exam-review pages and critical diagrams were inspected for this rewrite. Original animations remain available rather than being inferred solely from static previews.",
  "lecture20Counted": true
 }
};
 const pack = window.LING285_MODERN;
 if (!pack || pack.module3Merged) return;
 for (const [key, value] of Object.entries(add)) {
  if (Array.isArray(value)) pack[key] = [...(pack[key] || []), ...value];
  else pack[key] = {...(pack[key] || {}), ...value};
 }
 // Lectures 17 and 18 stay in Module II and are also part of Module III. Their workspace entries are copied for
 // Module III under new ids, in the plain wording where one exists, so each module keeps its own practice record.
 const kept = new Set(['lecture17', 'lecture18']), plain = window.LING285_PLAIN || {};
 const copy = item => ({...JSON.parse(JSON.stringify(item)), id: item.id + '-m3', moduleId: 'module3'});
 const reword = (item, wording, fields) => { if (wording) for (const f of fields) if (wording[f] != null) item[f] = wording[f]; return item; };
 const fromModule2 = item => item.moduleId === 'module2';
 const extra = {qa: [], guides: [], asked: [], cards: [], contrasts: [], hard: [], connections: [], figures: [], questions: [], writing: []};
 for (const q of pack.qa) if (fromModule2(q) && kept.has(q.lectureId)) {
  const c = copy(q), w = q.kind === 'slides' ? plain.concepts?.[q.concept]?.['q' + q.id.split('-').pop()] : plain.connectionQs?.[q.id];
  if (w) { c.question = w.question; c.answer = [w.answer]; }
  extra.qa.push(c);
 }
 for (const g of pack.guides) if (fromModule2(g) && g.points.every(p => kept.has(p.collection))) extra.guides.push(copy(g));
 for (const a of pack.asked) if (fromModule2(a) && kept.has(a.collection)) extra.asked.push(reword({...copy(a), id: undefined}, plain.asked?.[a.concept], ['title', 'items']));
 for (const c of pack.cards) if (fromModule2(c) && kept.has(c.collection)) extra.cards.push(reword(copy(c), plain.cards?.[c.id], ['title', 'explain', 'outcome', 'interpret']));
 for (const h of pack.hard) if (fromModule2(h) && kept.has(h.collection)) extra.hard.push(reword(copy(h), plain.hard?.[h.id], ['title', 'paragraphs', 'question', 'answer']));
 for (const f of pack.figures) if (fromModule2(f) && kept.has(f.collection)) extra.figures.push(reword(copy(f), plain.figures?.[f.id], ['title', 'takeaway']));
 for (const c of pack.connections) if (fromModule2(c) && c.sources.every(s => kept.has(s.collection))) extra.connections.push(reword(copy(c), plain.connections?.[c.id], ['title', 'paragraphs', 'question', 'answer']));
 for (const c of pack.contrasts) if (fromModule2(c) && kept.has(c.collection)) {
  const k = copy(c), w = plain.contrasts?.[c.id];
  if (w) { k.title = w.title; k.paragraphs = w.paragraphs; if (w.left) k.left = {...k.left, text: w.left.text}; if (w.right) k.right = {...k.right, text: w.right.text}; }
  extra.contrasts.push(k);
 }
 for (const q of pack.questions) if (fromModule2(q) && kept.has(q.lectureId)) extra.questions.push({...copy(q), bankKey: q.bankKey + '-m3'});
 for (const w of pack.writing) if (fromModule2(w) && kept.has(w.lectureId)) extra.writing.push(copy(w));
 // Kept lectures come first in each Module III list, then the Lecture 19 entries added above.
 for (const [key, items] of Object.entries(extra)) pack[key] = [...pack[key].filter(x => x.moduleId !== 'module3'), ...items, ...pack[key].filter(x => x.moduleId === 'module3')];
 pack.module3Merged = true;
})();
