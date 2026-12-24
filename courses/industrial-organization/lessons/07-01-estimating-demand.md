# Industrial Organization · Lesson 7.1: Estimating demand

> ⏱ ~15 min · Module 7: Market power in data · Builds on: [1.1 The markup](01-01-the-markup.md), [1.3 What is the market?](01-03-what-is-the-market.md) · Unlocks: [7.2 Demand for many products](07-02-demand-for-many-products.md)

## Why this matters

Every chapter of this course began with a demand curve that somebody handed you. In life nobody does. You get a list of days, with a price and an amount sold for each. Draw the points and fit a line, and you may find that people buy *more* when the price is high. They do not. You have made the oldest mistake in the subject. This lesson shows how a few waves far out at sea put it right, with 97 real days at a fish market in New York.

## The idea

A price moves for two kinds of reason. Sometimes the sellers have a hard day: storms keep the boats in, and fish is dear. Sometimes the buyers have a good day: it is Friday, everybody wants fish, and again fish is dear. In the first case little is sold at the high price. In the second a lot is.

Put both kinds of day in one picture and the points are a cloud. A line through the cloud is not the demand curve. It is a mixture of two stories.

So look only at the days when *the sea* moved the price. Shoppers in Manhattan do not know how high the waves were off Long Island two days ago, and do not care. If the price is up because of the waves, then the change in sales shows what a price does to buyers, and nothing else.

## The formal version

Let demand be

$$\ln q = a - \varepsilon\,\ln p + u.$$

Here $\varepsilon$ is the elasticity of [1.1](01-01-the-markup.md), written as a positive number, and $u$ is how good a day the buyers have. When $u$ is high, sellers charge more. So $p$ and $u$ move together, and a simple fit takes a good day for the effect of a high price. The fitted elasticity comes out too small. This is [**simultaneity**](../reference.md#simultaneity).

An [**instrument**](../reference.md#instrument) is something that moves the price and does not touch $u$. For a demand curve the natural ones are things that change the seller's cost. With two groups of days, say calm and stormy,

$$\boxed{\ \varepsilon = -\,\frac{\text{change in average } \ln q}{\text{change in average } \ln p}\ }$$

*In words:* see how much the waves cut the sales, see how much they raised the price, and divide.

[`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md) proves that this works and gives the version for many instruments. It needs two things. The waves must really move the price, and you can check that. And they must reach the buyers *only* through the price, which you can only argue.

**Good and bad instruments for demand.** Good: the price of an ingredient, a tax, the distance to the factory. Bad: advertising, a holiday, the quality of the product. All of these move the buyers directly.

## Picture

![Price against pounds of fish sold on 97 days. Red points, from days after rough seas, lie high and to the left. Blue points, after calm seas, lie low. The line found with the waves is flatter than the simple fit.](assets/07-01-fig1.svg)

## Worked examples

**Example 1: waves and whiting.** Kathryn Graddy collected the daily sales of whiting by one dealer at the Fulton fish market in New York, from December 1991 to May 1992. Split the 97 days by the average height of the waves over the two days before.

| Waves | Days | Typical price per pound | Typical amount |
|---|---|---|---|
| Under 4 feet | 21 | $0.62$ | $4{,}205$ |
| 6 feet or more | 30 | $1.05$ | $2{,}523$ |

Price: $\ln\frac{1.051}{0.621} = 0.53$. Amount: $\ln\frac{2{,}523}{4{,}205} = -0.51$. So $\varepsilon = \frac{0.51}{0.53} = \mathbf{0.97}$.

That took one table and a division. A full calculation, with wind as a second instrument and allowance for the day of the week, gives $0.98$. The simple fit, with the same allowance, gives $0.52$, about half. (Cut the days at other heights and you get between about $0.7$ and $1.6$. The data are few. The full estimate has a standard error of $0.39$.)

**Example 2 (why you'd care): was it a cartel?** Rough seas raise the price at every stall, so $0.98$ is about the demand for the whole market. The Lerner rule says $\frac{p - c}{p} = \frac{1}{\varepsilon}$. If the dealers at Fulton had acted as one monopolist, an elasticity near 1 would mean a margin near 100 percent, with fish almost free to them. It was not. They paid for it on the dock that morning. So they were *not* pricing as one. Each dealer faced buyers who could walk to the next stall, and the demand for one stall is far more elastic than the demand for fish.

Now see what the wrong number would have done. With $0.52$ no margin makes sense at all, since a monopolist would raise its price whenever $\varepsilon < 1$. And in a merger case, demand that looks half as elastic as it is makes the market look narrow and every price rise look profitable ([1.3](01-03-what-is-the-market.md)). An economist who fits a line through a cloud does not only get a wrong number. It is wrong in a direction, and somebody in the courtroom will be glad of it.

## Watch out

- **You might think** more days would help the simple fit. They make it more exactly wrong. The error is in the question and not in the amount of data.
- **You might think** any variable that predicts the price is an instrument. Fridays predict it well. But they work on the buyers.
- **You might think** the elasticity is a fact about fish. It is a fact about whiting, wholesale, in one market in one half-year. The elasticity of one stall, or of all fish, would be another number.

## One-liner

> To see what buyers do, find a day when the price moved for a reason that they never heard of.

## Problems

**P1 (🟢)** A frost hits the coffee harvest. Before it, a shop sold $1{,}000$ bags a week at 10 dollars. After it, 850 bags at $11.50$. (a) Find the elasticity with logarithms. (b) What must be true of the frost for this to be right? (c) What margin would a monopoly on coffee charge?

**P2 (🟡)** You want the demand curve for ice cream. Say for each whether it is a good instrument for its price, and why: (a) the price of milk; (b) the temperature; (c) a new tax on sugar; (d) the price of the same ice cream in a neighboring city, where the same company sells it.

**P3 (🔴, optional)** Demand is $\ln q = a - \ln p + u$, so the true elasticity is 1. The price is $\ln p = b + w + \frac12u$, where $w$ is the weather at sea. $u$ and $w$ are unrelated, each with a variance of 1. (a) Find the slope of the simple fit, $\frac{\text{cov}(\ln p, \ln q)}{\text{var}(\ln p)}$. (b) What if the variance of $w$ is 4? Explain. (c) Show that the ratio $\frac{\text{cov}(w, \ln q)}{\text{cov}(w, \ln p)}$ gives the right answer.

<details>
<summary>Solutions</summary>

**P1.** (a) $\ln 0.85 = -0.163$ and $\ln 1.15 = 0.140$, so $\varepsilon = 1.16$. (b) It must change nothing for the buyers except the price: no headlines that make people stock up, no drop in quality. (c) $\frac{1}{1.16} = 86$ percent.

**P2.** (a) Good. It is a cost, and few people eat ice cream because milk is dear. (b) Bad. Heat makes people want ice cream. (c) Fairly good. It raises the cost. But if the tax comes with a campaign about health, it reaches buyers directly. (d) It depends. It is good if the two prices share only costs. It is bad if they share demand, for example a heat wave or a national advertisement. Economists use it often and argue about it often.

**P3.** (a) Write $\ln q = \text{const} - w - \frac12u + u = \text{const} - w + \frac12u$. The covariance is $-1 + \frac14 = -0.75$ and the variance is $1.25$. The slope is $-0.6$, an elasticity of $0.6$. (b) $\frac{-4 + 0.25}{4.25} = -0.88$. When most of the movement in the price comes from the sea, the simple fit is nearly right. (c) $\frac{-1}{1} = -1$.

</details>

## Flashback

**From [6.5](06-05-when-one-firm-is-cheapest.md):** Demand is $Q = 40 - p$, with $c = 10$ and $F = 200$. Find the lowest price that covers the cost, and the lost surplus.

<details>
<summary>Solution</summary>

$(p - 10)(40 - p) = 200$ gives $p = 20$ (or 30). At 20 there are 20 customers, against 30 at the price of 10. Lost: $\frac12\times10\times10 = 50$.

</details>

## Connections

- **Backward:** This is the elasticity that [1.1](01-01-the-markup.md) and [1.3](01-03-what-is-the-market.md) took as given.
- **Forward:** [7.2](07-02-demand-for-many-products.md) does the same for 131 products at once, where each price touches the sales of all the others.
- **Sideways:** [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) works out the bias in general, and [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md) the cure. The breakdowns of the grain cartel in [4.2](04-02-secret-cuts-and-price-wars.md) can serve as an instrument in the same way as the waves.
