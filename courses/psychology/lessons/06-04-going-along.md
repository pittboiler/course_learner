# Psychology · Lesson 6.4: Going along

> ⏱ ~15 min · Module 6: Feeling, and other people · Builds on: [3.6 Memories that never happened](03-06-memories-that-never-happened.md), [6.3 Reading other people](06-03-reading-other-people.md) · Unlocks: [6.5 Us and them](06-05-us-and-them.md), [6.6 Who will help?](06-06-who-will-help.md)

## Why this matters

In 1961, in a cellar at Yale, a man in a gray coat told ordinary citizens of New Haven to give a stranger electric shocks. The stranger screamed, begged, and fell silent. Two thirds went on to the last switch. There was no shock, and the stranger was an actor.

This is the best-known experiment in psychology, and what most people know about it is wrong. They have heard that "65 percent of people obey". Milgram ran more than twenty versions. In some nearly all went to the end, and in others hardly anyone did. The interesting thing is what made the difference.

## The idea

There are two reasons to do what others do.

*They may know something.* If everyone runs out of the cinema, you should run too. The others are evidence.

*You don't want to stand apart.* You know better, but saying so is unpleasant. The others are company.

**Asch.** Solomon Asch wanted to separate the two. He showed groups of men three lines and asked which was as long as a fourth. A child could do it: alone, people are wrong less than once in a hundred. But in Asch's group all except one were actors, and on certain rounds they all gave the same wrong answer. The one real subject heard it, looked again, and had to speak.

In 37 percent of these rounds the subjects went along. So they stood firm in *63* percent. A quarter of them never gave in once. Asch himself thought that this was the more important result. The study still works. In Bern in 2023 it gave 33 percent.

And there was one cure. If a single other person in the room said the true answer, people went along only about a quarter as often. One ally is enough.

**Milgram.** Here the pressure comes from an authority and the price is paid by someone else. What pushed people on? The steps were small, 15 volts each. A serious scientist took responsibility. And what stopped them? Seeing the victim, seeing others refuse, or hearing two scientists disagree.

**Norms.** Most of the time nobody orders us. We look at what people do and take it as what is done. This can be used. When American households got a letter that compared their use of electricity with that of their neighbors, they saved about 2 percent. The same rule warns: a poster that complains how *many* people litter tells everyone that littering is normal.

## The formal version

How much should others move you, if all you want is the truth? Suppose that there are two answers, A and B, and that each of $n$ people judges *independently* and is right with chance $p$. All of them say B. Then

$$\boxed{\ \text{odds of B after} = \text{odds of B before} \times \left(\frac{p}{1-p}\right)^{n}\ }$$

*In words:* [each independent voice multiplies the odds once more](../reference.md#weight-of-a-crowd). But if the others only repeat what the first one said, they count as *one* voice, and the exponent is 1.

## Picture

![Percent of people who went to the last switch in ten of Milgram's versions. Someone else pulls the switch 93, no scream heard 65, screams heard 63, learner in the same room 40, own hand on the learner 30, scientist gives orders by telephone 23, two scientists disagree 20, an ordinary person gives the orders 20, two others refuse 10, the teacher may choose the voltage 3.](assets/06-04-fig1.svg)

(Counts from a later analysis. For the two scientists who disagree, Milgram's own book gives 0.)

## Worked examples

**Example 1: when is it wise to go along?** You are 90 percent sure that the answer is A. Three others say B. In tasks like this people are right in 70 percent of cases.

- Odds of B before: $1$ to $9$. One voice counts $0.7/0.3 = 2.33$.
- Independent: $2.33^3 = 12.7$. The odds become $12.7$ to $9$, and B now has a chance of 59 percent. You *should* doubt yourself.
- If the second and third only nod to the first: $2.33$ to $9$, or 21 percent. You should stay with A.

So conformity is not stupid in itself. The mistake is to count nodding heads as witnesses. (The same holds for two eyewitnesses who have talked to each other.)

**Example 2 (why you'd care): read Milgram's table.** Take all the versions in which people could go to the end: 740 people, of whom 323 did. That is 44 percent.

- In the version with screams through the wall it was 25 of 40, or 63 percent.
- With the learner in the same room it was 16 of 40.
- When two others at the table refused, it was 4 of 40.
- When an ordinary person gave the orders, it was 4 of 20.

The same kind of people, the same machine. *So the question "how many people obey?" has no answer.* The question "what makes it easier to refuse?" has three: see the victim, have an ally, doubt the authority. That is useful in any office or hospital.

Is it still so? For ethical reasons nobody may repeat it in full. In 2006 Jerry Burger stopped at 150 volts, the point at which the learner first demands to be let out. There 70 percent were ready to go on, against $82.5$ percent in Milgram's day. With 40 people in each group the difference is no larger than chance might make it.

**What the recordings show.** Later researchers opened Milgram's archive. The man in the gray coat did not keep to his script. He argued with people who wanted to stop. After the study many said that they had not quite believed in the shocks, and those who *had* believed stopped sooner. So the figures are a little too dark. The table as a whole, with its large differences, stands.

**The Stanford prison** has fared worse. In 1971 Philip Zimbardo turned students into guards and prisoners by lot, and within days some guards became cruel. "The situation made them so," it was said for forty years. The archive tells another story. The guards had been told beforehand how to make the prisoners feel powerless, and one who was too mild was urged to be tougher. It was closer to a play than to an experiment. When British researchers tried it again without such coaching, the guards could not even agree among themselves. It is weak evidence for what roles do to people.

## Watch out

- **You might think** those who went on were cruel or blind. Films show them sweating, stammering and pleading. Many asked who would be responsible. They knew that it was wrong, and did not find the door.
- **You might think** you would have stopped at once. So does everyone who is asked. Psychiatrists whom Milgram consulted expected that one in a thousand would go to the end.
- **You might think** people obey anyone in a gray coat. The *order* "you have no other choice, you must go on" worked badly. The appeal to a good cause, to science, worked better.
- **You might think** conformity is always bad. Queues, languages and traffic live by it.

## One-liner

> People go along less than the legend says, and one person who doesn't changes the room.

## Problems

**P1 (🟢)** In an Asch study with 80 people and 12 critical rounds each there were 320 wrong answers. (a) In what percent of the rounds did people go along? (b) With an ally it is a quarter as often. How many wrong answers would you expect? (c) A newspaper writes: "One third of people are conformists." What is wrong with that?

**P2 (🟡)** You are 80 percent sure that a mushroom is edible. Two friends, each right in 75 percent of such cases, say that it is poisonous. (a) How sure are you now that it is poisonous, if they judged independently? (b) And if the second only repeated the first? (c) Why should you leave it in any case?

**P3 (🔴, optional)** A hospital finds that nurses give a wrong dose if a doctor orders it by telephone. (a) Which results in Milgram's table suggest remedies? Name two and turn each into a rule. (b) The hospital instead puts up a poster: "Every week 40 wrong doses are given here!" What do you expect? (c) How would you test one of your rules?

<details>
<summary>Solutions</summary>

**P1.** (a) $320/960 = 33$ percent. (b) About 80. (c) It is a share of *answers* and not of people. Many gave in now and then, some never and a few always.

**P2.** (a) Odds before 1 to 4. The voices count $3 \times 3 = 9$, so 9 to 4: 69 percent. (b) 3 to 4: 43 percent. (c) A mistake in one direction costs a meal, and in the other a life. The threshold for eating must be far below a 43 percent chance of poison ([2.2](02-02-signal-or-noise.md)).

**P3.** (a) *An ally:* two nurses check every unusual dose, and either can stop it. *An authority that is open to doubt:* the order must be repeated and confirmed, or a pharmacist must agree. Also possible: *closeness*, by having the order given at the bedside. (b) Perhaps harm. It tells everyone that wrong doses are normal. (c) Introduce the rule in half of the wards, chosen by lot, and count wrong doses in all of them.

</details>

## Flashback

**From [6.3](06-03-reading-other-people.md):** Someone is loud at a party. Of outgoing people 60 percent are loud at parties, and of quiet people 40 percent. Half of all people are outgoing. How likely is it that this one is?

<details>
<summary>Solution</summary>

The ratio is $1.5$, and the odds are $1.5$ to 1: 60 percent. The act said little, because parties make everyone loud.

</details>

## Connections

- **Backward:** Counting independent voices is what averaging many estimates did in [4.5](04-05-experts-and-formulas.md).
- **Forward:** What happens when "we" and "they" are added is [6.5](06-05-us-and-them.md).
- **Sideways:** Whether such studies show that nobody has a firm character is argued in [`ethics` 4.3](../../ethics/lessons/04-03-modern-virtue-ethics.md). Weber's question, why people take an order as *rightful*, is [`social-theory` 4.3](../../social-theory/lessons/04-03-domination-and-the-three-types-of-authority.md). What historians have made of a police battalion that was ordered to shoot civilians in 1942, and of the few who stepped out, is in [`world-war-2` 6.2](../../world-war-2/lessons/06-02-the-shootings.md).
