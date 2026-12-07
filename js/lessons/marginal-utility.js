// Build 6, Game 2: The marginal utility lab (Hunt & Lautzenheiser, Chapter 10).
// Built on Menger's Table 10.1 (p. 257) and Figure 10.1 (p. 258).
// Step format is described in js/lab.js.
(function () {
  const { svg, t, rect, line } = LAB.draw;
  const f = (s) => '<span class="formula">' + s + "</span>";
  const cell = (k, v) => '<div class="readout"><div class="k">' + k + '</div><div class="v">' + v + "</div></div>";
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

  // Table 10.1: marginal utility of the n-th unit of commodity k (k = 1 for I … 10 for X).
  // Column I runs 10, 9, … 0; each later column starts one lower. Blank once it has hit 0.
  const MU = (k, n) => 12 - k - n;
  const TU = (k, n) => { let s = 0; for (let i = 1; i <= n; i++) s += Math.max(0, MU(k, i)); return s; };

  // Draws Table 10.1. hi = { cols: [k…], upto: {k: n} } shades chosen cells.
  function table101(hi) {
    hi = hi || {};
    let head = "<tr><th>Units</th>" + ROMAN.map((r, i) => "<th" + ((hi.cols || []).includes(i + 1) ? ' class="hl"' : "") + ">" + r + "</th>").join("") + "</tr>";
    let body = "";
    for (let n = 1; n <= 11; n++) {
      body += "<tr><td><b>" + n + "</b></td>";
      for (let k = 1; k <= 10; k++) {
        const v = MU(k, n);
        const on = hi.upto && hi.upto[k] && n <= hi.upto[k];
        body += "<td" + (on ? ' class="hl"' : "") + ">" + (v >= 0 ? v : "") + "</td>";
      }
      body += "</tr>";
    }
    return '<p class="section-label">Table 10.1: marginal utility of each unit (Menger, p. 257)</p>' +
      '<div class="table-wrap"><table class="calc-table"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>";
  }

  // ---------- Figure 10.1 with a slider (p. 258) ----------
  function fig101(fig) {
    fig.innerHTML =
      '<div class="lab-controls"><div class="slider-row"><label for="q2">Units of commodity II consumed</label><input id="q2" type="range" min="0" max="10" step="1" value="6"><output id="q2o"></output></div></div>' +
      '<div data-chart></div><div class="readouts" data-read></div>' +
      '<p class="caption">Built from column II of Table 10.1. Hunt’s Figure 10.1 draws the same numbers as smooth curves, marking 1, 6, and 9 units (p. 258).</p>';
    const q = fig.querySelector("#q2");
    function draw() {
      const n = +q.value;
      fig.querySelector("#q2o").value = n;
      const W = 640, H = 270, T = 26, B = 40, PW = 270;
      const panels = [{ x0: 40, max: 50, title: "Total utility" }, { x0: 360, max: 10, title: "Marginal utility" }];
      let s = "";
      panels.forEach((p, pi) => {
        const X = (u) => p.x0 + (PW * u) / 10.5;
        const Y = (v) => T + (H - T - B) * (1 - v / p.max);
        const ticks = pi === 0 ? [0, 10, 20, 30, 40, 50] : [0, 2, 4, 6, 8, 10];
        ticks.forEach((v) => (s += line(p.x0, Y(v), p.x0 + PW, Y(v), "grid") + t(p.x0 - 6, Y(v) + 4, v, null, "end")));
        for (let u = 1; u <= 10; u++) s += t(X(u), Y(0) + 16, u);
        if (pi === 0) {
          let d = "M" + X(0) + "," + Y(0);
          for (let u = 1; u <= 10; u++) d += " L" + X(u) + "," + Y(TU(2, u));
          s += '<path d="' + d + '" class="pline"/>';
          for (let u = 1; u <= 10; u++) s += '<circle cx="' + X(u) + '" cy="' + Y(TU(2, u)) + '" r="' + (u === n ? 7 : 3.5) + '" fill="' + (u === n ? "var(--yellow)" : "var(--green-deep)") + '" stroke="var(--ink)" stroke-width="' + (u === n ? 1.5 : 0) + '"/>';
          if (n > 0) s += t(p.x0 + PW, Y(10), n + " units: TU = " + TU(2, n), "t-strong", "end");
        } else {
          for (let u = 1; u <= 10; u++) {
            const v = Math.max(0, MU(2, u));
            s += rect(X(u) - 9, Y(v), 18, Y(0) - Y(v), u === n ? "rent" : u < n ? "profit" : "bar-soft");
          }
          if (n > 0) s += t(p.x0 + PW, Y(9.2), "unit " + n + ": MU = " + Math.max(0, MU(2, n)), "t-strong", "end");
        }
        s += line(p.x0, Y(0), p.x0 + PW, Y(0), "ax") + line(p.x0, T, p.x0, Y(0), "ax");
        s += t(p.x0 + PW / 2, 14, p.title, "t-big");
        s += t(p.x0 + PW / 2, H - 6, "Units of commodity II");
      });
      fig.querySelector("[data-chart]").innerHTML = svg(W, H, s, "Total utility rising to a peak while marginal utility falls to zero");
      fig.querySelector("[data-read]").innerHTML =
        cell("Marginal utility of unit " + n, n ? Math.max(0, MU(2, n)) : "–") +
        cell("Total utility of " + n + " units", TU(2, n)) +
        cell("The next unit would add", n < 10 ? Math.max(0, MU(2, n + 1)) : "–");
    }
    q.addEventListener("input", draw);
    draw();
  }

  // ---------- Allocation charts (our illustrations) ----------
  // Food = column I, tobacco = column V, following Menger's own example (p. 257).
  const FOOD = 1, TOB = 5;
  function allocChart(options, best, label, reveal) {
    const W = 640, H = 240, L = 40, R = 16, T = 24, B = 54;
    const max = 64;
    const slot = (W - L - R) / options.length;
    const Y = (v) => T + (H - T - B) * (1 - v / max);
    let s = "";
    [0, 20, 40, 60].forEach((v) => (s += line(L, Y(v), W - R, Y(v), "grid") + t(L - 6, Y(v) + 4, v, null, "end")));
    options.forEach((o, i) => {
      const cx = L + slot * (i + 0.5), bw = Math.min(46, slot * 0.6);
      const tot = TU(FOOD, o.f) + TU(TOB, o.t);
      s += rect(cx - bw / 2, Y(tot), bw, Y(0) - Y(tot), reveal && o.f === best ? "rent" : "bar-soft");
      s += t(cx, Y(tot) - 6, reveal ? tot : "?", "t-strong");
      s += t(cx, Y(0) + 16, o.f + " food");
      s += t(cx, Y(0) + 32, o.t + " tobacco");
    });
    s += line(L, Y(0), W - R, Y(0), "ax");
    return svg(W, H, s, label);
  }
  function mengerAlloc(fig, reveal) {
    const opts = []; for (let k = 0; k <= 8; k++) opts.push({ f: k, t: 8 - k });
    fig.innerHTML = table101({ cols: [FOOD, TOB] }) +
      '<p class="section-label" style="margin-top:14px">Total utility from each way of splitting 8 units</p>' +
      allocChart(opts, 6, "Total utility for each split of eight units between food and tobacco", reveal) +
      '<p class="caption">Our illustration: 8 units to divide, all at the same price, with Menger’s food (column I) and tobacco (column V). ' + (reveal ? "The best split is highlighted." : "Bars fill in once you answer.") + "</p>";
  }
  function jevonsAlloc(fig, reveal) {
    const opts = []; for (let k = 0; k <= 4; k++) opts.push({ f: k, t: 9 - 2 * k });
    let rows = "";
    for (let n = 1; n <= 6; n++) {
      const mf = Math.max(0, MU(FOOD, n)), mt = Math.max(0, MU(TOB, n));
      rows += "<tr><td><b>" + n + "</b></td><td>" + mf + "</td><td>" + (reveal ? LAB.fmt(mf / 2, 1) : "?") + "</td><td>" + mt + "</td><td>" + (reveal ? LAB.fmt(mt / 1, 1) : "?") + "</td></tr>";
    }
    fig.innerHTML =
      '<p class="section-label">Marginal utility per dollar</p>' +
      '<div class="table-wrap"><table class="calc-table"><thead><tr><th>Unit</th><th>Food MU</th><th>Food MU ÷ $2</th><th>Tobacco MU</th><th>Tobacco MU ÷ $1</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="section-label" style="margin-top:14px">Total utility from each way of spending exactly $9</p>' +
      allocChart(opts, 3, "Total utility for each affordable bundle with a nine-dollar budget", reveal) +
      '<p class="caption">Our illustration: food costs $2, tobacco $1, budget $9. MU numbers come from Table 10.1, columns I and V.</p>';
  }

  // ---------- Bentham vs. Jevons (p. 253; numbers are our illustration) ----------
  function benthamFig(fig, reveal) {
    let rows = "";
    for (let n = 1; n <= 9; n++) {
      const v = MU(2, n);
      const ann = n <= 8 ? (n === 8 ? ' class="hl"' : "") : ' style="opacity:.35"';
      const ben = n <= 2 ? "" : n === 3 ? ' class="hl"' : ' style="opacity:.35"';
      rows += "<tr><td><b>" + n + "</b></td><td" + ann + ">" + v + "</td><td" + ben + ">" + v + "</td></tr>";
    }
    fig.innerHTML =
      '<div class="table-wrap"><table class="calc-table"><thead><tr><th>Unit</th><th>Ann (has 8)</th><th>Ben (has 2)</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="caption">Both use column II of Table 10.1 (our illustration). Shaded: the unit Ann gives up (her 8th) and the unit Ben gains (his 3rd).' +
      (reveal ? " If utilities could be added across people: −2 + 7 = +5." : "") + "</p>";
  }

  window.MARG_UTILITY = [
    // =====================================================================
    {
      id: "tumu",
      title: "Total vs. Marginal Utility",
      subtitle: "Menger’s Table 10.1 and Figure 10.1 (pp. 251–252, 256–258)",
      steps: [
        {
          title: "Jevons’s key distinction",
          body: [
            "Jevons said earlier economists failed to distinguish <b>total utility</b> from the “<b>final degree of utility</b>,” the utility of the last small increment, now called <b>marginal utility</b> (p. 251).",
            "Total utility may keep rising as you consume more, but the final degree of utility “ultimately decreases” (p. 251). This <b>diminishing marginal utility</b> became “the cornerstone” of neoclassical utilitarianism (p. 251).",
            "In calculus: " + f("TU = f(Q)") + ", and marginal utility is its first derivative. TU is at its maximum where " + f("MU = 0") + " (p. 251)."
          ],
          questions: [
            pick("What did Jevons call the utility of the last small increment consumed?", ["The final degree of utility", "Rareté", "Total utility", "Use value"], "The final degree of utility", "Later called marginal utility (p. 251)."),
            pick("If consuming cost nothing, how much would a utility maximizer consume?", ["Until marginal utility falls to zero: satiation", "Exactly one unit", "As much as possible, without limit", "Until total utility starts rising"], "Until marginal utility falls to zero: satiation", "Hunt: “This was not very profound” (pp. 251–252).")
          ]
        },
        {
          title: "Reading Menger’s table",
          body: [
            "Each column is a different commodity; each row is one more unit. A cell shows the <b>marginal utility</b> of that unit (p. 256). To get <b>total utility</b>, add the column down to the number of units consumed (p. 256).",
            "Work these out by hand from the table."
          ],
          figure: () => table101({ cols: [2] }),
          questions: [
            { prompt: "What is the marginal utility of the 6th unit of commodity II?", answer: 4, tol: 0, hint: "Column II, row 6.", explain: "4, matching Hunt’s example (p. 256)." },
            { prompt: "What is the total utility of 6 units of commodity II?", answer: 39, tol: 0, hint: "9 + 8 + 7 + 6 + 5 + 4", explain: "39 (p. 256)." },
            { prompt: "What is the total utility of 4 units of commodity I?", answer: 34, tol: 0, hint: "10 + 9 + 8 + 7", explain: "34." },
            { prompt: "What is the marginal utility of the 3rd unit of commodity V?", answer: 4, tol: 0, hint: "Column V reads 6, 5, 4…", explain: "4." }
          ]
        },
        {
          title: "Figure 10.1: two curves, one story",
          body: [
            "Drag the slider. Each extra unit adds its marginal utility to the total. While MU is positive, TU climbs; when MU hits zero, TU stops rising (p. 258).",
            "This same total-versus-marginal relationship comes back again and again in neoclassical maximizing problems (p. 256)."
          ],
          figure: fig101,
          questions: [
            { prompt: "What is the total utility of 9 units of commodity II?", answer: 45, tol: 0, hint: "Add 9 + 8 + … + 1.", explain: "45, the peak in Figure 10.1 (p. 258)." },
            { prompt: "How many units of commodity II maximize total utility? (Give the smallest number that reaches the peak.)", answer: 9, tol: 0, hint: "When does MU reach 0?", explain: "9. The 10th unit has MU = 0 and adds nothing (pp. 257–258)." },
            pick("At the point where total utility is highest, marginal utility is…", ["Zero", "At its highest", "Equal to total utility", "Negative"], "Zero", "p. 251.")
          ]
        }
      ],
      summary: [
        "Marginal (final degree of) utility is the utility of the last unit; it diminishes (p. 251).",
        "Total utility = the sum of marginal utilities so far: 6 units of commodity II give 39 (p. 256).",
        "TU peaks where MU = 0: 45 at 9 units of commodity II (p. 258)."
      ]
    },

    // =====================================================================
    {
      id: "paradox",
      title: "The Water–Diamond Paradox",
      subtitle: "Why the useful can be cheap (pp. 249, 251)",
      steps: [
        {
          title: "The old puzzle",
          body: [
            "Water is vital and cheap; diamonds are trivial and dear. The paradox led <b>Smith</b> to conclude that no direct relation between utility and exchange value could be found (p. 249).",
            "<b>Say, Senior, and Bastiat</b> insisted utility determines exchange value but never resolved the paradox (p. 249). Jevons, Menger, and Walras each solved it <b>independently</b> (p. 249). The key was Jevons’s distinction between total and marginal utility (p. 251)."
          ],
          questions: [
            pick("Who concluded from the paradox that utility and exchange value had no direct relation?", ["Adam Smith", "Jean-Baptiste Say", "Jevons", "Bastiat"], "Adam Smith", "p. 249."),
            pick("Who claimed utility determines value but couldn’t resolve the paradox?", ["Say, Senior, and Bastiat", "Smith and Ricardo", "Marx and Engels", "Jevons, Menger, and Walras"], "Say, Senior, and Bastiat", "p. 249.")
          ]
        },
        {
          title: "Solve it with Table 10.1",
          body: [
            "Our illustration: let “water” follow column II, and suppose water is abundant, so you have 9 units. Let “diamonds” follow column V, and suppose they’re scarce, so you have 1.",
            "Compare total utility (how much the good matters overall) with marginal utility (how much the <i>next</i> or <i>last</i> unit matters)."
          ],
          figure: () => table101({ upto: { 2: 9, 5: 1 } }),
          questions: [
            { prompt: "Total utility of 9 units of water (column II)?", answer: 45, tol: 0, hint: "Add the shaded column II cells.", explain: "45." },
            { prompt: "Marginal utility of the 9th unit of water?", answer: 1, tol: 0, hint: "Column II, row 9.", explain: "1." },
            { prompt: "Total utility of 1 diamond (column V)?", answer: 6, tol: 0, hint: "Column V, row 1.", explain: "6. Its marginal utility is also 6." },
            pick("Which would trade for more per unit, and why?", ["Diamonds: exchange value follows marginal utility, and the last diamond matters more (6) than the last unit of water (1)", "Water: its total utility is higher (45 vs. 6)", "They trade one-for-one", "Neither has exchange value"], "Diamonds: exchange value follows marginal utility, and the last diamond matters more (6) than the last unit of water (1)", "Total utility is high for water, but value depends on the margin (pp. 249, 251).")
          ]
        }
      ],
      summary: [
        "Smith thought the paradox broke the link between utility and value; Say, Senior, and Bastiat never fixed it (p. 249).",
        "Marginalists solved it: value follows marginal utility, not total utility (pp. 249, 251).",
        "Abundant water: high TU, low MU. Scarce diamonds: low TU, high MU."
      ]
    },

    // =====================================================================
    {
      id: "menger-rule",
      title: "Menger’s Rule: Equalize the Margins",
      subtitle: "Food, tobacco, and a hidden assumption (pp. 256–257)",
      steps: [
        {
          title: "Menger’s food and tobacco",
          body: [
            "Menger let column I stand for one person’s need for <b>food</b> and column V for <b>tobacco</b> (pp. 256–257). Food matters far more at first. But once further food has an importance of only <b>6</b>, tobacco starts to matter just as much, and the person tries to balance the two (p. 257).",
            "Menger’s rule: maximize utility by making the <b>marginal utility of every good equal</b> (p. 257)."
          ],
          figure: () => table101({ cols: [FOOD, TOB] }),
          questions: [
            { prompt: "At which unit of food does its marginal importance fall to 6?", answer: 5, tol: 0, hint: "Column I: 10, 9, 8, 7, …", explain: "The 5th unit." },
            { prompt: "What is the marginal importance of the first unit of tobacco?", answer: 6, tol: 0, hint: "Column V, row 1.", explain: "6, so from here on tobacco competes with food (p. 257)." }
          ]
        },
        {
          title: "Split 8 units",
          body: [
            "Our illustration: the person can have 8 units in total, food and tobacco at the same price. Give each unit to whichever good has the higher marginal utility next.",
            "Work it out from columns I and V, then check the bars."
          ],
          figure: mengerAlloc,
          revealFigure: true,
          questions: [
            { prompt: "How many units of food in the best split?", answer: 6, tol: 0, hint: "List the 8 largest numbers across columns I and V.", explain: "6 food (10, 9, 8, 7, 6, 5) and 2 tobacco (6, 5)." },
            { prompt: "What is the total utility of that best split?", answer: 56, tol: 0, hint: "45 from food + 11 from tobacco.", explain: "56. Every other split gives less." },
            { prompt: "At the best split, what is the marginal utility of the last unit of each good?", answer: 5, tol: 0, hint: "Food’s 6th unit, tobacco’s 2nd unit.", explain: "5 and 5: the margins are equal, as Menger’s rule says (p. 257)." }
          ]
        },
        {
          title: "Hunt’s catch",
          body: [
            "Hunt says Menger’s condition was <b>inferior to Jevons’s</b> because Menger neglected <b>prices</b> (p. 257).",
            "Equal marginal utilities is right only if every good has the same price per unit. Then Jevons’s ratios " + f("MUₓ / Pₓ = MUᵧ / Pᵧ") + " have the same denominator, so the numerators must match (p. 257). Menger’s rule is “a special, highly unlikely case” (p. 257)."
          ],
          questions: [
            pick("When is Menger’s equal-marginal-utility rule correct?", ["Only when all goods have the same price per unit", "Always", "Only for necessities", "Only under monopoly"], "Only when all goods have the same price per unit", "p. 257."),
            pick("Whose maximizing condition does Hunt call the correct one?", ["Jevons’s", "Menger’s", "Walras’s", "Bentham’s"], "Jevons’s", "p. 257.")
          ]
        }
      ],
      summary: [
        "Menger: maximize utility by equalizing marginal utilities across goods (p. 257).",
        "With 8 units at equal prices: 6 food + 2 tobacco, total 56, both margins 5 (our illustration).",
        "Hunt: Menger ignored prices; his rule is a special case of Jevons’s (p. 257)."
      ]
    },

    // =====================================================================
    {
      id: "jevons-rule",
      title: "Jevons’s Rule: Utility per Dollar",
      subtitle: "MU ÷ P equal for every good (pp. 252, 257)",
      steps: [
        {
          title: "The rule",
          body: [
            "If you have good y and can get x only by giving up y, compare " + f("MUₓ / MUᵧ") + " with " + f("Pₓ / Pᵧ") + ". If the marginal-utility ratio is higher, trade some y for x (p. 252).",
            "Put another way, " + f("MUₓ / Pₓ") + " is the extra utility from one more dollar’s worth of x. Keep shifting dollars toward the good with the higher ratio. Diminishing marginal utility pushes the ratios together until " + f("MUₓ / Pₓ = MUᵧ / Pᵧ") + " and no gain is left (p. 252)."
          ],
          questions: [
            { prompt: "Our illustration: the next unit of x gives 12 utils and costs $4. How many utils per dollar?", answer: 3, hint: "12 ÷ 4", explain: "3 utils per dollar." },
            { prompt: "The next unit of y gives 10 utils and costs $2. How many utils per dollar?", answer: 5, hint: "10 ÷ 2", explain: "5 utils per dollar." },
            pick("What should this person do?", ["Spend less on x and more on y until the ratios are equal", "Spend more on x, since 12 > 10", "Nothing: they are already at the best point", "Stop buying both"], "Spend less on x and more on y until the ratios are equal", "As y’s marginal utility falls and x’s rises, the ratios meet (p. 252).")
          ]
        },
        {
          title: "Spend $9",
          body: [
            "Our illustration: food (column I) costs <b>$2</b>, tobacco (column V) costs <b>$1</b>, and the budget is <b>$9</b>. Fill in MU per dollar by hand, then spend each dollar where it buys the most utility."
          ],
          figure: jevonsAlloc,
          revealFigure: true,
          questions: [
            { prompt: "MU per dollar of the 3rd unit of food?", answer: 4, hint: "MU is 8; price is $2.", explain: "8 ÷ 2 = 4." },
            { prompt: "How many units of food in the best affordable bundle?", answer: 3, tol: 0, hint: "Buy in order of MU per dollar until $9 is gone.", explain: "3 food ($6) and 3 tobacco ($3)." },
            { prompt: "Total utility of the best bundle?", answer: 42, tol: 0, hint: "Food 10 + 9 + 8; tobacco 6 + 5 + 4.", explain: "42." },
            { prompt: "MU per dollar of the last unit of tobacco in that bundle?", answer: 4, hint: "3rd unit of tobacco: MU 4, price $1.", explain: "4, equal to food’s 4: Jevons’s condition holds." }
          ]
        },
        {
          title: "Menger’s rule would cost you",
          body: [
            "Using Menger’s rule here, you’d try to equalize marginal utilities themselves. Among bundles costing $9, 4 food and 1 tobacco comes closest (MUs of 7 and 6)."
          ],
          questions: [
            { prompt: "Total utility of 4 food + 1 tobacco?", answer: 40, tol: 0, hint: "34 + 6", explain: "40, less than 42. Ignoring prices loses utility (p. 257)." },
            pick("What does Hunt say Jevons failed to do with his theory?", ["Show how marginal utility determines equilibrium prices: his two-trader setup had no determinate solution", "Distinguish total from marginal utility", "Use mathematics", "Connect utility to Bentham"], "Show how marginal utility determines equilibrium prices: his two-trader setup had no determinate solution", "He showed how consumers arrange purchases once prices are known (p. 252).")
          ]
        }
      ],
      summary: [
        "Jevons: maximize where MUₓ/Pₓ = MUᵧ/Pᵧ; shift spending toward the higher ratio (p. 252).",
        "With $9, food at $2, tobacco at $1: 3 + 3, total 42, both ratios 4 (our illustration).",
        "Jevons explained choice at given prices, not how prices are set (p. 252)."
      ]
    },

    // =====================================================================
    {
      id: "bentham",
      title: "Bentham’s Sum vs. Jevons’s Inscrutable Minds",
      subtitle: "Where utilitarianism lost its egalitarian edge (p. 253)",
      steps: [
        {
          title: "Bentham’s arithmetic",
          body: [
            "Bentham drew <b>egalitarian conclusions</b> from diminishing marginal utility (p. 253): take a unit from someone who has a lot and give it to someone who has little, and the gain outweighs the loss.",
            "Try it (our illustration): Ann and Ben have the same schedule, column II. Ann has 8 units, Ben has 2. Move one unit from Ann to Ben."
          ],
          figure: benthamFig,
          revealFigure: true,
          questions: [
            { prompt: "How much utility does Ann lose by giving up her 8th unit?", answer: 2, tol: 0, hint: "Column II, row 8.", explain: "2." },
            { prompt: "How much does Ben gain from his 3rd unit?", answer: 7, tol: 0, hint: "Column II, row 3.", explain: "7." },
            { prompt: "If utilities can be added across people, what is the net change in total happiness?", answer: 5, hint: "7 − 2", explain: "+5. That’s Bentham’s case for equality." }
          ]
        },
        {
          title: "Jevons says: you can’t add them",
          body: [
            "Jevons said he never once tried to compare feelings in one mind with another: “I see no means” of doing it (p. 253). One person’s susceptibility “may, for what we know, be a thousand times greater” than another’s (p. 253).",
            "Unlike Bentham, Thompson, and Mill, Jevons clearly recognized this limit of utilitarianism, and Hunt says he “appreciated” it (p. 253)."
          ],
          questions: [
            { prompt: "Suppose Ann feels everything 1,000 times as intensely as Ben. Measured in Ben’s units, what is Ann’s loss from giving up her 8th unit?", answer: 2000, tol: 0, hint: "2 × 1,000", explain: "2,000." },
            { prompt: "Now what is the net change in total happiness from the transfer?", answer: -1993, tol: 0, hint: "7 − 2,000", explain: "−1,993. With no way to compare minds, Bentham’s sum can point either way." }
          ]
        },
        {
          title: "Only unanimity is left",
          body: [
            "If pleasures can’t be compared across people, utilitarianism can rank two situations only when <b>everyone agrees</b> one is better (p. 253). Hunt argues this gives utilitarianism its “highly conservative bent” (p. 253).",
            "Voluntary exchange is one of the few cases of unanimity: if both trade freely, both are assumed to gain. That “seemingly trivial conclusion” has always grounded the utilitarian belief in the <b>natural harmony</b> of market capitalism (p. 253).",
            "Jevons: no one buys unless he expects advantage, so “perfect freedom of exchange … tends to the maximizing of utility” (p. 253)."
          ],
          questions: [
            pick("Without interpersonal comparisons, when can utilitarianism say one situation is better?", ["Only when everyone involved agrees it is better (unanimity)", "Whenever total income rises", "Whenever the poor gain", "Never"], "Only when everyone involved agrees it is better (unanimity)", "p. 253."),
            pick("Why does Hunt say this makes utilitarianism conservative?", ["Almost any reform hurts someone, so it can’t be ranked; voluntary exchange can, so the market wins by default", "Because Jevons was a Tory", "Because it supports redistribution", "Because it uses calculus"], "Almost any reform hurts someone, so it can’t be ranked; voluntary exchange can, so the market wins by default", "p. 253."),
            pick("Which kind of situation is the classic case of unanimity?", ["A voluntary exchange: both parties expect to gain", "A tax", "A strike", "A redistribution from rich to poor"], "A voluntary exchange: both parties expect to gain", "p. 253.")
          ]
        }
      ],
      summary: [
        "Bentham: diminishing marginal utility + adding utilities across people → equality raises total happiness (p. 253).",
        "Jevons: minds are inscrutable; no comparison is possible (p. 253).",
        "That leaves only unanimous changes, like voluntary exchange, which is why utilitarianism turned conservative and pro-market (p. 253)."
      ]
    },

    // =====================================================================
    {
      id: "demand",
      title: "From Utility to Prices and Incomes",
      subtitle: "Demand, goods of higher order, and “no surplus” (pp. 257–261)",
      steps: [
        {
          title: "Two views of price",
          body: [
            "Classical, Marxist, and neoclassical economists all explained short-run prices by supply and demand. They differed on what lies <i>behind</i> supply and demand (p. 257).",
            "<b>Labor perspective</b> (Smith, Ricardo, Marx): rent, wages, and profit are explained outside prices; they add up to the natural price or price of production. Distribution determines prices (p. 258).",
            "<b>Utility perspective</b>: utility explains supply and demand, which set prices, including the prices of land, labor, and capital. Prices of consumer goods help determine wages, rent, and profit (pp. 258–259)."
          ],
          questions: [
            pick("In the utility perspective, what is the ultimate determinant of consumer goods’ prices?", ["Utility", "Labor time", "The class distribution of income", "Government"], "Utility", "p. 258."),
            pick("In the labor perspective, how are distribution and prices related?", ["Distribution is independent of prices and helps determine them", "Prices determine distribution", "They are unrelated", "Both are set by utility"], "Distribution is independent of prices and helps determine them", "p. 258.")
          ]
        },
        {
          title: "Menger’s demand curve",
          body: [
            "Menger’s price theory was <b>superior</b> to Jevons’s (p. 257). He derived the <b>law of demand</b> from diminishing marginal utility: as a good’s price falls, more people find its marginal utility worth the money, and existing buyers buy more (p. 259).",
            "His treatment of <b>supply</b> was weaker: he usually treated it as a stock already in sellers’ hands (p. 259). He also showed a monopolist charges more and sells less than competitive sellers, and so praised free competition (p. 259)."
          ],
          questions: [
            pick("What did Menger derive from diminishing marginal utility?", ["The law of demand: quantity demanded and price move in opposite directions", "The labor theory of value", "General equilibrium", "The rate of profit"], "The law of demand: quantity demanded and price move in opposite directions", "p. 259."),
            pick("Where was Menger’s price theory weakest?", ["Supply, which he treated as a pre-existing stock", "Demand", "Monopoly", "Marginal utility"], "Supply, which he treated as a pre-existing stock", "p. 259.")
          ]
        },
        {
          title: "Goods of higher order",
          body: [
            "Consumer goods are “<b>goods of first order</b>”; inputs (labor, raw materials, tools) are “<b>goods of higher order</b>” (p. 259). Menger’s claim, against the labor theory: the value of higher-order goods is “always and without exception” set by the prospective value of the goods they help make (p. 259).",
            "To value one input, Menger compared the satisfaction attainable <b>with</b> it to the satisfaction attainable <b>without</b> it (p. 260).",
            "Hunt’s example is a farm’s seed grain: without it there is no output at all (p. 260). Try it with our numbers: the harvest is worth 100, and without seed, or without land, it would be worth 0."
          ],
          questions: [
            { prompt: "By Menger’s with/without method, what is the seed grain worth?", answer: 100, tol: 0, hint: "Output with seed minus output without.", explain: "100: the whole harvest." },
            { prompt: "Land is just as indispensable. By the same method, what is it worth?", answer: 100, tol: 0, hint: "Same calculation.", explain: "100 again." },
            { prompt: "Add the two values. How much is that?", answer: 200, tol: 0, hint: "100 + 100", explain: "200, twice the harvest, before even counting labor or tools. Hunt: the method fails when inputs are complements (p. 260)." },
            pick("What fix did later theory adopt, according to Hunt?", ["Assume inputs are partly substitutable and look at a small marginal increment of each: marginal productivity", "Go back to the labor theory", "Value each input at its total contribution", "Let the government set input prices"], "Assume inputs are partly substitutable and look at a small marginal increment of each: marginal productivity", "Covered in the next chapter (p. 260).")
          ]
        },
        {
          title: "No surplus for anyone",
          body: [
            "Menger then asserted that when each input is paid the value of its contribution, the payments <b>exactly exhaust</b> the value of the product, including the services of capital and the entrepreneur (p. 260).",
            "So “there was no surplus for any person or class to expropriate” (p. 260). Hunt calls this antithetical to Smith, Ricardo, Thompson, Hodgskin, and Marx (p. 260)."
          ],
          questions: [
            { prompt: "Our illustration: a product is worth 100. Labor gets 55, land 15, and capital (with the entrepreneur) 30. What surplus is left for anyone to claim?", answer: 0, tol: 0, hint: "100 − 55 − 15 − 30", explain: "0. That is Menger’s exhaustion claim (p. 260)." },
            pick("How does this contrast with Marx (Build 5)?", ["Marx says workers produce surplus value that capitalists appropriate; Menger says there is no surplus at all", "They agree", "Marx also said payments exhaust the product", "Menger says landlords take the surplus"], "Marx says workers produce surplus value that capitalists appropriate; Menger says there is no surplus at all", "p. 260.")
          ]
        }
      ],
      summary: [
        "Labor view: distribution sets prices. Utility view: utility sets prices, which shape incomes (pp. 258–259).",
        "Menger derived the law of demand; his supply theory was weak (p. 259).",
        "His with/without valuation fails for complementary inputs (seed grain) (p. 260).",
        "Exhaustion: input payments use up the whole product, so there is no surplus (p. 260)."
      ]
    }
  ];
})();
