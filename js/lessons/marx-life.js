// Build 5, Game 1: Marx's life and works (Hunt & Lautzenheiser, Chapter 9).
// Dates in Hunt (p. 202) carry page numbers. Dates from outside the textbook are
// flagged with OUT so they can be checked against a second source.
(function () {
  const { svg, t, line } = LAB.draw;
  const OUT = ' <span class="src-out">outside textbook</span>';
  const pick = (prompt, options, answer, explain) => ({ type: "choice", prompt, options, answer: options.indexOf(answer), explain });
  const year = (prompt, answer, explain) => ({ prompt, answer, tol: 0, hint: "Type the four-digit year.", explain });

  // [year, label, inTextbook, lane]: negative lanes sit above the axis, positive below.
  const EVENTS = [
    [1818, "Born", true, -1],
    [1844, "Partnership with Engels", false, 1],
    [1848, "Communist Manifesto", false, -1],
    [1849, "Settles in London", false, 2],
    [1857, "Grundrisse (1857–58)", true, -2],
    [1864, "First International", false, 1],
    [1867, "Capital, vol. 1", true, -1],
    [1883, "Dies", true, 1],
    [1885, "Capital, vol. 2 (Engels)", true, -3],
    [1894, "Capital, vol. 3 (Engels)", true, 2]
  ];
  function timeline(fig, reveal) {
    const W = 640, H = 300, L = 30, R = 30, Y = 150;
    const X = (y) => L + ((W - L - R) * (y - 1815)) / (1897 - 1815);
    let s = line(L, Y, W - R, Y, "ax");
    [1820, 1840, 1860, 1880].forEach((y) => (s += line(X(y), Y - 4, X(y), Y + 4, "ax") + t(X(y), Y + 20, y)));
    EVENTS.forEach((e) => {
      const lane = e[3];
      const up = lane < 0;
      const y2 = up ? Y - 30 - (-lane - 1) * 44 : Y + 40 + (lane - 1) * 44;
      const x = X(e[0]);
      s += line(x, Y, x, y2 + (up ? 22 : -16), "guide");
      s += '<circle cx="' + x + '" cy="' + Y + '" r="5" fill="' + (e[2] ? "var(--green-deep)" : "var(--yellow)") + '"/>';
      const anchor = x < 120 ? "start" : x > 520 ? "end" : "middle";
      s += t(x, y2, reveal ? e[0] : "?", "t-big", anchor);
      s += t(x, y2 + 17, e[1], null, anchor);
    });
    fig.innerHTML = svg(W, H, s, "Timeline of Marx's life and works") +
      LAB.charts.legend([["var(--green-deep)", "In Hunt (p. 202)"], ["var(--yellow)", "Outside the textbook: verify"]]);
  }

  window.MARX_LIFE = [
    // =====================================================================
    {
      id: "dates",
      title: "Key Dates",
      subtitle: "Life and publications",
      steps: [
        {
          title: "What the textbook tells you",
          body: [
            "Karl Marx lived from <b>1818 to 1883</b> (p. 202). His analysis of capitalism is most fully developed in <em>Capital</em>, in three volumes (p. 202).",
            "Only <b>volume 1</b> appeared in his lifetime, in <b>1867</b>. Volumes 2 and 3 were mostly drafted in the mid-1860s, left unfinished, then edited and published by <b>Friedrich Engels</b>: volume 2 in <b>1885</b> and volume 3 in <b>1894</b> (p. 202).",
            "Seven notebooks written in <b>1857 and 1858</b> were rough drafts for <em>Capital</em>; they were later published as the <em>Grundrisse</em> (pp. 202–203)."
          ],
          questions: [
            year("In what year was Marx born?", 1818, "p. 202."),
            year("In what year was Capital, volume 1, published?", 1867, "The only volume published in his lifetime (p. 202)."),
            year("In what year did Marx die?", 1883, "p. 202."),
            year("In what year did Engels publish volume 3?", 1894, "Volume 2 came in 1885 (p. 202).")
          ]
        },
        {
          title: "Do the math on the dates",
          body: ["A few quick calculations help the dates stick."],
          questions: [
            { prompt: "How many volumes of Capital were published while Marx was alive?", answer: 1, hint: "Check p. 202.", explain: "Just one: volume 1, in 1867." },
            { prompt: "How many years passed between volume 1 and volume 3?", answer: 27, unit: "years", hint: "1894 − 1867", explain: "27 years. Volume 3 came 11 years after Marx died." },
            pick("Who edited and published volumes 2 and 3?", ["Friedrich Engels", "John Stuart Mill", "Thomas Hodgskin", "Marx himself"], "Friedrich Engels", "From Marx’s unfinished drafts and notes (p. 202)."),
            pick("Which came first?", ["The Grundrisse notebooks (1857–58)", "Capital, volume 1 (1867)"], "The Grundrisse notebooks (1857–58)", "They were rough drafts for Capital and for an even larger planned work (pp. 202–203).")
          ]
        },
        {
          title: "Beyond the textbook",
          body: [
            "Hunt focuses on Marx’s economics and gives few biographical details. These widely cited facts are useful context, but they are <b>not in your textbook</b>, so check them against a second source before you cite them." + OUT,
            "• Born in <b>Trier</b>, in the Prussian Rhineland. Studied in Bonn and Berlin; doctorate from the University of Jena, <b>1841</b>." + OUT,
            "• Begins his lifelong partnership with Friedrich Engels in Paris, <b>1844</b>." + OUT,
            "• Publishes <em>The Communist Manifesto</em> with Engels in <b>1848</b>, a year of revolutions across Europe." + OUT,
            "• Exiled, he settles in <b>London in 1849</b>, where he lives for the rest of his life and researches at the British Museum." + OUT,
            "• Publishes <em>A Contribution to the Critique of Political Economy</em>, <b>1859</b>; helps lead the International Workingmen’s Association (First International), founded <b>1864</b>." + OUT
          ],
          questions: [
            year("In what year was The Communist Manifesto published?", 1848, "Outside the textbook. Note that Hunt quotes a passage about the bourgeoisie (p. 241) that comes from the Manifesto, without naming it."),
            year("In what year did Marx settle in London?", 1849, "Outside the textbook. He wrote Capital there."),
            pick("Where was Marx living when Capital, volume 1, came out in 1867?", ["London", "Paris", "Berlin", "Trier"], "London", "He lived in London from 1849 until his death in 1883 (outside the textbook).")
          ]
        },
        {
          title: "The full timeline",
          body: ["Here is everything in order. Green dots are dates from Hunt (p. 202); yellow dots are from outside the textbook."],
          figure: timeline,
          revealFigure: true,
          questions: [
            pick("How old was Marx when volume 1 of Capital appeared?", ["About 49", "About 30", "About 65", "About 40"], "About 49", "1867 − 1818 = 49."),
            pick("Which work did Marx NOT live to see published?", ["Capital, volume 3", "Capital, volume 1", "The Communist Manifesto", "A Contribution to the Critique of Political Economy"], "Capital, volume 3", "Engels published it in 1894, eleven years after Marx died (p. 202).")
          ]
        }
      ],
      summary: [
        "Marx: 1818–1883 (p. 202).",
        "Grundrisse notebooks 1857–58; Capital vol. 1 in 1867; vols. 2 (1885) and 3 (1894) edited by Engels (pp. 202–203).",
        "Outside the textbook: Manifesto 1848, London from 1849, Contribution 1859, First International 1864."
      ]
    },

    // =====================================================================
    {
      id: "critique",
      title: "Marx vs. the Economists",
      subtitle: "His critique of classical economics (pp. 203–206, 213)",
      steps: [
        {
          title: "What earlier economists missed",
          body: [
            "Marx’s main charge against most earlier economists: they <b>lacked historical perspective</b>, though this applied least to Smith (p. 203).",
            "Production takes different forms, or <b>modes of production</b>, in different eras: slave society, feudal society, and now <b>capitalism</b>, a historically specific form (p. 203). To understand capitalism you must separate what is common to all production from what is peculiar to capitalism (p. 203)."
          ],
          questions: [
            pick("Which two confusions did Marx say followed from ignoring history?", ["Treating capital as part of all production, and reducing all economic activity to exchange", "Ignoring rent and ignoring wages", "Overvaluing gold and undervaluing land", "Trusting markets and distrusting governments"], "Treating capital as part of all production, and reducing all economic activity to exchange", "p. 204."),
            pick("Who escaped the first confusion, that capital is universal?", ["Hodgskin", "Senior", "Bastiat", "Say"], "Hodgskin", "p. 204."),
            pick("Who were most guilty of the second confusion, reducing everything to exchange?", ["Senior and Bastiat", "Smith and Ricardo", "Thompson and Hodgskin", "Malthus and Mill"], "Senior and Bastiat", "Bastiat: “political economy is exchange” (pp. 204–205).")
          ]
        },
        {
          title: "Capital and property",
          body: [
            "Marx granted that every society uses tools and “stored-up past labour.” But only under capitalism do they become <b>capital</b>: a source of profit for a special social class (p. 204).",
            "Likewise every society has <i>some</i> form of property, but leaping from that to <i>private</i> property is “altogether ridiculous”; history shows common property to be the more original form (p. 204). He also rejected Mill’s complete separation of production from distribution (p. 204)."
          ],
          questions: [
            pick("What makes tools into capital, for Marx?", ["Their power to yield profit to a special social class", "Their durability", "Their cost", "Being made of metal"], "Their power to yield profit to a special social class", "p. 204."),
            pick("Why did Marx disagree with Mill on production and distribution?", ["Each mode of production has its own forms of property, and those determine distribution", "Distribution doesn’t matter", "Mill ignored production", "He agreed with Mill entirely"], "Each mode of production has its own forms of property, and those determine distribution", "p. 204.")
          ]
        },
        {
          title: "Why exchange looks harmonious",
          body: [
            "Seen only as exchange, everyone is just an exchanger: a worker spending 3 shillings and a king spending 3 shillings look identical (p. 205). Exchange appears to be a system of <b>equality</b>, <b>freedom</b>, and <b>harmony</b> (pp. 205–206).",
            "Marx mocked the sphere of exchange as “a very Eden of the innate rights of man,” ruled by “Freedom, Equality, Property and Bentham” (p. 213)."
          ],
          questions: [
            pick("Why “Bentham” in that list?", ["Because in exchange each person looks only to himself", "Because Bentham invented markets", "Because Bentham defended workers", "Because Bentham wrote about Eden"], "Because in exchange each person looks only to himself", "p. 213."),
            pick("For Marx, the harmony of capitalism is visible only if you accept that…", ["Exchange is the only economic relation", "Labor creates all value", "Wages are high", "Government is benevolent"], "Exchange is the only economic relation", "pp. 205–206.")
          ]
        }
      ],
      summary: [
        "Marx’s core criticism: earlier economists lacked historical perspective, least of all Smith (p. 203).",
        "Two resulting confusions: capital as universal (all but Hodgskin), and everything as exchange (especially Senior and Bastiat) (p. 204).",
        "In exchange, everyone looks equal and free; the conflict is hidden in production (pp. 205–206, 213)."
      ]
    },

    // =====================================================================
    {
      id: "verdicts",
      title: "Marx’s Verdicts",
      subtitle: "What he thought of each earlier writer (pp. 203, 233, 238)",
      steps: [
        {
          title: "Friends, rivals, and targets",
          body: ["Hunt sums up Marx’s attitude toward the writers you’ve studied this semester (p. 203). Match each one."],
          questions: [
            pick("Smith and Ricardo", ["Deeply influenced him; his theory partly extends theirs, though he also criticized them", "Contempt", "Never read them", "Copied them without changes"], "Deeply influenced him; his theory partly extends theirs, though he also criticized them", "p. 203."),
            pick("Thompson and Hodgskin", ["Quoted often and approvingly, but highly critical of many of their ideas", "Total contempt", "His teachers", "Ignored"], "Quoted often and approvingly, but highly critical of many of their ideas", "p. 203."),
            pick("John Stuart Mill", ["Taken seriously as an intellectual opponent", "Contempt", "His closest ally", "Ignored"], "Taken seriously as an intellectual opponent", "p. 203."),
            pick("Malthus, Bentham, Senior, Say, and Bastiat", ["Nearly entirely critical and contemptuous", "Deeply respectful", "Mostly agreed", "Never mentioned"], "Nearly entirely critical and contemptuous", "p. 203.")
          ]
        },
        {
          title: "Specific targets",
          body: ["A few targeted critiques that tie back to earlier builds."],
          questions: [
            pick("Marx compared the “thrifty elite” story of how capital began to what?", ["Original sin in theology", "A fairy tale about dragons", "Astrology", "A lottery"], "Original sin in theology", "Aimed at Malthus, Say, Senior, Bastiat, and even Mill (p. 233)."),
            pick("What did Marx say about Malthus’s principle of population?", ["He totally rejected it: each mode of production has its own laws of population", "He accepted it", "He improved it", "He never discussed it"], "He totally rejected it: each mode of production has its own laws of population", "p. 238."),
            pick("On wages, Marx agreed with Mill that subsistence is…", ["Culturally, not biologically, determined", "A fixed amount of grain", "Set by government", "Irrelevant"], "Culturally, not biologically, determined", "p. 238.")
          ]
        }
      ],
      summary: [
        "Smith and Ricardo: influences he extended and criticized; Thompson and Hodgskin: quoted but critiqued; Mill: a serious opponent (p. 203).",
        "Malthus, Bentham, Senior, Say, Bastiat: treated with contempt (p. 203).",
        "He rejected Malthus’s population law and the abstinence story of capital’s origins (pp. 233, 238)."
      ]
    }
  ];
})();
