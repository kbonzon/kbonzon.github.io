// Build 5, Game 3: Capitalism's laws of motion (Hunt & Lautzenheiser, Chapter 9, pp. 231–244).
// Step format is described in js/lab.js.
(function () {
  const { svg, t } = LAB.draw;
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const next = (prompt, answer, wrong, explain) => pick(prompt, [answer].concat(wrong), answer, explain);

  // ---------- The crisis cycle (pp. 239–240) ----------
  const CYCLE = [
    ["Accumulation", "and boom"],
    ["Reserve army", "drained"],
    ["Wages", "rise"],
    ["Labor-saving", "machinery"],
    ["Displaced workers", "refill reserve army"],
    ["Wages held down;", "consumer demand lags"],
    ["Consumer goods:", "excess capacity"],
    ["Investment cut;", "capital goods fall"],
    ["Layoffs spiral:", "general glut"]
  ];
  function cycle(fig, reveal) {
    const W = 640, H = 440, CX = 320, CY = 228, R = 160;
    let s = '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="10"/>';
    s += t(CX, CY - 6, "The industrial", "t-big") + t(CX, CY + 14, "cycle (p. 240)", "t-big");
    CYCLE.forEach((c, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / CYCLE.length;
      const x = CX + R * Math.cos(a), y = CY + R * Math.sin(a);
      s += '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (i < 3 ? "var(--green)" : i < 6 ? "var(--yellow)" : "var(--red-soft)") + '" stroke="var(--ink)" stroke-width="1.2"/>';
      s += t(x, y + 5, i + 1, "t-strong");
      const tx = x + Math.cos(a) * 34, ty = y + Math.sin(a) * 40;
      const anchor = Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle";
      s += t(tx, ty - 3, reveal ? c[0] : "?", "t-strong", anchor) + t(tx, ty + 14, reveal ? c[1] : "", null, anchor);
    });
    fig.innerHTML = svg(W, H, s, "The cycle of boom, labor-saving investment, and crisis");
  }

  window.MARX_MOTION = [
    // =====================================================================
    {
      id: "primitive",
      title: "Primitive Accumulation",
      subtitle: "How capitalism began (pp. 231–234)",
      steps: [
        {
          title: "Not a story of thrift",
          body: [
            "Malthus, Say, Senior, Bastiat, and even Mill traced capital to the thrift of a frugal elite (p. 233). Marx compared that story to <b>original sin</b>: the diligent saved; the lazy squandered; hence the poverty of the many and the wealth of the few (p. 233).",
            "In actual history, he wrote, “conquest, enslavement, robbery, murder, briefly force, play the part” (p. 233). He called the real process <b>primitive accumulation</b>."
          ],
          questions: [
            pick("Primitive accumulation created which two classes?", ["A propertyless working class and a wealthy capitalist class", "Landlords and serfs", "Merchants and bankers", "Kings and nobles"], "A propertyless working class and a wealthy capitalist class", "Two sides of one process (p. 233).")
          ]
        },
        {
          title: "Making the working class",
          body: [
            "Feudal ties had guaranteed most laborers access to land. Seizing Church property, state lands, and common lands drove them off it, creating a “free” proletariat for town industries (pp. 233–234).",
            "With no jobs waiting, many became beggars and vagabonds, and harsh laws “whipped, branded, tortured” them into the discipline of wage labor (p. 234)."
          ],
          questions: [
            pick("Which was NOT a method of primitive accumulation in Marx’s list?", ["Savings from workers’ wages", "Robbery of common lands", "Fraudulent alienation of state domains", "Seizure of the Church’s property"], "Savings from workers’ wages", "p. 234.")
          ]
        },
        {
          title: "Making the great fortunes",
          body: [
            "Fortunes for industrial capital came from American gold and silver, the enslavement of native peoples, the looting of the East Indies, and the Atlantic slave trade (p. 234). This moved roughly through Spain, Portugal, Holland, France, and England, combining in England by the late 1600s with colonies, the national debt, modern taxation, and protectionism (p. 234)."
          ],
          questions: [
            pick("What role did the state play, according to Marx?", ["Its organized force sped up the transformation from feudalism to capitalism: “Force is the midwife of every old society pregnant with a new one”", "None; it stayed neutral", "It protected peasants’ land", "It blocked capitalism"], "Its organized force sped up the transformation from feudalism to capitalism: “Force is the midwife of every old society pregnant with a new one”", "p. 234."),
            pick("After capitalism was established, what replaced open force in maintaining capitalists’ power?", ["The laws of private property: “law and order”", "Religion only", "Nothing; their power faded", "Workers’ consent"], "The laws of private property: “law and order”", "The separation of workers from the means of production then reproduces itself (pp. 234–235).")
          ]
        }
      ],
      summary: [
        "Marx rejected the “frugal elite” origin story as a kind of original sin (p. 233).",
        "Enclosures and seizures created a propertyless proletariat; brutal laws disciplined it (pp. 233–234).",
        "Colonial plunder and the slave trade built the first great fortunes; state force was the “midwife” (p. 234)."
      ]
    },

    // =====================================================================
    {
      id: "concentration",
      title: "Accumulation and Concentration",
      subtitle: "Why capitalists can’t stand still (pp. 231–236)",
      steps: [
        {
          title: "Property turned around",
          body: [
            "In simple exchange, property seemed to rest on one’s own labor. Under capitalism it becomes the capitalist’s right to the <b>unpaid labor</b> of others, and the worker’s inability to own their own product (p. 232). Capital is a <b>social relation</b>, not just a collection of things (p. 232)."
          ],
          questions: [
            pick("Orthodox economists defined capital as produced means of production. What did Marx add?", ["Capital is a specific social relation that exists only when one class owns the means of production and another must sell labor power", "Capital is money only", "Capital is land", "Nothing; he agreed fully"], "Capital is a specific social relation that exists only when one class owns the means of production and another must sell labor power", "p. 232.")
          ]
        },
        {
          title: "The coercive law of competition",
          body: [
            "A capitalist’s status and power depend on the size of their capital. Competitors keep developing better methods, so each capitalist must keep accumulating or be driven to the wall (p. 235). Competition makes capitalism’s laws felt “as external coercive laws” (p. 235).",
            "Hunt draws four consequences: concentration, the falling rate of profit, crises, and increasing misery (p. 235)."
          ],
          questions: [
            pick("What two forces drive economic concentration?", ["Competition in which the strong crush or absorb the weak, and the rising minimum capital needed to stay competitive", "Government ownership and taxes", "Unions and strikes", "Falling wages and rising rents"], "Competition in which the strong crush or absorb the weak, and the rising minimum capital needed to stay competitive", "pp. 235–236."),
            pick("What happens to the gap between capitalists and the proletariat as concentration proceeds?", ["It continually widens", "It closes", "It stays the same", "It reverses"], "It continually widens", "p. 236.")
          ]
        }
      ],
      summary: [
        "Capital is a social relation: the right to appropriate others’ unpaid labor (p. 232).",
        "Competition forces constant accumulation (p. 235).",
        "Competition and rising scale concentrate capital in fewer hands (pp. 235–236)."
      ]
    },

    // =====================================================================
    {
      id: "crisis",
      title: "The Crisis Cycle",
      subtitle: "Reserve army, sectors, and depression (pp. 238–240)",
      steps: [
        {
          title: "The industrial reserve army",
          body: [
            "Marx rejected Malthus: “every special historic mode of production has its own special laws of population” (p. 238). Under capitalism, accumulation itself creates a surplus population, an <b>industrial reserve army</b> of the unemployed, “always ready for exploitation” (p. 239). Competition from the reserve army keeps wages near subsistence (p. 239)."
          ],
          questions: [
            pick("For Marx, what keeps wages near subsistence?", ["Competition from the industrial reserve army of the unemployed", "Workers having large families", "The wages fund", "Minimum-wage laws"], "Competition from the industrial reserve army of the unemployed", "Not Malthusian population growth (pp. 238–239).")
          ]
        },
        {
          title: "What happens next? (1)",
          body: ["Follow the chain one step at a time."],
          questions: [
            next("A boom sharply increases the demand for labor. What happens to the reserve army?", "It is quickly depleted", ["It grows", "It stays the same"], "p. 239."),
            next("With the reserve army depleted, what happens to wages?", "Capitalists must pay higher wages to get enough labor", ["Wages fall", "Wages are unaffected"], "p. 239."),
            next("How does each capitalist, taking wages as given, respond?", "Introduces labor-saving machinery so output rises with the same or fewer workers", ["Hires more workers at any price", "Shuts down permanently"], "p. 239.")
          ]
        },
        {
          title: "What happens next? (2)",
          body: ["The fix for high wages creates a new problem."],
          questions: [
            next("Workers displaced by the new machinery…", "Replenish the reserve army, holding wages down", ["Become capitalists", "Emigrate, raising wages"], "Technological unemployment “saved the day” (p. 239)."),
            next("Output grows but wages are restrained. What happens to consumer demand?", "It is limited, so capitalists can’t sell (realize) everything workers produced", ["It booms", "It is unaffected"], "Surplus value is created but can’t be realized (p. 239)."),
            next("Marx split the economy into a consumer-goods sector and a capital-goods sector. After the shift in income from wages to profits, the consumer-goods sector has…", "Excess capacity: too little demand for its products", ["Too little capacity", "Perfect balance"], "The sectors’ capacities no longer match the new distribution of income (pp. 239–240).")
          ]
        },
        {
          title: "What happens next? (3)",
          body: ["The downward spiral."],
          questions: [
            next("Consumer-goods capitalists with excess capacity will…", "Cancel plans to add capital, cutting demand for capital goods", ["Expand faster", "Raise wages"], "p. 240."),
            next("Capital-goods production falls. Then…", "Workers are fired, wages and consumer demand fall further, in a declining spiral", ["Wages rise", "Prices of everything rise"], "p. 240."),
            next("The end result?", "A general glut in both sectors: depression, and a refilled reserve army", ["Full employment", "Permanent boom"], "Unlike Say and Mill, Marx makes a general glut part of how capitalism works (p. 240)."),
            pick("For Marx, what originally causes the depression?", ["A structural imbalance between the sectors’ productive capacities and the distribution of income between wages and profits", "Simple underconsumption by lazy workers", "Bad harvests", "Government spending"], "A structural imbalance between the sectors’ productive capacities and the distribution of income between wages and profits", "Not a simple underconsumption theory (p. 240).")
          ]
        },
        {
          title: "The whole cycle",
          body: [
            "Marx described “a decennial cycle”: average activity, high-pressure production, crisis, and stagnation, driven by the forming and re-forming of the reserve army. It “occurs in no earlier period of human history” (p. 240)."
          ],
          figure: cycle,
          revealFigure: true,
          questions: [
            pick("Roughly how long did Marx say the industrial cycle lasted?", ["About ten years", "One year", "Fifty years", "It never repeats"], "About ten years", "A “decennial cycle,” interrupted by smaller oscillations (p. 240).")
          ]
        }
      ],
      summary: [
        "Accumulation creates an industrial reserve army that holds wages near subsistence (pp. 238–239).",
        "Booms drain it; labor-saving machinery refills it but restrains demand (p. 239).",
        "Sector imbalance → cut investment → layoffs → general glut → depression, roughly every ten years (pp. 239–240)."
      ]
    },

    // =====================================================================
    {
      id: "alienation",
      title: "Alienation and the Future",
      subtitle: "Increasing misery, revolution, and where Marx lands (pp. 240–244)",
      steps: [
        {
          title: "Alienation",
          body: [
            "Humans develop their senses and intellect through work (p. 240). Under capitalism, labor becomes a commodity, its product belongs to someone else, and the worker feels “at home when he is not working” (p. 241). Marx called this <b>alienation</b>: from one’s work, one’s environment, and fellow workers (p. 241)."
          ],
          questions: [
            pick("Why did Marx think work was less alienating under feudalism, despite exploitation?", ["Its exploitative relations were personal and paternalistic, so work was more than selling labor power", "Feudal workers were paid more", "There was no exploitation", "Feudal work was easier"], "Its exploitative relations were personal and paternalistic, so work was more than selling labor power", "Capitalism left “no other nexus between man and man than naked self-interest, than callous ‘cash payment’” (pp. 240–241).")
          ]
        },
        {
          title: "Increasing misery, not falling wages",
          body: [
            "Marx’s “law of the increasing misery” of the proletariat says that as capital accumulates, “the lot of the labourer, be his payment high or low, must grow worse” (p. 242)."
          ],
          questions: [
            pick("Did Marx predict that workers’ wages would steadily fall?", ["No: he expected wages could rise; the misery is growing alienation and degradation", "Yes, to zero", "Yes, until the revolution", "He never discussed wages"], "No: he expected wages could rise; the misery is growing alienation and degradation", "A rise in wages only loosens the “golden chain” (pp. 242–243)."),
            pick("How did Marx think capitalism would end?", ["A growing, organized working class would overthrow it: “The expropriators are expropriated”", "It would fade away peacefully", "Capitalists would choose socialism", "It would never end"], "A growing, organized working class would overthrow it: “The expropriators are expropriated”", "p. 243.")
          ]
        },
        {
          title: "Was Marx wrong?",
          body: [
            "Hunt argues that capitalism survived partly because repression channeled workers’ misery into apathy, despair, anxiety, and isolation rather than revolt (p. 243). Marx wasn’t a seer of exact timing, but his framework remains useful (p. 244).",
            "On the collapse of the Soviet bloc (1989–1991): Marx analyzed <i>capitalism</i>, so only events in capitalist economies could prove him wrong (p. 244)."
          ],
          questions: [
            pick("On the course question (does exchange harmonize interests or conceal a conflict?), where does Marx land?", ["Conceal a conflict: exchange looks free and equal, but surplus value is extracted in production", "Harmonize: exchange benefits everyone", "Both equally", "He didn’t address it"], "Conceal a conflict: exchange looks free and equal, but surplus value is extracted in production", "“Freedom, Equality, Property and Bentham” rule only the sphere of exchange (pp. 205–206, 213, 232)."),
            pick("Which feature of his argument, not his politics, puts him there?", ["The distinction between labor power (what the worker sells) and labor (what the worker performs)", "His dislike of Bastiat", "His years in London", "His friendship with Engels"], "The distinction between labor power (what the worker sells) and labor (what the worker performs)", "The gap between the two is the source of surplus value (pp. 215, 221).")
          ]
        }
      ],
      summary: [
        "Alienation: labor, its product, and one’s fellow workers become alien under capitalism (pp. 240–241).",
        "Increasing misery means degradation, not necessarily falling wages (pp. 242–243).",
        "Marx lands firmly on the conflict side, because of the labor vs. labor power distinction (pp. 213, 215, 221)."
      ]
    }
  ];
})();
