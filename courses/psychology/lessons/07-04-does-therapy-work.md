# Psychology · Lesson 7.4: Does therapy work?

> ⏱ ~15 min · Module 7: When the mind hurts · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [1.3 Cause or company?](01-03-cause-or-company.md), [7.1 What counts as a disorder?](07-01-what-counts-as-a-disorder.md), [7.2 Fear that feeds itself](07-02-fear-that-feeds-itself.md), [7.3 Depression and what helps](07-03-depression-and-what-helps.md) · Unlocks: [7.6 Are phones making the young unhappy?](07-06-are-phones-making-the-young-unhappy.md)

## Why this matters

There are said to be more than 500 kinds of therapy, and each has patients who swear by it. So do healing stones. If people who feel bad go to someone kind for three months, most of them feel better at the end. Does that show that therapy works?

You have the tools by now. The answer turns on one question that the brochure rarely answers: *what happened to the people it was compared with?*

## The idea

The comparison can be made easy or hard, and the size of the effect depends on it.

**The waiting list** is the easiest. Half begin at once and the others are told: in three months. That seems fair. But whoever is waiting does nothing else about it. They have just been told that help will come *later*. They may do worse than people who were never promised anything.

**Usual care** is harder. The others see their own doctor and get what one normally gets.

**A placebo therapy** is the hardest. The others get just as many hours with someone just as kind, but without the part that is supposed to work.

A drug trial has one more advantage: nobody knows who has the drug. In therapy everyone knows. Whoever hoped for a place and got it reports more progress. That can't be avoided, but one should remember it.

What comes out? *Therapy works.* For depression this has been shown in hundreds of trials with tens of thousands of patients. At the end it does about as well as medicine. After half a year to a year it seems to do better, perhaps because one has learned something that stays.

The second finding is a blow to many schools. *The well-known therapies hardly differ from each other.* Cognitive behavioral therapy leads the others by $g = 0.06$. In 1936 someone quoted the dodo in *Alice in Wonderland*: everybody has won, and all must have prizes.

Why should that be? Perhaps because what works is what they *share*: someone who listens and does not judge, a reason for the misery that makes sense, a plan, and the hope that comes from it. The better patients and therapists get on, the better the result, at $r = 0.28$ over 295 studies. (But which way does it run? Whoever is getting better likes their therapist more.)

The dodo is not right about everything. For fears, exposure is an active ingredient ([7.2](07-02-fear-that-feeds-itself.md)). It is mainly for depression that the ways seem to be equal.

## The formal version

Let $p_T$ be the share of patients who recover with the treatment and $p_C$ the share in the comparison group. The **number needed to treat** is

$$\boxed{\ \text{NNT} = \frac{1}{p_T - p_C}\ }$$

*In words:* [how many people must be treated for one more to recover](../reference.md#number-needed-to-treat) who would not have done so otherwise. The smaller, the better. An NNT of 1 would be a miracle, and in medicine 5 is good.

The share $p_T$ must be taken over *everyone who was assigned by lot* to the treatment, and not only over those who stayed to the end. This is called **intention to treat**.

## Picture

![Percent of patients with depression whose symptoms fell by half: with therapy 41, with usual care 17, on a waiting list 16. Therapy adds about 24 to 25 in 100.](assets/07-04-fig1.svg)

## Worked examples

**Example 1: what does therapy bring?** From trials with depressed adults one gets these shares of people whose symptoms fell by half within about two months: therapy 41 percent, usual care 17, waiting list 16.

- Against usual care: $1/(0.41 - 0.17) = 4.2$.
- So of 100 people in therapy 41 are clearly better. Of these, 17 would have been anyway. For 24 it was the therapy. And 59 are *not* clearly better.

Say all three sentences together, or you mislead. Therapy is among the good treatments in medicine. And more than half of those who begin one need more than the first attempt.

(The authors combined the trials more carefully and got $5.3$ against usual care.)

**Example 2 (why you'd care): the missing forty.** A clinic advertises: "Of those who completed our course, 60 percent recovered. Without it only 30 percent did!" In the small print: 100 were assigned by lot to the course and 100 to usual care. Of the 100 in the course 60 completed it, and 36 of these recovered.

- The brochure: $1/(0.60 - 0.30) = 3.3$.
- Who dropped out? Perhaps people for whom it did nothing. If none of the 40 recovered, it is 36 of 100. $1/(0.36 - 0.30) = 17$.
- If those who left did as well as usual care, 30 percent of the 40 recovered. That is $36 + 12 = 48$ of 100, and $1/0.18 = 5.6$.

One and the same trial, and three numbers. Only counting *everyone* keeps the lottery fair. Those who stay to the end are a selection, as in [1.3](01-03-cause-or-company.md).

**What does not work.** Not everything that calls itself therapy is harmless. The single talk after a disaster you know from [7.2](07-02-fear-that-feeds-itself.md). Attempts to "recover" buried memories have planted false ones ([3.6](03-06-memories-that-never-happened.md)). In a good trial one also counts how many got *worse*. With therapies it is about one in twenty, and fewer than without treatment.

**How would you choose, then?** From the evidence: something with a clear plan that has been tested for your trouble. For a fear, someone who does exposure. A person with whom you can talk. And look at it again after six to eight weeks. If nothing has moved, say so and change something.

## Watch out

- **You might think** a big effect means a good therapy. It may mean a weak comparison. The *same* therapy looks larger against a waiting list than against a placebo.
- **You might think** "all are equal" means "anything goes". What was compared were serious therapies, with training and a plan.
- **You might think** the longer the better. Most of the change comes in the first weeks. The rest is slower, and sometimes needed.
- **You might think** a friend can do it as well. Friends are good for much. But they rarely ask you to do what you fear, and they get tired.

## One-liner

> Before you believe in the cure, ask how the others were doing.

## Problems

**P1 (🟢)** In a trial 45 percent recover with a therapy, 30 percent with usual care and 20 percent on a waiting list. (a) Find both NNTs. (b) Which number will the maker of the therapy advertise? (c) Of 60 people treated, how many owe their recovery to it (against usual care)?

**P2 (🟡)** 120 people are assigned to a course against sleeplessness and 120 to a leaflet. Of the first 80 finish, and 48 of them sleep well. Of the others 36 sleep well. (a) What does the brochure say, and what is the NNT there? (b) What is the worst case, if nobody who left sleeps well? (c) What should the researchers do about those who left?

**P3 (🔴, optional)** Therapist A has an average success of 70 percent, and therapist B of 50. (a) Name two reasons why B may be the better one. (b) In a study patients who like their therapist do better. Someone concludes: "So choose the nicest." What must be ruled out? (c) How could one test whether it is the *person* or the *method* that counts?

<details>
<summary>Solutions</summary>

**P1.** (a) $1/0.15 = 6.7$ and $1/0.25 = 4$. (b) 4. (c) $60 \times 0.15 = 9$.

**P2.** (a) "60 percent against 30", NNT $3.3$. (b) $48/120 = 40$ percent, NNT 10. (c) Ask them all the same, count them in the group to which they were assigned, and report how many are missing and why.

**P3.** (a) B may take the harder cases. A may count only those who stay. With few patients it may be chance as well. (b) That liking comes *from* getting better. One would measure the liking early, before anything has changed. (c) Assign patients by lot to therapists, and have each therapist use both methods. Then compare how much success varies between persons and how much between methods.

</details>

## Flashback

**From [7.3](07-03-depression-and-what-helps.md):** With a drug patients improve by 12 points and with placebo by 9. The standard deviation is $7.5$. (a) What does the drug add as a $d$? (b) What share of the improvement is not due to the drug?

<details>
<summary>Solution</summary>

(a) $3/7.5 = 0.4$. (b) 75 percent.

</details>

## Connections

- **Backward:** Who drops out is one more question of who ended up in which group ([1.3](01-03-cause-or-company.md)).
- **Forward:** The last lesson puts all these questions to a claim from the news: [7.6](07-06-are-phones-making-the-young-unhappy.md).
- **Sideways:** How economists treat people who don't take what they were assigned is [`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md).
