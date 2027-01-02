# History — build brief

Written 2026-12-24, when the History field was added. It settles how a history course is taught, so
that 44 courses don't each settle it again. It extends
[HUMANITIES-BUILD-BRIEF.md](HUMANITIES-BUILD-BRIEF.md): problem kinds, rubric format, 150-word limits
and copyright rules come from there and are not repeated. **Read both before writing a syllabus or
a lesson in this field.** The pilot is [`roman-republic`](courses/roman-republic/syllabus.md).

The ranked list of courses is in Phase 12 of [EXPANSION.md](EXPANSION.md).

## What a history course is for

Three things, in this order:

1. **The story.** Who did what, when, where, and what followed. A reader who finishes a course can
   tell it to somebody else, in order, with the names right.
2. **The causes.** Why it went this way and not another, with rival explanations at full strength.
3. **The evidence.** How anybody knows. Who wrote the source, how long afterwards, for whom, and what
   it cannot tell us.

The usual failure is to drop one. Story alone is a television program. Causes alone is a seminar for
people who already know the story. Evidence alone is a methods class. Every lesson has all three, and
the story comes first.

## Lesson shape

The template's sections, renamed:

| Template section | In this field |
|---|---|
| Why this matters | A scene or a puzzle, two to four sentences. A person in a place with a decision to make. |
| The idea | The lesson in one paragraph a reader could repeat at dinner. Then the one or two concepts it needs. |
| The formal version | **`## What happened`** — the story, in time order, with dates. Then **`## How we know`** — the sources, what each can and cannot show, and where historians disagree. |
| Picture | A map, a timeline, a chart or a family tree. A map whenever geography decided anything. |
| Worked examples | Example 1 reads a source closely or works a number. Example 2 is a hard case, where the evidence runs out or the obvious explanation fails. |
| Watch out | Myths, hindsight, words that have changed meaning, numbers nobody should trust. |

One-liner, Problems, Flashback and Connections are unchanged. **1,500–2,000 words above Problems.**

`## How we know` always ends with a bold-led paragraph, **Where historians disagree.** It names the
sides, the scholars, the single point they divide on, and what evidence would move it. If there is no
real dispute, it says what is simply unknown.

## Nine problem types

The first four are the core. Use at least two different types in a lesson, and five in a module.

1. **Read the source.** A short public-domain passage. What does it say, what does the author want
   the reader to think, and which words show it? *(Exegetical.)*
2. **Two sources disagree.** Which claims conflict, how might each author know, what would you
   believe and how firmly? *(Exegetical, then evaluative.)*
3. **Weigh the causes.** Sort causes into background conditions, triggers and choices. Say which one,
   if removed, changes the outcome most. *(Evaluative.)*
4. **Decide with what they knew.** Put the reader in the room on a given date, with only the
   information the actor had. *(Evaluative. Hindsight is the graded error.)*
5. **Check the number.** Army sizes, marching rates, grain, casualties, prices, population. Simple
   arithmetic, done to see whether a claim can be true. *(Formal.)*
6. **What if.** A counterfactual kept honest: change one thing, say what follows for one or two steps,
   and say where the guess stops being worth anything. *(Evaluative.)*
7. **Find the crux** between two named historians. *(Exegetical.)*
8. **Test the popular claim.** An invented op-ed, placard or film voice-over gets something wrong.
   Say what is wrong, and what is right in it. *(Exegetical.)*
9. **Compare** two cases already taught, on one named question. *(Exegetical and evaluative.)*

Never ask for a date or a name by itself. Everything is open book.

## Stance

- **Judge by evidence, and let the reader judge people.** Say plainly what was done: massacre,
  enslavement, expulsion, rape, famine. Use the ordinary word and the best number, with its range. Don't
  add an adjective telling the reader how to feel, and don't soften it either.
- **No side gets a pass.** The conquered, the enslaved, women and the poor are in the story as people who
  acted. Where they left no written record, say so, and say what else we have: graves, bones, coins,
  letters, law codes, the enemy's account.
- **Verdict-neutral on live disputes**, as in the other prose fields. Where historians broadly
  agree, say so and say on what. Where something is settled, don't invent a balance: the Holocaust, the
  Armenian genocide and the centrality of slavery to secession are facts, and lessons teach them as facts.
- **No straight line to today.** A parallel with the present may be named in one sentence, with where
  it breaks. It is never the point of the lesson.
- **Recent and contested politics** (Israel and Palestine, modern China, American history since about
  1980): each side's best case in terms its holders would accept, every fact dated and sourced.

## Facts

- **Every date, number, name and quotation is checked** against a source the writer actually opened.
  Memory is a guess. Famous sayings are usually wrong or late: check who first reports the words.
- **Numbers come with who says so.** "Polybius says 70,000 died; Livy says about 48,000" is a fact.
  "50,000 died" is not, unless the lesson says how anybody knows.
- **Quote only public-domain translations**, named with translator and year. Paraphrase modern historians.
- **Dates:** BC and AD. Give both forms of a disputed date. Say "about" when it is about.
- **Names:** the common English form first (Mark Antony, Pompey, Saladin), the original once in
  brackets if useful. Modern place names in brackets where the ancient one is obscure.

## Maps and figures

Maps are the field's main figure. They come from one shared base-map tool,
[tools/histmap.py](tools/histmap.py), so every course uses the same coastlines and style. It covers Europe, the
Mediterranean, Asia from India to Hawaii (`base='east'`, picked by itself for maps east of about 60°E), and North
America with the Caribbean and the Great Lakes (`base='west'`, picked by itself for maps west of about 45°W;
`base='atlantic'` draws both sides of the ocean). For a single harbor or county its coast is too coarse. A map answers
one question, carries at most about a dozen labels, and is marked "schematic". Dates go on arrows. Use
Mermaid for family trees and cause chains, and a plain SVG timeline when the order of events is the point.

## The reference card

Same template, with these sections: **Timeline** (the course on one page), **People** (one `###` each:
who, dates, what they did, where they appear), **Terms and institutions**, **Wars and battles** (who,
when, where, result, numbers with their source), **Sources** (each author: when they lived, how far from
the events, what they wanted, what survives), **Disputes** (sides and crux), **Assumed, not taught here**,
**Pitfalls**. Headings use plain ASCII with simple hyphens.

## Who owns what

One course owns each topic, and the others link to it. Check built lessons before writing a syllabus.

| Topic | Owner | History courses |
|---|---|---|
| Living standards, the Industrial Revolution, the Great Depression, the economics of plague and slavery | `economic-history` | Tell the events. Link for the economics. |
| Debt crises, defaults, reparations, Roman *nexum*, Solon | `history-of-debt` | One sentence and a link |
| The Church: councils, the Reformation, the Inquisition, the papacy | `church-history` | Church events as part of political and social history |
| Doctrine, Scripture, the historical Jesus | the Catholic Theology courses | Named, never argued |
| The ideas of Plato, Cicero, Machiavelli, Locke, Marx | `history-of-political-thought` and the Philosophy courses | The person as an actor in events |
| Theories of why wars start; the Cold War as a system | `international-relations`, `conflict-and-bargaining` | The wars themselves |
| Why states, revolutions and democracies differ | `comparative-politics`, `institutions-and-development` | The cases as history |
| US Supreme Court doctrine | `constitutional-law` | Cases as events |
| Human evolution as biology; dating methods | `evolution-ecology`, `geology` | Results used, with a link |

Between History courses, where two could claim a subject:

| Boundary | Rule |
|---|---|
| `roman-republic` / `roman-empire` | The Republic ends with the settlement of 27 BC. Augustus in power belongs to the Empire. |
| `ancient-greece` / `roman-republic` | Alexander's successors belong to Greece. Rome's wars against them belong to the Republic. |
| `roman-empire` / `byzantium` / `early-middle-ages` | The Empire course runs both halves to Justinian. Byzantium retells 330–565 in one module and owns everything after. The West after 476 is the Early Middle Ages. |
| `rise-of-islam` / `crusades` / `byzantium` | Each war is told in full once: the seventh-century conquests in `rise-of-islam`, 1071 and 1453 in `byzantium`, 1095–1291 and the sack of 1204 in `crusades`. |
| `early-middle-ages` / `vikings` / `eastern-europe` | Viking raids on the Franks and English get one lesson in the first and the full story in the second. Kyivan Rus belongs to `eastern-europe`. |
| `medieval-europe` / `black-death` | One lesson there, the whole story here. |
| `eastern-europe` / `ottoman-empire` | Life in the Ottoman Balkans belongs to the first, the Ottoman state to the second. |
| `ancient-americas` / `colonial-latin-america` / `atlantic-world` | The conquest of Mexico and Peru closes the first. Colonial society is the second. The slave trade, the Caribbean and Haiti are the third. |
| `french-revolution` / `nineteenth-century-europe` / `road-to-1914` / `world-war-1` | The breaks are the Congress of Vienna (1815, told in the first), 1871, and the declarations of war of August 1914. The July Crisis closes `road-to-1914`. |
| `world-war-1` / `world-war-2` / `russia-and-the-soviet-union` | 1917 inside Russia belongs to the Russia course, its effect on the war to `world-war-1`. The rise of Hitler belongs to `world-war-2`. |
| `world-war-2` / `holocaust` | One module there, so that nobody finishes the war without it. The full history here. |
| `british-empire` / `india-to-the-mughals` / `cold-war` | India to 1757 is the India course. The Raj and Partition are the British Empire. Other decolonization wars are the Cold War. |
| `imperial-china` / `modern-china` | The break is the First Opium War, 1839. |
| The three American courses | The breaks are 1848 and 1877. |

## Building a course

1. Check ownership, then write the syllabus: modules of 3–6 lessons, one boss problem each. The lesson count
   may run up to 25% over the estimate if the story needs it.
2. The main thread writes two lessons as models, one narrative and one about evidence or numbers.
3. One agent per module writes the rest, so that a module reads as one story. Agents check every fact
   at the source and record corrections to the brief.
4. One fresh reviewer per module, started as soon as that module is written: facts, answers, consistency with
   the neighbors, wording, then that module's flashbacks. In the pilot every module had errors worth fixing.
5. The reference card comes last, in three parts: timeline and wars; people; terms, sources, disputes, pitfalls.
6. `node lint-lessons.cjs`, then look at the lessons in the app at iPad width.
7. Return links from related lessons in other courses, then register the course (pull, add, push).

The briefs and scripts are in `.build/history-kit/` (local, not in git): `BUILD.md`, `REVIEW.md`, `CARD.md`,
`mk.py`, `card.py`, `src.py`, `sheet.py` (all figures on one page), `uplinks.py` (return links), `planlinks.py` (turns
mentions of a planned course into links once it exists) and `APPCHECK.md`.
Run them from the course's own build folder, `.build/<course-id>/`.

**Working with agents.** Run at most about nine at once: fourteen used up a five-hour allowance. Agents save as they
go, so one that is stopped can be resumed. A card writer reads every lesson with fresh eyes and finds errors that the
reviewer missed, so act on what it reports.

**What went wrong in the first fifteen courses, so check for it:**

- A modern historian placed on the wrong side, or credited with somebody else's argument. Confirm each position
  in a specialist review, a publisher's page or the work itself. A line seen only in an encyclopedia is cut or softened.
- "The lowest count", "the first", "no ancient writer": look for the counterexample before writing it.
- A vivid detail that no source has. If the ancient author can't be named, it goes.
- A sum that mixes two authors' figures, or a translator's conversion taken for the author's own number.
- A lesson that works out a boss problem. Change one of them.
- Two dating systems, or two judgments of the same event, in different lessons.
- A lesson that is a list of events. Give it acts, say what they are at the start, and cut names.
- A boss problem written before the lessons that misstates its source. Check each one against the text when its module
  is written: in the second to fourth courses about ten had to be reworded.
- A source page labeled with an old translator's name that prints a modern, copyrighted translation.
- Figures that everybody repeats and nobody can trace (the population of Rome in 550). Find the page, or use a number
  that somebody counted at the time.
- A closing lesson that copies the frame of an earlier course's closing lesson.
- An open `<summary>` tag, which shows the solution before the reader has clicked. `mk.py` now warns.
- A quotation cut short where the missing half changes its meaning. Read the whole passage around every quotation.
- A comparison of two numbers that count different things (French debt payments with repayments in them, British
  without). Write down what each one counts first.
- Famous words. Say who reported them, when, and to whom they were spoken: often it was later, and to somebody else.
- Parts (a) and (b) of a model answer in one paragraph. `mk.py` now warns.
- A share with the wrong whole under it. Of the dead brigands of 1861–63, 30 percent were shot prisoners; of the men
  taken alive, 27 percent were shot. Name the whole in the sentence.
- A loss table with a column missing (the wounded among the prisoners at Königgrätz), or two counts of the dead that
  cover different streets and different weeks. Say what each count includes.
- An offer, a vote and a refusal given one date. Look for the day of each.
- "Nobody", "everywhere", "the first time". Usually it is "hardly anybody", "in most places", "in this story".
- A figure corrected in one lesson and left standing in another. After every correction, search all the lessons and
  the anchors for the old number.
- A closing lesson that goes from stop to stop. Put one question to every stop, and answer it there.
- An old translation that is wrong. The British Blue Book of 1918 turned the last line of Samuel Maharero's order into its
  opposite. When a point hangs on one sentence, read it in the original language too.
- One episode told in full in two lessons, because two writers each thought it was theirs (the Dogger Bank, 1904). The
  course notes should give every shared episode to one lesson.
- A lesson with too many rulers, treaties or towns. When the reviewer names the weakest lesson, lighten it at once: at
  most eight names, and one scene told properly instead of four mentioned.
- "As 1.1 showed", when 1.1 doesn't. Open the lesson that is cited.
- A story by the clock in which somebody knows a thing before the telegram came. Make one table of hours first, with the
  sender's and the receiver's time, and write every lesson from it.
- A timeline with four events in a row. One event, one row, one date.
- A famous number that counts something else. The "1.2 million" Greeks moved by the exchange of 1923 are a census of all
  refugees in 1928; the convention itself moved 189,916. Find the table the number comes from and read its title.
- A chart whose bars come from different counters. Name the counter of every bar, or draw a range.
- A sample told as the whole. Figures on wounds came from men who had reached a clearing station, not from all who were hit.
- A small model whose two clocks start at different moments, or a loss on a round trip set beside a loss one way. Write
  down when each count starts and where it ends.
- A finished flashback that leans on a passage which another reviewer then rewrites. Tell the reviewer which passages are
  in use, and reread the flashback after every change.
- A card link without words, which shows the reader `john-chilembwe`. `mk.py` now warns.
- Problems labeled "Problem 1." instead of `**P1 (🟢)**`. The app finds a problem by that label, so five lessons had no
  answer boxes. `mk.py` now warns.
- A site that refuses automated reading. Leave it and use another source; don't fetch it some other way.
- Our own reader calling itself a browser. `src.py` now says that it is `study-notes/1.0`, so that a site can say no.
- Two counts set up as rivals that measure different things. At Imphal one Japanese figure adds the men in hospital to
  the dead, and the other covers three divisions only. Write down for each count who, where, when and what is in it.
- A true quotation about something else. Himmler's "It appalled everyone" is about June 1934, and Jodl's "God of War"
  is a warning, not praise. Read the sentences before and after.
- A scene that comes from a short story, told as testimony (Singapore, 1942). Ask what kind of text the source is.
- A sum that the source itself doesn't vouch for (the profit on Bengal's rice). Quote the doubt with the number.
- A number that nobody seems to have given. No source we could open has 20,000 resistance fighters in Paris; 20,000 is
  what one table gives for the German garrison. If a figure can't be found again, replace it.
- "Nobody could have", "only after the war", "no ally ever". Such words are nearly always too strong; look for the exception.
- Money of different years added up and called the money of one year. The 2.6 billion dollars paid for land inside the
  Louisiana Purchase is a sum of payments from 1804 to 2012. Say which year's money a figure is in before dividing it.
- A count made by an interested party and credited to "historians". Virginia's missing settlers were added up in 1622
  by an enemy of the Company's leaders. Name the counter, and what they wanted.
- The same men on two lists. Washington's return of 22 December 1776 already includes Sullivan's 3,000.
- People missing from a list, told as dead. Of the Cherokee, 1,645 more set out than were received; nobody counted graves.
- A form filled in by the writer. An entry that somebody "must have" made is not a source. Quote the sheet, or say that
  we haven't seen it.
- A hard fact left out because it spoils a sympathetic story (Tecumseh's threat to the chiefs who sold, the killings
  that Gabriel planned). Put it in, and let the reader judge.
- A law's contents taken from a textbook. Read the act: the South Carolina act of 1740 has no clause on freeing slaves.
- Round numbers in one lesson that don't add up. Say whose each number is.
- Two witnesses treated as independent when one had heard the other. Caldwell sat in court the day Rosy Williams testified.
  Ask what each witness knew of the others before calling their agreement proof.
- A committee's summary quoted instead of the testimony behind it. The report on Colfax swapped the wounds of two men.
  Open the sworn page.
- A list of votes that includes men who were only paired. Voteview's lists for 1850 run one to three names over the
  printed totals. Count the votes that were cast.
- A product of two rates printed as a count of the dead (Fort Pillow). Give the published rate, or somebody's count.
- A misprint copied for a century. The census of 1860 lists 1,149 slaveholders for Arkansas in one table and 11,481 in
  another. When two official totals differ, look for the row that explains it.
- A story moved to the more famous place. The best-known account of people left behind at Ebenezer Creek describes
  another creek, six days earlier.
- A memoir read against its author. General Howard himself reports how the freed people on Edisto Island resisted him.
  Read the whole passage before writing that a man hides something.
- A quotation that has lost the clause which changes its meaning (Grant's dispatch before Shiloh). Read to the full stop.
- "Nobody spoke for them", "it was hardly mentioned". A famous article counted one mention of the army tests in the
  debate of 1924; at least five congressmen raised them. Search the printed record before saying what isn't in it.
- A rise that is partly a longer list. Murder seems to soar after 1920 because more states joined the count. Work it out
  again for the places that were counted all along.
- Two figures on different bases in one comparison (soldiers abroad with and without the fleet). Say what each includes.
- An old series where the official one has been revised. The war of 1941 to 1945 cost 364 billion dollars by the old
  Treasury books and 353 by today's budget tables. Name the table.
- The recent past. Set a last day for the course and tell nothing after it. Date every statement that a court or a count
  can still change. Give presidents of both parties the same kind of entry: laws and acts as well as scandals, at the
  same length. Mark what only the press reported.
- A site that refuses is left alone altogether. An archived copy, a cache or a second address gets around the refusal too.
- The old Latin beside a Greek text can be wrong: it named the wrong man on the last night of 1204, and gave the wrong
  share of gold in a coin. Where a name or a number carries the lesson, check the Greek.
- A chronicle that exists in a true and a forged version (Sphrantzes on 1453). Older books quote the forgery. Say which
  version a number comes from.
- A ceiling in a contract told as a head count (the 700 Greeks of 1438). Ask what the document was for.
- Two old writers who seem to confirm each other may tell of different things. Skylitzes has 15,000 men blinded in 1014;
  Kekaumenos has 14,000 taken prisoner and no blinding.
- A misprint in a free online text. Gutenberg's copy of Rodwell's Quran has "trusteth away the orphan" for "thrusteth".
  When a quoted word looks odd, compare a second copy.
- A translator's own slip in a sum. Rosen's note cuts an estate into 964,080 parts; the manuscript has 4,680. Work every
  sum through again, also the ones in the notes.
- A page of accounts that "doesn't add up". See first whether the amount at its head belongs in the sum (Baghdad, 932).
- An order of events that holds only by one writer's dates. Saladin "deposed a dead man" by Ibn al-Athir, not by Ibn Shaddad.
- A number that modern books repeat and the letter itself doesn't have (Hulagu's 200,000 soldiers; he wrote two million).
- A laboratory date told as the date of a text. It dates the skin, and laboratories have differed on the same leaves.
- A verse or a last word quoted from memory. Find it in print, or tell it without quotation marks.
- A rebel, a heretic or a lost sect described only by enemies. Look for their own words, and otherwise say who is talking.
- The life of somebody whom millions revere. Two faults turn up: hard facts told softly, and a wink. State the fact flatly,
  name who tells it and how late, and give each community a telling of the same length that its own people would sign.
- A duty, a rate or a privilege without its limits. Pisa's four percent held only for goods from abroad.
- An editor's footnote that says "omitted in the other version" changes a sum. Read the notes under a list before adding it.
- Silence told as a fact. "Nobody was punished" and "Acre refused" came out of chronicles that say nothing of it. Write
  "we hear of no punishment", or leave it out.
- The enemy's word for what was agreed. Only one side says that Acre gave itself up in 1191 without asking its sultan. When
  a promise is broken, read what each side says was promised, and give both.
- A head count that counts shares. The 7,000 ransomed at Jerusalem in 1187 are men's shares: two women made one, and ten
  children. See how a chronicler counts before you divide.
- A sum that "confirms" a witness. If a second set of assumptions fits as well (the ransom of 1250), it confirms nothing.
- A printed translation with a wrong measure. Krey's fire is thirty feet long; the Latin has thirteen.
- A saying or a scene moved to a better place in the story. The clergy spoke against a king before the assault on
  Jerusalem, not after it. Check the order of events in the chronicle itself.
- An opening scene that gives away a big problem. The Templar in the first draft said nearly what the witness in the
  problem says. Compare every opening with the reserved sources.
- One of our own guesses in the voice of an expert ("critics object"). If no printed criticism was found, say that the
  question is the course's own.
- An old controversy told as it stood twenty years ago. Read a recent review for what both schools now accept (the Cathars).
