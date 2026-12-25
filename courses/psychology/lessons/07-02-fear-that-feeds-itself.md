# Psychology · Lesson 7.2: Fear that feeds itself

> ⏱ ~15 min · Module 7: When the mind hurts · Builds on: [3.1 Learning from surprise](03-01-learning-from-surprise.md), [6.1 What are feelings for?](06-01-what-are-feelings-for.md), [7.1 What counts as a disorder?](07-01-what-counts-as-a-disorder.md) · Unlocks: [7.4 Does therapy work?](07-04-does-therapy-work.md)

## Why this matters

A man is stuck in an elevator for an hour. The next day he takes the stairs, just to be safe. He feels relief at once. A month later he avoids elevators, then tunnels, then the train. After two years he hardly leaves his home. Nothing bad has happened to him since that hour.

That is the riddle. A fear without any new reason should fade. Why does this one grow? The answer comes straight from the laws of learning in [3.1](03-01-learning-from-surprise.md), and it led to one of the best treatments that psychology has.

## The idea

Fear is learned quickly, and rightly so. Better to flee from ten sticks than to miss one snake. If nothing happens, the expectation should fall again. In the language of [3.1](03-01-learning-from-surprise.md): there was a surprise, "no danger after all", and the surprise corrects the expectation.

But to be corrected you have to *be there*. Whoever takes the stairs never finds out that the elevator would have been safe. The prediction is not tested, and so it stays.

Worse, avoiding is *rewarded*. On the stairs the fear drops, and that feels good. By [3.2](03-02-rewards-and-habits.md) what is followed by relief will be done more often. So the loop closes:

*elevator → fear → stairs → relief → next time the stairs again.*

There are quieter ways of avoiding too. Someone rides the elevator, but only with a phone in the hand, a pill in the pocket or a friend at their side. If nothing happens, they thank the phone. These are called **safety behaviors**, and they protect the fear.

The way out is unpleasant and simple. One goes toward what one fears, step by step or at once, *without* the crutch, and stays until one has seen that the disaster does not come. This is **exposure**. It is not about "getting used to it". It is about being *wrong in a way you can't overlook*. So a good therapist asks beforehand: "What exactly do you expect to happen? How sure are you, in percent?" And afterwards: "What did happen?"

The old fear is not erased. A second memory is laid down beside it: *elevators are safe, too*. The two compete. So fear can come back, in another place or after a bad week. That is no proof of failure. Practice in many places makes the new memory stronger.

## The formal version

Let $V$ be how strongly one sign makes you expect danger, $V_{\text{total}}$ the sum over all signs that are present, and $\lambda$ what really happens (0 if nothing does). Learning per occasion:

$$\boxed{\ \Delta V = \alpha\,\big(\lambda - V_{\text{total}}\big)\ }$$

*In words:* the [Rescorla–Wagner rule](../reference.md#rescorla-wagner-rule) from [3.1](03-01-learning-from-surprise.md): one learns in proportion to how much one was *surprised*, given everything that was there.

From it three cases follow.

- **Staying:** $\lambda = 0$, so after $n$ times $V = V_0\,(1 - \alpha)^n$.
- **Avoiding:** no occasion, no learning. $V$ stays at $V_0$.
- **With a crutch:** the crutch has a negative value $V_c$, "with this I am safe". The total $V + V_c$ is near zero, so there is no surprise, and nothing is learned.

## Picture

![Expected danger over ten occasions for three people who start at 80. Whoever avoids stays at 80. Whoever goes with a crutch falls slowly and stops at 70. Whoever goes without a crutch falls to about 2.](assets/07-02-fig1.svg)

## Worked examples

**Example 1: with the crutch and without.** Let the expected danger be $V_0 = 80$ and $\alpha = 0.3$. The phone in the hand is worth $V_c = -60$.

- *Without the phone,* after four rides: $80 \times 0.7^4 = 19$.
- *With the phone,* first ride: the sum is $20$. The change is $-0.3 \times 20 = -6$ for the elevator. If the phone learns at the same speed, it changes by $-6$ too and becomes an even better crutch. The sum is now 8.
- After the second ride the sum is 3, and after that hardly anything is left to learn. The elevator stays at about 70.

Without the phone the fear is nearly gone. With it, it is nearly all there. (In life a crutch at the very beginning may help someone to start at all. It must go in the end.)

**Example 2 (why you'd care): does it work?** In 41 trials with 2,843 patients, cognitive behavioral therapy for anxiety disorders was compared not with doing nothing but with a *placebo*, a pill or a talk without the essential part. That is a hard comparison.

- The average advantage was $g = 0.56$. By [1.1](01-01-how-big-is-a-difference.md), if you pick one person who got the therapy and one who got the placebo, the first is better off in 65 of 100 cases.
- The odds of a clear improvement were three times as high. If 30 percent improve with a placebo (odds $3/7$), it is $9/7$ with therapy, 56 percent.

That is among the best results in the treatment of the mind. For simple fears, of spiders or needles, a few hours are often enough.

And here is what does *not* help. After accidents and disasters it was long the custom to have people talk through the horror within days, once, often in a group. It seemed only decent. When it was finally tested by lot, mostly one to one, it did nothing to prevent later trouble, and in one study with a long follow-up it did harm. Most people recover from a shock with their own friends. Exposure helps where a *fear has stayed*.

## Watch out

- **You might think** exposure means throwing someone into the water. The person decides about each step. What matters is that the prediction is tested, and not how brutal it is.
- **You might think** one should leave when the fear is at its worst. That is the very moment at which leaving is rewarded most.
- **You might think** good friends spare you what you fear. If they always go shopping for you, they become the crutch.
- **You might think** all fear should go. Fear of real danger is right. Exposure needs $\lambda = 0$.

## One-liner

> What you avoid can never prove itself harmless.

## Problems

**P1 (🟢)** Someone is afraid of speaking in public: $V_0 = 60$ and $\alpha = 0.25$. (a) How many talks that go well bring $V$ below 15? (b) If they decline every second invitation, how many invitations does it take? (c) Two talks have gone well. At the third the audience laughs at a mistake, which counts as $\lambda = 40$. Where is $V$ afterwards?

**P2 (🟡)** Kim fears fainting in the supermarket. Kim goes only with a friend, holds on to the cart and leaves as soon as the heart beats faster. (a) Name the three ways of avoiding. (b) What does Kim learn on each visit? (c) Write down an exposure exercise: the prediction, how sure Kim is, what Kim does, and what is compared afterwards.

**P3 (🔴, optional)** After eight successful rides in the *same* elevator a patient is free of fear. On holiday, in a foreign elevator, it returns in full. (a) Why can't the formula $V_0(1-\alpha)^n$ explain this? (b) What does the idea of two memories say? (c) What follows for the plan of the treatment?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.75^n < 0.25$, so $n > 4.8$: five. (b) Ten, since only the talks that are given teach anything. (c) After two it is $60 \times 0.75^2 = 33.75$. The change is $0.25 \times (40 - 33.75) = 1.6$, so $V$ is about 35. One mishap costs little. It was hardly worse than what was expected.

**P2.** (a) The friend, the cart, and leaving early. (b) "It went well *because* of the friend and the cart, and because I got out in time." The fear stays. (c) For example: "If I stay in the shop alone for 20 minutes without holding on, I will faint. I am 80 percent sure." Kim does it and does not leave when the heart races. Afterwards: "Did I faint? How sure am I now?" (Someone who really does faint should see a doctor first.)

**P3.** (a) The formula says that the fear itself has become small. Then it would be small everywhere. (b) The old memory, "elevators are dangerous", is still there. The new one was learned in *one* place and is tied to it. In a new place the old one is stronger. (c) Practice in many elevators, at different times, alone, and in different moods. And warn the patient beforehand that fear may flare up, and that this is no defeat.

</details>

## Flashback

**From [7.1](07-01-what-counts-as-a-disorder.md):** Two clinicians agree in 90 percent of cases, and chance alone would give 75. Find $\kappa$.

<details>
<summary>Solution</summary>

$0.15/0.25 = 0.6$.

</details>

## Connections

- **Backward:** The rule is that of [3.1](03-01-learning-from-surprise.md), and relief as a reward is [3.2](03-02-rewards-and-habits.md).
- **Forward:** The same learning, with pleasure in place of fear, is part of addiction: [7.5](07-05-when-wanting-takes-over.md).
- **Sideways:** A learner that never tries what it believes to be bad is stuck with a wrong belief. In machine learning this is the problem of exploring too little: [`reinforcement-learning` 4.4](../../reinforcement-learning/lessons/04-04-bandits-and-principled-exploration.md).
