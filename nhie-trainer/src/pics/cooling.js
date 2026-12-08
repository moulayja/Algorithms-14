// Cooling, lessons 0-5. Shared helpers go on K.CL for cooling2.js (and heating).
(function () {
  var K = window.PK, C = K.C, RED = "#C2402F", BLU = "#1B6FB5", CU = "#B87333";
  function flat() { K.view(0, 0, 1); return ""; }
  // outdoor condenser, side view: box with fins and a top fan
  function cond(x, y, w, h) {
    var s = K.R(x, y, w, h, "#C9CED3", ' rx="4"');
    for (var i = x + 6; i < x + w - 4; i += 6) s += K.line([i, y + 10], [i, y + h - 6], "#8E99A3", 1);
    s += K.R(x + 4, y - 6, w - 8, 8, "#5E6A75", ' rx="3"') + K.R(x - 4, y + h, w + 8, 8, C.conc);
    return s;
  }
  // furnace or air handler cabinet with an A-coil box on top and a supply plenum
  function furn(x, y, o) {
    o = o || {}; var s = K.R(x, y + 70, 80, 110, o.col || "#D9DDE1", ' rx="3"') + K.R(x + 10, y + 120, 60, 40, "#BFC5CA");
    s += K.R(x, y + 20, 80, 50, "#C3CAD0") + K.path("M" + (x + 12) + " " + (y + 66) + " L" + (x + 40) + " " + (y + 26) + " L" + (x + 68) + " " + (y + 66), "none", CU, 3);
    if (o.plenum !== false) s += K.R(x - 6, y - 20, 92, 40, "#B9C0C6");
    return s;
  }
  function thermo(x, y, t, col) { return K.circ(x, y, 15, "#fff") + K.txt(x, y + 4, t, 10, col || "#10241F", "middle", 800); }
  function fan(x, y, r) { return K.circ(x, y, r, "#EEF2F4") + K.path("M" + x + " " + y + " l" + r * 0.8 + " -" + r * 0.3 + " M" + x + " " + y + " l-" + r * 0.6 + " -" + r * 0.6 + " M" + x + " " + y + " l-" + r * 0.2 + " " + r * 0.8, "none", "#5E6A75", 3); }
  K.CL = { flat: flat, cond: cond, furn: furn, thermo: thermo, fan: fan, RED: RED, BLU: BLU, CU: CU };
  function cards(names) { var s = "", n = names.length, cols = n > 3 ? Math.ceil(n / 2) : n, w = (464 - (cols - 1) * 8) / cols, rows = n > 3 ? 2 : 1, h = rows === 2 ? 132 : 270; names.forEach(function (t, i) { s += K.card(8 + (i % cols) * (w + 8), 20 + Math.floor(i / cols) * (h + 8), w, h, t); }); return { s: s, c: function (i) { return [8 + (i % cols) * (w + 8) + w / 2, 20 + Math.floor(i / cols) * (h + 8) + h / 2]; }, w: w, h: h }; }
  K.CL.cards = cards;

  // ---- L0 Words
  PIC("cooling", 0, "The main parts", function () {
    var s = flat() + K.R(0, 0, 300, 300, "#F7F3EA", ' stroke-width="0"') + K.R(300, 0, 6, 300, C.wall) + K.soil(306, 250, 174, 50);
    s += furn(110, 80) + K.R(40, 50, 70, 20, "#B9C0C6") + K.R(30, 50, 14, 220, "#B9C0C6") + K.R(200, 70, 60, 14, "#B9C0C6");
    s += K.R(196, 64, 30, 6, "#fff") + K.R(18, 230, 26, 30, "#fff");
    for (var i = 0; i < 4; i++) s += K.line([20, 234 + i * 7], [42, 234 + i * 7], "#7D8A96", 1.5);
    s += cond(360, 180, 100, 70) + K.circ(410, 215, 22, "#9AA6B1");
    s += K.path("M180 125 H330 V230 H360", "none", "#10241F", 9) + K.path("M180 125 H330 V230 H360", "none", "#2B2E35", 7) + K.path("M180 140 H320 V240 H360", "none", CU, 3);
    s += K.path("M180 145 h20 v80", "none", "#F4F4F2", 4);
    s += K.lbl([410, 182], 0, -60, "Condenser unit: outdoor unit", "outdoor unit") + K.lbl([410, 215], -40, 60, "Compressor inside", "squeezes") +
      K.lbl([150, 125], -60, -40, "Evaporator coil (indoor coil)", "indoor coil") + K.lbl([300, 128], 10, -60, "Suction line: big, insulated", "suction line") +
      K.lbl([320, 160], -20, 40, "Liquid line: small, bare", "liquid line") + K.lbl([200, 220], 30, 30, "Condensate drain", "drips") +
      K.lbl([150, 70], 40, -50, "Supply plenum", "plenum") + K.lbl([211, 67], 60, -10, "Register (adjustable)", "register:") + K.lbl([31, 245], 40, 30, "Return grille", "grille");
    return K.svg(s, "Parts of a split system");
  });

  PIC("cooling", 0, "The measures", function () {
    var c = cards(["Btu and tons", "SEER", "HSPF", "Refrigerant"]), s = flat() + c.s;
    s += K.txt(c.c(0)[0], 100, "1 ton =", 14, "#10241F", "middle", 700) + K.txt(c.c(0)[0], 122, "12,000 Btu/h", 16, BLU, "middle", 800);
    s += K.bars([["old", 10, "#B9C0C6"], ["min", 14, "#E07B39"], ["best", 20, "#1B7A46"]], 280, 46, 7, 26, "");
    s += K.txt(c.c(2)[0], 236, "7 – 10", 20, "#10241F", "middle", 800) + K.txt(c.c(3)[0], 222, "R-22 → R-410A", 15, "#10241F", "middle", 800);
    s += K.lbl([c.c(0)[0], 122], 0, 20, "3 tons = 36,000 Btu", "12,000") + K.lbl([380, 80], 0, 60, "Cooling efficiency", "seer") +
      K.lbl([c.c(2)[0], 236], 0, 30, "Heat pump heating", "hspf") + K.lbl([c.c(3)[0], 222], 0, 34, "R-22 phased out", "r-410a");
    return K.svg(s, "Cooling measures");
  });

  PIC("cooling", 0, "Two kinds of load", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Sensible") + K.card(244, 20, 228, 270, "Latent");
    s += K.circ(70, 80, 24, "#F2C14E") + K.R(110, 110, 80, 90, "#BFE0F2") + K.R(150, 120, 10, 100, "#fff", ' rx="5"') + K.circ(155, 222, 10, RED) + K.R(152, 150, 4, 70, RED);
    for (var i = 0; i < 12; i++) s += K.circ(280 + (i % 4) * 46, 90 + Math.floor(i / 4) * 40, 6, "#7FC4E8");
    s += K.lbl([155, 180], 0, 80, "Heat a thermometer shows", "thermometer") + K.lbl([350, 130], 0, 110, "Water vapor to remove", "water vapor");
    return K.svg(s, "Sensible and latent load");
  });

  PIC("cooling", 0, "Scope", function () {
    var s = flat() + K.card(8, 20, 228, 270, "In scope") + K.card(244, 20, 228, 270, "Out of scope");
    s += cond(40, 170, 90, 60) + K.R(150, 80, 70, 26, "#F4F4F2", ' rx="8"') + K.R(140, 150, 70, 40, "#D9DDE1");
    s += K.R(300, 80, 120, 120, "#BFE0F2") + K.R(310, 150, 100, 50, "#D9DDE1") + K.bad([440, 50]);
    s += K.lbl([85, 180], 0, -100, "Central, through-wall, mini-split", "central systems") + K.lbl([360, 175], 0, 80, "Window units: report present", "window units");
    return K.svg(s, "What cooling is in scope");
  });

  // ---- L1 Types
  PIC("cooling", 1, "Common types", function () {
    var c = cards(["Split", "Package", "Heat pump", "Mini-split", "Dual fuel"]), s = flat() + c.s, p;
    p = c.c(0); s += cond(p[0] - 70, p[1] + 10, 50, 36) + K.R(p[0] + 20, p[1] - 30, 40, 70, "#D9DDE1");
    p = c.c(1); s += K.R(p[0] - 45, p[1] - 10, 90, 50, "#C9CED3", ' rx="4"');
    p = c.c(2); s += cond(p[0] - 30, p[1] - 10, 60, 44) + K.arrow([p[0] - 40, p[1] - 30], [p[0] - 10, p[1] - 30], BLU, 2) + K.arrow([p[0] + 40, p[1] - 30], [p[0] + 10, p[1] - 30], RED, 2);
    p = c.c(3); s += K.R(p[0] - 50, p[1] - 30, 70, 22, "#F4F4F2", ' rx="8"') + cond(p[0] + 20, p[1] + 4, 40, 30);
    p = c.c(4); s += cond(p[0] - 60, p[1] + 6, 44, 30) + K.R(p[0] + 10, p[1] - 30, 40, 66, "#D9DDE1") + K.path("M" + (p[0] + 30) + " " + (p[1] + 10) + " q-6 -10 0 -18 q6 8 0 18", "#F2C14E", "#E07B39");
    var L = [["Coil inside, condenser outside", "split system"], ["All in one cabinet; gas pack", "package system"], ["Cools and heats", "cools and heats"], ["Heads, no ducts", "mini-split"], ["Heat pump + furnace", "dual fuel"]];
    L.forEach(function (l, i) { var q = c.c(i); s += K.lbl([q[0], q[1] + 20], 0, 42, l[0], l[1]); });
    return K.svg(s, "Types of cooling systems");
  });

  PIC("cooling", 1, "Heat pump sources", function () {
    var s = flat() + K.soil(0, 170, 480, 130) + '<path d="M0 170 h480" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.R(150, 70, 140, 100, C.wall) + K.poly([[136, 74], [220, 24], [304, 74]], C.roof) + cond(60, 130, 60, 40);
    s += K.path("M210 170 V250 H260 V200 H300 V250 H340 V200 H380 V250 H410 V200", "none", "#2B2E35", 3);
    s += K.path("M290 140 H420 V170", "none", "#2B2E35", 3) + K.R(400, 150, 80, 30, "#7FC4E8", ' rx="12" stroke="#1B6FB5"');
    s += K.lbl([90, 132], -20, -70, "Air-source: most common; heat\nstrips below ~30 F", "air-source") + K.lbl([300, 240], 40, 40, "Ground-source: closed loop", "ground-source") +
      K.lbl([440, 165], 0, -110, "Water-source: lake, well", "water-source") + K.lbl([300, 200], 60, -60, "Up to ~50% more efficient", "50%") +
      K.lbl([220, 110], -100, 0, "Run; report leaks; HVAC pro", "qualified hvac");
    return K.svg(s, "Heat pump sources");
  });

  PIC("cooling", 1, "Regional and uncommon", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Evaporative cooler") + K.card(244, 20, 228, 270, "Uncommon");
    s += K.R(60, 80, 120, 110, "#C9CED3", ' rx="6"'); for (var i = 0; i < 6; i++) s += K.line([70 + i * 20, 90], [70 + i * 20, 180], "#B59E74", 6);
    s += K.drops(80, 60, 5) + K.R(300, 80, 120, 40, "#fff", ' rx="8"') + K.R(300, 140, 120, 40, "#fff", ' rx="8"') + K.R(300, 200, 120, 40, "#fff", ' rx="8"');
    s += K.txt(360, 105, "Radiant", 12, "#10241F", "middle", 700) + K.txt(360, 165, "Absorption", 12, "#10241F", "middle", 700) + K.txt(360, 225, "High velocity", 12, "#10241F", "middle", 700);
    s += K.lbl([120, 150], 0, 100, "Air through wet pads; dry climates", "wet pads") + K.lbl([360, 250], 0, 24, "Disclaim; recommend a contractor", "radiant");
    return K.svg(s, "Evaporative and uncommon");
  });

  // ---- L2 How it works
  PIC("cooling", 2, "Four facts everything rests on", function () {
    var c = cards(["Heat", "Vapor", "Dew point", "Hot air rises", "Phase change"]), s = flat() + c.s, p;
    p = c.c(0); s += K.circ(p[0] - 40, p[1], 16, RED) + K.circ(p[0] + 40, p[1], 16, BLU) + K.arrow([p[0] - 20, p[1]], [p[0] + 20, p[1]], "#10241F", 2);
    p = c.c(1); for (var i = 0; i < 9; i++) s += K.circ(p[0] - 60 + (i % 3) * 10, p[1] - 10 + Math.floor(i / 3) * 10, 3, "#7FC4E8"); s += K.circ(p[0] + 40, p[1], 3, "#7FC4E8") + K.arrow([p[0] - 20, p[1]], [p[0] + 20, p[1]], "#10241F", 2);
    p = c.c(2); s += K.R(p[0] - 20, p[1] - 30, 40, 50, "#BFE0F2") + K.drops(p[0] - 14, p[1] + 2, 3);
    p = c.c(3); s += K.arrow([p[0], p[1] + 30], [p[0], p[1] - 30], RED, 3);
    p = c.c(4); s += K.R(p[0] - 50, p[1] - 10, 30, 20, "#7FC4E8") + K.arrow([p[0] - 16, p[1]], [p[0] + 16, p[1]], "#10241F", 2) + K.circ(p[0] + 36, p[1], 12, "#E8F1F5");
    [["Hot → cold", "hot to cold"], ["More → less", "where there is more"], ["Cool to dew point: water", "dew point"], ["Stack effect", "stack effect"], ["Liquid → gas takes heat", "liquid to a gas"]].forEach(function (l, i) { var q = c.c(i); s += K.lbl([q[0], q[1] + 24], 0, 36, l[0], l[1]); });
    return K.svg(s, "Four facts");
  });

  // the refrigeration loop: o.heat true = heat pump heating (arrows reversed)
  function loop(o) {
    o = o || {}; var s = flat() + K.R(0, 0, 240, 300, "#F7F3EA", ' stroke-width="0"') + K.R(240, 0, 6, 300, C.wall);
    s += K.R(40, 60, 120, 60, "#D9DDE1") + K.path("M50 110 L100 70 L150 110", "none", CU, 4) + K.txt(100, 140, "indoor coil", 10, "#4A5A63", "middle");
    s += cond(300, 150, 140, 90) + K.circ(400, 196, 20, "#5E6A75") + K.R(320, 168, 40, 50, "#E8EBEE", ' rx="4"') + K.txt(340, 196, "comp", 9, "#10241F", "middle", 700);
    s += K.path("M160 80 H300 V175 H320", "none", "#2B2E35", 8) + K.path("M150 110 H270 V210 H300", "none", CU, 3) + K.R(140, 104, 14, 14, "#7D8A96");
    var hot = o.heat ? BLU : RED, cold = o.heat ? RED : BLU;
    s += K.arrow(o.heat ? [200, 80] : [260, 80], o.heat ? [260, 80] : [200, 80], BLU, 2.4) + K.arrow(o.heat ? [250, 110] : [190, 110], o.heat ? [190, 110] : [250, 110], RED, 2.4);
    return s;
  }
  K.CL.loop = loop;
  PIC("cooling", 2, "Cooling, step by step", function () {
    var s = loop() + K.path("M440 160 l20 -10 m-20 30 l20 0 m-20 20 l20 10", "none", RED, 2);
    s += K.lbl([340, 196], -20, 80, "1. Compressor: hot, high pressure gas", "compressor takes") + K.lbl([440, 170], -10, -110, "2. Condenser coil: heat out, gas → liquid", "condenser coil") +
      K.lbl([230, 110], -40, 80, "3. Liquid line, indoors", "liquid line") + K.lbl([147, 111], -60, 110, "4. Metering device (TXV)", "metering device") +
      K.lbl([100, 80], 0, -60, "4. Evaporator: liquid boils, takes heat", "evaporator coil") + K.lbl([230, 80], 40, -50, "5. Suction line back", "suction line and the loop");
    return K.svg(s, "The cooling cycle");
  });

  PIC("cooling", 2, "Heat pump in heating", function () {
    var s = loop({ heat: true });
    s += K.R(360, 112, 30, 20, "#F2C14E") + thermo(440, 60, "35°", BLU);
    s += K.lbl([375, 122], -60, -80, "Reversing valve swaps jobs", "reversing valve") + K.lbl([440, 60], -20, 60, "Colder = less heat; 30s F not enough", "in the 30s");
    return K.svg(s, "Heat pump heating");
  });

  PIC("cooling", 2, "Defrost", function () {
    var s = flat() + K.soil(0, 250, 480, 50) + cond(160, 120, 180, 130);
    for (var i = 0; i < 20; i++) s += K.circ(170 + (i * 37) % 160, 140 + (i * 23) % 100, 4, "#FFFFFF");
    s += K.path("M200 110 q8 -14 0 -28 M250 110 q8 -14 0 -28 M300 110 q8 -14 0 -28", "none", "#B9C0C6", 3) + thermo(420, 60, "32°", BLU);
    s += K.lbl([250, 180], 0, 100, "Frost below ~32 F: runs cooling briefly", "frost") + K.lbl([250, 90], 80, -50, "Steam, water: normal", "steam");
    return K.svg(s, "Defrost");
  });

  // ---- L3 Sizing and labels
  PIC("cooling", 3, "Sizing", function () {
    var s = flat() + K.txt(240, 16, "Load 3 tons: what was installed?", 13, "#10241F", "middle", 800);
    s += K.R(40, 60, 400, 30, "#F4F4F2") + K.R(140, 60, 100, 30, "#F6D7D2") + K.R(240, 60, 100, 30, "#DDEFE6") + K.R(340, 60, 100, 30, "#F6D7D2");
    [1, 2, 3, 4, 5].forEach(function (t, i) { s += K.txt(40 + i * 100, 108, t + " t", 11, "#4A5A63", "middle", 700); });
    s += K.R(40, 140, 160, 120, "#fff", ' rx="6"'); ["Manual J: load", "Manual S: equipment", "Manual D: ducts"].forEach(function (t, i) { s += K.txt(52, 170 + i * 30, t, 12, "#10241F", "start", 700); });
    s += K.R(280, 160, 160, 60, "#fff", ' rx="6"') + K.txt(360, 194, "1 ton / 500 sq ft?", 12, "#10241F", "middle", 700) + K.bad([440, 160]);
    s += K.lbl([290, 75], -20, -42, "Within about 1/2 ton", "half a ton") + K.lbl([180, 75], -20, 46, "Too small: runs constantly", "runs constantly") +
      K.lbl([400, 75], 0, -42, "Too big: short-cycling, damp", "short-cycling") + K.lbl([120, 170], 0, 95, "Load by Manual J", "manual j") +
      K.lbl([360, 220], 0, 40, "Rules of thumb: unreliable", "rules of thumb") + K.lbl([440, 90], -10, 40, "Not required; spot one far off", "far off");
    return K.svg(s, "Sizing");
  });

  PIC("cooling", 3, "Reading the labels", function () {
    var s = flat() + K.R(20, 30, 260, 150, "#F4F4F2", ' rx="6"');
    s += K.txt(36, 60, "MODEL  XYZ036A1", 14, "#10241F", "start", 800) + K.txt(36, 90, "SERIAL  1408E12345", 14, "#10241F", "start", 800) + K.txt(36, 120, "MIN CIRCUIT AMPACITY 18", 11, "#10241F", "start", 700) + K.txt(36, 142, "MAX BREAKER 30 A", 11, RED, "start", 800);
    s += K.R(124, 48, 26, 16, "#F2C14E", ' fill-opacity=".5"');
    s += cond(380, 222, 80, 48) + K.R(400, 120, 60, 70, "#D9DDE1") + K.txt(420, 292, "2019", 12, "#10241F", "middle", 800) + K.txt(430, 114, "2004", 12, "#10241F", "middle", 800);
    s += K.lbl([137, 56], 160, -30, "36 = 36,000 Btu = 3 tons", "36,000") + K.lbl([150, 86], 150, 10, "Date hides in the serial number", "serial number") +
      K.lbl([80, 138], -40, 70, "Max breaker on the label", "maximum breaker") + K.lbl([400, 150], -20, 50, "Indoor and outdoor: different ages", "different ages") +
      K.lbl([420, 245], -60, 30, "Age: judge end of service life", "end of service life");
    return K.svg(s, "Reading the data plate");
  });

  PIC("cooling", 3, "Service life", function () {
    var s = flat() + K.bars([["Condenser", 15, BLU], ["Near salt water", 5, RED], ["Furnace, air handler, coil", 20, "#1B7A46"]], 200, 80, 11, 50, " yr");
    s += K.lbl([365, 90], 0, -50, "Condenser ~15 years", "15 years") + K.lbl([255, 140], 60, 30, "As little as 5 near salt water", "salt water");
    return K.svg(s, "Cooling service life");
  });

  // ---- L4 Operating
  PIC("cooling", 4, "Two tasks", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Operate normally") + K.card(244, 20, 228, 270, "Open homeowner panels");
    s += K.R(80, 100, 80, 100, "#F4F4F2", ' rx="8"') + K.txt(120, 155, "72°", 20, "#10241F", "middle", 800);
    s += furn(318, 60, { plenum: false }) + K.R(312, 150, 92, 80, "#E6EAEE", ' rx="2"') + K.path("M404 150 l30 -20", "none", "#10241F", 2);
    s += K.lbl([120, 150], 0, 90, "Use the thermostat", "thermostat") + K.lbl([358, 190], 0, 80, "Not sealed: open it; else report", "access panels");
    return K.svg(s, "Inspect and operate");
  });

  PIC("cooling", 4, "Before you start", function () {
    var s = flat() + K.soil(0, 250, 480, 50) + cond(150, 130, 180, 120) + K.path("M170 150 l40 30 m40 -20 l30 40", "none", "#8E5C00", 3) + K.R(260, 220, 40, 30, "#A0522D", ' fill-opacity=".6"') + K.bad([350, 120]);
    s += K.lbl([240, 190], 0, -130, "Bad disrepair: may not run it; report why", "disrepair");
    return K.svg(s, "Look before you run it");
  });

  PIC("cooling", 4, "The 60 degree guide", function () {
    var s = flat() + K.R(60, 40, 24, 200, "#fff", ' rx="12"') + K.circ(72, 250, 20, BLU) + K.R(66, 150, 12, 100, BLU) + K.line([84, 150], [110, 150], RED, 2) + K.txt(116, 154, "60 F", 14, RED, "start", 800);
    s += K.R(220, 80, 100, 120, "#E8EBEE", ' rx="10"') + K.path("M240 160 q20 -20 40 0 q20 20 30 -10", "none", "#7FC4E8", 6) + K.bad([320, 80]);
    s += K.R(360, 70, 100, 110, "#fff", ' rx="6"') + K.R(360, 70, 100, 26, RED) + K.txt(410, 140, "75°", 20, "#10241F", "middle", 800) + K.txt(410, 88, "yesterday", 11, "#fff", "middle", 700);
    s += K.lbl([270, 160], -40, 80, "Slugging: liquid in compressor", "slugging") + K.lbl([410, 140], 0, 100, "Warm yesterday? You may run it", "yesterday");
    return K.svg(s, "The 60 degree guide");
  });

  PIC("cooling", 4, "Heat pumps", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Both modes") + K.card(165, 20, 150, 270, "Wait") + K.card(322, 20, 150, 270, "Heat strips");
    s += K.arrow([50, 110], [110, 110], BLU, 3) + K.arrow([110, 150], [50, 150], RED, 3);
    s += K.circ(240, 130, 40, "#fff") + K.path("M240 130 V100 M240 130 L262 140", "none", "#10241F", 3) + K.txt(240, 200, "5 min", 16, "#10241F", "middle", 800);
    for (var i = 0; i < 4; i++) s += K.path("M350 " + (90 + i * 30) + " q12 -10 24 0 t24 0 t24 0 t24 0", "none", "#E07B39", 4);
    s += K.lbl([83, 130], 0, 100, "Run both; heat above 80 F: care", "both modes") + K.lbl([240, 200], 0, 50, "Let pressures settle", "5 minutes") + K.lbl([397, 140], 0, 100, "Test below ~80 F or report", "backup heat strips");
    return K.svg(s, "Testing heat pumps");
  });

  PIC("cooling", 4, "Other equipment", function () {
    var c = cards(["Package", "Window", "Mini-split", "New condenser", "Evaporative"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 50, p[1] - 10, 70, 40, "#C9CED3") + K.R(p[0] + 20, p[1] - 20, 20, 30, "#9AA6B1");
    p = c.c(1); s += K.R(p[0] - 40, p[1] - 20, 80, 50, "#BFE0F2") + K.R(p[0] - 30, p[1], 60, 30, "#D9DDE1") + K.bad([p[0] + 50, p[1] - 30]);
    p = c.c(2); s += K.R(p[0] - 40, p[1] - 26, 80, 24, "#F4F4F2", ' rx="8"');
    p = c.c(3); s += cond(p[0] - 60, p[1] - 10, 50, 36) + K.R(p[0] + 10, p[1] - 30, 40, 66, "#E2C9A8") + K.txt(p[0] - 35, p[1] - 20, "A", 10, "#10241F", "middle", 800) + K.txt(p[0] + 30, p[1] - 36, "B", 10, "#10241F", "middle", 800);
    p = c.c(4); s += K.R(p[0] - 30, p[1] - 20, 60, 40, "#C9CED3") + K.R(p[0] + 40, p[1] - 40, 8, 60, "#5E6A75");
    [["Shroud intact, watertight", "duct shroud"], ["Out of scope", "window units"], ["Head 5–6 ft up", "mini-split indoor heads"], ["Mixed brands; check breaker", "mixing makers"], ["10 ft from vents, flues", "evaporative coolers"]].forEach(function (l, i) { var q = c.c(i); s += K.lbl([q[0], q[1] + 20], 0, 40, l[0], l[1]); });
    return K.svg(s, "Other cooling equipment");
  });

  // ---- L5 Temperature drop, access
  PIC("cooling", 5, "Temperature drop", function () {
    var s = flat() + furn(200, 90) + K.R(150, 220, 50, 30, "#B9C0C6") + K.R(120, 140, 30, 110, "#B9C0C6");
    s += thermo(240, 50, "57°", BLU) + K.line([240, 65], [240, 80]) + thermo(110, 120, "75°", RED) + K.line([125, 128], [135, 150]);
    s += K.dim([290, 70], [290, 110], "≥ 12\"", 6, 0, "start") + K.circ(410, 60, 24, "#fff") + K.path("M410 60 V42 M410 60 L424 66", "none", "#10241F", 2) + K.txt(410, 100, "15 min", 12, "#10241F", "middle", 800);
    s += K.R(330, 170, 140, 110, "#fff", ' rx="6"') + K.txt(400, 196, "Dry 18–24 F", 12, "#10241F", "middle", 700) + K.txt(400, 218, "Humid 15–20 F", 12, "#10241F", "middle", 700);
    s += K.lbl([175, 85], -20, -60, "Return minus supply, across the coil", "difference between return") + K.lbl([410, 60], -50, 50, "Run 15 minutes first", "15 minutes") +
      K.lbl([290, 90], 40, 20, "Probes in plenums, 12\" from coil", "12 inches from the coil") + K.lbl([400, 206], 0, 60, "Normal ranges", "18 to 24") +
      K.lbl([140, 190], -40, 70, "Low airflow raises the drop", "low airflow") + K.lbl([240, 50], -140, 10, "Out of scope, but prudent", "prudent") +
      K.lbl([400, 230], -60, 56, "Normal drop ≠ system fine", "does not prove");
    return K.svg(s, "Temperature drop");
  });

  PIC("cooling", 5, "Current draw", function () {
    var s = flat() + cond(160, 120, 160, 120) + K.R(330, 100, 50, 80, "#F2C14E", ' rx="8"') + K.R(338, 110, 34, 22, "#BFE0F2") + K.path("M355 180 V210 H300", "none", "#10241F", 3) + K.circ(300, 210, 14, "none", ' stroke="#10241F" stroke-width="3"');
    s += K.lbl([355, 120], 20, -70, "Compressor amps: out of scope", "compressor amps");
    return K.svg(s, "Current draw");
  });

  PIC("cooling", 5, "Access to appliances", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F2E6CF", ' stroke-width="0"') + K.txt(240, 20, "Attic, seen from above", 12, "#10241F", "middle", 700);
    s += K.R(40, 120, 50, 70, "#fff") + K.R(90, 140, 230, 30, "#C9A15E") + K.R(320, 100, 80, 110, "#D9DDE1") + K.R(320, 210, 80, 60, "#DDEFE6", ' stroke="#1B7A46" stroke-dasharray="4 3"');
    s += K.dim([90, 110], [320, 110], "≤ 20 ft", 0, -6);
    s += K.lbl([65, 155], -10, 90, "Opening ≥ 20 × 30 (crawl 22 × 30)", "20 by 30") + K.lbl([200, 110], 0, -60, "Unit within 20 ft", "within 20 feet") +
      K.lbl([360, 240], -80, 40, "30 × 30 service space", "30 by 30") + K.lbl([200, 155], 0, 60, "Floored path 24\" wide", "24 inches wide");
    return K.svg(s, "Access to appliances");
  });
})();
