# International Relations · Lesson 2.3: Measuring power and polarity

> ⏱ ~15 min · Module 2: Realism, power and security · Builds on: [2.2](02-02-structural-realism-anarchy-balance-and-polarity.md), [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md), [`philosophy-of-science` 2.5](../../philosophy-of-science/lessons/02-05-lakatos-and-feyerabend.md) · Unlocks: [2.4](02-04-the-security-dilemma.md)

## Why this matters

Thucydides asks his readers to imagine Sparta deserted. Posterity, he says, would doubt her fame, while Athens's ruins would make her look twice as strong as she was. The ruins are now spreadsheets. In 2025 the United States spent about 2.8 times what China did on its armed forces; on the Correlates of War composite index for 2022, China's share of world capabilities is nearly twice America's. Whether the world is unipolar, bipolar or multipolar depends on which ruler you pick up.

## The idea

[2.2](02-02-structural-realism-anarchy-balance-and-polarity.md) made the [distribution of capabilities](../reference.md#distribution-of-capabilities) the one part of structure that varies between anarchic systems, and defined [polarity](../reference.md#polarity) as the number of great powers. Both must be measured. **Power as resources** is what can be counted before a contest: money, soldiers, steel, people. **Power as outcomes** is getting others to do what they otherwise would not, and it shows only afterwards. Every index counts resources; none says at what rate they convert into outcomes, so the [two senses](../reference.md#power-as-resources-and-outcomes) come apart.

## Source

> For I suppose if Lacedaemon were to become desolate, and the temples and the foundations of the public buildings were left, that as time went on there would be a strong disposition with posterity to refuse to accept her fame as a true exponent of her power. And yet they occupy two-fifths of Peloponnese and lead the whole, not to speak of their numerous allies without. Still, as the city is neither built in a compact form nor adorned with magnificent temples and public edifices, but composed of villages after the old fashion of Hellas, there would be an impression of inadequacy. Whereas, if Athens were to suffer the same misfortune, I suppose that any inference from the appearance presented to the eye would make her power to have been twice as great as it is.

— Thucydides, *History of the Peloponnesian War*, I.10, translated by Richard Crawley (Everyman/Dent text; Crawley's Longmans printing of 1876 has the same words here).

Two thought experiments make one claim: what is visible misstates power, in both directions. The weight falls on "a true exponent of her power" and "any inference from the appearance presented to the eye": buildings are an index, and the index is biased. The correction lists what Sparta's power consisted of: land, leadership ("lead the whole") and allies. The next sentence draws the rule: no settling for "an inspection of a town to the exclusion of a consideration of its power."

A *resources* reading says Thucydides swaps a bad inventory for a better one, land and allies for temples. An *outcomes* reading notices that what he trusts is "fame", the record of what Sparta did, and that he then sizes the Trojan expedition from Homer's account rather than from Mycenae's remains. Modern indices take the first road; the second is the conversion problem they cannot settle.

## The argument

**Three rulers.** Shares of the world total, at the latest data year:

| Measure | Data year and source | US % | China % |
|---|---|---|---|
| [Military expenditure](../reference.md#military-expenditure-share) | 2025, SIPRI (April 2026) | 33 | 12 (SIPRI estimate) |
| [GDP at market exchange rates](../reference.md#gdp-at-market-rates-and-ppp) | 2025, IMF *World Economic Outlook* (October 2026) | 26.05 | 16.56 |
| GDP at purchasing-power parity (PPP) | 2025, same | 14.64 | 19.57 |
| [CINC](../reference.md#cinc) | 2016, COW v6.0 / 2022, v7.0 | 13.3 / 12.4 | 23.1 / 23.4 |

Spending counts what a state mobilizes in one year (954 billion dollars for the United States, of a world 2,887 billion), not its stock of weapons. Market-rate GDP prices output at what it fetches abroad, which buys oil and chips overseas; PPP reprices it at common prices, which pays soldiers and pours concrete at home. China's economy is 64 percent of America's at market rates and 134 percent at PPP. The Correlates of War (COW) Composite Index of National Capability (CINC) is the mean of a state's shares of six system totals, equally weighted: military expenditure, military personnel, iron and steel, primary energy consumption, total population and urban population. All but military expenditure count sheer mass; none measures technology. So CINC (v6.0) ranks China above the United States in every year from 1995 and never shows the 1990s as unipolar ($N$ stays above 3.6): properties of the index, not verdicts on who is stronger.

**From shares to a number.** Keep the great powers only and divide each one's capability by their total: that is its [capability share](../reference.md#capability-share) $p_i$, a fraction. Then

$$H = \sum_i p_i^2, \qquad N = \frac{1}{H}.$$

$H$ is the [Herfindahl concentration](../reference.md#herfindahl-concentration). $N$, the [effective number of great powers](../reference.md#effective-number-of-great-powers), is the [effective number of parties](../../political-institutions/reference.md#effective-number-of-parties) applied to states: how many equal-sized powers would be this concentrated. It keeps that formula's [traps](../../political-institutions/reference.md#effective-number-formulas): shares go in as fractions, and $N$ measures concentration, not a head count. J. David Singer, Stuart Bremer and John Stuckey (1972, the article of record for the CINC data) rescaled $H$ by the number of great powers $n$, so that 0 means all equal and 1 means one power holds everything: the [concentration index](../reference.md#sbs-concentration-index)

$$\mathrm{CON} = \sqrt{\frac{H - 1/n}{1 - 1/n}}.$$

On CINC shares among COW's great powers (v6.0), $N$ was 5.73 in 1913, 3.47 in 1950, 3.60 in 1989 and 3.07 in 2016 (2.90 in 2022, v7.0). Who counts as a great power is COW's coding decision; it counts China from 1950, so the CINC system is never literally two-power. [Unipolarity](../reference.md#unipolarity), one power far ahead of all others, is the third case; its history after 1991 is [1.7](01-07-the-end-of-the-cold-war-and-the-unipolar-moment.md)'s.

**What polarity is supposed to do.** In 1964 two articles drew opposite conclusions from the same variable ([bipolar and multipolar stability](../reference.md#bipolar-and-multipolar-stability)).

Kenneth Waltz, "The Stability of a Bipolar World" (*Daedalus*, 1964), developed in *Theory of International Politics* (1979), paraphrased:

**P1.** With two great powers, each knows which state is its one dangerous rival. *[conceptual]* *In words:* no doubt about whom to watch.

**P2.** Each therefore watches the other closely and answers its gains mainly by its own effort, not by allies whose loyalty is uncertain. *[empirical]* *In words:* [internal balancing](../reference.md#internal-and-external-balancing) dominates.

**P3.** Great-power wars come largely from miscalculation: of a rival's strength, or of who will side with whom. *[empirical]* *In words:* wars start from mistakes about coalitions.

**∴ C.** Bipolar systems are more stable than multipolar ones. *In words:* fewer poles, fewer miscalculations.

Karl Deutsch and J. David Singer, "Multipolar Power Systems and International Stability" (*World Politics*, April 1964), paraphrased:

**D1.** Each added independent power multiplies the possible pairs of relations: $n$ powers have $n(n-1)/2$ pairs, so two have 1 and five have 10. *[conceptual]* *In words:* more players, many more relationships.

**D2.** With more partners, a state's attention and hostility spread across more of them, and a rival on one issue is a partner on another. *[empirical]* *In words:* ties cut across.

**D3.** Diluted, cross-cutting attention slows the escalation that a single fixed rivalry feeds. *[empirical]* *In words:* no one rival gets all the fear.

**∴ C.** Multipolar systems are more stable than bipolar ones. *In words:* more players, less fixation.

Deutsch and Singer deny what P2 takes for granted, that close attention to one rival lowers the danger; for them it raises it. Waltz denies D2–D3: more partners mean more doubt about alignments, which is the miscalculation P3 fears.

**Grading the record.** Where states failed to balance, realists added auxiliary claims. Thomas Christensen and Jack Snyder ("Chain Gangs and Passed Bucks", *International Organization*, 1990) argued that multipolarity disposes states either to tie themselves to allies unconditionally ([chain-ganging](../reference.md#chain-ganging-and-buck-passing)) or to leave balancing to others (buck-passing), and used Jervis's offense-defense variable, as statesmen perceived it ([2.4](02-04-the-security-dilemma.md)), to say which, reading 1914 as the first and 1939 as the second. John Vasquez (*American Political Science Review*, December 1997) applied Lakatos's test ([`philosophy-of-science` 2.5](../../philosophy-of-science/lessons/02-05-lakatos-and-feyerabend.md)): a repair is [progressive](../../philosophy-of-science/reference.md#progressive-problem-shift) if it predicts a [novel fact](../../philosophy-of-science/reference.md#novel-prediction), some of it corroborated; otherwise [degenerating](../../philosophy-of-science/reference.md#degenerating-problem-shift). His [verdict](../reference.md#vasquez-degeneration-charge) on the balancing research: degenerating, with protean theorizing, no statement of what would count against it, auxiliary propositions that explain flaws away, and few strong findings. Replies in the same issue: Waltz, that Vasquez distorted Lakatos and that explanation, not prediction, is the test; Colin and Miriam Fendius Elman, that he conflated neorealism with the claim that balancing is a common foreign policy; Christensen and Snyder, that their amendment explains more and travels to new cases; Stephen Walt, that Lakatos's model is itself widely rejected.

**The crux.** Whether fixing attention on one rival makes miscalculation less likely (Waltz) or feeds a hostility that more partners would dilute (Deutsch and Singer).

**What would move it.** Great-power war rates compared across systems with different numbers of poles, other causes held apart. The one long bipolar stretch, after 1945, coincides with nuclear weapons ([2.5](02-05-nuclear-deterrence.md)), so cleaner tests vary concentration within the multipolar era ($N$ ran from 3.49 in 1816 to 5.73 in 1913); Singer, Bremer and Stuckey built CON for that test on major-power war, 1820–1965. Waltz's side can reply, as he did to Vasquez, that explanation, not prediction, is the test of a theory; Deutsch and Singer's side, that a virtue visible only in a nuclear sample may belong to the weapons.

## Four rulers, two rankings

![Bar chart of US and Chinese percent shares of the world under four measures: spending 33 and 12, market GDP 26.1 and 16.6, PPP GDP 14.6 and 19.6, CINC 12.4 and 23.4](assets/02-03-fig1.svg)

*The United States leads on spending and market-rate GDP; China leads on PPP and on CINC, which weights people, steel, energy and soldiers.*

## Worked examples

**Example 1 (clean, invented): bipolar with a tail.** Five great powers hold composite capability shares: Feldora 0.46, Gessland 0.34, and three lesser great powers 0.08, 0.07 and 0.05.

$$H = 0.2116 + 0.1156 + 0.0064 + 0.0049 + 0.0025 = 0.3410, \qquad N = \frac{1}{0.3410} \approx 2.93, \qquad \mathrm{CON} \approx 0.420.$$

$N \approx 2.9$ does not mean three poles: it is the number of *equal* powers that would be this concentrated. Feldora and Gessland hold 0.80, and the two alone would give $N \approx 1.96$. By a threshold (who is far ahead) the system is bipolar; by concentration, "about three"; by heads, five. A polarity claim has to say which.

**Example 2 (hard, invented): the ruler decides.** Feldora and Gessland measured three ways. CINC components, as shares of system totals:

| Component | Feldora | Gessland |
|---|---|---|
| Military expenditure | 0.40 | 0.20 |
| Military personnel | 0.15 | 0.30 |
| Iron and steel | 0.20 | 0.35 |
| Energy consumption | 0.30 | 0.25 |
| Urban population | 0.18 | 0.30 |
| Total population | 0.08 | 0.35 |
| **CINC (mean)** | **0.2183** | **0.2917** |

GDP shares are 0.30 and 0.18. Spending and GDP rank Feldora first; CINC ranks Gessland first, carried by population, personnel and steel. Where it stops: structural realism makes the distribution of capabilities decisive but supplies no weights for combining them, so it cannot say which ranking is *the* distribution. CINC's defenders argue that mobilizable mass decides long wars; GDP's, that money buys technology and raw population overcounts poor states. Each is a theory of what power is, chosen before any polarity number is computed.

## Watch out

- You might think $N = 2.93$ means about three poles, but $N$ counts *equal-sized equivalents*: Example 1 has two leaders and a tail.
- You might think CINC's China-first ranking since 1995 shows that China is stronger, but it shows what the index weights: mass, not GDP or technology.
- You might think the United States outspends the next nine countries combined, but on SIPRI's 2025 figures it outspends the next six (905 billion dollars), not the next seven (988 billion).
- You might think bipolar means exactly two great powers, but it is a threshold judgement about who stands far ahead: COW counts at least five great powers every year from 1950. (Nor is polarity the "polarized" of [`political-institutions` 4.4](../../political-institutions/lessons/04-04-party-systems.md): ideological distance.)

## One-liner

> Polarity is only as good as the ruler: spending and market-rate GDP put the United States first, PPP and CINC put China first, $N = 1/\sum p_i^2$ turns any ruler's shares into a concentration, and whether two poles or many keep the peace turns on miscalculation, which the one bipolar case cannot settle.

## Problems

**P1 (🟢) *(Formal.)*** Invented numbers. Five great powers have raw capability scores: Feldora 50, Gessland 45, and three lesser great powers 30, 25 and 10.

(a) Compute each capability share (exact decimals), $H$ (four decimals) and $N$ (two decimals).

(b) A rival coder sets a higher threshold and drops the smallest power from the great-power list. Recompute $H$ and $N$.

(c) One line: why does the great-power list change the answer? *Optional:* compute CON (three decimals) for both lists and say in one line why it moves the opposite way.

**P2 (🟡) *(Formal (a) · Exegetical (b).)*** Invented numbers. CINC components, as shares of system totals, in the order military expenditure, military personnel, iron and steel, energy consumption, urban population, total population: Feldora 0.10, 0.05, 0.12, 0.15, 0.09, 0.04; Gessland 0.03, 0.12, 0.10, 0.08, 0.11, 0.16. Their shares of world GDP are 0.14 and 0.07.

(a) Compute each state's CINC (four decimals) and say which ranks first.

(b) Two sentences: which components produce the flip from the GDP ranking, and what does each measure assume power is?

**P3 (🔴) *(Exegetical (a)–(b) · Evaluative (c).)*** Apply to a hard case. Invented: Feldora grows fast, and three small neighbours that structural realism expected to balance against it do not. All three send most of their exports to Feldora. A structural realist adds an auxiliary claim to the balancing proposition: *a small state that sends most of its exports to a rising power will not ally against it.* The claim was written after the three neighbours' choices were known. A fourth neighbour sends 60 percent of its exports to Feldora and has not yet answered Gessland's offer of a defence pact against Feldora. Two years later it signs the pact.

(a) By Lakatos's criteria as [`philosophy-of-science` 2.5](../../philosophy-of-science/lessons/02-05-lakatos-and-feyerabend.md) states them, what would make this amendment progressive rather than degenerating? Two sentences.

(b) Grade the amendment on this record. One line.

(c) Should this record count against structural realism's balancing programme as a whole? Use at least one reply from the 1997 exchange. 150 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Total 160. Shares: Feldora $50/160 = 0.3125$; Gessland $0.28125$; the others $0.1875$, $0.15625$, $0.0625$.

$$H = 0.09766 + 0.07910 + 0.03516 + 0.02441 + 0.00391 = 0.2402, \qquad N = 1/0.2402 \approx 4.16.$$

(b) Total 150. Shares $0.3333$, $0.3000$, $0.2000$, $0.1667$; $H = 0.2689$, $N \approx 3.72$.

(c) The threshold decides who is in the denominator: dropping a small power leaves fewer, larger shares, so $H$ rises and $N$ falls. Optional: CON is $0.224$ with five powers and $0.159$ with four. It falls because it is measured against an equal split among the $n$ powers counted, and the four that remain are closer to an equal four-way split than the five were to an equal five-way split.

**Must hit, strict:**

- Shares as fractions summing to 1; $H$ and $N$ to the stated decimals (0.2402, 4.16; 0.2689, 3.72).
- (c) names the coding decision (who counts as a great power) as the source of the change.

**Wrong turns:** computing $H$ from percents (giving about 2,402); reading $N = 4.16$ as "four poles"; recomputing (b) with the old total of 160.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Feldora: $(0.10+0.05+0.12+0.15+0.09+0.04)/6 = 0.55/6 = 0.0917$. Gessland: $0.60/6 = 0.1000$. Gessland ranks first on CINC, though Feldora's GDP share is twice Gessland's.

**Must hit, strict (b):**

- The flip comes from total population (0.16 against 0.04) and military personnel (0.12 against 0.05), with urban population adding a little; together Gessland's leads (0.21) outweigh Feldora's in spending, energy and steel (0.16).
- GDP treats power as economic output valued at prices; CINC treats it as mobilizable mass (people, soldiers, heavy industry, energy), equally weighted.

**Wrong turns:** averaging only the components a state leads on; saying CINC "proves" Gessland stronger rather than that it weights mass.

**Model answer (b):** Gessland's large population and army (0.16 and 0.12, against 0.04 and 0.05) outweigh Feldora's leads in spending, energy and steel. GDP assumes power is what an economy produces at market value; CINC assumes it is the mass a state can mobilize, each component counting equally.

---

**P3** *(Exegetical (a)–(b) · Evaluative (c))*

**Must hit, strict (a):**

- Theoretically progressive: the amended theory predicts some novel fact, one it was not built to fit; the three neighbours' choices were used to build it, so they do not count.
- Empirically progressive: some of that new content is corroborated. Progressive needs both; failing either is degenerating.

**Must hit, strict (b):**

- It predicted a novel fact (the fourth neighbour would not ally against Feldora), so it was theoretically progressive; the fact did not arrive, so on the two-condition definition the shift is degenerating as of this record.

**Must hit, any verdict (c):**

- Separate the amendment from the programme: Lakatos grades a series of shifts, the grade is indexed to a date, and a programme can recover.
- State Vasquez's side at full strength: a run of repairs that only absorb failures is the evidence of degeneration, and this is one more.
- Use a 1997 reply accurately: Waltz (explanation, not prediction, is the test), or the Elmans (balancing as a common foreign policy is not neorealism's core claim), or Walt (Lakatos's model is itself widely rejected).
- Say what further record would change the answer.

**Wrong turns:** calling the amendment progressive because it now fits the three neighbours (accommodation is not novelty); calling it ad hoc because it protects the core (protecting the core is what the negative heuristic requires).

**Model answer (c), one of several:** One failed prediction grades one shift, not the programme. Lakatos asks whether the series of repairs keeps buying novel corroborated content, and this repair, unlike a purely accommodating one, at least risked a prediction. Vasquez's reply is that the series is the problem: balancing failures keep getting new auxiliaries, and this one failed. The Elmans' reply narrows the target: if the neighbours' alignments are foreign-policy choices, Waltz's theory of outcomes never predicted them, so neither the anomaly nor the failed repair touches the core. I would count it against the amendment and only weakly against the programme. What would change that: further auxiliaries of the same kind failing, with no corroborated novel prediction anywhere in the series.

</details>

## Flashback

**From Lesson [2.1](02-01-classical-realism.md) (Classical realism):** *(Diagnose: Exegetical (a) · Evaluative (b).)* An invented speech, not the words of any real person or government, by the foreign minister of Orvessa, its region's leading naval and trading power:

> "Orvessa asks nothing for itself. Open sea lanes and low tariffs serve every nation alike, and any government that understands its true interest wants them. The states now demanding a toll on the Narrows are not defending their interest but mistaking it; in disturbing the peace they harm themselves most of all."

(a) Name the doctrine E. H. Carr would find in this speech, and say what, on his reading, it conceals. Two sentences.

(b) Does Carr's diagnosis show that open sea lanes are against the smaller states' interest? 100 words or fewer.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- The [harmony of interests](../reference.md#harmony-of-interests): every state's true interest lies in peace and the general good, so a state that resists has mistaken its own ("understands its true interest", "mistaking it").

- Carr reads it as the ideology of satisfied powers, which call the order that benefits them everyone's interest. It conceals that Orvessa gains most from that order, and that the states seeking a toll may have a real interest in changing it, not a mistaken one.

**Must hit, any verdict (b):**

- Separate whose interest a claim serves from whether it is true: an order can serve the strong most and still leave the weak better off.

- State the liberal rival at full strength (2.1's R1–R2): trade and law can align interests.

- Use Carr's own limit: pure realism is sterile, and sound politics needs both power and morality ([utopianism and realism](../reference.md#utopianism-and-realism)).

- Name the deciding evidence: the smaller states' gains from open lanes against what a toll would bring in and cost them.

**Wrong turns:** (a) Morgenthau's principle 5: the speech claims a universal interest, not the moral law. (b) "It is ideology, so it is false", or "the lanes help them, so Carr is wrong": each turns a claim about function into a verdict on truth.

**Model answer (b), one of several:** No. Carr shows whose interest the doctrine serves: a satisfied power presents the order it gains most from as everyone's interest and calls dissent a mistake. That concerns function, not truth: open lanes may still pay the smaller states better than a toll, as a liberal would argue, and Carr himself held pure realism sterile. What would decide it: their trade gains under open lanes against a toll's revenue and costs, and whether they would choose the rule without Orvessa's fleet.

</details>

## Connections

- **Backward:** [2.2](02-02-structural-realism-anarchy-balance-and-polarity.md) defined polarity and derived balancing; this lesson counts the poles and grades the balancing proposition's repairs. [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md) owns the effective-number formula and its traps. What GDP counts is [`macro-refresher` 1.1](../../macro-refresher/lessons/01-01-gdp-three-ways.md); why market and purchasing-power rates differ is [5.3](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md).
- **Forward:** [2.4](02-04-the-security-dilemma.md) teaches the offense-defense variable Christensen and Snyder borrowed. [5.3](05-03-hegemonic-stability-and-the-liberal-economic-order.md) asks what a preponderant power does with its share. [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [1.4](../../conflict-and-bargaining/lessons/01-04-power-shifts-and-preventive-war.md) turns shifts in the distribution of power into a commitment problem.
- **Sideways:** [`philosophy-of-science` 2.5](../../philosophy-of-science/lessons/02-05-lakatos-and-feyerabend.md) owns Lakatos's criteria applied here to neorealism, as [`social-theory` 2.3](../../social-theory/lessons/02-03-capitalism-and-the-test-of-history.md) applied them to Marxism ([card](../../social-theory/reference.md#progressive-and-degenerating-revisions)); the same $\sum p_i^2$ measures party fragmentation in [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md) and market concentration in industrial organization. The same index of concentration, used to judge mergers, is [`industrial-organization` 1.4](../../industrial-organization/lessons/01-04-counting-firms.md).
