// Roof Components: pictures for single slides (one fact each), where the section picture does not show it.
// Key: "roof|lesson|Section title|fact number in that section".
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }
  function slope(x, y, run, rise, col, txt) { // a slope triangle: run px across, rise px up
    return K.poly([[x, y], [x + run, y], [x + run, y - rise]], col || "#E9F1F6") + K.txt(x + run / 2, y + 14, "12", 11, "#8E5C00", "middle", 700) + K.txt(x + run + 6, y - rise / 2 + 4, txt, 11, "#8E5C00", "start", 700);
  }
  function person(x, y, sc, col) { // a simple standing person, feet at (x,y)
    sc = sc || 1; col = col || "#2F5D7C";
    return K.circ(x, y - 58 * sc, 7 * sc, "#E8C4A0") + K.path("M" + x + " " + (y - 50 * sc) + " v26 M" + x + " " + (y - 24 * sc) + " l-8 24 M" + x + " " + (y - 24 * sc) + " l8 24 M" + x + " " + (y - 44 * sc) + " l-12 12 M" + x + " " + (y - 44 * sc) + " l12 10", "none", col, 4 * sc);
  }
  function drops(x, y, n, col) { var s = ""; for (var i = 0; i < n; i++) s += K.path("M" + (x + i * 14) + " " + (y + (i % 2) * 8) + " q-4 7 0 9 q4 -2 0 -9", col || "#5AA9E6", "#2F7FB8", 1); return s; }

  // ---- Lesson 0: asphalt shingle types ----
  PIC("roof", 0, "Asphalt (composition) shingles|1", function () {
    var s = flat();
    s += K.card(8, 8, 228, 136, "Three-tab: flat") + K.card(244, 8, 228, 136, "Laminated: thick, layered");
    s += K.R(24, 40, 196, 40, "#6A6F75") + K.R(24, 80, 196, 44, "#5A5F6A") + K.line([89, 80], [89, 124], "#2B2E35", 2) + K.line([154, 80], [154, 124], "#2B2E35", 2) + K.line([24, 74], [220, 74], "#E8D36A", 2);
    s += K.R(260, 40, 196, 44, "#6A6F75") + K.R(260, 84, 196, 26, "#4A4E55");
    [[260, 300], [318, 350], [378, 410], [424, 456]].forEach(function (p, i) { s += K.R(p[0], 84, p[1] - p[0] - 6, 40 - (i % 2) * 8, "#5A5F6A"); });
    s += K.card(8, 152, 228, 140, "1 square = 100 sq ft") + K.R(70, 178, 104, 104, "#9DA3A8") + K.rows([70, 178], [174, 178], [174, 282], [70, 282], 8, "#5A5F6A", 1);
    s += K.dim([70, 290], [174, 290], "10 ft", 0, -4) + K.dim([182, 178], [182, 282], "10 ft", 6, 4, "start");
    s += K.card(244, 152, 228, 140, "Too heavy for weak framing");
    s += K.R(270, 262, 12, 24, C.wall) + K.R(430, 262, 12, 24, C.wall) + K.path("M262 256 Q356 286 450 256", "none", C.wood, 10);
    for (var i = 0; i < 3; i++) s += K.path("M266 " + (244 - i * 9) + " Q356 " + (274 - i * 9) + " 446 " + (244 - i * 9), "none", ["#5A5F6A", "#6A6F75", "#4A4E55"][i], 8);
    s += K.bad([450, 220]);
    s += K.lbl([120, 100], 0, 46, "~20 yr warranty, ~200 lb/square", "three-tab") +
      K.lbl([356, 100], 0, 34, "Dimensional 25–30 yr; laminated\n35+ yr, over 400 lb/square", "dimensional|laminated") +
      K.lbl([122, 230], 0, 34, "A square: 100 sq ft of roof", "square = 100") +
      K.lbl([356, 240], 0, -36, "Heavy shingles + extra layers\ncan overload weak framing", "extra layers");
    return K.svg(s, "Asphalt shingle types and weights");
  });

  // ---- Lesson 1: tile and slate ----
  function tileRoof(x0, y0, x1, y1, col) { // a tile roof seen from the side, sloping up to the right
    var s = K.poly([[x0, y0], [x1, y1], [x1, y1 + 14], [x0, y0 + 14]], C.osb), n = 9;
    for (var i = 0; i < n; i++) { var ax = x0 + (x1 - x0) * i / n, ay = y0 + (y1 - y0) * i / n, bx = x0 + (x1 - x0) * (i + 1) / n, by = y0 + (y1 - y0) * (i + 1) / n; s += K.path("M" + ax + " " + ay + " Q" + ((ax + bx) / 2) + " " + ((ay + by) / 2 - 16) + " " + bx + " " + by + " L" + bx + " " + (by + 6) + " Q" + ((ax + bx) / 2) + " " + ((ay + by) / 2 - 8) + " " + ax + " " + (ay + 6) + " Z", col || "#C0603A"); }
    return s;
  }
  PIC("roof", 1, "Clay and concrete tile|3", function () {
    var s = flat();
    s += K.soil(0, 270, 480, 30) + K.R(40, 170, 250, 100, C.wall) + tileRoof(20, 176, 300, 60);
    s += K.path("M300 60 L340 60", "none", "#10241F", 1);
    s += K.bm([350, 270], [300, 160], 6, "#9AA6B1") + K.bm([370, 270], [320, 160], 6, "#9AA6B1");
    for (var r = 0; r < 6; r++) { var t = 0.15 + r * 0.14; s += K.line([350 - 50 * t, 270 - 110 * t], [370 - 50 * t, 270 - 110 * t], "#9AA6B1", 4); }
    s += person(345, 196, 0.85) + K.R(328, 140, 16, 8, "#333") + K.path("M146 115 l6 -10 l4 8 l6 -10", "none", C.red, 2.4) + K.bad([170, 100]);
    s += K.path("M120 128 q8 -14 20 -6 q4 8 -6 10 z", "#3E4247");
    s += K.lbl([154, 112], -60, -70, "Clay tiles break easily:\nmost inspectors don't walk them", "clay tiles break") +
      K.lbl([336, 144], 40, -70, "Look from the ladder,\nbinoculars or a drone", "should not walk") +
      K.lbl([210, 120], 40, 110, "Concrete tile is sturdier: walk\nit only with training", "concrete is sturdier");
    return K.svg(s, "Do not walk on clay tile");
  });

  PIC("roof", 1, "Clay and concrete tile|10", function () {
    var s = flat();
    s += tileRoof(20, 250, 460, 70, "#B0563A");
    for (var i = 0; i < 9; i++) s += '<path d="M' + (70 + i * 45) + " " + (215 - i * 18) + ' q14 -6 26 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>';
    for (var j = 0; j < 30; j++) s += K.line([30 + (j * 53) % 440, 10 + (j * 37) % 120], [24 + (j * 53) % 440, 26 + (j * 37) % 120], "#5AA9E6", 1.6);
    s += K.path("M220 150 l40 -6 l6 10 l-44 8 z", "#2B2E35") + K.path("M206 166 q-10 4 -20 2 M210 176 q-12 6 -24 4", "none", "#10241F", 1.6);
    s += K.poly([[390, 210], [430, 210], [410, 175]], "#F6D65A") + K.txt(410, 204, "!", 18, "#10241F", "middle", 800);
    s += K.lbl([240, 150], -40, -90, "Wet tiles are very slippery", "slippery") +
      K.lbl([292, 120], 80, -50, "Glazed tile: the worst", "glazed");
    return K.svg(s, "Wet tile is slippery");
  });

  PIC("roof", 1, "Slate|1", function () {
    var s = flat(), x0 = 150, px = 1.4; // 1.4 px per year
    s += K.txt(240, 30, "How long slate lasts (years)", 13, "#10241F", "middle", 700);
    [0, 50, 100, 150, 200].forEach(function (y) { s += K.line([x0 + y * px, 50], [x0 + y * px, 250], "#C9D6DE", 1) + K.txt(x0 + y * px, 266, String(y), 11, "#4A5A63", "middle", 600); });
    s += K.txt(140, 96, "Soft slate", 12, "#10241F", "end", 700) + K.R(x0 + 20 * px, 80, 20 * px, 26, "#8E9AA6") + K.R(x0, 80, 20 * px, 26, "#8E9AA6", ' fill-opacity=".25"');
    s += K.txt(140, 156, "Hard slate", 12, "#10241F", "end", 700) + K.R(x0, 140, 200 * px, 26, "#3E4A57") + K.path("M" + (x0 + 200 * px) + " 140 l14 13 l-14 13", "#3E4A57");
    s += K.txt(140, 216, "Old roofs today", 12, "#10241F", "end", 700) + K.R(x0, 200, 100 * px, 26, "#6F8090");
    for (var i = 0; i < 4; i++) s += K.poly([[30 + i * 22, 280 - i * 6], [48 + i * 22, 280 - i * 6], [48 + i * 22, 250 - i * 6], [30 + i * 22, 250 - i * 6]], "#4E5A66");
    s += K.lbl([x0 + 30 * px, 93], 60, -40, "Soft slate: 20 to 40 years", "soft slate") +
      K.lbl([x0 + 150 * px, 153], 10, 40, "Hard slate: 200 years or more", "hard slate") +
      K.lbl([x0 + 100 * px, 213], 70, 22, "100-year-old slate roofs exist", "100-year");
    return K.svg(s, "Slate life");
  });

  // ---- Lesson 2: metal and wood ----
  PIC("roof", 2, "Metal: shingle or panel|3", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "No underlayment") + K.card(244, 26, 228, 266, "With underlayment");
    [[20, 0], [256, 1]].forEach(function (c) {
      var x = c[0];
      s += K.poly([[x, 160], [x + 200, 80], [x + 200, 92], [x, 172]], "#A7B4BE") + K.poly([[x, 176], [x + 200, 96], [x + 200, 108], [x, 188]], C.osb);
      if (c[1]) s += K.poly([[x, 173], [x + 200, 93], [x + 200, 96], [x, 176]], "#2B2B2B") + K.ok([x + 120, 210]);
      else { s += drops(x + 50, 150, 6); s += K.R(x + 20, 250, 180, 10, C.dry) + K.circ(x + 110, 262, 14, "#C9B48A", ' fill-opacity=".8" stroke-width="0"'); }
    });
    s += K.lbl([110, 160], 0, 40, "Condensation under the\nmetal drips down", "condensation") +
      K.lbl([130, 262], 0, 22, "...and looks like a leak", "looks like a leak") +
      K.lbl([376, 133], 0, -80, "Underlayment catches it", "underlayment");
    return K.svg(s, "Condensation under metal roofing");
  });

  PIC("roof", 2, "Metal: shingle or panel|6", function () {
    var s = flat();
    s += K.card(8, 30, 228, 262, "Minimum") + K.card(244, 30, 228, 262, "Recommended");
    s += K.poly([[30, 240], [210, 240], [210, 195]], "#B9C0C6") + K.line([30, 240], [210, 195], "#5E6A75", 4);
    s += K.poly([[266, 240], [446, 240], [446, 180]], "#B9C0C6") + K.line([266, 240], [446, 180], "#5E6A75", 4);
    for (var i = 1; i < 6; i++) { s += K.line([30 + i * 30, 240 - i * 7.5], [36 + i * 30, 232 - i * 7.5], "#3E4247", 2) + K.line([266 + i * 30, 240 - i * 10], [272 + i * 30, 230 - i * 10], "#3E4247", 2); }
    s += K.txt(120, 258, "run 12", 11, "#8E5C00", "middle", 700) + K.txt(216, 222, "rise 3", 11, "#8E5C00", "start", 700) + K.txt(356, 258, "run 12", 11, "#8E5C00", "middle", 700) + K.txt(452, 214, "4", 11, "#8E5C00", "start", 700);
    s += K.lbl([120, 218], -10, -100, "Metal shingles: at least 3:12", "3:12") + K.lbl([356, 210], 0, -100, "4:12 recommended", "4:12 recommended");
    return K.svg(s, "Metal shingle slope");
  });

  PIC("roof", 2, "Metal: shingle or panel|9", function () {
    var s = flat();
    s += K.poly([[20, 250], [460, 250], [400, 70], [80, 70]], "#A7B4BE");
    for (var x = 0; x <= 10; x++) s += K.line([20 + x * 44, 250], [80 + x * 32, 70], "#6E7B88", 2.4);
    for (var j = 0; j < 8; j++) s += '<path d="M' + (90 + j * 40) + " " + (120 + (j % 3) * 30) + ' q10 -4 22 0" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>';
    s += '<ellipse cx="250" cy="200" rx="34" ry="14" fill="#7D8A96" opacity=".7"/><ellipse cx="250" cy="200" rx="18" ry="7" fill="#5E6A75" opacity=".8"/>';
    s += K.path("M240 130 l34 -4 l4 9 l-36 6 z", "#2B2E35");
    s += K.lbl([250, 200], 70, 40, "Metal dents under foot", "dents") + K.lbl([258, 132], -80, -70, "Wet metal is slippery", "slippery");
    return K.svg(s, "Do not walk wet metal");
  });

  PIC("roof", 2, "Wood shingles and shakes|1", function () {
    var s = flat();
    s += K.card(8, 26, 150, 266, "Shingle: sawn") + K.card(166, 26, 150, 266, "Shake: split") + K.card(324, 26, 148, 266, "Shakes: felt between");
    s += K.poly([[50, 60], [116, 60], [112, 270], [54, 270]], "#D2A96B");
    for (var i = 0; i < 6; i++) s += K.line([56 + i * 10, 64], [58 + i * 9, 266], "#B48A52", 0.8);
    s += K.path("M200 60 L284 60 L280 270 L204 270 Z", "#B07E45") + K.path("M206 70 q6 60 -2 120 q4 40 2 76 M222 64 q-6 80 4 200 M240 64 q8 70 -4 130 q4 40 0 72 M262 64 q-4 90 6 200 M276 70 q6 90 -2 196", "none", "#7A5530", 1.6);
    for (var r = 0; r < 4; r++) { var y = 250 - r * 46; s += K.poly([[336, y], [460, y - 20], [460, y - 4], [336, y + 16]], "#B07E45") + K.poly([[336, y - 22], [460, y - 42], [460, y - 36], [336, y - 16]], "#2B2B2B"); }
    s += K.lbl([84, 160], 0, 60, "Smooth, even", "sawn") + K.lbl([242, 160], 0, 60, "Thicker, rough", "split") + K.lbl([398, 150], 0, 116, "Felt interlayment", "interlayment");
    return K.svg(s, "Wood shingles and shakes");
  });

  PIC("roof", 2, "Wood shingles and shakes|2", function () {
    var s = flat(), x0 = 150, k = 0.27; // px per pound
    s += K.txt(240, 26, "Weight of one square (lb per 100 sq ft)", 13, "#10241F", "middle", 700);
    var rows = [["Metal", 100, 100, "#8E9AA6"], ["Three-tab asphalt", 200, 200, "#6A6F75"], ["Wood shingles/shakes", 250, 350, "#B07E45"], ["Laminated asphalt", 400, 450, "#4A4E55"], ["Slate", 700, 1000, "#3E4A57"], ["Tile", 600, 1100, "#C0603A"]];
    rows.forEach(function (r, i) {
      var y = 46 + i * 36;
      s += K.txt(x0 - 8, y + 17, r[0], 11, "#10241F", "end", i === 2 ? 800 : 600) + K.R(x0, y, r[1] * k, 24, r[3]) + (r[2] > r[1] ? K.R(x0 + r[1] * k, y, (r[2] - r[1]) * k, 24, r[3], ' fill-opacity=".35"') : "");
    });
    s += K.lbl([x0 + 300 * k, 130], 60, -30, "Wood: light, 250–350 lb/square", "250") +
      K.lbl([x0 + 80 * k, 130], 40, 150, "Life about 30 years", "30 years");
    return K.svg(s, "Roof covering weights");
  });

  PIC("roof", 2, "Wood shingles and shakes|6", function () {
    var s = flat(), w = [70, 54, 82, 60, 76, 66], y0 = 200;
    for (var r = 0; r < 3; r++) {
      var x = 30 + r * 18, y = y0 - r * 56;
      for (var i = 0; i < 6 && x < 440; i++) { s += K.R(x, y, w[(i + r) % 6], 74, ["#D2A96B", "#C99A5B", "#D9B47A"][(i + r) % 3]); x += w[(i + r) % 6] + 8; }
    }
    s += K.dim([100, 280], [108, 280], "", 0, 0) + K.dim([30, 120], [48, 120], "", 0, 0);
    s += K.lbl([104, 240], -10, 40, "Gaps 1/4 to 3/8\" (shakes 3/8 to 5/8\")", "gaps between") +
      K.lbl([39, 150], 30, -110, "Offset the gaps at least\n1 1/2\" course to course", "offset 1 1/2");
    return K.svg(s, "Gaps and offsets in wood shingles");
  });

  PIC("roof", 2, "Wood shingles and shakes|8", function () {
    K.view(240, 40, 1);
    var s = K.poly([[20, 60], [240, 280], [240, 40]], "#B07E45") + K.poly([[460, 60], [240, 280], [240, 40]], "#C99A5B");
    s += K.poly([[200, 40], [280, 40], [280, 280], [200, 280]], "#2B2B2B", ' fill-opacity=".85"') + K.poly([[214, 40], [266, 40], [266, 280], [214, 280]], "#B9C0C6");
    for (var y = 60; y < 270; y += 26) s += K.line([20 + (y - 60), y], [214, y], "#7A5530", 1) + K.line([266, y], [460 - (y - 60), y], "#7A5530", 1);
    s += K.dim([214, 30], [266, 30], "20–24\"", 0, -6) + K.dim([200, 292], [280, 292], "36\" felt", 0, -4);
    s += K.lbl([240, 150], 80, -40, "Metal valley at least 20\"\nwide (24\" recommended)", "20 inches") +
      K.lbl([206, 230], -80, 30, "Over 36\" felt", "36 inch felt") +
      K.lbl([120, 100], -40, -50, "No closed valleys where rain\nis heavy or debris collects", "closed valleys");
    return K.svg(s, "Valley under wood shingles (top view)");
  });

  // ---- Lesson 5: why gutters ----
  PIC("roof", 5, "Gutters|1", function () {
    var s = flat();
    s += K.card(8, 8, 228, 284, "With gutters") + K.card(244, 8, 228, 284, "Without");
    [[10, 1], [246, 0]].forEach(function (c) {
      var x = c[0], good = c[1];
      s += K.soil(x + 2, 150, 222, 140, good ? "#D9C29A" : "#8E7350") + K.R(x + 2, 186, 90, 100, C.air, ' stroke-width="0"') + K.R(x + 92, 110, 20, 176, C.conc);
      s += K.R(x + 30, 60, 82, 50, C.wall) + K.poly([[x + 20, 60], [x + 130, 36], [x + 130, 46], [x + 20, 70]], C.roof);
      if (good) s += K.R(x + 126, 40, 14, 12, "#E7E7E7") + K.R(x + 136, 52, 6, 96, "#E7E7E7") + K.R(x + 136, 142, 70, 6, "#E7E7E7") + drops(x + 196, 152, 2);
      else s += drops(x + 134, 70, 4) + drops(x + 130, 120, 3) + K.arrow([x + 160, 200], [x + 116, 200], C.blue) + K.circ(x + 50, 278, 12, "#5AA9E6", ' fill-opacity=".6"') + K.path("M" + (x + 150) + " 250 q6 -4 12 0 q6 4 12 0", "none", "#3E2A14", 3);
    });
    s += K.lbl([160, 220], 0, 40, "Dry soil at the foundation", "dry soil") +
      K.lbl([306, 278], 40, -10, "Water in the basement", "less water") +
      K.lbl([406, 200], 0, -50, "Pressure on the walls", "pressure") +
      K.lbl([408, 250], -90, -10, "Termites", "termites");
    return K.svg(s, "Why gutters matter");
  });

  // ---- Lesson 6: walls beside roofs ----
  PIC("roof", 6, "Sidewalls and headwalls|3", function () {
    K.view(170, 150, 15);
    var s = K.poly([[0, 0, 0], [0, 0, 7], [0, 8, 7], [0, 8, 0]], "#E2C9A8");
    for (var sz = 0.6; sz < 7; sz += 0.6) s += K.line([0, 0, sz], [0, 8, sz], "#C9AE88", 1);
    s += K.poly([[0, 0, 4], [10, 0, 4], [10, 8, 0], [0, 8, 0]], C.osb);
    for (var i = 0; i < 5; i++) {
      var y = 8 - i * 1.6, z = i * 0.8;
      s += K.poly([[0, y - 2, z + 1], [0, y, z], [0, y, z + 1.4], [0, y - 2, z + 2.4]], "#C9CDD2") + K.poly([[0, y - 2, z + 1], [0, y, z], [1, y, z], [1, y - 2, z + 1]], "#B9C0C6");
      s += K.poly([[0.05, y - 1.6, z + 0.85], [10, y - 1.6, z + 0.85], [10, y, z + 0.05], [0.05, y, z + 0.05]], "#5A5F6A");
    }
    s += K.lbl([0.5, 4.8, 1.8], -60, -70, "One step flashing piece\nper shingle course", "one piece per course") +
      K.lbl([6, 3.2, 2.4], 60, -40, "Shingles lap over each piece", "step flashing");
    return K.svg(s, "Step flashing at a sidewall");
  });

  PIC("roof", 6, "Sidewalls and headwalls|6", function () {
    var s = flat();
    s += K.R(330, 30, 120, 260, "#E2C9A8") + K.poly([[20, 120], [330, 220], [330, 236], [20, 136]], C.roof);
    for (var i = 0; i < 4; i++) s += K.arrow([60 + i * 60, 146 + i * 19], [100 + i * 60, 159 + i * 19], C.blue);
    s += K.poly([[290, 207], [330, 220], [330, 150], [322, 150], [322, 212]], "#B9C0C6");
    s += K.R(300, 196, 30, 20, "#5AA9E6", ' fill-opacity=".5" stroke-width="0"');
    s += K.path("M352 240 q6 20 -2 46 M372 236 q-4 26 4 50", "none", "#8E7350", 6, ' opacity=".6"');
    s += K.lbl([326, 170], -40, -90, "Roof drains toward the wall:\nflashing must go higher", "taller flashing|drain toward") +
      K.lbl([360, 262], 40, -30, "Stains below = leaks", "stain");
    return K.svg(s, "A wall the roof drains toward");
  });
})();
