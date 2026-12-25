# Psychology · Lesson 3.6: Memories that never happened

> ⏱ ~15 min · Module 3: Learning and memory · Builds on: [2.2 Signal or noise?](02-02-signal-or-noise.md), [3.4 How fast do we forget?](03-04-how-fast-do-we-forget.md), [3.5 How to study](03-05-how-to-study.md)

## Why this matters

Between 1989 and 2020, 375 people in the United States were cleared by DNA tests. They had spent 14 years in prison on average. In 69 percent of the cases an eyewitness had pointed at the innocent person. Most of these witnesses were not lying. They sat in court and were quite sure.

How can an honest person remember something that never happened? And if they can, what is a witness worth? The first answer is unsettling. The second is more hopeful than was thought twenty years ago.

## The idea

We speak of memory as if it were a film. It is more like a story that you tell again each time. A few facts are kept. The rest is filled in on the spot from what is usually so and from what you have heard since. And then the *telling* is stored, not the event.

In 1974 Elizabeth Loftus and John Palmer showed students films of car accidents and asked how fast the cars had been going when they **hit** each other. For other students the verb was **smashed** or **contacted**. The same films gave these average answers, in miles per hour:

*smashed* 40.8, *collided* 39.3, *bumped* 38.1, *hit* 34.0, *contacted* 31.8.

In a second experiment, with another film, students were asked a week later whether they had seen broken glass. There had been none. Those who had heard "smashed" were more than twice as likely to say yes. The question had not only bent the answer. It seems to have gone into the memory.

Later experiments went further. With a few weeks of gentle pressure ("your mother told us about it, just try to picture it") some adults come to remember getting lost in a shopping mall as a child, though it was invented. How many depends on what you count as a memory. One study reported 70 percent for an invented *crime*. Others who read the same interviews found far fewer real memories, and many who only believed the story. The careful statement is: some people, sometimes, quite easily.

So memory is not worthless. It is *evidence that can be contaminated*, like blood on a floor. The first look at it is precious, and every careless question walks across it.

## The formal version

A witness looks at a **lineup**: one suspect and five **fillers** who are known to be innocent. Let $H$ be the chance that a guilty suspect is picked and $F$ the chance that an innocent suspect is. Then by Bayes' rule

$$\boxed{\ \text{odds of guilt after} = \text{odds before} \times \frac{H}{F}\ }$$

*In words:* the [weight of an identification](../reference.md#weight-of-an-identification) is how much more often it happens to the guilty than to the innocent.

$H$ and $F$ are the hits and false alarms of [2.2](02-02-signal-or-noise.md). The fillers are the clever part. If a witness is only guessing, the guess falls on each of six people equally. So the fillers catch five out of six bad guesses, and they show how much guessing is going on.

## Picture

![Average estimated speed for five verbs. smashed 40.8, collided 39.3, bumped 38.1, hit 34.0 and contacted 31.8 miles per hour. The films were the same.](assets/03-06-fig1.svg)

## Worked examples

**Example 1: what one identification is worth.** Suppose a guilty suspect is picked 45 percent of the time. If the police have the wrong person, a witness still picks *someone* in 30 percent of the lineups.

- In a fair lineup the innocent suspect gets one sixth of these: $F = 5$ percent.
- Weight: $45/5 = 9$.
- If the police are right about their suspects half of the time, the odds before are 1 to 1 and afterward 9 to 1: guilty with 90 percent.
- If they put anybody into lineups on a mere hunch and are right one time in five, the odds before are 1 to 4. Afterward they are $9/4$, or 69 percent.

The same witness, just as sure, is worth much less if the police were careless *before* asking.

Now make the lineup unfair. The witness had said "a tall man with a beard", and only the suspect has a beard. Then nearly every guess falls on him. $F$ rises toward 30 percent, and the weight falls to $45/30 = 1.5$. One sentence of bad preparation has destroyed the evidence.

How much guessing is there in reality? In 494 real lineups that were run by computer, more than a third of the witnesses who picked someone picked a filler.

**Example 2 (why you'd care): "I'm absolutely certain."** Jurors are moved by a certain witness. Should they be?

For a long time experts said no. They pointed to trials in which witnesses who were certain had been wrong. But look at *when* they were certain. In most of the DNA cases for which there are records, the witness had been hesitant the first time: "It might be number four, I'm not sure." Then came a nod from the officer, a second lineup with the same man in it, a newspaper photo. By the time of the trial there was no doubt left.

In 2017 John Wixted and Gary Wells, who had long argued on opposite sides, wrote the balance together. At the *first* test, with a fair lineup and an officer who does not know who the suspect is, high confidence goes with high accuracy, and low confidence is a warning. In court, months later, confidence says next to nothing.

So the rule is simple. Test the memory once, cleanly, and write down in the witness's own words how sure they are, at that moment.

**In your own life:** if you want to know what a child or a friend saw, ask "What happened?" and wait. Do not ask "Was he angry?"

## Watch out

- **You might think** a memory with many details and strong feelings must be true. People have vivid and detailed memories of where they were on September 11 that differ from what they wrote down that week.
- **You might think** false memories prove that people who report old abuse are making it up. They prove no such thing. Terrible events are mostly remembered, often too well. What is suspect is a memory that *first appeared* under repeated suggestion.
- **You might think** hypnosis helps to dig out the truth. It produces more details and more confidence, but not more accuracy.
- **You might think** a filler who looks different makes the lineup easier for the witness. It makes it easier for *guessing* to look like knowing.

## One-liner

> A memory is a witness you can question only once without changing the testimony.

## Problems

**P1 (🟢)** In a town a guilty suspect is picked in 40 percent of lineups. When the suspect is innocent, 24 percent of witnesses pick someone. The lineups are fair and have six people. (a) Find $F$ and the weight of an identification. (b) The odds before are 1 to 1. What is the probability of guilt after? (c) And if there were only two people in the lineup?

**P2 (🟡)** An officer asks: "Did you see the knife?" Another asks: "What did he have in his hands?" (a) Which is better, and why? (b) The witness of the first officer says no, and in court two months later speaks of a knife. Give an explanation without any lie. (c) What should have been written down, and when?

**P3 (🔴, optional)** Over a year 200 witnesses are shown lineups of one suspect and five fillers. 80 pick the suspect, 30 pick a filler and 90 pick nobody. (a) If a guess falls on each of the six people equally, about how many of the 80 were guesses that happened to land on the suspect? (b) So what share of the identifications looks like real recognition? (c) Why is that number too optimistic if the suspect stands out?

<details>
<summary>Solutions</summary>

**P1.** (a) $F = 24/6 = 4$ percent. The weight is $40/4 = 10$. (b) $10/11 = 91$ percent. (c) Then $F = 12$ percent, the weight is $3.3$, and the probability is $3.3/4.3 = 77$ percent.

**P2.** (a) The second. "The knife" tells the witness that there was one. (b) The question put a knife into the picture. Each later attempt to remember went over the picture with the knife in it, until it felt like something seen. (c) The witness's own free report, word for word, at the first interview, together with how sure they were.

**P3.** (a) Five fillers together drew 30, so 6 each. About 6 of the 80 were lucky guesses. (b) $74/80 = 93$ percent. (c) Then guesses do not fall equally. They pile up on the suspect, and the fillers no longer show how much guessing there is.

</details>

## Flashback

**From [3.5](03-05-how-to-study.md):** Class A recalls 90 percent right after the lesson and 45 percent a month later, class B 70 and 56 percent. (a) What share did each lose? (b) Which class probably reread, and which was tested?

<details>
<summary>Solution</summary>

(a) $1 - 45/90 = 50$ percent and $1 - 56/70 = 20$ percent. (b) A probably reread and B was tested: rereading starts high and falls fast.

</details>

## Connections

- **Backward:** A lineup is the signal detection of [2.2](02-02-signal-or-noise.md), and filling gaps with the usual is [2.3](02-03-seeing-is-guessing.md).
- **Forward:** Bayes' rule in odds returns in [4.1](04-01-rules-of-thumb.md), where doctors have to use it. Judging faces is [6.3](06-03-reading-other-people.md).
- **Sideways:** When may we rely on what others tell us at all? That is [`epistemology` 4.4](../../epistemology/lessons/04-04-testimony.md). The rule in odds is [`bayesian-statistics` 1.1](../../bayesian-statistics/lessons/01-01-updating-a-belief.md).
