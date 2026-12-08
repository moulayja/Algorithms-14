// Plumbing, lessons 0-6. Shared helpers go on K.PL for plumbing2.js.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, cards = L.cards, RED = L.RED, BLU = L.BLU, CU = L.CU, GRY = "#9AA6B1", WH = "#F4F4F2", ABS = "#2B2E35";
  // any number of cards in a grid
  function grid(names, cols) {
    var n = names.length, rows = Math.ceil(n / cols), w = (464 - (cols - 1) * 8) / cols, h = (280 - (rows - 1) * 8) / rows, s = "";
    names.forEach(function (t, i) { s += K.card(8 + (i % cols) * (w + 8), 12 + Math.floor(i / cols) * (h + 8), w, h, t); });
    return { s: s, w: w, h: h, c: function (i) { return [8 + (i % cols) * (w + 8) + w / 2, 12 + Math.floor(i / cols) * (h + 8) + h / 2 + 6]; } };
  }
  function pipe(d, col, w) { return K.path(d, "none", "#10241F", (w || 6) + 2) + K.path(d, "none", col, w || 6); }
  // P-trap under a fixture outlet at (x, y)
  function ptrap(x, y, col) { return pipe("M" + x + " " + y + " v24 a12 12 0 0 0 24 0 v-6 h40", col || WH, 6); }
  function sink(x, y) { return K.R(x, y, 90, 14, "#fff", ' rx="4"') + K.path("M" + (x + 8) + " " + (y + 14) + " q37 30 74 0", "#fff", "#10241F", 1.2) + K.path("M" + (x + 45) + " " + y + " v-18 h16", "none", "#7D8A96", 4); }
  function toilet(x, y) { return K.R(x, y, 44, 54, "#fff", ' rx="4"') + K.path("M" + (x - 4) + " " + (y + 60) + " h60 q-6 30 -30 34 h-14 v20 h-12 v-20 q-10 -10 -4 -34z", "#fff", "#10241F", 1.2) + K.R(x - 6, y + 54, 64, 8, "#fff", ' rx="3"'); }
  function heater(x, y, h) { h = h || 150; return K.R(x, y, 80, h, "#E6E8EA", ' rx="10"') + K.R(x + 30, y - 16, 6, 18, CU) + K.R(x + 50, y - 16, 6, 18, CU); }
  function ground(y, c) { return K.R(0, y, 480, 300 - y, c || C.conc); }
  K.PL = { grid: grid, pipe: pipe, ptrap: ptrap, sink: sink, toilet: toilet, heater: heater, ground: ground, GRY: GRY, WH: WH, ABS: ABS };

  // ---- L0 Scope and words
  PIC("plumbing", 0, "Scope", function () {
    var s = flat() + K.R(20, 40, 440, 220, C.air) + K.poly([[10, 40], [240, 8], [470, 40]], "#5A5F6A") + ground(260, "#C9A97A");
    s += sink(80, 120) + toilet(240, 116) + heater(360, 100, 140);
    s += pipe("M30 280 V200 H470", BLU, 4) + pipe("M125 200 V140 M262 200 V140", BLU, 3);
    s += pipe("M160 160 H200 V246 H330 M300 236 V246 M300 236 V20", GRY, 8) + pipe("M330 246 H470", GRY, 8);
    s += K.lbl([300, 30], 30, 20, "Water supply, DWV, fixtures", "drain-waste-vent") + K.lbl([400, 170], -40, -150, "Visible parts only", "in scope");
    return K.svg(s, "The plumbing system");
  });

  PIC("plumbing", 0, "Terms", function () {
    var g = grid(["Bathrooms", "Service pipe", "Building drain", "Soil / stack", "Trap arm", "Bends", "Solder / braze", "Cross-conn.", "Air gap", "Flow", "Drainage", "Expansion", "Pressure", "Water hammer", "Schedule"], 5), s = flat() + g.s, c;
    var ic = [
      function (x, y) { return K.R(x - 30, y - 18, 22, 26, "#fff") + K.R(x + 2, y - 18, 28, 26, "#7FC4E8"); },
      function (x, y) { return pipe("M" + (x - 34) + " " + y + " H" + (x + 34), BLU, 4) + K.R(x - 6, y - 8, 12, 16, "#7D8A96"); },
      function (x, y) { return pipe("M" + (x - 34) + " " + (y - 4) + " H" + (x + 34), GRY, 6) + K.line([x + 8, y - 22], [x + 8, y + 10], "#10241F", 2); },
      function (x, y) { return pipe("M" + x + " " + (y - 26) + " V" + (y + 6), GRY, 7); },
      function (x, y) { return pipe("M" + (x - 30) + " " + (y - 20) + " v14 a8 8 0 0 0 16 0 h40", WH, 4); },
      function (x, y) { return pipe("M" + (x - 26) + " " + (y - 22) + " v16 q0 12 12 12 h34", GRY, 6); },
      function (x, y) { return pipe("M" + (x - 34) + " " + (y - 6) + " H" + (x + 34), CU, 5) + K.HT.flame(x, y - 16, "#3D7BD9", 16); },
      function (x, y) { return K.path("M" + (x - 30) + " " + (y - 20) + " v20 h40", "none", BLU, 3) + K.R(x + 10, y - 10, 24, 20, "#9C7B3E"); },
      function (x, y) { return K.R(x - 30, y - 4, 60, 14, "#fff") + K.path("M" + (x - 6) + " " + (y - 26) + " v10", "none", "#7D8A96", 4) + K.dim([x + 14, y - 16], [x + 14, y - 4], "", 0, 0); },
      function (x, y) { return K.drops(x - 20, y - 18, 4, "#5AA9E6"); },
      function (x, y) { return K.circ(x, y - 8, 14, "#7FC4E8") + K.arrow([x, y - 8], [x + 10, y + 4], "#10241F", 2); },
      function (x, y) { return K.R(x - 14, y - 26, 28, 34, "#E6E8EA", ' rx="6"') + K.arrow([x + 16, y - 10], [x + 32, y - 10], RED, 2); },
      function (x, y) { return K.circ(x, y - 8, 16, "#fff") + K.line([x, y - 8], [x + 10, y - 18], RED, 2); },
      function (x, y) { return pipe("M" + (x - 34) + " " + (y - 8) + " H" + (x + 20), BLU, 4) + K.path("M" + (x + 22) + " " + (y - 18) + " l6 10 l-6 10", "none", RED, 2); },
      function (x, y) { return K.circ(x - 14, y - 8, 12, "#fff") + K.circ(x - 14, y - 8, 9, C.air) + K.circ(x + 16, y - 8, 12, "#fff") + K.circ(x + 16, y - 8, 6, C.air); }
    ];
    var L2 = [["Half, 3/4 and full baths", "half bath"], ["Service: meter to shutoff", "water service pipe"], ["Lowest drain, 30\" outside", "building drain:"], ["Soil = toilet; stack", "soil) pipe"],
      ["Trap arm; branch drain", "trap arm"], ["1/4 bend = 90°", "bends change"], ["Solder < 800 F; braze >", "soldering"], ["Cross-connection, backflow", "cross-connection"],
      ["Air gap: spout to rim", "air gap:"], ["Tub 4, shower 2.5 gpm", "functional flow"], ["Drains as fast as it fills", "functional drainage"], ["50 gal grows ~1/2 gal", "thermal expansion"],
      ["Over 80 psi: regulator", "maximum water pressure"], ["Hammer: arrestor", "water hammer"], ["Sch 40 thinner than 80", "schedule 40"]];
    for (var i = 0; i < 15; i++) { c = g.c(i); s += ic[i](c[0], c[1]); s += K.lbl([c[0], c[1] + 10], 0, 22, L2[i][0], L2[i][1]); }
    return K.svg(s, "Plumbing words");
  });

  // ---- L1 Supply pipes
  PIC("plumbing", 1, "General rules", function () {
    var s = flat() + K.R(0, 0, 480, 200, C.air) + K.R(0, 200, 480, 100, "#C9A97A") + K.R(40, 20, 30, 180, C.wood) + K.R(160, 20, 30, 180, C.wood) + K.R(300, 150, 40, 150, C.conc);
    s += pipe("M0 90 H300", CU, 5) + K.R(36, 80, 38, 22, "#B9C0C6") + K.fluff(210, 70, 70, 40, "#F2B8C6");
    s += pipe("M300 250 H480", BLU, 5) + K.R(294, 242, 52, 16, "#E9B30C") + K.line([0, 220], [480, 220], "#7D8A96", 1.5, "6 4") + K.txt(470, 214, "frost line", 10, "#10241F", "end", 700);
    s += K.circ(175, 90, 6, "#fff");
    s += K.lbl([245, 90], 0, -60, "Insulate; ≥ 12\" deep or below frost", "freeze protection") + K.lbl([55, 91], 0, 100, "Steel plate if < 1 1/4\" from face", "puncture protection") +
      K.lbl([175, 90], 20, 70, "Holes a bit big (no clicking)", "slightly larger") + K.lbl([320, 250], 0, -60, "Sleeve through foundation", "sleeve");
    return K.svg(s, "Supply pipe rules");
  });

  function rack(hl) {
    var P = [["Copper", CU, 0], ["CPVC", "#F2E3B0", 0], ["Galvanized", "#9AA6B1", 1], ["PEX", RED, 0], ["Polybutylene", "#8E9DB0", 0], ["Brass / lead", "#D9B44A", 1]];
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"');
    P.forEach(function (p, i) { var y = 30 + i * 44; s += pipe("M150 " + y + " H450", p[1], 14); if (p[2]) for (var x = 160; x < 200; x += 5) s += K.line([x, y - 7], [x - 3, y + 7], "#10241F", 1); s += K.txt(140, y + 4, p[0], 12, "#10241F", "end", hl === i ? 900 : 600); });
    return s;
  }
  PIC("plumbing", 1, "Copper (since the 1930s, common since the 1950s)", function () {
    var s = rack(0) + K.R(380, 20, 20, 20, "#7D8A96");
    s += K.lbl([300, 30], 0, 50, "Support 6' horiz., 10' vert.; K, L buried", "6 feet horizontally") + K.lbl([250, 30], -30, 90, "Pinholes; green stains", "pinholes") + K.lbl([390, 30], 20, 130, "Steel touch: dielectric fitting", "dielectric");
    return K.svg(s, "Copper pipe");
  });
  PIC("plumbing", 1, "CPVC (since the 1960s)", function () { return K.svg(rack(1) + K.lbl([300, 74], 0, 40, "Cream/yellow; 180 F; support 3'", "cream or yellow"), "CPVC"); });
  PIC("plumbing", 1, "Galvanized steel (about 1860 to 1960)", function () { return K.svg(rack(2) + K.lbl([300, 118], 0, 40, "Threaded; ~50 yr; rusts inside", "dull gray, threaded"), "Galvanized"); });
  PIC("plumbing", 1, "PEX (common since the 2000s)", function () { return K.svg(rack(3) + K.R(330, 154, 14, 16, "#D9B44A") + K.lbl([337, 162], 0, 40, "Support 32\"; brass fittings dezincify", "dezincification"), "PEX"); });
  PIC("plumbing", 1, "Polybutylene, PB (late 1970s to mid-1990s)", function () { return K.svg(rack(4) + K.R(330, 196, 14, 18, "#C9CED3") + K.lbl([337, 206], 0, -40, "Blue-gray; known problem", "blue-gray"), "Polybutylene"); });
  PIC("plumbing", 1, "Others", function () { return K.svg(rack(5) + K.lbl([300, 250], 0, -36, "Brass golden; lead soft: report", "brass (pre-1930s)"), "Brass and lead"); });
  PIC("plumbing", 1, "Water connectors and valves", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + sink(60, 90) + K.path("M120 104 v40 q0 10 -10 10 h0 v60", "none", "#B9C0C6", 4) + K.R(100, 214, 20, 12, "#7D8A96") + K.R(80, 220, 30, 4, CU);
    s += K.R(300, 100, 40, 20, "#E07B39") + pipe("M260 110 H380", CU, 6) + K.R(300, 180, 40, 26, "#B1342A", ' rx="6"') + pipe("M260 193 H380", CU, 6);
    s += K.lbl([115, 180], 40, 70, "Supply tube 12–60\"; no kinks", "supply tubes") + K.lbl([320, 110], 30, -60, "Ball, gate, globe... don't operate", "ball (quarter turn)");
    return K.svg(s, "Connectors and valves");
  });
  PIC("plumbing", 1, "Report these", function () {
    var s = rack(-1) + K.R(340, 16, 12, 28, "#7D8A96") + K.bad([346, 4 + 50]) + K.path("M200 250 q40 30 80 0 t80 0", "none", "#3E8E41", 6);
    s += K.lbl([280, 255], 0, 30, "Leaks, rust, no dielectric, garden hose", "garden hose");
    return K.svg(s, "Supply pipe defects");
  });

  // ---- L2 Faucets, tubs, showers, sinks
  PIC("plumbing", 2, "Faucets", function () {
    var s = flat() + K.R(0, 0, 330, 300, "#E7EEF2", ' stroke-width="0"') + K.R(330, 0, 150, 300, "#F3E7D3", ' stroke-width="0"') + K.R(330, 0, 8, 300, "#C9A97A");
    s += sink(30, 170) + K.R(60, 140, 14, 10, RED) + K.R(110, 140, 14, 10, BLU) + K.R(150, 40, 150, 260, "#fff");
    s += K.circ(225, 150, 16, "#D9DDE1") + K.path("M225 190 v14 h-20", "none", "#7D8A96", 5) + K.R(220, 60, 10, 30, "#7D8A96") + K.circ(225, 92, 10, "#9AA6B1") + K.R(222, 176, 6, 10, "#5E6A75");
    s += K.R(400, 150, 30, 16, "#7D8A96") + K.circ(415, 140, 9, "#B1342A");
    s += K.lbl([75, 152], -10, -108, "Compression, ball, cartridge, disc", "four types") + K.lbl([90, 186], -10, 90, "Sink 2.2 gpm; aerator", "2.2 gpm") +
      K.lbl([67, 145], -20, 60, "Hot left, cold right", "hot on the left") + K.lbl([225, 150], 0, -130, "Anti-scald: max 120 F", "anti-scald") +
      K.lbl([225, 180], 0, 80, "Diverter drip OK", "diverter") + K.lbl([415, 158], -20, 70, "Frost-free hose bibb", "frost-free");
    return K.svg(s, "Faucets");
  });
  PIC("plumbing", 2, "Bathtubs", function () {
    var s = flat() + ground(250, C.wood) + K.R(60, 150, 300, 100, "#fff", ' rx="10"') + K.R(70, 200, 270, 20, "#CFE7F3") + K.R(74, 170, 10, 10, "#7D8A96") + K.circ(300, 180, 6, "#9AA6B1");
    s += ptrap(78, 250) + K.R(220, 256, 60, 30, "#fff") + K.R(220, 256, 60, 30, C.wood) + K.line([240, 256], [260, 286], RED, 3);
    s += K.lbl([210, 150], 0, -60, "~30\" × 60\"; 1 1/2\" drain, P-trap", "30 by 60") + K.lbl([250, 270], 40, 10, "Cut joists: report", "joists cut") +
      K.lbl([79, 175], -20, -130, "Stopper, overflow", "overflow") + K.lbl([300, 180], 70, -60, "Whirlpool: fill above jets", "whirlpool");
    return K.svg(s, "Bathtub");
  });
  PIC("plumbing", 2, "Showers", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(100, 20, 220, 240, "#E8F1F5") + K.R(100, 260, 220, 20, "#D9DDE1") + K.R(320, 30, 8, 240, "#BFE0F2", ' fill-opacity=".8"');
    s += K.R(100, 252, 14, 14, "#C9CED3") + K.R(306, 252, 14, 14, "#C9CED3") + K.circ(210, 258, 5, "#5E6A75") + K.path("M130 40 h30 v14", "none", "#7D8A96", 4) + '<ellipse cx="210" cy="240" rx="70" ry="10" fill="none" stroke="#1B6FB5" stroke-dasharray="4 3"/>';
    s += K.R(100, 20, 220, 8, "#fff") + K.R(104, 90, 4, 160, "#B9C0C6") + K.path("M320 260 l60 -30", "none", "#10241F", 1, ' stroke-dasharray="4 3"') + K.R(120, 280, 180, 8, "#C9A97A", ' fill-opacity=".6"');
    s += K.lbl([210, 258], 60, 30, "Drain ≥ 1 1/2\"; trap arm 6–8'", "1 1/2 inches (2 inches") + K.lbl([210, 240], -80, -40, "30\" circle; 900 sq in", "30 inch circle") +
      K.lbl([160, 30], 20, -14, "Ceiling ≥ 80\"; opening ≥ 22\"", "80 inches") + K.lbl([110, 259], -20, -40, "Curb ≤ 9\"; floor slopes to drain", "curb") +
      K.lbl([106, 140], -10, 0, "Walls to 72\"; cement board", "non-absorbent") + K.lbl([324, 120], 30, -60, "Safety glass; door swings out", "safety glazing") + K.lbl([210, 284], 90, 6, "Pan leaks: stains below", "pan leaks");
    return K.svg(s, "Shower");
  });
  PIC("plumbing", 2, "Sinks", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(120, 130, 200, 120, "#C99A5B") + sink(170, 116) + ground(250, "#D8CBB4") + K.dim([220, 256], [220, 296], "21\"", 8, 4, "start");
    s += K.lbl([215, 120], 0, -70, "One per kitchen and bath; 1 1/4\" bath drain", "one required") + K.lbl([220, 276], 70, 0, "21\" clear in front", "21 inches clear");
    return K.svg(s, "Sinks");
  });
  PIC("plumbing", 2, "Report these", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + sink(170, 120) + K.R(180, 96, 14, 10, BLU) + K.R(240, 96, 14, 10, RED) + K.bad([217, 80]) + K.drops(200, 160, 3, "#5AA9E6");
    s += K.lbl([217, 100], 0, 110, "Leaks, reversed hot/cold, loose tile", "reversed hot");
    return K.svg(s, "Fixture defects");
  });

  // ---- L3 Toilets, laundry, backflow
  PIC("plumbing", 3, "Toilets", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + ground(250, "#D8CBB4") + toilet(160, 110) + K.R(166, 116, 32, 40, "#CFE7F3") + K.R(174, 140, 6, 14, "#E07B39") + K.R(188, 124, 4, 30, "#7D8A96");
    s += pipe("M182 250 V296", GRY, 14) + K.R(170, 244, 24, 8, "#E9B30C") + K.R(320, 120, 40, 50, "#fff", ' rx="10"') + K.dim([182, 270], [140, 270], "15\"", 0, -6) + K.dim([230, 240], [290, 240], "21\"", 0, -6);
    s += K.lbl([177, 145], -40, -100, "Flapper, fill valve, wax ring", "flush valve (flapper)") + K.lbl([200, 130], 70, -90, "1.6 gpf since 1994", "1.6 gallons") +
      K.lbl([182, 280], 60, 10, "Drain ≥ 3\"; own trap", "at least 3 inches") + K.lbl([160, 270], -40, -50, "15\" to side, 21\" in front", "15 inches from center") +
      K.lbl([340, 140], 30, 50, "Bidet: air gap, 110 F", "bidet") + K.lbl([182, 246], -110, -80, "Loose, soft floor, leaks", "soft floor");
    return K.svg(s, "Toilets");
  });
  PIC("plumbing", 3, "Laundry and floor drains", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + ground(260) + K.R(40, 130, 120, 130, "#fff", ' rx="6"') + K.circ(100, 195, 36, "#E8F1F5");
    s += K.R(180, 40, 60, 30, "#fff") + K.R(190, 50, 12, 10, RED) + K.R(218, 50, 12, 10, BLU) + pipe("M260 60 V220 a12 12 0 0 0 24 0 h40", GRY, 8) + K.dim([300, 60], [300, 220], "18–42\"", 6, 0, "start");
    s += K.R(380, 256, 40, 6, "#5E6A75") + pipe("M400 262 v20 a10 10 0 0 0 20 0", GRY, 6);
    s += K.lbl([210, 55], 20, -40, "Washer valves leak; quarter turn", "washer valves") + K.lbl([260, 120], -90, -10, "Standpipe ≥ 2\", 18–42\"", "standpipe") + K.lbl([400, 256], 0, -60, "Floor drain: trap primer", "floor drain trap");
    return K.svg(s, "Laundry and floor drains");
  });
  PIC("plumbing", 3, "Backflow prevention", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Air gap") + K.card(165, 20, 150, 270, "Vacuum breaker") + K.card(322, 20, 150, 270, "Toilet tank");
    s += K.R(30, 180, 110, 50, "#fff") + K.path("M70 120 v20", "none", "#7D8A96", 8) + K.dim([110, 140], [110, 180], "2×", 6, 0, "start");
    s += pipe("M200 120 H260 V160", "#7D8A96", 6) + K.R(250, 104, 20, 18, "#E9B30C") + K.R(360, 110, 80, 130, "#fff") + K.R(366, 130, 68, 70, "#CFE7F3") + K.R(392, 180, 8, 50, "#7D8A96") + K.line([366, 160], [434, 160], BLU, 2);
    s += K.lbl([70, 160], 0, 90, "Air gap ≥ 2 × outlet", "twice the outlet") + K.lbl([260, 113], 0, 120, "Hose bibb vacuum breaker", "vacuum breakers") + K.lbl([396, 200], 0, 60, "Fill valve below water: suspect", "fill valve below");
    return K.svg(s, "Backflow prevention");
  });
  PIC("plumbing", 3, "Water treatment and recirculation", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + ground(260) + K.R(60, 100, 50, 160, "#3E6FB0", ' rx="10"') + K.R(120, 150, 50, 110, "#D9DDE1", ' rx="4"');
    s += pipe("M40 80 H200", CU, 5) + K.path("M50 80 q35 -30 130 0", "none", "#5A7A2E", 2) + heater(320, 100) + pipe("M370 84 V60 H460", RED, 5) + K.circ(420, 60, 12, "#5E6A75");
    s += K.lbl([115, 62], 0, -40, "Softener: look for a jumper", "softener can break") + K.lbl([420, 60], -20, 80, "Pump on the hot outlet", "recirculation pumps");
    return K.svg(s, "Softener and recirculation");
  });

  // ---- L4 Water heaters
  function wh(o) {
    o = o || {}; var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + ground(270) + K.R(160, 80, 120, 190, "#E6E8EA", ' rx="12"') + K.R(172, 90, 96, 170, "#F2E3B0", ' fill-opacity=".5"');
    s += pipe("M190 80 V40", BLU, 6) + pipe("M250 80 V40", RED, 6) + K.path("M190 92 V240", "none", "#7D8A96", 3) + K.path("M230 92 V230", "none", "#B87333", 4) + K.R(160, 236, 14, 12, "#7D8A96");
    if (o.gas) s += K.R(200, 250, 40, 14, "#2B2E35") + K.R(282, 210, 20, 20, "#3E4247") + pipe("M302 220 H360 M330 220 V262", "#E9B30C", 4) + K.R(326, 262, 8, 10, "#E9B30C") + pipe("M220 80 V20", GRY, 10) + K.R(200, 60, 40, 14, GRY);
    if (o.el) s += K.R(250, 120, 24, 18, "#fff") + K.R(250, 200, 24, 18, "#fff") + K.R(330, 60, 40, 50, "#7D8A96") + K.path("M350 110 V140 H280", "none", "#10241F", 2);
    return s;
  }
  PIC("plumbing", 4, "Temperature", function () {
    var s = wh() + K.R(250, 40, 30, 20, "#E9B30C");
    s += K.lbl([265, 50], 40, -20, "> 125 F burns; < 140 F bacteria: mixing valve", "above 125 f");
    return K.svg(s, "Hot water temperature");
  });
  PIC("plumbing", 4, "Storage tank heaters", function () {
    var s = wh() + K.R(170, 250, 100, 14, "#BCA27A", ' fill-opacity=".8"') + K.R(300, 160, 60, 110, "#E6E8EA", ' rx="10"') + K.dim([290, 80], [290, 270], "", 0, 0);
    s += K.lbl([220, 160], 0, -150, "40–50 gal for a house", "40 to 50 gallons") + K.lbl([230, 150], -150, -40, "Anode rod protects tank", "anode rod") +
      K.lbl([220, 256], -80, 26, "Rumbling: sediment", "rumbling") + K.lbl([330, 200], 40, -80, "2017 rules: bigger heaters", "federal efficiency");
    return K.svg(s, "Storage tank heater");
  });
  PIC("plumbing", 4, "Electric", function () {
    var s = wh({ el: true });
    s += K.lbl([262, 129], 60, 30, "Elements 3,500–4,500 W; 240 V, 30 A", "elements 1,500") + K.lbl([350, 85], 40, -50, "Disconnect in sight", "disconnect within sight");
    return K.svg(s, "Electric water heater");
  });
  PIC("plumbing", 4, "Gas (Category I)", function () {
    var s = wh({ gas: true });
    s += K.lbl([292, 220], 40, -60, "Gas valve, thermocouple; sediment trap", "thermocouple") + K.lbl([220, 257], -60, 30, "FVIR sealed since 2003", "fvir") +
      K.lbl([220, 67], -60, -40, "Type B, single-wall or chimney", "type b") + K.lbl([220, 40], 70, -20, "Cat III/IV: maker's vent", "category iii");
    return K.svg(s, "Gas water heater");
  });
  PIC("plumbing", 4, "Tankless (demand)", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(180, 60, 120, 160, "#E6E8EA", ' rx="8"') + pipe("M210 220 V280", BLU, 6) + pipe("M270 220 V280", RED, 6) + pipe("M240 60 V10", "#fff", 10);
    s += K.lbl([240, 140], 0, 110, "Heats only while water flows", "only when water flows");
    return K.svg(s, "Tankless heater");
  });
  PIC("plumbing", 4, "Oil and heat pump", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Oil") + K.card(244, 20, 228, 270, "Heat pump");
    s += K.R(80, 80, 80, 170, "#E6E8EA", ' rx="10"') + K.R(60, 220, 40, 26, "#7D8A96") + K.R(316, 100, 80, 150, "#E6E8EA", ' rx="10"') + K.R(316, 60, 80, 40, "#C9CED3") + L.fan(356, 80, 14);
    s += K.lbl([80, 233], 20, 40, "Like gas, with an oil burner", "oil burner") + K.lbl([356, 80], 0, 190, "Needs 700–1,000 cu ft; cools room", "700 to 1,000");
    return K.svg(s, "Oil and heat pump heaters");
  });
  PIC("plumbing", 4, "Location rules", function () {
    var s = flat() + K.card(8, 20, 228, 132, "Attic / finished") + K.card(244, 20, 228, 132, "Garage") + K.card(8, 158, 228, 132, "Seismic") + K.card(244, 158, 228, 132, "Bedroom / bath");
    s += K.R(90, 50, 60, 80, "#E6E8EA", ' rx="8"') + K.R(80, 126, 80, 8, "#C9CED3") + K.R(330, 46, 50, 70, "#E6E8EA", ' rx="8"') + K.R(320, 116, 70, 24, "#C9A97A") + K.R(400, 90, 20, 50, "#E9B30C");
    s += K.R(95, 180, 50, 100, "#E6E8EA", ' rx="8"') + K.R(90, 200, 60, 6, "#7D8A96") + K.R(90, 254, 60, 6, "#7D8A96") + K.R(330, 180, 50, 100, "#E6E8EA", ' rx="8"') + K.bad([400, 200]);
    s += K.lbl([120, 130], 0, 10, "Drain pan where leaks harm", "drain pan") + K.lbl([355, 116], 0, 20, "Ignition ≥ 18\" up; bollard", "18 inches above the floor") +
      K.lbl([120, 203], 0, 70, "Strap upper and lower third", "seismic") + K.lbl([355, 230], 0, 40, "Not unless direct vent", "bedroom");
    return K.svg(s, "Water heater location");
  });

  // ---- L5 TPR, expansion, defects
  function tpr() { return wh() + K.R(270, 96, 26, 16, "#B87333") + pipe("M296 104 H320 V262", CU, 6); }
  PIC("plumbing", 5, "Temperature/pressure relief (TPR) valve", function () {
    var s = tpr() + K.dim([340, 262], [340, 270], "", 0, 0);
    s += K.lbl([283, 104], 0, -70, "Opens 150 psi or 210 F", "150 psi") + K.lbl([272, 100], -120, 40, "Sensor in top 6\"", "top 6 inches") +
      K.lbl([283, 96], 80, -40, "Lifting not required", "lifting the handle") + K.lbl([320, 200], 40, 20, "Full size, downhill, no valve, 6\" off floor", "discharge pipe");
    return K.svg(s, "TPR valve");
  });
  PIC("plumbing", 5, "Thermal expansion", function () {
    var s = wh() + K.R(100, 20, 40, 60, "#E6E8EA", ' rx="16"') + K.path("M120 80 V96 H190", "none", "#B87333", 4) + K.R(112, 10, 16, 10, "#7D8A96") + K.R(20, 30, 40, 20, "#7D8A96");
    s += K.lbl([40, 40], 0, 70, "Closed system: nowhere to go", "nowhere to go") + K.lbl([120, 50], 80, -30, "~2 gal tank on cold side", "expansion tank") + K.lbl([120, 14], -60, 0, "Water from air valve: failed", "air valve");
    return K.svg(s, "Thermal expansion");
  });
  PIC("plumbing", 5, "Mixing (tempering) valves", function () {
    var s = wh() + K.R(210, 26, 30, 30, "#E9B30C") + pipe("M190 40 H210 M240 40 H300", "#B87333", 4);
    s += K.lbl([225, 40], 60, -20, "Limits to 120 F at tubs", "limit water to 120");
    return K.svg(s, "Mixing valve");
  });
  PIC("plumbing", 5, "Report these", function () {
    var s = tpr() + K.R(200, 250, 40, 14, "#2B2E35") + K.path("M200 248 l-6 -16 l10 6 l4 -12", "none", "#3E4247", 3) + K.drops(176, 274, 3, "#5AA9E6") + K.R(360, 120, 40, 40, "#7D8A96") + K.R(312, 240, 16, 22, "#fff");
    s += K.lbl([250, 60], -60, -40, "Too hot; no dielectric", "too hot") + K.lbl([190, 280], -60, 0, "Leaking tank: replace", "leaking tank must") +
      K.lbl([220, 250], 90, -60, "Scorching: rollout/backdraft", "scorching") + K.lbl([380, 140], 20, -100, "Bad wiring, no cover", "improper wiring") + K.lbl([320, 240], 40, 30, "TPR or its pipe wrong", "tpr: missing");
    return K.svg(s, "Water heater defects");
  });

  // ---- L6 Wells
  function well() {
    var s = flat() + K.R(0, 0, 480, 120, "#E7F1F8", ' stroke-width="0"') + K.soil(0, 120, 480, 180) + K.R(20, 60, 120, 60, C.air) + K.poly([[10, 60], [80, 30], [150, 60]], "#5A5F6A");
    s += K.R(300, 100, 20, 200, "#9AA6B1") + K.R(296, 96, 28, 8, "#5E6A75") + K.path("M310 104 V270", "none", BLU, 3) + K.R(304, 270, 12, 24, "#3E6FB0");
    s += K.line([0, 170], [480, 170], "#7D8A96", 1.2, "6 4") + K.path("M310 180 H130 V110", "none", BLU, 4) + K.R(296, 174, 28, 12, "#E9B30C");
    s += K.R(60, 70, 30, 46, "#3E6FB0", ' rx="10"') + K.R(94, 80, 14, 12, "#7D8A96");
    return s;
  }
  PIC("plumbing", 6, "", function () {
    var s = well() + K.R(400, 120, 30, 60, "#9C7B3E") + K.R(200, 120, 20, 80, "#7D8A96");
    s += K.lbl([415, 150], 0, -100, "Dug, driven, drilled", "dug wells") + K.lbl([310, 200], 60, 40, "Plan ~20 yr life", "20 years") + K.lbl([210, 160], -40, -110, "Well system: out of scope", "capacity testing");
    return K.svg(s, "Wells");
  });
  PIC("plumbing", 6, "Location", function () {
    var s = well() + K.dim([340, 96], [340, 120], "12–18\"", 6, 0, "start");
    s += K.lbl([310, 98], 40, -60, "12–18\" up; capped; 50' from septic", "well head");
    return K.svg(s, "Well location");
  });
  PIC("plumbing", 6, "Parts", function () {
    var s = well() + K.R(420, 210, 30, 50, "#7D8A96");
    s += K.lbl([310, 180], 40, 30, "Pitless adapter below frost", "pitless adapter") + K.lbl([310, 282], -60, 6, "Pump sized by gpm", "sized by gpm") +
      K.lbl([75, 92], -10, 0, "Pressure tank; bladder", "pressure tank:") + K.lbl([101, 86], 30, -50, "Switch: on 20–40, off 40–60", "pressure switch:") +
      K.lbl([310, 98], 60, -60, "Private well: test water", "public water") + K.lbl([435, 235], -10, -80, "Old cistern: fall hazard", "cisterns");
    return K.svg(s, "Well parts");
  });
  PIC("plumbing", 6, "Report these", function () {
    var s = well() + K.bad([75, 50]);
    s += K.lbl([75, 92], 40, 120, "Low pressure; short cycling", "short cycling");
    return K.svg(s, "Well defects");
  });
})();
