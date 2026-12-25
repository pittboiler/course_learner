# Psychology · Lesson 3.3: The short shelf

> ⏱ ~15 min · Module 3: Learning and memory · Builds on: [2.2 Signal or noise?](02-02-signal-or-noise.md), [2.4 What you miss](02-04-what-you-miss.md) · Unlocks: [3.4 How fast do we forget?](03-04-how-fast-do-we-forget.md), [5.4 What does an IQ test measure?](05-04-what-does-an-iq-test-measure.md)

## Why this matters

Read this once and look away: 7 4 1 9 6 3 8 2 5 0 4 7. You will get perhaps the first six or seven. Now this: 1492 1776 1945. That is twelve digits too, and you will have them tomorrow.

Everything that you think through on purpose has to pass over a very small shelf: the numbers in a sum, the beginning of this sentence, the reason why you went into the kitchen. The shelf is called **working memory**. It is one of the tightest limits of the human mind, and most good teaching and good design consists in respecting it.

## The idea

How small is the shelf? George Miller's famous guess in 1956 was "seven, plus or minus two". That is about what people can repeat aloud. But repeating is a trick, since the inner voice goes around and around. Take the voice away, by having people mumble "the, the, the", or by flashing colored squares too briefly to name them, and only three to five things remain.

Three to five *what*? That is the interesting part. The shelf does not count letters or bits. It counts **chunks**, things you already know as one piece. For you 1492 is one chunk. For a child who has never heard of Columbus it is four.

This explains experts. Show a chess master a position from a real game for five seconds and take it away. The master puts nearly all the pieces back. A beginner manages about four. Is the master's memory better? Scatter the same pieces over the board *at random*, and the advantage almost disappears. The master did not see 25 pieces but five or six familiar groups. The shelf is the same size. The parcels are bigger.

So knowledge is not the opposite of thinking. It is what makes room for it. A child who still has to work out $7 \times 8$ has no space left to see where the problem is going.

## The formal version

Flash $N$ colored squares, wait a second, and ask whether one of them has changed. Let $H$ be the share of changes that are noticed and $F$ the share of false alarms. Suppose that a person holds $K$ of the $N$ squares. If the changed one is among them, they notice it. If not, they guess. Then

$$\boxed{\ K = N\,(H - F)\ }$$

*In words:* the [number of things on the shelf](../reference.md#working-memory-capacity). The false alarms show how often a "yes" is a guess, and we take it off.

(Why it works: say one square is tested, and it is among the held ones with chance $K/N$. If it is not held, the person guesses "changed" with some chance $g$. Then $H = K/N + (1 - K/N)\,g$ and $F = (1 - K/N)\,g$. Subtract, and the guessing drops out: $H - F = K/N$.)

For chunks: if you hold $K$ chunks with $c$ pieces in each, you can repeat $K \times c$ pieces.

## Picture

![Items held against items shown. Up to four squares nearly all are held. After that the line is flat at a little under four, however many squares are shown.](assets/03-03-fig1.svg)

## Worked examples

**Example 1: measuring your shelf.** With 4 squares you notice 95 percent of the changes and give 5 percent false alarms. With 8 it is 58 and 10 percent, with 12 it is 42 and 10 percent.

- $4 \times 0.90 = 3.6$, $\;8 \times 0.48 = 3.8$, $\;12 \times 0.32 = 3.8$.

Your *accuracy* falls steeply, from excellent to poor. But the number behind it stands still. That is the mark of a shelf with a fixed number of places.

**Example 2 (why you'd care): the man with 79 digits.** In the late 1970s an ordinary student who could repeat seven digits practiced for an hour, several days a week. After 230 hours he could repeat 79 digits, read to him one per second. Had his shelf grown elevenfold?

He was a keen runner. He had learned to hear "3492" as "3 minutes 49.2, near the world record for the mile". Later he bundled three or four such times into a group, and groups into bigger groups. With chunks of 4 digits, and 4 chunks to a group, and 4 or 5 groups, he gets to about 70.

Then the researchers read him *letters*. He was back at six.

This is why the hope of brain training was disappointed. If you practice a memory game, you get better at that game and at close relatives of it. Reviews that compare trainees with people who did some *other* activity find practically no gain in reasoning or at school. You trained the parcels, not the shelf.

**What to do with it.** Give no one five new things at once. Put what belongs together *close together*: a label on the drawing and not in a legend below it, so that nobody has to carry it across. Write down the steps of a sum. And if someone is lost, ask not "are you paying attention?" but "how many things are you holding?"

## Watch out

- **You might think** the shelf is a place where things wait before they go into permanent memory. Holding is not storing. You can keep a phone number alive for ten minutes by repeating it and have lost it by evening.
- **You might think** "seven plus or minus two" is a law for menus and slides. Items on a screen need not be held at all. They are on the screen.
- **You might think** exactly four places have been proved. Some researchers think of a fluid that can be spread thinly over more things, each of them then being blurred. The quarrel is about the form of the limit, not about its size.
- **You might think** a small shelf means low ability. Its size does go along with reasoning scores. But a person who knows a field beats a cleverer one who does not, *in* that field.

## One-liner

> The shelf holds about four things, so make the things bigger.

## Problems

**P1 (🟢)** In a test with 6 squares a person notices 75 percent of the changes and gives 10 percent false alarms. (a) Find $K$. (b) With 10 squares it is 50 and 15 percent. Find $K$. (c) What do the two results say together?

**P2 (🟡)** You must remember F B I N A S A C I A U N O N A T O. (a) How many letters are there? How many chunks for someone who knows the names? (b) Would a person who reads only Chinese find it as easy? (c) A teacher writes a formula with nine new symbols on the board. Give two ways to make it fit onto the shelf.

**P3 (🔴, optional)** A master replaces 22 of 25 pieces from a real position and 6 from a random one. A beginner replaces 4 and 3. (a) Suppose that both hold 5 chunks at most. How large are the master's chunks in the real position? (b) Why is the master still a little better on the random board? (c) A friend says: "That proves that chess makes you smarter." What does it prove?

<details>
<summary>Solutions</summary>

**P1.** (a) $6 \times 0.65 = 3.9$. (b) $10 \times 0.35 = 3.5$. (c) Four more squares did not add anything. The person holds between three and four, whatever is shown.

**P2.** (a) 17 letters, and five chunks: FBI, NASA, CIA, UNO, NATO. (b) No. Without the names in long-term memory each letter is a chunk, and an unfamiliar sign may cost more than one. (c) For example: introduce the symbols two or three at a time over several examples, and give a name to groups that belong together ("this part is just the average"). Or leave the definitions visible beside the formula.

**P3.** (a) $22/5 = 4.4$ pieces per chunk. (b) Even among scattered pieces a few familiar patterns turn up by chance, and the master knows many more patterns. (c) That chess players know chess positions. If their memory were better in general, they would be far ahead on the random board as well.

</details>

## Flashback

**From [2.2](02-02-signal-or-noise.md):** Person A notices 84 percent of changes with 16 percent false alarms, and person B 69 percent with 7. Find $d'$ for both. ($z$: $0.99$, $-0.99$, $0.50$, $-1.48$)

<details>
<summary>Solution</summary>

A: $0.99 + 0.99 = 1.98$. B: $0.50 + 1.48 = 1.98$. They are equally sharp. B is only slower to say yes.

</details>

## Connections

- **Backward:** The narrow gate of [2.4](02-04-what-you-miss.md) decides what gets onto the shelf at all.
- **Forward:** What happens to things after they leave it is [3.4](03-04-how-fast-do-we-forget.md). The link between the shelf and reasoning returns in [5.4](05-04-what-does-an-iq-test-measure.md).
- **Sideways:** Bundling common patterns into short names is what a good code does: [`information-theory` 2.4](../../information-theory/lessons/02-04-huffman-coding.md). Where the brain keeps the shelf is [`neuroscience` 4.2](../../neuroscience/lessons/04-02-memory-systems.md).
