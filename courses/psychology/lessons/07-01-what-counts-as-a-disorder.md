# Psychology · Lesson 7.1: What counts as a disorder?

> ⏱ ~15 min · Module 7: When the mind hurts · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [4.1 Rules of thumb](04-01-rules-of-thumb.md), [5.6 Genes and homes](05-06-genes-and-homes.md) · Unlocks: [7.3 Depression and what helps](07-03-depression-and-what-helps.md), [7.4 Does therapy work?](07-04-does-therapy-work.md)

## Why this matters

If your arm is broken, an X-ray shows it. If you are depressed, nobody can show you a picture. A clinician listens, asks, compares what you say with a list, and gives it a name. That name decides about treatment, sick pay, medication and how you think of yourself.

So one has to ask what kind of thing such a name is. Is it like a broken arm? Like high blood pressure, where somebody had to draw a line? Or like "weed", a word for plants that we do not want? And if you go to a second clinician, will they give you the same name?

(This module reports research. It cannot tell you what *you* have. If you are worried about yourself or someone else, talk to a doctor.)

## The idea

Clinicians all over the world use two handbooks, the DSM and the ICD. They work with lists. For *major depression* the American list has nine signs, among them low mood, loss of interest, poor sleep, tiredness, feelings of guilt and trouble concentrating. You need at least five for two weeks. One of them has to be low mood or loss of interest. And they must cause real trouble in your life.

Why lists? Because before 1980 two psychiatrists often could not agree on the same patient. With lists they agree more often. That is a gain in *reliability*. But a list is a convention. Nothing in nature says that four signs are health and five are illness.

Three findings show how these names differ from a broken arm.

*The boxes are wide.* One can count in how many ways the rule for depression can be fulfilled. There are 227. Two people with the same diagnosis may share only a single sign.

*The boxes overlap.* Whoever has one disorder often has another, or gets one later. In the New Zealand town of Dunedin, 1,013 people were followed from birth. Of those who ever had a disorder, 85 percent had more than one kind by the age of 45.

*There is no gap.* As with height or extraversion ([5.5](05-05-five-numbers-for-a-person.md)), most signs shade off from none to many without a break.

Many researchers would therefore rather give *scores* than names. Others reply that a doctor must finally decide: treat or not? For that one needs a line, as with blood pressure.

Does it follow that disorders are invented? No. The suffering is real, it runs in families, it shortens lives, and treatment helps. The *border* is made by people. The trouble is not.

## The formal version

How well do two clinicians agree? Simple counting misleads. If only 5 percent of patients have a disorder and both clinicians always say "no", they agree in 100 percent of cases and know nothing. So take off the agreement that chance alone would give. Let $p_o$ be the agreement observed and $p_e$ the agreement expected by chance:

$$\boxed{\ \kappa = \frac{p_o - p_e}{1 - p_e}\ }$$

*In words:* [kappa](../reference.md#kappa) is the share of the possible agreement *beyond chance* that was reached. One is perfect and zero is a coin toss. It has the same form as the correction for guessing in [6.1](06-01-what-are-feelings-for.md).

If the first says "yes" with share $a$ and the second with share $b$, then $p_e = ab + (1-a)(1-b)$.

## Picture

![Agreement beyond chance between two clinicians who saw the same patients at different times: post-traumatic stress 0.67, schizophrenia 0.46, major depression 0.28, generalized anxiety 0.20. Zero is chance and one is perfect.](assets/07-01-fig1.svg)

These are results from trials in American and Canadian clinics in which the DSM of 2013 was tested before it was printed.

## Worked examples

**Example 1: 84 percent agreement is not much.** Two clinicians see the same 100 patients. Each diagnoses the disorder in 20. In 12 cases both do, and in 72 neither does.

- Observed: $p_o = 0.84$. That sounds excellent.
- By chance: $p_e = 0.2 \times 0.2 + 0.8 \times 0.8 = 0.68$.
- $\kappa = (0.84 - 0.68)/(1 - 0.68) = 0.5$.

So they reached half of what was to be reached. Of the 20 patients whom the first clinician gave the diagnosis, the second confirmed 12.

**Example 2 (why you'd care): how many people are ill?** A large American survey of 2005 found that 46 percent have a disorder at some time in their lives. In Dunedin it was 86 percent by the age of 45. How can that be?

In the survey, people were asked *once* and had to remember. In Dunedin they were asked nine times over the years, always about the past year. People forget ([3.4](03-04-how-fast-do-we-forget.md)). The second number is the better one.

You can read 86 percent in two ways. "Everyone is being declared sick." Or: "Trouble of the mind is like trouble of the body. Nearly everyone has it at some time, mostly not for ever, and nobody needs to be ashamed." The researchers themselves argue for the second. Those who never had anything were the exception, one in seven.

It starts early. Of those who ever had a disorder, 59 percent had their first by the age of 15. So the years in school matter.

**What about causes?** One searched for "the gene for depression" for decades. In 2019 the 18 most studied genes were tested with up to 443,000 people, and none did better than genes picked at random. There are thousands of tiny influences, as in [5.6](05-06-genes-and-homes.md). No blood test and no brain scan can make a diagnosis of depression or schizophrenia today.

## Watch out

- **You might think** a diagnosis explains. "He doesn't get up because he has depression" is close to a circle, since not getting up is among the signs that gave it the name. It tells you what usually goes with it, how it usually runs, and what has helped others.
- **You might think** you recognize yourself in every list. So does everyone. The signs become a disorder by their *number*, how long they last and how much they disturb your life.
- **You might think** a test on the internet can tell. Most are made to miss nobody, and so they give many false alarms. With a rare disorder most "positives" are healthy ([4.1](04-01-rules-of-thumb.md)).
- **You might think** people with disorders are dangerous. Most are never violent, and they are more often the victims.

## One-liner

> The suffering is found, and the line around it is drawn.

## Problems

**P1 (🟢)** Two clinicians see 200 patients. Both say "yes" in 50 cases and both say "no" in 110. Each says "yes" to 70 in all. (a) Find $p_o$. (b) Find $p_e$. (c) Find $\kappa$.

**P2 (🟡)** A questionnaire for a disorder finds 90 percent of the ill and gives a false alarm for 15 percent of the healthy. (a) At a school 4 percent of the pupils are ill. How likely is it that a pupil with a positive result is ill? (b) In a clinic half of those who come are ill. And there? (c) What is the questionnaire good for at the school?

**P3 (🔴, optional)** A new handbook lowers the number of signs needed from five to four. (a) What happens to the share of people with the diagnosis? (b) What happens to the *average* severity of those diagnosed, and to the success rate of doing nothing? (c) Ten years later a newspaper writes: "Twice as many ill, but treatment is ever more successful!" Comment.

<details>
<summary>Solutions</summary>

**P1.** (a) $160/200 = 0.80$. (b) $0.35^2 + 0.65^2 = 0.545$. (c) $0.255/0.455 = 0.56$.

**P2.** (a) Of 1,000 pupils 40 are ill, and 36 are found. Of the 960 healthy ones 144 are false alarms. $36/180 = 20$ percent. (b) $45/(45 + 7.5) = 86$ percent. (c) As a first sieve. Who tests positive should get a proper talk, and not a diagnosis.

**P3.** (a) It rises. (b) The new cases are milder, so the average severity falls. Mild cases more often get well by themselves, so more people recover even without treatment. (c) Both may come from moving the line alone. Nobody need have become more ill, and no treatment better. One would have to count with the *same* line in both years.

</details>

## Flashback

**From [6.6](06-06-who-will-help.md):** Each of four bystanders helps with a chance of 40 percent. How likely is it that someone helps?

<details>
<summary>Solution</summary>

$1 - 0.6^4 = 87$ percent.

</details>

## Connections

- **Backward:** Kappa is the reliability of [1.2](01-02-measuring-what-you-cannot-see.md) for yes-or-no judgments.
- **Forward:** The next lessons take three groups of disorders in turn: [7.2](07-02-fear-that-feeds-itself.md), [7.3](07-03-depression-and-what-helps.md), [7.5](07-05-when-wanting-takes-over.md).
- **Sideways:** Biologists have the same quarrel about where one species ends and the next begins: [`evolution-ecology` 2.1](../../evolution-ecology/lessons/02-01-what-is-a-species.md). How little the brain can yet tell about such disorders is [`neuroscience` 4.4](../../neuroscience/lessons/04-04-disease-a-taste.md).
