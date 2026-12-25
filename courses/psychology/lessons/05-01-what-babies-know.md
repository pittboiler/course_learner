# Psychology · Lesson 5.1: What babies know

> ⏱ ~15 min · Module 5: Growing up and being different · Builds on: [1.4 Why famous findings failed](01-04-why-famous-findings-failed.md), [2.1 Just noticeable](02-01-just-noticeable.md) · Unlocks: [5.2 Learning to talk](05-02-learning-to-talk.md), [5.3 The first bond](05-03-the-first-bond.md)

## Why this matters

Show a baby of seven months a toy. Then put a cloth over it. The baby, who was just reaching for it with both hands, stops, looks about and does something else. As if the toy no longer existed.

Jean Piaget, who watched his own three children with endless patience, concluded that for a small baby it really no longer exists. Fifty years later others showed that babies of four or five months *stare* when a hidden object seems to vanish. As if they knew very well.

Who is right? And how would you find out what goes on in someone who cannot speak, point, or follow an instruction? This lesson is about a clever method and about its limits.

## The idea

Babies cannot answer questions. But they get bored. If you show them the same thing again and again, they look away sooner each time. Show something they find *new*, and they look longer. So looking time can serve as an answer. Let a baby see an event that breaks a rule, such as a box that seems to pass through another box. If the baby looks longer than at a normal event, it has noticed something.

With this method babies seem to know a good deal. At six months they tell 8 dots from 16, but not 8 from 12. They need twice as many, and 16 against 32 works as well. That is Weber's law ([2.1](02-01-just-noticeable.md)) again: ratios, not amounts. By nine months they manage 8 against 12. They follow a face from the first day. They seem to expect things to go on existing.

Piaget's own picture was of **stages**. The child builds up its mind by acting on the world. First it knows only what it can do. Around eight months it begins to look for hidden things. A child of four thinks there is more juice when you pour it into a taller glass. At seven it laughs at the question. The order of these steps is confirmed all over the world. The idea that a child *is* "in a stage", in all things at once, is not. The same child may understand number and fail with juice, and a few hints move the ages about.

Now the doubt. "The baby looks longer" is a fact. "The baby *knows* that objects are solid" is an interpretation. It may simply be that there was more to see. And there is a second trouble, which you know from [1.4](01-04-why-famous-findings-failed.md). Babies fall asleep, cry and have to be fed. Most of these studies had 16 to 32 of them. So the field went through the test that we met there, and it was a hard one.

## The formal version

Suppose that $n$ babies each make a choice between two things, and a share $s$ picks the first. If they were tossing coins, $s$ would be scattered around $0.5$ with a spread of $\sqrt{0.25/n}$. So measure

$$\boxed{\ z = \frac{s - 0.5}{\sqrt{0.25/n}}\ }$$

*In words:* the [distance from a coin toss](../reference.md#distance-from-a-coin-toss), counted in typical accidents. Beyond about 2 it is hard to put down to chance.

The other side of the same formula: 95 percent of accidents lie within $\pm 1.96\sqrt{0.25/n}$. For 16 babies that is $\pm 25$ percentage points, and for 302 it is $\pm 6$.

## Picture

![Two results for the question whether babies prefer a helper. In 2007, 14 of 16 babies chose the helper, 88 percent. In 2025, 49 percent of 302 babies did. Bars show the range that coin tosses would cover: from 25 to 75 percent for 16 babies, and from 44 to 56 for 302.](assets/05-01-fig1.svg)

## Worked examples

**Example 1: good babies.** In 2007 babies of ten months saw a little puppet show. A round character tries to climb a hill. One figure helps it up, and another pushes it down. Then the baby may choose one of the two. Of 16 babies, 14 took the helper.

- $s = 0.875$ and $\sqrt{0.25/16} = 0.125$, so $z = 0.375/0.125 = 3$.

That is very unlikely for coin tossers. The newspapers wrote that babies are born with a sense of right and wrong.

In 2025, 37 laboratories on five continents published the result of repeating it together, with a plan written down beforehand. Of the 302 babies who saw this show and made a choice, 149 took the helper, $49.3$ percent.

- $\sqrt{0.25/302} = 0.029$, so $z = -0.007/0.029 = -0.2$. A coin.

What went wrong in 2007? Nobody cheated. Perhaps it was luck, or the shows differed in some detail that mattered. The authors of the new study include people who had believed in the effect. It does not show that babies have no moral sense. It shows that *this* test does not reveal one.

**Example 2 (why you'd care): what is well established?** Sort the claims by how they were tested.

*Firm.* Babies tell large ratios of number apart. They prefer faces and their mother's voice. The order of Piaget's steps holds. And one result about older children has been found in country after country. Show a child a doll that puts a ball in a basket and leaves. Another doll moves the ball to a box. Where will the first one look? At three most children say "in the box", where the ball is. At about four and a half they say "in the basket". They have understood that someone can believe what is not so. It is one of the great steps of a human life.

*Open.* Whether babies of 15 months already understand false beliefs, as some looking studies claimed. When these were repeated, the results were weak and mixed.

For parents this is a comfort. Nothing in this lesson requires flash cards. Babies learn from people who look at them, talk to them and answer.

## Watch out

- **You might think** that a baby who does not search does not know. Searching needs reaching, planning and holding something in mind. Failing the task can mean lacking any one of these.
- **You might think** that a baby who stares does know. Longer looking has several causes, and sometimes babies look longer at what is *familiar*.
- **You might think** "inborn" and "learned" are the only choices. A newborn's brain is set up to learn some things very fast from very little.
- **You might think** early means better. Babies who walk at ten months do not become better walkers.

## One-liner

> A baby's look is an answer, but you must be very careful about what you asked.

## Problems

**P1 (🟢)** In a study 15 of 20 babies look longer at an "impossible" event. (a) Find $z$. (b) Within which range would coin tossers fall 95 percent of the time? (c) Would you print the headline "Babies understand physics"?

**P2 (🟡)** Babies of six months need a ratio of 1 to 2. (a) Which pairs can they tell apart: 4 and 8, 10 and 15, 12 and 24, 30 and 40? (b) At nine months they manage 2 to 3. Which pairs are added? (c) What is odd about calling this "counting"?

**P3 (🔴, optional)** A baby of nine months finds a toy under cloth A several times. Then you hide it, before its eyes, under cloth B. It searches under A. (a) Piaget said that the baby ties the object to the place where its own action found it. Give a rival explanation from Module 3. (b) If you let the baby search *at once* instead of after 3 seconds, the error becomes rare. Which explanation does that support? (c) How many babies would you test to notice an error rate of 65 percent instead of 50, if you want $z = 3$?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.25/\sqrt{0.25/20} = 0.25/0.112 = 2.2$. (b) $50 \pm 22$, so 28 to 72 percent. (c) No. It is one small study just beyond the range of chance, and there may be simpler reasons why the event was looked at.

**P2.** (a) 4 and 8, 12 and 24. (b) 10 and 15. (30 and 40 is 3 to 4, still too close.) (c) Counting would tell 8 from 9 as surely as 8 from 16. This is a rough sense of quantity.

**P3.** (a) Reaching to A was rewarded several times and has become a small habit ([3.2](03-02-rewards-and-habits.md)), while the memory of B fades from the short shelf ([3.3](03-03-the-short-shelf.md)). (b) The rival one. If the baby believed that objects belong to places, waiting should make no difference. (c) $0.15/\sqrt{0.25/n} = 3$ gives $\sqrt n = 3 \times 0.5/0.15 = 10$, so 100 babies.

</details>

## Flashback

**From [4.5](04-05-experts-and-formulas.md):** A judge's inner rule is worth $r = 0.5$, and repeated judgments of the same case correlate at $0.64$. (a) How accurate is the judge? (b) How accurate would the written-down rule be?

<details>
<summary>Solution</summary>

(a) $0.5 \times \sqrt{0.64} = 0.40$. (b) $0.50$.

</details>

## Connections

- **Backward:** The range $\pm 25$ points for 16 babies is the small-study problem of [1.4](01-04-why-famous-findings-failed.md).
- **Forward:** The next step, words, comes in [5.2](05-02-learning-to-talk.md).
- **Sideways:** What is prepared in the brain before any experience, and how, is [`neuroscience` 2.5](../../neuroscience/lessons/02-05-development-and-wiring.md). Whether a belief can be *justified* without experience is another question, for [`epistemology` 4.1](../../epistemology/lessons/04-01-a-priori-knowledge.md).
