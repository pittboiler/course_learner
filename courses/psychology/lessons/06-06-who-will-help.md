# Psychology · Lesson 6.6: Who will help?

> ⏱ ~15 min · Module 6: Feeling, and other people · Builds on: [2.2 Signal or noise?](02-02-signal-or-noise.md), [6.2 Does money buy happiness?](06-02-does-money-buy-happiness.md), [6.4 Going along](06-04-going-along.md), [6.5 Us and them](06-05-us-and-them.md) · Unlocks: [7.4 Does therapy work?](07-04-does-therapy-work.md)

## Why this matters

In March 1964 Kitty Genovese was murdered outside her home in New York. Two weeks later a newspaper wrote that 38 neighbors had watched for half an hour and that nobody had called the police while it went on. It became the emblem of the cold city.

The story is false. There is no trace of 38 people who watched. Few saw anything, some shouted from the window, and one neighbor ran down and held Kitty in her arms as she died. But the false story led to a good question. *Does it help or harm you, if you are in trouble, that many people are there?*

## The idea

John Darley and Bibb Latané had an idea that explains the silence without calling anyone cold. If I alone see you fall, it is up to me. If ten of us see it, I have a tenth of the duty and all of the excuses. Someone has surely called. And the others look calm, so perhaps it is nothing. But they look calm because *they* are looking at *me*.

They tested it in 1968. Students talked with others through headphones. Suddenly one of the voices seemed to have a seizure. It stammered, choked and asked for help. Those who thought that they were the only listener left the room to get help in 85 percent of cases while the seizure lasted. With one other listener it was 62 percent, and with four others 31.

This **diffusion of responsibility** is well established. In 105 comparisons the average effect is $g = -0.35$. The more people there are, the less likely *each one* is to act.

But the victim has a different question. The victim wants to know whether *anyone* comes. And those are two different numbers.

For half a century nobody could look, since nobody can plan a real attack. Then came the cameras. A team went through recordings of 219 public fights and assaults in Britain, the Netherlands and South Africa. In 91 percent of them at least one bystander stepped in, and usually several did. With more people there, the chance that someone helped was *greater*.

## The formal version

If each of $n$ bystanders helps with chance $p_n$, independently of the others, then

$$\boxed{\ P(\text{someone helps}) = 1 - (1 - p_n)^{\,n}\ }$$

*In words:* [the chance that not everybody stays away](../reference.md#someone-helps). It depends on a race: $p_n$ falls with the size of the crowd, and the exponent rises.

How far *would* $p_n$ fall if people were cool calculators? Let help be worth $b$ to each of them, no matter who gives it, and let it cost the helper $c$, less than $b$. This is the **volunteer's dilemma**. In balance nobody can gain by changing, so stepping forward and waiting must be equally good. That gives

$$P(\text{a given person stays away}) = \left(\frac{c}{b}\right)^{1/(n-1)},$$

$$P(\text{nobody helps}) = \left(\frac{c}{b}\right)^{n/(n-1)}.$$

*In words:* for [cool calculators](../reference.md#volunteers-dilemma) the danger that nobody helps *grows* with the crowd, up to $c/b$. (Why: stepping forward brings $b - c$ for sure. Waiting brings $b$ unless all the other $n - 1$ stay away as well. Set the two equal.)

## Picture

![Two curves against the number of bystanders, 1 to 5, in the seizure experiment. The chance that a given person helps in time falls from 85 percent to 62 with two and 31 with five. The chance that at least one helps stays flat at about 85.](assets/06-06-fig1.svg)

## Worked examples

**Example 1: is the crowd dangerous?** Take the numbers of 1968.

- One listener: 85 percent.
- Two: $1 - 0.38^2 = 86$ percent.
- Five: $1 - 0.69^5 = 84$ percent.

Each single person helps much less often. For the *victim* it makes no difference at all. The two effects cancel almost exactly. The textbooks reported the first number and forgot the second.

**Example 2 (why you'd care): what do people really do?** Let help cost $0.4$ of what it is worth. For cool calculators the danger that nobody helps is

- with two people: $0.4^2 = 0.16$;
- with five: $0.4^{5/4} = 0.32$;
- with very many: $0.4$.

Now compare. In an experiment with real money, groups of 15 and more *always* had a volunteer. And in the streets it was 91 percent. People step forward more often than the calculation says. They don't only want the thing done. Many want to be someone who does it.

**Lost wallets** show the same. In 40 countries researchers handed in 17,303 wallets at banks, theaters and police stations: "I found this, I have to go." Would the clerk write to the owner?

- With no money in it 40 percent did.
- With about 13 dollars 51 percent.
- In three countries they also tried 94 dollars. There even more did, 72 percent.

Laypeople had predicted the opposite, and economists had expected no gain. *The more there was to steal, the more people were honest.* Keeping an empty wallet is careless. Keeping a full one makes me a thief, and that is a high price.

**What to do.** If you need help, take away the excuses. Point at one person: "You in the green jacket, call an ambulance." Now it is *their* duty, and they know it is serious. If you are the bystander, act as if you were alone, since the others are waiting for a sign. You need not fight. Calling, shouting and staying near all count.

## Watch out

- **You might think** the false story was harmless. It taught two generations that others won't help. People who believe that are less likely to call for help.
- **You might think** the bystander effect has been refuted. For the single person it holds, and recordings from the street cameras of Copenhagen show it too. What was wrong is the conclusion for the victim.
- **You might think** $1 - (1-p)^n$ is exact. People watch one another, so they are not independent. When one person starts, others follow. That helps the victim more than the formula says.
- **You might think** the effect is the same everywhere. It is weaker when the danger is plain, when bystanders know each other, and when they can support each other.

## One-liner

> Each one of a crowd helps less, and the crowd helps all the same.

## Problems

**P1 (🟢)** Alone, a person helps in 60 percent of cases, with two others present in 30 percent. (a) How likely is it that at least one of the three helps? (b) Is the victim better off with one bystander or with three? (c) How high would each one's chance have to be for a tie?

**P2 (🟡)** Ten people in a shared kitchen all see that the dishwasher is full. Emptying it costs an effort of 1, and a clean kitchen is worth 4 to each. (a) How likely is it, for cool calculators, that a given person leaves it? (b) That all leave it? (c) Suggest a rule that solves the problem without raising the benefit. Why does it work?

**P3 (🔴, optional)** A town wants more crimes to be reported. Plan A is a poster: "38 people looked away. Don't be the 39th!" Plan B gives each house on a street one named contact person for the week. (a) Judge A with what you know from [6.4](06-04-going-along.md) and from this lesson. (b) Judge B. (c) After B the number of reports rises by 20 percent. Does that show that B works, or that there is more crime? How could you find out?

<details>
<summary>Solutions</summary>

**P1.** (a) $1 - 0.7^3 = 66$ percent. (b) With three, slightly. (c) $(1-p)^3 = 0.4$, so $p = 1 - 0.737 = 26$ percent.

**P2.** (a) $(1/4)^{1/9} = 0.857$. (b) $(1/4)^{10/9} = 0.214$. (c) A rota. Then one person is alone with the duty and there is nobody to wait for. Diffusion needs doubt about whose turn it is.

**P3.** (a) It tells people that looking away is common, and so makes it normal. It is also untrue. (b) It names one person who is responsible, which is what the seizure experiment and the green jacket suggest. (c) Not by itself, since reports can rise with crime or with willingness to report. Choose the streets for B by lot and compare them with the others. Also look at something that does not depend on reporting, such as visits to hospital after assaults or a survey of victims.

</details>

## Flashback

**From [6.5](06-05-us-and-them.md):** Name A gets 90 calls from 600 applications and name B 60 calls from 600. (a) Find the callback ratio. (b) How many applications does each need for one call?

<details>
<summary>Solution</summary>

(a) $0.15/0.10 = 1.5$. (b) About $6.7$ and 10.

</details>

## Connections

- **Backward:** Waiting for others to show whether it is serious is the first reason for conformity in [6.4](06-04-going-along.md).
- **Forward:** Asking for help is hard when the trouble is in one's own mind: [7.1](07-01-what-counts-as-a-disorder.md).
- **Sideways:** The volunteer's dilemma is solved by mixing, as in [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md). The general problem of a good that everyone enjoys and someone must pay for is [`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md).
