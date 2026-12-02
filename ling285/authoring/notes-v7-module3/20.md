Course: LING285: Human Language and Technology
Title of Lecture: Lecture 20
Date: Thursday, November 19
Professor: Khalil Iskarous

**Section 1: Building Decisions from Simple Operations**

- **A neuron takes a list of inputs and combines them into one response.** Each incoming number is multiplied by its weight, and the products are added together. This **inner product** is a simple mathematical model of how inputs from other neurons contribute to a neuron's activity.
  - A **vector** is a list of numbers, so one vector supplies the inputs and one number gives the response.
  - The **weights** decide how strongly the inputs contribute. A larger contribution changes the response more strongly, so changing the weights changes what the system does with its input.
  - Multiplication and addition are elementary operations, but repeating them across many connected units creates a system with much more complex behavior. Complexity grows through the organization of simple parts.

- **A neural network combines many neurons into a decision-making system.** Every neuron in one layer produces a response, and those responses become the list of inputs received by the following layer.
  - The small network has layers of **four, three, four and five units**, linked by weight sets **W₁, W₂ and W₃**. Each set changes one list of numbers into another.
  - The final list is a **decision vector**, with a response for each possible answer. The vowel recognizer uses formants to decide which vowel was spoken, so a fixed list of measurements becomes a category decision.
  - A decision based on one fixed list captures only one part of cognition. Speech and language unfold through sequences, and understanding a sequence depends on keeping information from earlier parts available.

- **A large language model processes many vectors and predicts the following item.** In the example, fifteen input vectors pass through five layers, and the output is a prediction about the sixteenth item.
  - A **token** is an item in the sequence that the model processes or predicts. In a word example, each input vector represents a word already supplied, while the output gives probabilities for possible next words.
  - A **probability distribution** expresses which continuations are more likely. Its probabilities add up to one, so assigning more probability to one answer leaves less probability for the other possibilities.
  - The weights contain learned information that allows the system to make this prediction. Each layer changes the representations received from the layer before it, until the resulting vectors support a useful next-token decision.

**Section 2: Prediction Depends on Relationships Across a Sequence**

- **Knowing a language allows a person to predict a continuation from relationships that may stretch across many words.** A sentence beginning with **the dog** can contain intervening material about **my parents**, people who live far away, and other singular or plural things, before reaching the verb about the dog.
  - The suitable continuation is **barks**, because the verb belongs with the singular **dog**. If the subject were **dogs**, the corresponding continuation would be **bark**.
  - The nearest noun is therefore not enough to decide the answer. Information about the dog must remain available while the intervening words are processed, because those words do not change which noun the verb belongs with.
  - **Syntax** concerns how words are organized into sentences. Learning syntax includes learning dependencies between words, rather than learning only which word tends to occur immediately beside another.

- **An LLM learns to make a prediction by changing its weights when its answer is wrong.** A training sentence supplies both the sequence so far and the actual following word, allowing the prediction to be compared with the target.
  - If the model predicts an unsuitable word instead of **barks**, the error is used to change weights throughout its layers and heads. The changes should make the appropriate continuation more likely when the same kind of context occurs again.
  - **Backpropagation works backward from the output**, using the effects already calculated for later connections to work out the effects of earlier ones. Reusing those answers is **dynamic programming**, and **stochastic gradient descent** uses the error information to adjust the weights.
  - **Inference uses learned weights to process an input, while learning changes those weights.** Improving a prediction during training and producing an answer with the current weights are different operations.

- **Multilingual systems learn patterns from more than one language.** Learning how words go together in English and Dutch concerns related languages, while learning Japanese or Navajo involves languages with very different structures.
  - Their common problem is still predicting and organizing sequences. A multilingual system can use learned patterns across languages, while the details of the permitted word orders differ.
  - The same system can respond in different human languages instead of requiring a separate program for every language. A language model can also learn programming and database languages, because their symbols occur in structured sequences too.

- **Multimodal systems connect more than one kind of information.** Text, speech and images are different **modalities**, and a system can learn correspondences between them.
  - Giving an image and receiving a caption connects visual information with language. Speech recognition connects sound with text, while speech synthesis connects text with sound.
  - The model has to represent the information in a form it can process and learn the relevant relationships. Using vectors provides a common numerical form without making images, sounds and words identical kinds of information.

**Section 3: Layers, Heads and Better Representations**

- **Predicting the next word is difficult because the needed information can be spread throughout the sequence.** A language model develops its **representations**, the information carried in its vectors, through many successive layers.
  - A later layer receives vectors already changed by the processing before it. Improving a representation means changing it in a way that helps the final prediction, rather than merely making its numerical values larger.
  - The **architecture** specifies how layers and heads are arranged, while training determines the weights. Choosing the architecture does not by itself reveal every language pattern that these learned weight combinations represent.

- **A head is a processing component that contributes to improving a representation.** Several heads work in parallel inside one layer, and their contributions are brought together before the vectors move onward.
  - Imagine asking several experts for advice on how to improve something. Each expert contributes an opinion, and combining those opinions produces an improved result.
  - The **experts are like heads**, while the **group is like a layer**. A second group adds another stage of improvement, combining new contributions to improve the result received from the preceding group.
  - The heads are described as experts because each has learned weights that contribute to processing the information. They are components within a model, rather than separate people or whole language models.

- **Attention heads consult the sequence to work out which relationships matter for the prediction.** To choose **barks**, the processing must connect the verb with **dog**, despite the intervening words about the parents.
  - Information elsewhere in the sequence can therefore matter more than the word immediately before the prediction. Consulting the sequence makes it possible to use the relevant dependency.
  - **Heads contribute in parallel within one layer, while layers supply successive stages.** The contributions within a stage are combined, then the next stage works on the representations that combination produced.
  - **For exam preparation, focus on heads and how their contributions combine within a layer.** Understanding this organization means explaining how it helps produce a useful next-token prediction.

**Section 4: A Graph of Language Models**

- **An agentic system connects whole LLMs into a graph, giving different models different jobs.** The graph organizes how their responses move between them, instead of using just one uninterrupted pass from the beginning of an answer to its end.
  - An **Outline model** plans the structure of a response, and a **Write model** turns that plan into connected prose. Planning first helps organize what the response will contain before its details are filled in.
  - A **Critic model** evaluates the draft, including whether its statements fit together. A **Revise model** changes it, and the revision can return to the critic for another evaluation.
  - The **critic and reviser form a loop**, while a **Final model** produces the final response. A controller can coordinate the exchange by deciding which model receives information from another.

- **The models communicate through language.** An instruction such as writing from an outline gives another model a job, just as a person can use English to specify what a collaborator should do.
  - The models can also use computer and database languages. A system can combine an English instruction with the ability to produce a program or retrieve structured information.
  - A language-teaching system with little text available can use these abilities together, organizing the available language information into material for a learner. Building a teacher involves choosing useful material and responding patiently, rather than only predicting words from a large text collection.

- **Revising a response is different from retraining the models that produce it.** In the basic agent arrangement, the individual LLMs have already been trained, and their weights stay fixed while they exchange drafts and instructions.
  - The critic's response can change what the reviser writes without changing either model's weights. The loop changes the information being exchanged and the response being produced.
  - An individual model uses the sequence already supplied as context for its next prediction. An agentic system can also use **shared memory**, a place where agents write and retrieve information, allowing information to remain available across their interactions.
  - Shared memory and the arrangement of the graph affect how the agents coordinate. These are features of the larger system, while a head is one component inside a layer of an individual LLM.

**Section 5: Dynamical Systems from Oscillators to Language Models**

- **A dynamical system uses a rule to turn its current state into a new state, then applies the rule again to the result.** The **state** is the set of values describing the system at a particular stage, and the starting values are its **initial conditions**.
  - The oscillator begins with **position one and velocity zero**. Because the first position update uses the old velocity, position initially stays unchanged.
  - The velocity update uses the newly calculated position. That position is positive, so velocity becomes negative, and the following position update then carries the position downward.
  - Repeatedly applying the rule develops the motion from its starting state. Predicting the future means finding the next state from the current one, then using that result again.

- **Position and velocity are updated in an alternating order.** The new position uses the old velocity, and the new velocity uses the new position, so the calculations are **interleaved**.
  - Velocity contributes to how position changes. Positive velocity raises position, while negative velocity lowers it.
  - Position contributes to how velocity changes, with positive position pushing velocity downward and negative position pushing it upward. This pulls the motion back toward the center.
  - The sequence of values forms a **trajectory**. Position follows a cosine-like pattern and velocity a shifted, minus-sine-like pattern, while the step size controls how far each update advances.

- **A recurrent neural network combines a network with feedback through time.** Jordan's network has **plan units** and **state units** feeding a hidden layer, which produces an output that is copied back into the state units.
  - The state units also have self-connections that retain a fading trace of the earlier state. The next output therefore depends on recent history as well as on the plan input.
  - The same weights are reused at successive moments. Feeding output back into input allows a repeated rule to generate a developing sequence rather than a single isolated response.

- **A language model’s depth plays the role of time in this comparison.** The initial information is the set of input vectors, and each layer transforms the representations produced by the preceding layer.
  - Following one numerical value through the layers gives a changing path, while following many values gives many trajectories. Their curves are not required to be the oscillator's cosine.
  - The oscillator and recurrent network reuse the same rule across time, while each LLM layer has its own weights. What connects the examples is the dependence of a new state on the state produced before it.
  - The stock-return sequences also rise and fall over time along different paths. A dynamical description concerns how quantities develop, rather than requiring every changing system to follow one exact oscillation.
  - Feedback also occurs at the level of the agentic graph when a revised response returns to the critic. The idea of a developing state can therefore connect operations within a model with interactions between models.

**Section 6: Vectors Can Represent Different Kinds of Sequences**

- **Fifteen vectors can represent fifteen words, sound frames, image patches or amino acids.** In each case the model receives **x₁ through x₁₅** and predicts the following item, **x₁₆**.
  - The words **“The cat that the dog chased ran up the old tree and sat on the ___”** form one sequence. The cat is the one that ran and sat, so a sensible next word depends on the sentence's relationships as well as on nearby words.
  - A **spectrogram** represents frequencies over time. Its fifteen successive frames supply pieces of a sound, and the prediction is the following frame, with the original frequency range running from zero to five kilohertz.
  - An image of a house, a tree and the sun is divided into a **four-by-four arrangement of sixteen patches**. Reading row by row gives an order, with fifteen patches supplied and the missing sixteenth patch at the bottom-right corner.
  - The **insulin B-chain** example supplies **F V N Q H L C G S H L V E A L**, fifteen amino acids in an ordered chain. The following residue to be predicted is **Y**.

- **The numerical form is shared, while what the numbers represent differs.** Sound frames follow time, image patches follow a chosen reading order through space, and amino acids follow positions along a chain.
  - The folded protein and its written sequence concern the same protein, but the predicted item here is the next amino acid. The example is about continuing an ordered sequence, rather than predicting the entire folded structure.
  - The model must have suitable representations and learning for the kind of information it processes. Calling each item a vector explains the shared input form without making the original materials interchangeable.

**Section 7: Phonotactic Knowledge and Language Differences**

- **Phonotactics is knowledge of which sequences of sounds a language allows.** English speakers can judge whether a possible word fits English patterns without having been explicitly taught every permitted sequence.
  - A simple syllable can have a **consonant, then a vowel, then a consonant**, as in **Don, mat, sit, fish and ring**. The pattern concerns sounds, so the silent e in **shave, kite and rope** does not add a spoken vowel.
  - Two letters can spell one consonant sound, as in **ship, chin and bath**. Sound structure and written letter structure therefore have to be distinguished.

- **Languages differ in which consonants they allow at the ends of syllables.** The Mandarin comparison focuses on nasal endings, while Cantonese also permits a final **p**, the ending that makes **cup** possible in that comparison.
  - A consonant-vowel-consonant arrangement is therefore not a complete rule for every language. Knowing that three sound positions are present does not determine which consonants a language permits in them.
  - The permitted sequences form part of a person's language knowledge. A sequence that sounds impossible in one language can fit the structure of another.

- **English allows consonant clusters whose order matters.** Clusters before the vowel occur in **split, flat, black, glad and stop**, while clusters after it occur in **desk, box, help, milk and lamp**.
  - A star marks a form unavailable in the English comparison. The onset alternatives are **\*sblit, \*lfat, \*bnack, \*dlad and \*tsop**, while the coda alternatives are **\*desb, \*bokp, \*hepl, \*mikl and \*lapm**. Several contain familiar consonants but arrange them in an impermissible order.
  - In **flat**, the l is next to the vowel with the f farther out. In **help**, the l is again next to the vowel, now on the other side, with the p farther out, so the order mirrors around the vowel in these examples. In **lamp**, m sits next to the vowel and p sits farther out, while **\*lapm** reverses that order.
  - A sequence excluded from English can be possible elsewhere. Russian examples permit initial clusters such as **zb** or **dl**, while the Spanish comparison changes an initial **s followed by a consonant** by placing a vowel before it, as in the comparison with English **stadium**.

- **A long word is a chain of syllables, and a boundary changes which sequences are possible.** In **At·lan·tic**, t and l occur across a syllable boundary, while **\*tlantic** would place tl together at the beginning.
  - The same kind of contrast separates **athlete** from **\*thlete**, and **admit** from **\*dmit**. The sound **ng** can finish a syllable, as in **ring**, while **\*ngapkin** places it at the beginning in the English contrast.
  - Forms such as **\*bnanana** and **\*sbaghetti** begin with clusters unavailable in these English patterns. Familiar later syllables do not make the whole word fit, because the opening still has to follow the language's rules.

**Section 8: Learning the Pattern by Predicting the Next Item**

- **Predicting a word's next letter uses knowledge of its possible sound and spelling patterns.** After **ra_**, letters such as **t, n, r and l** can follow, while other beginnings allow fewer continuations.
  - After **sp_**, the possibilities include **l, r or a vowel**, while **\*spn** does not fit the English pattern. After **b_** or **f_**, r, l or a vowel can follow, while **\*bn** and **\*fn** do not fit these word beginnings.
  - After **k_**, a vowel or **n** can follow, as in **knee**, where the written k is silent. After **sh_**, a vowel or r can follow, as in **shrimp**, while **\*shb** does not fit.
  - After **skr_** or initial **m_**, a vowel follows in these patterns, while **\*skrl** and **\*mb** do not fit. After **bram_**, the expected b gives **bramble**, although a new syllable could also begin there.

- **A next-item predictor can learn these regularities by trying to continue the sequences in its training data.** Its probabilities express how strongly the context supports different following items.
  - A relatively open beginning permits probability to be spread over many continuations, while a restricted beginning concentrates the suitable choices. The contrast between **ra_ and skr_** connects prediction with knowledge of possible English sequences.
  - Learning syllable structure gives a smaller problem than learning how all the words of a language form sentences. The sound inventory is limited, but the permitted combinations still have to be learned.

- **A model designed to learn English word patterns uses four attention heads in each of five layers and sixty-four numbers in each token vector.** These are architecture choices, with the heads contributing within layers and the layers supplying successive transformations.
  - The initial training design uses **one thousand randomly chosen English words**. For each word, the model is intended to predict the next letter from the letters already supplied and change the weights after an error.
  - The design calls for **ten generated examples after each training step**, allowing the developing output to be inspected. The generated examples are a way to examine what the model currently produces, rather than proof by themselves that it has learned English.
  - A **pronunciation lexicon** supplies information about how words sound, allowing training to focus on pronunciation rather than treating every written letter as a separate sound. This matters for forms such as **shave**, whose final e is not separately pronounced.

- **An initial run of this model still produced largely gibberish.** Some forms may have contained vowels, but that tentative observation does not establish successful syllable learning. Correctly continuing English patterns is difficult even when human speakers find the judgments easy.
  - Training on **ten thousand words instead of one thousand**, and continuing for more iterations, are possible extensions that would give the model more opportunities to learn. These changes were proposed, but no completed successful result from them is established.
  - Architecture specifies the parts of a model, while training determines the weights that make those parts useful. Giving a model heads and layers does not by itself guarantee that it has acquired the intended language patterns.

**Section 9: Programming with Language and Approximating English**

- **Software 1.0 is writing a program in a programming language**, such as Python, C or Pascal. The person specifies the operations the computer should carry out.
  - **Software 2.0 learns a program through a neural network's weights.** Input and output data guide changes to the weights, so the learned mapping carries the information needed to produce outputs from inputs.
  - **Software 3.0 uses language to instruct an agentic system to construct and run a program.** The English request can specify the model, training data and desired outputs, while the system produces the code and executes the requested work.
  - **Vibe coding** is this use of natural language to direct program construction and execution. Understanding heads, layers, vectors and learning makes it possible to specify what the requested program should do, rather than asking for an unexplained result.

- **An agentic system can build and train a smaller language model from an English instruction.** The system receiving the English instruction and the model being constructed are different levels of the process.
  - The agentic system used its existing language and programming abilities to produce the word-pattern implementation. That implementation was reported to use **NumPy**, numerical Python, and a pronunciation resource.
  - The smaller model is designed to learn the word patterns through changes to its own weights. Asking an already trained system to build a model is therefore different from assuming that the new model already knows what the larger system knows.

- **Claude Shannon's 1948 paper, A Mathematical Theory of Communication, examined how sequences can approximate English.** Unrestricted letter sequences look unlike English, while adding information about the language's patterns can make generated sequences more English-like.
  - The examples progress from strings with implausible combinations toward sequences containing more familiar arrangements and recognizable pieces. Their relevance is that a language imposes structure on what can follow what.
  - Shannon's examples were statistical approximations of language, rather than modern networks with attention heads and layers. They connect information theory with sequence prediction without making the two methods the same architecture.

**Section 10: What an LLM Learns from a Hidden Word**

- **An LLM (large language model) learns by guessing a hidden word and then changing its weights a little.** In the sentence "The chef cracks the," the last word is hidden. The model reads the four words before the gap, and then it has to predict the word that fills the gap.
  - Each of the four words gives a clue about the hidden word. These clue relationships are called **interdependencies**, because one part of a sequence helps to predict another part.
  - The model does not know the answer, so it spreads its bets. A **bet** is the probability that the model gives to one possible word.
  - The largest bet goes to "egg," a smaller bet goes to "nut," and the smallest bet goes to "code." The words before the gap make "egg" the most likely word, so it receives the most probability.

- **Learning means nudging the weights so that these guesses get better.** A **nudge** is a small change to a weight. After the true word is revealed, the weights change a little, so the right word receives a bigger bet the next time.
  - The same idea still holds when the signal contains more than words. The **signal** is the sequence that the model reads, and it can hold words, sounds and images together.
  - Nothing about the learning changes when sounds and images are added. The only change is what the signal holds.

**Section 11: Text, Speech and Images Arrive in Three Different Forms**

- **An LLM can read only a row of vectors, and not everything arrives in that form.** A **vector** is a list of numbers. Text, speech and images reach the system in three different forms, so two of them have to be converted before the model can read them.
  - **Text is the easy case because it is already a row of pieces.** The sentence "Now crack the egg" separates into "Now," "crack," "the" and "egg." Each piece can become one vector, so text fits what the model reads.
  - **Speech is air pressure changing in time.** The pressure goes up and down without stopping, and there are no words in the sound itself. Nothing in the sound says where one word ends and the next word begins.
  - **An image is a grid of light.** The image of an egg in a pan contains no words either, and its parts are not arranged in a row.

- **The first job is therefore a conversion.** Text, speech and images all have to become rows of vectors, because a row of vectors is all that the LLM can read.
  - Speech and images are alike in one way, because neither one contains words. They are different in another way, because speech changes in time and an image is spread across a grid.
  - Once all three are rows of vectors, one model can read them together.

**Section 12: Speech Becomes a Row of Frame Vectors**

- **Speech is converted by slicing time into short frames.** A **frame** is one short slice of the sound. The speech is cut at regular points in time, and each slice is about 20 milliseconds long.
  - The slices then go through a **speech encoder**. A speech encoder is a neural network that was trained on a large amount of audio.
  - One vector comes out for each slice. Different slices contain different sounds, so their vectors hold different numbers.
  - The vectors stay in time order, so the vector for the first slice comes first in the row.

- **One second of speech becomes 50 vectors.** Each slice lasts about 20 milliseconds, and 50 slices of that length fill one second.
  - The speech is now a row, just like a sentence. A sentence is a row of word vectors, and the sliced speech is a row of frame vectors, so the LLM can read both in the same way.

**Section 13: An Image Becomes a Row of Patch Vectors**

- **An image is converted by cutting it into patches.** A **patch** is one small square piece of the image. The image of an egg in a pan is cut into 16 patches, which is 4 across and 4 down.
  - The patches are then laid out in a row, in **reading order**. Reading order means left to right along the top line, and then left to right along each line below it, the way a page is read.
  - Laying the patches in a row turns the image into a sequence. An image has no order of its own, so reading order gives it one.

- **A vision encoder gives one vector for each patch.** The patches go through the **vision encoder**, and the 16 patches come out as 16 vectors in the same order.
  - The image is now a row of vectors, like a sentence, so the LLM can read it.
  - The grid of 4 by 4 keeps the example simple. Real systems use much smaller patches of 14 to 16 pixels, so one image gives hundreds of vectors.

- **Converting speech and converting an image follow the same plan.** Both are cut into small pieces that stay in order, and an encoder gives one vector for each piece.
  - The difference is what the cutting follows. Speech is cut along time into frames, and an image is cut across space into patches.

**Section 14: One Row with Three Senses**

- **Image patches, speech frames and words are placed in one row.** The image patches come first, the speech frames come next, and the words come last. The words are "Now," "crack" and "the," and the word after them is hidden.
  - The old clues are still there. The words before the gap each help the model to guess the hidden word, exactly as they do when the row holds only text.
  - New clues now come from the other senses. A patch that contains an egg helps to predict the hidden word, and so does the sound of cracking.

- **A clue that crosses from one sense to another is a cross-modal dependency.** A **cross-modal dependency** is a link in which a piece from one sense helps to predict a piece from a different sense. An image patch that helps to predict a word is one example.
  - The game is exactly the same as before. The model guesses the hidden piece from the pieces it can read, and then it learns from how good the guess was.
  - What changes is where the clues come from. With text alone, every clue is a word. In the combined row, a clue can also be an image patch or a speech frame.

**Section 15: Three Views of One Event**

- **One event can be given to the model in three forms.** The example is "three cute puppies." It appears as an image of three puppies, as the phrase spoken aloud, and as the three written words.
  - The image is cut into 18 patches, in 3 rows of 6. Each patch is one piece of the image, as with the egg.
  - The spoken phrase appears as a **spectrogram**, which is a display of sound over time. Time runs from left to right, a higher position means a higher frequency, and a darker area means more energy.
  - Each word sits in its own stretch of time, so "three" comes first, "cute" comes second and "puppies" comes last. Each thin column of the spectrogram is one frame.

- **The image, the sound and the words are three views of one event.** In training, all three go into one row. The model then plays the hide and guess game on that row, in which one piece is hidden and the model guesses it.
  - The speech in this example was made with a speech synthesizer. It is not a recording of a person.

**Section 16: Training Example 1 Predicts the Next Word**

- **In the first training example, the hidden piece is a word.** The row holds the image first, then the sound, then the words. The words are "three" and "cute," and the last word is hidden.
  - With the words alone, many endings fit. "Kittens," "puppies" and "babies" can all follow "three cute," so the bets are spread out and no word is far ahead.
  - The image and the sound add clues. The image contains puppies, and the sound contains the spoken word "puppies."
  - With these clues, the bet piles up on "puppies," and "kittens" and "babies" receive very little.

- **The true word is then revealed, and the model is graded on how much it bet on the truth.** The true word is "puppies," and the model bet 0.85 on it.
  - A large bet on the true word means a small error. Because the error is small, the nudge to the weights is small.
  - If the model had bet only a little on "puppies," the error would have been larger. A larger error gives a larger nudge to the weights.

**Section 17: Training Example 2 Predicts a Sound Frame**

- **In the second training example, the hidden piece is a frame of sound.** The row is put in a new order, with the image first, then the words, then the sound. This is like teaching the model to speak a sentence that it was given.
  - The sound is predicted one frame at a time, from left to right. The frames that come later have not been heard yet.
  - The frame is a column of numbers. Each number says how much energy there is in one frequency band, and there are 16 bands.

- **Three clues help the model to guess the hidden frame.** The first clue comes from the frames already heard. The speaker's voice and the **formants** (frequency regions with strong energy) change smoothly, so the last few frames say a lot about the next one.
  - The second clue comes from the words. The words say which sound should come next, and here it is the vowel in "pup."
  - The third clue comes from the image. The image contains puppies, so it backs up the words. It is the weaker clue in this example.

- **The error is how far each number in the guess is from the true number.** The guess is close to the true frame, but it is not exact. That error nudges the weights.
  - Some systems predict a code for each frame instead of the raw numbers. This is the idea that lets the model talk back.

**Section 18: Training Example 3 Predicts an Image Patch**

- **In the third training example, the hidden piece is a patch of the image.** The row is put in a new order again, with the words first, then the sound, then the image. This is like teaching the model to draw what it was told.
  - The patches are predicted in reading order. The patches that come later have not been drawn yet.

- **Three clues help the model to guess the hidden patch.** The first clue comes from the patches already drawn. Above the hidden patch is background, and to its left are two puppies, so the model has seen what a puppy in this image looks like.
  - The second clue comes from the words. "Three" says that a third puppy must appear, because only two have been drawn. "Puppies" says to expect dog ears.
  - The third clue comes from the sound. The sound carries the same words, so it is a backup for the text.

- **The guess is a blurry puppy ear in the average colour of the first two puppies.** The true patch belongs to a dark puppy, so the biggest error is the colour.
  - The colour is wrong because no clue said that the third puppy is dark. Nothing in the words, the sound or the patches already drawn gave that information.
  - That error nudges the weights. Only systems that also produce images are trained in this way, and systems that only read images usually skip this step.

**Section 19: Every Piece Can Be the Hidden One**

- **Any piece of the row can be the hidden one, and each sense gives a clue in every case.** The hidden piece can be a word, a sound frame or an image patch.
  - For a hidden word, the words "three cute" call for a plural noun. The sound helps because the word was just spoken, and the image helps because it contains puppies.
  - For a hidden frame, the words say which sound comes next. The voice and the formants carry on from the frames before it, and the image backs up which word is being said.
  - For a hidden patch, the word "three" says that one more puppy is coming. The sound gives the same words, heard, and the fur and the background carry on from the patches before it.

- **A clue from the same sense and a clue from another sense do different jobs.** A clue from the same sense mostly says how the signal continues. Grammar, smooth formants, and fur and background are clues of this kind.
  - A clue from another sense mostly says what the thing is. Here the thing is puppies, and there are three of them.
  - This is why training on all three senses together helps. Each sense fills gaps that the others leave.

**Section 20: Talking Back, What Is New and What Stays the Same**

- **For the model to speak, sound is compressed into discrete codes.** A **code** is one item from a fixed set that stands for a short piece of sound. Each code works like a new word added to the vocabulary of the model.
  - The model predicts the next code exactly as it predicts the next word. Producing speech is therefore the same guessing game again.
  - A **decoder** then turns the codes back into a sound wave that can be heard.

- **Three things are new when a model is trained on words, sounds and images.** The first is a shared currency, in which everything becomes vectors in one row. The second is data in which the senses appear together. The third is a schedule that protects what was already learned.
  - **The learning rule stays the same.** The model still finds the dependencies in the signal.
  - The signal has become wider, because it now holds words, sounds and images.
