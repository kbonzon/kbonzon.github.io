// Build 5, Game 2: Inside the surplus value machine (Hunt & Lautzenheiser, Chapter 9).
// Step format is described in js/lab.js.
(function () {
  const { svg, t, rect, line } = LAB.draw;
  const f = (s) => '<span class="formula">' + s + "</span>";
  const cell = (k, v) => '<div class="readout"><div class="k">' + k + '</div><div class="v">' + v + "</div></div>";
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });

  // ---------- The working day (pp. 217–221) ----------
  function workingDay(fig) {
    fig.innerHTML =
      '<div class="lab-controls">' +
      '<div class="slider-row"><label for="wd">Working day (hours)</label><input id="wd" type="range" min="6" max="16" step="1" value="10"><output id="wdo"></output></div>' +
      '<div class="slider-row"><label for="wn">Necessary labor (hours)</label><input id="wn" type="range" min="2" max="8" step="1" value="4"><output id="wno"></output></div>' +
      '<div class="slider-row"><label for="wc">Means of production used up (hours of past labor)</label><input id="wc" type="range" min="0" max="20" step="1" value="6"><output id="wco"></output></div>' +
      '</div><div data-chart></div><div class="readouts" data-read></div>' +
      '<p class="caption">Defaults follow Hunt’s example: a 10-hour day, 4 hours of which reproduce the worker’s subsistence (pp. 217, 219, 221). The 6 hours of past labor in wool and looms is our illustration.</p>';
    const wd = fig.querySelector("#wd"), wn = fig.querySelector("#wn"), wc = fig.querySelector("#wc");
    function draw() {
      if (+wn.value >= +wd.value) wn.value = +wd.value - 1;
      const D = +wd.value, N = +wn.value, C = +wc.value, S = D - N;
      fig.querySelector("#wdo").value = D;
      fig.querySelector("#wno").value = N;
      fig.querySelector("#wco").value = C;
      const W = 640, H = 120, L = 20, R = 20, Y = 34, BH = 40;
      const X = (h) => L + ((W - L - R) * h) / 16;
      let s = "";
      for (let h = 0; h <= 16; h += 2) s += line(X(h), Y + BH, X(h), Y + BH + 6, "ax") + t(X(h), Y + BH + 20, h + "h");
      s += rect(X(0), Y, X(N) - X(0), BH, "wage") + t((X(0) + X(N)) / 2, Y + 25, "necessary " + N + "h", "t-strong");
      s += rect(X(N), Y, X(D) - X(N), BH, "rent") + t((X(N) + X(D)) / 2, Y + 25, "surplus " + S + "h", "t-strong");
      s += line(X(0), Y + BH, X(16), Y + BH, "ax");
      s += t(X(D), Y - 8, "end of working day", null, "middle");
      fig.querySelector("[data-chart]").innerHTML = svg(W, H, s, "The working day split into necessary and surplus labor");
      fig.querySelector("[data-read]").innerHTML =
        cell("v (necessary)", N + " h") +
        cell("s (surplus)", S + " h") +
        cell("Rate of surplus value s/v", LAB.fmt(S / N)) +
        cell("Value of output c + v + s", C + N + S + " h");
    }
    [wd, wn, wc].forEach((e) => e.addEventListener("input", draw));
    draw();
  }

  // ---------- Rate of profit (pp. 225–226, 236) ----------
  function profitLab(fig) {
    fig.innerHTML =
      '<div class="lab-controls">' +
      '<div class="slider-row"><label for="ps">Rate of surplus value s/v</label><input id="ps" type="range" min="0.5" max="4" step="0.25" value="1.5"><output id="pso"></output></div>' +
      '<div class="slider-row"><label for="pc">Organic composition c/v</label><input id="pc" type="range" min="0" max="8" step="0.5" value="2"><output id="pco"></output></div>' +
      '</div><div data-chart></div><div class="readouts" data-read></div>';
    const ps = fig.querySelector("#ps"), pc = fig.querySelector("#pc");
    function draw() {
      const sv = +ps.value, cv = +pc.value, r = sv / (cv + 1);
      fig.querySelector("#pso").value = LAB.fmt(sv);
      fig.querySelector("#pco").value = LAB.fmt(cv, 1);
      const W = 640, H = 250, L = 54, R = 20, T = 16, B = 44;
      const X = (x) => L + ((W - L - R) * x) / 8;
      const Y = (y) => T + (H - T - B) * (1 - y / 4);
      let s = "";
      [0, 1, 2, 3, 4].forEach((y) => (s += line(L, Y(y), W - R, Y(y), "grid") + t(L - 8, Y(y) + 4, y * 100 + "%", null, "end")));
      [0, 2, 4, 6, 8].forEach((x) => (s += t(X(x), Y(0) + 18, x)));
      let d = "M";
      for (let x = 0; x <= 8.001; x += 0.1) d += X(x) + "," + Y(Math.min(4, sv / (x + 1))) + " ";
      s += '<path d="' + d + '" class="pline"/>';
      s += '<circle cx="' + X(cv) + '" cy="' + Y(Math.min(4, r)) + '" r="7" fill="var(--yellow)" stroke="var(--ink)" stroke-width="1.5"/>';
      s += line(L, Y(0), W - R, Y(0), "ax") + line(L, T, L, Y(0), "ax");
      s += t((L + W - R) / 2, H - 8, "Organic composition of capital (c/v)");
      s += '<text transform="translate(14 ' + (T + Y(0)) / 2 + ') rotate(-90)" text-anchor="middle">Rate of profit</text>';
      fig.querySelector("[data-chart]").innerHTML = svg(W, H, s, "Rate of profit falling as the organic composition of capital rises");
      fig.querySelector("[data-read]").innerHTML = cell("Rate of profit r", LAB.fmt(r * 100, 1) + "%") + cell("Formula", "(s/v) ÷ (c/v + 1)");
    }
    [ps, pc].forEach((e) => e.addEventListener("input", draw));
    draw();
  }

  // ---------- Tables 9.1 and 9.2 (pp. 229–230) ----------
  // [industry, total capital, total constant capital, c used up, v, s]
  const T91 = [["I", 100, 80, 50, 20, 20], ["II", 100, 70, 51, 30, 30], ["III", 100, 60, 51, 40, 40], ["IV", 100, 85, 40, 15, 15], ["V", 100, 95, 10, 5, 5]];
  function transTable(fig, reveal) {
    let a = "", b = "";
    T91.forEach((r) => {
      const cost = r[3] + r[4], value = cost + r[5], price = cost + 22;
      a += "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td><td>" + r[4] + "</td><td>" + r[5] + "</td><td>" + cost + "</td><td>" + value + "</td><td>" + r[5] + "%</td></tr>";
      const dev = price - value;
      b += "<tr><td>" + r[0] + "</td><td>" + (reveal ? "22%" : "?") + "</td><td>" + (reveal ? 22 : "?") + "</td><td>" + cost + '</td><td class="hl">' + (reveal ? price : "?") + "</td><td>" + value + "</td><td>" + (reveal ? (dev > 0 ? "+" : "") + dev : "?") + "</td></tr>";
    });
    fig.innerHTML =
      '<p class="section-label">Table 9.1: prices equal values (p. 229)</p>' +
      '<div class="table-wrap"><table class="calc-table"><thead><tr><th>Ind.</th><th>Total capital</th><th>Constant capital</th><th>c used up</th><th>v</th><th>s</th><th>c + v</th><th>Value c+v+s</th><th>Profit rate</th></tr></thead><tbody>' + a +
      "<tr><td><b>Total</b></td><td>500</td><td>390</td><td>202</td><td>110</td><td>110</td><td>312</td><td>422</td><td></td></tr></tbody></table></div>" +
      '<p class="section-label" style="margin-top:14px">Table 9.2: equal profit rates (p. 230)</p>' +
      '<div class="table-wrap"><table class="calc-table"><thead><tr><th>Ind.</th><th>Profit rate</th><th>Profit</th><th>c + v</th><th>Price of production</th><th>Value</th><th>Price − value</th></tr></thead><tbody>' + b + "</tbody></table></div>" +
      '<p class="caption">' + (reveal ? "Each industry now earns the average 22%. Total prices (422) still equal total values, and total profit (110) still equals total surplus value." : "Answer the questions to fill in Table 9.2.") + "</p>";
  }

  window.MARX_MODEL = [
    // =====================================================================
    {
      id: "value",
      title: "Commodities and Value",
      subtitle: "Use value, exchange value, abstract labor (pp. 206–210)",
      steps: [
        {
          title: "Two sides of a commodity",
          body: [
            "A commodity has a <b>use value</b> (it satisfies a want through its physical qualities) and an <b>exchange value</b> (the ratio at which it trades for other commodities) (p. 206).",
            "What do all commodities have in common that makes them comparable? Use value won’t work: use values differ in <i>quality</i>, while exchange values differ only in <i>quantity</i>, and use value isn’t specific to capitalist social relations (p. 207). What’s left is the <b>labor time</b> needed to produce them. Seen this way, commodities are “crystals” of human labor: <b>values</b> (p. 207)."
          ],
          questions: [
            pick("Why did Marx reject use value as the basis of exchange value?", ["Use values differ in kind and can’t be compared quantitatively; and they don’t reflect capitalism’s social relations", "Use value is too easy to measure", "Nobody cares about use value", "Smith had already proved it"], "Use values differ in kind and can’t be compared quantitatively; and they don’t reflect capitalism’s social relations", "p. 207."),
            pick("For Marx, “value” means…", ["A social relation with a quantitative side: the labor time embodied in a commodity", "Simply the market price", "Utility", "The cost of materials"], "A social relation with a quantitative side: the labor time embodied in a commodity", "Don’t confuse it with price or exchange value (pp. 207–208).")
          ]
        },
        {
          title: "Socially necessary labor time",
          body: [
            f("value of A ÷ value of B = labor time for A ÷ labor time for B") + " (p. 208).",
            "Only <b>socially necessary</b> labor time counts: the time needed “under normal conditions of production, and with the average degree of skill and intensity” (p. 209). Skilled labor counts as <b>multiplied simple labor</b> (pp. 209–210)."
          ],
          questions: [
            { prompt: "A coat takes 20 hours of socially necessary labor; a pair of shoes takes 5. How many pairs of shoes exchange for one coat?", answer: 4, unit: "pairs", hint: "20 ÷ 5", explain: "4 pairs. Values are proportional to labor time (p. 208)." },
            { prompt: "A slow tailor takes 30 hours to make a coat when the normal time is 20. How many hours of value does the coat contain?", answer: 20, unit: "hours", hint: "Only socially necessary time counts.", explain: "20 hours. Wasted time adds no value (p. 209)." },
            { prompt: "Suppose one hour of skilled labor counts as 2 hours of simple labor. A clock takes 8 skilled hours. How many simple-labor hours does it embody?", answer: 16, unit: "hours", hint: "8 × 2", explain: "16. Marx said skill differences reflect the time and cost of training (pp. 209–210, 217). The 2-to-1 ratio is our illustration." }
          ]
        },
        {
          title: "Useful labor vs. abstract labor",
          body: [
            "<b>Useful labor</b> is the specific, concrete work (tailoring, weaving) that creates a particular use value (p. 209). <b>Abstract labor</b> is labor with all those differences stripped away, labor “in general,” and it is the substance of value (pp. 209, 223).",
            "The capitalist doesn’t care which workers do what concrete tasks, only about value and surplus value. That indifference is why abstract labor, not useful labor, counts (p. 223)."
          ],
          questions: [
            pick("What creates a coat’s use value?", ["Useful labor: the specific work of tailoring", "Abstract labor", "The market", "Money"], "Useful labor: the specific work of tailoring", "p. 209."),
            pick("What creates its value (exchange value)?", ["Abstract labor", "Useful labor", "Utility", "Scarcity"], "Abstract labor", "pp. 209, 223.")
          ]
        }
      ],
      summary: [
        "Commodities have use value and exchange value; their common, comparable element is labor time (pp. 206–207).",
        "Only socially necessary labor counts; skilled labor is multiplied simple labor (pp. 209–210).",
        "Useful labor makes use value; abstract labor is the substance of value (pp. 209, 223)."
      ]
    },

    // =====================================================================
    {
      id: "circuit",
      title: "From C–M–C to M–C–M′",
      subtitle: "Where surplus value cannot come from (pp. 212–216)",
      steps: [
        {
          title: "Two circuits",
          body: [
            "Simple commodity circulation is " + f("C–M–C") + ": sell in order to buy. It ends when you have the use value you wanted (p. 212).",
            "The capitalist’s circuit is " + f("M–C–M") + ": buy in order to sell. Trading £100 for £100 would be pointless, so it must really be " + f("M–C–M′") + ", where M′ is greater than M (p. 212). The difference is <b>surplus value</b> (p. 212)."
          ],
          questions: [
            pick("Which circuit describes a capitalist?", ["M–C–M′: buying in order to sell dearer", "C–M–C: selling in order to buy", "C–C: barter", "M–M: hoarding"], "M–C–M′: buying in order to sell dearer", "p. 212."),
            pick("Marx called the miser “a capitalist gone mad.” Why?", ["Both chase exchange value, but the miser hoards while the capitalist keeps throwing money back into circulation", "Misers are richer", "Capitalists hate money", "Misers own factories"], "Both chase exchange value, but the miser hoards while the capitalist keeps throwing money back into circulation", "The capitalist is “a rational miser” (p. 213).")
          ]
        },
        {
          title: "Can exchange create surplus value?",
          body: [
            "If goods trade at their values, equivalents are exchanged: no surplus. If one sells above value, the buyer loses exactly what the seller gains (p. 213)."
          ],
          questions: [
            { prompt: "A seller sells a good £10 above its value. What is the seller’s gain?", answer: 10, prefix: "£", hint: "", explain: "£10." },
            { prompt: "What is the buyer’s gain? (Use a minus sign for a loss.)", answer: -10, prefix: "£", hint: "The buyer pays £10 more than the value.", explain: "−£10." },
            { prompt: "What is the net surplus value created for society?", answer: 0, prefix: "£", hint: "Add the two.", explain: "Zero. “Circulation, or the exchange of commodities, begets no value” (p. 213)." },
            pick("So where did Marx go looking for surplus value?", ["The “hidden abode of production”", "Foreign trade", "Banks", "Government"], "The “hidden abode of production”", "p. 213.")
          ]
        },
        {
          title: "Labor power: the special commodity",
          body: [
            "Industrial capital’s circuit is " + f("M–C … P … C′–M′") + ", where P is production (p. 215). The capitalist must find a commodity whose use creates more value than it costs: <b>labor power</b>, the capacity to work (p. 215).",
            "Labor power can be bought only from a worker who is “free in the double sense”: legally free to sell it, and free of (lacking) any means of production of their own (p. 216). That, for Marx, is capitalism’s defining feature (p. 216)."
          ],
          questions: [
            pick("What is the difference between labor and labor power?", ["Labor power is the capacity to work, which the worker sells; labor is the actual work performed", "They mean the same thing", "Labor power is machinery", "Labor is paid; labor power is not"], "Labor power is the capacity to work, which the worker sells; labor is the actual work performed", "pp. 215–217."),
            pick("“Free in the double sense” means the worker is…", ["Free to sell their labor power, and free of any means of production", "Free of taxes and free of debt", "Free to vote and free to strike", "Free of wages and free of work"], "Free to sell their labor power, and free of any means of production", "So they must choose between starving and selling labor power (p. 216).")
          ]
        }
      ],
      summary: [
        "C–M–C ends in use value; M–C–M′ ends in more money (p. 212).",
        "Exchange of equivalents, or of non-equivalents, creates no net surplus value (p. 213).",
        "Surplus value comes from labor power, a commodity whose use creates more value than it costs (p. 215)."
      ]
    },

    // =====================================================================
    {
      id: "day",
      title: "The Working Day",
      subtitle: "Necessary labor, surplus labor, and s/v (pp. 217–222)",
      steps: [
        {
          title: "What labor power is worth",
          body: [
            "Labor power’s value is the labor time needed to produce the worker’s subsistence, <i>including</i> their children, who will replace them (p. 217). Subsistence is historical and cultural, not a biological minimum (p. 217).",
            "Hunt’s example: if producing a worker’s family’s daily needs takes 4 hours, a day’s labor power is worth 4 hours (p. 217)."
          ],
          questions: [
            pick("Why does the value of labor power include the worker’s children?", ["Labor power withdrawn by wear and death must be replaced", "Children work in factories", "Capitalists are generous", "It doesn’t"], "Labor power withdrawn by wear and death must be replaced", "p. 217.")
          ]
        },
        {
          title: "Model the working day",
          body: [
            "The <b>necessary</b> part of the day reproduces the value of labor power; the rest is <b>surplus</b> labor (p. 218). " + f("rate of surplus value = s/v = surplus labor ÷ necessary labor") + " (p. 220).",
            "Means of production (wool, looms) transfer only the value already in them to the product, so Marx calls them <b>constant capital</b> (c). Labor power is <b>variable capital</b> (v), because it creates new value (pp. 218–220). Output value = " + f("c + v + s") + " (p. 220)."
          ],
          figure: workingDay,
          questions: [
            { prompt: "Hunt’s case: a 10-hour day with 4 hours necessary. What is s/v?", answer: 1.5, hint: "6 ÷ 4", explain: "1.5: for every hour working for themselves, the worker works 1½ hours for the capitalist (p. 221)." },
            { prompt: "The capitalist lengthens the day to 12 hours. New s/v?", answer: 2, hint: "(12 − 4) ÷ 4", explain: "2. That’s why capitalists push to lengthen the working day (pp. 221, 236)." },
            { prompt: "Back at 10 hours, cheaper subsistence goods cut necessary labor to 3 hours. New s/v? (two decimals)", answer: 2.33, tol: 0.01, hint: "(10 − 3) ÷ 3", explain: "7 ÷ 3 ≈ 2.33." },
            { prompt: "With 6 hours of past labor in the wool and looms, a 10-hour day, and 4 hours necessary, what is the value of the cloth, c + v + s?", answer: 16, unit: "hours", hint: "6 + 4 + 6", explain: "16 hours. The 6 hours of c pass through unchanged; living labor adds 10 (pp. 218–219)." }
          ]
        },
        {
          title: "The struggle over the day",
          body: [
            "Marx devoted 72 pages of <em>Capital</em> to the history of the fight over the working day (p. 221). Capital, he wrote, oversteps “even the merely physical maximum bounds of the working-day” (p. 221)."
          ],
          questions: [
            pick("What did Marx say established a normal working day?", ["Centuries of struggle between capitalist and laborer", "The invisible hand", "The generosity of employers", "Natural law"], "Centuries of struggle between capitalist and laborer", "Capital is reckless of workers’ health “unless under compulsion from society” (p. 222).")
          ]
        }
      ],
      summary: [
        "Value of labor power = labor time for the worker family’s customary subsistence (p. 217).",
        "Necessary labor reproduces v; surplus labor creates s; s/v measures exploitation (pp. 218, 220).",
        "c passes its value on unchanged; v creates new value: output = c + v + s (pp. 218–220)."
      ]
    },

    // =====================================================================
    {
      id: "profit",
      title: "The Rate of Profit",
      subtitle: "Organic composition and the falling rate (pp. 225–226, 236–238)",
      steps: [
        {
          title: "From s/v to the rate of profit",
          body: [
            "Capitalists measure profit against <i>all</i> their capital: " + f("r = s ÷ (c + v)") + " (p. 236). Divide top and bottom by v: " + f("r = (s/v) ÷ (c/v + 1)") + " (pp. 226, 236).",
            "Marx called c/v the <b>organic composition of capital</b>: means of production per worker (p. 226). Move the sliders."
          ],
          figure: profitLab,
          questions: [
            { prompt: "With s/v = 1.5 and c/v = 2, what is the rate of profit (as a %)?", answer: 50, unit: "%", hint: "1.5 ÷ (2 + 1)", explain: "50%." },
            { prompt: "Accumulation raises c/v to 5, with s/v still 1.5. New rate of profit?", answer: 25, unit: "%", hint: "1.5 ÷ (5 + 1)", explain: "25%. The same surplus is spread over more capital (p. 236)." },
            { prompt: "At c/v = 5, what s/v would restore a 50% rate of profit?", answer: 3, hint: "s/v ÷ 6 = 0.5", explain: "3: the rate of exploitation would have to double." }
          ]
        },
        {
          title: "A tendency, not a prediction",
          body: [
            "Marx thought accumulation steadily raises c/v, so the rate of profit tends to fall, joining Smith, Ricardo, Mill, and later Keynes (pp. 236–237). But the <i>total</i> amount of profit can still rise (p. 237), and counteracting influences can halt or reverse the fall (p. 237)."
          ],
          questions: [
            pick("Which is NOT one of Marx’s counteracting influences?", ["Rising real wages at a constant working day", "Intensifying labor and lengthening the day", "Wages pushed below the value of labor power", "Cheapening the elements of constant capital", "Foreign trade"], "Rising real wages at a constant working day", "The four in Hunt are intensified exploitation, wages below value (including relative overpopulation), cheaper constant capital, and foreign trade (p. 237)."),
            pick("What does Hunt identify as the biggest gap in Marx’s analysis?", ["He didn’t analyze how technical change could raise s/v and real wages together, offsetting the rise in c/v", "He ignored foreign trade", "He forgot about wages", "He thought profits always rise"], "He didn’t analyze how technical change could raise s/v and real wages together, offsetting the rise in c/v", "Capital-saving innovations may also have kept c/v from rising much (p. 238).")
          ]
        }
      ],
      summary: [
        "r = s/(c + v) = (s/v)/(c/v + 1) (pp. 226, 236).",
        "Rising c/v lowers r unless s/v rises; Marx saw this as a tendency, not a forecast (pp. 236–238).",
        "Counteracting influences: more exploitation, wages below value, cheaper constant capital, foreign trade (p. 237)."
      ]
    },

    // =====================================================================
    {
      id: "transform",
      title: "The Transformation Problem",
      subtitle: "From values to prices of production (pp. 222–231)",
      steps: [
        {
          title: "Why prices can’t equal values",
          body: [
            "Competition tends to equalize the rate of surplus value (same working day and wage) <i>and</i> the rate of profit across industries. But in " + f("r = (s/v) ÷ (c/v + 1)") + ", both can be equal only if c/v is equal everywhere, and it isn’t (p. 226).",
            "Marx’s answer: surplus value is <b>created</b> in production in proportion to v, but <b>redistributed</b> through prices in circulation so that every industry earns the average rate (pp. 226–228). Prices of production: " + f("p = c + v + r(c + v)") + " (p. 225)."
          ],
          questions: [
            pick("Which industries end up with prices above their values?", ["Those with a higher-than-average organic composition (c/v)", "Those with more workers per unit of capital", "All of them", "None of them"], "Those with a higher-than-average organic composition (c/v)", "Following Ricardo (p. 227).")
          ]
        },
        {
          title: "Rebuild Marx’s tables",
          body: [
            "Table 9.1 shows five industries, each with 100 of capital, selling at values. Their profit rates range from 5% to 40%. Now let competition equalize them."
          ],
          figure: transTable,
          revealFigure: true,
          questions: [
            { prompt: "Total surplus value is 110 on total capital of 500. What is the average rate of profit (as a %)?", answer: 22, unit: "%", hint: "110 ÷ 500", explain: "22% (p. 229)." },
            { prompt: "Industry III has cost of production c + v = 91. At 22% on its 100 of capital, what is its price of production?", answer: 113, hint: "91 + 22", explain: "113 (p. 230)." },
            { prompt: "Industry III’s value was 131. How far does its price of production deviate from value?", answer: -18, hint: "113 − 131", explain: "−18. Industry III has the lowest c/v (60/40), so it gives up surplus value (p. 230)." },
            { prompt: "Industry V has c + v = 15. Its price of production?", answer: 37, hint: "15 + 22", explain: "37, which is 17 above its value of 20. Its c/v (95/5) is the highest (p. 230)." },
            { prompt: "Add up all five prices of production (92 + 103 + 113 + 77 + 37).", answer: 422, hint: "Compare with total value in Table 9.1.", explain: "422, equal to total value. Total profit (110) also equals total surplus value (p. 228)." }
          ]
        },
        {
          title: "The unfinished part",
          body: [
            "Marx transformed <i>output</i> prices but left <i>input</i> prices at their values, so each commodity had two prices. He noticed this but thought it wouldn’t change the result (pp. 228, 231).",
            "Later mathematical solutions transformed both. They found that generally only <b>two of Marx’s three equalities</b> hold at once: equal profit rates, total profit = total surplus value, total prices = total values (p. 231)."
          ],
          questions: [
            pick("What do the textbook authors say the real issue in the transformation problem is?", ["Whether it’s persuasive that private labor becomes social through sale, with prices as a distorted form of abstract labor", "Whether Marx could do arithmetic", "Whether profit rates are equal", "Whether prices exist"], "Whether it’s persuasive that private labor becomes social through sale, with prices as a distorted form of abstract labor", "They call the common charge of a logical error in Marx “erroneous” (pp. 228, 231).")
          ]
        }
      ],
      summary: [
        "Equal s/v and equal profit rates require equal c/v, which doesn’t hold, so prices must deviate from values (p. 226).",
        "Surplus value is created in proportion to v, then redistributed toward high-c/v industries (pp. 227–228).",
        "In Marx’s tables: average 22%; total prices = total values = 422; total profit = total surplus value = 110 (pp. 228–230).",
        "Transforming inputs too keeps only two of the three equalities (p. 231)."
      ]
    }
  ];
})();
