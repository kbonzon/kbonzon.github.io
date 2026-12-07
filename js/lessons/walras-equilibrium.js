// Build 6, Game 3: Walras's general equilibrium (Hunt & Lautzenheiser, Chapter 10 and its Appendix).
// Step format is described in js/lab.js.
(function () {
  const { svg, t, line } = LAB.draw;
  const f = (s) => '<span class="formula">' + s + "</span>";
  const cell = (k, v) => '<div class="readout"><div class="k">' + k + '</div><div class="v">' + v + "</div></div>";
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const SETS = [
    "Supply of each productive service",
    "Demand for each consumer good",
    "Each service market clears (supply = demand)",
    "Price of each good = its cost of production"
  ];
  const set = (prompt, answer, explain) => ({ type: "choice", prompt, options: SETS, answer: SETS.indexOf(answer), keepOrder: true, explain });

  // ---------- A three-commodity exchange economy (our illustration) ----------
  // Goods a and b are priced in the numeraire c. Equilibrium is Pa = 10, Pb = 6.
  // s is the strength of the "secondary effect" of one market's price on the other.
  const EDa = (pa, pb, s) => (10 - pa) - s * (pb - 6);
  const EDb = (pa, pb, s) => (6 - pb) - s * (pa - 10);
  const EDc = (pa, pb, s) => -(pa * EDa(pa, pb, s) + pb * EDb(pa, pb, s)); // Walras's law, in value terms
  const LAMBDA = 0.8;

  // Shared axes: Pb across, Pa up (as in the Appendix figures).
  const AX = { W: 640, H: 330, L: 56, R: 20, T: 16, B: 42, PB: 12, PA: 20 };
  const X = (pb) => AX.L + ((AX.W - AX.L - AX.R) * pb) / AX.PB;
  const Y = (pa) => AX.T + (AX.H - AX.T - AX.B) * (1 - pa / AX.PA);
  function axes(id) {
    let s = '<defs><clipPath id="' + id + '"><rect x="' + AX.L + '" y="' + AX.T + '" width="' + (AX.W - AX.L - AX.R) + '" height="' + (Y(0) - AX.T) + '"/></clipPath></defs>';
    [0, 5, 10, 15, 20].forEach((v) => (s += line(AX.L, Y(v), AX.W - AX.R, Y(v), "grid") + t(AX.L - 8, Y(v) + 4, v, null, "end")));
    [0, 2, 4, 6, 8, 10, 12].forEach((v) => (s += t(X(v), Y(0) + 18, v)));
    s += line(AX.L, Y(0), AX.W - AX.R, Y(0), "ax") + line(AX.L, AX.T, AX.L, Y(0), "ax");
    s += t((AX.L + AX.W - AX.R) / 2, AX.H - 6, "Price of b (Pb, in units of c)");
    s += '<text transform="translate(16 ' + (AX.T + Y(0)) / 2 + ') rotate(-90)" text-anchor="middle">Price of a (Pa)</text>';
    return s;
  }
  function edLines(s, id) {
    let g = '<g clip-path="url(#' + id + ')">';
    // EDa = 0: Pa = 10 - s(Pb - 6)
    g += '<line x1="' + X(0) + '" y1="' + Y(10 + 6 * s) + '" x2="' + X(12) + '" y2="' + Y(10 - 6 * s) + '" class="pline"/>';
    // EDb = 0: Pb = 6 - s(Pa - 10)
    g += '<line x1="' + X(6 + 10 * s) + '" y1="' + Y(0) + '" x2="' + X(6 - 10 * s) + '" y2="' + Y(20) + '" class="wsline"/>';
    // EDc = 0: solve Pa^2 - B*Pa - Pb(6 + 10s - Pb) = 0 for the positive root.
    let d = "", started = false;
    for (let pb = 0.2; pb <= 12; pb += 0.1) {
      const B = 10 + 6 * s - 2 * s * pb, disc = B * B + 4 * pb * (6 + 10 * s - pb);
      if (disc < 0) continue;
      const pa = (B + Math.sqrt(disc)) / 2;
      d += (started ? " L" : "M") + X(pb) + "," + Y(pa);
      started = true;
    }
    g += '<path d="' + d + '" class="wline" fill="none"/></g>';
    return g;
  }
  const dot = (pb, pa, fill, r) => '<circle cx="' + X(pb) + '" cy="' + Y(pa) + '" r="' + (r || 6) + '" fill="' + fill + '" stroke="var(--ink)" stroke-width="1.5"/>';
  const lineKey = LAB.charts.legend([["var(--green-deep)", "EDa = 0"], ["var(--blue)", "EDb = 0"], ["var(--ink)", "EDc = 0 (dashed)"]]);

  function regionFig(fig) {
    let s = axes("clipR") + edLines(0.3, "clipR");
    s += dot(6, 10, "var(--green-deep)", 7) + t(X(6) - 12, Y(10) + 22, "E: Pa = 10, Pb = 6", "t-strong", "end");
    s += dot(8, 12, "var(--yellow)") + t(X(8) + 10, Y(12) - 8, "Point A", "t-strong", "start");
    s += dot(4, 8, "var(--blue-soft)") + t(X(4) - 10, Y(8) + 20, "Point B", "t-strong", "end");
    fig.innerHTML = svg(AX.W, AX.H, s, "Three lines where excess demand for a, b, and c is zero, crossing at the equilibrium") + lineKey +
      '<p class="caption">Our illustration, drawn like Hunt’s Figure 10A.4 (p. 283): ' +
      f("EDa = (10 − Pa) − 0.3(Pb − 6)") + ", " + f("EDb = (6 − Pb) − 0.3(Pa − 10)") + ", and EDc from Walras’s law.</p>";
  }

  function tatonnement(fig) {
    fig.innerHTML =
      '<div class="lab-controls"><div class="slider-row"><label for="sx">Strength of secondary effects (s)</label><input id="sx" type="range" min="0" max="1.4" step="0.1" value="0.3"><output id="sxo"></output></div></div>' +
      '<div data-chart></div><div class="readouts" data-read></div>' +
      '<p class="caption">Our illustration. The crier starts at Pa = 13, Pb = 4 and each round cries ' + f("new price = old price + 0.8 × excess demand") + ". Watch 15 rounds.</p>";
    const sx = fig.querySelector("#sx");
    function draw() {
      const s = +sx.value;
      fig.querySelector("#sxo").value = LAB.fmt(s, 1);
      let pa = 13, pb = 4;
      const path = [[pb, pa]];
      for (let i = 0; i < 15; i++) {
        const da = EDa(pa, pb, s), db = EDb(pa, pb, s);
        pa = Math.max(0, pa + LAMBDA * da);
        pb = Math.max(0, pb + LAMBDA * db);
        path.push([pb, pa]);
      }
      let g = axes("clipT") + edLines(s, "clipT") + '<g clip-path="url(#clipT)">';
      g += '<path d="' + path.map((p, i) => (i ? "L" : "M") + X(p[0]) + "," + Y(p[1])).join(" ") + '" fill="none" stroke="var(--yellow-deep)" stroke-width="2.5"/>';
      path.forEach((p, i) => (g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="' + (i === 0 ? 6 : 3.5) + '" fill="' + (i === 0 ? "var(--yellow)" : "var(--ink)") + '"/>'));
      g += "</g>" + dot(6, 10, "var(--green-deep)", 7) + t(X(6) - 12, Y(10) + 22, "E", "t-strong", "end");
      const end = path[path.length - 1];
      const dist0 = Math.hypot(13 - 10, 4 - 6), dist = Math.hypot(end[1] - 10, end[0] - 6);
      fig.querySelector("[data-chart]").innerHTML = svg(AX.W, AX.H, g, "Path of cried prices round by round") + lineKey;
      fig.querySelector("[data-read]").innerHTML =
        cell("Start: distance from E", LAB.fmt(dist0)) +
        cell("After 15 rounds", LAB.fmt(dist)) +
        cell("Verdict", dist < 0.05 ? "Reaches equilibrium" : dist < dist0 * 0.98 ? "Closing in" : "Not converging");
    }
    sx.addEventListener("input", draw);
    draw();
  }

  window.WALRAS_GE = [
    // =====================================================================
    {
      id: "why",
      title: "Why “General” Equilibrium?",
      subtitle: "Every price depends on every other price (pp. 264–267)",
      steps: [
        {
          title: "One market can’t be solved alone",
          body: [
            "By Jevons’s rule, a consumer buys a good until its MU ÷ price equals that ratio for every other good. So demand for any good depends on the prices of <b>all</b> goods (p. 265).",
            "But those other prices depend in turn on this good’s price. So all prices must be determined <b>simultaneously</b>, by everyone’s utilities and by the links among all markets (p. 265). Walras built the first general framework for doing this (p. 264)."
          ],
          questions: [
            pick("Why can’t the price of one good be found by itself?", ["Its demand depends on all other prices, and theirs depend on its price", "Because utility can’t be measured", "Because supply is fixed", "Because of government taxes"], "Its demand depends on all other prices, and theirs depend on its price", "p. 265."),
            pick("General vs. partial equilibrium: what does partial equilibrium do?", ["Takes all other prices and quantities as given and explains one or two markets", "Explains every price in the economy at once", "Ignores prices", "Studies only money"], "Takes all other prices and quantities as given and explains one or two markets", "Alfred Marshall’s approach, next chapter (p. 266).")
          ]
        },
        {
          title: "Counting is not enough",
          body: [
            "The logical requirement: the number of unknowns must equal the number of <b>independent</b> equations (p. 265). Further conditions are needed for a solution to <b>exist</b>, to be <b>meaningful</b> (no negative prices), and to be <b>unique</b> (p. 265). Walras was mainly concerned with the counting (p. 265).",
            "He also wanted equations with economic meaning, describing real market forces, not just any equations (p. 265)."
          ],
          questions: [
            pick("Which of these was Walras <i>mainly</i> concerned to show?", ["That the number of independent equations equals the number of unknowns", "That the solution is unique", "That no price is negative", "That the market reaches the solution quickly"], "That the number of independent equations equals the number of unknowns", "p. 265.")
          ]
        },
        {
          title: "What Walras took as given",
          body: [
            "Prices and quantities are the <b>dependent</b> variables; features of the social setting are the <b>independent</b> ones (p. 266). The setting: landowners, workers, and capitalists, who sell productive services and buy consumer goods (p. 266).",
            "Three institutional assumptions (pp. 266–267): (1) existing property is just; (2) <b>perfect competition</b> among small firms, with monopolies ignored in the general equilibrium analysis; (3) measurable marginal utility schedules that stay <b>fixed</b>.",
            "Hunt: if desires are socially made or always shifting, you need a higher standard for judging them, which utilitarianism never considers (p. 267). Walras called exchange value “a natural phenomenon”; the labor theory stresses that prices are <b>social</b> (p. 267)."
          ],
          questions: [
            pick("Which was NOT one of Walras’s three institutional assumptions?", ["Large corporations with power over prices", "Existing property is just", "Perfect competition", "Fixed, measurable utility schedules"], "Large corporations with power over prices", "He ignored monopolies until near the end of his book (pp. 266–267)."),
            pick("Why does Hunt say fixed utility schedules are more than a simplification?", ["Walras’s case that equilibrium prices maximize satisfaction needs desires to be given, not socially shaped", "They make the math harder", "Walras didn’t believe in utility", "They allow interpersonal comparisons"], "Walras’s case that equilibrium prices maximize satisfaction needs desires to be given, not socially shaped", "p. 267.")
          ]
        }
      ],
      summary: [
        "Demand for each good depends on all prices, so all prices are found together (p. 265).",
        "Walras’s main concern: as many independent equations as unknowns (p. 265).",
        "He assumed just property, perfect competition, and fixed utility schedules (pp. 266–267)."
      ]
    },

    // =====================================================================
    {
      id: "count",
      title: "Counting Equations",
      subtitle: "2m + 2n − 1 unknowns, 2m + 2n − 1 independent equations (pp. 267–268, 278–279)",
      steps: [
        {
          title: "Walras’s four sets of equations",
          body: [
            "With <b>n</b> productive services and <b>m</b> consumer goods, Walras wrote four sets of equations (pp. 267–268):",
            "1. The <b>supply</b> of each service depends on all prices (n equations). 2. The <b>demand</b> for each good depends on all prices (m). 3. Each <b>service market clears</b>, assuming full employment (n). 4. Perfect competition makes each good’s <b>price equal its cost of production</b>, using technical coefficients (m)."
          ],
          questions: [
            set("Which set assumes full employment?", "Each service market clears (supply = demand)", "Set 3 (p. 268)."),
            set("Which set uses “technical coefficients” of production?", "Price of each good = its cost of production", "Set 4 (p. 268)."),
            set("Which set reflects owners deciding how much land, labor, or capital to sell, given all prices?", "Supply of each productive service", "Set 1 (pp. 267–268).")
          ]
        },
        function () {
          const m = LAB.pick(2, 6), n = LAB.pick(2, 5);
          return {
            title: "Count them: " + m + " goods, " + n + " services",
            regen: true,
            body: [
              "Take an economy with <b>m = " + m + "</b> consumer goods and <b>n = " + n + "</b> productive services. One good is the <b>numéraire</b>: its price is 1 by definition (p. 267).",
              "Count by hand, then press ↻ for a new economy."
            ],
            questions: [
              { prompt: "How many unknown prices? (services + goods − numéraire)", answer: m + n - 1, tol: 0, hint: "n + (m − 1)", explain: m + n - 1 + " (p. 267)." },
              { prompt: "How many unknown quantities?", answer: m + n, tol: 0, hint: "One for each good and each service.", explain: m + n + "." },
              { prompt: "Total unknowns?", answer: 2 * m + 2 * n - 1, tol: 0, hint: "2m + 2n − 1", explain: 2 * m + 2 * n - 1 + " (p. 267)." },
              { prompt: "Total equations in the four sets?", answer: 2 * m + 2 * n, tol: 0, hint: "n + m + n + m", explain: 2 * m + 2 * n + ": one too many (p. 268)." },
              pick("How did Walras get from 2m + 2n equations down to 2m + 2n − 1 independent ones?", ["Walras’s law: if all markets but one clear, the last one must too, so one equation is redundant", "He dropped the numéraire good’s demand by assumption", "He assumed one service is free", "He added an extra price"], "Walras’s law: if all markets but one clear, the last one must too, so one equation is redundant", "p. 268.")
            ]
          };
        },
        {
          title: "The Appendix: three goods",
          body: [
            "Hunt’s Appendix uses a pure exchange economy with three commodities, a, b, and c; c is the numéraire (p. 278).",
            "Equations: " + f("EDa = f(Pa, Pb)") + ", " + f("EDb = f(Pa, Pb)") + ", " + f("EDc = f(Pa, Pb)") + ", plus the equilibrium conditions " + f("EDa = 0") + " and " + f("EDb = 0") + " (pp. 278–279)."
          ],
          questions: [
            { prompt: "How many unknowns are there? (quantities of a, b, c, plus prices)", answer: 5, tol: 0, hint: "3 quantities + 2 prices", explain: "5 (p. 278)." },
            pick("Why is there no equation “EDc = 0”?", ["Walras’s law: if a and b are in equilibrium, c must be too", "Because c is not traded", "Because c has no price", "Hunt forgot it"], "Walras’s law: if a and b are in equilibrium, c must be too", "p. 279.")
          ]
        }
      ],
      summary: [
        "Four sets: service supply (n), goods demand (m), service market clearing (n), price = cost (m) (pp. 267–268).",
        "Unknowns: (m + n − 1) prices + (m + n) quantities = 2m + 2n − 1 (p. 267).",
        "2m + 2n equations, minus one made redundant by Walras’s law (p. 268)."
      ]
    },

    // =====================================================================
    {
      id: "law",
      title: "Walras’s Law vs. Say’s Law",
      subtitle: "Excess demands cancel, but gluts are still possible (pp. 268–269, 280–283)",
      steps: [
        {
          title: "Every demand is an offer",
          body: [
            "<b>Walras’s law</b> is a definitional identity: at <b>any</b> set of prices, the total value demanded equals the total value supplied, because every demand is simultaneously an offer of something of equal value (p. 268). Walras: “Offer is only a consequence of demand” (p. 269).",
            "So in any disequilibrium, total excess demand exactly equals total excess supply (p. 269). This covers money, securities, and all existing assets, not just new goods (p. 269)."
          ],
          questions: [
            { prompt: "Our illustration: at some prices, the value of excess demand for a is −30 and for b is +10. What is the value of excess demand for c (money)?", answer: 20, tol: 0, hint: "The three must sum to zero.", explain: "+20. −30 + 10 + 20 = 0." },
            { prompt: "If a and b were both in equilibrium (0 each), what would excess demand for c be?", answer: 0, tol: 0, hint: "", explain: "0: that’s why one equation is redundant (p. 269)." }
          ]
        },
        {
          title: "Not the same as Say’s law",
          body: [
            "Many defenders of <b>Say’s law</b> confuse it with Walras’s law (p. 269). Say’s law implies demand for all newly produced goods. Walras’s law doesn’t (p. 269).",
            "People may sell output to get <b>money</b>. If there’s less money than people want at current prices, there is excess supply of goods matched by excess demand for money: a general “glut” in Malthus’s term, with Walras’s law still holding (p. 269). In fact, Walras’s law holds even when <i>every</i> market is out of equilibrium (p. 269)."
          ],
          questions: [
            pick("Can there be a general glut of produced goods while Walras’s law holds?", ["Yes: the glut can be matched by an excess demand for money", "No: Walras’s law rules out gluts", "Only if prices are negative", "Only in a barter economy"], "Yes: the glut can be matched by an excess demand for money", "p. 269."),
            pick("Which law says there will be demand for all newly produced goods?", ["Say’s law", "Walras’s law", "The law of demand", "Gresham’s law"], "Say’s law", "p. 269.")
          ]
        },
        {
          title: "Reading the Appendix diagram",
          body: [
            "Each line shows the price combinations where one market clears. Above and to the right of the EDa = 0 line, a is in excess supply; below and to the left, excess demand (p. 280). Only where all three lines cross, point E, are all markets in equilibrium (p. 281).",
            "Compute by hand at <b>Point A</b> (Pa = 12, Pb = 8)."
          ],
          figure: regionFig,
          questions: [
            { prompt: "EDa at Point A = (10 − 12) − 0.3(8 − 6) = ?", answer: -2.6, tol: 0.001, hint: "−2 − 0.6", explain: "−2.6: excess supply of a." },
            { prompt: "EDb at Point A = (6 − 8) − 0.3(12 − 10) = ?", answer: -2.6, tol: 0.001, hint: "−2 − 0.6", explain: "−2.6: excess supply of b." },
            { prompt: "Value of excess demand for c = −(Pa × EDa + Pb × EDb) = ?", answer: 52, tol: 0.01, hint: "−(12 × −2.6 + 8 × −2.6) = −(−31.2 − 20.8)", explain: "+52: excess demand for the numéraire, matching the value of the two excess supplies." },
            pick("If c is money, what does Point A describe, and what must happen to get to E?", ["A general glut with excess demand for money; the prices of a and b must fall", "Excess demand everywhere; all prices must rise", "Equilibrium; nothing changes", "A shortage of a only; Pa must rise"], "A general glut with excess demand for money; the prices of a and b must fall", "Like Hunt’s region M (p. 283). The open question is whether, and how fast, that happens.")
          ]
        }
      ],
      summary: [
        "Walras’s law: at any prices, total excess demand = total excess supply, in value (pp. 268–269).",
        "It is not Say’s law: a glut of goods can match an excess demand for money (p. 269).",
        "Only the intersection of the ED = 0 lines clears every market (pp. 280–283)."
      ]
    },

    // =====================================================================
    {
      id: "groping",
      title: "Groping Toward Equilibrium",
      subtitle: "Tâtonnement, the crier, and Hunt’s doubts (pp. 269–273)",
      steps: [
        {
          title: "The crier",
          body: [
            "Walras called the market’s search for equilibrium <b>tâtonnement</b>, “groping”: excess demand raises a price, excess supply lowers it (p. 270).",
            "But in perfect competition every firm is a <b>price taker</b>. Who changes prices? Walras assumed a <b>crier</b>, an auctioneer who announces prices to everyone (p. 270).",
            "If people actually trade at wrong prices, mistakes compound, and the economy may move away from equilibrium (p. 271). So either the crier is omniscient, or no one trades until a central agency has gathered everyone’s intentions and found the equilibrium prices (p. 271). Despite his aversion to socialism, Walras chose the second (p. 271)."
          ],
          questions: [
            pick("Why did Walras need a crier?", ["In perfect competition all firms are price takers, so someone has to announce new prices", "To collect taxes", "To enforce contracts", "To replace money"], "In perfect competition all firms are price takers, so someone has to announce new prices", "p. 270."),
            pick("Hunt says Walras’s crier ends up resembling…", ["A socialist central planning agency", "A monopolist", "A labor union", "A central bank"], "A socialist central planning agency", "No trading until equilibrium prices are found (p. 271).")
          ]
        },
        {
          title: "Run the crier",
          body: [
            "Start with secondary effects at <b>s = 0.3</b>. The crier opens at Pa = 13, Pb = 4. Compute the first round by hand, using the same economy as the last lesson."
          ],
          figure: tatonnement,
          questions: [
            { prompt: "EDa at (Pa = 13, Pb = 4) = (10 − 13) − 0.3(4 − 6) = ?", answer: -2.4, tol: 0.001, hint: "−3 + 0.6", explain: "−2.4: excess supply of a." },
            { prompt: "New Pa = 13 + 0.8 × (−2.4) = ?", answer: 11.08, tol: 0.001, hint: "13 − 1.92", explain: "11.08: the price of a falls." },
            { prompt: "EDb at (13, 4) = (6 − 4) − 0.3(13 − 10) = ?", answer: 1.1, tol: 0.001, hint: "2 − 0.9", explain: "1.1: excess demand for b." },
            { prompt: "New Pb = 4 + 0.8 × 1.1 = ?", answer: 4.88, tol: 0.001, hint: "4 + 0.88", explain: "4.88: the price of b rises." }
          ]
        },
        {
          title: "Turn up the secondary effects",
          body: [
            "Changing one price shifts supply and demand in other markets too. A disequilibrium in two markets can spread to all of them (p. 272).",
            "Walras escaped by asserting that a price change has a <b>primary</b> effect in its own market and only smaller <b>secondary</b> effects elsewhere, if there are many commodities (p. 272). Drag the slider above 1 to see what happens when that isn’t true."
          ],
          figure: tatonnement,
          questions: [
            pick("Set s to 1.2. What happens to the cried prices?", ["They swing farther and farther from equilibrium", "They reach equilibrium faster", "Nothing changes", "They stop after one round"], "They swing farther and farther from equilibrium", "In this illustration the crier converges only when s is below 1."),
            pick("What have Walras’s followers shown, according to Hunt?", ["With his assumptions, the market converges if secondary effects are small enough, but not that they really are that small", "That secondary effects are always small", "That equilibrium never exists", "That the crier is unnecessary"], "With his assumptions, the market converges if secondary effects are small enough, but not that they really are that small", "p. 272.")
          ]
        },
        {
          title: "More doubts",
          body: [
            "Large firms facing excess supply often <b>cut output and hold prices</b> instead of lowering them. That cuts incomes and demand elsewhere, and can produce a general glut or depression (p. 272).",
            "People often trade on <b>expected future prices</b>, not current ones; Keynes showed such expectations can make full-employment equilibrium impossible (p. 272).",
            "Hunt’s verdict: Walras’s faith in automatic full employment was as much pure faith as <b>Say’s</b> (pp. 272–273). Walras sided with Say, Ricardo, Senior, and Bastiat against Malthus, Marx, Hobson, and Keynes (p. 270)."
          ],
          questions: [
            pick("How do big firms with price power often respond to excess supply?", ["Cut output and hold their price, which lowers incomes and spreads the glut", "Cut prices immediately", "Raise wages", "Call the crier"], "Cut output and hold their price, which lowers incomes and spreads the glut", "p. 272."),
            pick("On market self-correction, Walras stood with…", ["Say, Ricardo, Senior, and Bastiat", "Malthus, Marx, Hobson, and Keynes", "Bentham in his later writings", "Thompson and Hodgskin"], "Say, Ricardo, Senior, and Bastiat", "p. 270.")
          ]
        }
      ],
      summary: [
        "Tâtonnement: excess demand raises prices, excess supply lowers them, via a crier (p. 270).",
        "Trading at false prices compounds errors; the workable crier looks like a central planner (p. 271).",
        "Convergence needs small secondary effects, which no one has shown hold in reality (p. 272).",
        "Output cuts and expectations can block equilibrium; Walras’s faith matched Say’s (pp. 272–273)."
      ]
    },

    // =====================================================================
    {
      id: "verdict",
      title: "Walras’s Defense of Capitalism and Hunt’s Verdict",
      subtitle: "Zero profit, Henry Ford, and the anarchy of the market (pp. 273–276)",
      steps: [
        {
          title: "The entrepreneur makes nothing",
          body: [
            "Walras viewed production as just a series of <b>exchanges</b> (p. 273). Each productive service is paid exactly what it contributes: interest to capital, rent to land, wages to labor (p. 273).",
            "In equilibrium these payments exhaust the product: “entrepreneurs make neither profit nor loss” (p. 274). Profit appears only in disequilibrium, matched by a loss elsewhere (p. 273). So it doesn’t matter who the entrepreneur is (pp. 273–274)."
          ],
          questions: [
            { prompt: "Our illustration: a firm’s output sells for 100. It pays 50 in wages, 20 in rent, and 30 in interest. What is the entrepreneur’s profit?", answer: 0, tol: 0, hint: "100 − 50 − 20 − 30", explain: "0, as in Walras’s equilibrium (p. 274)." },
            pick("If a laborer acts as the entrepreneur, what does that person end up with in equilibrium?", ["Exactly the wages for their own labor", "All the profit", "The rent on land", "Nothing at all"], "Exactly the wages for their own labor", "pp. 273–274."),
            pick("Hunt says Walras’s theory sees no difference between Henry Ford and his lowest-paid worker. Why?", ["Both are just utility-maximizing exchangers with different initial endowments", "Both earn the same income", "Both are entrepreneurs", "Both own capital"], "Both are just utility-maximizing exchangers with different initial endowments", "Production becomes “merely a species of exchange” (p. 274).")
          ]
        },
        {
          title: "Hunt’s split verdict",
          body: [
            "Hunt separates Walras’s <b>framework</b> from his <b>faith</b> and his <b>ideology</b> (p. 273).",
            "Drop the faith in automatic adjustment, and general equilibrium shows how hard full employment is to reach, and how a crisis spreads to every sector (p. 273). It is “the best theoretical context” for analyzing the <b>anarchy of the market</b>, and one of the most significant achievements in the history of economic ideas (p. 273)."
          ],
          questions: [
            pick("What does Hunt think of Walras’s general equilibrium framework?", ["One of the most significant achievements in economics, once separated from Walras’s faith and ideology", "Worthless", "Correct in every respect, including its politics", "Merely Say’s law in equations"], "One of the most significant achievements in economics, once separated from Walras’s faith and ideology", "p. 273."),
            pick("For whom does Hunt suggest the framework would have been especially useful?", ["Underconsumption theorists analyzing gluts and crises", "Mercantilists", "Physiocrats", "Defenders of Say’s law"], "Underconsumption theorists analyzing gluts and crises", "p. 273.")
          ]
        },
        {
          title: "Back to the course question",
          body: [
            "Walras’s answer: free exchange gives everyone “the greatest possible satisfaction of their wants,” in exchange and in production. Harmony (pp. 274–276).",
            "Hunt’s answer: Walras stays in Marx’s “sphere of circulation,” never looking at the class relations of production; takes the existing distribution of property as given and just; and assumes away corporate power (pp. 266, 273). Seen through his own framework without the faith, the market looks more like <b>anarchy</b> than harmony (p. 273)."
          ],
          questions: [
            pick("Where, in Marx’s terms, does Walras’s analysis stay?", ["In the sphere of circulation (exchange), never the class relations of production", "In the hidden abode of production", "In the state", "In the household"], "In the sphere of circulation (exchange), never the class relations of production", "p. 273."),
            pick("Which best states Hunt’s overall reading of Walras on the course question?", ["Walras claims exchange harmonizes interests, but only by assuming away class, property, and corporate power: his framework, minus the faith, reveals market anarchy", "Walras proves exchange harmonizes interests", "Walras was a socialist", "Walras ignored exchange"], "Walras claims exchange harmonizes interests, but only by assuming away class, property, and corporate power: his framework, minus the faith, reveals market anarchy", "pp. 266, 273–276.")
          ]
        }
      ],
      summary: [
        "Walras: production is exchange; in equilibrium profit is zero and anyone could be the entrepreneur (pp. 273–274).",
        "Hunt: general equilibrium is a great framework, once freed of faith and ideology (p. 273).",
        "It best explains the anarchy of the market and how crises spread (p. 273)."
      ]
    }
  ];
})();
