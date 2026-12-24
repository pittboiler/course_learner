# Time Series · Lesson 1.1: What's in a series

> ⏱ ~15 min · Module 1: Order matters · Unlocks: [1.2 Autocorrelation and stationarity](01-02-autocorrelation-and-stationarity.md), [2.3 Seasons](02-03-seasons.md)

## Why this matters

In January 2026 Americans spent 19 percent less in shops than they had in December. No headline said so, because it happens every January. Carbon dioxide in the air fell by 6 parts per million between May and September of the same year. Nobody celebrated, because it happens every summer. Before you can say anything about a series you have to separate what always happens from what is new.

## The idea

Most series are a few simple things added together. There is a slow drift. There is a pattern that repeats with the calendar: Christmas shopping, summer leaves, Monday mornings. What is left over is the news.

If you compare December with January you mostly measure the calendar. There are two ways out. You can compare January with *last* January, so that the calendar is the same on both sides. Or you can estimate how much a typical January differs from a typical month, take that away, and compare neighbors.

The two answer different questions. "Up on a year ago" tells you about the last twelve months together. "Up on last month, adjusted" tells you about the last month, and is much noisier. A series that turned around in the spring can still be "up on a year ago" at Christmas.

## The formal version

A **time series** is a list of readings in order, $y_1, y_2, \dots, y_T$, where $t$ counts time and $T$ is how many there are. (With a subscript, $T_t$ below, it is the trend.) The [**decomposition**](../reference.md#decomposition) writes each one as

$$y_t = \underbrace{T_t}_{\text{trend}} + \underbrace{S_t}_{\text{season}} + \underbrace{R_t}_{\text{remainder}}.$$

*In words:* a reading is a slow level, plus what the calendar always adds, plus a surprise. The seasonal terms are defined to sum to zero over a year.

**Finding the trend.** Average over a full year, so that every season is counted once and cancels. With monthly data twelve months have no middle month, so take thirteen and give the two ends half weight. This is the [**centered moving average**](../reference.md#centered-moving-average):

$$\hat T_t = \tfrac{1}{12}\left(\tfrac12 y_{t-6} + y_{t-5} + \dots + y_{t+5} + \tfrac12 y_{t+6}\right).$$

*In words:* the trend at a month is the average of the year around it. It needs six months of data on *both* sides, so it cannot be computed for the latest half year. That problem returns in [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md).

**Finding the season.** Average $y_t - \hat T_t$ over all the Januaries, then all the Februaries, and so on. Subtract the season from the reading and you have a [**seasonally adjusted**](../reference.md#seasonal-adjustment) series.

**Adding or multiplying.** In 1949 the busiest month for airlines had 44,000 more passengers than the quietest; in 1960 it had 232,000 more. But the *ratio* of busiest to quietest was 1.4 in one year and 1.6 in the other. When swings grow with the level, the parts multiply, and taking logarithms turns the product into a sum: $\ln y_t = T_t + S_t + R_t$.

**Growth.** Logs also give growth rates. The change $\ln y_t - \ln y_{t-1}$ is close to the percentage change (divided by 100) when that is small. Growth rates come in three kinds:

- **month on month**, $\ln y_t - \ln y_{t-1}$, which needs a seasonally adjusted series;
- **annualized**, the same thing multiplied by 12: what a year at this pace would bring;
- **year on year**, $\ln y_t - \ln y_{t-12}$, which needs no adjustment because the calendar matches.

The third is the sum of the first over twelve months:

$$\boxed{\ \ln y_t - \ln y_{t-12} = \sum_{j=0}^{11}\left(\ln y_{t-j} - \ln y_{t-j-1}\right)\ }$$

*In words:* a year-on-year number adds up the past twelve monthly changes, so it is steady, and it is late.

## Picture

![Three stacked panels for carbon dioxide at Mauna Loa from 2015 to 2026: the monthly reading climbing in a sawtooth around a smooth trend from 400 to about 429; the season, swinging between 3 above in May and 3 below in September; and a remainder that is nearly flat.](assets/01-01-fig1.svg)

## Worked examples

**Example 1.** Quarterly sales for two years:

| Quarter | Q1 | Q2 | Q3 | Q4 | Q1 | Q2 | Q3 | Q4 |
|---|---|---|---|---|---|---|---|---|
| Sales | 88 | 106 | 102 | 116 | 96 | 114 | 110 | 124 |

With four quarters the centered average takes five readings, the ends at half weight. At the first Q3: $(44 + 106 + 102 + 116 + 48)/4 = 104$. At the first Q4: $(53 + 102 + 116 + 96 + 57)/4 = 106$. The trend rises 2 a quarter. So Q3 is $102 - 104 = -2$ from trend and Q4 is $116 - 106 = +10$. The same steps for the next two quarters give $96 - 108 = -12$ for Q1 and $114 - 110 = +4$ for Q2. The four add to zero ✓.

From the first Q4 to the next Q1, sales went from 116 to 96, a fall of 17 percent. Adjusted, they went from $116 - 10 = 106$ to $96 + 12 = 108$, a rise of 2 percent.

**Example 2 (why you'd care): did carbon dioxide fall in 2026?** The Mauna Loa reading was 432.34 parts per million in May and 426.07 in September. Averaged over 2015 to 2025, May runs 3.25 above trend and September 3.46 below. Adjusted, the two are $432.34 - 3.25 = 429.09$ and $426.07 + 3.46 = 429.53$. The level *rose* by about 0.4 while the reading fell by 6.3.

The year-on-year comparison gives a cleaner view of the pace. November 2026 was 429.18, and November 2025 was 426.46: up 2.7. In the 1960s a typical year added 0.9.

## Watch out

- **You might think** "up 3 percent on a year ago" means it is rising now. It means the last twelve monthly changes sum to 3 percent. All of that could have happened last winter.
- **You might think** a seasonally adjusted number is a fact. It is an estimate, and it is revised as later years change the estimate of a typical January.
- **You might think** the remainder is measurement error. It holds everything that is neither smooth nor repeating, which includes strikes, storms and the thing you were looking for.

## One-liner

> Take away the slow drift and the calendar, and what remains is the news.

## Problems

**P1 (🟢)** US retail sales, in billions of dollars, before adjustment: December 2024 671.6, January 2025 552.2, December 2025 694.1, January 2026 560.7. After adjustment: December 2025 619.1, January 2026 614.9. Find January 2026's change on December, raw and adjusted, and its change on a year earlier. Which would you use to say whether shoppers pulled back that month?

**P2 (🟡)** A shop's quarterly sales have seasonal terms $-12, +4, -2, +10$ for Q1 to Q4 and a trend that has risen 2 a quarter, reaching 114 in the latest Q4. The next Q1 comes in at 101. Find the adjusted figure, the trend you expected and the remainder. The manager says "sales collapsed from 124 to 101". What do you say?

**P3 (🔴, optional)** Prices rose 0.5 percent a month for years, then from January 0.1 percent a month. (a) Find year-on-year inflation, adding log changes, for December, March, June and the following December. (b) Find three-month annualized inflation for March. (c) Suppose each monthly change also carries an independent error with standard deviation 0.2. Find the standard deviation of the year-on-year figure and of the three-month annualized one. What is the trade?

<details>
<summary>Solutions</summary>

**P1.** Raw: $560.7/694.1 - 1 = -19.2$ percent. Adjusted: $614.9/619.1 - 1 = -0.7$ percent. On a year earlier: $560.7/552.2 - 1 = +1.5$ percent. The adjusted monthly change is the one about that month: a small pullback. The yearly figure is about the whole year, and the raw monthly figure is about Christmas.

**P2.** Adjusted: $101 + 12 = 113$. Expected trend: $114 + 2 = 116$. Remainder: $113 - 116 = -3$. Q1 is always about 22 below Q4, less the 2 of growth, so 104 was normal. Sales did disappoint, by 3 and not by 23.

**P3.** (a) December: $12\times0.5 = 6.0$. March: $9\times0.5 + 3\times0.1 = 4.8$. June: $6\times0.5 + 6\times 0.1 = 3.6$. Next December: $1.2$. The new pace shows fully only after a year.

(b) $4\times(3\times0.1) = 1.2$, already the new pace.

(c) Year on year adds 12 independent errors: $0.2\sqrt{12} = 0.69$. Three-month annualized: $4\times0.2\sqrt3 = 1.39$. The short measure is prompt and twice as noisy; the long one is steady and late. No choice of window escapes this, and that is one reason for the models that follow.

</details>

## Connections

- **Forward:** The remainder is rarely pure noise. [1.2](01-02-autocorrelation-and-stationarity.md) measures whether today's surprise says anything about tomorrow's. Seasons get models of their own in [2.3](02-03-seasons.md), and [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md) finds a better way to estimate a trend at the end of the sample.
- **Sideways:** [Real and nominal](../../macro-refresher/reference.md#nominal-and-real-gdp) is another choice to make before reading a series: which prices to measure in. The saw-tooth in carbon dioxide is the northern forests breathing in every summer, part of the [carbon cycle](../../climate-science/reference.md#carbon-cycle-numbers).
