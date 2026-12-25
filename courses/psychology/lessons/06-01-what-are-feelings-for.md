# Psychology · Lesson 6.1: What are feelings for?

> ⏱ ~15 min · Module 6: Feeling, and other people · Builds on: [1.4 Why famous findings failed](01-04-why-famous-findings-failed.md), [2.3 Seeing is guessing](02-03-seeing-is-guessing.md) · Unlocks: [6.2 Does money buy happiness?](06-02-does-money-buy-happiness.md), [7.2 Fear that feeds itself](07-02-fear-that-feeds-itself.md)

## Why this matters

You round a corner in the woods and there is a bear. Your heart pounds, your mouth is dry, you run. In what order?

Common sense says: I see the bear, I am afraid, *therefore* my heart pounds. In 1884 William James turned it around. I see the bear, my body reacts, and my *feeling* of the pounding body is the fear. "We feel sorry because we cry," he wrote. It sounds absurd, and it has kept psychology busy for 140 years, because if it is even partly true, you could change what you feel by changing what you do.

## The idea

Three families of theories compete. Each says something different about what comes first.

**The body leads** (James). Every emotion is the perception of a bodily state. So changing the face or the breath should change the feeling. And each emotion should have its own bodily pattern.

**The body plus a label** (Stanley Schachter). The body only says "something is up", with a racing heart. The mind looks around for a reason and names it. Then the same arousal could become love or fear, depending on where you are.

**The judgment leads** (appraisal theories). You feel what an event *means* for you. A bear in a zoo does nothing. Losing something makes you sad. Losing it through someone's fault makes you angry. Not yet having lost it makes you afraid.

How have they fared? Appraisal does the best. It explains why two people at the same funeral feel different things. And it can be used: if you change what an event means to you, you will change the feeling.

The body helps, but little. Making a happy face does make people report slightly more happiness. The effect is real and small. Bodily patterns exist, but they overlap so much that nobody can read an emotion off a pulse.

The idea of the label has aged worst. The story that is always told for it is worked out below, and it does not hold much weight.

What are feelings *for*? They are fast programs. Fear stops digestion and sends blood to the legs before you have finished thinking. Disgust keeps things out of the mouth. Anger tells others that you will not put up with this. They were shaped for a world of bears and spoiled meat, and so they sometimes go off at exams and emails.

## The formal version

Many studies ask: can people read a feeling in a face? They show a photograph and offer $k$ words to choose from. Someone who guesses blindly is right with chance $1/k$. If a share $p$ of the answers is correct, the share that is truly recognized is

$$\boxed{\ p_{\text{true}} = \frac{p - 1/k}{1 - 1/k}\ }$$

*In words:* [take off what guessing would have given](../reference.md#correction-for-guessing). Zero means pure guessing and one means always knowing.

(Why it works: those who know, a share $q$, are always right. The rest guess. So $p = q + (1 - q)/k$. Solve for $q$.)

For the difference of two shares $p_1$ and $p_2$ in groups of $n_1$ and $n_2$ people, with $\bar p$ the share in both groups together, the typical accident is

$$\sqrt{\bar p\,(1 - \bar p)\left(\tfrac1{n_1} + \tfrac1{n_2}\right)}.$$

*In words:* the [accident in a difference of shares](../reference.md#difference-of-two-shares).

## Picture

![Effect of four ways of handling a feeling, in standard deviations: taking another point of view 0.45, seeing the event in a new light 0.36, distraction 0.27, and trying not to feel it minus 0.04.](assets/06-01-fig1.svg)

The numbers come from 306 comparisons in which people were shown sad or frightening things and told how to deal with their feelings.

## Worked examples

**Example 1: the bridge.** In 1974 men who had just crossed either a high, swaying bridge or a low, solid one were met by an attractive woman with a questionnaire. She gave them her telephone number. From the high bridge 9 of 18 called later, and from the low one 2 of 16. The explanation: the men took their pounding hearts for love.

- Shares: 50 percent and $12.5$ percent. Difference: $37.5$ points.
- Together $11/34 = 0.32$ called. Accident: $\sqrt{0.32 \times 0.68 \times (1/18 + 1/16)} = 0.16$.
- $0.375/0.16 = 2.3$ typical accidents. "Significant", but on 34 men.

Two objections. By [1.4](01-04-why-famous-findings-failed.md) a result from so few people is probably too large. And by [1.3](01-03-cause-or-company.md) the men were not assigned to bridges by lot. Those who choose a swaying bridge may be the kind who also ring up strangers. The authors knew this and added other checks. The story has survived because it is good and not because it is strong.

**Example 2 (why you'd care): reading faces.** For fifty years it was taught that six feelings have the same face in all peoples. The main evidence: people everywhere match photos to words far better than chance. Suppose 58 percent are right with six words to choose from.

- $(0.58 - 0.167)/(1 - 0.167) = 0.50$. Half is truly recognized. That is a good deal, and a good deal less than "universal".

Three more facts complete the picture. People read faces of their *own* group better than others', so there are dialects. The photos were *posed* by actors, and the words were given. If people are asked to say freely what they see, they agree less. And in real life people who are angry scowl only some of the time, and also scowl when they are thinking.

So a machine that "detects emotions" from a camera, as some firms sell to employers and police, reads *faces*. It does not read feelings. A review by five leading researchers of quite different views came to this conclusion in 2019.

**What helps when a feeling is too much?** Look at the figure. Seeing the event in a new light ("the examiner is tired and not angry with me") and taking the view of an outsider help. So does distraction. Hiding the *expression* can be done. Commanding yourself *not to feel it* does nothing.

## Watch out

- **You might think** feelings are the enemy of reason. People with damage to the parts of the brain where the two meet do badly at simple everyday choices, though their logic is intact.
- **You might think** letting anger out makes it go away. Hitting a pillow while thinking of the offender keeps anger up or raises it.
- **You might think** the pen between the teeth is dead, and with it every link from face to feeling. The pen is in doubt ([1.4](01-04-why-famous-findings-failed.md)), the link is not. In a study with nearly 3,900 people from 19 countries, copying a happy face or making one on purpose did lift mood a little.
- **You might think** everyone has the same feelings under different names. Languages cut them up differently, and it is an open question how much of the feeling goes along with the word.

## One-liner

> You feel what an event means to you, so the meaning is the best handle.

## Problems

**P1 (🟢)** In a study with four words to choose from, 70 percent of the answers are correct. (a) Correct for guessing. (b) Another study with two words has 80 percent. In which one do people recognize more? (c) What would "50 percent correct" mean with two words?

**P2 (🟡)** For each reaction say what the *appraisal* is: (a) A friend forgets your birthday and you are angry. (b) A friend forgets your birthday and you are sad. (c) A friend forgets your birthday and you are relieved. (d) What does this show about theories in which the event causes the feeling?

**P3 (🔴, optional)** In a new trial people are sent over a swaying or a solid bridge *by lot*, 100 to each. Of the first 24 call and of the others 18. (a) How large is the typical accident? (b) What do you conclude? (c) How many typical accidents would it be if the shares were as in 1974, 50 and $12.5$ percent?

<details>
<summary>Solutions</summary>

**P1.** (a) $(0.70 - 0.25)/0.75 = 0.60$. (b) $(0.80 - 0.50)/0.50 = 0.60$. The same. (c) Pure guessing.

**P2.** (a) "They could have remembered, so it is their fault." (b) "I have lost something: I am not important to them." (c) "Now I need not give a party." (d) The event is the same three times. What differs is what it means, so the event alone does not fix the feeling.

**P3.** (a) $\bar p = 0.21$: $\sqrt{0.21 \times 0.79 \times 0.02} = 0.058$. (b) The difference is $0.06$, one typical accident. No sign of an effect, though a small one is not excluded. (c) $\bar p = 0.3125$, the accident is $0.066$, and $0.375/0.066 = 5.7$. An effect as large as the old one could not have been missed.

</details>

## Flashback

**From [5.6](05-06-genes-and-homes.md):** For a trait $r_{MZ} = 0.55$ and $r_{DZ} = 0.30$. Find $A$, $C$ and $E$.

<details>
<summary>Solution</summary>

$A = 0.50$, $C = 0.05$, $E = 0.45$.

</details>

## Connections

- **Backward:** A feeling is a guess about what an event means, as seeing is a guess about what is out there ([2.3](02-03-seeing-is-guessing.md)).
- **Forward:** When fear goes off without a bear, it becomes a disorder: [7.2](07-02-fear-that-feeds-itself.md).
- **Sideways:** Whether a feeling is *about* something, or just a sensation, is a question for [`philosophy-of-mind` 3.2](../../philosophy-of-mind/lessons/03-02-representationalism-and-higher-order-theories.md). How the body's alarm works is [`physiology` 3.4](../../physiology/lessons/03-04-endocrine-axes.md).
