// Pictures for Interior (NHIE Volume 2). Section pictures with one label per fact where possible.
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }
  // ---- stair profile: bottom-left at (x0, y0) going up to the right. n risers, r px rise, t px run.
  function stair(x0, y0, n, r, t, o) {
    o = o || {}; var s = "", nose = o.nose === undefined ? 5 : o.nose;
    var top = [x0 + (n - 1) * t, y0 - n * r];
    s += K.poly([[x0, y0], [x0 + (n - 1) * t + t * 0.2, y0 - n * r], [x0 + (n - 1) * t + t * 0.2, y0 - n * r + 30], [x0 + 30, y0]], C.wood2);
    for (var i = 0; i < n; i++) {
      var x = x0 + i * t, y = y0 - (i + 1) * r;
      if (!o.open) s += K.R(x, y, 4, r, "#E6D3B0");
      s += K.R(x - nose, y - 4, (i === n - 1 ? (o.landing || t) : t) + nose, 6, C.wood);
    }
    return { s: s, top: top, at: function (i) { return [x0 + i * t, y0 - (i + 1) * r]; } };
  }

  // ---------- Lesson 0 ----------
  PIC("interior", 0, "Scope", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(0, 30, 480, 10, "#EDE7DB");
    s += K.R(20, 40, 10, 230, "#B85C4A") + K.R(30, 40, 8, 230, C.osb) + K.fluff(38, 40, 22, 230) + K.R(60, 40, 6, 230, C.dry);
    s += K.R(66, 40, 414, 230, "#F7F3EA", ' stroke-width="0"');
    s += '<ellipse cx="200" cy="48" rx="34" ry="9" fill="#C9B48A" opacity=".8"/>';
    s += K.R(110, 120, 56, 150, "#B08D55") + K.circ(156, 200, 3, "#5E6A75") + K.R(200, 90, 70, 70, "#BFE0F2") + K.R(196, 86, 78, 78, "none", ' stroke="#F4F4F2" stroke-width="6"');
    s += K.R(290, 190, 70, 80, "#C99A5B") + K.R(286, 182, 78, 10, "#E9EEF2");
    var st = stair(380, 270, 6, 30, 16, { nose: 3 }); s += st.s;
    s += K.R(330, 120, 18, 26, "#3E4247") + K.R(334, 124, 10, 8, "#7FC3A8") + K.bad([356, 118]);
    s += K.lbl([40, 150], 10, -100, "A wall is a system: siding,\nframing, insulation, finish", "a house is a system") +
      K.lbl([200, 48], 60, 20, "Ceiling stain: points to a\nroof leak elsewhere", "point to problems") +
      K.lbl([138, 200], -50, 60, "Doors", "in scope") + K.lbl([235, 125], 20, 70, "Windows", "in scope") +
      K.lbl([325, 230], -40, 40, "Cabinets, counters", "in scope") + K.lbl([420, 210], 20, -40, "Stairs, railings", "in scope") +
      K.lbl([339, 133], 30, 10, "Security, data, smart home:\nout of scope, disclaim", "low voltage");
    return K.svg(s, "What the interior inspection covers");
  });

  PIC("interior", 0, "Drywall (gypsum board, plasterboard; brand Sheetrock)", function () {
    var s = flat();
    s += K.R(20, 20, 300, 26, "#F2F0EA") + K.path("M20 33 q4 -6 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0", "none", "#C9C3B4", 2);
    s += K.R(20, 60, 120, 220, "#EEEDE8") + K.R(140, 60, 120, 220, "#E6E5DF");
    for (var x = 20; x <= 260; x += 40) for (var y = 72; y < 280; y += 27) s += K.circ(x + (x === 20 ? 4 : x === 260 ? -4 : 0), y, 1.8, "#9AA6B1", ' stroke-width="0"');
    s += K.dim([20, 290], [140, 290], "4 ft", 0, -4) + K.dim([270, 60], [270, 280], "8–16 ft", 6, 4, "start");
    s += K.card(330, 60, 142, 220, "Close-up") + K.R(350, 90, 100, 170, "#EEEDE8") + K.line([350, 90], [350, 260], "#10241F", 2);
    for (var j = 0; j < 4; j++) s += K.circ(356, 110 + j * 44, 3, "#9AA6B1");
    s += K.dim([380, 110], [380, 154], "", 0, 0);
    s += K.lbl([80, 160], 0, -20, "Sheets 4 ft wide, 8–16 ft long;\n1/2\" and 5/8\" common", "sheets 4 feet") +
      K.lbl([356, 132], 40, 100, "Nails ~7\" apart on ceilings,\n8\" on walls; 3/8–1/2\" from edge", "nails about 7") +
      K.lbl([170, 33], 40, 30, "Popcorn ceiling before the 1970s:\nmay contain asbestos", "popcorn");
    return K.svg(s, "Drywall");
  });

  PIC("interior", 0, "Plaster", function () {
    var s = flat();
    s += K.R(40, 40, 30, 240, C.wood);
    for (var y = 50; y < 280; y += 22) s += K.R(70, y, 14, 14, "#C99A5B");
    s += K.R(84, 40, 18, 240, "#D8D2C4") + K.R(102, 40, 14, 240, "#E4DFD3") + K.R(116, 40, 6, 240, "#F7F5EF");
    for (var k = 64; k < 280; k += 22) s += K.path("M84 " + k + " q-6 4 -10 0", "#D8D2C4", "#10241F", 0.8);
    s += K.poly([[84, 190], [130, 200], [130, 260], [84, 246]], "#E4DFD3") + K.bad([150, 220]);
    s += K.lbl([77, 100], 60, -60, "Wood, metal or gypsum lath", "lath") +
      K.lbl([110, 140], 80, 0, "3 coats (scratch, brown, finish),\n~7/8\" thick; before the 1950s", "three coats") +
      K.lbl([78, 75], 120, -10, "Keys: plaster squeezed\nbehind the lath", "keys") +
      K.lbl([120, 230], 70, 40, "Lost keys: plaster sags", "sag");
    return K.svg(s, "Plaster on lath");
  });

  PIC("interior", 0, "Suspended (drop) ceilings", function () {
    K.view(150, 80, 16);
    var s = K.poly([[0, 0, 4], [16, 0, 4], [16, 10, 4], [0, 10, 4]], "#D8D2C4");
    for (var x = 0; x <= 16; x += 4) for (var y = 0; y <= 10; y += 5) s += K.line([x + 2, y + 2.5, 4], [x + 2, y + 2.5, 1], "#5E6A75", 1);
    s += K.poly([[0, 0, 1], [16, 0, 1], [16, 10, 1], [0, 10, 1]], "#F4F4F2");
    for (var gx = 0; gx <= 16; gx += 2) s += K.line([gx, 0, 1], [gx, 10, 1], "#B9C0C6", 2);
    for (var gy = 0; gy <= 10; gy += 4 / 1.6) s += K.line([0, gy, 1], [16, gy, 1], "#B9C0C6", 2);
    s += K.poly([[8, 5, 1.05], [10, 5, 1.05], [10, 7.5, 1.6], [8, 7.5, 1.6]], "#FFFFFF");
    s += K.lbl([2, 2.5, 3], -40, -40, "Wire hangers", "wire hangers") + K.lbl([12, 0, 1], 40, -60, "Metal grid (early 1960s on)", "metal grid") +
      K.lbl([9, 6, 1.3], 60, 50, "Lift a tile to look above;\n1950s–70s tiles: possible asbestos", "lift a tile");
    return K.svg(s, "Suspended ceiling");
  });

  PIC("interior", 0, "Report these", function () {
    var s = flat();
    s += K.R(20, 20, 440, 250, "#F7F3EA") + K.R(20, 20, 440, 14, "#EDE7DB") + K.R(0, 270, 480, 30, "#D8CBB4");
    s += K.path("M120 34 l10 30 l-8 26 l12 30", "none", "#10241F", 1.6);
    s += '<ellipse cx="300" cy="40" rx="40" ry="10" fill="#C9B48A" opacity=".8"/>';
    s += K.R(200, 150, 70, 60, "#FFFFFF", ' stroke-width="0"');
    [[380, 80], [400, 130], [380, 180]].forEach(function (p) { s += K.circ(p[0], p[1], 3.5, "#FFFFFF", ' stroke="#9AA6B1"'); });
    s += K.path("M40 40 Q60 150 40 260", "none", "#9AA6B1", 3, ' stroke-dasharray="5 4"');
    s += K.lbl([125, 80], 40, 30, "Cracks", "cracks") + K.lbl([300, 44], 40, 30, "Water stains", "water stains") +
      K.lbl([235, 180], 0, 60, "Fresh paint over one spot:\nwhat does it hide?", "recent repair") +
      K.lbl([390, 130], -10, 80, "Nail pops", "nail pops") + K.lbl([48, 150], 30, 70, "Bowed / uneven wall", "bowed");
    return K.svg(s, "Wall and ceiling defects");
  });

  // ---------- Lesson 1 ----------
  PIC("interior", 1, "Interior doors", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(60, 40, 140, 230, "#F7F3EA") + K.R(80, 50, 100, 220, "#C99A5B") + K.R(74, 44, 112, 226, "none", ' stroke="#E6D3B0" stroke-width="8"');
    [70, 160, 250].forEach(function (y) { s += K.R(76, y, 6, 16, "#9AA6B1"); });
    s += K.circ(170, 160, 5, "#B9C0C6");
    s += K.dim([40, 50], [40, 270], "80\"", -6, 4, "end") + K.dim([80, 284], [180, 284], "12–36\"", 0, -4);
    s += K.card(250, 30, 222, 120, "Shim + casing nail") + K.R(270, 60, 30, 80, C.wood) + K.poly([[300, 80], [316, 80], [300, 120]], "#E6D3B0") + K.R(316, 60, 16, 80, "#E6D3B0") + K.line([260, 100], [330, 100], "#5E6A75", 2);
    s += K.card(250, 160, 222, 110, "Other types");
    s += K.R(262, 190, 20, 60, "#C99A5B") + K.R(282, 190, 20, 60, "#B08D55") + K.R(316, 190, 30, 60, "#C99A5B") + K.R(330, 196, 30, 60, "#B08D55", ' fill-opacity=".8"') + K.R(380, 190, 40, 60, "#F7F3EA") + K.R(400, 190, 40, 60, "#C99A5B");
    s += K.txt(282, 262, "bifold", 10, "#10241F", "middle", 700) + K.txt(338, 268, "bypass", 10, "#10241F", "middle", 700) + K.txt(420, 262, "pocket", 10, "#10241F", "middle", 700);
    s += K.lbl([79, 78], -20, -40, "2 or 3 hinges", "hinged") +
      K.lbl([300, 100], 60, 30, "Nailed through shims,\n16d casing nails", "shims") +
      K.lbl([170, 160], 60, 30, "Privacy locks: bedrooms, baths;\npassage sets elsewhere", "privacy locks");
    return K.svg(s, "Interior doors");
  });

  PIC("interior", 1, "Floor coverings", function () {
    K.view(100, 120, 16);
    var s = "";
    for (var y = 0; y <= 10; y += 4 / 3) s += K.box(0, y, -1, 18, 0.13, 0.8, C.wood);
    s += K.box(0, 0, -0.2, 18, 10.4, 0.2, C.osb);
    s += K.box(0, 0, 0, 6, 10.4, 0.25, "#7C8CA0") + K.box(6, 0, 0, 6, 10.4, 0.15, "#DCD6CA");
    for (var t = 6; t < 12; t += 1.5) s += K.line([t, 0, 0.15], [t, 10.4, 0.15], "#A89F8C", 1);
    for (var u = 0; u < 10.4; u += 1.5) s += K.line([6, u, 0.15], [12, u, 0.15], "#A89F8C", 1);
    s += K.line([9, 0, 0.16], [9, 10.4, 0.16], C.red, 1.6) + K.box(12, 0, 0, 6, 10.4, 0.06, "#2B2B2B") + K.box(12, 0, 0.06, 6, 10.4, 0.2, "#B07E45");
    for (var w = 0.5; w < 10.4; w += 0.8) s += K.line([12, w, 0.26], [18, w, 0.26], "#8A5E30", 0.8);
    s += K.lbl([16, 10.4, -0.6], 40, 30, "Floor structure: subfloor + joists", "distinguish") +
      K.lbl([3, 5, 0.25], -40, -110, "Carpet: 12 ft rolls; worn = cosmetic,\nrippled/torn = trip hazard", "carpet: rolls") +
      K.lbl([9, 3, 0.16], 0, -90, "Tile cracks in a line: a joint\nor crack below", "cracks in a line") +
      K.lbl([15, 8, 0.26], 60, -40, "Solid wood: over #15 felt, blind\nnailed; cupping = moisture below", "solid wood");
    return K.svg(s, "Floor coverings over the floor structure");
  });

  PIC("interior", 1, "Report these (all types)", function () {
    var s = flat();
    s += K.R(0, 160, 240, 20, "#B07E45") + K.R(240, 166, 240, 14, "#DCD6CA") + K.R(0, 180, 480, 14, C.osb) + K.R(0, 194, 480, 80, "#F2EEE6", ' stroke-width="0"');
    s += K.path("M60 160 q30 -26 60 0", "#B07E45") + K.R(160, 158, 14, 4, "#3E4247") + K.R(236, 156, 8, 10, "#3E4247");
    s += K.R(300, 166, 120, 14, "#E8E2D6", ' stroke-width="0"');
    s += K.person(400, 160, 0.8) + K.bad([90, 130]) + K.bad([240, 140]);
    s += K.lbl([90, 148], -40, -70, "Buckling: trip hazard", "buckling") + K.lbl([167, 160], 0, 70, "Gaps, loose pieces", "gaps") +
      K.lbl([240, 158], 50, -80, "Missing or bad transition strip", "transition strips") +
      K.lbl([340, 172], 0, 70, "Worn / faded: cosmetic", "cosmetic");
    return K.svg(s, "Floor covering defects");
  });

  // ---------- Lesson 2: stairs ----------
  PIC("interior", 2, "Construction", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4");
    var st = stair(60, 270, 7, 30, 38);
    s += st.s;
    s += K.dim([200, 160], [218, 178], "", 0, 0);
    s += K.card(330, 30, 142, 150, "Seen from above") + K.R(350, 60, 100, 100, "#E6D3B0");
    [352, 396, 440].forEach(function (x) { s += K.R(x, 60, 8, 100, C.wood2); });
    s += K.lbl([140, 230], -40, 40, "Stringers 2x10 or 2x12, ≥ 5\" solid\nwood under the cuts", "stringers usually") +
      K.lbl([400, 110], 0, 100, "Wider than 36\": 3 stringers", "three") +
      K.lbl([175, 150], -40, -70, "Treads: 2x spans ~36\";\n5/4 spans ~18\"", "clear spans") +
      K.lbl([290, 60], -100, -20, "Should feel firm", "firm");
    return K.svg(s, "Stair construction");
  });

  PIC("interior", 2, "Risers and treads", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4");
    var r = 26, t = 34, st = stair(40, 270, 7, r, t, { nose: 4 });
    s += st.s;
    var p = st.at(3);
    s += K.dim([p[0] - 14, p[1]], [p[0] - 14, p[1] + r], "", 0, 0) + K.dim([p[0], p[1] - 12], [p[0] + t, p[1] - 12], "", 0, 0);
    s += K.card(300, 140, 172, 140, "Open riser") + K.R(320, 190, 130, 6, C.wood) + K.R(320, 240, 130, 6, C.wood) + K.circ(385, 218, 14, "#F2C14E");
    s += K.path("M" + (st.at(5)[0] + 6) + " " + (st.at(5)[1] - 4) + " l26 4", "none", C.red, 2);
    s += K.lbl([p[0] - 14, p[1] + 13], -30, -50, "Riser ≤ 7 3/4\"", "riser at most") +
      K.lbl([p[0] + 17, p[1] - 12], 0, -50, "Tread ≥ 10\" with nosing (11\"\nwithout); nosing 3/4–1 1/4\"", "tread at least") +
      K.lbl(st.at(1), -30, 60, "Steps in a flight differ\nby ≤ 3/8\"", "3/8 inch") +
      K.lbl([385, 218], 0, -100, "4\" sphere must not pass", "4 inch sphere") +
      K.lbl([st.at(5)[0] + 20, st.at(5)[1] - 2], 60, -60, "Slope ≤ 2% (~1/4\")", "2%");
    return K.svg(s, "Risers and treads");
  });

  PIC("interior", 2, "Width, headroom and landings", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4");
    var st = stair(60, 270, 7, 26, 34, { landing: 70 });
    s += st.s + K.R(0, 30, 480, 22, "#EDE7DB");
    s += K.line([55, 270], [60 + 6 * 34 + 34, 270 - 7 * 26], "#10241F", 1, "4 3");
    s += K.dim([170, 52], [170, 270 - (170 - 55) * (7 * 26) / (6 * 34 + 39)], "≥ 80\"", 6, 0, "start");
    s += K.R(332, 270 - 7 * 26 - 4, 80, 8, C.wood) + K.dim([304, 104], [380, 104], "≥ 36\"", 0, -6);
    s += K.dim([40, 270], [40, 270 - 7 * 26], "", 0, 0);
    s += K.R(420, 66, 10, 22, "#C99A5B");
    s += K.lbl([175, 120], -60, -50, "Headroom ≥ 80\" from\nthe nosing line", "headroom") +
      K.lbl([340, 88], 40, 40, "Landing at top and bottom,\nas wide as the stair, 36\" deep", "landings at top") +
      K.lbl([40, 180], 30, 40, "One flight rises ≤ 151\"\n(12 ft 7 in) between landings", "151") +
      K.lbl([425, 77], 0, -40, "Door may swing over the stair\nonly away from it", "swings away");
    return K.svg(s, "Headroom and landings");
  });

  PIC("interior", 2, "Handrails", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4");
    var st = stair(40, 270, 7, 26, 34);
    s += st.s + K.R(0, 30, 300, 240, "none", ' stroke-width="0"');
    var a = st.at(0), b = st.at(6);
    s += K.bm([a[0] - 10, a[1] - 110], [b[0] + 20, b[1] - 110], 7, "#9C6B3C") + K.path("M" + (a[0] - 10) + " " + (a[1] - 110) + " q-12 0 -12 12", "none", "#9C6B3C", 7);
    s += K.dim([a[0] + 60, a[1] - 26 * 2 + 2], [a[0] + 60, a[1] - 26 * 2 - 108], "34–38\"", 6, 0, "start");
    s += K.card(320, 40, 152, 200, "Grip, end view") + K.circ(396, 120, 22, "#9C6B3C") + K.R(456, 80, 10, 120, C.dry) + K.dim([374, 160], [418, 160], "1 1/4–2\"", 0, 16) + K.dim([418, 200], [456, 200], "≥ 1 1/2\"", 0, 16);
    s += K.lbl([a[0] + 100, a[1] - 150], -40, 60, "4+ risers: a rail on one side,\ncontinuous, ends returned", "four or more risers") +
      K.lbl([396, 120], -40, -70, "Graspable: round 1 1/4–2\",\n≥ 1 1/2\" from the wall", "graspable");
    return K.svg(s, "Handrails");
  });

  PIC("interior", 2, "Guards", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(20, 150, 300, 14, C.wood) + K.R(20, 164, 300, 106, "#F2EEE6", ' stroke-width="0"');
    s += K.R(20, 40, 300, 8, "#9C6B3C");
    for (var x = 30; x < 320; x += 20) s += K.R(x, 48, 6, 102, "#E6D3B0");
    s += K.circ(46, 100, 9, "#F2C14E") + K.R(340, 150, 30, 120, "#F7F3EA") + K.poly([[320, 150], [330, 150], [330, 164]], "none");
    s += K.dim([350, 164], [350, 270], "> 30\"", 6, 0, "start") + K.dim([310, 48], [310, 150], "≥ 36\"", 6, 0, "start");
    s += K.arrow([170, 6], [170, 36], C.red) + K.arrow([240, 80], [228, 80], C.red);
    s += K.lbl([340, 210], 30, 40, "Needed: walking surface > 30\"\nabove the surface below", "more than 30") +
      K.lbl([310, 100], 60, -40, "≥ 36\" high (42\" some areas)", "36 inches high") +
      K.lbl([46, 100], 20, 110, "Openings: 4\" sphere (4 3/8\" on\nstairs; 6\" triangle at bottom)", "4 inch sphere") +
      K.lbl([170, 20], 70, 0, "Top: 200 lb; infill: 50 lb", "200 pounds");
    return K.svg(s, "Guards");
  });

  PIC("interior", 2, "Report these", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4");
    var st = stair(40, 270, 7, 30, 34);
    s += st.s;
    s += K.R(st.at(3)[0] - 4, st.at(3)[1] - 14, 40, 14, "#E6D3B0") + K.bad(st.at(3));
    s += K.path("M60 160 l60 -50", "none", "#9C6B3C", 6) + K.path("M120 110 l20 -16", "none", "#9C6B3C", 6, ' stroke-dasharray="4 6"') + K.bad([150, 96]);
    s += K.R(330, 40, 30, 20, "#F6D65A") + K.txt(345, 54, "?", 12, "#10241F", "middle", 800);
    s += K.lbl(st.at(3), 70, 30, "Uneven or too-tall risers,\nshallow treads", "too-tall risers") +
      K.lbl([150, 96], 50, -50, "Missing or loose rails, guards;\nwide openings", "missing or loose rails") +
      K.lbl([345, 50], 0, 40, "No light switch at top and\nbottom (6+ risers)", "poor lighting");
    return K.svg(s, "Stair defects");
  });

  // ---------- Lesson 3 ----------
  PIC("interior", 3, "Cabinets", function () {
    var s = flat(), k = 3.2;
    s += K.card(8, 20, 200, 270, "Side view") + K.card(216, 20, 256, 270, "Front view");
    s += K.R(20, 280 - 36 * k, 4, 36 * k, C.dry) + K.R(24, 280 - 35 * k, 24 * k, 35 * k, "#C99A5B") + K.R(24, 280 - 36 * k, 25 * k, 4, "#9AA6B1");
    s += K.R(24, 280 - 36 * k - 18 * k - 30 * k, 12 * k, 30 * k, "#C99A5B");
    s += K.dim([24, 272], [24 + 24 * k, 272], "24\"", 0, -4) + K.dim([110, 280], [110, 280 - 36 * k], "36\"", 6, 0, "start") + K.dim([60, 280 - 36 * k], [60, 280 - 54 * k], "18\"", 6, 0, "start");
    s += K.R(228, 166, 100, 114, "#C99A5B") + K.R(224, 160, 108, 8, "#9AA6B1") + K.R(340, 40, 120, 240, "#F7F3EA") + K.R(350, 60, 100, 220, "#DADDE0");
    s += K.dim([340, 54], [460, 54], "≥ 36\"", 0, -4) + K.R(232, 40, 92, 70, "#C99A5B");
    s += K.circ(278, 50, 4, "#5E6A75") + K.circ(278, 50, 7, "none");
    s += K.lbl([60, 230], 30, -170, "Base 24\" deep, counter ~36\" high;\nwall cabinets 12\" deep, ~18\" above", "24 inches deep") +
      K.lbl([400, 150], 0, 80, "Refrigerator opening ≥ 36\" wide", "refrigerator") +
      K.lbl([278, 50], -40, 90, "#8 x 2 1/2\" screws into framing,\nthrough the back rail; not nails", "#8");
    return K.svg(s, "Cabinet sizes and fastening");
  });

  PIC("interior", 3, "Countertops", function () {
    var s = flat(), sw = [["Laminate", "#D8C9A8"], ["Solid surface", "#EFEDE6"], ["Stone", "#8E8A86"], ["Tile", "#C9D6DE"], ["Wood", "#B07E45"], ["Concrete", "#BFC2C5"]];
    sw.forEach(function (w, i) { var x = 20 + (i % 3) * 152, y = 40 + Math.floor(i / 3) * 130; s += K.R(x, y, 136, 80, w[1]); if (i === 3) for (var g = x; g < x + 136; g += 27) s += K.line([g, y], [g, y + 80], "#fff", 2); s += K.lbl([x + 68, y + 40], 0, 60, w[0], i === 0 ? "laminate, solid" : "laminate, solid"); });
    return K.svg(s, "Countertop types");
  });

  PIC("interior", 3, "Smart homes", function () {
    var s = flat();
    s += K.R(180, 80, 120, 140, "#E9EEF2") + K.R(196, 100, 88, 40, "#3E4247") + K.R(220, 180, 40, 24, "#FFFFFF");
    [[60, 60], [60, 150], [60, 240], [420, 60], [420, 150], [420, 240]].forEach(function (p, i) { s += K.path("M" + (p[0] < 240 ? 180 : 300) + " " + (110 + i % 3 * 30) + " L" + p[0] + " " + p[1], "none", i % 2 ? "#3D6FB5" : "#2B2B2B", 3) + K.R(p[0] - 14, p[1] - 10, 28, 20, "#F4F4F2"); });
    s += K.lbl([240, 120], 0, -80, "Structured wiring box (since ~2010):\ncoax RG-6, Cat 5e+, with a receptacle", "structured wiring") +
      K.lbl([420, 150], -20, 90, "Broadband ≥ 25 Mbps", "25 mbps");
    return K.svg(s, "Structured wiring");
  });

  // ---------- Lesson 4 ----------
  PIC("interior", 4, "Trim names (so you can say where a defect is)", function () {
    var s = flat();
    s += K.R(0, 0, 480, 270, "#F7F3EA") + K.R(0, 270, 480, 30, "#C9A97A");
    s += K.poly([[0, 0], [480, 0], [480, 14], [0, 14]], "#FFFFFF") + K.poly([[0, 14], [480, 14], [480, 22], [0, 22]], "#E8E2D6");
    s += K.R(0, 246, 480, 20, "#FFFFFF") + K.R(0, 262, 480, 8, "#E8E2D6") + K.R(0, 160, 480, 8, "#FFFFFF");
    s += K.R(300, 60, 100, 186, "#C99A5B") + K.R(290, 52, 120, 194, "none", ' stroke="#FFFFFF" stroke-width="10"');
    s += K.lbl([120, 10], 0, 40, "Crown: wall meets ceiling", "crown") + K.lbl([120, 164], 0, -40, "Chair rail: mid-wall", "chair rail") +
      K.lbl([120, 255], 0, -40, "Base (baseboard)", "baseboard") + K.lbl([200, 266], 30, 22, "Shoe / quarter round", "shoe") +
      K.lbl([295, 120], -60, -30, "Casing: around doors, windows", "casing");
    return K.svg(s, "Trim names");
  });

  PIC("interior", 4, "Floor coverings vs the floor", function () {
    var s = flat() + K.card(8, 26, 228, 266, "Cosmetic") + K.card(244, 26, 228, 266, "In scope");
    s += K.R(30, 150, 184, 20, "#7C8CA0") + K.R(60, 150, 80, 20, "#9EAABA", ' stroke-width="0"') + K.R(30, 170, 184, 14, C.osb);
    s += K.R(266, 150, 184, 20, "#DCD6CA") + K.R(266, 170, 184, 14, C.osb) + K.R(266, 184, 184, 60, C.conc) + K.path("M350 150 l6 20 l-4 14 l8 30 l-6 30", "none", C.red, 2.4);
    s += K.lbl([100, 160], 0, 80, "Worn covering: may be\nout of scope", "cosmetic") + K.lbl([356, 200], 0, 70, "Damage from foundation or\nfloor movement: in scope", "caused by foundation");
    return K.svg(s, "Covering vs structure");
  });

  PIC("interior", 4, "Carpet", function () {
    var s = flat();
    s += K.R(20, 180, 440, 20, C.osb) + K.R(20, 164, 440, 16, "#C9B48A") + K.R(20, 150, 440, 14, "#7C8CA0") + K.R(20, 40, 14, 160, C.dry);
    s += K.R(34, 172, 30, 8, C.wood) + K.R(300, 110, 80, 30, "#5E6A75") + K.arrow([300, 125], [200, 125], C.blue);
    s += K.lbl([60, 176], 40, 60, "Over a pad (tack strip at walls)", "pad") +
      K.lbl([340, 125], 30, -100, "Power-stretched; most carpet\nproblems = poor installation", "power-stretched") +
      K.lbl([240, 157], 0, -90, "Wall to wall; 12 ft rolls", "wall to wall");
    return K.svg(s, "Carpet installation");
  });

  PIC("interior", 4, "Laminate and engineered wood", function () {
    var s = flat() + K.card(8, 26, 228, 266, "Laminate") + K.card(244, 26, 228, 266, "Engineered wood");
    s += K.R(30, 120, 184, 8, "#EDE7DB") + K.R(30, 128, 184, 10, "#C99A5B") + K.R(30, 138, 184, 30, "#C9B48A") + K.R(30, 168, 184, 8, "#E8E2D6") + K.R(30, 180, 184, 20, C.osb);
    for (var i = 0; i < 6; i++) s += K.R(266, 120 + i * 8, 184, 8, i === 0 ? "#B07E45" : i % 2 ? "#D9B47A" : "#C99A5B");
    s += K.R(266, 120, 184, 14, "#9C6B3C") + K.R(266, 180, 184, 20, C.osb);
    s += K.drops(80, 210, 3) + K.arrow([120, 240], [120, 205], C.blue) + K.bad([200, 230]);
    s += K.lbl([120, 133], 0, -70, "A picture of wood: not a wood floor", "laminate only looks") +
      K.lbl([120, 230], -40, 40, "Moisture from below: most makers\nsay no; acclimate, pad, retarder", "moisture comes up") +
      K.lbl([358, 127], 0, -50, "Real wood top: better grades\nsand and refinish a couple times", "engineered wood has");
    return K.svg(s, "Laminate vs engineered wood");
  });

  PIC("interior", 4, "Linoleum and vinyl", function () {
    var s = flat();
    s += K.R(20, 180, 440, 20, C.osb) + K.R(20, 168, 440, 12, "#C9D6DE") + K.R(20, 164, 440, 4, "#E8E2D6");
    s += K.path("M200 168 q20 -14 40 0", "#C9D6DE") + K.R(300, 100, 100, 40, "#5E6A75", ' rx="20"') + K.line([350, 140], [350, 166], "#5E6A75", 4);
    s += K.lbl([220, 160], -60, -80, "Air pockets: roll sheet goods\nwith a proper roller", "roller") +
      K.lbl([100, 172], 0, 60, "Vinyl: petrochemical on fiberglass;\nold vinyl/adhesive: possible asbestos", "petrochemicals") +
      K.lbl([400, 174], 0, 60, "Words used for each other", "used for each other");
    return K.svg(s, "Sheet vinyl");
  });

  PIC("interior", 4, "Tile and stone", function () {
    var s = flat();
    s += K.R(20, 180, 440, 20, C.osb);
    for (var i = 0; i < 8; i++) s += K.R(24 + i * 54, i === 3 ? 160 : 166, 50, 14, "#DCD6CA");
    s += K.path("M300 166 l8 14", "none", C.red, 2) + K.path("M190 172 v8", "none", "#8E8A86", 3);
    s += K.circ(130, 140, 10, "none") + K.txt(130, 120, "tap: hollow?", 10, "#10241F", "middle", 700);
    s += K.lbl([187, 162], 0, -90, "Edges at different heights", "edges at different") +
      K.lbl([130, 172], -50, 70, "Loose, cracked tile; hollow sound", "loose, damaged") +
      K.lbl([304, 172], 60, 60, "Cracked grout: often cosmetic", "cracked grout");
    return K.svg(s, "Tile defects");
  });

  PIC("interior", 4, "Mirrors and cabinets", function () {
    var s = flat();
    s += K.R(0, 0, 480, 300, "#F7F3EA", ' stroke-width="0"') + K.R(100, 200, 280, 70, "#FFFFFF") + K.R(140, 40, 200, 130, "#C9D6DE") + K.R(130, 30, 220, 150, "none", ' stroke="#9AA6B1" stroke-width="6"');
    s += '<path d="M180 70 l60 60 M220 60 l70 70" stroke="#fff" stroke-width="4" opacity=".7"/>';
    s += K.lbl([240, 110], 80, -70, "Mirror with solid/approved backing:\nno safety glazing needed", "mirrors in hazardous");
    return K.svg(s, "Mirrors near a tub");
  });

  PIC("interior", 4, "Smart homes", function () {
    var s = flat(), ic = [["Thermostat", "#E58A54"], ["Lights", "#F2C14E"], ["Camera", "#5E6A75"], ["Smoke alarm", "#D9534F"], ["Speaker", "#7A4FB5"]];
    s += K.circ(240, 150, 34, "#3D6FB5") + K.txt(240, 155, "Wi-Fi", 12, "#fff", "middle", 800);
    ic.forEach(function (d, i) { var a = i / 5 * 6.283 - 1.57, x = 240 + Math.cos(a) * 120, y = 150 + Math.sin(a) * 100; s += K.line([240, 150], [x, y], "#9AA6B1", 2, "4 3") + K.circ(x, y, 22, d[1]) + K.txt(x, y + 36, d[0], 11, "#10241F", "middle", 700); });
    s += K.bad([360 + 10, 200]);
    s += K.lbl([240, 150], 140, 120, "No single definition; makers'\ndevices may not work together", "no single");
    return K.svg(s, "Smart home devices");
  });
})();
