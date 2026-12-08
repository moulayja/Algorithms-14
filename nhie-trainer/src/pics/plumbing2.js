// Plumbing, lessons 7-13.
(function () {
  var K = window.PK, C = K.C, L = K.CL, P = K.PL, flat = L.flat, RED = L.RED, BLU = L.BLU, CU = L.CU, GRY = P.GRY, WH = P.WH, ABS = P.ABS, pipe = P.pipe, ptrap = P.ptrap, sink = P.sink, toilet = P.toilet, ground = P.ground, grid = P.grid;
  function bg(c) { return flat() + K.R(0, 0, 480, 300, c || C.wall, ' stroke-width="0"'); }

  // ---- L7 DWV pipes
  function samples(hl) {
    var S = [["ABS", ABS], ["PVC", WH], ["Cast iron", "#3E4247"], ["Galv. DWV", "#9AA6B1"], ["Clay", "#B8693D"], ["Orangeburg", "#4A3A2E"], ["Copper DWV", CU]];
    var s = bg();
    S.forEach(function (p, i) { var y = 26 + i * 38; s += pipe("M140 " + y + " H450", p[1], 18); if (i === 2 || i === 4) s += K.R(140, y - 13, 26, 26, p[1]); s += K.txt(130, y + 4, p[0], 12, "#10241F", "end", hl === i ? 900 : 600); });
    return s;
  }
  PIC("plumbing", 7, "General", function () {
    var s = bg() + pipe("M40 60 H200 V140 H440", GRY, 10) + pipe("M200 140 H440", GRY, 18) + K.arrow([260, 120], [340, 120], BLU, 2) + K.txt(120, 50, "2\"", 12, "#10241F", "middle", 800) + K.txt(380, 170, "3\"+", 12, "#10241F", "middle", 800);
    s += toilet(360, 30);
    s += K.lbl([300, 140], 0, 80, "Never smaller downstream; smooth inside", "never get smaller") + K.lbl([380, 140], 20, -110, "3\" smallest for a toilet", "3 inches is the smallest");
    return K.svg(s, "Drain sizing");
  });
  PIC("plumbing", 7, "ABS (black, since the late 1950s)", function () {
    var s = samples(0) + K.R(260, 12, 20, 28, "#F4F4F2");
    s += K.lbl([300, 26], 0, 40, "Cement, no primer; listed transition", "solvent cement, no primer") + K.lbl([200, 26], 0, 80, "Some 1985–90 ABS cracks", "1985 to 1990");
    return K.svg(s, "ABS");
  });
  PIC("plumbing", 7, "PVC (white, since the 1960s; green for sewers)", function () { return K.svg(samples(1) + K.R(260, 52, 20, 26, "#7B4FA0") + K.lbl([270, 64], 0, 40, "Purple primer + cement; support 4'", "purple primer"), "PVC"); });
  PIC("plumbing", 7, "Cast iron (since the 1850s; uncommon after the 1960s)", function () { return K.svg(samples(2) + K.R(300, 96, 40, 8, "#B8693D") + K.lbl([153, 102], 20, 40, "Hub and spigot; ~50 yr; rusts at bottom", "hub and spigot"), "Cast iron"); });
  PIC("plumbing", 7, "Galvanized steel DWV (1860 to 1960)", function () { return K.svg(samples(3) + K.lbl([300, 140], 0, 40, "Rusts, clogs; 12' / 15' support", "rusts and clogs"), "Galvanized DWV"); });
  PIC("plumbing", 7, "Sewer pipes", function () {
    var s = samples(4) + K.path("M200 178 q10 -20 30 -6", "none", "#5A7A2E", 2) + K.path("M300 216 q20 10 40 0", "none", "#10241F", 2);
    s += K.lbl([153, 178], 40, -30, "Clay: joints fail, roots; camera", "clay:") + K.lbl([320, 216], 0, 30, "Orangeburg: collapses; camera", "orangeburg") + K.lbl([400, 178], 0, -100, "Asbestos cement: rare", "asbestos cement");
    return K.svg(s, "Sewer pipe");
  });
  PIC("plumbing", 7, "Other old DWV", function () { return K.svg(samples(6) + K.lbl([300, 254], 0, -40, "Copper DWV thins; lead: report", "copper dwv"), "Old DWV"); });

  // ---- L8 Slope, fittings, cleanouts
  PIC("plumbing", 8, "Slope", function () {
    var s = bg() + K.path("M40 70 L300 100", "none", "#10241F", 10) + K.path("M40 70 L300 100", "none", WH, 8) + K.path("M40 170 L300 186", "none", "#10241F", 16) + K.path("M40 170 L300 186", "none", GRY, 14);
    s += K.path("M330 60 L440 40", "none", "#10241F", 8) + K.path("M330 60 L440 40", "none", GRY, 6) + K.bad([450, 30]) + K.path("M40 250 H440", "none", "#10241F", 8) + K.path("M40 250 H440", "none", GRY, 6) + K.arrow([440, 240], [400, 210], BLU, 2);
    s += K.lbl([170, 86], 0, -50, "Under 3\": 1/4\"/ft; 3\"+: 1/8\"/ft", "under 3 inches") + K.lbl([440, 40], -20, 60, "Never uphill; no flat spots", "never uphill") + K.lbl([240, 250], 0, 30, "Vents slope back to drain", "vent pipes slope");
    return K.svg(s, "Drain slope");
  });
  PIC("plumbing", 8, "Fittings", function () {
    var g = L.cards(["Long turn", "Vent elbow", "Sanitary tee", "Wye", "Saddle"]), s = flat() + g.s, c;
    c = g.c(0); s += pipe("M" + (c[0] - 20) + " " + (c[1] - 40) + " V" + c[1] + " q0 30 30 30 h20", GRY, 10);
    c = g.c(1); s += pipe("M" + (c[0] - 20) + " " + (c[1] - 40) + " V" + (c[1] + 20) + " h40", GRY, 10) + K.bad([c[0] + 40, c[1] - 30]);
    c = g.c(2); s += pipe("M" + c[0] + " " + (c[1] - 50) + " V" + (c[1] + 30) + " M" + c[0] + " " + c[1] + " q20 0 40 -6", GRY, 10);
    c = g.c(3); s += pipe("M" + (c[0] - 50) + " " + c[1] + " H" + (c[0] + 50) + " M" + (c[0] + 10) + " " + c[1] + " L" + (c[0] - 20) + " " + (c[1] - 30), GRY, 10);
    c = g.c(4); s += pipe("M" + (c[0] - 50) + " " + c[1] + " H" + (c[0] + 50), GRY, 12) + K.R(c[0] - 10, c[1] - 14, 20, 10, "#7D8A96") + K.bad([c[0] + 30, c[1] - 30]);
    var T = [["Long turn: any way", "long turn"], ["No water elbows", "tight-radius"], ["San. tee: into vertical", "sanitary tee:"], ["Wye: horizontal turns", "wyes"], ["No saddles or holes", "saddle"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 30], 0, 26, t[0], t[1]); });
    return K.svg(s, "DWV fittings");
  });
  PIC("plumbing", 8, "Cleanouts", function () {
    var s = flat() + K.R(0, 0, 300, 300, C.wall, ' stroke-width="0"') + K.R(300, 0, 16, 300, C.conc) + K.soil(316, 160, 164, 140) + ground(260, C.conc);
    s += pipe("M40 240 H480", GRY, 14) + pipe("M60 40 V240", GRY, 14) + K.R(52, 236, 16, 30, "#B9C0C6") + K.R(250, 222, 16, 18, "#E9B30C") + K.R(240, 218, 36, 6, "#5E6A75");
    s += K.dim([258, 200], [316, 200], "≤ 10'", 0, -6) + K.dim([150, 210], [258, 210], "18\" clear", 0, -6);
    s += K.lbl([258, 222], 40, -120, "Within 10' of drain/sewer junction", "within 10 feet") + K.lbl([400, 240], 0, -100, "Every 100' of horizontal run", "every 100 feet") +
      K.lbl([60, 240], 20, -170, "Turns over 45°", "over 45 degrees") + K.lbl([150, 240], -30, 40, "Full size; 18\" clear in front", "18 inches of clear");
    return K.svg(s, "Cleanouts");
  });
  PIC("plumbing", 8, "Report these", function () {
    var s = bg() + pipe("M40 150 H440", GRY, 14) + K.R(200, 136, 50, 28, "#3E4247") + K.R(204, 136, 6, 28, "#9AA6B1") + K.R(240, 136, 6, 28, "#9AA6B1") + K.bad([260, 120]);
    s += K.lbl([225, 150], 0, 70, "Leaks, bad slope, banded couplings", "banded couplings");
    return K.svg(s, "DWV defects");
  });

  // ---- L9 Traps and vents
  function under() {
    var s = bg() + K.R(80, 120, 240, 150, "#C99A5B") + K.R(90, 130, 220, 140, "#E8DDCB") + sink(150, 106) + ground(270, "#D8CBB4");
    s += pipe("M196 136 V170 a14 14 0 0 0 28 0 v-6 h70", WH, 8) + pipe("M380 20 V270", GRY, 12) + pipe("M294 164 H380", WH, 8);
    return s;
  }
  PIC("plumbing", 9, "Traps", function () {
    var s = under() + K.dim([196, 124], [196, 184], "", 0, 0);
    s += K.lbl([210, 184], 0, 60, "One trap per fixture", "every drainage fixture") + K.lbl([196, 150], -100, -10, "≤ 30\" across, 24\" down; level", "within 30 inches") +
      K.lbl([224, 174], 80, 60, "P-trap; seal 2–4\"", "p-trap is standard") + K.lbl([150, 106], -60, 0, "S, drum, bell traps banned", "s-trap") +
      K.lbl([380, 220], 30, 40, "House trap can clog", "building (house) traps") + K.lbl([250, 120], 0, -70, "Sizes: lav 1 1/4, sink 1 1/2, toilet 3", "trap sizes");
    return K.svg(s, "Traps");
  });
  PIC("plumbing", 9, "Fixture drains", function () {
    var s = under() + K.dim([238, 150], [380, 150], "≤ 6'", 0, -6) + K.R(196, 140, 12, 20, "#C9CED3");
    s += K.lbl([330, 164], 0, 60, "1/4\"/ft; fall ≤ 1 diameter", "slope 1/4") + K.lbl([310, 150], 0, -80, "1 1/4\" 5'; 1 1/2\" 6'; 2\" 8'", "trap-to-vent") +
      K.lbl([380, 164], 60, -40, "2 diameters from weir", "two pipe diameters") + K.lbl([202, 150], -120, 40, "No accordion tailpieces", "accordion");
    return K.svg(s, "Fixture drains");
  });
  PIC("plumbing", 9, "Vents", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.poly([[0, 60], [240, 0], [480, 60], [480, 76], [240, 16], [0, 76]], "#5A5F6A");
    s += pipe("M300 300 V20", GRY, 12) + sink(60, 200) + pipe("M106 214 V240 a10 10 0 0 0 20 0 h174", WH, 6) + K.R(380, 170, 24, 30, "#2B2E35", ' rx="4"') + pipe("M392 200 V230 H300", WH, 6);
    s += pipe("M300 150 H200 V120", GRY, 6) + K.R(140, 40, 60, 30, "#BFE0F2");
    s += K.lbl([300, 30], 50, 20, "Protect trap seals; vent every trap", "siphoning") + K.lbl([110, 240], -10, 40, "Gurgling, slow drains: suspect", "gurgling") +
      K.lbl([300, 14], -60, 0, "≥ 6\" above roof; 10' from windows", "terminal at least 6") + K.lbl([300, 100], 40, 0, "≥ 1 1/4\" or half the drain", "1 1/4 inch or half") +
      K.lbl([200, 125], -60, -30, "Dry vent ≥ 6\" over flood rim", "dry vent") + K.lbl([200, 150], -100, 40, "Individual, common, wet...", "individual, common") +
      K.lbl([392, 185], 0, -70, "AAV: 4\" up, accessible", "air admittance") + K.lbl([300, 60], 80, 40, "Don't support things on vents", "support anything");
    return K.svg(s, "Vents");
  });

  // ---- L10 Septic, ejectors, sump
  function septic() {
    var s = flat() + K.R(0, 0, 480, 120, "#E7F1F8", ' stroke-width="0"') + K.soil(0, 120, 480, 180) + K.R(0, 120, 480, 8, C.grass) + K.R(10, 40, 90, 80, C.air) + K.poly([[0, 40], [55, 10], [110, 40]], "#5A5F6A");
    s += pipe("M60 150 H140", GRY, 8) + K.R(140, 140, 120, 80, "#BFC2C5") + K.R(146, 150, 108, 12, "#9C7B3E") + K.R(146, 196, 108, 18, "#6E5A3B") + K.line([200, 140], [200, 210], "#10241F", 2);
    s += pipe("M260 160 H300", GRY, 6) + K.R(300, 150, 24, 20, "#BFC2C5");
    for (var i = 0; i < 3; i++) s += K.R(340, 140 + i * 40, 130, 20, K.C.gravel) + K.line([344, 150 + i * 40], [466, 150 + i * 40], "#F4F4F2", 3, "4 3");
    return s;
  }
  PIC("plumbing", 10, "Septic (private sewage)", function () {
    var s = septic() + K.path("M350 120 q10 -20 20 0 q10 -20 20 0 q10 -20 20 0", "none", "#3E8E41", 4);
    s += K.lbl([55, 80], 0, -60, "Out of scope; ask health dept.", "flushing large") + K.lbl([200, 180], -10, 60, "Tank 1,000–1,500 gal; sludge, scum", "sludge") +
      K.lbl([405, 190], 0, 70, "Trenches 3' wide, 2–3' deep", "trenches") + K.lbl([405, 230], -150, 50, "Soil must absorb (perc test)", "perc") +
      K.lbl([200, 140], 30, -70, "Pump tank; no driving on field", "pump the tank") + K.lbl([390, 115], 30, -60, "Lush/wet ground: trouble", "lush");
    return K.svg(s, "Septic system");
  });
  function basement() {
    var s = bg() + ground(220) + K.R(60, 220, 80, 80, "#8E99A3") + K.R(56, 214, 88, 8, "#5E6A75") + K.R(80, 250, 40, 40, "#3E6FB0", ' rx="6"') + pipe("M100 250 V60 H300", GRY, 6) + K.R(94, 150, 12, 18, "#E07B39");
    s += pipe("M100 214 V180 H40", GRY, 4);
    return s;
  }
  PIC("plumbing", 10, "Sewage ejector", function () {
    var s = basement() + toilet(230, 120);
    s += K.lbl([100, 230], 40, -150, "Sealed, vented pit; check valve", "below the sewer") + K.lbl([100, 270], 80, 10, "Limited: run water, see it pump", "inspection is limited") + K.lbl([252, 160], 60, 40, "Macerating toilet: small baths", "macerating");
    return K.svg(s, "Sewage ejector");
  });
  PIC("plumbing", 10, "Backwater valve", function () {
    var s = bg() + pipe("M20 150 H460", GRY, 14) + K.R(200, 128, 80, 44, "#9AA6B1", ' rx="6"') + K.path("M240 136 L250 164", "none", "#10241F", 3) + K.arrow([420, 120], [330, 120], RED, 2) + K.bad([380, 100]);
    s += K.lbl([240, 150], 0, 80, "Stops sewer backing in; accessible", "public sewer from backing");
    return K.svg(s, "Backwater valve");
  });
  PIC("plumbing", 10, "Sump pump", function () {
    var s = basement() + K.R(64, 260, 72, 36, "#7FC4E8", ' fill-opacity=".7"') + pipe("M300 60 H470", GRY, 6) + K.R(200, 120, 24, 30, "#F4F4F2") + K.R(206, 130, 12, 8, "#E07B39");
    s += K.lbl([100, 260], 60, 10, "Removes ground water", "ground water") + K.lbl([420, 60], 0, 50, "Discharge far out (~20'); not sewer", "20 feet") +
      K.lbl([100, 280], -60, -100, "Water in pit: explain", "water in the pit") + K.lbl([212, 130], 70, 40, "120 V; GFCI; alarm", "120 volt");
    return K.svg(s, "Sump pump");
  });
  PIC("plumbing", 10, "Report these", function () {
    var s = basement() + K.bad([140, 200]);
    s += K.lbl([100, 250], 70, -60, "Won't run or keeps running; no check valve", "runs and stops");
    return K.svg(s, "Pump defects");
  });

  // ---- L11 Gas
  function gasWall() {
    var s = flat() + K.R(0, 0, 300, 300, "#F3E7D3", ' stroke-width="0"') + K.R(300, 0, 14, 300, "#B8693D") + K.R(314, 0, 166, 300, "#E7F1F8", ' stroke-width="0"') + K.R(314, 270, 166, 30, C.grass);
    s += K.R(380, 170, 50, 60, "#9AA6B1", ' rx="6"') + K.circ(405, 200, 12, "#fff") + pipe("M405 270 V230 M405 170 V140 H360 V100 H300", "#E9B30C", 6) + K.R(360, 130, 20, 20, "#7D8A96");
    s += pipe("M300 100 H60 V250", "#3E4247", 6) + pipe("M60 200 H40 V230", "#3E4247", 5) + K.R(150, 120, 60, 120, "#E6E8EA", ' rx="6"') + pipe("M150 100 V120", "#E9B30C", 4);
    return s;
  }
  PIC("plumbing", 11, "Scope", function () { return K.svg(gasWall() + K.lbl([405, 250], -30, -230, "Utility side out of scope; find main shutoff", "point of delivery"), "Gas scope"); });
  PIC("plumbing", 11, "Materials", function () {
    var g = L.cards(["Black steel", "Copper", "CSST", "Bonding", "Plastic", "Connector"]), s = flat() + g.s, c;
    c = g.c(0); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 20) + " H" + (c[0] + 50), "#3E4247", 8) + K.R(c[0] - 6, c[1] - 28, 12, 16, "#E9B30C");
    c = g.c(1); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 20) + " H" + (c[0] + 50), CU, 6) + K.R(c[0] - 14, c[1] - 26, 28, 12, "#E9B30C");
    c = g.c(2); s += K.path("M" + (c[0] - 50) + " " + (c[1] - 10) + " q25 -30 50 0 t50 0", "none", "#E9B30C", 7);
    c = g.c(3); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 20) + " H" + c[0], "#3E4247", 8) + K.path("M" + c[0] + " " + (c[1] - 20) + " q30 0 40 20", "none", "#3E8E41", 2);
    c = g.c(4); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 20) + " H" + (c[0] + 50), "#E9B30C", 8);
    c = g.c(5); s += K.path("M" + (c[0] - 50) + " " + (c[1] - 20) + " q25 20 50 0 t50 0", "none", "#B9C0C6", 6);
    var T = [["Threaded; yellow tape;\nsupport 6-8-10'", "black steel"], ["K or L; not soldered;\nlabeled GAS", "copper gas tubing"], ["Jacketed flex tube;\nmind bend radius", "csst: yellow"],
      ["Bond with #6 copper", "bonded"], ["Listed; buried", "plastic gas"], ["12–72\"; not through\nwalls or floors", "flexible appliance"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 10], 0, 30, t[0], t[1]); });
    return K.svg(s, "Gas piping materials");
  });
  PIC("plumbing", 11, "Traps, valves and protection", function () {
    var s = gasWall() + K.R(36, 230, 10, 20, "#3E4247") + K.R(52, 180, 16, 12, "#B1342A") + K.R(330, 96, 14, 10, "#B1342A") + K.R(250, 90, 30, 20, "#B9C0C6") + K.dim([440, 236], [440, 270], "3 1/2\"", 6, 0, "start");
    s += K.lbl([41, 240], 30, 40, "Sediment trap before appliance", "sediment trap") + K.lbl([60, 186], 40, -60, "Shutoff within 6'; outdoor one", "outdoor shutoff") +
      K.lbl([265, 100], 0, -70, "Shield plate if < 1 1/2\"", "shield plates") + K.lbl([440, 250], -60, -90, "≥ 3 1/2\" up; sleeved", "3 1/2 inches") +
      K.lbl([405, 285], -20, 0, "Buried ≥ 12\"", "buried:") + K.lbl([180, 180], 0, 60, "Never in ducts or vents", "not in ducts");
    return K.svg(s, "Gas valves and protection");
  });
  PIC("plumbing", 11, "Meter and regulator", function () {
    var s = gasWall() + K.dim([320, 140], [360, 140], "3'", 0, -6) + K.R(316, 120, 0, 0, "#fff");
    s += K.lbl([405, 200], 20, 60, "1/4 or 2 psi; faint smell OK", "1/4 psi") + K.lbl([370, 140], -30, -110, "Regulator ~3' from openings", "regulator clearances") + K.lbl([180, 180], 0, 80, "Leak testing: exhaustive", "leak testing");
    return K.svg(s, "Meter and regulator");
  });
  PIC("plumbing", 11, "Propane", function () {
    var s = flat() + K.R(0, 0, 480, 230, "#E7F1F8", ' stroke-width="0"') + K.R(0, 230, 480, 70, C.grass) + K.R(20, 110, 120, 120, C.air) + K.poly([[10, 110], [80, 70], [150, 110]], "#5A5F6A");
    s += '<ellipse cx="350" cy="200" rx="90" ry="30" fill="#F4F4F2" stroke="#10241F"/>' + K.R(300, 226, 20, 10, C.conc) + K.R(380, 226, 20, 10, C.conc) + K.dim([140, 250], [260, 250], "10–25'", 0, -6);
    s += K.lbl([350, 190], 0, -100, "500–2,000 gal; 10–25' away", "500 to 2,000");
    return K.svg(s, "Propane tank");
  });

  // ---- L12 Oil tanks
  function oil() {
    var s = flat() + K.R(0, 0, 300, 300, "#F3E7D3", ' stroke-width="0"') + K.R(300, 0, 14, 300, C.conc) + K.R(314, 0, 166, 300, "#E7F1F8", ' stroke-width="0"') + ground(270);
    s += K.R(60, 120, 160, 100, "#B1342A", ' rx="40"') + K.R(80, 220, 8, 50, "#7D8A96") + K.R(190, 220, 8, 50, "#7D8A96") + K.R(130, 100, 20, 20, "#fff");
    s += pipe("M120 120 V60 H340 V80 M170 120 V40 H360 V30 q20 0 20 20", "#7D8A96", 6) + K.R(330, 76, 20, 14, "#5E6A75");
    s += pipe("M210 200 H260 V255 H300", CU, 3) + K.R(240, 190, 20, 14, "#B1342A") + K.R(10, 200, 40, 70, "#C9584A");
    return s;
  }
  PIC("plumbing", 12, "Oil piping", function () {
    var s = oil() + K.R(270, 245, 14, 18, "#F4F4F2");
    s += K.lbl([260, 230], 30, -110, "Copper, steel, brass; listed hose", "flexible metal hoses") + K.lbl([250, 197], -60, -60, "Fire-safety valve", "fire-safety valve") + K.lbl([277, 254], 0, 30, "Filter near burner", "oil filter");
    return K.svg(s, "Oil piping");
  });
  PIC("plumbing", 12, "Tanks", function () {
    var s = oil() + K.dim([50, 250], [80, 250], "5'", 0, -6) + K.R(140, 104, 0, 0, "#fff");
    s += K.lbl([140, 170], 0, -140, "≤ 660 gal; legs; labeled", "660 gallons") + K.lbl([140, 110], -80, 40, "Indoors: 5' from burner; gauge", "indoors:") +
      K.lbl([400, 200], 0, -60, "Outdoors: 5' from line", "outdoors above ground") + K.lbl([400, 285], -20, -20, "Buried: leaks unseen", "underground:") + K.lbl([140, 220], 60, 50, "Life: 10–30 years", "life: indoor");
    return K.svg(s, "Oil tanks");
  });
  PIC("plumbing", 12, "Fill and vent pipes", function () {
    var s = oil();
    s += K.lbl([340, 80], 40, 50, "Fill 2\"; metal cap", "fill pipe 2 inches") + K.lbl([375, 32], 20, 30, "Vent gooseneck; 2' from openings", "gooseneck");
    return K.svg(s, "Fill and vent");
  });
  PIC("plumbing", 12, "Abandoned buried tanks", function () {
    var s = flat() + K.R(0, 0, 480, 170, "#E7F1F8", ' stroke-width="0"') + K.soil(0, 170, 480, 130) + K.R(40, 60, 160, 110, C.air) + pipe("M260 170 V120 M300 170 V130 q16 0 16 12", "#7D8A96", 6);
    s += K.R(220, 220, 140, 60, "#7A4A3E", ' rx="28" stroke-dasharray="5 4" fill-opacity=".5"');
    s += K.lbl([280, 130], 60, -60, "Pipes, no tank: evaluate", "no tank in sight");
    return K.svg(s, "Abandoned tank");
  });
  PIC("plumbing", 12, "Report these", function () { return K.svg(oil() + K.bad([140, 92]) + K.lbl([140, 110], -40, 50, "Leaks, rust, no gauge, too close", "missing gauge"), "Oil tank defects"); });

  // ---- L13 Details
  PIC("plumbing", 13, "Water treatment: out of scope", function () {
    var s = bg() + K.R(120, 80, 60, 170, "#3E6FB0", ' rx="12"') + K.R(200, 130, 70, 120, "#D9DDE1", ' rx="6"') + K.R(300, 160, 40, 90, "#E6E8EA", ' rx="8"') + ground(250);
    s += K.lbl([150, 110], -40, -70, "Hardness, taste, sediment...", "hardness, taste") + K.lbl([320, 200], 40, -100, "Out of scope: disclaim", "disclaim them");
    return K.svg(s, "Water treatment");
  });
  PIC("plumbing", 13, "Hard water and softeners", function () {
    var s = bg() + ground(260) + K.R(100, 80, 60, 180, "#3E6FB0", ' rx="12"') + K.R(180, 140, 70, 120, "#D9DDE1", ' rx="6"') + pipe("M40 60 H300", CU, 6) + K.R(120, 52, 20, 16, "#7D8A96");
    s += K.path("M60 60 q70 -40 220 0", "none", "#5A7A2E", 2) + K.path("M150 90 Q340 120 360 230", "none", "#F4F4F2", 3) + K.R(340, 230, 60, 30, "#C9CED3");
    for (var i = 0; i < 12; i++) s += K.circ(112 + (i % 4) * 12, 160 + Math.floor(i / 4) * 12, 4, "#F2DC6B");
    s += K.lbl([40, 60], 20, 70, "Calcium, magnesium build up", "calcium and magnesium. soap") + K.lbl([130, 172], 0, 110, "Resin beads; brine backwash", "resin beads") +
      K.lbl([130, 60], 60, -40, "Bypass set? may be a problem", "bypass valve") + K.lbl([170, 36], 120, 10, "Jumper wire across softener", "jumper wire");
    return K.svg(s, "Softener");
  });
  PIC("plumbing", 13, "Water supply details", function () {
    var s = bg() + pipe("M20 150 H460", BLU, 8) + K.R(150, 136, 40, 28, "#B1342A", ' rx="6"') + pipe("M300 230 H460", "#7FB069", 8);
    s += K.lbl([170, 140], 0, -80, "Full-open main valve near entry", "full-open") + K.lbl([380, 230], 0, 40, "PP pipe: new here", "polypropylene");
    return K.svg(s, "Supply details");
  });
  PIC("plumbing", 13, "Water heater details", function () {
    var s = bg() + ground(270) + P.heater(180, 110, 160) + K.R(176, 140, 88, 6, "#7D8A96") + K.R(176, 236, 88, 6, "#7D8A96") + K.path("M400 0 V80 H280 V120", "none", "#7D8A96", 6);
    s += K.lbl([340, 80], 0, 50, "NM cable in conduit", "nm cable") + K.lbl([220, 143], -100, -60, "Seismic: strap it", "strapped or anchored");
    return K.svg(s, "Water heater details");
  });
  PIC("plumbing", 13, "Drain and vent details", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#E7F1F8", ' stroke-width="0"') + K.poly([[0, 120], [240, 60], [480, 120], [480, 136], [240, 76], [0, 136]], "#5A5F6A") + K.R(0, 136, 480, 164, "#EFE9DD");
    s += pipe("M240 300 V40", GRY, 14) + pipe("M80 250 H240", "#8E99A3", 10) + K.line([250, 40], [260, -0], "#7D8A96", 2) + K.R(250, 6, 30, 16, RED) + K.dim([270, 100], [270, 160], "1'", 6, 0, "start");
    s += K.lbl([140, 250], 0, 30, "Lead drain: report it", "low exposure") + K.lbl([240, 200], 60, 0, "Over 40': one size bigger", "longer than 40") +
      K.lbl([240, 120], -60, 60, "Coldest: ≥ 3\" through roof", "coldest areas") + K.lbl([265, 14], 60, 30, "No antennas or flags", "antennas");
    return K.svg(s, "Drain and vent details");
  });
  PIC("plumbing", 13, "Sewage and septic", function () {
    var g = L.cards(["Sewer or septic?", "Drain field", "Ejector ≠ sump"]), s = flat() + g.s, c;
    c = g.c(0); s += K.circ(c[0], c[1] - 30, 30, "#fff") + K.txt(c[0], c[1] - 24, "?", 24, "#10241F", "middle", 900);
    c = g.c(1); for (var i = 0; i < 3; i++) s += K.R(c[0] - 50, c[1] - 50 + i * 24, 100, 12, K.C.gravel);
    c = g.c(2); s += K.R(c[0] - 30, c[1] - 50, 60, 50, "#8E99A3") + K.R(c[0] - 36, c[1] - 56, 72, 8, "#5E6A75");
    var T = [["Tell client to find out", "public sewer or a private"], ["~20–30 yr; never estimate", "20 to 30 years"], ["Sealed sump cover; check power", "not a sump pump"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 20], 0, 40, t[0], t[1]); });
    return K.svg(s, "Sewage details");
  });
  PIC("plumbing", 13, "Fuel gas details", function () {
    var g = L.cards(["Copper and H2S", "Test tee", "Propane label"]), s = flat() + g.s, c;
    c = g.c(0); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 30) + " H" + (c[0] + 50), CU, 8) + K.bad([c[0], c[1] - 50]);
    c = g.c(1); s += pipe("M" + (c[0] - 50) + " " + (c[1] - 30) + " H" + (c[0] + 50) + " M" + c[0] + " " + (c[1] - 30) + " V" + (c[1] - 60), "#3E4247", 6) + K.R(c[0] + 20, c[1] - 44, 30, 28, "#9AA6B1");
    c = g.c(2); s += '<ellipse cx="' + c[0] + '" cy="' + (c[1] - 30) + '" rx="50" ry="22" fill="#F4F4F2" stroke="#10241F"/>' + K.txt(c[0], c[1] - 26, "PROPANE", 11, "#B1342A", "middle", 900);
    var T = [["H2S corrodes copper", "hydrogen sulfide"], ["Test tee before regulator", "test tee"], ["Mark as propane", "marked as a propane"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 20], 0, 40, t[0], t[1]); });
    return K.svg(s, "Fuel gas details");
  });
})();
