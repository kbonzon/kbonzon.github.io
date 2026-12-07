// Build 4, Game 2: Bastiat or Mill? A head-to-head comparison
// (Hunt & Lautzenheiser, Chapter 8, pp. 174–200). Step format is described in js/lab.js.
(function () {
  const { svg, t, line } = LAB.draw;
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const WHO = ["Bastiat", "Mill", "Both", "Neither"];
  const who = (statement, answer, explain) => pick("“" + statement + "”", WHO, answer, explain);

  // ---------- Harmony ↔ conflict spectrum ----------
  // Placements follow the textbook's own characterizations (pp. 174, 185–186, 191, 194).
  const SPOTS = [
    ["Bastiat", 0.04, -1, true],
    ["Say & Senior", 0.16, 1, false],
    ["Smith & Ricardo (both)", 0.5, 1, false],
    ["Mill", 0.64, -1, true],
    ["Thompson & Hodgskin", 0.9, 1, false]
  ];
  function spectrum(fig, reveal) {
    const W = 640, H = 200, L = 40, R = 40, Y = 100;
    const X = (p) => L + (W - L - R) * p;
    let s = '<defs><linearGradient id="hc" x1="0" x2="1"><stop offset="0" stop-color="var(--green)"/><stop offset="1" stop-color="var(--red)"/></linearGradient></defs>';
    s += '<rect x="' + L + '" y="' + (Y - 5) + '" width="' + (W - L - R) + '" height="10" rx="5" fill="url(#hc)"/>';
    s += t(L, Y + 70, "Social harmony", "t-strong", "start") + t(W - R, Y + 70, "Class conflict", "t-strong", "end");
    SPOTS.forEach((p) => {
      const x = X(p[1]);
      const y2 = Y + p[2] * 34;
      const hidden = p[3] && !reveal;
      s += line(x, Y, x, y2, "guide");
      s += '<circle cx="' + x + '" cy="' + Y + '" r="7" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/>';
      s += t(x, y2 + (p[2] < 0 ? -6 : 16), hidden ? "?" : p[0], p[3] ? "t-big" : null, p[1] < 0.1 ? "start" : p[1] > 0.85 ? "end" : "middle");
    });
    fig.innerHTML = svg(W, H, s, "Spectrum from social harmony to class conflict") +
      '<p class="caption">' + (reveal
        ? "Smith and Ricardo held both views at once (p. 174). Say and Senior chose harmony (p. 174). Bastiat completed that move (pp. 175, 185). Mill condemned the class system and sided with workers but sought reform, not revolution (pp. 191, 194–195). Thompson and Hodgskin took the labor side (p. 174)."
        : "Answer the questions to place Bastiat and Mill.") + "</p>";
  }

  window.DUEL_LESSONS = [
    // =====================================================================
    {
      id: "who",
      title: "Who Said It?",
      subtitle: "Sort twelve statements (pp. 176–197)",
      steps: [
        {
          title: "Property, exchange, and science",
          body: ["Choose who held each view. “Neither” means someone else in the chapter."],
          questions: [
            who("Exchange is political economy; it is society itself.", "Bastiat", "p. 178."),
            who("Exchange is not the fundamental law of distribution, any more than roads and carriages are the laws of motion.", "Mill", "pp. 186–187."),
            who("Property does not exist because there are laws, but laws exist because there is property.", "Bastiat", "p. 181."),
            who("Private property is a question of general expediency; when it is not expedient, it is unjust.", "Mill", "p. 186."),
            who("Property is theft.", "Neither", "Proudhon, the socialist Bastiat most despised (p. 176)."),
            who("Socialism proceeds like astrology and alchemy; political economy, like astronomy and chemistry.", "Bastiat", "p. 177.")
          ]
        },
        {
          title: "Pleasure, profit, and classes",
          body: ["Watch for the “both” answers."],
          questions: [
            who("It is better to be a Socrates dissatisfied than a fool satisfied.", "Mill", "Some pleasures are higher than others (p. 187)."),
            who("Profit is the reward for the capitalist’s sacrifice: thrift, abstinence, forbearing to consume.", "Both", "Bastiat: foresight, intelligence, thrift (p. 182). Mill: “the remuneration of abstinence” (p. 189)."),
            who("As capital increases, the workers’ share increases both relatively and absolutely.", "Bastiat", "His “axiom,” which the textbook shows rests on a logical error (p. 185)."),
            who("The division of the human race into two hereditary classes, employers and employed, cannot be permanently maintained.", "Mill", "p. 194."),
            who("A general glut is really an under-supply of money, and it is temporary.", "Mill", "His defense of Say’s law (p. 193)."),
            who("The person most interested is not always the best judge of the matter.", "Mill", "Where this holds, “the foundation of the laissez faire principle breaks down entirely” (p. 196).")
          ]
        }
      ],
      summary: [
        "Bastiat: exchange is everything; property is prior to law; socialism is imagination (pp. 177–178, 181).",
        "Mill: distribution is a human institution; property is expedient or unjust; pleasures can be ranked (pp. 186–187).",
        "Both: profit rewards the capitalist’s sacrifice (pp. 182, 189)."
      ]
    },

    // =====================================================================
    {
      id: "debate",
      title: "The Policy Debate",
      subtitle: "Same question, opposite answers (pp. 181–198)",
      steps: [
        {
          title: "Inheritance",
          body: ["Should the state limit how much a person can inherit?"],
          questions: [
            pick("Bastiat’s answer?", ["No: fathers naturally work for their children; banning bequests would paralyze “a full half of human effort”", "Yes: inherited fortunes are unearned", "Only for land", "He never addressed it"], "No: fathers naturally work for their children; banning bequests would paralyze “a full half of human effort”", "p. 183. The textbook notes he never looked at how the great fortunes actually began."),
            pick("Mill’s answer?", ["Yes: limit what anyone may acquire by gift, bequest, or inheritance, to restrain unearned fortunes", "No: inheritance is sacred", "Abolish all private property", "Only tax land"], "Yes: limit what anyone may acquire by gift, bequest, or inheritance, to restrain unearned fortunes", "His main reform for reducing extremes of wealth (p. 197).")
          ]
        },
        {
          title: "What is government for?",
          body: ["How far should government reach into the economy?"],
          questions: [
            pick("Bastiat’s answer?", ["Only “the maintenance of liberty, property, and individual rights”", "Everything that promotes the public good", "Planning production", "Running cooperatives"], "Only “the maintenance of liberty, property, and individual rights”", "He saw government as the main source of barriers to competition (p. 184)."),
            pick("Mill’s answer?", ["Laissez-faire as the general rule, but government’s ends are “as comprehensive as those of social union,” so it should step in for great goods", "Only protecting property", "Abolish government", "Government should own all capital"], "Laissez-faire as the general rule, but government’s ends are “as comprehensive as those of social union,” so it should step in for great goods", "p. 196.")
          ]
        },
        {
          title: "Monopoly",
          body: ["A few large firms, or one, control a trade and keep prices high."],
          questions: [
            pick("Bastiat’s view of where monopoly comes from?", ["Government barriers to free competition", "The natural working of the market", "Workers’ unions", "Foreign trade"], "Government barriers to free competition", "The textbook adds what he missed: officials can profit by selling monopoly protection to capitalists (p. 184)."),
            pick("Mill’s remedy for a practical monopoly that can’t be prevented?", ["Regulate it under reasonable conditions, or arrange for the public to capture its profits", "Leave it alone", "Break up all large firms", "Ban large capital"], "Regulate it under reasonable conditions, or arrange for the public to capture its profits", "pp. 197–198.")
          ]
        },
        {
          title: "Poverty and work",
          body: ["Most workers face long hours and a precarious subsistence. What should be done?"],
          questions: [
            pick("Bastiat’s position?", ["Suffering has a role in life; men’s interests are harmonious, so the answer is freedom", "Limit working hours by law", "Redistribute land", "Abolish wage labor"], "Suffering has a role in life; men’s interests are harmonious, so the answer is freedom", "p. 185."),
            pick("Which of these did Mill NOT support?", ["Abolishing private property right away", "National education for workers’ children", "Laws limiting hours and protecting children", "Protecting the right to form unions"], "Abolishing private property right away", "For now he wanted private property improved and its benefits shared, not overturned (pp. 195–197).")
          ]
        },
        {
          title: "Socialism",
          body: ["The French socialists were spreading their ideas. How did each man respond?"],
          questions: [
            pick("Bastiat on the socialists?", ["They imagine a society and then invent a human heart to fit it; they trust themselves over Providence", "They are partly right about inheritance", "Their cooperatives should be encouraged", "Communism would be morally superior"], "They imagine a society and then invent a human heart to fit it; they trust themselves over Providence", "p. 177."),
            pick("Mill on communism versus the capitalism of his day?", ["If the only choice were communism or present injustice, communism’s difficulties would be “dust in the balance,” but socialism is workable now only by an elite, so improve private property for now", "Communism is impossible and evil", "Revolution is needed immediately", "He never discussed it"], "If the only choice were communism or present injustice, communism’s difficulties would be “dust in the balance,” but socialism is workable now only by an elite, so improve private property for now", "He also encouraged voluntary cooperatives like Owen’s and Fourier’s (pp. 194–195).")
          ]
        }
      ],
      summary: [
        "Inheritance: Bastiat sacred, Mill taxable (pp. 183, 197).",
        "Government: Bastiat limited to liberty and property; Mill as broad as the public good (pp. 184, 196).",
        "Monopoly: Bastiat blames government; Mill regulates it (pp. 184, 197–198).",
        "Socialism: Bastiat mocks it; Mill finds it morally preferable in principle but premature (pp. 177, 194–195)."
      ]
    },

    // =====================================================================
    {
      id: "land",
      title: "Where Each Lands",
      subtitle: "Critiques, consistency, and the course question (pp. 180–200)",
      steps: [
        {
          title: "Match the critique",
          body: ["The textbook criticizes both men. Decide who each critique targets."],
          questions: [
            pick("Mistakes a falling rate of profit for a falling share of output.", ["Bastiat", "Mill"], "Bastiat", "p. 185."),
            pick("Asserts that rent pays only for improvements, without any theory, while peasants do the improving.", ["Bastiat", "Mill"], "Bastiat", "p. 183."),
            pick("Calls owning money a painful “service,” though no pain is visible.", ["Bastiat", "Mill"], "Bastiat", "p. 180."),
            pick("Says reforms can be funded from surplus capital with nowhere to go, yet still claims profit is needed to induce saving.", ["Bastiat", "Mill"], "Mill", "The textbook reads this as a clue to his class orientation (p. 197)."),
            pick("Describes recurring crises in detail, then defends Say’s law anyway.", ["Bastiat", "Mill"], "Mill", "p. 193."),
            pick("Hopes for public-spirited politicians in a system where money is power.", ["Bastiat", "Mill"], "Mill", "For a non-utilitarian, an improbability rather than an impossibility (p. 199).")
          ]
        },
        {
          title: "Why consistency cuts against reform",
          body: [
            "The textbook argues that a <i>consistent</i> utilitarian can’t justify reform. Utilitarianism can only say a change is better when it is <b>unanimous</b>, since pleasures can’t be compared across people. One misanthrope who enjoys others’ pain breaks it (p. 198).",
            "And if everyone, politicians included, acts only from self-interest, politicians will serve whoever pays them (p. 199)."
          ],
          questions: [
            pick("Why could Mill still hope for reform?", ["He had rejected the two core utilitarian axioms, so benevolent politicians were improbable but not impossible", "He was a consistent utilitarian", "He believed in revolution", "Bastiat agreed with him"], "He had rejected the two core utilitarian axioms, so benevolent politicians were improbable but not impossible", "p. 199."),
            pick("When did Mill think the interests of rich and poor would generally be the same?", ["When the rich are content with being rich and claim no political privileges", "Never", "Under communism only", "When wages are at subsistence"], "When the rich are content with being rich and claim no political privileges", "The textbook adds that the rich have seldom been content (p. 200).")
          ]
        },
        {
          title: "The course question",
          body: [
            "Does market exchange harmonize our interests, or conceal a conflict between them? Place both men, then compare them with earlier writers."
          ],
          figure: spectrum,
          revealFigure: true,
          questions: [
            pick("Where does Bastiat land, and what feature of his argument puts him there?", ["Harmony: he reduces economics to voluntary exchange, which benefits both parties once the distribution of property is taken as given", "Conflict: he sides with workers", "In the middle: he mixes both theories", "Nowhere: he didn’t write about it"], "Harmony: he reduces economics to voluntary exchange, which benefits both parties once the distribution of property is taken as given", "pp. 177–178, 185."),
            pick("Where does Mill land, and why?", ["Toward conflict: distribution is a human institution and the class system is unjust and impermanent, but he seeks gradual reform", "Pure harmony, like Bastiat", "Pure conflict: he called for revolution", "He accepted Bastiat’s harmony"], "Toward conflict: distribution is a human institution and the class system is unjust and impermanent, but he seeks gradual reform", "pp. 186, 191, 194–195.")
          ]
        }
      ],
      summary: [
        "Bastiat’s errors (shares, rent, painful services) all lean the same way: toward defending property (pp. 180, 183, 185).",
        "Mill’s inconsistencies come from trying to hold both perspectives at once (pp. 186, 193, 197).",
        "A consistent utilitarian needs unanimity, which rules out reform; Mill could hope for reform only because he wasn’t consistent (pp. 198–199).",
        "Harmony ↔ conflict: Bastiat at the harmony end; Mill closer to the conflict side, but a reformer (pp. 185–186, 194–195)."
      ]
    }
  ];
})();
