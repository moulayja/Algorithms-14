// Site, all lessons.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, cards = L.cards, RED = L.RED, BLU = L.BLU, grid = K.PL.grid;
  var GR = C.grass, SKY = "#E7F1F8", CON = "#D3D5D2", ASP = "#4A4D52", TR = "#5E8C3A";
  function tree(x, y, r) { return K.R(x - 5, y, 10, r * 1.4, "#7A5A3A") + K.circ(x, y - r * 0.4, r, TR); }
  // top view of a lot
  function plan() {
    var s = flat() + K.R(0, 0, 480, 300, "#A9C98A", ' stroke-width="0"') + K.R(0, 270, 480, 30, "#8E9196") + K.R(0, 256, 480, 14, CON);
    s += K.R(140, 70, 180, 120, "#C9B8A0") + K.R(150, 80, 160, 100, "#E3D6C3") + K.R(320, 110, 70, 80, "#C9B8A0") + K.R(330, 190, 50, 66, ASP) + K.R(230, 190, 14, 66, CON);
    s += K.R(140, 30, 90, 40, CON) + K.R(30, 40, 90, 60, "#7FC4E8", ' rx="8"') + K.R(20, 30, 110, 80, "none", ' stroke="#3E4247" stroke-width="2" stroke-dasharray="6 3"');
    s += K.R(400, 40, 50, 40, "#B99D74") + tree(70, 190, 20) + K.path("M380 230 q40 -10 100 0", "none", "#6E9A56", 8) + K.path("M330 256 h50", "none", "#10241F", 0);
    return s;
  }
  // side section: house on the left, yard falling to the right
  function yard(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 40, 90, 180, "#E3D6C3") + K.poly([[0, 40], [110, 40], [90, 20], [0, 20]], C.roof) + K.R(84, 40, 10, 10, "#9AA6B1") + K.R(86, 50, 6, 160, "#9AA6B1");
    s += K.poly([[90, 210], [480, 250], [480, 300], [0, 300], [0, 210]], "#B08A5A") + K.R(0, 210, 90, 90, C.conc) + K.path("M90 210 L480 250", "none", GR, 5);
    return s;
  }
  function wall() {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.poly([[0, 230], [200, 230], [200, 300], [0, 300]], "#B08A5A");
    s += K.poly([[240, 80], [480, 80], [480, 300], [240, 300]], "#B08A5A") + K.R(480 - 240, 76, 240, 6, GR) + K.R(200, 80, 40, 170, "#A9ADB2") + K.R(180, 250, 90, 26, C.conc);
    s += K.R(240, 80, 30, 170, K.C.gravel) + K.line([270, 84], [270, 250], "#5E6A75", 2, "4 3") + K.circ(255, 240, 8, "#3E4247");
    s += K.R(196, 226, 48, 6, "#7D8A96") + K.R(0, 226, 200, 4, GR);
    return s;
  }

  // ---- L0
  PIC("site", 0, "What is in scope", function () {
    var s = plan() + K.R(420, 140, 40, 40, "#C9B8A0");
    s += K.lbl([355, 220], 40, 50, "Drives, walks, patios: in", "driveways, walkways") + K.lbl([230, 180], -40, 40, "Grade, drainage: essential", "grade and drainage:") +
      K.lbl([70, 190], 0, 70, "Walls, plants: if they harm house", "retaining walls and vegetation") + K.lbl([425, 60], -20, 60, "Sheds: out; report they exist", "not attached") +
      K.lbl([75, 70], 40, -50, "Pool barrier: inspect or disclaim", "pool and spa barriers");
    return K.svg(s, "Site scope");
  });
  PIC("site", 0, "Terms", function () {
    var g = grid(["Barrier", "Culvert", "Deadman", "Grading", "Swale", "Garden wall", "Walkway"], 4), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 50, c[1] - 40, 100, 30, "none", ' stroke="#3E4247" stroke-width="2"') + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return K.line([c[0] - 44 + i * 14, c[1] - 40], [c[0] - 44 + i * 14, c[1] - 10], "#3E4247", 2); }).join("");
    c = g.c(1); s += K.R(c[0] - 50, c[1] - 30, 100, 20, "#B08A5A") + K.circ(c[0], c[1] - 20, 8, "#3E4247");
    c = g.c(2); s += K.R(c[0] - 50, c[1] - 44, 10, 40, C.treated) + K.line([c[0] - 40, c[1] - 30], [c[0] + 20, c[1] - 30], "#7A5A3A", 3) + K.R(c[0] + 20, c[1] - 40, 30, 20, C.treated);
    c = g.c(3); s += K.poly([[c[0] - 50, c[1] - 40], [c[0] + 50, c[1] - 14], [c[0] + 50, c[1] - 6], [c[0] - 50, c[1] - 6]], "#B08A5A");
    c = g.c(4); s += K.path("M" + (c[0] - 50) + " " + (c[1] - 30) + " q50 30 100 0", "#B08A5A", "#10241F", 1.2) + K.arrow([c[0] - 10, c[1] - 20], [c[0] + 20, c[1] - 20], BLU, 2);
    c = g.c(5); s += K.R(c[0] - 30, c[1] - 30, 60, 22, "#A9ADB2");
    c = g.c(6); s += K.R(c[0] - 50, c[1] - 30, 100, 16, CON);
    var T = [["Keeps kids out of pool", "barrier (access)"], ["Pipe under the drive", "culvert:"], ["Buried anchor + tieback", "deadman:"], ["Shaping soil for water", "grading:"],
      ["Shallow channel", "swale:"], ["≤ 2'; retaining > 2'", "landscape (garden) wall"], ["Private path", "walkway:"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 2], 0, 22, t[0], t[1]); });
    return K.svg(s, "Site words");
  });

  // ---- L1 Retaining walls
  PIC("site", 1, "Height", function () {
    var s = wall() + K.dim([170, 80], [170, 250], "> 4'", -6, 0, "end") + K.R(300, 60, 120, 20, ASP);
    s += K.lbl([170, 160], -60, -60, "From footing top; > 4': engineer", "top of the footing") + K.lbl([360, 70], 0, -40, "Many inspect all walls", "many inspectors");
    return K.svg(s, "Retaining wall height");
  });
  PIC("site", 1, "Materials", function () {
    var g = cards(["Wood", "Block (CMU)", "Poured", "Garden block", "Stone, gabion"]), s = flat() + g.s, c;
    c = g.c(0); for (var i = 0; i < 4; i++) s += K.R(c[0] - 40, c[1] - 40 + i * 14, 80, 12, C.treated);
    c = g.c(1); for (i = 0; i < 4; i++) s += K.R(c[0] - 40 + (i % 2) * 10, c[1] - 40 + i * 14, 70, 12, "#A9ADB2");
    c = g.c(2); s += K.R(c[0] - 20, c[1] - 40, 40, 56, C.conc) + K.line([c[0], c[1] - 50], [c[0], c[1]], "#B1342A", 2);
    c = g.c(3); for (i = 0; i < 3; i++) s += K.R(c[0] - 40 + i * 4, c[1] - 30 + i * 14, 70, 12, "#C9B8A0");
    c = g.c(4); s += K.R(c[0] - 40, c[1] - 40, 80, 56, K.C.gravel) + K.path("M" + (c[0] - 40) + " " + (c[1] - 12) + " h80 M" + c[0] + " " + (c[1] - 40) + " v56", "none", "#5E6A75", 1);
    var T = [["Ground-contact rated wood", "landscape timbers"], ["Grouted, reinforced", "concrete block (cmu)"], ["Footing steel into wall", "poured concrete"], ["Limit ~2–3'", "landscape (garden) block"], ["Rubble, wire baskets", "gabions"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 20], 0, 20, t[0], t[1]); });
    return K.svg(s, "Retaining wall materials");
  });
  PIC("site", 1, "Building it right", function () {
    var s = wall() + K.line([240, 150], [400, 150], "#7A5A3A", 4) + K.R(400, 136, 40, 28, C.treated);
    s += K.lbl([225, 263], -60, 20, "Concrete footing (masonry)", "concrete footing") + K.lbl([380, 150], 0, 60, "Tieback + deadman", "spiked");
    return K.svg(s, "Building a retaining wall");
  });
  PIC("site", 1, "Drainage: the big one", function () {
    var s = wall() + K.arrow([300, 120], [250, 220], BLU, 2);
    s += K.lbl([220, 229], -80, -60, "Weep holes near bottom", "weep holes near") + K.lbl([270, 150], 80, 40, "Gravel, fabric, drain pipe", "filter fabric");
    return K.svg(s, "Retaining wall drainage");
  });
  PIC("site", 1, "Report these", function () {
    var s = wall() + K.path("M200 80 L186 250", "none", RED, 2, ' stroke-dasharray="5 4"') + K.R(206, 150, 20, 20, "#F4F4F2", ' fill-opacity=".7"') + K.dim([150, 80], [150, 230], "> 30\"", -6, 0, "end");
    s += K.lbl([192, 120], -80, -60, "Leaning, bowing, sliding", "rotation") + K.lbl([216, 160], -110, 0, "Efflorescence: water", "efflorescence") +
      K.lbl([340, 120], 0, -60, "No tiebacks; washed out", "tiebacks on a wood") + K.lbl([220, 229], 40, 50, "No or blocked weeps", "no weep holes") + K.lbl([300, 80], 60, -40, "Drop > 30\": fall hazard", "30 inches");
    return K.svg(s, "Retaining wall defects");
  });

  // ---- L2 Grade and drainage
  PIC("site", 2, "Why it matters", function () {
    var s = yard() + K.poly([[90, 210], [300, 190], [300, 200], [90, 216]], "#B08A5A") + K.arrow([260, 196], [100, 214], BLU, 2) + K.path("M40 230 l10 20 l-6 10", "none", "#10241F", 2) + K.R(0, 280, 90, 20, "#8C6A44");
    s += K.lbl([60, 120], 50, -80, "Rot, fungi, termites", "rot wood") + K.lbl([45, 245], 60, 30, "Cracks, heave, frost", "frozen soil") + K.lbl([45, 290], 140, -40, "Clay swells and shrinks", "expansive clay");
    return K.svg(s, "Why drainage matters");
  });
  PIC("site", 2, "The slope numbers", function () {
    var s = yard() + K.dim([94, 196], [200, 196], "10'", 0, -6) + K.dim([210, 214], [210, 222], "", 0, 0) + K.R(220, 220, 100, 8, CON, ' transform="rotate(5.8 220 220)"') + K.path("M400 244 q20 20 40 0", "#9C8A6A", "#10241F", 1) + K.R(440, 190, 40, 50, "#E3D6C3");
    s += K.lbl([200, 216], -20, -110, "Soil: 6\" in first 10'", "6 inches in the first 10") + K.lbl([270, 226], 30, -110, "Paving: 1/8–1/4\"/ft", "hard surfaces") +
      K.lbl([420, 250], -60, 30, "Uphill lots: swales steer", "slopes toward the house") + K.lbl([460, 215], -20, -60, "Not onto neighbor", "neighbor");
    return K.svg(s, "Slope numbers");
  });
  PIC("site", 2, "Steep slopes", function () {
    var g = cards(["Top of a slope", "Bottom of a slope", "Judgment"]), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 60, c[1] - 70, 40, 30, "#E3D6C3") + K.poly([[c[0] - 70, c[1] - 40], [c[0], c[1] - 40], [c[0] + 60, c[1] + 40], [c[0] - 70, c[1] + 40]], "#B08A5A") + K.dim([c[0] - 20, c[1] - 50], [c[0], c[1] - 50], "", 0, 0);
    c = g.c(1); s += K.poly([[c[0] - 70, c[1] + 40], [c[0] - 70, c[1] - 60], [c[0], c[1] + 10], [c[0] + 70, c[1] + 10], [c[0] + 70, c[1] + 40]], "#B08A5A") + K.R(c[0] + 20, c[1] - 20, 40, 30, "#E3D6C3");
    c = g.c(2); s += K.txt(c[0], c[1] - 10, "?", 34, "#10241F", "middle", 900);
    var T = [["40' or H/3", "h/3"], ["15' or H/2", "h/2"], ["Warning may be enough", "judgment call"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 50], 0, 40, t[0], t[1]); });
    return K.svg(s, "Steep slopes");
  });
  PIC("site", 2, "Drainage parts", function () {
    var s = yard() + K.R(70, 200, 40, 6, "#9AA6B1") + K.path("M92 206 V240 L400 268", "none", "#3E4247", 6) + K.R(400, 254, 20, 10, "#3E4247") + K.circ(80, 270, 8, "#3E4247") + K.path("M80 270 H200 L240 250", "none", "#3E4247", 4);
    s += K.lbl([240, 255], 0, -120, "Swales, French drains", "french drains") + K.lbl([410, 255], 0, -80, "Daylight outlet or bubbler", "daylight outlet") + K.lbl([150, 270], 30, 20, "Footing drain to yard drain: defect", "foundation drains");
    return K.svg(s, "Drainage parts");
  });
  PIC("site", 2, "Report these", function () {
    var s = yard() + K.path("M90 212 q30 12 60 2", "#7FC4E8", "#10241F", 1) + K.R(86, 190, 6, 20, "#9AA6B1") + K.R(84, 186, 50, 26, "#7A5A3A", ' fill-opacity=".0"') + K.R(90, 196, 40, 18, "#6E4B2A") + K.bad([84, 30]);
    s += K.lbl([130, 218], 40, 40, "Low spots; slope to house", "low spots") + K.lbl([90, 40], 60, -20, "Gutters dumping at house", "gutters and downspouts") +
      K.lbl([300, 232], 40, -80, "Swales blocked; outlets lost", "swales blocked") + K.lbl([110, 202], 80, -70, "Mulch up on siding", "mulch") + K.lbl([400, 246], 0, 40, "Low lots: watch water", "bottom of hills");
    return K.svg(s, "Drainage defects");
  });

  // ---- L3 Vegetation
  function plants() {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 240, 480, 60, "#B08A5A") + K.R(0, 236, 480, 6, GR);
    s += K.R(120, 120, 220, 120, "#E3D6C3") + K.poly([[100, 120], [230, 50], [360, 120]], C.roof) + tree(420, 100, 50) + K.path("M380 30 Q420 60 360 110", "none", "#7A5A3A", 8);
    s += K.path("M0 60 L480 40", "none", "#10241F", 2) + K.path("M120 236 q10 -40 20 -80 q6 -20 16 -10", "none", "#3E8E41", 3) + K.path("M420 240 q-40 20 -120 20 M420 240 q20 30 50 40", "none", "#7A5A3A", 4);
    s += K.R(40, 210, 50, 30, "#C9CED3") + K.circ(16, 226, 14, TR);
    return s;
  }
  PIC("site", 3, "Scope", function () { return K.svg(plants() + K.R(410, 140, 20, 4, "#7A5A3A") + K.lbl([420, 120], -40, -90, "Dead tree near house: report", "dead tree"), "Vegetation scope"); });
  PIC("site", 3, "Why plants cause trouble", function () {
    var s = plants() + K.R(250, 232, 30, 8, "#7FC4E8") + K.line([440, 120], [470, 238], "#5E6A75", 1.5) + K.path("M90 236 q-30 -10 -60 0", "none", "#E9B30C", 0);
    s += K.lbl([360, 110], -40, -60, "Branches rub, hold moisture", "branches and leaves") + K.lbl([140, 180], -60, -30, "Vines on siding", "vines") +
      K.lbl([340, 262], 0, 26, "Roots reach to the canopy", "tree roots") + K.lbl([420, 60], -20, -40, "Limbs fall; leaves clog gutters", "limbs and whole trees fall") +
      K.lbl([200, 52], 0, -30, "Trees near service wires", "service wires") + K.lbl([265, 234], 10, -60, "Sprinklers wet the house", "sprinklers") +
      K.lbl([455, 180], -20, 40, "Guy wires: mark them", "guy wires") + K.lbl([240, 200], 0, -60, "Wildfire: defensible space", "wildfire") + K.lbl([65, 222], -10, -100, "Keep 1' clear of condenser", "condenser");
    return K.svg(s, "Why plants cause trouble");
  });
  PIC("site", 3, "Report these", function () {
    var s = plants() + K.line([416, 100], [400, 60], "#7A5A3A", 4) + K.bad([450, 40]);
    s += K.lbl([360, 110], -60, -70, "Plants on siding or roof", "plants touching") + K.lbl([420, 100], -20, 70, "Dead or leaning trees", "diseased") +
      K.lbl([340, 262], -10, 26, "Roots lifting walks", "lifted or cracked by roots") + K.lbl([200, 52], 0, 40, "Limbs at wires", "limbs near overhead") + K.lbl([16, 226], 20, -100, "Hiding the house: safety", "burglars");
    return K.svg(s, "Vegetation defects");
  });

  // ---- L4 Drives, walks, patios
  PIC("site", 4, "Driveways", function () {
    var s = plan() + K.dim([330, 230], [380, 230], "10'", 0, -6) + K.circ(355, 262, 6, "#3E4247");
    s += K.lbl([355, 210], 40, -40, "10' one lane, 20' two", "10 feet for one lane") + K.lbl([355, 180], -60, -40, "Side garage: 20' to turn", "side or rear entry") +
      K.lbl([355, 262], 60, 10, "Culvert: drainage", "culverts under") + K.lbl([355, 240], 80, -40, "Steep: scrape, ice, water", "steep drives");
    return K.svg(s, "Driveways");
  });
  PIC("site", 4, "Walkways", function () {
    var s = plan() + K.dim([230, 222], [244, 222], "", 0, 0) + K.R(226, 186, 22, 4, "#7D8A96");
    s += K.lbl([237, 220], -60, 30, "48\" side by side; 60\" chair", "48 inches") + K.lbl([237, 200], -100, -20, "< 36\" at main door: hazard", "under 36 inches") +
      K.lbl([237, 188], 80, -30, "4+ risers: handrail", "four or more risers") + K.lbl([240, 263], 120, 0, "Check public sidewalk", "public sidewalks");
    return K.svg(s, "Walkways");
  });
  PIC("site", 4, "Patios", function () {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 40, 160, 220, "#E3D6C3") + K.R(160, 150, 240, 14, CON) + K.R(160, 164, 240, 136, "#B08A5A") + K.R(0, 140, 160, 14, C.wood2);
    s += K.line([380, 110], [380, 150], "#3E4247", 3) + K.line([200, 110], [380, 110], "#3E4247", 3) + K.dim([420, 156], [420, 230], "> 30\"", 6, 0, "start") + K.R(0, 230, 480, 70, "#9C7A4F", ' fill-opacity=".4"');
    s += K.lbl([300, 110], 0, -40, "> 30\" high: guards", "more than 30 inches") + K.lbl([150, 148], 20, 80, "At framing level: rot", "floor framing");
    return K.svg(s, "Patios");
  });
  PIC("site", 4, "Concrete", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#A9C98A", ' stroke-width="0"') + K.R(40, 60, 400, 160, CON) + K.line([173, 60], [173, 220], "#7D8A96", 2) + K.line([306, 60], [306, 220], "#7D8A96", 2);
    s += K.R(40, 40, 400, 20, "#3E3A36") + K.path("M340 120 l10 6 l6 -4 l8 10 M360 160 l-6 8 l10 4", "none", "#5E6A75", 1) + K.circ(110, 170, 10, "#C2C5C2") + K.R(40, 240, 400, 30, "#B08A5A") + K.R(40, 230, 400, 10, CON);
    s += K.lbl([240, 235], 0, 40, "≥ 3 1/2\" on compacted soil", "3 1/2 inches thick") + K.lbl([173, 140], -60, -110, "Control joints ~10'", "control joints") +
      K.lbl([240, 50], 80, -30, "Isolation joint at house", "isolation joints") + K.lbl([110, 170], -40, 60, "Frost: spalling", "32 f") + K.lbl([350, 130], 40, 70, "Dusting, crazing", "crazing");
    return K.svg(s, "Concrete flatwork");
  });
  PIC("site", 4, "Asphalt", function () {
    var s = plan() + K.path("M340 210 l10 10 l-4 10 l8 10", "none", "#F4F4F2", 1);
    s += K.lbl([355, 225], 40, -60, "2–4\" thick; seal cracks", "2 to 4 inches");
    return K.svg(s, "Asphalt");
  });
  PIC("site", 4, "Pavers and flagstone", function () {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 210, 480, 90, "#B08A5A");
    for (var i = 0; i < 8; i++) s += K.R(60 + i * 46, 150, 42, 20, "#B7624A");
    s += K.R(60, 170, 368, 16, "#E6D3A1") + K.R(60, 186, 368, 24, K.C.gravel);
    s += K.lbl([240, 190], 0, 70, "Compacted gravel + sand base", "gravel and sand base");
    return K.svg(s, "Pavers");
  });
  PIC("site", 4, "Report these", function () {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 40, 80, 200, "#E3D6C3") + K.R(0, 200, 480, 100, "#B08A5A");
    s += K.R(80, 190, 60, 14, "#6E4B2A") + K.R(140, 180, 150, 16, CON) + K.R(290, 186, 150, 16, CON) + K.R(330, 182, 40, 4, "#7FC4E8") + K.R(440, 190, 30, 10, "#B7624A", ' transform="rotate(-12 455 195)"');
    s += K.lbl([220, 186], -40, -100, "Slope to house, cracks, spalling", "cracking, crazing") + K.lbl([290, 188], 40, -80, "Lip: trip; puddles: slip", "trip hazard") +
      K.lbl([455, 194], -20, 60, "Loose pavers, edging", "loose pavers") + K.lbl([110, 196], 20, 60, "Walk above bed traps water", "higher than the planting");
    return K.svg(s, "Paving defects");
  });

  // ---- L5 Pool barriers
  function pool() {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 230, 480, 70, "#A9C98A") + K.R(0, 40, 120, 190, "#E3D6C3") + K.R(40, 120, 40, 110, "#BFE0F2") + K.R(90, 110, 24, 24, "#fff");
    s += K.R(120, 130, 340, 4, "#3E4247");
    for (var x = 124; x < 460; x += 12) if (x < 270 || x > 330) s += K.line([x, 130], [x, 230], "#3E4247", 2);
    s += K.R(270, 130, 60, 100, "none", ' stroke="#3E4247" stroke-width="3"') + K.R(324, 170, 8, 10, "#B1342A") + K.R(140, 250, 220, 30, "#7FC4E8", ' rx="6"');
    return s;
  }
  PIC("site", 5, "Why it matters", function () {
    var s = pool();
    s += K.lbl([250, 265], 0, -200, "Inspect barrier or disclaim", "400 children") + K.lbl([200, 180], -40, -80, "Presence and condition only", "presence and condition");
    return K.svg(s, "Pool barrier");
  });
  PIC("site", 5, "Fences and walls", function () {
    var s = pool() + K.R(390, 200, 36, 30, "#B7624A") + K.dim([440, 140], [440, 200], "", 0, 0);
    s += K.lbl([200, 180], -30, -130, "Not climbable", "not be climbable") + K.lbl([440, 170], -20, -90, "Rails ≥ 45\" apart", "45 inches") +
      K.lbl([150, 200], 30, -90, "Openings ≤ 1 3/4\"", "1 3/4") + K.lbl([408, 215], 0, 60, "No pots or benches near", "benches");
    return K.svg(s, "Pool fence");
  });
  PIC("site", 5, "Gates", function () {
    var s = pool() + K.path("M330 230 q-30 20 -60 0", "none", "#B1342A", 2, ' stroke-dasharray="4 3"');
    s += K.lbl([328, 175], 60, -100, "Self-closing, self-latching", "double gate") + K.lbl([300, 240], 60, 30, "Swings away from pool", "swing away");
    return K.svg(s, "Pool gate");
  });
  PIC("site", 5, "The house wall as part of the barrier", function () {
    var s = pool() + K.R(70, 170, 6, 10, "#B1342A") + K.R(50, 210, 14, 16, "#5E6A75");
    s += K.lbl([60, 175], 60, -140, "Doors self-close and latch", "garage service door") + K.lbl([102, 122], 60, -60, "Latches ≥ 54\" up; alarm", "54 inches") + K.lbl([57, 218], 60, 40, "No pet door into pool area", "pet doors");
    return K.svg(s, "House wall barrier");
  });
  PIC("site", 5, "Report these", function () {
    var s = pool() + K.bad([300, 110]) + K.R(324, 210, 8, 10, "#B1342A");
    s += K.lbl([328, 215], 60, -120, "Low latch, gaps, climbable", "low latch") + K.lbl([300, 180], -40, 90, "Gate swings in; won't latch", "gate swinging toward") + K.lbl([90, 125], 30, -90, "Alarm off; pet door", "disabled door alarm");
    return K.svg(s, "Pool barrier defects");
  });
})();
