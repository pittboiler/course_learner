# Time Series · Lesson 6.4: Did it work?

> ⏱ ~15 min · Module 6: Several series, and causes · Builds on: [3.5 Breaks](03-05-breaks.md), [2.3 Seasons](02-03-seasons.md) · Unlocks: [6.5 Reading a series from start to finish](06-05-reading-a-series-from-start-to-finish.md)

## Why this matters

On 31 January 1983 it became compulsory in Great Britain to wear a seat belt in the front of a car. Over the next twelve months 31 percent fewer front-seat passengers were killed or seriously injured than in the twelve months before. Did the law do that? There is one country, one law and one date. No experiment, no second Britain. This lesson is about what can be said anyway, and it turns out to be a good deal.

## The idea

The effect of the law is the gap between what happened and what *would have* happened. We never see the second. But a series carries a lot of information about its own future: its level, its trend, its seasons, how much it jumps about. So let it forecast itself from the day before the law, and compare.

The forecast is only as good as the assumption that nothing else changed that day. To test that, look for a series that would share any other change but not the law itself. If a mild winter or a price rise emptied the roads, rear-seat passengers would be safer too. The law did not cover them.

And ask how often the method finds an "effect" when there was none. Pretend that the law came in 1975, in 1976, in 1977. If false dates give gaps as large as the real one, the real one means nothing.

## The formal version

Let the event happen after time $T_0$. The [**interrupted time series**](../reference.md#interrupted-time-series) estimate at $t > T_0$ is

$$\boxed{\ \hat\tau_t = y_t - \hat y_{t|T_0}\ }$$

where $\hat y_{t|T_0}$ is the forecast from data up to $T_0$: the [**counterfactual forecast**](../reference.md#counterfactual-forecast).

*In words:* actual minus expected, with "expected" fixed before the event. The forecast's own error ([2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md)) is the yardstick.

**With all the data,** put a step $D_t$ (0 before, 1 after) into the model and let the errors be an ARIMA process, not white noise:

$$y_t = \delta D_t + n_t, \qquad n_t \sim \text{ARIMA}.$$

This is *intervention analysis* (Box and Tiao 1975). Other shapes are possible: a one-time pulse, a slow ramp.

**[Control series](../reference.md#control-series).** If a series $c_t$ feels the other changes and not the event, use the gap between $y_t$ and $c_t$. In logs, the change in that gap is a difference-in-differences ([`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md)).

**[Placebo dates](../reference.md#placebo-dates).** Repeat the estimate at $m$ dates where nothing happened. If $k$ of them give an effect at least as large, the chance of the real one under "no effect" is roughly $(k + 1)/(m + 1)$.

**What must hold:** nothing else changed at $T_0$; people did not react early; the date was chosen for a reason *other* than the series' own recent values.

## Picture

![Front-seat and rear-seat car passengers killed or seriously injured in Great Britain, monthly, 1978 to 1984. After the law the front-seat line drops well below the forecast made from its own past, mostly outside the 95 percent band in the first year. The rear-seat line continues as before.](assets/06-04-fig1.svg)

## Worked examples

**Example 1: three estimates of one effect.** Monthly averages, twelve months before and after:

| | Before | After | Change | Forecast from its own past | Gap |
|---|---|---|---|---|---|
| Front seat (law) | 790 | 547 | −31% | 754 | −27% |
| Rear seat (no law) | 396 | 385 | −3% | 388 | −1% |

*Before and after:* −31 percent. *Counterfactual forecast:* the front-seat series was expected to fall a little anyway, so −27 percent. *Control:* in logs, $\ln(547/790) - \ln(385/396) = -0.367 + 0.028 = -0.339$, or −29 percent.

An airline model fitted to all 16 years with a step gives −28 percent for the front seat ($-0.330$ in logs, standard error $0.059$) and $+1$ percent for the rear ($0.011$, standard error $0.057$). Four roads lead to the same place.

**Example 2 (why you'd care): the trap.** Now use a common shortcut: regress the log on a straight-line trend, monthly dummies and the step. For the rear seat the step comes out at $+0.114$ with a Newey–West standard error of $0.041$, a $t$ of 2.8. A headline writes itself: "Seat-belt law made drivers reckless: 12 percent more casualties in the back."

The series does not have a straight-line trend. Casualties fell sharply after the oil price rise of late 1973 and then stopped falling. The line misses this and is too low by 1983, and the step fills the gap. The airline model lets the level wander, and the effect vanishes.

Placebo dates show the danger. With steps at 21 false dates before the law, the shortcut finds "effects" on rear passengers from $-0.17$ to $+0.09$, and five of the 21 are at least as large in size as $0.114$. The placebo $p$-value is $6/22 = 0.27$. So much for the headline. For the front seat the false effects run from $-0.21$ to $+0.15$, and the real one by the same method is $-0.24$: larger than all of them, but not by much.

The airline model tells the two apart far better. Its false effects on the front seat stay between $-0.13$ and $+0.09$, and the real one is $-0.33$.

## Watch out

- **You might think** a sharp drop just after a policy is proof. Ask why the policy came *then*. Speed cameras are placed after a bad year, and the next year would usually have been better without them (P3).
- **You might think** a control has only to look similar. It has to be out of reach of the policy. If belted drivers drove faster, rear passengers would have been hurt by the law, and the comparison would exaggerate the benefit in front.
- **You might think** you can pick the date by looking. If you search for the best break, use the critical values of [3.5](03-05-breaks.md). The date of the law was public before the data were.

## One-liner

> Let the past say what should have happened, let a bystander say what else happened, and let false dates say how easily you are fooled.

## Problems

**P1 (🟢)** After a city makes buses free, monthly rides go from 200 to 260 thousand (average of the year before and after). In a similar city with no change they go from 150 to 165. (a) Give the before-and-after effect in percent. (b) Use the control, in logs. (c) A forecast from the first city's own past gave 215. What effect does that imply?

**P2 (🟡)** A hospital introduces a checklist. A step model on 60 months of infection rates gives $-0.9$ per 1,000 patient-days, with a standard error of $0.4$ that assumes independent errors. The residuals have a first autocorrelation of $0.5$. (a) Correct the standard error roughly, using the factor $\sqrt{(1 + r_1)/(1 - r_1)}$. (b) Of 24 placebo dates, 3 give a fall of at least $0.9$. What is the placebo $p$-value? (c) The checklist was introduced in the same month as a new cleaning contract. What would help?

**P3 (🔴, optional)** Accidents at each of many junctions are independent Poisson counts with a mean of 10 a year, unchanging and the same everywhere. The council puts a camera at every junction with 15 or more accidents this year. The average count at those junctions this year is 16.2. (a) What is expected there next year? (b) What "effect" will the council report? (c) Which condition of the lesson fails? (d) Suggest two ways to find the camera's true effect.

<details>
<summary>Solutions</summary>

**P1.** (a) $30$ percent. (b) $\ln(260/200) - \ln(165/150) = 0.262 - 0.095 = 0.167$, or 18 percent. (c) $260/215 = 1.21$: 21 percent.

**P2.** (a) $\sqrt{1.5/0.5} = 1.73$, so $0.69$, and $t = -1.3$. (b) $4/25 = 0.16$. Both say: not established. (c) A ward with the new cleaning and no checklist, or the reverse. Or an outcome that a checklist would affect and cleaning would not. Without one, the two causes cannot be separated, however long the series is.

**P3.** (a) $10$. (b) A fall of $1 - 10/16.2 = 38$ percent, with no effect at all. (c) The date and place were chosen because of the series' own recent values. This is regression to the mean. (d) Draw lots among the bad junctions and leave some without cameras for a year. Or compare with junctions of the same count in a council that installed none. Or judge the camera against the junction's average over many earlier years without the year that led to the choice.

</details>

## Flashback

**From [6.3](06-03-local-projections.md):** You have 80 quarters, 4 lags as controls and $h = 8$. How many observations are left? The estimate is $0.6$, with a Newey–West standard error of $0.25$. Give a 90 percent interval.

<details>
<summary>Solution</summary>

$80 - 4 - 8 = 68$. $0.6 \pm 1.645\times0.25$: from $0.19$ to $1.01$.

</details>

## Connections

- **Backward:** This is the break test of [3.5](03-05-breaks.md) with a date known in advance, and errors modeled by [2.3](02-03-seasons.md).
- **Forward:** [6.5](06-05-reading-a-series-from-start-to-finish.md) meets an event that was expected to show and did not.
- **Sideways:** With many units use [difference-in-differences](../../econometrics/lessons/04-03-difference-in-differences.md). With a few imperfect controls, a weighted mixture of them is the [synthetic control](../../econometrics/lessons/04-06-synthetic-control.md).
