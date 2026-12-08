// Reporting, all lessons: icon cards, one card per fact.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, RED = L.RED, BLU = L.BLU, D = "#10241F", G = "#7D8A96";
  function grid(names, cols) {
    var n = names.length, rows = Math.ceil(n / cols), w = (464 - (cols - 1) * 8) / cols, h = (280 - (rows - 1) * 8) / rows, s = "";
    names.forEach(function (t, i) { s += K.card(8 + (i % cols) * (w + 8), 12 + Math.floor(i / cols) * (h + 8), w, h, t); });
    return { s: s, h: h, w: w, c: function (i) { return [8 + (i % cols) * (w + 8) + w / 2, 12 + Math.floor(i / cols) * (h + 8) + h / 2 + 6]; } };
  }
  function page(x, y, lines, col) { var s = K.R(x - 16, y - 20, 32, 40, "#fff"); for (var i = 0; i < (lines || 4); i++) s += K.line([x - 10, y - 12 + i * 8], [x + 10, y - 12 + i * 8], col || G, 1.5); return s; }
  // small icons, about 40 px, centered on (x, y)
  var IC = {
    eye: function (x, y) { return K.path("M" + (x - 20) + " " + y + " q20 -18 40 0 q-20 18 -40 0", "#fff", D, 1.5) + K.circ(x, y, 6, BLU); },
    ear: function (x, y) { return K.path("M" + (x - 6) + " " + (y + 16) + " q-12 -4 -8 -18 q4 -14 16 -12 q12 4 6 18 q-4 8 -8 10", "#F2D5BE", D, 1.5); },
    page: function (x, y) { return page(x, y); },
    check: function (x, y) { return page(x, y, 3) + K.path("M" + (x - 8) + " " + (y + 10) + " l5 5 l10 -12", "none", "#2E8B57", 3); },
    tool: function (x, y) { return K.R(x - 4, y - 4, 8, 22, G) + K.circ(x, y - 10, 10, "#B9C0C6"); },
    meter: function (x, y) { return K.R(x - 14, y - 20, 28, 40, "#E9B30C", ' rx="4"') + K.R(x - 9, y - 14, 18, 10, "#DDF2D0"); },
    hidden: function (x, y) { return K.R(x - 20, y - 20, 40, 40, "#E8DDCB") + K.R(x - 6, y - 6, 12, 12, "none", ' stroke="' + RED + '" stroke-dasharray="3 2"'); },
    lock: function (x, y) { return K.R(x - 14, y - 4, 28, 22, "#E9B30C") + K.path("M" + (x - 9) + " " + (y - 4) + " v-8 a9 9 0 0 1 18 0 v8", "none", D, 3); },
    paint: function (x, y) { return K.R(x - 20, y - 16, 40, 32, "#E3D6C3") + K.path("M" + (x - 12) + " " + (y - 6) + " q6 8 12 0 q6 -8 10 2", "none", "#B1342A", 2); },
    book: function (x, y) { return K.R(x - 18, y - 20, 36, 40, "#1B6FB5", ' rx="3"') + K.txt(x, y + 4, "SOP", 10, "#fff", "middle", 900); },
    q: function (x, y) { return K.circ(x, y, 18, "#fff") + K.txt(x, y + 7, "?", 20, D, "middle", 900); },
    talk: function (x, y) { return K.path("M" + (x - 20) + " " + (y - 14) + " h40 v22 h-24 l-8 8 v-8 h-8z", "#fff", D, 1.5); },
    person: function (x, y) { return K.circ(x, y - 10, 8, "#F2D5BE") + K.path("M" + (x - 14) + " " + (y + 18) + " q14 -26 28 0z", BLU, D, 1.2); },
    tie: function (x, y) { return IC.person(x, y) + K.path("M" + x + " " + (y - 2) + " l-3 6 l3 10 l3 -10z", "#B1342A", D, 1); },
    list: function (x, y) { var s = K.R(x - 18, y - 20, 36, 40, "#fff"); for (var i = 0; i < 4; i++) s += K.R(x - 12, y - 14 + i * 9, 5, 5, "#fff") + K.line([x - 4, y - 11 + i * 9], [x + 12, y - 11 + i * 9], G, 1.5); return s; },
    pages: function (x, y) { return page(x - 6, y - 4) + page(x + 6, y + 4); },
    mix: function (x, y) { return page(x - 8, y) + K.R(x + 2, y - 14, 18, 28, "#fff") + K.R(x + 6, y - 8, 4, 4, "#fff"); },
    box: function (x, y) { return K.R(x - 20, y - 14, 40, 30, "#C99A5B") + K.path("M" + (x - 20) + " " + (y - 14) + " l8 -8 h24 l8 8", "#D9B47A", D, 1.2); },
    star: function (x, y) { return K.path("M" + x + " " + (y - 18) + " l5 12 h13 l-10 8 l4 13 l-12 -8 l-12 8 l4 -13 l-10 -8 h13z", "#E9B30C", D, 1.2); },
    crack: function (x, y) { var s = ""; for (var i = 0; i < 3; i++) s += K.R(x - 20 + (i % 2) * 8, y - 14 + i * 10, 32, 8, "#B8693D"); return s + K.path("M" + x + " " + (y - 16) + " l4 8 l-4 8 l4 8", "none", D, 1.5); },
    bolt: function (x, y) { return K.path("M" + (x + 4) + " " + (y - 20) + " l-14 22 h10 l-4 18 l14 -24 h-10z", "#E9B30C", D, 1.2); },
    beam: function (x, y) { return K.R(x - 22, y - 6, 44, 12, "#D9B47A") + K.path("M" + (x - 22) + " " + (y + 10) + " q22 10 44 0", "none", RED, 1.5, ' stroke-dasharray="3 2"'); },
    wrench: function (x, y) { return K.path("M" + (x - 16) + " " + (y + 16) + " l22 -22", "none", G, 6) + K.circ(x + 8, y - 8, 8, "#fff", ' stroke="' + G + '" stroke-width="4"'); },
    mag: function (x, y) { return K.circ(x - 4, y - 4, 12, "#fff", ' stroke="' + D + '" stroke-width="3"') + K.line([x + 5, y + 5], [x + 16, y + 16], D, 4); },
    clock: function (x, y) { return K.circ(x, y, 18, "#fff") + K.path("M" + x + " " + (y - 10) + " V" + y + " h8", "none", D, 2); },
    drop: function (x, y) { return K.path("M" + x + " " + (y - 18) + " q14 18 0 30 q-14 -12 0 -30", "#5AA9E6", D, 1.2); },
    hard: function (x, y) { return K.path("M" + (x - 20) + " " + (y + 6) + " q0 -24 20 -24 q20 0 20 24z", "#E9B30C", D, 1.2) + K.R(x - 24, y + 4, 48, 6, "#E9B30C"); },
    pin: function (x, y) { return K.path("M" + x + " " + (y + 18) + " q-16 -18 -16 -26 a16 16 0 0 1 32 0 q0 8 -16 26z", RED, D, 1.2) + K.circ(x, y - 8, 5, "#fff"); },
    cam: function (x, y) { return K.R(x - 20, y - 12, 40, 28, "#3E4247", ' rx="4"') + K.circ(x, y + 2, 9, "#9AA6B1"); },
    warn: function (x, y) { return K.poly([[x, y - 20], [x + 20, y + 16], [x - 20, y + 16]], "#E9B30C") + K.txt(x, y + 12, "!", 18, D, "middle", 900); },
    stop: function (x, y) { return K.bad([x, y]); },
    ok: function (x, y) { return K.ok([x, y]); },
    house: function (x, y) { return K.R(x - 18, y - 4, 36, 24, "#E3D6C3") + K.poly([[x - 24, y - 2], [x, y - 22], [x + 24, y - 2]], C.roof); },
    roof: function (x, y) { return K.poly([[x - 24, y + 10], [x, y - 14], [x + 24, y + 10]], C.roof); },
    attic: function (x, y) { return K.poly([[x - 24, y + 14], [x, y - 14], [x + 24, y + 14]], "#F2DC6B") + K.R(x - 6, y + 4, 12, 10, "#fff"); },
    crawl: function (x, y) { return K.R(x - 24, y - 4, 48, 20, "#B08A5A") + K.R(x - 24, y - 10, 48, 6, C.wood); },
    plug: function (x, y) { return K.R(x - 12, y - 18, 24, 36, "#fff", ' rx="4"') + K.R(x - 6, y - 10, 3, 8, D) + K.R(x + 3, y - 10, 3, 8, D) + K.circ(x, y + 6, 3, D); },
    flame: function (x, y) { return K.path("M" + x + " " + (y + 18) + " q-14 -10 -4 -26 q2 8 6 8 q-2 -10 6 -18 q10 16 2 36z", "#F2A23A", D, 1.2); },
    fan: function (x, y) { return L.fan(x, y, 16); },
    phone: function (x, y) { return K.R(x - 10, y - 20, 20, 40, "#3E4247", ' rx="4"') + K.R(x - 7, y - 15, 14, 26, "#BFE0F2"); },
    pipe: function (x, y) { return K.path("M" + (x - 22) + " " + y + " h30 v16", "none", "#B87333", 6); },
    tank: function (x, y) { return K.R(x - 12, y - 20, 24, 40, "#E6E8EA", ' rx="6"'); },
    valve: function (x, y) { return K.path("M" + (x - 22) + " " + (y + 6) + " h44", "none", "#B87333", 6) + K.R(x - 6, y - 4, 12, 16, "#7D8A96") + K.R(x - 12, y - 12, 24, 6, "#B1342A"); },
    cond: function (x, y) { return K.R(x - 20, y - 14, 40, 30, "#C9CED3", ' rx="3"') + K.circ(x, y + 1, 10, "#9AA6B1"); },
    batt: function (x, y) { return K.fluff(x - 22, y - 10, 44, 24, "#F2B8C6"); },
    chim: function (x, y) { return K.R(x - 10, y - 20, 20, 40, "#B8693D") + K.R(x - 14, y - 22, 28, 5, C.conc); },
    ladder: function (x, y) { return K.path("M" + (x - 10) + " " + (y + 20) + " l6 -40 M" + (x + 10) + " " + (y + 20) + " l6 -40", "none", G, 3) + [0, 1, 2, 3].map(function (i) { return K.line([x - 9 + i * 1.5, y + 12 - i * 10], [x + 11 + i * 1.5, y + 12 - i * 10], G, 2); }).join(""); },
    shake: function (x, y) { return IC.person(x - 12, y) + IC.person(x + 12, y); },
    dish: function (x, y) { return K.R(x - 18, y - 20, 36, 40, "#C9CED3") + K.R(x - 12, y - 14, 24, 5, "#5E6A75"); },
    level: function (x, y) { return K.R(x - 22, y - 6, 44, 12, "#E9B30C") + K.R(x - 6, y - 4, 12, 8, "#BFE0F2"); },
    dol: function (x, y) { return K.circ(x, y, 18, "#DDF2D0") + K.txt(x, y + 6, "$", 18, D, "middle", 900); },
    gas: function (x, y) { return K.R(x - 12, y - 20, 24, 40, "#E07B39", ' rx="4"') + K.circ(x, y - 8, 6, "#fff"); }
  };
  // a set of cards: items = [[title, icon, label, m], ...]
  function set(items, cols, cap) {
    var g = grid(items.map(function (t) { return t[0]; }), cols), s = flat() + g.s, small = g.h < 120;
    items.forEach(function (t, i) { var c = g.c(i), iy = c[1] - (small ? 16 : 24); s += IC[t[1]](c[0], iy); s += K.lbl([c[0], iy + 24], 0, small ? 14 : 34, wrap(t[2], g.w), t[3]); });
    return K.svg(s, cap);
  }
  // break a label into two lines when it is wider than the card
  function wrap(t, w) {
    var max = Math.floor((w - 16) / 6.1); if (t.length <= max) return t;
    var mid = t.length / 2, best = -1; for (var i = 0; i < t.length; i++) if (t[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    return best < 0 ? t : t.slice(0, best) + "\n" + t.slice(best + 1);
  }
  function P(li, sec, cols, items, cap) { PIC("reporting", li, sec, function () { return set(items, cols, cap || sec); }); }

  // ---- L0
  P(0, "Scope", 3, [["Observation", "eye", "Condition at that time", "observation"], ["Senses", "ear", "Sight, hearing, smell, touch", "mainly sight"], ["Instruments", "meter", "Complex tools add liability", "complex instruments"],
    ["SOP items", "book", "Extra items: add limitation", "only items in the sop"], ["At the time", "clock", "Conditions change: tell client", "conditions can change"]]);
  P(0, "Limitations", 2, [["Generalist", "hard", "Not technically exhaustive", "not technically exhaustive"], ["Concealed / latent", "hidden", "Hidden defects: can't report", "concealed deficiencies"],
    ["Not accessible", "lock", "Blocked or unsafe: skip, say why", "not readily accessible"], ["Cosmetic", "paint", "Cosmetic only if it affects use", "cosmetic"]]);
  P(0, "Standards of practice", 3, [["One SOP", "book", "Name one SOP in agreement and report", "defines what is inspected"], ["Who writes them", "pages", "ASHI, InterNACHI, regulators", "ashi"], ["Which one", "pin", "Licensing authority's SOP first", "choosing:"]]);
  P(0, "Three questions", 1, [["Look at, look for, why", "q", "What? What for? Why deficient?", "what do i look at"]]);

  // ---- L1
  P(1, "", 3, [["Two tasks", "mag", "Gather facts, then communicate", "two tasks"], ["Communication", "talk", "Communication business", "communication business"], ["Consistent", "check", "Say it = write it", "consistent"],
    ["Plain words", "person", "For an ordinary person", "ordinary and reasonable"], ["Businesslike", "tie", "Words, tone, body language", "businesslike"]], "Communication");
  P(1, "Formats", 2, [["Checklist", "list", "Fast; may miss SOP needs", "checklist:"], ["Narrative", "pages", "Complies; slower", "narrative:"], ["Hybrid", "mix", "Both styles", "hybrids"], ["Comment library", "box", "Inspector edits; owns it", "vendor comment"]]);

  // ---- L2 Deficiency statements
  P(2, "", 1, [["Deficiency statements", "star", "Most-read part of the report", "most important part"]], "Deficiency statements");
  P(2, "1. Describe it precisely", 2, [["Bad", "crack", "Vague: which crack?", "bad:"], ["Good", "crack", "Thin crack in veneer mortar", "good:"]]);
  P(2, "2. Explain the implication", 2, [["Implication", "bolt", "Short, clear: shock and fire", "not alarming"], ["Structural", "beam", "Say what you saw; don't predict", "structural:"]]);
  P(2, "3. Recommend an action (the SOP's three options)", 3, [["Repair / replace", "wrench", "Default; don't design fix", "repair or replace"], ["Evaluate", "mag", "Cause unknown: evaluate", "evaluate:"], ["Monitor", "clock", "Say what to watch for", "monitor:"]]);
  P(2, "4. Name the right kind of contractor", 2, [["Trade", "hard", "Plumber, electrician: no names", "plumber, electrician"], ["Engineer?", "beam", "Engineer if no standard fix", "sistering"]]);
  P(2, "5. Location and pictures (optional but helpful)", 2, [["Directions", "house", "Left/right facing from street", "define directions"], ["Photos", "cam", "Photos record that day", "define directions"]]);

  // ---- L3
  PIC("reporting", 3, "", function () { return set([["SOP terms", "book", "Know each term's meaning", "understand what each"]], 1, "SOP terms"); });
  function scale(hl, lbl) {
    var items = [["Not functioning", "stop"], ["Significantly deficient", "warn"], ["Unsafe", "bolt"], ["End of life", "clock"], ["Habitability", "house"], ["Imminent threat", "phone"]];
    var g = grid(items.map(function (t) { return t[0]; }), 3), s = flat() + g.s;
    items.forEach(function (t, i) { var c = g.c(i); s += IC[t[1]](c[0], c[1] - 14); if (i !== hl) s += '<rect x="' + (c[0] - g.w / 2) + '" y="' + (c[1] - 6 - g.h / 2) + '" width="' + g.w + '" height="' + g.h + '" rx="8" fill="#fff" fill-opacity=".6"/>'; });
    lbl.forEach(function (l) { var c = g.c(hl); s += K.lbl([c[0], c[1] + l[2]], 0, 24, wrap(l[0], g.w), l[1]); });
    return s;
  }
  PIC("reporting", 3, "Not functioning properly (as intended)", function () { return K.svg(scale(0, [["Fails its job now", "fails to do its job", 10]]), "Not functioning"); });
  PIC("reporting", 3, "Significantly deficient", function () { return K.svg(scale(1, [["Works now; likely to fail", "likely to fail", 10]]), "Significantly deficient"); });
  PIC("reporting", 3, "Unsafe", function () { return K.svg(scale(2, [["Injury risk in normal use", "significant risk of injury", -12], ["Older: safety upgrade", "safety upgrade", 28]]), "Unsafe"); });
  PIC("reporting", 3, "Near or at end of service life", function () { return K.svg(scale(3, [["Never estimate years", "never estimate", 10]]), "End of life"); });
  PIC("reporting", 3, "Habitability", function () { return K.svg(scale(4, [["Some SOPs: habitability", "habitability", 10]]), "Habitability"); });
  PIC("reporting", 3, "Imminent threats", function () { return K.svg(scale(5, [["Tell occupants/owner now", "imminent threats", 10]]), "Imminent threats"); });

  // ---- L4
  P(4, "", 1, [["Describe systems", "mag", "Enough detail to tell apart", "enough detail"]], "Describing systems");
  P(4, "What to describe", 4, [["Structure", "beam", "Foundation, framing types", "foundation type"], ["Walls", "crack", "EIFS vs stucco; stone", "exterior wall coverings"], ["Roof", "roof", "Roof coverings", "roof coverings"], ["Plumbing", "valve", "Pipes, heater, shutoffs", "plumbing:"],
    ["Electrical", "plug", "Amps, volts, panels, wiring", "electrical:"], ["Heat / cool", "flame", "Type and energy source", "heating and cooling:"], ["Insulation", "batt", "In unfinished spaces", "insulation and vapor"], ["Fireplaces", "chim", "Masonry/prefab; chimney", "fireplaces (masonry"]]);
  P(4, "Methods", 3, [["Attic", "attic", "Entered, from hatch, or not", "attic:"], ["Crawl space", "crawl", "Entered, partly, or not", "crawl space:"], ["Roof", "ladder", "Walked, ladder, ground, drone", "roof:"]]);
  P(4, "Limitations to report", 2, [["Access", "box", "Belongings, locked, unsafe", "access and visibility"], ["Shut down", "stop", "Utilities off: disclaim", "shutdown:"], ["Out of scope", "q", "Disclaim specifically", "out-of-scope items"], ["Environmental", "warn", "Mold, radon, lead: disclaim", "environmental hazards"]]);

  // ---- L5
  P(5, "Required report information", 4, [["Company", "tie", "Legal name; license #", "legal name"], ["Client", "person", "All client names; address", "client names"], ["Date, time", "clock", "Start/end; who was there", "start and end times"], ["SOP", "book", "The one SOP used", "sop used"],
    ["Expectations", "page", "Scope and limits", "sets expectations"], ["Ownership", "lock", "Company owns report", "owns the report"], ["Read it all", "pages", "Read all; act on all", "read the whole"], ["Optional", "star", "Weather, general notes", "optional:"]]);
  P(5, "Tools", 4, [["3-light tester", "plug", "Can be fooled", "three-light"], ["Volt sniffer", "bolt", "Common, not required", "voltage sniffer"], ["Multimeter", "meter", "Not required", "multimeter"], ["Moisture meter", "drop", "Confirm, don't scan", "moisture meter"],
    ["Infrared", "cam", "Emissivity; confirm", "infrared"], ["Probe therm.", "tool", "Temp drop, water temp", "probe thermometer"], ["Gas / CO", "gas", "Confirming only", "combustible gas"], ["Advanced", "dol", "Separate agreement, fee", "advanced tools"]]);
  P(5, "A typical routine (not on the exam outline)", 1, [["Routine", "house", "Outside, garage, attic, top down", "neighborhood"]]);

  // ---- L6
  P(6, "Emergencies", 2, [["Call", "phone", "Call help; notify owner", "imminent danger"], ["Document", "page", "Names, numbers, times", "document everything"]]);
  P(6, "Describing systems", 4, [["Concealed", "hidden", "Say probable; was concealed", "concealed parts"], ["Buried pipes", "pipe", "Service, sewer: not required", "water service pipe"], ["Hot water", "tank", "Tank, tankless, coil", "hot water equipment"], ["Shutoffs", "valve", "Specific location", "shutoff valve locations"],
    ["Cooling", "cond", "Mostly split systems", "split systems"], ["Insulation", "batt", "By type; vapor retarder", "insulation by type"], ["Chimney", "chim", "Gas-only or wood?", "converted for gas"], ["Attic areas", "attic", "Say what wasn't reached", "attic areas"]]);
  P(6, "Limitation statements", 3, [["Not inspected", "stop", "Reason + inspect before closing", "every system not inspected"], ["Terms", "book", "Define special terms", "special meaning"], ["Roof", "ladder", "Walk only if safe", "walking the roof"],
    ["Distribution", "lock", "Restrict who may use it", "restrict distribution"], ["Next buyer", "dol", "Defects matter later", "next buyer"]]);
  P(6, "Running the visit (not on the exam outline, but useful)", 2, [["Conference", "shake", "Set limits with client", "pre-inspection conference"], ["Dishwasher", "dish", "Start it early", "dishwasher early"], ["Floors", "level", "Note sloping floors", "uneven or sloping"], ["Wrap-up", "talk", "Client attends wrap-up", "wrap-up"]]);
})();
