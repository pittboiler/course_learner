# Economic History · Lesson 5.3: Crossing the ocean

> ⏱ ~15 min · Module 5: The world joins in, 1850–1914 · Builds on: [4.5 Who gained?](04-05-who-gained.md), [5.2 Cheap wheat](05-02-cheap-wheat.md) · Unlocks: [5.4 How to catch up](05-04-how-to-catch-up.md), [7.3 The great leveling, and after](07-03-the-great-leveling-and-after.md)

## Why this matters

In 1845 there were eight and a half million people in Ireland. In 1911 there were fewer than four and a half. About a million had died in the potato famine. Most of the rest of the difference had left.

Between 1850 and 1913 some thirty million Europeans went to the United States and millions more to Argentina, Canada and Australia. For Europeans the borders were nearly open. (The United States barred Chinese workers from 1882.) It is the largest free experiment in migration that we have. Did those who went do better? Did those who stayed? And what about the workers who were already there?

## The idea

People move when the gain is worth the cost. The gain is the difference in wages, over all the years you will work. The cost is the ticket, the weeks without pay, and leaving home.

The gain was large all along. What changed was the cost. Sailing ships took over a month. Steamships took a week or so. The most important change was invisible: the *cousin*. Someone who has gone before sends money for a ticket, a letter that says which factory is hiring, and a bed. So the more people have left a village, the easier it is for the next to go. That is why the stream swelled for decades after a crisis had passed, and why some villages emptied and others did not.

Now look at both shores. In Ireland the workers who stay become scarce, so wages rise, as after the plague in [2.2](02-02-the-black-death.md). In America workers become more plentiful, and wages rise less than they would have. The two wages move toward each other. Economists call it **convergence**, and it was strong in these years.

Finally, politics. A landowner in Argentina likes immigrants. A bricklayer in Boston has mixed feelings. When enough bricklayers can vote, the door may close.

## The formal version

A person moves if

$$\sum_{t=1}^{T}\frac{w_A - w_E}{(1+r)^t} > \text{cost of moving}.$$

For the countries, let a 1 percent larger labor force lower the wage by $\varepsilon$ percent. Then migration that changes the labor force by a factor $m$ changes the wage by

$$\boxed{\ \frac{w_{\text{with}}}{w_{\text{without}}} = m^{-\varepsilon}, \qquad \varepsilon \approx 0.4 \text{ to } 0.5\ }$$

*In words:* the wage moves [against the number of workers](../reference.md#migration-wage-rule), but by less than one for one. The estimate of $\varepsilon$ comes from American data for 1890 to 1913.

## Picture

![Bars of the effect of migration from 1870 to 1910 on the labor force of eight countries: Ireland minus 45 percent, Italy minus 39, Norway minus 24, Sweden minus 20, the United States plus 24, Australia plus 42, Canada plus 44 and Argentina plus 86.](assets/05-03-fig1.svg)

## Worked examples

**Example 1: how much did wages move?** By 1910 emigration since 1870 had made the Irish labor force 45 percent smaller than it would have been. Immigration had made the American one 24 percent larger. Take $\varepsilon = 0.45$.

$$\text{Ireland: } 0.55^{-0.45} = 1.31, \qquad \text{United States: } 1.24^{-0.45} = 0.91.$$

Irish workers earned 31 percent more, and American workers 9 percent less, than without migration. The American wage relative to the Irish was only $0.91/1.31 = 69$ percent of what it would have been.

Full models of the economy give much the same for America, 9 to 11 percent. None of this means that American wages fell. They rose all the time, just more slowly than they would have.

By one careful estimate about 70 percent of the convergence of wages around the Atlantic was due to migration.

**Example 2 (why you'd care): did the movers gain, or were they just better?** Compare Norwegians in America with Norwegians in Norway and you will find that the first earned more. But perhaps the clever and strong ones left. Or perhaps those with nothing to lose.

A study of the great migration uses a neat trick: *brothers*. It follows Norwegian families in which one brother went and another stayed. They share parents, village and childhood. The brother in America earned about 70 percent more.

The simple comparison and the brothers do not agree for everyone. From the towns it was mostly the poorer who left. So a comparison of all movers with all stayers would have *understated* what moving was worth.

Yet 70 percent is a modest prize for crossing an ocean for good, less than what a worker from a poor country can gain today. That fits. When borders are open, people keep coming until the gap is hardly worth the trip. Large gaps are what you find behind closed doors.

And for one in three, it was not for good. They worked for some years, saved, went home and bought land.

## Watch out

- **You might think** the poorest left first. The very poorest could not pay for a ticket. As Europe got a little richer, *more* people went. Then, as wages came close, fewer.
- **You might think** the old statistics prove that migrants lower wages today. In 1900 migrants and natives did much the same work, land was being filled, and there was no welfare state. Later studies of modern migration find much smaller effects.
- **You might think** the door closed because of the First World War. The war stopped the ships. The laws of 1921 and 1924 kept them away, after thirty years of campaigning in Congress.

## One-liner

> Thirty million tickets did more to bring wages in Dublin and New York together than all the wheat and iron that crossed the same sea.

## Problems

**P1 (🟢)** Use $\varepsilon = 0.4$. (a) Emigration makes Italy's labor force 39 percent smaller. What happens to the wage? (b) Immigration makes Argentina's 86 percent larger. And there? (c) Suppose that at first the Argentine wage was $2.5$ times the Italian one. Where would migration alone bring it?

**P2 (🟡)** A farmhand can earn 100 a year at home and 170 abroad. The ticket and the time without pay cost 150. He would work abroad for five years and discounts the future at 20 percent a year, so that $a = 2.99$. (a) Does it pay? (b) He has savings of 40 and nobody will lend to him. What happens? (c) A sister who is already there sends a ticket worth 90 and finds him a job at once, which saves another 30. And now? (d) What does this predict about emigration from two villages with the same wage?

**P3 (🔴, optional)** The brothers' study has a weakness. (a) Give a reason why the brother who left may differ from the one who stayed. (b) In which direction would this push the 70 percent? (c) In some families only the eldest son inherited the farm. How could this fact help the researchers?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.61^{-0.4} = 1.22$: up 22 percent. (b) $1.86^{-0.4} = 0.78$: down 22 percent. (c) $2.5\times0.78/1.22 = 1.6$.

**P2.** (a) $70\times2.99 = 209 > 150$. Yes. (b) He cannot go, although it would pay. He is too poor to leave. (c) The cost falls to 30, and he has 40. He goes. (d) The village that already has people abroad will send many more, even at the same wage. Early accidents decide later streams.

**P3.** (a) The one who left may be more daring, healthier, or quarrelsome, or he may have had no prospects at home. (b) If the more able left, the 70 percent is too high. If the ones who did badly left, too low. (c) Being born second pushes a man to leave for a reason that has nothing to do with his talent. Families in which birth order decided who went come closer to a fair comparison. (Birth order may still matter in other ways, for instance through schooling.)

</details>

## Flashback

**From [5.2](05-02-cheap-wheat.md):** A farm sells 200 worth of grain and has costs of 120. The price falls by 20 percent and costs by 5 percent. By how much does rent change?

<details>
<summary>Solution</summary>

Rent goes from 80 to $160 - 114 = 46$, down $42.5$ percent. By the formula: $(-0.20 + 0.6\times0.05)/0.4 = -0.425$.

</details>

## Connections

- **Backward:** Fewer hands and higher wages: the plague rule of [2.2](02-02-the-black-death.md), without the dead.
- **Forward:** [7.3](07-03-the-great-leveling-and-after.md) asks what the closed door did for American equality.
- **Sideways:** Brothers are a way of holding things constant, as fixed effects are in [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md). The famine that sent more than a million people out of Ireland is told in [`nineteenth-century-europe` 3.4](../../nineteenth-century-europe/lessons/03-04-the-great-hunger.md). Why so many of the emigrants from Russia were Jews, and what they were leaving, is in [`road-to-1914` 2.3](../../road-to-1914/lessons/02-03-someone-to-blame.md). How the gate worked, who was turned back and who was shut out by law, is told in [`american-history-2` 1.3](../../american-history-2/lessons/01-03-the-gate.md).
