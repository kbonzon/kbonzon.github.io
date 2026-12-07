// Build 6, Game 1: The triumph of utilitarianism (Hunt & Lautzenheiser, Chapter 10).
// Who the marginalists were, what they took from Bentham, and what they did with it.
// Step format is described in js/lab.js.
(function () {
  const { svg, t, line } = LAB.draw;
  const OUT = ' <span class="src-out">outside textbook</span>';
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const year = (prompt, answer, explain) => ({ prompt, answer, tol: 0, hint: "Type the four-digit year.", explain });
  const V = ["Kept it", "Extended it", "Changed it", "Rejected it"];
  const verdict = (prompt, answer, explain) => ({ type: "choice", prompt, options: V, answer: V.indexOf(answer), keepOrder: true, explain });
  const WHO = ["Jevons", "Menger", "Walras"];
  const who = (prompt, answer, explain) => ({ type: "choice", prompt, options: WHO, answer: WHO.indexOf(answer), keepOrder: true, explain });

  // [year, label, inTextbook, lane, anchor?]: negative lanes sit above the axis, positive below.
  const EVENTS = [
    [1834, "Walras born", false, 2],
    [1835, "Jevons born", true, -1],
    [1840, "Menger born", true, 1],
    [1860, "Jevons’s “true Theory” letter", true, 3],
    [1871, "Jevons & Menger publish", true, -1, "end"],
    [1873, "Long Depression begins", true, -3, "end"],
    [1874, "Walras’s Elements", true, -2, "start"],
    [1882, "Jevons dies", true, 2],
    [1910, "Walras dies", false, 1],
    [1921, "Menger dies", true, -1]
  ];
  function timeline(fig, reveal) {
    const W = 640, H = 330, L = 30, R = 30, Y = 140;
    const X = (y) => L + ((W - L - R) * (y - 1830)) / (1925 - 1830);
    let s = line(L, Y, W - R, Y, "ax");
    [1840, 1860, 1880, 1900, 1920].forEach((y) => (s += line(X(y), Y - 4, X(y), Y + 4, "ax") + t(X(y), Y + 20, y)));
    EVENTS.forEach((e) => {
      const lane = e[3];
      const up = lane < 0;
      const y2 = up ? Y - 30 - (-lane - 1) * 44 : Y + 40 + (lane - 1) * 44;
      const x = X(e[0]);
      s += line(x, up ? Y : Y + 26, x, y2 + (up ? 22 : -16), "guide");
      s += '<circle cx="' + x + '" cy="' + Y + '" r="5" fill="' + (e[2] ? "var(--green-deep)" : "var(--yellow)") + '"/>';
      const anchor = e[4] || (x < 130 ? "start" : x > 510 ? "end" : "middle");
      s += t(x, y2, reveal ? e[0] : "?", "t-big", anchor);
      s += t(x, y2 + 17, e[1], null, anchor);
    });
    fig.innerHTML = svg(W, H, s, "Timeline of the three marginalists") +
      LAB.charts.legend([["var(--green-deep)", "In Hunt (pp. 247–256)"], ["var(--yellow)", "Outside the textbook: verify"]]);
  }

  window.MARG_TRIUMPH = [
    // =====================================================================
    {
      id: "setting",
      title: "1871–1874: Three Books, One Idea",
      subtitle: "Dates, setting, and the “marginalist revolution” (pp. 247–250, 256)",
      steps: [
        {
          title: "The dates",
          body: [
            "<b>William Stanley Jevons</b> (1835–1882) wrote on everything from meteorology to logic (p. 250). In an <b>1860</b> letter to his brother he claimed to have found “the true Theory of Economy” (p. 250).",
            "<b>Carl Menger</b> (1840–1921) wrote on theory and on method (p. 256).",
            "Their books came out almost together: Jevons’s <em>Theory of Political Economy</em> and Menger’s <em>Principles of Economics</em> in <b>1871</b>, and Léon Walras’s <em>Elements of Pure Economics</em> three years later, in <b>1874</b> (p. 249). The three worked <b>independently</b> (p. 249).",
            "Hunt does not give Walras’s birth and death years. They are usually given as 1834–1910." + OUT
          ],
          figure: timeline,
          revealFigure: true,
          questions: [
            year("In what year did both Jevons’s and Menger’s books appear?", 1871, "p. 249."),
            year("In what year was Walras’s Elements published?", 1874, "Three years after Jevons and Menger (p. 249)."),
            year("In what year was Jevons born?", 1835, "He died in 1882 (p. 250)."),
            year("In what year did Menger die?", 1921, "He was born in 1840 (p. 256)."),
            year("In what year did the Long Depression in Europe begin?", 1873, "p. 247.")
          ]
        },
        {
          title: "The world they wrote in",
          body: [
            "From the mid-1840s to 1873, Europe and the U.S. industrialized fast, and capital became more and more <b>concentrated</b>: ruinous competition knocked out small firms, and big rivals formed cartels, trusts, and mergers (p. 247).",
            "By the 1870s, a few hundred to a thousand giant corporations dominated industry, finance, transport, and marketing (p. 247). Inside each one, social relations were <b>hierarchical and planned</b>; between them, the blind market still ruled (p. 248).",
            "You might expect economists to drop Smith’s picture of many small firms. Instead, at exactly this moment, three famous books <b>revived</b> the individualist, utilitarian view of Say, Senior, and Bastiat (pp. 248–249)."
          ],
          questions: [
            pick("What irony does Hunt point to?", ["Economic theory returned to a small-firm, harmonious market picture just as corporations were concentrating power", "Economists started to study corporations closely", "The labor theory of value won out in the 1870s", "Industrialization slowed down after 1840"], "Economic theory returned to a small-firm, harmonious market picture just as corporations were concentrating power", "pp. 248–249."),
            pick("Inside the new giant corporations, how were activities coordinated?", ["By hierarchy and rational planning from the top", "By the invisible hand", "By worker councils", "By government"], "By hierarchy and rational planning from the top", "Cost accounting, quality control, scientific management (p. 248).")
          ]
        },
        {
          title: "Revolution, or new clothes?",
          body: [
            "Each of the three solved the <b>water–diamond paradox</b> that had led Smith to say utility and exchange value were unrelated, something Say, Senior, and Bastiat had claimed but never shown (p. 249).",
            "Later conservative economists called this a “revolution” and treated the 1870s as the line between old classical economics and modern “scientific” neoclassical economics (p. 249).",
            "Hunt disagrees. Marginalism changed the <b>form</b> of utilitarian economics, putting it into differential calculus, but not its <b>content</b> (p. 249). The only truly significant addition was <b>Walras’s general equilibrium</b> (p. 250)."
          ],
          questions: [
            pick("For Hunt, what did marginalism really change?", ["The form of utilitarian economics (calculus), not its content", "Its content: it dropped utilitarianism", "Nothing at all", "It adopted the labor theory of value"], "The form of utilitarian economics (calculus), not its content", "p. 249."),
            pick("Which contribution does Hunt call a truly significant addition to the utilitarian tradition?", ["Walras’s general equilibrium theory", "Jevons’s capital theory", "Menger’s theory of property", "Jevons’s letter of 1860"], "Walras’s general equilibrium theory", "The Physiocrats and Say had only sketchy versions (p. 250)."),
            pick("Hunt compares the marginalists’ fix of utility price theory to…", ["Later theorists’ solutions to Marx’s transformation problem: a correction, not a watershed", "Newton’s laws", "Smith’s invisible hand", "Ricardo’s theory of rent"], "Later theorists’ solutions to Marx’s transformation problem: a correction, not a watershed", "p. 250.")
          ]
        }
      ],
      summary: [
        "Jevons (1835–1882) and Menger (1840–1921) published in 1871; Walras in 1874; all independently (pp. 249–250, 256).",
        "They wrote as corporate concentration grew, yet revived the small-firm, utilitarian harmony view (pp. 247–249).",
        "Hunt: marginalism changed utilitarianism’s form, not its content; only Walras’s general equilibrium was truly new (pp. 249–250)."
      ]
    },

    // =====================================================================
    {
      id: "jevons",
      title: "Jevons: Bentham with Calculus",
      subtitle: "Pleasure, pain, and the end of class conflict (pp. 250–256)",
      steps: [
        {
          title: "A calculus of pleasure and pain",
          body: [
            "Jevons said Bentham’s ideas were “the starting point” of his theory, and he treated economics as “a calculus of pleasure and pain” (p. 250). His ultimate truth: <b>value depends entirely upon utility</b> (p. 250).",
            "By “value” he meant only <b>exchange value, or price</b>: a ratio of exchange, not something inside the thing (p. 250). So he studied only the sphere of circulation, the market (p. 251).",
            "In Jevons’s economics, people have just two traits: they get utility from consuming, and they are rational, calculating maximizers (p. 251). The problem of economics is “to maximize pleasure” (p. 251)."
          ],
          questions: [
            pick("Whose ideas did Jevons call the starting point of his theory?", ["Bentham’s", "Ricardo’s", "Smith’s", "Marx’s"], "Bentham’s", "p. 250."),
            pick("What did Jevons mean by “value”?", ["Only exchange value, or price: a ratio of exchange", "Labor embodied in a good", "A property inside the object", "Total utility"], "Only exchange value, or price: a ratio of exchange", "He rejected the labor theorists’ definition (p. 250)."),
            pick("Hunt says Jevons’s two traits make all people look equal. Why?", ["Seen only as consumers and maximizers in the market, differences of power and class disappear", "Jevons believed in equal incomes", "Jevons studied only workers", "Jevons used interpersonal comparisons"], "Seen only as consumers and maximizers in the market, differences of power and class disappear", "“An abstract, implicit equality” (p. 251).")
          ]
        },
        {
          title: "No class conflict, just brothers",
          body: [
            "Jevons called the conflict of labor with capital “a delusion” and said economists should regard all men as brothers (p. 253). Each laborer, landowner, and capitalist brings a part to the common stock and bargains for a share (p. 253).",
            "His capital theory aimed to refute <b>Ricardo’s</b> claim that profits and wages move inversely (p. 254). The capitalist “sustains labour” before output arrives and bears the risk; competition gives workers their “legitimate share” (p. 254).",
            "So the trade unionist should stop fighting his “true ally,” the wealthy employer, a kind of <b>trustee</b> holding capital for others’ good (p. 254). Economics, Jevons said, is also “the science of capitalization” (p. 255)."
          ],
          questions: [
            pick("Which Ricardian conclusion did Jevons’s capital theory try to refute?", ["That the rate of profit varies inversely with wages", "That rent comes from differences in land", "That trade benefits both countries", "That population presses on food"], "That the rate of profit varies inversely with wages", "Jevons called it “radically fallacious” (p. 254)."),
            pick("How did Jevons describe the wealthy capitalist?", ["As a trustee holding capital for the good of others, the worker’s true ally", "As an exploiter", "As an idle rentier", "As unnecessary to production"], "As a trustee holding capital for the good of others, the worker’s true ally", "p. 254."),
            pick("Jevons extended Bastiat’s “economics is exchange” to say economics is also…", ["The science of capitalization", "The science of labor", "The science of the state", "The science of history"], "The science of capitalization", "p. 255.")
          ]
        },
        {
          title: "Heroes and villains",
          body: [
            "Jevons’s scorn fell mainly on <b>Ricardo</b>, “able but wrong-headed,” who had shunted economics “on to a wrong line,” and on Ricardo’s admirer <b>John Stuart Mill</b> (p. 255).",
            "He praised <b>Malthus</b> and <b>Senior</b> for a better grasp of the truth, said <b>Say</b> had correctly defined utility, and admired <b>Bastiat’s</b> <em>Harmonies</em> (p. 255). He called Malthus “one of the most humane and excellent of men” (p. 255).",
            "Hunt answers with Malthus’s own passage on “nature’s mighty feast,” which has no place for the poor man, and wonders what it would take for Jevons to call someone inhumane (p. 255)."
          ],
          questions: [
            pick("Which pair did Jevons call able but “wrong-headed”?", ["Ricardo and Mill", "Say and Senior", "Malthus and Bastiat", "Smith and Bentham"], "Ricardo and Mill", "p. 255."),
            pick("Which four economists did Jevons praise?", ["Malthus, Say, Senior, and Bastiat", "Ricardo, Mill, Marx, and Smith", "Smith, Ricardo, Senior, and Say", "Thompson, Hodgskin, Mill, and Marx"], "Malthus, Say, Senior, and Bastiat", "The same utility-side writers you met in Builds 3 and 4 (p. 255)."),
            pick("Jevons insisted all scientific economists must be…", ["Mathematical", "Historical", "Moral philosophers", "Socialists"], "Mathematical", "“so far as they are scientific at all” (p. 252).")
          ]
        }
      ],
      summary: [
        "Jevons built on Bentham: value depends entirely on utility, and value means only price (p. 250).",
        "He called the labor–capital conflict a delusion and the capitalist a trustee for workers (pp. 253–254).",
        "He attacked Ricardo and Mill and praised Malthus, Say, Senior, and Bastiat (p. 255)."
      ]
    },

    // =====================================================================
    {
      id: "menger",
      title: "Menger: Property, Method, and “Value-Free” Science",
      subtitle: "The Methodenstreit and the defense of property (pp. 256, 261–264)",
      steps: [
        {
          title: "Words, not equations",
          body: [
            "Unlike Jevons and Walras, Menger <b>rejected mathematical equations</b> and argued in words with numerical examples (pp. 250, 256).",
            "On property, he said an individual’s property is “a direct reflection of his needs,” and that property, like economizing itself, arises because goods are scarcer than people’s requirements: “not an arbitrary invention” (p. 261).",
            "So rent and interest needed no justification. Their prices are necessary results of the economic situation; asking whether they are moral is “one of the strangest questions” (p. 261)."
          ],
          questions: [
            pick("How did Menger express his economic theory?", ["In words, with numerical examples; he disliked mathematics", "In differential calculus", "In systems of simultaneous equations", "In historical case studies only"], "In words, with numerical examples; he disliked mathematics", "pp. 250, 256."),
            pick("Why did Menger feel no need to justify rent and interest?", ["He saw them as necessary, inevitable results of scarcity and property, so morality didn’t apply", "He thought they were immoral", "He thought capitalists abstained painfully", "He wanted them abolished"], "He saw them as necessary, inevitable results of scarcity and property, so morality didn’t apply", "He didn’t use Senior’s abstinence argument either (p. 261).")
          ]
        },
        {
          title: "The Methodenstreit",
          body: [
            "Menger was a leading voice in the German-language “battle over method,” the <b>Methodenstreit</b> (p. 261). Hunt picks out two of his claims (p. 262).",
            "<b>1. Pure science is value free.</b> Values divide people; if scientists purge them, they can reach universal agreement (p. 262). Hunt: this repeats <b>Senior’s</b> claim, and Menger, like Senior, honored it “only in the breach” (p. 262).",
            "<b>2. Only individual economies can be understood scientifically</b>, never classes or nations (p. 262). So there is no “national interest” or total national pleasure for reformers to raise (pp. 262–263). Hunt grants that Menger saw something real: utilitarian reform clashes with utilitarian individualism (p. 263)."
          ],
          questions: [
            pick("Menger’s value-free claim repeated the methodology of…", ["Nassau Senior", "Jeremy Bentham", "Karl Marx", "Adam Smith"], "Nassau Senior", "p. 262."),
            pick("Why did Menger dislike the phrase “national interest”?", ["He held that only individual households and firms are real economies, so a nation has no interests of its own", "He was a nationalist", "He thought nations should plan", "He wanted a world government"], "He held that only individual households and firms are real economies, so a nation has no interests of its own", "pp. 262–263.")
          ]
        },
        {
          title: "“Subconscious wisdom”",
          body: [
            "Menger called the national economy “an organism of economies” and praised the <b>historical school of jurists</b>, who saw laws and institutions as an organic growth whose “subconscious wisdom” stands above “meddlesome human wisdom” (p. 263).",
            "He regretted that no historical school of <i>economists</i> had arisen to defend existing interests against reform and especially against <b>socialism</b> (p. 263).",
            "On inequality he wrote that it may seem deplorable that owners of capital or land earn more than the hardest-working laborer, “yet the cause of this is not immoral” (p. 264). Hunt: saying something is <i>not</i> immoral is just as much an ethical judgment (p. 264)."
          ],
          questions: [
            pick("What is Hunt’s main charge against Menger’s “value-free” science?", ["It ends by placing existing property and income distribution beyond moral dispute, which is itself a value judgment", "It used too much math", "It ignored individuals", "It favored socialism"], "It ends by placing existing property and income distribution beyond moral dispute, which is itself a value judgment", "pp. 262–264."),
            pick("Which group did Menger praise?", ["The historical school of jurists", "The German historical school of economists", "The socialists", "The Ricardians"], "The historical school of jurists", "He attacked the historical economists (p. 263).")
          ]
        }
      ],
      summary: [
        "Menger argued in words, not math; he saw property as a direct reflection of needs (pp. 256, 261).",
        "Methodenstreit: science is value free (Senior’s claim again), and only individual economies can be studied (p. 262).",
        "His organic view of institutions led him to defend existing interests against reform and socialism (pp. 263–264)."
      ]
    },

    // =====================================================================
    {
      id: "walras",
      title: "Walras: Bastiat’s Thesis, Restated",
      subtitle: "Pure science in the service of laissez-faire (pp. 264, 266, 274–276)",
      steps: [
        {
          title: "Rareté and rightful property",
          body: [
            "Walras developed diminishing marginal utility on his own, calling it <b>rareté</b> (p. 264). His lasting contribution, general equilibrium, is Game 3.",
            "He called property “appropriation in conformity with justice” and said he would show why existing property rights were just, but he never did; he simply kept asserting it (p. 266)."
          ],
          questions: [
            pick("What was Walras’s word for marginal utility?", ["Rareté", "Final degree of utility", "Importance of satisfaction", "Use value"], "Rareté", "“Final degree of utility” is Jevons’s term (pp. 251, 264)."),
            pick("How did Walras handle the justice of existing property?", ["He asserted it repeatedly but never showed it", "He proved it mathematically", "He rejected it", "He left property out of his theory"], "He asserted it repeatedly but never showed it", "p. 266.")
          ]
        },
        {
          title: "Science, “indifferent to consequences”",
          body: [
            "In his first chapter Walras declared that science pursues truth with “complete indifference to consequences” (p. 274). On the very next page he praised free enterprise and free trade over guilds and price fixing (pp. 274–275).",
            "He complained that earlier economists had used laissez-faire arguments as “weapons against the socialists” without proving them (p. 275). He took up <b>Bastiat’s</b> side against <b>Proudhon</b>: Bastiat argued justice and material well-being harmonize; Walras would defend that thesis “in a different way” (p. 275).",
            "Some version of the statement that free competition gives everyone “the greatest possible satisfaction of their wants” appears at least twenty times in the <em>Elements</em> (pp. 275–276)."
          ],
          questions: [
            pick("In the 1848 debate, which side did Walras set out to defend?", ["Bastiat: justice and material well-being harmonize", "Proudhon: justice and well-being conflict", "Neither side", "Marx"], "Bastiat: justice and material well-being harmonize", "p. 275."),
            pick("What was Walras’s complaint about earlier free-trade economists?", ["They used laissez-faire as a weapon against socialists without properly proving it", "They were too socialist", "They used too much math", "They ignored exchange"], "They used laissez-faire as a weapon against socialists without properly proving it", "p. 275.")
          ]
        }
      ],
      summary: [
        "Walras’s rareté = marginal utility; he asserted, never showed, that property is just (pp. 264, 266).",
        "He claimed value-free science, then immediately praised free enterprise (pp. 274–275).",
        "He set out to prove Bastiat’s harmony thesis against Proudhon (p. 275)."
      ]
    },

    // =====================================================================
    {
      id: "family",
      title: "The Bentham Family Tree",
      subtitle: "What the marginalists kept, extended, changed, or rejected",
      steps: [
        {
          title: "From Bentham and his heirs",
          body: [
            "For each earlier idea, decide what the marginalist named did with it: <b>kept</b> it as it was, <b>extended</b> it to new ground, <b>changed</b> its form or meaning, or <b>rejected</b> it.",
            "Remember Hunt’s headline: marginalism changed utilitarianism’s <i>form</i> but kept its <i>content</i> (p. 249)."
          ],
          questions: [
            verdict("Bentham: human action is a calculus of pleasure and pain. → <b>Jevons</b>", "Kept it", "Jevons treated economy “as a calculus of pleasure and pain,” starting from Bentham (p. 250)."),
            verdict("Bentham: since the marginal utility of wealth diminishes, more equal distribution raises total happiness. → <b>Jevons</b>", "Rejected it", "Jevons refused to compare feelings between minds, so the egalitarian conclusion falls away (p. 253). Game 2, lesson 5 works through this."),
            verdict("Say, Senior, Bastiat: utility determines exchange value (but they couldn’t show how). → <b>Jevons, Menger, Walras</b>", "Changed it", "They gave it a new, consistent form: diminishing marginal utility (pp. 249, 251)."),
            verdict("Bastiat: political economy is exchange. → <b>Jevons</b>", "Extended it", "Economics is also “the science of capitalization” (p. 255)."),
            verdict("Bastiat: political economy is exchange. → <b>Walras</b>", "Kept it", "Hunt says Walras came to “an identical conclusion,” with a far more elaborate theory (p. 274)."),
            verdict("Senior: economics is a value-free science. → <b>Menger</b>", "Kept it", "“A repetition of Nassau Senior’s methodological assertion” (p. 262)."),
            verdict("Utilitarian reformers: policy should raise the total pleasure of the nation. → <b>Menger</b>", "Rejected it", "He denied there could be such a thing as total national pleasure (p. 263)."),
            verdict("Ricardo: profits rise only when wages fall. → <b>Jevons</b>", "Rejected it", "“Radically fallacious” (p. 254).")
          ]
        },
        {
          title: "Pushpin, poetry, and poison",
          body: [
            "Bentham said that, quantity of pleasure being equal, pushpin (a children’s game) is as good as poetry (p. 276). Utilitarianism doesn’t judge <i>what</i> people want, only how much.",
            "Walras made the same point about a drug: whether a doctor wants it to cure a patient or a murderer wants it to kill his family is “totally irrelevant” to economics; it may even be <i>more</i> useful in the second case (p. 276).",
            "Hunt’s conclusion: by this logic total satisfaction might be maximized by giving the drug to the murderer, or milk to a rich person’s beauty bath instead of a starving baby (p. 276). Utilitarianism has no higher standard for judging desires themselves (p. 267)."
          ],
          questions: [
            pick("Walras’s drug example is the counterpart of which Bentham statement?", ["Quantity of pleasure being equal, pushpin is as good as poetry", "The greatest happiness of the greatest number", "Every man is the best judge of his own interest", "Nature has placed mankind under pain and pleasure"], "Quantity of pleasure being equal, pushpin is as good as poetry", "p. 276."),
            pick("What does Hunt think the drug example reveals?", ["Utilitarianism can’t tell good desires from bad ones, so “maximum utility” can mean a terrible outcome", "Walras was a doctor", "Markets always allocate drugs well", "Utility can be measured exactly"], "Utilitarianism can’t tell good desires from bad ones, so “maximum utility” can mean a terrible outcome", "The “germ of a devastating moral critique” in Walras’s own writing (p. 276).")
          ]
        }
      ],
      summary: [
        "Kept: Bentham’s pleasure–pain calculus, Senior’s value-free claim, Bastiat’s focus on exchange (pp. 250, 262, 274).",
        "Changed: utility theory of value, now consistent through marginal utility (pp. 249, 251).",
        "Rejected: Bentham’s egalitarianism and the idea of total national pleasure (pp. 253, 263).",
        "Walras’s drug example mirrors Bentham’s pushpin: utilitarianism can’t judge desires (p. 276)."
      ]
    },

    // =====================================================================
    {
      id: "whosaid",
      title: "Who Said It?",
      subtitle: "Jevons, Menger, or Walras, plus the course question",
      steps: [
        {
          title: "Match the idea to the thinker",
          body: ["Each idea comes from one of the three. Page numbers appear after you answer."],
          questions: [
            who("“Every mind is inscrutable to every other mind”: no comparing feelings between people.", "Jevons", "p. 253."),
            who("Goods of “first order” and “higher order.”", "Menger", "p. 259."),
            who("A “crier” announces prices until supply equals demand everywhere.", "Walras", "p. 270."),
            who("The capitalist is the worker’s trustee and true ally.", "Jevons", "p. 254."),
            who("A national economy is “an organism of economies.”", "Menger", "p. 263."),
            who("In equilibrium, entrepreneurs make neither profit nor loss.", "Walras", "p. 274."),
            who("Rareté.", "Walras", "p. 264."),
            who("Expressed his theory without mathematics.", "Menger", "p. 256."),
            who("Ricardo shunted economics “on to a wrong line.”", "Jevons", "p. 255."),
            who("Derived the law of demand from diminishing marginal utility.", "Menger", "p. 259.")
          ]
        },
        {
          title: "Harmony or concealed conflict?",
          body: [
            "The course question: <b>does market exchange harmonize interests or conceal conflict?</b>",
            "All three marginalists answer <b>harmony</b>: voluntary exchange benefits both sides, so free exchange maximizes utility (pp. 253, 275–276).",
            "Hunt’s reply: they get there by looking only at the <b>sphere of circulation</b>, where everyone appears as an equal exchanger, and by taking the existing distribution of property as given and just (pp. 251, 266, 273). He adds that the rational, calculating maximizer describes one person well: the functionless owner of a broad portfolio of assets, not most workers (pp. 277–278)."
          ],
          questions: [
            pick("How do the marginalists answer the course question?", ["Exchange harmonizes interests: free exchange maximizes everyone’s utility", "Exchange conceals class conflict", "Exchange is irrelevant", "It depends on the industry"], "Exchange harmonizes interests: free exchange maximizes everyone’s utility", "pp. 253, 275–276."),
            pick("Which person does Hunt say neoclassical marginalism describes best?", ["The functionless owner of a portfolio of stocks, bonds, and land, always adjusting at the margin", "The typical factory worker", "The small craftsman", "The corporate manager"], "The functionless owner of a portfolio of stocks, bonds, and land, always adjusting at the margin", "Most working-class buying is habitual, not calculated (pp. 277–278)."),
            pick("Why, for Hunt, did the utility perspective come to serve all owners of capital after the 1870s?", ["As corporations grew, owners of industrial capital became passive owners like landlords, needing a theory that blessed ownership and exchange", "Because workers adopted it", "Because Marx endorsed it", "Because it used calculus"], "As corporations grew, owners of industrial capital became passive owners like landlords, needing a theory that blessed ownership and exchange", "pp. 276–277.")
          ]
        }
      ],
      summary: [
        "Jevons: no interpersonal comparison, capitalist as trustee, anti-Ricardo (pp. 253–255).",
        "Menger: goods of higher order, organic institutions, no math, law of demand (pp. 256, 259, 263).",
        "Walras: rareté, the crier, zero profit in equilibrium (pp. 264, 270, 274).",
        "Marginalists: exchange harmonizes. Hunt: they hide conflict by staying in circulation and taking property as given (pp. 251, 266, 273, 277–278)."
      ]
    }
  ];
})();
