/* His review questions, shown under the notes of the slide each one belongs to.

   Written by authoring/module3/review_on_slides.py. The questions are from his Final Review sheet
   (December 2, 2026), checked against its answer key, and from the Final review lab of November 30
   with its TA answer key. Each
   question stays closed until it is opened, so the notes can be read first. Nothing is stored. */
(() => {
  'use strict';
  if (window.LING285_REVIEW_QUESTIONS) return;
  const items = [
 {
  "id": "final-1",
  "source": "Final Review 1",
  "kind": "His Final Review sheet",
  "q": "Name a word that begins with an alveolar nasal.",
  "a": [
   "A word that begins with an alveolar nasal is \"nose.\" This is because the alveolar nasal is the sound n. It is alveolar because the tongue tip closes at the alveolar ridge, which is just behind the upper teeth. It is nasal because the velum is lowered, so the air goes out through the nose. Other words are \"no,\" \"neck\" and \"night.\""
  ],
  "places": [
   "lecture01-p010",
   "lecture02-p005",
   "final-review-p001"
  ]
 },
 {
  "id": "final-2",
  "source": "Final Review 2",
  "kind": "His Final Review sheet",
  "q": "Name a word that begins with a voiced velar stop.",
  "a": [
   "A word that begins with a voiced velar stop is \"goat.\" This is because the voiced velar stop is the sound g. It is velar because the back of the tongue is raised to the velum. It is a stop because the air is blocked completely and then released. It is voiced because the vocal folds vibrate. Its voiceless partner is k. Another word is \"go.\""
  ],
  "places": [
   "lecture01-p010",
   "lecture02-p005",
   "final-review-p001"
  ]
 },
 {
  "id": "final-3",
  "source": "Final Review 3",
  "kind": "His Final Review sheet",
  "q": "Name a word that begins with a postalveolar voiceless fricative.",
  "a": [
   "A word that begins with a postalveolar voiceless fricative is \"ship.\" This is because the postalveolar voiceless fricative is the sound sh. It is postalveolar because the tongue is just behind the alveolar ridge. It is a fricative because the air is forced through a narrow gap, which makes noise. It is voiceless because the vocal folds do not vibrate. Other words are \"shoe\" and \"she.\""
  ],
  "places": [
   "lecture01-p009",
   "lecture02-p004",
   "final-review-p001"
  ]
 },
 {
  "id": "final-4",
  "source": "Final Review 4",
  "kind": "His Final Review sheet",
  "q": "Name a word with one vowel whose vowel is the one in the image.",
  "a": [
   "A word with this vowel is \"dune.\" Other words are \"moon\" and \"zoom.\" This is because the image is the vowel in \"dune,\" which is a high back vowel. The tongue is high in the mouth and pulled toward the back, and there is open space in the front of the mouth.",
   "Vowels are distinguished by tongue height and by tongue frontness. If the tongue is high and at the front, the vowel is the one in \"dean.\" If the tongue is low and at the back, the vowel is the one in \"don.\" This image is the same one that the review lab labels as \"dune.\""
  ],
  "img": "assets/final-review/q04-mri.png",
  "alt": "A side view of the head from an MRI scan during a vowel. The tongue is bunched toward the back of the mouth, with open space in front of it.",
  "places": [
   "lecture07-p010",
   "lecture05-06-p012",
   "lecture12-p016",
   "final-review-p001"
  ]
 },
 {
  "id": "final-5",
  "source": "Final Review 5",
  "kind": "His Final Review sheet",
  "q": "What is a vibration mode?",
  "a": [
   "A vibration mode is one way that a system can vibrate, in which every part moves at the same frequency. Each mode has its own pattern of motion and its own frequency. A system with several masses has several modes. A system with N masses has N modes. In one mode the masses move together, and in another mode they move against each other."
  ],
  "places": [
   "lecture11-p004",
   "lecture11-p006",
   "final-review-p001"
  ]
 },
 {
  "id": "final-6",
  "source": "Final Review 6",
  "kind": "His Final Review sheet",
  "q": "Why do vibration modes have different frequencies, and which modes have higher frequencies?",
  "a": [
   "Vibration modes have different frequencies because the masses move differently in each mode, so the springs are stretched by different amounts.",
   "The modes in which the masses move against each other have the higher frequencies. This is because, when neighboring masses move in opposite directions, the springs between them are stretched and compressed more. So more stiffness is working, and more stiffness makes the system vibrate faster. In the lowest mode the masses all move together, so the springs between them are hardly stretched, and the frequency is lowest.",
   "Another way to say this is that each mode has its own effective stiffness. A higher mode has a higher effective stiffness, so it has a higher frequency. In the figure for question 7, the higher modes have more places where the string is stretched a great deal, which are the places where it crosses its rest position."
  ],
  "places": [
   "lecture11-p006",
   "lecture11-p007",
   "final-review-p001"
  ]
 },
 {
  "id": "final-7",
  "source": "Final Review 7",
  "kind": "His Final Review sheet",
  "q": "The coming questions refer to the figure. At which point in the figure would raising mass lower all mode frequencies?",
  "a": [
   "Raising the mass at point A would lower all three mode frequencies. This is because point A moves in all three modes. A heavier piece is harder to move, so a mode vibrates more slowly when the added mass is at a place that moves.",
   "Point B does not move in Mode 3, and point C does not move in Mode 2. Added mass at a point that does not move has no effect on that mode. So only point A lowers all three."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture12-p009",
   "final-review-p001"
  ]
 },
 {
  "id": "final-8",
  "source": "Final Review 8",
  "kind": "His Final Review sheet",
  "q": "Is there a point at which raising stiffness raises all mode frequencies?",
  "a": [
   "No. None of the three marked points does this. This is because added stiffness matters most where the string does not move, which is where the string acts like a spring. Point C does not move in Mode 2 only, point B does not move in Mode 3 only, and point A moves in all three modes. So no marked point acts like a spring in all three modes.",
   "The only places that never move in any mode are the two fixed ends. Stiffness added there raises every mode.",
   "There is one more thing to know. Where the string is stretched a little, added stiffness raises the frequency a little. Point B is never at the top of a bump, so stiffness at point B raises Mode 3 the most and Modes 1 and 2 only a little."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture12-p009",
   "final-review-p001"
  ]
 },
 {
  "id": "final-9",
  "source": "Final Review 9",
  "kind": "His Final Review sheet",
  "q": "If I raise the mass at point B, what will happen to all 3 mode frequencies?",
  "a": [
   "The frequencies of Mode 1 and Mode 2 go down, and the frequency of Mode 3 stays the same. This is because point B moves in Mode 1 and in Mode 2. A heavier piece is harder to move, so those two modes vibrate more slowly. In Mode 3, point B does not move. A mass that does not move has no effect on the frequency, so Mode 3 stays the same."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture13-p002",
   "final-review-p001"
  ]
 },
 {
  "id": "final-10",
  "source": "Final Review 10",
  "kind": "His Final Review sheet",
  "q": "Draw the harmonics of this string as a spectrum.",
  "a": [
   "The spectrum has three evenly spaced spikes, one for each mode. Frequency goes along the horizontal axis, and amplitude (strength) goes up the vertical axis. The spikes are at 1, 2 and 3 times the frequency of Mode 1. This is because a string fixed at both ends has its modes at whole-number multiples of Mode 1. Mode 2 fits two half-waves into the string, so it vibrates twice as fast, and Mode 3 fits three, so it vibrates three times as fast. If Mode 1 is at 150 Hz, the spikes are at 150, 300 and 450 Hz."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "aimg": "assets/final-review/key-q10-spectrum.png",
  "aalt": "The spectrum from the answer key. Amplitude is on the vertical axis and frequency in Hz is on the horizontal axis. There are three spikes of the same height, for Mode 1 at 150, Mode 2 at 300 and Mode 3 at 450.",
  "places": [
   "lecture11-p008",
   "lecture13-p005",
   "final-review-p001"
  ]
 },
 {
  "id": "final-11",
  "source": "Final Review 11",
  "kind": "His Final Review sheet",
  "q": "Imagine I raise the mass at point C. Draw a spectrogram of the evolving 3 frequencies.",
  "a": [
   "The spectrogram has three lines. Time runs along the horizontal axis, and frequency runs up the vertical axis. The lowest line is Mode 1, the middle line is Mode 2, and the highest line is Mode 3.",
   "As the mass at point C is raised, the line for Mode 1 goes down and the line for Mode 3 goes down. The line for Mode 2 stays flat. This is because point C moves in Mode 1 and in Mode 3, so the added mass makes those modes vibrate more slowly. Point C does not move in Mode 2, so the added mass has no effect on Mode 2."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "aimg": "assets/final-review/key-q11-spectrogram.png",
  "aalt": "The spectrogram from the answer key. Frequency is on the vertical axis and time is on the horizontal axis. The lines for Mode 1 and Mode 3 are flat and then slope down. The line for Mode 2 stays flat.",
  "places": [
   "lecture12-p011",
   "lecture13-p023",
   "final-review-p001"
  ]
 },
 {
  "id": "final-12",
  "source": "Final Review 12",
  "kind": "His Final Review sheet",
  "q": "Describe the SGD algorithm in words.",
  "a": [
   "SGD (stochastic gradient descent) starts with a random guess. It checks which direction makes the guess less wrong, and by how much. It takes a small step in that direction, and then it repeats.",
   "For estimating the average of a list of numbers, the steps are these. We pick a random estimate. We pick a random data point and calculate the loss, which is the difference between the estimate and that data point. We subtract a small fraction of the loss from the estimate, and that fraction is the learning rate. This gives a new estimate that is a little better. We repeat this with new random data points, and the estimate gets closer and closer to the real answer.",
   "The name gives the three parts. Stochastic means that a data point is picked at random. Gradient is the difference between the current guess and that data point. Descent is the update, in which a portion of that difference is taken away from the guess, and that portion is the learning rate."
  ],
  "places": [
   "lecture02-p017",
   "lecture03-p015",
   "final-review-p001",
   "final-review-lab-p008"
  ]
 },
 {
  "id": "final-13",
  "source": "Final Review 13",
  "kind": "His Final Review sheet",
  "q": "The steps involved in SGD have been scrambled up. Write the steps into the proper order using numbers 1 to 7. The steps as listed are (1) calculate the loss from the first estimate and the first data point, (2) pick a new random number from the dataset, (3) pick an estimate of the average, (4) repeat, (5) subtract a percentage of the loss from the estimate to get a new estimate, (6) calculate the loss from the new estimate and the new data point, (7) pick a random number from the dataset.",
  "a": [
   "The proper order of the listed steps is 3, 7, 1, 5, 2, 6, 4.",
   "First, pick an estimate of the average. Second, pick a random number from the dataset. Third, calculate the loss, which is the estimate minus that number. Fourth, subtract a percentage of the loss from the estimate to get a new estimate. That percentage is the learning rate. Fifth, pick a new random number from the dataset. Sixth, calculate the loss again, using the new estimate and the new number. Seventh, repeat.",
   "So the numbers to write in the right-hand column, going down the table, are 3, 5, 1, 7, 4, 6, 2."
  ],
  "places": [
   "lecture03-p015",
   "lecture02-p017",
   "final-review-p002",
   "final-review-lab-p008"
  ]
 },
 {
  "id": "final-14",
  "source": "Final Review 14",
  "kind": "His Final Review sheet",
  "q": "Rewrite the code for this NN, where you add 2 more layers to the end of this NN. The first has 7 neurons, and the second has 10.",
  "a": [
   "The new code is nn.Sequential with five lines, which are nn.Linear(3, 4), nn.Linear(4, 2), nn.Linear(2, 3), nn.Linear(3, 7) and nn.Linear(7, 10).",
   "The first three lines stay the same. The first new line is nn.Linear(3, 7), because the old last layer gives out 3 numbers and the new layer has 7 neurons. The second new line is nn.Linear(7, 10), because that layer takes in the 7 numbers and has 10 neurons. This works because every layer takes in exactly as many numbers as the layer before it gives out.",
   "The last layer has 10 outputs. So a network with random weights that only guesses would be right about 1 time in 10."
  ],
  "img": "assets/final-review/q14-code.png",
  "alt": "Code for a network. It reads net, nn.Sequential, with three lines inside, nn.Linear(3,4), nn.Linear(4,2) and nn.Linear(2,3).",
  "places": [
   "lecture14-p025",
   "final-review-p002"
  ]
 },
 {
  "id": "final-15",
  "source": "Final Review 15",
  "kind": "His Final Review sheet",
  "q": "What is an agentic system such as the one in the figure composed of?",
  "a": [
   "An agentic system is composed of multiple LLMs organized in a pipeline. It is a graph of LLMs, each with its own job, connected so that the output of one becomes the input of the next. In this one, the first LLM writes an outline, the second writes a draft, the third is a critic, the fourth revises the draft, and a final LLM produces the final version. There is a loop between the critic and the LLM that revises."
  ],
  "img": "assets/final-review/q15-agentic.png",
  "alt": "An agentic system drawn as a graph of LLMs. From top to bottom the boxes are Outline LLM, Write LLM, Critic LLM, Revise LLM and Final LLM, with a loop between the critic and the revise step.",
  "places": [
   "lecture17-p004",
   "lecture18-p002",
   "final-review-p002",
   "final-review-lab-p012"
  ]
 },
 {
  "id": "final-16",
  "source": "Final Review 16",
  "kind": "His Final Review sheet",
  "q": "What does the loop do, and what does it prevent that was very common in the earlier LLMs?",
  "a": [
   "The loop sends the draft back and forth between the critic LLM and the LLM that revises it. The critic looks for errors, the draft is revised, and the critic checks it again. This goes on until the critic is satisfied or a limit is reached. So errors get caught and fixed, and they are not presented in the answer.",
   "The loop prevents hallucination, which was very common in the earlier LLMs. A hallucination is an answer that sounds right but is made up, such as a reference that does not exist."
  ],
  "img": "assets/final-review/q15-agentic.png",
  "alt": "An agentic system drawn as a graph of LLMs, with a loop between the Critic LLM and the Revise LLM.",
  "places": [
   "lecture17-p004",
   "lecture18-p002",
   "final-review-p002",
   "final-review-lab-p012"
  ]
 },
 {
  "id": "final-17",
  "source": "Final Review 17",
  "kind": "His Final Review sheet",
  "q": "How are GPT systems for text trained?",
  "a": [
   "GPT systems for text are trained by hiding a word and making the model guess it. The model reads the words before the gap and gives a probability to each word that could come next. Then the true word is revealed. The weights are changed a little, with backpropagation and SGD, so that the true word gets a higher probability the next time. The model starts with random weights, and this is repeated a very great number of times, until it predicts the next word as well as a speaker of the language does.",
   "This is called next-token prediction. It is the cloze task, in which a word is left out and has to be filled in, done for the next word."
  ],
  "places": [
   "lecture19-p009",
   "lecture20-p009",
   "final-review-p002"
  ]
 },
 {
  "id": "final-18",
  "source": "Final Review 18",
  "kind": "His Final Review sheet",
  "q": "How are multimodal systems trained?",
  "a": [
   "Multimodal systems are trained with the same guessing game, on a sequence that holds more than one modality. First, speech is cut into frames and an image is cut into patches, and each piece becomes a vector, so everything sits in one sequence with the words.",
   "Then one piece is hidden, and the model predicts it from all the other vectors. The same data can be used in three ways. The hidden piece can be the next word, the next frame of speech, or the next image patch. The error is used to change the weights. So the weights come to hold how words, sounds and images relate to each other, and not only how each one works by itself.",
   "Speech is turned into vectors by a neural encoder. The three modalities are trained jointly, which means together in one model, and this is how the model learns to associate text, speech and images."
  ],
  "places": [
   "lecture19-p018",
   "lecture20-p018",
   "lecture19-p013",
   "lecture20-p013",
   "final-review-p002"
  ]
 },
 {
  "id": "final-19",
  "source": "Final Review 19",
  "kind": "His Final Review sheet",
  "q": "What is the point of LLMs, and why did we use a syllable structure example to illustrate the working of LLMs?",
  "a": [
   "The point of LLMs is to learn the regularity of sequences. An LLM learns which pieces of a sequence go with which other pieces, and it learns this by predicting the next piece and changing its weights when it is wrong. The same design works for words, speech, images and proteins.",
   "The syllable structure example was used because it is a sequence that is simple enough to train on. English has only about 26 letters, and which letters can follow which is well known. So a very small LLM can learn it within a few minutes. Training an LLM on language, speech or images takes weeks and a great deal of money, energy and water. The small LLM starts by producing letter strings that do not look like English, and it ends by producing strings that could be English words. So it learned English syllable structure only from guessing the next letter.",
   "Syllable structure is which sound patterns are allowed in a language and which are not. Its relationships are short-range, or local, which means that a sound depends mostly on the sounds right next to it. Multilingual models are sensitive to which sequences are allowed in each language."
  ],
  "places": [
   "lecture17-p007",
   "lecture18-p007",
   "lecture19-p008",
   "lecture20-p008",
   "final-review-p002"
  ]
 },
 {
  "id": "final-20",
  "source": "Final Review 20",
  "kind": "His Final Review sheet",
  "q": "Which of these 4 could be the probability distribution decision of a neural network? (a) [.7, .1, .1, .1], (b) [0, .5, 0, .6], (c) [0, 0, .5, -.5], (d) [.3, .3, .4, .5].",
  "a": [
   "Only (a) could be the decision. This is because the numbers in a probability distribution have to be between 0 and 1, and they have to add up to 1. List (a) has numbers between 0 and 1 that add up to 1. List (b) adds up to 1.1. List (c) has a negative number. List (d) adds up to 1.5."
  ],
  "places": [
   "lecture03-p009",
   "lecture09-p010",
   "final-review-p002"
  ]
 },
 {
  "id": "final-21",
  "source": "Final Review 21",
  "kind": "His Final Review sheet",
  "q": "Can you describe how dynamic programming works in terms of the size of problems, and problems containing other problems?",
  "a": [
   "Dynamic programming breaks a big problem into smaller problems, and it keeps breaking those down until the problems are small enough to solve easily. The big problem contains the smaller problems. So the smallest problems are solved first. Their answers are then used to solve the larger problems that contain them, and this goes on until the largest problem, which is the original one, is solved. Each answer is worked out once and then reused."
  ],
  "places": [
   "lecture04-p007",
   "lecture04-p012",
   "final-review-p003"
  ]
 },
 {
  "id": "final-22",
  "source": "Final Review 22",
  "kind": "His Final Review sheet",
  "q": "Why is Dynamic Programming useful for NN training?",
  "a": [
   "Dynamic programming is useful for training a neural network because it makes backpropagation possible. Backpropagation has to work out how much each weight contributed to the error. This is a small problem for the weights in the last layer, because they affect the output directly. It is a big problem for the weights in the earlier layers, because they affect every layer after them.",
   "The big problem contains the small problem. So backpropagation starts at the end, solves the small problem for the last layer, and reuses that answer to work backward through the earlier layers. Without this, the same calculations would have to be done again for every weight."
  ],
  "places": [
   "lecture15-p008",
   "final-review-p003"
  ]
 },
 {
  "id": "final-23",
  "source": "Final Review 23",
  "kind": "His Final Review sheet",
  "q": "Imagine a Stochastic Gradient Algorithm (SGD) with a very low learning rate and a springy system (with no mass) with a low stiffness. (a) Describe how the estimate of SGD and the equilibrium position for the spring system evolve with time. (b) How would the evolution in time differ, if the learning rate and stiffness increased? For SGD, ignore accuracy and oscillation for this question.",
  "a": [
   "Part (a). Both move toward their goal slowly. With a low learning rate, the SGD estimate takes only a small correction toward the average each time, so it takes many steps to get there. With a low stiffness, the spring pulls only weakly, so it moves back to its equilibrium position slowly.",
   "Part (b). Both would get there faster. A higher learning rate makes bigger corrections toward the average, so the estimate arrives in fewer steps. A stiffer spring pulls harder, so it returns to equilibrium more quickly.",
   "The stiffness of the spring plays the same role as the learning rate in SGD. Both systems are drawn toward an equilibrium point, which is the rest position for the spring and the average for SGD."
  ],
  "places": [
   "lecture07-p015",
   "lecture02-p018",
   "final-review-p003"
  ]
 },
 {
  "id": "final-24",
  "source": "Final Review 24",
  "kind": "His Final Review sheet",
  "q": "Imagine that the decision made by a neural network is [.4, .1, .1, .3, .1], but the true category is the one in the last position. Using Python list notation, how do we express to the neural network in a probability distribution format what the true answer is?",
  "a": [
   "The true answer is [0, 0, 0, 0, 1]. This is because the true category gets all of the probability, which is 1, and the other four categories get 0. The 1 goes in the last position because that is where the true category is."
  ],
  "places": [
   "lecture10-p012",
   "lecture15-p006",
   "final-review-p003"
  ]
 },
 {
  "id": "final-25",
  "source": "Final Review 25",
  "kind": "His Final Review sheet",
  "q": "If Mode 1’s frequency is 200 Hz, draw the spectrum (not waveform, not spectrogram) for this string (just the first 3 modes), if we have not changed the mass or spring at any point.",
  "a": [
   "The spectrum has three evenly spaced spikes at 200, 400 and 600 Hz. Frequency goes along the horizontal axis, and amplitude (strength) goes up the vertical axis. This is because a string fixed at both ends has its modes at whole-number multiples of Mode 1. So Mode 2 is 2 times 200 Hz, which is 400 Hz, and Mode 3 is 3 times 200 Hz, which is 600 Hz. It is a spectrum because it gives the frequencies at one moment, with no time axis."
  ],
  "img": "assets/final-review/q07-string-modes.png",
  "alt": "Modes 1, 2 and 3 of a string fixed at both ends, with three marked points. Point A is about one sixth of the way along, point B is one third of the way along, and point C is in the middle.",
  "aimg": "assets/final-review/key-q25-spectrum.png",
  "aalt": "The spectrum from the answer key for a fixed-fixed system. There are three spikes of the same height, for Mode 1 at 200 Hz, Mode 2 at 400 Hz and Mode 3 at 600 Hz.",
  "places": [
   "lecture11-p008",
   "lecture13-p004",
   "final-review-p003"
  ]
 },
 {
  "id": "final-26",
  "source": "Final Review 26",
  "kind": "His Final Review sheet",
  "q": "If I squeeze a tube with air vibrating in it at a particular location, does the stiffness increase or decrease? And does the effective mass increase or decrease?",
  "a": [
   "Both increase. Squeezing the tube at one location makes a constriction (a narrowing) there, and a constriction adds both stiffness and effective mass at that location.",
   "Which one matters depends on what the air is doing there in each mode. Where the air is mostly moving back and forth, the added mass matters, and the frequency of that mode goes down. Where the air is mostly being compressed and stretched, the added stiffness matters, and the frequency of that mode goes up."
  ],
  "places": [
   "lecture14-p009",
   "lecture13-p013",
   "final-review-p004"
  ]
 },
 {
  "id": "final-27",
  "source": "Final Review 27",
  "kind": "His Final Review sheet",
  "q": "What is a Duplex Conversation System?",
  "a": [
   "A duplex conversation system is a voice assistant in which both directions are open all the time, so it can hear and speak at the same time. This is called full-duplex, and a telephone works this way. In half-duplex, which is how a walkie-talkie works, one person speaks and the other person speaks later.",
   "People talk in full-duplex. A listener nods or says \"mm-hm\" while the other person is still talking, and the next speaker starts before the first speaker has finished. Moshi is a duplex conversation system because the speech going in, the speech going out and the thinking in text all happen at the same time. It keeps two streams running on one clock, one for what it hears and one for what it says, and silence is tokens too. So there is never a moment when it is not listening, and never a moment when it is not producing something."
  ],
  "places": [
   "lecture21-p004",
   "lecture21-p012",
   "final-review-p004"
  ]
 },
 {
  "id": "final-28",
  "source": "Final Review 28",
  "kind": "His Final Review sheet",
  "q": "Name some of the difficulties involved in constructing an LLM for duplex conversation.",
  "a": [
   "The first difficulty is overlap. In a real conversation the speech of two people happens at the same time, so the system has to hear and produce speech at the same time.",
   "The second difficulty is speed. The gap between turns is only about one fifth of a second, so the system has to respond that fast, and an LLM has to do a very large number of inner products in that time. A relay of four systems, where each one waits for the one before it, ends up with a gap of a second or more.",
   "The third difficulty is that sound does not come as tokens. Speech is 24,000 numbers every second, it is continuous, and it varies a great deal from person to person. So it has to be compressed into a small number of tokens, which is what Mimi does.",
   "The fourth difficulty is keeping the words sensible. The system has to learn the correspondence between a few text tokens and about 100 sound tokens per second, which is what the inner monologue is for.",
   "The fifth difficulty is timing. When to speak, when to stay silent and when to say \"mm-hm\" cannot be written as rules, so the system has to learn them from a very large amount of real conversation.",
   "There are more difficulties. The system has to interpret what the person is saying, and how they are saying it, before it speaks. A word can last a different number of speech frames each time, so the words and the frames do not line up in a fixed way. The system also has to know when it can interrupt."
  ],
  "places": [
   "lecture21-p008",
   "lecture21-p003",
   "final-review-p004"
  ]
 },
 {
  "id": "final-29",
  "source": "Final Review 29",
  "kind": "His Final Review sheet",
  "q": "Scalars are single numbers and vectors are a list of numbers. For each of (a) a single neuron, (b) a whole neural network with many layers and many neurons in input and output layers, and (c) a whole LLM, what are the inputs and outputs in terms of scalars, vectors, and multiple vectors?",
  "a": [
   "(a) A single neuron takes in a vector and gives out a scalar. It multiplies each input by its weight and adds the results, which gives one number.",
   "(b) A whole neural network takes in a vector and gives out a vector. The input is one list of numbers, and the output is a list of numbers too, with one number for each possible decision.",
   "(c) A whole LLM takes in multiple vectors and gives out a vector. The input is a sequence of vectors, one for each word or other piece. The output is one vector, which is the prediction of the next piece, with a probability for each possibility."
  ],
  "places": [
   "lecture17-p005",
   "lecture18-p002",
   "final-review-p004"
  ]
 },
 {
  "id": "final-30",
  "source": "Final Review 30",
  "kind": "His Final Review sheet",
  "q": "In a vowel like in the word zoom all formants drop. Why?",
  "a": [
   "All formants drop because the lips are rounded for the vowel in \"zoom,\" which is the vowel in \"dune.\" Rounding makes a constriction at the lips, which is point D in the figure. The lips are the open end of the vocal tract, which is the free end. At the lips the air is mostly moving back and forth in Mode 1 and in Mode 2.",
   "A constriction adds mass and stiffness. Where the air is moving, the added mass is what matters. The heavier air is harder to move, so it vibrates more slowly. So F1 goes down and F2 goes down."
  ],
  "img": "assets/final-review/q30-vocal-tract.png",
  "alt": "Mode 1 and Mode 2 of the air in the vocal tract, which is closed at the glottis and open at the lips. Each part of the tract is marked as air mostly moving back and forth or air mostly squeezed and stretched. In the review lab the four marked places are named A (near the glottis), B (one third), C (two thirds) and D (the lips).",
  "places": [
   "lecture14-p011",
   "lecture13-p016",
   "lecture12-p019",
   "final-review-p004"
  ]
 },
 {
  "id": "final-31",
  "source": "Final Review 31",
  "kind": "His Final Review sheet",
  "q": "In a vowel like in the word free F1 goes down and F2 goes up. What would have to be true about air motion vs. stretching and compressing in the area where the vocal tract is constricted?",
  "a": [
   "In the area of the constriction, the air must be mostly moving back and forth in Mode 1, and mostly being squeezed and stretched in Mode 2.",
   "This is because a constriction adds both mass and stiffness. F1 went down, so in Mode 1 the added mass is what mattered, and mass only matters where the air is moving. F2 went up, so in Mode 2 the added stiffness is what mattered, and stiffness only matters where the air is being squeezed and stretched.",
   "The vowel in \"free\" is the vowel in \"dean.\" Its constriction is two thirds of the way from the glottis to the lips, which is point C in the figure, and the figure has exactly this pattern at that place."
  ],
  "img": "assets/final-review/q30-vocal-tract.png",
  "alt": "Mode 1 and Mode 2 of the air in the vocal tract, which is closed at the glottis and open at the lips. Each part of the tract is marked as air mostly moving back and forth or air mostly squeezed and stretched. In the review lab the four marked places are named A (near the glottis), B (one third), C (two thirds) and D (the lips).",
  "places": [
   "lecture14-p012",
   "lecture13-p017",
   "lecture12-p020",
   "final-review-p004"
  ]
 },
 {
  "id": "final-32",
  "source": "Final Review 32",
  "kind": "His Final Review sheet",
  "q": "How many modes does a 7-mass system have? And which of the modes will have the lowest frequency?",
  "a": [
   "A 7-mass system has seven modes. This is because a system with N masses has N modes.",
   "Mode 1 has the lowest frequency. This is because in Mode 1 all the masses move in the same direction at the same time. So the springs between them are hardly stretched, the least stiffness is working, and the system vibrates most slowly."
  ],
  "places": [
   "lecture11-p007",
   "final-review-p004"
  ]
 },
 {
  "id": "final-33",
  "source": "Final Review 33",
  "kind": "His Final Review sheet",
  "q": "What is a string, in terms of masses and springs?",
  "a": [
   "A string is an infinite number of masses and springs. This is because every small piece of a string has mass, and every small piece stretches the way a spring does. So a string vibrates in modes the same way a chain of masses does, only with infinitely many masses and springs."
  ],
  "places": [
   "lecture11-p008",
   "lecture11-p007",
   "final-review-p005"
  ]
 },
 {
  "id": "lab-1",
  "source": "Review lab 1",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "What are the 3 elements to the consonant system?",
  "a": [
   "The three elements are voice, place of articulation and manner of articulation. Voice is either voiced or voiceless. Place of articulation is labial, dental, alveolar, postalveolar or velar. Manner of articulation is oral stop, fricative or nasal stop."
  ],
  "places": [
   "lecture02-p006",
   "lecture01-p010",
   "final-review-lab-p001"
  ]
 },
 {
  "id": "lab-2",
  "source": "Review lab 2",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "Given the features of each consonant, identify which consonant it is. (a) Voiced or voiceless, velar, stop. (b) Voiceless, postalveolar, fricative. (c) Voiced or voiceless, dental, fricative.",
  "a": [
   "(a) The velar stops are g and k. The g is voiced, and the k is voiceless.",
   "(b) The voiceless postalveolar fricative is sh.",
   "(c) The dental fricatives are the two th sounds. The th in \"that\" is voiced, and the th in \"thing\" is voiceless."
  ],
  "places": [
   "lecture02-p006",
   "lecture01-p009",
   "lecture01-p010",
   "final-review-lab-p001"
  ]
 },
 {
  "id": "lab-3",
  "source": "Review lab 3",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "What are the 2 elements to the vowel system?",
  "a": [
   "The two elements are height and frontness. Height is high, low or central. Frontness is front, back or central."
  ],
  "places": [
   "lecture05-06-p012",
   "lecture07-p010",
   "final-review-lab-p001"
  ]
 },
 {
  "id": "lab-4",
  "source": "Review lab 4",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "Define each vowel in terms of height and frontness, for dean, dan, don, dune and done.",
  "a": [
   "The vowel in \"dean\" is high and front. The vowel in \"dan\" is low and front. The vowel in \"don\" is low and back. The vowel in \"dune\" is high and back. The vowel in \"done\" is central in height and central in frontness."
  ],
  "places": [
   "lecture05-06-p012",
   "lecture07-p010",
   "lecture12-p016",
   "final-review-lab-p002"
  ]
 },
 {
  "id": "lab-5",
  "source": "Review lab 5",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "Compare the three MRIs. Which one is dean, which one is don, and which one is dune?",
  "a": [
   "Image (a) is \"dean,\" image (b) is \"don,\" and image (c) is \"dune.\" In (a) the tongue is high and at the front, which is the high front vowel. In (b) the tongue is low and at the back, which is the low back vowel. In (c) the tongue is high and at the back, which is the high back vowel."
  ],
  "img": "assets/final-review/lab-mri-vowels.png",
  "alt": "Three side views of the head from MRI scans, labelled (a), (b) and (c), each made during a different vowel.",
  "places": [
   "lecture07-p010",
   "lecture12-p016",
   "lecture05-06-p012",
   "final-review-lab-p002"
  ]
 },
 {
  "id": "lab-6",
  "source": "Review lab 6",
  "kind": "Final review lab · Part 1 · Phonetics",
  "q": "Identify the \"f\" in \"family,\" the \"k\" in \"cat,\" the \"th\" in \"thing,\" and the \"m\" in \"mean.\"",
  "a": [
   "Image (a) is f, image (b) is k, image (c) is th, and image (d) is m. The f is made with the lower lip against the upper teeth. The k is made with the back of the tongue raised to the velum. The th is made with the tongue tip at the teeth. The m is made with the lips closed and the velum lowered, so the air goes out through the nose."
  ],
  "img": "assets/final-review/lab-mri-consonants.png",
  "alt": "Four side views of the head from MRI scans, labelled (a), (b), (c) and (d), each made during a different consonant.",
  "places": [
   "lecture01-p002",
   "lecture02-p003",
   "lecture01-p010",
   "final-review-lab-p002"
  ]
 },
 {
  "id": "lab-7",
  "source": "Review lab 7",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "On a vibrating string, how does adding mass or adding stiffness at one point change the frequency of a mode?",
  "a": [
   "It depends on what that point is doing in that mode. Along the string, points where the motion is greatest alternate with points where the stretching and compression is greatest.",
   "Where the motion is greatest, the point acts like a mass, and raising the mass lowers the frequency the most. Where there is some motion, raising the mass lowers the frequency a little. Where there is no motion, raising the mass has no effect.",
   "Where the stretching is greatest, the point acts like a spring, and raising the stiffness raises the frequency the most. Where the stretching is in between, raising the stiffness raises the frequency a little. Where there is no stretching, raising the stiffness has no effect."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p009",
   "lecture13-p002",
   "final-review-lab-p003"
  ]
 },
 {
  "id": "lab-8",
  "source": "Review lab 8",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "In Mode 1, what does each of the points A, B and C behave like? How are they different from each other?",
  "a": [
   "In Mode 1 all three points behave like a mass, because all three are moving up and down. They differ in how much they move. Point C moves the most, point B moves less, and point A moves the least."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p009",
   "lecture12-p011",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-9",
  "source": "Review lab 9",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "In Mode 2, what does each of the points A, B and C behave like? How are they different from each other?",
  "a": [
   "In Mode 2, points A and B behave like a mass, and they move up and down by a similar amount. Point C does not move, so it behaves like a spring."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p009",
   "lecture12-p011",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-10",
  "source": "Review lab 10",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "In Mode 3, what does each of the points A, B and C behave like? How are they different from each other?",
  "a": [
   "In Mode 3, points A and C behave like a mass, and they move up and down by a similar amount. Point B does not move, so it behaves like a spring."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p009",
   "lecture12-p011",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-11",
  "source": "Review lab 11",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "If we increase mass only at point A, what will happen to the frequency of each of the 3 modes and why?",
  "a": [
   "The frequency goes down for all three modes, by different amounts. It goes down the most in Mode 3, then in Mode 2, and the least in Mode 1. This is because point A moves in all three modes, and it moves the most in Mode 3 and the least in Mode 1. The more a point moves, the more the added mass lowers the frequency."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture13-p002",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-12",
  "source": "Review lab 12",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "If we increase mass only at point B, what will happen to the frequency of each of the 3 modes and why?",
  "a": [
   "The frequency goes down for Mode 1 and Mode 2, by similar amounts, and the frequency of Mode 3 is not affected. This is because point B moves in Mode 1 and in Mode 2. In Mode 3, point B does not move, and added mass has no effect at a point that does not move."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture13-p002",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-13",
  "source": "Review lab 13",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "If we increase mass only at point C, what will happen to the frequency of each of the 3 modes and why?",
  "a": [
   "The frequency goes down for Mode 1 and Mode 3, by the same amount, and the frequency of Mode 2 is not affected. This is because point C moves the most in Mode 1 and in Mode 3. In Mode 2, point C does not move, and added mass has no effect at a point that does not move."
  ],
  "img": "assets/final-review/lab-fig1-fixed-fixed.png",
  "alt": "Figure 1. Modes 1, 2 and 3 of a string fixed at both ends, with points A, B and C marked. A is about one sixth of the way along, B is one third of the way along, and C is in the middle.",
  "places": [
   "lecture12-p011",
   "lecture13-p002",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-14",
  "source": "Review lab 14",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "How does frequency increase from mode 1 to mode 3 in a fixed-fixed system? If mode 1 has a frequency of 100 Hz, what is the frequency of mode 2? What about mode 3?",
  "a": [
   "Mode 2 is 200 Hz, and Mode 3 is 300 Hz. This is because in a fixed-fixed system the frequencies are whole-number multiples of the frequency of Mode 1."
  ],
  "places": [
   "lecture13-p004",
   "lecture11-p008",
   "final-review-lab-p004"
  ]
 },
 {
  "id": "lab-15",
  "source": "Review lab 15",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "The vocal folds can be modeled as a fixed-fixed system. The frequencies of their modes are called harmonics, and the first harmonic is the fundamental frequency. If the 1st harmonic is 200 Hz, what are the 2nd and 3rd harmonics, and what does the spectrum of the first three harmonics look like?",
  "a": [
   "The 2nd harmonic is 400 Hz, and the 3rd harmonic is 600 Hz. This is because the vocal folds are a fixed-fixed system, so the harmonics are whole-number multiples of the fundamental frequency.",
   "The spectrum has three evenly spaced spikes, at 200, 400 and 600 Hz. Frequency goes along the horizontal axis, and amplitude (strength) goes up the vertical axis."
  ],
  "places": [
   "lecture13-p005",
   "lecture14-p015",
   "final-review-lab-p005"
  ]
 },
 {
  "id": "lab-16",
  "source": "Review lab 16",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "In Mode 2 of the fixed-free string, what does each of the points R, Q and P behave like? How are they different from each other?",
  "a": [
   "Point R is the fixed end, so it does not move, and it behaves like a spring. Point Q also stays on the resting line, so it behaves like a spring too. Point P is the free end. It moves up and down, so it behaves like a mass."
  ],
  "img": "assets/final-review/lab-fig2-fixed-free.png",
  "alt": "Figure 2. Modes 1, 2 and 3 of a string with one end fixed and the other end free. In Mode 2, point R is at the fixed end, point Q is where the string crosses its resting line, and point P is at the free end.",
  "places": [
   "lecture13-p007",
   "lecture12-p014",
   "lecture11-p011",
   "final-review-lab-p006"
  ]
 },
 {
  "id": "lab-17",
  "source": "Review lab 17",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "If we increase the stiffness only at point R, only at point Q, or only at point P, what will happen to the frequency of Mode 2?",
  "a": [
   "Stiffness added at point R raises the frequency of Mode 2. Stiffness added at point Q also raises it. Stiffness added at point P does not affect it. This is because points R and Q do not move in Mode 2, so they behave like a spring, and stiffness matters there. Point P is the free end, which moves the most and is not stretched, so stiffness has no effect there."
  ],
  "img": "assets/final-review/lab-fig2-fixed-free.png",
  "alt": "Figure 2. Modes 1, 2 and 3 of a string with one end fixed and the other end free. In Mode 2, point R is at the fixed end, point Q is where the string crosses its resting line, and point P is at the free end.",
  "places": [
   "lecture13-p007",
   "lecture12-p014",
   "final-review-lab-p006"
  ]
 },
 {
  "id": "lab-18",
  "source": "Review lab 18",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "How does frequency increase from mode 1 to mode 3 in a fixed-free system? If mode 1 has a frequency of 100 Hz, what is the frequency of mode 2? What about mode 3?",
  "a": [
   "Mode 2 is 300 Hz, and Mode 3 is 500 Hz. This is because in a fixed-free system the frequencies are the odd multiples of the frequency of Mode 1, which are 1, 3 and 5 times it."
  ],
  "places": [
   "lecture13-p008",
   "lecture14-p003",
   "final-review-lab-p006"
  ]
 },
 {
  "id": "lab-19",
  "source": "Review lab 19",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "The air in the vocal tract can be modeled as a fixed-free system, and the frequencies of its modes are called formants. With no constriction, as in the vowel in \"done,\" Formant 1 is 150 Hz. What are Formant 2 and Formant 3?",
  "a": [
   "Formant 2 is 450 Hz, and Formant 3 is 750 Hz. This is because the air in the vocal tract is a fixed-free system, so the formants are odd multiples of Formant 1. Formant 2 is 3 times 150 Hz, and Formant 3 is 5 times 150 Hz."
  ],
  "places": [
   "lecture13-p010",
   "lecture14-p005",
   "lecture12-p015",
   "final-review-lab-p006"
  ]
 },
 {
  "id": "lab-20",
  "source": "Review lab 20",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "In the figure of the vocal tract, in which area does the air behave more like a mass? In which area does the air behave more like a spring?",
  "a": [
   "The air behaves more like a mass in the blue areas, where it is mostly moving back and forth. The air behaves more like a spring in the striped orange areas, where it is mostly squeezed and stretched."
  ],
  "img": "assets/final-review/lab-fig3-vocal-tract.png",
  "alt": "Figure 3. Mode 1 and Mode 2 of the air in the vocal tract, closed at the glottis and open at the lips. Blue areas are air mostly moving back and forth, and striped orange areas are air mostly squeezed and stretched. Point A is near the glottis, point B is at one third, point C is at two thirds and point D is at the lips.",
  "places": [
   "lecture14-p006",
   "lecture13-p011",
   "lecture12-p023",
   "final-review-lab-p007"
  ]
 },
 {
  "id": "lab-21",
  "source": "Review lab 21",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "Air constriction increases both mass and stiffness of the air. What happens to the air at each of the four points if we constrict the air there?",
  "a": [
   "The mass and the stiffness of the air increase at every one of the four points. What differs from point to point is which of the two matters, and that depends on what the air is doing there in each mode."
  ],
  "img": "assets/final-review/lab-fig3-vocal-tract.png",
  "alt": "Figure 3. Mode 1 and Mode 2 of the air in the vocal tract, closed at the glottis and open at the lips. Blue areas are air mostly moving back and forth, and striped orange areas are air mostly squeezed and stretched. Point A is near the glottis, point B is at one third, point C is at two thirds and point D is at the lips.",
  "places": [
   "lecture14-p009",
   "lecture13-p013",
   "final-review-lab-p007"
  ]
 },
 {
  "id": "lab-22",
  "source": "Review lab 22",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "What happens to the frequency of Mode 1 if we constrict the air at each point?",
  "a": [
   "At points A and B, the frequency of Mode 1 increases. At points C and D, the frequency of Mode 1 decreases. This is because in Mode 1 the air at points A and B is mostly squeezed and stretched, so the added stiffness matters, and the frequency goes up. The air at points C and D is mostly moving, so the added mass matters, and the frequency goes down."
  ],
  "img": "assets/final-review/lab-fig3-vocal-tract.png",
  "alt": "Figure 3. Mode 1 and Mode 2 of the air in the vocal tract, closed at the glottis and open at the lips. Blue areas are air mostly moving back and forth, and striped orange areas are air mostly squeezed and stretched. Point A is near the glottis, point B is at one third, point C is at two thirds and point D is at the lips.",
  "places": [
   "lecture14-p010",
   "lecture13-p013",
   "final-review-lab-p007"
  ]
 },
 {
  "id": "lab-23",
  "source": "Review lab 23",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "What happens to the frequency of Mode 2 if we constrict the air at each point?",
  "a": [
   "At points A and C, the frequency of Mode 2 increases. At points B and D, the frequency of Mode 2 decreases. This is because in Mode 2 the air at points A and C is mostly squeezed and stretched, so the added stiffness matters, and the frequency goes up. The air at points B and D is mostly moving, so the added mass matters, and the frequency goes down."
  ],
  "img": "assets/final-review/lab-fig3-vocal-tract.png",
  "alt": "Figure 3. Mode 1 and Mode 2 of the air in the vocal tract, closed at the glottis and open at the lips. Blue areas are air mostly moving back and forth, and striped orange areas are air mostly squeezed and stretched. Point A is near the glottis, point B is at one third, point C is at two thirds and point D is at the lips.",
  "places": [
   "lecture14-p010",
   "lecture13-p013",
   "final-review-lab-p007"
  ]
 },
 {
  "id": "lab-24",
  "source": "Review lab 24",
  "kind": "Final review lab · Part 2 · Fixed-fixed and fixed-free systems",
  "q": "Compared to the formants of the vowel in \"done,\" what happens to F1 and F2 for the vowels in don, dean and dune, and why?",
  "a": [
   "For \"don,\" the constriction is at one third. In Mode 1 the air there is mostly squeezed, so F1 goes up. In Mode 2 the air there is mostly moving, so F2 goes down.",
   "For \"dean,\" the constriction is at two thirds. In Mode 1 the air there is mostly moving, so F1 goes down. In Mode 2 the air there is mostly squeezed, so F2 goes up.",
   "For \"dune,\" the constriction is at the lips. The air there is mostly moving in both modes, so F1 goes down and F2 goes down."
  ],
  "img": "assets/final-review/lab-fig3-vocal-tract.png",
  "alt": "Figure 3. Mode 1 and Mode 2 of the air in the vocal tract, closed at the glottis and open at the lips. Blue areas are air mostly moving back and forth, and striped orange areas are air mostly squeezed and stretched. Point A is near the glottis, point B is at one third, point C is at two thirds and point D is at the lips.",
  "places": [
   "lecture14-p011",
   "lecture14-p012",
   "lecture14-p013",
   "lecture13-p016",
   "lecture13-p017",
   "lecture13-p018",
   "lecture12-p019",
   "lecture12-p020",
   "lecture12-p021",
   "final-review-lab-p007"
  ]
 },
 {
  "id": "lab-25",
  "source": "Review lab 25",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "SGD has a speed and accuracy tradeoff. What does a larger learning rate lead to, and what does a smaller learning rate lead to?",
  "a": [
   "A larger learning rate leads to more speed and less accuracy. A smaller learning rate leads to less speed and more accuracy. This is because a large learning rate takes big steps, so the estimate arrives quickly but keeps jumping around the answer. A small learning rate takes small steps, so the estimate arrives slowly but settles closer to the answer."
  ],
  "places": [
   "lecture02-p019",
   "lecture03-p031",
   "lecture02-p018",
   "final-review-lab-p008"
  ]
 },
 {
  "id": "lab-26",
  "source": "Review lab 26",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "We want to get from point A to point H at the least cost. What is the best path by greedy search, and what does it cost?",
  "a": [
   "Greedy search gives the path A, B, E, F, H, and it costs 12. Going forward, greedy search takes the cheapest next step each time. From A it takes B, which costs 3. From B it takes E, which costs 3. From E it takes F, which costs 4. From F it goes to H, which costs 2. The total is 3 plus 3 plus 4 plus 2, which is 12.",
   "Greedy search going backward from H gives H, F, D, C, A, which also costs 12."
  ],
  "img": "assets/final-review/lab-dp-graph.png",
  "alt": "A staged path problem from A to H. The costs are A to B 3, A to C 5, B to D 6, B to E 3, C to D 2, C to E 1, D to F 3, D to G 1, E to F 4, E to G 7, F to H 2 and G to H 3.",
  "places": [
   "lecture04-p004",
   "lecture04-p003",
   "final-review-lab-p009"
  ]
 },
 {
  "id": "lab-27",
  "source": "Review lab 27",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "What is the best path by exhaustive search, and what does it cost?",
  "a": [
   "Exhaustive search gives the path A, C, D, G, H, and it costs 11. The total is 5 plus 2 plus 1 plus 3, which is 11. Exhaustive search checks every possible path, so it finds the path that truly costs the least."
  ],
  "img": "assets/final-review/lab-dp-graph.png",
  "alt": "A staged path problem from A to H. The costs are A to B 3, A to C 5, B to D 6, B to E 3, C to D 2, C to E 1, D to F 3, D to G 1, E to F 4, E to G 7, F to H 2 and G to H 3.",
  "places": [
   "lecture04-p006",
   "final-review-lab-p009"
  ]
 },
 {
  "id": "lab-28",
  "source": "Review lab 28",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Think back to the speed and accuracy tradeoff in SGD. What are the problems with greedy search and exhaustive search, and what can we do if we want to balance accuracy and speed?",
  "a": [
   "The exhaustive search algorithm is accurate but slow. Greedy search is fast but inaccurate. To balance accuracy and speed, we use dynamic programming."
  ],
  "places": [
   "lecture04-p006",
   "lecture04-p007",
   "lecture04-p004",
   "final-review-lab-p009"
  ]
 },
 {
  "id": "lab-29",
  "source": "Review lab 29",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Dynamic programming solves the problem from back to front. Work out the least cost from each point to H, ending with the least cost from A to H.",
  "a": [
   "The least cost from D to H is 4, by going through G. Going through F costs 3 plus 2, which is 5, and going through G costs 1 plus 3, which is 4.",
   "The least cost from E to H is 6, by going through F. Going through F costs 4 plus 2, which is 6, and going through G costs 7 plus 3, which is 10.",
   "The least cost from B to H is 9, by going through E. Going through D costs 6 plus 4, which is 10, and going through E costs 3 plus 6, which is 9.",
   "The least cost from C to H is 6, by going through D. Going through D costs 2 plus 4, which is 6, and going through E costs 1 plus 6, which is 7.",
   "The least cost from A to H is 11, by going through C. Going through B costs 3 plus 9, which is 12, and going through C costs 5 plus 6, which is 11. So the best path is A, C, D, G, H, and each smaller answer was reused to get the next one."
  ],
  "img": "assets/final-review/lab-dp-graph.png",
  "alt": "A staged path problem from A to H. The costs are A to B 3, A to C 5, B to D 6, B to E 3, C to D 2, C to E 1, D to F 3, D to G 1, E to F 4, E to G 7, F to H 2 and G to H 3.",
  "places": [
   "lecture04-p009",
   "lecture04-p010",
   "lecture04-p016",
   "final-review-lab-p009"
  ]
 },
 {
  "id": "lab-30",
  "source": "Review lab 30",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Three input neurons have the activations 5, −2 and 7. Their weights to Hidden 1 Neuron 1 are −3, 4 and 10. What is the activation of Hidden 1 Neuron 1?",
  "a": [
   "The activation is 47. It is found with an inner product, which means each input is multiplied by its weight and the results are added. 5 times −3 is −15. −2 times 4 is −8. 7 times 10 is 70. Adding −15, −8 and 70 gives 47."
  ],
  "img": "assets/final-review/lab-nn-weights.png",
  "alt": "Three input neurons with the values 5, −2 and 7, joined to Hidden 1 Neuron 1 by connections with the weights −3, 4 and 10.",
  "places": [
   "lecture09-p015",
   "lecture10-p006",
   "lecture15-p003",
   "final-review-lab-p010"
  ]
 },
 {
  "id": "lab-31",
  "source": "Review lab 31",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Training starts with random weights. What processes belong to the forward pass, and what processes belong to the backward pass?",
  "a": [
   "The forward pass takes the weights and the input, makes a guess, and measures the error (the loss).",
   "The backward pass works out which weights are good and which are bad, and then adjusts the weights.",
   "One forward pass and one backward pass are not enough. The two are repeated many times, and each time the guess gets better."
  ],
  "img": "assets/final-review/lab-forward-backward.png",
  "alt": "The cycle of training. Training starts with random weights, makes a guess, measures the error, works out which weights are good or bad, adjusts the weights, and makes a better guess, and then repeats.",
  "places": [
   "lecture15-p006",
   "lecture10-p012",
   "lecture10-p009",
   "final-review-lab-p010"
  ]
 },
 {
  "id": "lab-32",
  "source": "Review lab 32",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Backpropagation is the combination of SGD and DP. Why?",
  "a": [
   "SGD is the part that adjusts the weights. Each weight takes a small step in the direction that lowers the error, and the learning rate determines how big the step is.",
   "Dynamic programming is the order in which the work is done. It finds how much the weights contributed to the error for the last hidden layer first. Then it reuses that answer for each layer to work out the layer before it."
  ],
  "places": [
   "lecture15-p008",
   "lecture15-p006",
   "final-review-lab-p011"
  ]
 },
 {
  "id": "lab-33",
  "source": "Review lab 33",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "What is the activation after the sigmoid if the outcome of the inner products is 1,000? What if it is 47? What if it is −2,000?",
  "a": [
   "For 1,000, the activation after the sigmoid is approximately 1. For 47, it is approximately 1. For −2,000, it is approximately 0. This is because the sigmoid turns any number into a number between 0 and 1. Large positive numbers all come out close to 1, and large negative numbers all come out close to 0."
  ],
  "img": "assets/final-review/lab-sigmoid.png",
  "alt": "The sigmoid function, which turns any number into a number between 0 and 1.",
  "places": [
   "lecture15-p011",
   "lecture15-p012",
   "final-review-lab-p011"
  ]
 },
 {
  "id": "lab-34",
  "source": "Review lab 34",
  "kind": "Final review lab · Part 3 · Algorithms and neural networks",
  "q": "Why is the sigmoid psychologically important?",
  "a": [
   "The sigmoid is psychologically important because it models two kinds of behavior.",
   "First, two signals that are physically very different can be treated as the same. The vowel in \"dean\" said by two different people can be physically very different, and people still hear the same vowel. In the sigmoid, the inputs −10 and −6 are different numbers, and both come out as about 0.",
   "Second, two signals that are physically very similar can be treated as different categories. The vowels in \"bean\" and \"been\" differ only by a slight movement of the tongue, and the two words mean different things. In the sigmoid, the inputs −2 and 2 are close together, and one comes out as about 0 and the other as about 1.",
   "So the same size of difference going in can give no difference or a very large difference coming out."
  ],
  "img": "assets/final-review/lab-sigmoid.png",
  "alt": "The sigmoid function, which turns any number into a number between 0 and 1.",
  "places": [
   "lecture15-p011",
   "lecture15-p012",
   "final-review-lab-p011"
  ]
 },
 {
  "id": "lab-35",
  "source": "Review lab 35",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "In the figure of a neuron, a neural network and an LLM, how many vectors does the LLM take in, and what does its decision vector hold?",
  "a": [
   "The LLM takes in 15 vectors, one for each word so far. Its decision vector holds one probability for every possible next word.",
   "The figure also gives the three cases side by side. A neuron takes a vector in and gives 1 number out. A neural network takes a vector in and gives a decision vector out. An LLM takes many vectors in and gives 1 decision vector out."
  ],
  "img": "assets/final-review/lab-fig4-neuron-nn-llm.png",
  "alt": "Figure 4. A neuron with a vector in and 1 number out, a neural network with a vector in and a decision vector out, and an LLM with many vectors in and 1 decision vector out.",
  "places": [
   "lecture17-p005",
   "lecture18-p002",
   "lecture17-p004",
   "final-review-lab-p012"
  ]
 },
 {
  "id": "lab-36",
  "source": "Review lab 36",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "For each word fragment, write one English word that could continue it. The fragments are sp_ and scr_.",
  "a": [
   "Words that continue sp_ are \"spin,\" \"spend\" and \"spot.\" Words that continue scr_ are \"scream,\" \"script\" and \"scrape.\""
  ],
  "places": [
   "lecture17-p007",
   "lecture18-p007",
   "final-review-lab-p013"
  ]
 },
 {
  "id": "lab-37",
  "source": "Review lab 37",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "Which beginning gave you more possible continuations, sp_ or scr_? What do you already know about English that helped you decide?",
  "a": [
   "The beginning sp_ gives more continuations, because an l, an r or a vowel can follow it. The beginning scr_ gives fewer, because only a vowel can follow it. A speaker decides this from the sound patterns of English that the speaker has learned, and from knowing the words."
  ],
  "places": [
   "lecture17-p007",
   "lecture18-p007",
   "lecture17-p006",
   "final-review-lab-p013"
  ]
 },
 {
  "id": "lab-38",
  "source": "Review lab 38",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "In your own words, how could a model learn this kind of pattern from many examples of English?",
  "a": [
   "A model could learn these patterns by seeing many examples and improving its predictions of the next piece. Each time its prediction is wrong, its weights are changed a little, so the next prediction is better."
  ],
  "places": [
   "lecture18-p007",
   "lecture17-p007",
   "lecture19-p008",
   "lecture20-p008",
   "final-review-lab-p013"
  ]
 },
 {
  "id": "lab-39",
  "source": "Review lab 39",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "Read \"The chef cracks the ___.\" Rank these possible next words from most likely to least likely: egg, nut, code. Give one reason for your top choice.",
  "a": [
   "The ranking is \"egg,\" then \"nut,\" then \"code.\" \"Egg\" is a strong guess, \"nut\" is plausible, and \"code\" is less likely. This is because the words before the gap are clues, and a chef most often cracks an egg."
  ],
  "img": "assets/final-review/lab-chef.png",
  "alt": "The sentence The chef cracks the, with a gap for the next word.",
  "places": [
   "lecture19-p009",
   "lecture20-p009",
   "final-review-lab-p013"
  ]
 },
 {
  "id": "lab-40",
  "source": "Review lab 40",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "Now imagine the sentence is \"The programmer cracks the ___.\" Does your ranking change? Explain which word in the context changed your prediction.",
  "a": [
   "Yes. \"Code\" becomes more likely. The word \"programmer\" changed the prediction, because it changes what \"cracks\" is likely to be about. Each word in the context is a cue for what the next word is likely to be."
  ],
  "places": [
   "lecture19-p009",
   "lecture20-p009",
   "final-review-lab-p013"
  ]
 },
 {
  "id": "lab-41",
  "source": "Review lab 41",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "For the event \"three cute puppies,\" list the word pieces in order. Then explain what \"in order\" means for the speech frames and the image patches.",
  "a": [
   "The word pieces in order are \"three,\" then \"cute,\" then \"puppies.\" The speech frames are ordered in time, from the first sound to the last. The image patches are in reading order, which is left to right and top to bottom."
  ],
  "img": "assets/final-review/lab-fig5-puppies.png",
  "alt": "Figure 5. One event, three cute puppies, as words, as speech cut into frames, and as an image cut into patches, with every piece becoming a vector in one row.",
  "places": [
   "lecture19-p014",
   "lecture20-p014",
   "lecture19-p011",
   "lecture20-p011",
   "lecture19-p012",
   "lecture20-p012",
   "final-review-lab-p014"
  ]
 },
 {
  "id": "lab-42",
  "source": "Review lab 42",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "Why might it help to turn every word, frame and patch into a vector while keeping track of its place in the sequence?",
  "a": [
   "Vectors are a common numerical format, so one model can process words, sounds and images together in one row. Keeping the place in the sequence preserves the context. If the pieces are put in a different order, it is a different sentence, sound or image."
  ],
  "img": "assets/final-review/lab-fig5-puppies.png",
  "alt": "Figure 5. One event, three cute puppies, as words, as speech cut into frames, and as an image cut into patches, with every piece becoming a vector in one row.",
  "places": [
   "lecture19-p013",
   "lecture20-p013",
   "lecture19-p010",
   "lecture20-p010",
   "final-review-lab-p014"
  ]
 },
 {
  "id": "lab-43",
  "source": "Review lab 43",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "When the hidden piece is a word, the words alone might suggest kittens, puppies or babies. Which clues settle it, and which modality is each from?",
  "a": [
   "Two clues settle it. The image contains puppies, and that clue is from the image. The word itself can be heard, and that clue is from the sound. With the image and the sound, \"puppies\" wins."
  ],
  "places": [
   "lecture19-p015",
   "lecture20-p015",
   "lecture19-p018",
   "lecture20-p018",
   "final-review-lab-p015"
  ]
 },
 {
  "id": "lab-44",
  "source": "Review lab 44",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "In the table of clues, what do the three shaded cells have in common? What do the other six cells have in common?",
  "a": [
   "In the three shaded cells, the clue is in the same modality as the hidden piece, so the clue says how the signal continues. In the other six cells, the clue is in a different modality, so the clue says what the thing is."
  ],
  "places": [
   "lecture19-p018",
   "lecture20-p018",
   "final-review-lab-p015"
  ]
 },
 {
  "id": "lab-45",
  "source": "Review lab 45",
  "kind": "Final review lab · Part 4 · From neural networks to LLMs to agents",
  "q": "Some tasks are multimodal. What goes in and what comes out for image description, text to speech, speech to text, and question answering from an image?",
  "a": [
   "For image description, an image goes in and text comes out. For text to speech, text goes in and speech comes out. For speech to text, speech goes in and text comes out. For question answering from an image, an image and text go in, and text comes out."
  ],
  "places": [
   "lecture18-p005",
   "lecture19-p019",
   "lecture20-p019",
   "lecture19-p013",
   "lecture20-p013",
   "final-review-lab-p015"
  ]
 }
];
  window.LING285_REVIEW_QUESTIONS = items;
  const bySlide = new Map();
  for (const item of items) for (const place of item.places) {
    if (!bySlide.has(place)) bySlide.set(place, []);
    bySlide.get(place).push(item);
  }
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const style = document.createElement('style');
  style.textContent = `
    .review-qs{margin:18px 0 4px;padding:14px 16px;border:1px solid rgba(122,31,61,.22);border-radius:14px;background:rgba(255,255,255,.72)}
    .review-qs>h4{margin:0 0 4px;font-size:.95rem;letter-spacing:.01em}
    .review-qs>p{margin:0 0 10px;font-size:.84rem;opacity:.75}
    .review-qs details{border-top:1px solid rgba(122,31,61,.14);padding:9px 0}
    .review-qs summary{cursor:pointer;font-weight:600;line-height:1.45;list-style-position:outside}
    .review-qs .review-src{display:inline-block;margin-right:8px;padding:1px 8px;border-radius:999px;background:rgba(122,31,61,.1);font-size:.74rem;font-weight:700;white-space:nowrap}
    .review-qs figure{margin:10px 0}
    .review-qs img{max-width:min(100%,560px);height:auto;border-radius:8px;background:#fff}
    .review-qs .review-answer p{margin:8px 0;line-height:1.6}
    .review-qs .review-kind{font-size:.76rem;opacity:.7;margin-top:6px}
    .review-qs details.review-reveal{border-top:0;padding:4px 0 2px}
    .review-qs details.review-reveal>summary{display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid rgba(122,31,61,.35);font-size:.84rem;font-weight:700;list-style:none}
    .review-qs details.review-reveal>summary::-webkit-details-marker{display:none}
    .review-qs details.review-reveal[open]>summary{opacity:.6}
    [data-theme=dark] .review-qs{background:#251b29;border-color:#5c3b50;color:inherit}
    [data-theme=dark] .review-qs details{border-top-color:rgba(255,255,255,.12)}
    [data-theme=dark] .review-qs details.review-reveal{border-top:0}
    [data-theme=dark] .review-qs .review-src{background:rgba(255,255,255,.12)}
    [data-theme=dark] .review-qs details.review-reveal>summary{border-color:rgba(255,255,255,.35)}
    @media print{.review-qs details:not([open]){display:none}}
  `;
  document.head.appendChild(style);
  const card = item => `<details data-review-question="${esc(item.id)}"><summary><span class="review-src">${esc(item.source)}</span>${esc(item.q)}</summary>` +
    (item.img ? `<figure><img src="${esc(item.img)}" alt="${esc(item.alt || 'Figure for this question')}" loading="lazy"></figure>` : '') +
    `<details class="review-reveal"><summary>Show the answer</summary><div class="review-answer">${item.a.map(p => `<p>${esc(p)}</p>`).join('')}${item.aimg ? `<figure><img src="${esc(item.aimg)}" alt="${esc(item.aalt)}" loading="lazy"><figcaption class="review-kind">The drawing from the answer key</figcaption></figure>` : ''}<div class="review-kind">${esc(item.kind)}</div></div></details></details>`;
  function place() {
    for (const section of document.querySelectorAll('details.source-section[data-section]')) {
      const list = bySlide.get(section.dataset.section);
      if (!list || section.querySelector('.review-qs')) continue;
      const body = section.querySelector('.section-body') || section;
      const pair = body.querySelector('.section-pair');
      const block = document.createElement('div');
      block.className = 'review-qs';
      const sheet = section.dataset.section.startsWith('final-review');
      block.innerHTML = (sheet ? `<h4>The questions on this page, with their answers · ${list.length}</h4><p>Open a question, answer it yourself, then show the answer.</p>`
        : `<h4>His review questions on this slide · ${list.length}</h4><p>Read the notes first. Open a question, answer it yourself, then show the answer.</p>`) + list.map(card).join('');
      if (pair && pair.nextSibling) body.insertBefore(block, pair.nextSibling); else body.appendChild(block);
    }
  }
  let queued = false;
  const schedule = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; place(); }); };
  const start = () => { new MutationObserver(schedule).observe(document.body, {childList: true, subtree: true}); place(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
