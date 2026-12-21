/* ---------- scientific calculator ----------------------------------------
   A floating panel on <body> (like the reference drawer, never inside #app, so
   route changes and lesson re-renders can't touch it). Open it from the round
   button bottom-right; drag it by its header so it never sits on the part of
   the page you're writing on.

   Expressions are parsed here, never eval()'d: + − × ÷ ^, parentheses (missing
   closers are filled in), implicit multiplication (2π, 3(4+1), h/2π reads as
   h/(2π) the way physics writes it), n!, x°, scientific notation 6.67E-11,
   trig in DEG or RAD, and a menu of SI physical constants. The input uses
   inputmode="none" so the iPad keyboard stays down — the keypad is the input;
   a hardware keyboard still types normally. */
(() => {
  const STORE = "learner:calc";
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
  })();
  const S = {
    deg: saved.deg ?? true, // physics problems mostly state angles in degrees
    hist: Array.isArray(saved.hist) ? saved.hist.slice(-30) : [],
    ans: typeof saved.ans === "number" ? saved.ans : 0,
    pos: saved.pos || null,
  };
  const persist = () => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ deg: S.deg, hist: S.hist, ans: S.ans, pos: S.pos }));
    } catch {}
  };

  /* ---------- constants (SI; exact where the 2019 SI defines them, else CODATA 2018) */
  const h = 6.62607015e-34, c = 299792458, kB = 1.380649e-23, NA = 6.02214076e23;
  const eps0 = 8.8541878128e-12;
  const PHYS = [
    ["c", c, "speed of light", "m/s"],
    ["g", 9.80665, "standard gravity (texts often use 9.8)", "m/s²"],
    ["G", 6.6743e-11, "gravitational constant", "N·m²/kg²"],
    ["h", h, "Planck constant", "J·s"],
    ["hbar", h / (2 * Math.PI), "reduced Planck ħ", "J·s"],
    ["kB", kB, "Boltzmann constant", "J/K"],
    ["NA", NA, "Avogadro constant", "1/mol"],
    ["R", NA * kB, "gas constant", "J/(mol·K)"],
    ["qe", 1.602176634e-19, "elementary charge", "C"],
    ["eV", 1.602176634e-19, "electron-volt", "J"],
    ["me", 9.1093837015e-31, "electron mass", "kg"],
    ["mp", 1.67262192369e-27, "proton mass", "kg"],
    ["u", 1.6605390666e-27, "atomic mass unit", "kg"],
    ["eps0", eps0, "vacuum permittivity ε₀", "F/m"],
    ["mu0", 1.25663706212e-6, "vacuum permeability μ₀", "N/A²"],
    ["ke", 1 / (4 * Math.PI * eps0), "Coulomb constant 1/4πε₀", "N·m²/C²"],
    ["sigma", (2 * Math.PI ** 5 * kB ** 4) / (15 * h ** 3 * c ** 2), "Stefan–Boltzmann σ", "W/(m²·K⁴)"],
    ["atm", 101325, "standard atmosphere", "Pa"],
  ];
  const CONSTS = { pi: Math.PI, e: Math.E };
  for (const [name, v] of PHYS) CONSTS[name] = v;

  /* ---------- evaluation ---------- */
  class CalcError extends Error {}
  const fail = (m) => { throw new CalcError(m); };

  const toRad = (x) => (S.deg ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (S.deg ? (x * 180) / Math.PI : x);

  // sin/cos/tan. Exact at multiples of 90° (sin 180° is 0, not 1.2e-16), and a
  // result that's float noise next to the angle's size snaps to 0 (sin π → 0).
  function trig(fn, x) {
    if (S.deg) {
      const r = ((x % 360) + 360) % 360;
      if (r % 90 === 0) {
        const q = r / 90;
        if (fn === "sin") return [0, 1, 0, -1][q];
        if (fn === "cos") return [1, 0, -1, 0][q];
        if (q % 2) fail("tan is undefined at ±90°");
        return 0;
      }
    }
    const rad = toRad(x);
    const noise = 1e-14 * Math.max(1, Math.abs(rad));
    if (fn === "tan" && Math.abs(Math.cos(rad)) < noise) fail("tan is undefined there (cos = 0)");
    const v = Math[fn](rad);
    return Math.abs(v) < noise && Math.abs(rad) > 1e-6 ? 0 : v;
  }
  const recip = (v, what) => (v === 0 ? fail(`${what} is undefined there`) : 1 / v);
  const inv = (fn, x) => {
    if ((fn === "asin" || fn === "acos") && Math.abs(x) > 1) fail(`${fn} needs −1 ≤ x ≤ 1`);
    return fromRad(Math[fn](x));
  };
  const whole = (n, what) => {
    if (!Number.isInteger(n) || n < 0) fail(`${what} needs whole numbers ≥ 0`);
    return n;
  };
  function factorial(n) {
    whole(n, "n!");
    if (n > 170) fail("n! overflows past 170!");
    let v = 1;
    for (let k = 2; k <= n; k++) v *= k;
    return v;
  }
  function nCr(n, r) {
    whole(n, "nCr"); whole(r, "nCr");
    if (r > n) return 0;
    r = Math.min(r, n - r);
    let v = 1;
    for (let k = 1; k <= r; k++) v = (v * (n - r + k)) / k;
    return v < 2 ** 53 ? Math.round(v) : v;
  }
  function nPr(n, r) {
    whole(n, "nPr"); whole(r, "nPr");
    if (r > n) return 0;
    let v = 1;
    for (let k = 0; k < r; k++) v *= n - k;
    return v;
  }
  function pow(b, e) {
    if (b === 0 && e < 0) fail("Division by zero");
    if (b < 0 && !Number.isInteger(e)) {
      // odd roots of negatives are real: (−8)^(1/3) = −2
      const n = 1 / e;
      if (Math.abs(n - Math.round(n)) < 1e-9 && Math.round(n) % 2 !== 0) return -Math.pow(-b, e);
      fail("Not a real number (fractional power of a negative)");
    }
    return Math.pow(b, e);
  }
  const positive = (x, what) => (x > 0 ? x : fail(`${what} needs a positive number`));

  const fn1 = (fn) => ({ min: 1, max: 1, fn });
  const FUNCS = {
    sin: fn1((x) => trig("sin", x)),
    cos: fn1((x) => trig("cos", x)),
    tan: fn1((x) => trig("tan", x)),
    sec: fn1((x) => recip(trig("cos", x), "sec")),
    csc: fn1((x) => recip(trig("sin", x), "csc")),
    cot: fn1((x) => trig("cos", x) / (trig("sin", x) || fail("cot is undefined there"))),
    asin: fn1((x) => inv("asin", x)),
    acos: fn1((x) => inv("acos", x)),
    atan: fn1((x) => inv("atan", x)),
    atan2: { min: 2, max: 2, fn: (y, x) => fromRad(Math.atan2(y, x)) },
    sinh: fn1(Math.sinh), cosh: fn1(Math.cosh), tanh: fn1(Math.tanh),
    asinh: fn1(Math.asinh), acosh: fn1(Math.acosh), atanh: fn1(Math.atanh),
    ln: fn1((x) => Math.log(positive(x, "ln"))),
    log: { min: 1, max: 2, fn: (x, b) => b === undefined
      ? Math.log10(positive(x, "log"))
      : Math.log(positive(x, "log")) / Math.log(b > 0 && b !== 1 ? b : fail("log base must be positive and ≠ 1")) },
    log10: fn1((x) => Math.log10(positive(x, "log10"))),
    log2: fn1((x) => Math.log2(positive(x, "log2"))),
    exp: fn1(Math.exp),
    sqrt: fn1((x) => (x < 0 ? fail("√ of a negative isn't real") : Math.sqrt(x))),
    cbrt: fn1(Math.cbrt),
    abs: fn1(Math.abs),
    floor: fn1(Math.floor), ceil: fn1(Math.ceil), round: fn1(Math.round),
    min: { min: 1, max: Infinity, fn: Math.min },
    max: { min: 1, max: Infinity, fn: Math.max },
    hypot: { min: 1, max: Infinity, fn: Math.hypot },
    nCr: { min: 2, max: 2, fn: nCr },
    nPr: { min: 2, max: 2, fn: nPr },
  };
  const KNOWN = new Set([...Object.keys(FUNCS), ...Object.keys(CONSTS), "ans"]);
  const CASELESS = new Set([...Object.keys(FUNCS), "ans", "pi"]); // SIN, Ans, PI ok; G ≠ g stays strict

  function tokenize(s) {
    const out = [];
    const op = (v) => out.push({ t: "op", v });
    for (let i = 0; i < s.length; ) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        const m = /^(\d*\.?\d*)(?:[eE]([+\-−]?\d+))?/.exec(s.slice(i));
        if (m[1] === ".") fail("A lone “.” isn't a number");
        if (s[i + m[0].length] === ".") fail("A number can't have two decimal points");
        const exp = m[2] === undefined ? "" : "e" + m[2].replace("−", "-");
        out.push({ t: "num", v: parseFloat(m[1] + exp) });
        i += m[0].length;
        continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        const full = /^[A-Za-z_][A-Za-z0-9_]*/.exec(s.slice(i))[0];
        let name = full;
        // digits only belong to a name that needs them (log2, eps0); otherwise
        // they're a number: sin30 → sin 30, e2 → e·2
        if (!KNOWN.has(name)) name = /^[A-Za-z_]+/.exec(full)[0];
        const lower = name.toLowerCase();
        const id = KNOWN.has(name) ? name : CASELESS.has(lower) ? lower : name;
        out.push({ t: "id", v: id });
        i += name.length;
        continue;
      }
      if (s.startsWith("⁻¹", i)) { op("^"); op("-"); out.push({ t: "num", v: 1 }); i += 2; continue; }
      if (s.startsWith("**", i)) { op("^"); i += 2; continue; }
      i++;
      if (ch === "π") out.push({ t: "id", v: "pi" });
      else if (ch === "ħ") out.push({ t: "id", v: "hbar" });
      else if (ch === "²" || ch === "³") { op("^"); out.push({ t: "num", v: ch === "²" ? 2 : 3 }); }
      else if (ch === "×" || ch === "·" || ch === "*") op("*");
      else if (ch === "÷" || ch === "/") op("/");
      else if (ch === "−" || ch === "-") op("-");
      else if ("+^(),!°√".includes(ch)) op(ch);
      else fail(`Unexpected “${ch}”`);
    }
    return out;
  }

  /* Grammar, loosest to tightest:
       expr     := term (('+'|'-') term)*
       term     := implicit (('*'|'/') implicit)*
       implicit := unary power*          — juxtaposition binds tighter than × ÷
       unary    := ('-'|'+') unary | power
       power    := postfix ('^' unary)?  — right-associative; −2^2 = −4
       postfix  := primary ('!'|'°')*
       primary  := number | name | name(args) | name arg | '(' expr ')' | '√' unary */
  function evaluate(src) {
    const toks = tokenize(src);
    if (!toks.length) fail("Empty");
    let p = 0;
    const isOp = (v) => toks[p]?.t === "op" && toks[p].v === v;
    const atEnd = () => p >= toks.length;
    const close = () => { if (isOp(")")) p++; else if (!atEnd()) fail("Expected “)”"); }; // end of input closes
    const startsOperand = (t) =>
      t && (t.t === "num" || t.t === "id" || (t.t === "op" && (t.v === "(" || t.v === "√")));
    const show = (t) => ({ "*": "×", "/": "÷", "-": "−" }[t.v] || t.v);

    function expr() {
      let v = term();
      while (isOp("+") || isOp("-")) v = toks[p++].v === "+" ? v + term() : v - term();
      return v;
    }
    function term() {
      let v = implicit();
      while (isOp("*") || isOp("/")) {
        if (toks[p++].v === "*") v *= implicit();
        else {
          const d = implicit();
          if (d === 0) fail("Division by zero");
          v /= d;
        }
      }
      return v;
    }
    function implicit() {
      let v = unary();
      while (startsOperand(toks[p])) v *= power();
      return v;
    }
    function unary() {
      if (isOp("-")) { p++; return -unary(); }
      if (isOp("+")) { p++; return unary(); }
      return power();
    }
    function power() {
      const base = postfix();
      if (isOp("^")) { p++; return pow(base, unary()); }
      return base;
    }
    function postfix() {
      let v = primary();
      for (;;) {
        if (isOp("!")) { p++; v = factorial(v); }
        else if (isOp("°")) { p++; if (!S.deg) v = (v * Math.PI) / 180; }
        else return v;
      }
    }
    function primary() {
      const t = toks[p++];
      if (!t) fail("Incomplete");
      if (t.t === "num") return t.v;
      if (t.t === "op" && t.v === "(") { const v = expr(); close(); return v; }
      if (t.t === "op" && t.v === "√") {
        const v = unary();
        return v < 0 ? fail("√ of a negative isn't real") : Math.sqrt(v);
      }
      if (t.t === "id") {
        if (t.v === "ans") return S.ans;
        if (t.v in CONSTS) return CONSTS[t.v];
        const f = FUNCS[t.v];
        if (!f) fail(t.v === "E" ? "EE needs an exponent, e.g. 6.67E-11" : `Unknown name “${t.v}”`);
        let args = [];
        if (isOp("(")) {
          p++;
          if (!isOp(")") && !atEnd()) {
            args.push(expr());
            while (isOp(",")) { p++; args.push(expr()); }
          }
          close();
        } else {
          if (atEnd()) fail("Incomplete");
          args = [unary()]; // sin 30 → sin(30)
        }
        if (args.length < f.min || args.length > f.max)
          fail(`${t.v} takes ${f.min === f.max ? f.min : `${f.min}+`} argument${f.min === 1 && f.max === 1 ? "" : "s"}`);
        return f.fn(...args);
      }
      fail(`Unexpected “${show(t)}”`);
    }

    const v = expr();
    if (!atEnd()) fail(`Unexpected “${show(toks[p])}”`);
    if (Number.isNaN(v)) fail("Not a real number");
    if (!Number.isFinite(v)) fail("Too large to represent");
    return v;
  }

  /* ---------- number formatting ---------- */
  const trimZeros = (m) => (m.includes(".") ? m.replace(/\.?0+$/, "") : m);
  function parts(x) {
    if (x === 0) return ["0", 0];
    const ax = Math.abs(x);
    if (ax >= 1e10 || ax < 1e-5) {
      const [m, e] = x.toExponential(9).split("e");
      return [trimZeros(m), Number(e)];
    }
    return [String(Number(x.toPrecision(10))), 0];
  }
  // what you see: 10 significant figures, × 10ⁿ for very big/small
  function pretty(x) {
    const [m, e] = parts(x);
    const mm = m.replace("-", "−");
    return e ? `${mm}<span class="calc-x10"> × 10<sup>${String(e).replace("-", "−")}</sup></span>` : mm;
  }
  // what goes back into an expression: full precision, re-parseable
  const plain = (x) => String(Number(x.toPrecision(15))).replace(/e\+?/, "E");

  /* ---------- UI ---------- */
  const KEYS = [
    // [label, inserts, kind, aria]   kind: "fn" starts fresh after =, "op" continues from the result
    ["sin", "sin(", "fn"], ["cos", "cos(", "fn"], ["tan", "tan(", "fn"], ["ln", "ln(", "fn"], ["log", "log(", "fn"],
    ["sin⁻¹", "asin(", "fn"], ["cos⁻¹", "acos(", "fn"], ["tan⁻¹", "atan(", "fn"], ["eˣ", "e^(", "fn"], ["10ˣ", "10^(", "fn"],
    ["x²", "²", "op"], ["xʸ", "^", "op"], ["√", "√(", "fn"], ["x⁻¹", "⁻¹", "op"], ["n!", "!", "op"],
    ["(", "(", "fn"], [")", ")", "op"], ["π", "π", "fn"], ["e", "e", "fn"], ["EE", "E", "op", "times ten to the"],
    ["7", "7", "num"], ["8", "8", "num"], ["9", "9", "num"], ["⌫", null, "del", "Delete"], ["AC", null, "clear", "Clear entry"],
    ["4", "4", "num"], ["5", "5", "num"], ["6", "6", "num"], ["×", "×", "op"], ["÷", "÷", "op"],
    ["1", "1", "num"], ["2", "2", "num"], ["3", "3", "num"], ["+", "+", "op"], ["−", "−", "op"],
    ["0", "0", "num"], [".", ".", "num"], ["ans", "ans", "fn", "Previous answer"], ["=", null, "eq"],
  ];
  const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4" rx="1"/>
    <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/></svg>`;

  let fab, panel, input, preview, histEl, modeBtn;
  let sel = [0, 0];          // caret we own: buttons may blur the input (iPad), and we still insert in the right place
  let justEvaluated = false; // after "=", a digit starts fresh; an operator continues from the result
  const fine = matchMedia("(pointer: fine)");
  const narrow = matchMedia("(max-width: 560px)");

  function build() {
    fab = document.createElement("button");
    fab.className = "calc-fab";
    fab.type = "button";
    fab.title = "Calculator";
    fab.setAttribute("aria-label", "Open calculator");
    fab.innerHTML = `${ICON}<span class="calc-fab-label">Calc</span>`;
    fab.onclick = open;

    panel = document.createElement("div");
    panel.className = "calc-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Calculator");
    panel.innerHTML = `
      <div class="calc-head">
        <span class="calc-grip">Calculator</span>
        <button type="button" class="calc-mode" title="Angle unit for trig — tap to switch"></button>
        <select class="calc-const" aria-label="Insert a physical constant">
          <option value="">const ▾</option>
          ${PHYS.map(([n, v, what, unit]) =>
            `<option value="${n}">${n} — ${what} (${plain(v).replace("E", "e")} ${unit})</option>`).join("")}
        </select>
        <button type="button" class="calc-close" aria-label="Close calculator" title="Close">✕</button>
      </div>
      <div class="calc-hist" aria-label="History — tap to reuse a result"></div>
      <input class="calc-input" inputmode="none" autocomplete="off" autocorrect="off" autocapitalize="off"
             spellcheck="false" enterkeyhint="done" aria-label="Expression" placeholder="0">
      <div class="calc-preview" aria-live="polite"></div>
      <div class="calc-keys">
        ${KEYS.map(([label, ins, kind, aria], i) =>
          `<button type="button" data-k="${i}" class="k-${kind}"${aria ? ` aria-label="${aria}"` : ""}>${label}</button>`).join("")}
      </div>`;
    document.body.append(fab, panel);

    input = panel.querySelector(".calc-input");
    preview = panel.querySelector(".calc-preview");
    histEl = panel.querySelector(".calc-hist");
    modeBtn = panel.querySelector(".calc-mode");

    panel.querySelector(".calc-close").onclick = close;
    modeBtn.onclick = () => { S.deg = !S.deg; persist(); renderMode(); update(); };

    const constSel = panel.querySelector(".calc-const");
    constSel.onchange = () => {
      if (constSel.value) insert(constSel.value, "fn");
      constSel.selectedIndex = 0;
    };

    const keys = panel.querySelector(".calc-keys");
    keys.addEventListener("mousedown", (e) => e.preventDefault()); // desktop: keep focus (and caret) in the input
    keys.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-k]");
      if (!b) return;
      const [, ins, kind] = KEYS[b.dataset.k];
      if (kind === "eq") return equals();
      if (kind === "del") return backspace();
      if (kind === "clear") return clearEntry();
      insert(ins, kind);
    });

    histEl.addEventListener("mousedown", (e) => e.preventDefault());
    histEl.addEventListener("click", (e) => {
      const row = e.target.closest("[data-i]");
      if (row) insert(plain(S.hist[row.dataset.i].v), "value");
    });

    // Track the caret ourselves; read it whenever the user moves it.
    const grab = () => { sel = [input.selectionStart ?? input.value.length, input.selectionEnd ?? input.value.length]; };
    for (const ev of ["select", "keyup", "mouseup", "touchend", "focus"]) input.addEventListener(ev, () => setTimeout(grab));
    document.addEventListener("selectionchange", () => { if (document.activeElement === input) grab(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); equals(); }
      else if (e.key === "Escape") close();
      else if (justEvaluated && e.key.length === 1 && /[0-9A-Za-z.(π√]/.test(e.key) && !e.metaKey && !e.ctrlKey) {
        input.value = ""; // typing a fresh number after "=" replaces the result
      }
    });
    input.addEventListener("input", () => { justEvaluated = false; grab(); update(); });

    dragging();
    window.addEventListener("resize", () => { if (!panel.hidden) place(); });
    narrow.addEventListener?.("change", () => { if (!panel.hidden) place(); });
    renderMode();
    renderHist();
  }

  function renderMode() {
    modeBtn.textContent = S.deg ? "DEG" : "RAD";
    modeBtn.classList.toggle("rad", !S.deg);
  }

  function renderHist() {
    histEl.innerHTML = S.hist
      .map((h, i) =>
        `<button type="button" class="calc-hrow" data-i="${i}" title="Tap to use this result">
           <span class="calc-hx">${h.x.replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]))}</span>
           <span class="calc-hv">= ${pretty(h.v)}</span></button>`)
      .join("");
    histEl.scrollTop = histEl.scrollHeight;
  }

  // Live preview while typing; quiet on incomplete input so it doesn't nag mid-expression.
  const TRIG = /(sin|cos|tan|sec|csc|cot)(?!h)/;
  function update() {
    preview.classList.remove("err");
    const src = input.value.trim();
    if (!src) { preview.innerHTML = ""; return; }
    try {
      const v = evaluate(src);
      if (src === plain(v)) { preview.innerHTML = ""; return; }
      preview.innerHTML = `= ${pretty(v)}${TRIG.test(src) ? ` <span class="calc-unit">${S.deg ? "deg" : "rad"}</span>` : ""}`;
    } catch {
      preview.innerHTML = "";
    }
  }

  function setText(value, caret) {
    input.value = value;
    sel = [caret, caret];
    if (document.activeElement === input) input.setSelectionRange(caret, caret);
    update();
  }

  // Characters that end an operand: a name typed right after one needs an explicit ×
  // (2e5 would read as scientific notation, "e"+"ans" as one name).
  const ENDS_OPERAND = /[A-Za-z0-9_.)!°²³¹πħ]$/;
  function insert(text, kind) {
    if (justEvaluated && kind !== "op") setText("", 0);
    justEvaluated = false;
    const v = input.value;
    const a = Math.min(sel[0], v.length), b = Math.min(sel[1], v.length);
    const before = v.slice(0, a);
    if (kind === "value" && before && /^-|E/.test(text)) text = `(${text})`;
    // (not for EE, an "op" whose E must touch its mantissa: 6.67E-11)
    if ((kind === "value" || (kind !== "op" && /^[A-Za-z]/.test(text))) && ENDS_OPERAND.test(before))
      text = "×" + text;
    setText(before + text + v.slice(b), a + text.length);
    if (fine.matches) input.focus();
  }

  function backspace() {
    justEvaluated = false;
    const v = input.value;
    let a = Math.min(sel[0], v.length), b = Math.min(sel[1], v.length);
    if (a === b) {
      if (!a) return;
      // remove a whole "sin(" / "ans" / "√(" / "⁻¹" at once, else one character
      const m = /(?:[A-Za-z]+\(|ans|√\(|⁻¹)$/.exec(v.slice(0, a));
      a -= m ? m[0].length : 1;
    }
    setText(v.slice(0, a) + v.slice(b), a);
  }

  function clearEntry() {
    justEvaluated = false;
    setText("", 0);
  }

  function equals() {
    const src = input.value.trim();
    if (!src) return;
    let v;
    try {
      v = evaluate(src);
    } catch (e) {
      preview.classList.add("err");
      preview.textContent = e instanceof CalcError ? e.message : "Couldn't read that";
      return;
    }
    S.ans = v;
    if (src !== plain(v)) {
      // the parser closes dangling "(" at the end; show that in the history line
      const open = (src.match(/\(/g) || []).length - (src.match(/\)/g) || []).length;
      S.hist.push({ x: src + ")".repeat(Math.max(0, open)), v });
      if (S.hist.length > 30) S.hist.splice(0, S.hist.length - 30);
      renderHist();
    }
    persist();
    const out = plain(v);
    setText(out, out.length);
    justEvaluated = true;
  }

  /* Drag by the header (not on a phone-width screen, where it's a bottom sheet). */
  function place(x = S.pos?.x, y = S.pos?.y) {
    if (narrow.matches) { panel.style.left = panel.style.top = ""; return; }
    const w = panel.offsetWidth, h = panel.offsetHeight;
    if (x == null) { x = innerWidth - w - 16; y = innerHeight - h - 16; }
    x = Math.max(8, Math.min(x, innerWidth - w - 8));
    y = Math.max(8, Math.min(y, innerHeight - h - 8));
    panel.style.left = x + "px";
    panel.style.top = y + "px";
    return { x, y };
  }
  function dragging() {
    const head = panel.querySelector(".calc-head");
    head.addEventListener("pointerdown", (e) => {
      if (narrow.matches || e.target.closest("button, select")) return;
      e.preventDefault();
      const r = panel.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      head.setPointerCapture(e.pointerId);
      head.classList.add("dragging");
      const move = (ev) => { S.pos = place(ev.clientX - dx, ev.clientY - dy); };
      const up = () => {
        head.classList.remove("dragging");
        head.removeEventListener("pointermove", move);
        head.removeEventListener("pointerup", up);
        head.removeEventListener("pointercancel", up);
        persist();
      };
      head.addEventListener("pointermove", move);
      head.addEventListener("pointerup", up);
      head.addEventListener("pointercancel", up);
    });
  }

  function open() {
    panel.hidden = false;
    fab.hidden = true;
    place();
    update();
    histEl.scrollTop = histEl.scrollHeight;
    if (fine.matches) input.focus(); // on iPad, don't — focusing can scroll the page
  }
  function close() {
    panel.hidden = true;
    fab.hidden = false;
    input.blur();
  }

  // exposed for console debugging / tests
  window.learnerCalc = { evaluate: (s, deg = S.deg) => { const d = S.deg; S.deg = deg; try { return evaluate(s); } finally { S.deg = d; } }, plain, open, close };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
