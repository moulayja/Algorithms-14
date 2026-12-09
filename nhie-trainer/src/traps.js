  // ---------- trap trainer: the wording tricks the NHIE uses, drilled on purpose ----------
  // Inserted into app.js by tools/build.js; shares its scope (TOPICS, TOPIC, S, dirty, shuffle, startQuiz, session, esc).
  // Every generated question is built only from the app's own lesson facts (cards and questions written from Volumes 1 and 2).
  var TRAPS = {
    neg: { name: "NOT / EXCEPT", tag: "Three choices are true. Find the one that is false.",
      tip: "Circle the NOT or EXCEPT. Then ask “is this true?” for each choice. The answer is the one that says “no”." },
    best: { name: "MOST / FIRST / BEST", tag: "More than one choice may be partly right. Pick the strongest one.",
      tip: "More than one choice can be partly right. Pick the one that is true in the usual case, or the step that must come first. Safety beats everything else." },
    scope: { name: "Inspector's job", tag: "What does a home inspector actually do here?",
      tip: "The inspector observes, reports, explains the risk and recommends a qualified person. Choices where the inspector repairs, adds, calculates, guarantees or ignores it are usually wrong." },
    num: { name: "Close numbers", tag: "Every choice is a real number from this chapter. Only one belongs to this item.",
      tip: "Each wrong number is a real rule for something else in the book. Tie the number to its exact item, and watch the unit (inches or feet)." },
    look: { name: "Look-alike terms", tag: "Every choice is a real fact from this lesson, but only one is about what the question names.",
      tip: "All the choices are true, about other parts. Name the exact part the question asks about before you read the choices." }
  };
  var TRAP_ORDER = ["neg", "best", "scope", "num", "look"];
  var RX_NEG = /\b(NOT|EXCEPT|LEAST)\b/, RX_BEST = /\b(most likely|most common|most important|most|first|best|primary|usually|typically)\b/i,
    RX_SCOPE_Q = /\b(inspector|report|scope|disclaim)\b/i, RX_SCOPE_A = /\b(recommend|refer|specialist|qualified|out of scope|not operated|not inspected|report)\b/i;
  var UNIT = /\b(square feet|square inches|inch(?:es)?|feet|foot|degrees?|amps?|percent|minutes?|gallons?|psi|volts?|years?|seconds?|hours?|pounds?|CFM|BTU|watts?)\b|%/i;
  var NUMONLY = /^(about |at least |up to |no more than |at most |every |approximately |under |over |less than |more than |)[\d\/ .,]+((to|or|and|by|x) [\d\/ .,]+)?\s*(square feet|square inches|inch(?:es)?|feet|foot|degrees?( F)?|°F|amps?|percent|minutes?|gallons?|psi|volts?|years?|seconds?|hours?|pounds?|CFM|BTU|watts?|%)\.?$/i;
  function tUnit(a) { var m = a.match(UNIT); return m ? m[0].toLowerCase().replace(/^inches$/, "inch").replace(/^foot$/, "feet").replace(/s$/, "") : null; }
  function tNums(a) { return (a.match(/\d+(?:[ .\/,]\d+)*/g) || []).join("|"); }
  function tVal(a) { var m = a.replace(/,/g, "").match(/\d+(?:\.\d+)?/); return m ? +m[0] : 0; }
  function tShape(a) { return (a.match(/\d+(?:[ .\/,]\d+)*/g) || []).length + (/\b(by|x)\b/.test(a) ? "x" : ""); }
  function trapType(q) {
    if (q.trap) return q.trap;
    if (RX_NEG.test(q.q)) return "neg";
    if (RX_SCOPE_Q.test(q.q) && q.a.some(function (x) { return RX_SCOPE_A.test(x); })) return "scope";
    if (q.a.filter(function (x) { return /\d/.test(x); }).length >= 3) return "num";
    if (RX_BEST.test(q.q)) return "best";
    return null;
  }
  function tId(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return "trap-" + h.toString(36); }
  function isTerm(c) { return !/[?]/.test(c.f) && c.f.split(/\s+/).length <= 4 && !/\d/.test(c.f) && !/\b(vs|or|rule|size|life|of|for|if|when)\b/i.test(c.f) && c.b.length >= 18 && c.b.length <= 110; }

  var TGEN = null;
  function trapGen() {
    if (TGEN) return TGEN;
    TGEN = { num: [], look: [], neg: [] };
    TOPICS.forEach(function (t) {
      // close numbers: the wrong choices are the right answers to other questions in this chapter, same unit
      var facts = [];
      t.qs.forEach(function (q) { if (NUMONLY.test(q.a[0])) facts.push({ a: q.a[0], q: q.q, l: q.l, e: q.e }); });
      (t.ls || []).forEach(function (L) { L.cards.forEach(function (c) { if (NUMONLY.test(c.b)) facts.push({ a: c.b.replace(/\.$/, ""), q: c.f, l: L.i, card: 1 }); }); });
      t.qs.forEach(function (q) {
        var a = q.a[0]; if (!NUMONLY.test(a)) return;
        var u = tUnit(a), n = tNums(a), sh = tShape(a), seen = {}; seen[n] = 1;
        var pool = facts.filter(function (f) { return f.q !== q.q && tUnit(f.a) === u && tShape(f.a) === sh; }).map(function (f) { return f.a; })
          .concat(q.a.slice(1).filter(function (x) { return NUMONLY.test(x) && tUnit(x) === u; }))
          .filter(function (x) { var k = tNums(x); if (seen[k]) return false; seen[k] = 1; return true; });
        pool.sort(function (x, y) { return Math.abs(tVal(x) - tVal(a)) - Math.abs(tVal(y) - tVal(a)); });
        if (pool.length < 3) return;
        TGEN.num.push({ id: tId("n" + q.id), t: t.id, l: q.l, q: q.q, a: [a].concat(pool.slice(0, 3)), e: q.e, trap: "num", gen: 1 });
      });
      // look-alike terms and NOT statements, from each lesson's term cards
      (t.ls || []).forEach(function (L) {
        var terms = L.cards.filter(isTerm), all = [].concat.apply([], t.ls.map(function (x) { return x.cards.filter(isTerm); }));
        terms.forEach(function (c) {
          var others = shuffle(terms.filter(function (o) { return o !== c && o.b !== c.b; }));
          if (others.length < 3) others = others.concat(shuffle(all.filter(function (o) { return o !== c && o.b !== c.b && others.indexOf(o) < 0; })));
          var fr = {}; fr[c.f.toLowerCase()] = 1; others = others.filter(function (o) { var k = o.f.toLowerCase(); if (fr[k]) return false; fr[k] = 1; return true; });
          if (others.length < 3) return;
          TGEN.look.push({ id: tId("k" + c.id), t: t.id, l: L.i, q: "“" + c.b.replace(/\.$/, "") + ".” Which term is this?", a: [c.f].concat(others.slice(0, 3).map(function (o) { return o.f; })),
            e: c.f + ": " + c.b + " The other choices are real terms from the same lesson, so read the description closely.", trap: "look", gen: 1 });
        });
        if (terms.length >= 4) {
          for (var k = 0; k < Math.min(3, Math.floor(terms.length / 4)); k++) {
            var pick = shuffle(terms).slice(0, 4), wrong = pick[3], swap = shuffle(terms.filter(function (o) { return pick.indexOf(o) < 0 && o.b !== wrong.b; }))[0];
            if (!swap || pick.some(function (o) { return o.b === swap.b; })) continue;
            var bad = wrong.f + ": " + swap.b.replace(/\.$/, "");
            TGEN.neg.push({ id: tId("x" + L.topic + L.i + k + wrong.f), t: t.id, l: L.i, q: "Which statement is NOT correct?",
              a: [bad].concat(pick.slice(0, 3).map(function (o) { return o.f + ": " + o.b.replace(/\.$/, ""); })),
              e: "That description belongs to “" + swap.f + "”. " + wrong.f + " is: " + wrong.b, trap: "neg", gen: 1 });
          }
        }
      });
    });
    return TGEN;
  }
  function trapPool(type) {
    var real = allQs().filter(function (q) { return trapType(q) === type; });
    return real.concat(trapGen()[type] || []);
  }
  function trapStats() { var m = S.meta.trap || {}; return TRAP_ORDER.map(function (k) { var r = m[k] || [0, 0]; return { k: k, n: r[0], miss: r[1], rate: r[0] ? r[1] / r[0] : 0 }; }); }
  function worstTrap() { var w = trapStats().filter(function (x) { return x.n >= 3 && x.miss; }).sort(function (a, b) { return b.rate - a.rate || b.miss - a.miss; }); return w[0] || null; }
  function trapNote(q, ok) {
    var k = trapType(q); if (!k) return;
    S.meta.trap = S.meta.trap || {}; var r = S.meta.trap[k] = (S.meta.trap[k] || [0, 0]).slice(0, 2); r[0]++; if (!ok) r[1]++; dirty("meta");
  }
  function startTrap(type) {
    var qs;
    if (type) qs = shuffle(trapPool(type)).slice(0, 20);
    else {
      // a mix, weighted toward the traps that catch you most
      var st = trapStats(), w = {}; st.forEach(function (x) { w[x.k] = 3 + (x.n ? Math.round(x.rate * 6) : 1); });
      var tot = TRAP_ORDER.reduce(function (s, k) { return s + w[k]; }, 0); qs = [];
      TRAP_ORDER.forEach(function (k) { qs = qs.concat(shuffle(trapPool(k)).slice(0, Math.max(2, Math.round(20 * w[k] / tot)))); });
      qs = shuffle(qs).slice(0, 20);
    }
    startQuiz(qs, type ? "Trap drill: " + TRAPS[type].name : "Trap trainer");
    session.trap = type || "mix"; session.tally = {};
  }
  var RX_KEY = /\b(NOT|EXCEPT|LEAST|FIRST|BEST|MOST likely|MOST|most likely|most common|first|best|primary|main|usually|typically|always|never|only)\b/g;
  function hiliteQ(s) { return esc(s).replace(RX_KEY, '<u class="tk">$1</u>'); }
  function trapLabelled(s) { return s.trap && s.i <= 10; }
  function trapBanner(s, q) {
    var k = trapType(q); if (!k) return "";
    if (trapLabelled(s)) return '<div class="trapbar"><b>⚠ ' + TRAPS[k].name + "</b><span>" + TRAPS[k].tag + "</span></div>";
    if (s.trap) return '<div class="trapbar quiet"><b>⚠ Spot the trap yourself</b><span>No labels from here on. Find the key word before you read the choices.</span></div>';
    return "";
  }
  function trapLine(q, ok) {
    var k = trapType(q); if (!k) return "";
    return '<p class="trapline small"><b>' + (ok ? "Trap avoided: " : "Trap: ") + TRAPS[k].name + ".</b> " + TRAPS[k].tip + "</p>";
  }
  function trapSummary(s) {
    var rows = TRAP_ORDER.filter(function (k) { return s.tally[k]; }).map(function (k) { var x = s.tally[k]; return "<li><b>" + TRAPS[k].name + "</b>: " + (x[0] - x[1]) + " of " + x[0] + " right" + (x[1] ? "" : " ✓") + "</li>"; }).join("");
    return rows ? '<div class="lesson"><ul>' + rows + "</ul></div>" : "";
  }
  function trapCard() {
    var st = trapStats(), w = worstTrap();
    return '<section class="card stack trapcard"><div class="row"><h2 class="grow" style="margin:0">⚠ Trap trainer</h2>' + (w ? '<span class="pill bad num">' + w.miss + " caught you</span>" : "") + "</div>" +
      '<p class="small muted">20 tricky questions. The first 10 tell you which trap it is; the last 10 make you spot it yourself. The mix leans toward the traps that catch you most.</p>' +
      '<button class="primary" data-act="trap" data-arg="">Start 20 trap questions</button>' +
      '<div class="chips">' + TRAP_ORDER.map(function (k) { return '<button class="chip" data-act="trap" data-arg="' + k + '">' + TRAPS[k].name + "</button>"; }).join("") + "</div>" +
      '<label class="row small" style="gap:8px"><input type="checkbox" data-act="trapHints"' + (S.meta.hints ? " checked" : "") + "> Underline key words (NOT, FIRST, MOST…) in all practice questions</label></section>";
  }
  function trapProgress() {
    var st = trapStats().filter(function (x) { return x.n; }).sort(function (a, b) { return b.rate - a.rate; });
    return '<section class="card stack"><h2 style="margin:0">Your traps</h2>' +
      (st.length ? '<p class="small muted">Which question tricks catch you, from every practice question and exam you have answered. Tap one to drill it.</p><div class="list">' + st.map(function (x) {
        var p = Math.round(x.rate * 100);
        return '<button class="item" data-act="trap" data-arg="' + x.k + '"><span><b>' + TRAPS[x.k].name + '</b><br><span class="small muted num">missed ' + x.miss + " of " + x.n + '</span></span><span class="pill num ' + (p >= 40 ? "bad" : p >= 20 ? "warn" : "good") + '">' + p + "% missed</span></button>";
      }).join("") + "</div>"
        : '<p class="small muted">Nothing yet. Answer some practice questions or run the Trap trainer, and the tricks that catch you will show here.</p>') + "</section>";
  }
  function trapToday() {
    var w = worstTrap(); if (!w) return "";
    return '<button class="card row wcta trapcta" data-act="trap" data-arg="' + w.k + '"><span class="wcta-play" aria-hidden="true">⚠</span><span class="grow"><b>Your biggest trap: ' + TRAPS[w.k].name + '</b><br><span class="small muted">' + TRAPS[w.k].tip + '</span></span></button>';
  }
  var TRACT = {
    trap: function (a) { startTrap(a || null); },
    trapHints: function () { S.meta.hints = !S.meta.hints; dirty("meta"); render(); }
  };
  for (var trk in TRACT) TACT[trk] = TRACT[trk];
