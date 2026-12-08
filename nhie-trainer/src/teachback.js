  // ---------- teach-back: the student explains a lesson in their own words; the teacher checks it against the lesson notes ----------
  // Inserted into app.js by tools/build.js after teacher.js; shares its scope (AI, ERR, lessonText, answerHtml, speakText, plainForSpeech).
  var TB = { L: null, text: "", busy: false, ctl: null, out: "", score: null, err: "", rec: null, listening: false, opener: null };
  var TB_KEY = "nhie-teachback";
  function tbLoad() { try { return JSON.parse(localStorage.getItem(TB_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function tbSave(L, sc) {
    try { var all = tbLoad(), k = L.topic + "|" + L.i; (all[k] = all[k] || []).push({ d: Date.now(), g: sc[0], n: sc[1] }); all[k] = all[k].slice(-10); localStorage.setItem(TB_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function tbBest(L) {
    var h = tbLoad()[L.topic + "|" + L.i]; if (!h || !h.length) return null;
    return h.reduce(function (b, x) { return !b || x.g / x.n > b.g / b.n ? x : b; }, null);
  }
  var TB_RULES = [
    "You are the teacher inside NHIE School, a study app for one student preparing for the National Home Inspector Examination (NHIE).",
    "The student just tried to TEACH a lesson back to you in their own words (typed, or spoken through dictation, so ignore spelling, grammar and missing punctuation).",
    "Grade it ONLY against the lesson notes below, which were written from the NHIE manuals. Do not add facts that are not in the notes.",
    "Steps:",
    "1. From the notes, pick the 6 to 10 most important key points for the exam (rules, numbers, names of parts, causes and effects).",
    "2. For each key point, decide if the student said it (in any words; the meaning is what counts). A point that is only half said counts as missed.",
    "3. Check for anything the student said that is wrong or contradicts the notes.",
    "Answer in exactly this format, in very simple words and short sentences:",
    "SCORE: <points said>/<total key points>",
    "**What you got right**",
    "- one bullet per point they said (short)",
    "**What you missed**",
    "- one bullet per missed point, stating the correct fact with key words and numbers in **double asterisks**",
    "**Fix this**",
    "- one bullet per wrong statement: what they said, then the correct fact. Leave out this whole section if nothing was wrong.",
    "**Say it like this**",
    "A model explanation of the whole lesson in 4 to 6 plain sentences that covers every key point, so the student can read it and try again.",
    "Be warm but honest. No other headings, no tables, no pictures. Keep the whole answer under about 350 words."
  ].join("\n");

  var tbEl = document.createElement("div"); tbEl.id = "tbsheet"; tbEl.hidden = true; document.body.appendChild(tbEl);
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function tbHtml() {
    var L = TB.L, t = TOPIC[L.topic], best = tbBest(L), heads = L.teach.filter(function (x) { return x.indexOf("# ") === 0; }).map(function (x) { return x.slice(2); });
    var body;
    if (TB.out || TB.busy) {
      var sc = TB.score;
      body = '<div class="tb-mine small"><b>What you said</b><p>' + esc(TB.text) + "</p></div>" +
        (sc ? '<div class="tb-score ' + (sc[0] / sc[1] >= 0.8 ? "ok" : sc[0] / sc[1] >= 0.5 ? "mid" : "no") + '"><b class="num">' + sc[0] + " of " + sc[1] + "</b><span>key points" + (sc[0] / sc[1] >= 0.8 ? " — you own this lesson" : sc[0] / sc[1] >= 0.5 ? " — close, read what you missed and try again" : " — read the model answer, then try again") + "</span></div>" : "") +
        '<div class="msg bot"><div class="lesson" id="tblive">' + (TB.out ? answerHtml(TB.out.replace(/^\s*SCORE:.*\n?/i, ""), TB.busy) : '<p class="muted">Checking what you said against the book…</p>') + "</div></div>" +
        (TB.err ? '<p class="why no small">' + esc(TB.err) + "</p>" : "") +
        (TB.busy ? '<div class="row"><button data-act="tbStop">Stop</button></div>' :
          '<div class="chips"><button class="chip" data-act="tbAgain">Try again</button>' + (AI.tts && TB.out ? '<button class="chip" data-act="tbListen">' + (T.speaking === "tb" ? "■ Stop" : "🔊 Listen") + "</button>" : "") +
          '<button class="chip" data-act="tbClose">Done</button></div>');
    } else {
      body = '<p>Pretend you are explaining <b>' + esc(L.t) + '</b> to a homeowner. Use your own words, from memory. Do not look at the lesson.</p>' +
        (heads.length ? '<p class="small muted">Try to cover: ' + heads.map(esc).join(" · ") + "</p>" : "") +
        '<textarea id="tbin" rows="8" placeholder="Start typing, or tap the microphone on your keyboard and talk…" aria-label="Your explanation">' + esc(TB.text) + "</textarea>" +
        (TB.err ? '<p class="why no small">' + esc(TB.err) + "</p>" : "") +
        '<div class="row">' + (SR ? '<button type="button" data-act="tbMic">' + (TB.listening ? "■ Stop talking" : "🎤 Talk") + "</button>" : "") +
        '<span class="grow"></span><button class="primary" data-act="tbSend">Check me</button></div>' +
        (best ? '<p class="small muted num">Your best so far: ' + best.g + " of " + best.n + " key points.</p>" : "");
    }
    return '<div class="sheet-bg" data-act="tbClose"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="Teach it back">' +
      '<header class="sheet-head"><span class="grip" aria-hidden="true"></span><b class="grow">Teach it back · ' + esc(t.title) + "</b>" +
      '<button class="sheet-x" data-act="tbClose" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
      '<div class="sheet-body stack" id="tbbody">' + body + "</div></section>";
  }
  function tbPaint() {
    var keep = document.getElementById("tbin"); if (keep) TB.text = keep.value;
    tbEl.hidden = !TB.L; tbEl.innerHTML = TB.L ? tbHtml() : "";
  }
  function tbOpen(a) {
    var L = lessonById(a); if (!L) return;
    if (TB.L !== L) { TB.text = ""; TB.out = ""; TB.score = null; }
    TB.L = L; TB.err = ""; TB.opener = document.activeElement;
    document.body.style.overflow = "hidden"; tbPaint();
    var tin = document.getElementById("tbin"); if (tin) tin.focus({ preventScroll: true });
  }
  function tbMicStop() { if (TB.rec) { try { TB.rec.stop(); } catch (e) {} } TB.rec = null; TB.listening = false; }
  function tbClose() {
    if (TB.ctl) TB.ctl.abort(); tbMicStop();
    if (T.speaking === "tb" && AI.tts) { try { AI.tts.stop(); } catch (e) {} T.speaking = -1; }
    TB.L = null; tbPaint(); document.body.style.overflow = "";
    var o = TB.opener; TB.opener = null; if (o && o.focus && document.body.contains(o)) o.focus({ preventScroll: true });
    if (!session && tab === "study") render();
  }
  function tbSend() {
    var tin = document.getElementById("tbin"); if (tin) TB.text = tin.value;
    var words = (TB.text.match(/\S+/g) || []).length;
    if (words < 12) { TB.err = "Say a bit more first: at least two or three sentences."; tbPaint(); return; }
    if (!AI.sample || AI.off === "denied") { TB.err = "The teacher only works when this page is open inside Claude."; tbPaint(); return; }
    tbMicStop();
    var L = TB.L;
    TB.busy = true; TB.out = ""; TB.score = null; TB.err = ""; TB.ctl = new AbortController(); tbPaint();
    var msgs = [{ role: "user", content: TB_RULES + "\n\nLesson notes from the app (written from the NHIE manuals):\n\n" + lessonText(L) + "\n\nThe student's explanation:\n\"\"\"\n" + TB.text.slice(0, 6000) + "\n\"\"\"" }];
    AI.sample(msgs, { cache: false, signal: TB.ctl.signal, onText: function (u) {
      TB.out = u.text; var el = document.getElementById("tblive"); if (el) el.innerHTML = answerHtml(u.text.replace(/^\s*SCORE:.*\n?/i, ""), true);
    } }).then(function (r) {
      TB.out = r.text;
      var m = /SCORE:\s*(\d+)\s*\/\s*(\d+)/i.exec(r.text);
      if (m && +m[2] > 0) { TB.score = [Math.min(+m[1], +m[2]), +m[2]]; tbSave(L, TB.score); }
    }, function (e) {
      var code = e && e.code;
      if (e && e.text) TB.out = e.text;
      if (code === "not_granted" || code === "sampling_disabled" || code === "not_declared" || code === "capability_disabled" || code === "capability_removed") { AI.off = "denied"; TB.err = "The teacher is switched off for this page."; }
      else if (code !== "cancelled") TB.err = ERR[code] || ERR.upstream_error;
    }).then(function () {
      TB.busy = false; TB.ctl = null;
      if (TB.L === L) { if (!TB.out && !TB.err) TB.err = ERR.empty_completion; if (!TB.out) TB.out = " "; tbPaint(); var b = document.getElementById("tbbody"); if (b) b.scrollTop = 0; }
    });
  }
  function tbMic() {
    if (TB.listening) { tbMicStop(); tbPaint(); return; }
    var tin = document.getElementById("tbin"); if (tin) TB.text = tin.value;
    var base = TB.text ? TB.text.replace(/\s*$/, " ") : "";
    try {
      var r = new SR(); r.lang = "en-US"; r.continuous = true; r.interimResults = true;
      r.onresult = function (ev) {
        var s = ""; for (var i = 0; i < ev.results.length; i++) s += ev.results[i][0].transcript;
        var box = document.getElementById("tbin"); if (box) box.value = base + s.trim();
      };
      r.onerror = function () { tbMicStop(); TB.err = "The microphone did not work here. Tap the microphone on your keyboard instead."; tbPaint(); };
      r.onend = function () { if (TB.listening) { tbMicStop(); tbPaint(); } };
      r.start(); TB.rec = r; TB.listening = true; TB.err = "";
    } catch (e) { TB.err = "The microphone did not work here. Tap the microphone on your keyboard instead."; }
    tbPaint();
  }
  var TBACT = {
    tbOpen: tbOpen, tbClose: tbClose, tbSend: tbSend, tbMic: tbMic,
    tbStop: function () { if (TB.ctl) TB.ctl.abort(); },
    tbAgain: function () { TB.text = ""; TB.out = ""; TB.score = null; TB.err = ""; tbPaint(); var tin = document.getElementById("tbin"); if (tin) tin.focus(); },
    tbListen: function () { if (TB.out) { speakText(plainForSpeech(TB.out.replace(/^\s*SCORE:.*\n?/i, "")), "tb"); tbPaint(); } }
  };
  for (var tbk in TBACT) TACT[tbk] = TBACT[tbk];
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && TB.L) { e.preventDefault(); tbClose(); } });
