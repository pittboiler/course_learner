import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import Anthropic from "@anthropic-ai/sdk";
import * as db from "./db/db.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const COURSES_DIR = path.join(ROOT, "courses");
const MODEL = "claude-opus-4-8";

// API key: env var, or a git-ignored .anthropic_key file in the project root
const KEY_FILE = path.join(ROOT, ".anthropic_key");
if (!process.env.ANTHROPIC_API_KEY && fs.existsSync(KEY_FILE)) {
  // Ignore comment lines and whitespace; only accept a real-looking key so the
  // placeholder file doesn't get sent to the API as a credential
  const key = fs
    .readFileSync(KEY_FILE, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.startsWith("sk-ant-"));
  if (key) process.env.ANTHROPIC_API_KEY = key;
}
const anthropic = new Anthropic();
const NO_KEY_MSG =
  "No Anthropic API key found. Put it in a .anthropic_key file in the project root (git-ignored) or set ANTHROPIC_API_KEY.";

const app = express();
app.use(express.json({ limit: "25mb" }));
app.use(express.static(path.join(ROOT, "public")));
app.use("/vendor/katex", express.static(path.join(ROOT, "node_modules/katex/dist")));
app.use("/vendor/marked", express.static(path.join(ROOT, "node_modules/marked")));
app.use("/vendor/mermaid", express.static(path.join(ROOT, "node_modules/mermaid/dist")));
// Lesson markdown + SVG assets are served straight from the courses tree
app.use("/content", express.static(COURSES_DIR));

const readJSON = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
// Scan the courses directory for created courses and their lesson files
function scanCourses() {
  const out = {};
  if (!fs.existsSync(COURSES_DIR)) return out;
  for (const id of fs.readdirSync(COURSES_DIR)) {
    const dir = path.join(COURSES_DIR, id);
    if (!fs.statSync(dir).isDirectory()) continue;
    const syllabusPath = path.join(dir, "syllabus.md");
    const hasSyllabus = fs.existsSync(syllabusPath);
    // Per-course reference card (open book, including during quizzes)
    const hasReference = fs.existsSync(path.join(dir, "reference.md"));
    const lessonsDir = path.join(dir, "lessons");
    const lessons = fs.existsSync(lessonsDir)
      ? fs.readdirSync(lessonsDir).filter((f) => f.endsWith(".md")).sort()
      : [];
    // Module count drives quiz checkpoint placement
    const moduleCount = hasSyllabus
      ? (fs.readFileSync(syllabusPath, "utf8").match(/^### Module \d+/gm) || []).length
      : 0;
    out[id] = { hasSyllabus, hasReference, lessons, moduleCount };
  }
  return out;
}

/* Accounts. Every /api/* call except the auth routes needs a session cookie;
   req.user is the logged-in account and scopes every database read and write.
   Sign-up needs SIGNUP_CODE (a Vercel env var) so a stranger who finds the URL
   can't create an account and spend the Anthropic key. */
const SESSION_COOKIE = "learner_session";
const readCookie = (req, name) =>
  (req.headers.cookie || "").split(";").map((c) => c.trim()).find((c) => c.startsWith(name + "="))?.slice(name.length + 1);
async function startSession(req, res, userId) {
  const { token, maxAge } = await db.createSession(userId);
  // Secure only over https, so the app still works over plain-http LAN.
  const secure = req.secure || req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}

app.post("/api/signup", async (req, res) => {
  const { username, password, code } = req.body || {};
  if (!process.env.SIGNUP_CODE || code !== process.env.SIGNUP_CODE) {
    return res.status(403).json({ error: "Wrong invite code" });
  }
  try {
    const id = await db.createUser(username, password);
    await startSession(req, res, id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body || {};
  const id = await db.checkPassword(username, password).catch(() => null);
  if (!id) return res.status(401).json({ error: "Wrong username or password", auth: true });
  await startSession(req, res, id);
  res.json({ ok: true });
});
app.post("/api/logout", async (req, res) => {
  await db.deleteSession(readCookie(req, SESSION_COOKIE)).catch(() => {});
  res.setHeader("Set-Cookie", `${SESSION_COOKIE}=; Path=/; Max-Age=0`);
  res.json({ ok: true });
});
app.use("/api", async (req, res, next) => {
  req.user = await db.sessionUser(readCookie(req, SESSION_COOKIE)).catch(() => null);
  if (req.user) return next();
  res.status(401).json({ error: "Please log in", auth: true });
});

// Express 4 doesn't catch rejected promises from async handlers.
const safe = (fn) => (req, res) =>
  fn(req, res).catch((err) => {
    console.error(err);
    res.status(500).json({ error: err.message });
  });

// Everything the frontend needs in one call
app.get("/api/state", safe(async (req, res) => {
  res.json({
    roadmap: readJSON(path.join(ROOT, "roadmap.json")),
    user: req.user,
    progress: await db.getProgress(req.user.id),
    courses: scanCourses(),
    today: new Date().toISOString().slice(0, 10),
  });
}));

// Record a lesson completion (same shape the /learn skill writes, via progress-sync)
app.post("/api/complete", safe(async (req, res) => {
  const { course, lesson, self_rating, problems, weak_concepts } = req.body || {};
  if (!course || !lesson || !self_rating) {
    return res.status(400).json({ error: "course, lesson, self_rating required" });
  }
  const review_due = await db.recordCompletion({ course, lesson, self_rating, problems, weak_concepts }, req.user.id);
  res.json({ ok: true, review_due });
}));

// Handwriting pads, one row per problem. key = "<course>:<file>:<label>"
app.get("/api/ink", safe(async (req, res) => {
  res.json({ strokes: await db.getInk(String(req.query.key || ""), req.user.id) });
}));
app.put("/api/ink", safe(async (req, res) => {
  const { key, strokes } = req.body || {};
  if (!key) return res.status(400).json({ error: "key required" });
  await db.putInk(key, strokes && strokes.some((page) => page.length) ? strokes : null, req.user.id);
  res.json({ ok: true });
}));

// One-time rescue of progress a browser kept in localStorage before the database existed.
app.post("/api/import", safe(async (req, res) => {
  const { progress } = req.body || {};
  if (!progress) return res.status(400).json({ error: "progress required" });
  const statements = await db.mergeProgress(progress, { replaceQueue: false }, req.user.id);
  res.json({ ok: true, statements });
}));

/* The student studies open book: the course's reference card (definitions,
   formula tables, notation, pitfalls) is available in the app during lessons,
   review AND quizzes. So generated problems must be unanswerable by lookup —
   what's being measured is whether he can USE the machinery, not recall it. */
const OPEN_BOOK =
  "The student has the course's reference card open while answering — it lists every definition, formula, symbol and standard result from the course — and, in the prose fields, every position, argument skeleton, thinker and doctrinal citation too. NEVER ask for a definition, a formula statement, a symbol's meaning, or anything else a lookup would answer. Every problem must require applying the machinery to a concrete situation the card does not cover: compute something, decide which tool applies and why, interpret a result, or find the flaw in a plausible-looking argument.";

/* ---------- Claude-graded practice ---------- */

function lessonPath(course, file) {
  // basename() blocks path traversal from client-supplied names
  return path.join(COURSES_DIR, path.basename(course), "lessons", path.basename(file));
}

// Accepts either a single base64 JPEG (legacy `image`) or an array (`images`)
// — the handwriting pad submits one image per written page.
function userContent(text, imagesOrImage) {
  const list = Array.isArray(imagesOrImage)
    ? imagesOrImage
    : imagesOrImage
    ? [imagesOrImage]
    : [];
  const content = [{ type: "text", text }];
  for (const data of list) {
    content.push({
      type: "image",
      source: { type: "base64", media_type: "image/jpeg", data },
    });
  }
  return content;
}

const GRADE_SCHEMA = {
  type: "json_schema",
  schema: {
    type: "object",
    properties: {
      verdict: { type: "string", enum: ["correct", "partial", "incorrect"] },
      feedback: { type: "string" },
      weak_concepts: { type: "array", items: { type: "string" } },
    },
    required: ["verdict", "feedback", "weak_concepts"],
    additionalProperties: false,
  },
};

/* Philosophy, Politics & Society, Catholic Theology and History problems mostly have no single
   right answer, so their lessons declare a KIND per problem part and their solution keys
   are rubrics (must-hit moves + wrong turns) rather than worked answers. These clauses
   teach the grader and the generators that model. See HUMANITIES-BUILD-BRIEF.md and, for
   History, HISTORY-BUILD-BRIEF.md. */
const PROSE_FIELDS = new Set(["Philosophy", "Politics & Society", "Catholic Theology", "History"]);

let fieldCache = null;
function fieldOf(courseId) {
  try {
    if (!fieldCache) {
      fieldCache = new Map(readJSON(path.join(ROOT, "roadmap.json")).courses.map((c) => [c.id, c.field]));
    }
    return fieldCache.get(path.basename(courseId || "")) || null;
  } catch {
    return null;
  }
}
const isProseCourse = (courseId) => PROSE_FIELDS.has(fieldOf(courseId));

const PROSE_GRADING =
  "\n\nTHIS COURSE'S PROBLEMS ARE ARGUMENTS, NOT CALCULATIONS. Each problem (or part) declares its kind, and the solution key is a rubric. Grade each part by its kind:\n" +
  "- EXEGETICAL (what a text, principle or doctrine says or implies; what a council defined; at what level of authority): strict on accuracy. There is a right answer.\n" +
  "- EVALUATIVE (is the argument sound? is the policy justified? who wins?): grade ONLY the must-hit moves the rubric names. NEVER mark down a conclusion the rubric does not require, and never reward agreeing with the lesson. Either verdict earns \"correct\" when the moves are made.\n" +
  "- APOLOGETIC (defend a position against a named alternative): grade the student's statement of the OPPOSING view first, strictly, as exegesis; then the quality of the reply. The stance is set by the task.\n" +
  "- FORMAL: grade as any math problem.\n" +
  "In a history course, dates, names and what a source says are exegetical and strict; causes, motives and judgments are evaluative. Reward saying what the evidence cannot show.\n" +
  "Reconstructions are graded on validity and fidelity to the text, not on style. An answer that misses a rubric move is \"partial\"; one that misreads the text or overstates a level of authority is \"incorrect\". weak_concepts should name the method that slipped (e.g. \"suppressed premise\", \"verbal dispute\", \"levels of authority\").";

const PROSE_GENERATION =
  "\n\nTHIS IS A PROSE COURSE (philosophy, politics, theology or history), so write argument problems, not calculations. Use the archetypes: reconstruct a passage into numbered premises; build a counterexample; apply a principle to a hard case; diagnose which concept is doing the work in an invented op-ed or memo; find the crux between two positions; steelman and reply; close-read a short public-domain passage. In a history course also use: weigh two sources that disagree; rank causes and say what would have had to be different; judge a decision by what the actor knew then; check a number an ancient or modern source gives. Label each problem (or part) with its kind — exegetical, evaluative, apologetic or formal. Bound prose answers at 150 words and say so. Write the solution as a RUBRIC: must-hit moves (marking which are strict and which allow any verdict), the one or two wrong turns a smart reader makes, then one model answer. Never write a rubric move that requires a particular verdict on an evaluative part. Never invent a quotation attributed to a real person.";

const GRADER_SYSTEM = `You are a sharp, warm grad-student TA grading one problem from a 15-minute self-study lesson. The student's answer may be typed, a photo of handwritten work, or both — read handwritten math carefully.
Grade generously on arithmetic slips, strictly on concepts. "correct" = right answer and sound reasoning (minor arithmetic slips allowed if flagged in feedback). "partial" = right idea with a real gap, or right answer with unjustified reasoning. "incorrect" = wrong approach or conclusion.
Feedback: 2-6 sentences, markdown with $...$ LaTeX. Name what was done well, then the precise gap and the key step to fix it. Never just restate the solution key.
weak_concepts: 0-3 short concept tags (e.g. "chain rule", "one-sided limits") ONLY for genuine conceptual gaps — empty for correct answers with minor slips.`;

const graderSystem = (courseId) =>
  isProseCourse(courseId) ? GRADER_SYSTEM + PROSE_GRADING : GRADER_SYSTEM;

app.post("/api/grade", async (req, res) => {
  try {
    const { course, lesson, problem, answer_text, image, images } = req.body || {};
    const imgs = Array.isArray(images) ? images : image ? [image] : [];
    if (!course || !lesson || !problem || (!answer_text && !imgs.length)) {
      return res.status(400).json({ error: "course, lesson, problem, and an answer required" });
    }
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: NO_KEY_MSG });

    const lessonMd = fs.readFileSync(lessonPath(course, lesson), "utf8");
    const prompt = `<lesson>\n${lessonMd}\n</lesson>\n\nThe student is answering: ${problem}.\n\nStudent's answer (typed portion, may be empty if the work is in the attached handwriting image(s)):\n${answer_text || "(see attached handwritten pages)"}`;

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system: graderSystem(course),
      output_config: { format: GRADE_SCHEMA },
      messages: [{ role: "user", content: userContent(prompt, imgs) }],
    });
    if (response.stop_reason === "refusal") {
      return res.status(502).json({ error: "The grader declined this request — try rephrasing." });
    }
    const result = JSON.parse(response.content.find((b) => b.type === "text").text);

    // Log the grade so /prep and /status can see practice history
    await db.logEvent(req.user.id, {
      date: new Date().toISOString().slice(0, 10),
      course,
      lesson: lesson.slice(0, 5),
      problem,
      verdict: result.verdict,
      weak_concepts: result.weak_concepts,
      type: "grade",
      source: "webapp",
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* Review flow: generate a fresh variant for a due item, then grade the answer */

const pendingReviews = new Map(); // id -> { item, question, solution }

const QUESTION_SCHEMA = {
  type: "json_schema",
  schema: {
    type: "object",
    properties: {
      question: { type: "string" },
      solution: { type: "string" },
    },
    required: ["question", "solution"],
    additionalProperties: false,
  },
};

app.post("/api/review/question", async (req, res) => {
  try {
    const { item } = req.body || {}; // a review_queue entry: {course, lesson, ...}
    if (!item?.course || !item?.lesson) return res.status(400).json({ error: "item required" });
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: NO_KEY_MSG });

    const dir = path.join(COURSES_DIR, path.basename(item.course), "lessons");
    const file = fs.readdirSync(dir).find((f) => f.startsWith(item.lesson));
    if (!file) return res.status(404).json({ error: "source lesson not found" });
    const lessonMd = fs.readFileSync(path.join(dir, file), "utf8");

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system:
        "You write spaced-repetition retrieval problems for a self-study curriculum. Given a lesson, produce ONE fresh problem testing its central concept — a variant, never a verbatim copy of a lesson problem. Solvable in ~3 minutes. Use markdown with $...$ LaTeX for any math. The solution must be fully worked. " +
        OPEN_BOOK +
        (isProseCourse(item.course) ? PROSE_GENERATION : ""),
      output_config: { format: QUESTION_SCHEMA },
      messages: [
        {
          role: "user",
          content: `<lesson>\n${lessonMd}\n</lesson>\n\nConcept focus (if any): ${item.concept || "the lesson's central concept"}. Write the review problem.`,
        },
      ],
    });
    if (response.stop_reason === "refusal") {
      return res.status(502).json({ error: "Question generation declined — try again." });
    }
    const q = JSON.parse(response.content.find((b) => b.type === "text").text);
    const id = crypto.randomUUID();
    pendingReviews.set(id, { user: req.user.id, item, ...q });
    res.json({ id, question: q.question });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/review/grade", async (req, res) => {
  try {
    const { id, answer_text, image, images } = req.body || {};
    const imgs = Array.isArray(images) ? images : image ? [image] : [];
    const found = pendingReviews.get(id);
    const pending = found?.user === req.user.id ? found : undefined;
    if (!pending) return res.status(404).json({ error: "review expired — start again" });
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: NO_KEY_MSG });

    const prompt = `<problem>\n${pending.question}\n</problem>\n\n<reference_solution>\n${pending.solution}\n</reference_solution>\n\nThe student is answering the problem above. Student's answer (typed portion, may be empty if the work is in the attached handwriting image(s)):\n${answer_text || "(see attached handwritten pages)"}`;

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1200,
      system: graderSystem(pending.item.course),
      output_config: { format: GRADE_SCHEMA },
      messages: [{ role: "user", content: userContent(prompt, imgs) }],
    });
    if (response.stop_reason === "refusal") {
      return res.status(502).json({ error: "The grader declined this request — try again." });
    }
    const result = JSON.parse(response.content.find((b) => b.type === "text").text);
    pendingReviews.delete(id);

    // Reschedule the queue item
    const { item } = pending;
    await db.rescheduleReview(item, result.verdict, req.user.id);
    await db.logEvent(req.user.id, {
      date: new Date().toISOString().slice(0, 10),
      course: item.course,
      lesson: item.lesson,
      verdict: result.verdict,
      weak_concepts: result.weak_concepts,
      type: "review",
      source: "webapp",
    });

    res.json({ ...result, solution: pending.solution });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* Checkpoint quizzes: generated just-in-time, weighted by recent grading history */

const pendingQuizzes = new Map(); // id -> { course, quiz, problems: [{question, solution, source_lesson}] }

const QUIZ_SCHEMA = {
  type: "json_schema",
  schema: {
    type: "object",
    properties: {
      problems: {
        type: "array",
        items: {
          type: "object",
          properties: {
            question: { type: "string" },
            solution: { type: "string" },
            source_lesson: { type: "string" },
          },
          required: ["question", "solution", "source_lesson"],
          additionalProperties: false,
        },
      },
    },
    required: ["problems"],
    additionalProperties: false,
  },
};

app.post("/api/quiz/start", async (req, res) => {
  try {
    const { course, quiz, through_module } = req.body || {};
    if (!course || !quiz || !through_module) {
      return res.status(400).json({ error: "course, quiz, through_module required" });
    }
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: NO_KEY_MSG });

    const dir = path.join(COURSES_DIR, path.basename(course), "lessons");
    const covered = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md") && parseInt(f.slice(0, 2), 10) <= through_module)
      .sort();
    if (!covered.length) return res.status(404).json({ error: "no lessons found for this quiz" });

    const lessonsBlock = covered
      .map((f) => `<lesson id="${f.slice(0, 5)}">\n${fs.readFileSync(path.join(dir, f), "utf8")}\n</lesson>`)
      .join("\n\n");

    // Recent misses for this course, from in-app grades and reviews
    const weak = await db.recentWeakConcepts(course, req.user.id);

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 6000,
      system: `You write checkpoint quizzes for a self-paced curriculum. Given the covered lessons, produce exactly 5 problems: breadth across the covered modules, ramping from direct application to synthesis (the last problem should combine at least two lessons — the syllabus's boss problems are good inspiration). All problems must be fresh — never verbatim copies of lesson problems. Each solvable in ~4 minutes, markdown with $...$ LaTeX, fully worked solutions. Tag each problem with the single most relevant source lesson id (e.g. "01-03"). If the student has documented weak concepts, target 1-2 problems at them. ${OPEN_BOOK}${isProseCourse(course) ? PROSE_GENERATION : ""}`,
      output_config: { format: QUIZ_SCHEMA },
      messages: [
        {
          role: "user",
          content: `${lessonsBlock}\n\nDocumented weak concepts: ${weak.length ? weak.join(", ") : "none recorded"}.\n\nWrite the quiz.`,
        },
      ],
    });
    if (response.stop_reason === "refusal") {
      return res.status(502).json({ error: "Quiz generation declined — try again." });
    }
    const { problems } = JSON.parse(response.content.find((b) => b.type === "text").text);
    const id = crypto.randomUUID();
    pendingQuizzes.set(id, { user: req.user.id, course, quiz, problems });
    res.json({ id, questions: problems.map((p) => p.question) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/quiz/grade", async (req, res) => {
  try {
    const { id, index, answer_text, image, images } = req.body || {};
    const imgs = Array.isArray(images) ? images : image ? [image] : [];
    const found = pendingQuizzes.get(id);
    const pending = found?.user === req.user.id ? found : undefined;
    const problem = pending?.problems?.[index];
    if (!problem) return res.status(404).json({ error: "quiz expired — start again" });
    if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: NO_KEY_MSG });

    const prompt = `<problem>\n${problem.question}\n</problem>\n\n<reference_solution>\n${problem.solution}\n</reference_solution>\n\nThe student is answering the problem above. Student's answer (typed portion, may be empty if the work is in the attached handwriting image(s)):\n${answer_text || "(see attached handwritten pages)"}`;

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1200,
      system: graderSystem(pending.course),
      output_config: { format: GRADE_SCHEMA },
      messages: [{ role: "user", content: userContent(prompt, imgs) }],
    });
    if (response.stop_reason === "refusal") {
      return res.status(502).json({ error: "The grader declined this request — try again." });
    }
    const result = JSON.parse(response.content.find((b) => b.type === "text").text);

    const today = new Date().toISOString().slice(0, 10);
    await db.logEvent(req.user.id, {
      date: today,
      course: pending.course,
      quiz: pending.quiz,
      problem: index + 1,
      of: pending.problems.length,
      lesson: problem.source_lesson,
      verdict: result.verdict,
      weak_concepts: result.weak_concepts,
      type: "quiz",
      source: "webapp",
    });
    // A quiz miss puts its source lesson back in the review rotation
    if (result.verdict !== "correct") {
      await db.addReview(req.user.id, {
        course: pending.course,
        lesson: problem.source_lesson,
        concept: result.weak_concepts?.[0],
        rating: 2,
        due: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      });
    }

    if (index === pending.problems.length - 1) pendingQuizzes.delete(id);
    res.json({ ...result, solution: problem.solution });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4321;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`learner app on http://localhost:${PORT} (reachable on your LAN for iPad use)`)
);
