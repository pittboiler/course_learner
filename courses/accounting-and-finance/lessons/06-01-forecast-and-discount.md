# Accounting & Corporate Finance · Lesson 6.1: Forecast and discount

> ⏱ ~15 min · Module 6: What is it worth? · Builds on: [1.3 Profit is not cash](01-03-profit-is-not-cash.md), [2.1 Return on capital](02-01-return-on-capital.md), [3.4 Shares](03-04-shares.md), [4.3 What capital costs](04-03-what-capital-costs.md) · Unlocks: [6.2 By comparison](06-02-by-comparison.md), [6.3 Buying a company](06-03-buying-a-company.md), [6.6 One company from start to finish](06-06-one-company-from-start-to-finish.md)

## Why this matters

In June 2014 investors had just valued Uber at 17 billion dollars. Aswath Damodaran, who teaches valuation in New York, worked it out for himself and got $5.9$ billion. A few weeks later Bill Gurley, an early investor in the firm, replied: the estimate might be too low by a factor of 25. Both used the same method. In December 2026 the firm was worth about 122 billion. So what is a method good for if two experts can differ by a factor of 25? For a great deal, once you see *where* they differed. It was not in the arithmetic.

## The idea

A firm is a very large project. You know how to value a project: forecast the cash, bring it back to today, add up ([3.5](03-05-should-we-do-it.md), [3.6](03-06-the-cash-that-a-project-adds.md)).

There is one problem. A project ends and a firm goes on. You cannot write down a forecast for every year until eternity. So you split time in two.

**The years that you can say something about**, perhaps three, perhaps ten. Forecast each.

**Everything after.** By then the firm has grown up. It grows no faster than the economy, and rivals have eaten the special profits. One formula takes care of it.

The awkward truth is that most of the value usually sits in the second part. That is not a fault of the method. A firm *is* mostly its future. But it tells you where to put your effort: into the story of what kind of firm this will be, and not into the third decimal of next year.

And growth has a cost. To sell more a firm needs more shops, more stock and more staff. A forecast in which sales grow and nothing is invested is a fairy tale. It is the most common mistake there is.

## The formal version

The [**free cash flow to the firm**](../reference.md#free-cash-flow-to-the-firm) goes to lenders and owners together:

$$\text{FCF} = \text{operating profit}\times(1 - \tau) - \text{net investment}.$$

If new capital earns a return of ROIC, growing at $g$ takes a share $\frac{g}{\text{ROIC}}$ of the after-tax profit. So $\text{FCF} = \text{NOPAT}\times\big(1 - \frac{g}{\text{ROIC}}\big)$, where NOPAT is the after-tax operating profit. Then

$$\boxed{\ V = \sum_{t=1}^{n}\frac{\text{FCF}_t}{(1 + \text{WACC})^t} + \frac{1}{(1 + \text{WACC})^n}\cdot\frac{\text{FCF}_{n+1}}{\text{WACC} - g}\ }$$

This is a [**discounted cash flow**](../reference.md#discounted-cash-flow) valuation (DCF), and the second term is the [**terminal value**](../reference.md#terminal-value). *In words:* the years you can see, plus a growing perpetuity for the rest.

$V$ belongs to everyone who gave money. For the owners: subtract debt, add spare cash, divide by the number of shares.

## Picture

![The value of 150 is made of 5.0, 5.1 and 7.7 from the first three years and 132 from everything after.](assets/06-01-fig1.svg)

## Worked examples

**Example 1: a small chain of clinics.** After-tax operating profit is 10 this year. It grows by 10 percent for three years and by 3 percent from then on. New clinics earn 20 percent on what they cost in the first years. Later, with more rivals, 12 percent. WACC is 9 percent.

| Year | Profit | Share invested | FCF | Worth today |
|---|---|---|---|---|
| 1 | 11.0 | $\frac{10}{20} = 50\%$ | 5.5 | 5.0 |
| 2 | 12.1 | 50% | 6.05 | 5.1 |
| 3 | 13.3 | $\frac{3}{12} = 25\%$ | 9.98 | 7.7 |

Year 4 brings $13.3\times1.03\times0.75 = 10.3$. Terminal value at the end of year 3: $\frac{10.3}{0.09 - 0.03} = 171$. Today: $\frac{171}{1.09^3} = 132$.

Total: 150. With 30 of debt and 10 million shares, a share is worth 12.

Now shake it:

| WACC | $g = 2\%$ | 3% | 4% |
|---|---|---|---|
| 8% | 169 | 181 | 200 |
| 9% | 144 | **150** | 160 |
| 10% | 125 | 128 | 132 |

One point on the WACC moves the value by 15 to 21 percent. The growth rate matters less than you may have feared, because here growth has to be paid for. If the later clinics earned just 9 percent, the cost of capital, the whole row would read 135 whatever the growth. That is the lesson of [3.4](03-04-shares.md) once more.

**Example 2 (why you'd care): what the two were arguing about.** Damodaran saw Uber as a taxi firm. The world spent about 100 billion a year on taxis. Uber might win a tenth of it. Out came $5.9$ billion.

Gurley saw something else. When it is easier and cheaper to call a car, people will call more cars. Some will not buy one. So the market was not today's taxis but some part of all driving: 450 billion to $1{,}300$ billion. And a network that gets better as it grows ([`industrial-organization` 6.1](../../industrial-organization/lessons/06-01-network-effects.md)) might win much more than a tenth of it.

Put his numbers into the same spreadsheet and the value comes out many times higher. The two did not disagree about finance. They disagreed about how people would get around.

Who was right? The market did turn out to be much larger. It also took far longer to pay: the firm lost $8.5$ billion in 2019 and $9.1$ billion in 2022 and made its first real profit in 2023. Neither man could have known.

But think about what the exercise gave them. A bare "17 billion is too much!" against "No, it is not!" leads nowhere. "You assume a market of 100 billion. Why?" is a question that facts can speak to. That is what a DCF is for.

## Watch out

- **You might think** a DCF finds *the* value. It finds what the value is *if* your story is true. Always show a table, and never a single number with a decimal.
- **You might think** you can add risk by raising the discount rate until the number feels right. Put bad outcomes into the forecast ([4.2](04-02-the-price-of-risk.md)).
- **You might think** a high terminal growth is harmless. A firm that grows by 6 percent for ever, in an economy that grows by 4, will one day be larger than the economy.

## One-liner

> A valuation is a story about a business, written in numbers so that somebody can say which sentence they do not believe.

## Problems

**P1 (🟢)** A firm will have free cash flows of 20 and 24 in the next two years. After that they grow by 3 percent for ever. WACC is 10 percent. The firm has debt of 50, spare cash of 10 and 10 million shares. (a) Find the terminal value at the end of year 2. (b) Find the value of the firm. (c) Find the value of a share.

**P2 (🟡)** Next year's after-tax operating profit is 60 and WACC is 9 percent. Find the value of the firm (a) if it never grows, (b) if it grows by 4 percent for ever and new capital earns 16, and (c) if it grows by 4 percent and new capital earns 8. (d) A chief announces: "We will double our growth." What do you ask?

**P3 (🔴, optional)** An analyst's spreadsheet for a firm shows sales up from 100 to 200 in five years, a margin of 10 percent after tax, and free cash flow equal to profit in every year. Today the firm uses 50 of capital for each 100 of sales. (a) How much capital will the growth need? (b) By how much is the sum of the five free cash flows too high? (c) In the terminal value the analyst uses $\frac{20\times1.04}{0.09 - 0.04}$. Correct it.

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{24\times1.03}{0.07} = 353$. (b) $\frac{20}{1.1} + \frac{24}{1.21} + \frac{353}{1.21} = 18.2 + 19.8 + 291.9 = 330$. (c) $\frac{330 - 50 + 10}{10} = 29$.

**P2.** (a) $\frac{60}{0.09} = 667$. (b) $\frac{60\,(1 - \frac4{16})}{0.05} = 900$. (c) $\frac{60\,(1 - \frac48)}{0.05} = 600$. (d) At what return? Doubling the growth in (c) would destroy still more.

**P3.** (a) 50 more, since sales rise by 100. (b) By 50: that money goes into shops and stock and not to the owners. (c) New capital earns $\frac{10}{50} = 20$ percent, so growth of 4 percent takes $\frac{4}{20} = 20$ percent of profit. The top should be $20.8\times0.8 = 16.6$, and the terminal value $333$ in place of $416$.

</details>

## Flashback

**From [5.6](05-06-who-runs-the-firm.md):** A chief owns 1 percent of the firm. A sponsorship costs 5 million, brings the firm 3 million, and gives the chief a box at the stadium worth 100,000 to the chief. Does it go ahead?

<details>
<summary>Solution</summary>

The firm loses 2 million, of which the chief bears $20{,}000$. The box is worth more. Yes, unless somebody stops it.

</details>

## Connections

- **Backward:** Everything comes together here: cash from [1.3](01-03-profit-is-not-cash.md), return on capital from [2.1](02-01-return-on-capital.md), growth from [3.4](03-04-shares.md) and the rate from [4.3](04-03-what-capital-costs.md).
- **Forward:** [6.2](06-02-by-comparison.md) checks the answer against the prices of similar firms, and [6.6](06-06-one-company-from-start-to-finish.md) runs the machine backward on Costco.
- **Sideways:** Why forecasts need honest ranges, and how to test them, is the theme of [`time-series` 2.5](../../time-series/lessons/02-05-testing-a-forecast-honestly.md) and [`time-series` 2.6](../../time-series/lessons/02-06-ranges-combinations-and-machine-learning.md).
