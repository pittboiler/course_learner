# Economic History · Lesson 2.1: The Malthusian trap

> ⏱ ~15 min · Module 2: The world before growth · Builds on: [1.1 A thousand years in one line](01-01-a-thousand-years-in-one-line.md) · Unlocks: [2.2 The Black Death](02-02-the-black-death.md), [4.6 Fewer children](04-06-fewer-children.md)

## Why this matters

After 1500 the potato travelled from the Andes to Europe, Asia and Africa. An acre of potatoes feeds far more people than an acre of wheat. You would expect the farmers who planted it to become richer. What happened in most places is mainly that there were soon more people. One careful study credits the potato with about a quarter of the growth of the Old World's population, and of its towns, between 1700 and 1900.

That is the strange rule of the world before 1800. Good ideas made people numerous much more than they made them rich. This lesson builds the model that explains it, in two lines.

## The idea

Start with two facts about poor farming societies.

First, *births and deaths depend on income*. In good times people marry earlier and have more children, and fewer of the children die. In bad times weddings wait and fevers kill.

Second, *land is fixed*. If twice as many people work the same fields, each brings home less.

Now let something good happen, say a better plough. Income rises. So births rise and deaths fall, and the population grows. With more people on the same land, income falls again. It keeps falling until births equal deaths once more. And at which income do they balance? The same one as before, because the plough has changed neither how parents behave nor what kills people.

The improvement has been eaten up by numbers. This is the **Malthusian trap**, after Thomas Malthus, who described it in 1798, just as England was leaving it.

The same logic gives an uncomfortable second result. Whatever raises deaths at each income, such as war, filth or disease, makes the *survivors* better off for good.

## The formal version

Let $w$ be income per person, measured in survival baskets, $L$ the population and $A$ what the land can yield in total.

$$b(w) \text{ rises with } w, \qquad d(w) \text{ falls with } w, \qquad w = \frac{A}{L}.$$

Population grows at the rate $b(w) - d(w)$ and stands still at the [**subsistence income**](../reference.md#malthusian-equilibrium) $w^{*}$ where

$$\boxed{\ b(w^{*}) = d(w^{*}), \qquad L^{*} = \frac{A}{w^{*}}\ }$$

*In words:* the birth and death schedules alone fix the standard of living. The land and the technology only fix how many people enjoy it.

Note that $w^{*}$ need not be starvation. It is just the income at which births and deaths balance.

## Picture

![Birth rate rising and death rate falling with income. They cross at an income of two baskets with a rate of 30 per thousand. A later age of marriage lowers the birth line and moves the crossing to the right, to 2.25.](assets/02-01-fig1.svg)

## Worked examples

**Example 1: a better plough.** In a valley the births and deaths per 1,000 people are

$$b = 10 + 10w, \qquad d = 50 - 10w.$$

They balance at $w^{*} = 2$, where both are 30. The land yields $A = 200$, so $100$ (thousand) people live there.

A new plough raises $A$ to 250.

| | Income | Births | Deaths | Population |
|---|---|---|---|---|
| Before | 2.0 | 30 | 30 | 100 |
| Right after | 2.5 | 35 | 25 | 100, growing 1% a year |
| After 25 years | 2.15 | 31.5 | 28.5 | 116 |
| In the end | 2.0 | 30 | 30 | 125 |

A quarter more output became a quarter more people. A traveler who visits once a century would report two things: the ploughs are better, and the people are as poor as ever.

**Example 2 (why you'd care): why some poor places were less poor.** Suppose that in a second valley women marry at 25 instead of 18, and some never marry. Births are lower at every income: $b = 5 + 10w$. Then $5 + 10w = 50 - 10w$ gives $w^{*} = 2.25$. Income is higher by an eighth, for good, and the valley holds 89 thousand people instead of 100.

Malthus called this the *preventive check*. Northwestern Europe did marry late, at about 25 or 26 for women, and often lived above other regions.

Now a third valley with foul water: $d = 60 - 10w$. Here $w^{*} = 2.5$, higher still. Its people earn more *because* they die sooner. So income per person can mislead badly. With a birth and death rate of 35 per 1,000, life expectancy is about 29 years, against 33 in the first valley. Nobody would call the third valley the better one.

## Watch out

- **You might think** the model says that nobody ever lived well for long. It says that income returns to $w^{*}$ *if nothing else changes*. The return can be slow. For England the estimates suggest that half of a shock was still there after about a century, though for some other places they are much shorter. A string of good shocks can keep people above the trap for generations.
- **You might think** no growth in income means no progress. A society in the trap turns progress into people, towns and temples. Places that took up farming early had many more people in 1500 than others, but not clearly higher incomes. That is just what the model predicts.
- **You might think** the trap describes poor countries today. Since the later 1800s, in one country after another, rising income has come with *fewer* births. Then the first line of the model is false. Population grows ever more slowly, progress can outrun it, and the trap opens. [4.6](04-06-fewer-children.md) shows how.

## One-liner

> When more income means more children and land is fixed, better tools make more people, and only births, deaths and customs decide how well they live.

## Problems

**P1 (🟢)** In a kingdom births are $15 + 5w$ and deaths $45 - 10w$ per 1,000, and the land yields $A = 300$ (population in thousands). (a) Find $w^{*}$ and the population. (b) New canals raise $A$ to 360. Find income and population growth right after. (c) Find both in the long run.

**P2 (🟡)** For the valley of Example 1, say what happens in the long run to income, population and life expectancy (use $1000/\text{death rate}$). (a) A ruler takes one tenth of all output each year to build pyramids. (b) A vaccine lowers deaths by 10 per 1,000 at every income. (c) Which of the two leaves people with a lower income in the end, and which would you choose to be born under?

**P3 (🔴, optional)** Two researchers test the model. One finds that across countries in 1500, better land and earlier farming went with *denser* population but not with higher income. The other finds that in England from 1540 to 1800, a year of high wages was followed by more marriages. (a) Which line of the model does each test? (b) Give one other explanation of the first finding. (c) What finding would have embarrassed the model most?

<details>
<summary>Solutions</summary>

**P1.** (a) $15 + 5w = 45 - 10w$ gives $w^{*} = 2$, and $L = 150$ thousand. (b) $w = 2.4$. Births 27, deaths 21, so the population grows by 6 per 1,000, or $0.6$ percent a year. (c) $w = 2$ again and $L = 180$ thousand.

**P2.** (a) People live on what is left. $A$ falls to 180 for them, $w^{*}$ stays 2, and the population falls to 90 thousand. Life expectancy is unchanged at 33. The tax is paid, in the long run, by people who are never born. (b) $d = 40 - 10w$, so $w^{*} = 1.5$, with a rate of 25 per 1,000. Life expectancy rises to 40 and population to 133 thousand. (c) The vaccine leaves people poorer, at $1.5$ instead of 2. Many would still choose it: longer lives and fewer dead children are worth something that income does not show. The model ranks incomes, not lives.

**P3.** (a) The first tests the whole result, that technology raises $L^{*}$ and leaves $w^{*}$ alone. The second tests that births rise with income. (b) Dense places may have had other differences, such as strong states that taxed away the surplus or crowding diseases. Income estimates for 1500 are also so rough that a real difference could be hidden in the noise ([1.4](01-04-how-do-we-know.md)). (c) Lasting higher income in places with better technology, with no sign of faster population growth.

</details>

## Flashback

**From [1.1](01-01-a-thousand-years-in-one-line.md):** A country's income per person was 1,400 in 1400 and 1,800 in 1700. Find the growth rate, and the time to double at that rate.

<details>
<summary>Solution</summary>

$(1{,}800/1{,}400)^{1/300} - 1 = 0.084$ percent a year. Doubling takes about $70/0.084 \approx 830$ years.

</details>

## Connections

- **Backward:** The flat lines of [1.1](01-01-a-thousand-years-in-one-line.md) are what the trap looks like in the data.
- **Forward:** [2.2](02-02-the-black-death.md) tests the model with the greatest shock on record. [4.6](04-06-fewer-children.md) finds the way out.
- **Sideways:** Growth that slows as numbers rise is the logistic curve of [`evolution-ecology` 3.1](../../evolution-ecology/lessons/03-01-exponential-growth-demography.md), here with weddings and wages behind it.
