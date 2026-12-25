# Psychology · Lesson 5.2: Learning to talk

> ⏱ ~15 min · Module 5: Growing up and being different · Builds on: [3.1 Learning from surprise](03-01-learning-from-surprise.md), [5.1 What babies know](05-01-what-babies-know.md) · Unlocks: [5.3 The first bond](05-03-the-first-bond.md)

## Why this matters

Listen to a language that you do not know. Where does one word stop and the next begin? You cannot hear it, because there are no gaps. *Speakersdonotpausebetweenwords.* The breaks that you hear in your own language are put there by you.

A baby has no dictionary to help. Yet by its first birthday it knows words, and by its fourth it uses a grammar that no linguist has fully written down. How does it get in?

## The idea

In 1996 Jenny Saffran and her colleagues played eight-month-old babies a stream of nonsense from a machine: *bidakupadotigolabubidaku…* There were no pauses and no stress. Hidden in it were four "words" such as *bidaku* and *golabu*, in random order. After only two minutes the babies listened differently to the words than to pieces cut across the borders (*kupado*).

What had they picked up? Inside a word one syllable is always followed by the same next one. After *bi* comes *da*. At the end of a word anything can come next. So the *predictability* drops at each border. A child who notices what follows what can find the words without knowing what any of them means.

This settled an old quarrel only in part. B. F. Skinner had thought that children learn language as pigeons learn to peck, by reward. In 1959 Noam Chomsky tore this apart. Children say things that they have never heard. Parents correct facts, not grammar. And all children arrive at nearly the same rules from patchy examples. So much must be built in, he argued.

Here is the kind of thing he meant. A child of two says *went*. A year later the same child says *goed*. No adult ever said that, and nobody rewarded it. The child has discovered a rule, "add *-ed*", and applies it where it does not belong. It gets worse because it has understood something.

How much is built in and how much is learned is still fought over. Saffran's babies showed that the learning part is stronger than had been believed. Computer models that learn only by predicting the next word have made that point louder. But they need vastly more text than any child hears. Whatever children do, they do it with very little.

## The formal version

Let $X$ and $Y$ be two syllables. The **transition probability** from $X$ to $Y$ is

$$\boxed{\ P(Y \mid X) = \frac{\text{how often } XY \text{ occurs}}{\text{how often } X \text{ occurs}}\ }$$

*In words:* [when you hear X, how often does Y come next](../reference.md#transition-probability)? Put a border wherever it drops.

And to see how often a child bends a rule, count

$$\text{overregularization rate} = \frac{\text{irregular verbs with } \textit{-ed}}{\text{all past forms of irregular verbs}}.$$

*In words:* the [share of forms like *goed*](../reference.md#overregularization) among all the times when the child had the chance to make one.

## Picture

![Predictability of the next syllable in the stream bi-da-ku-pa-do-ti-go-la-bu. Within a word it is 1. From ku to pa and from ti to go it falls to one third. The dips are the word borders.](assets/05-02-fig1.svg)

## Worked examples

**Example 1: finding a word in English.** In what one mother says to her baby, *pre* (as in *pretty*) occurs 50 times. It is followed by *ty* 40 times. The syllable *ty* occurs 60 times, and *ba* follows it 6 times.

- $P(ty \mid pre) = 40/50 = 0.8$.
- $P(ba \mid ty) = 6/60 = 0.1$.

So in *prettybaby* there is a cliff after *pretty*. The child cuts there and has found two words, before knowing that one of them is itself.

In Saffran's stream the borders were just as clear. There were four words, and none followed itself, so after each word one of three others came: $1/3$ against $1$ inside the word. Real speech is messier, but it brings more help: melody, stress and faces.

**Example 2 (why you'd care): how bad is *goed*?** Parents tell these stories, and so it seems that children do it all the time. Gary Marcus and others went through 11,521 past forms of irregular verbs from 83 children. The typical rate was $2.5$ percent.

So *went* and *goed* live side by side, and *went* usually wins. (With some verbs and in some children *goed* wins for months.) The step back is smaller than it sounds. The rule steps in now and then, when the memory of *went* does not come fast enough. That is a retrieval failure as in [3.4](03-04-how-fast-do-we-forget.md), and not a stupid belief. It also tells you what to do about it. Nothing. Say "Yes, she *went* home" and go on.

**Is there a deadline?** In 2018 a grammar quiz on the internet was taken by almost 670,000 people. From their ages and years of practice the authors worked out how fast people *learn* grammar at each age. The speed stays high until about 17 and then falls. That is much later than was thought. Those who started before 10 or so could reach the level of natives. Those who began at 15 had too few fast years left. (Others who looked at the same data doubt whether there is one sharp age.) Accents close earlier. So a language at 30 is quite possible. A perfect accent is rare.

## Watch out

- **You might think** a poor child hears 30 million fewer words by age four than a rich one. This famous number came from 42 families. A later study with other communities did not find such a gap, and it found large differences *within* each group. Talking *with* children matters more than the number of words around them.
- **You might think** baby talk holds children back. The high, slow, singing voice makes borders clearer. Babies prefer it.
- **You might think** two languages confuse a child. Bilingual children know somewhat fewer words in each language and as many in both together. Mixing the two is a skill, not a muddle.
- **You might think** television teaches babies to talk. Small babies learn sounds of a foreign language from a person in the room and learn little or nothing from the same person on a screen.

## One-liner

> A child finds words where the next sound becomes hard to guess.

## Problems

**P1 (🟢)** In a stream *mo* occurs 30 times and is followed by *ki* 27 times. *ki* occurs 45 times and is followed by *ra* 9 times. (a) Find both transition probabilities. (b) Where would a baby put the border in *mokira*? (c) What if *ki* were followed by *ra* 40 times?

**P2 (🟡)** In recordings of a girl of three there are 240 correct irregular past forms (*went, ate, saw*) and 10 like *eated*. (a) Find her rate. (b) Her father says: "She always gets it wrong." Why does he think so? Use [4.1](04-01-rules-of-thumb.md). (c) Is she likely to say *eated* more often for common verbs or for rare ones?

**P3 (🔴, optional)** Immigrants who arrived at 5 speak better than those who arrived at 25. (a) Which two explanations are mixed up if you test everyone ten years after arrival? (Think of *age now* and *age at arrival*.) (b) What if you test all of them at age 45? (c) Why did the study of 2018 need so many people?

<details>
<summary>Solutions</summary>

**P1.** (a) $27/30 = 0.9$ and $9/45 = 0.2$. (b) *moki | ra*. (c) Then it is $40/45 = 0.89$, there is no drop, and *mokira* looks like one word.

**P2.** (a) $10/250 = 4$ percent. (b) Availability. *Eated* is funny and sticks in the mind, and nobody notices *ate*. (c) For rare ones. The irregular form of a rare verb is less firmly stored, so the rule is faster more often.

**P3.** (a) Both groups have had ten years, so practice is equal. But those who came at 5 are now 15 and the others 35. You cannot tell whether an early *start* helps or whether young people simply do better on tests. (b) Then age now is equal, but the early ones have had 40 years of practice and the late ones 20. (c) Age now, age at start and years of practice hang together (one is the difference of the other two). To pull them apart you need many people with every combination, and small steps in skill at each age.

</details>

## Flashback

**From [5.1](05-01-what-babies-know.md):** In a study 36 of 64 babies reach for the red toy. (a) Find $z$. (b) Is there a sign of a preference?

<details>
<summary>Solution</summary>

(a) $s = 0.5625$ and $\sqrt{0.25/64} = 0.0625$, so $z = 0.0625/0.0625 = 1.0$. (b) No. An accident of that size is quite ordinary.

</details>

## Connections

- **Backward:** Learning from what follows what is the rule of surprise in [3.1](03-01-learning-from-surprise.md), applied to sound.
- **Forward:** Words come from people. What children need from people first is [5.3](05-03-the-first-bond.md).
- **Sideways:** How much the last symbol tells you about the next one is measured by conditional entropy: [`information-theory` 1.2](../../information-theory/lessons/01-02-joint-conditional-entropy-chain-rule.md). Philosophy had a behaviorism of its own, which fell to a different argument: [`philosophy-of-mind` 2.1](../../philosophy-of-mind/lessons/02-01-behaviourism-and-the-identity-theory.md).
