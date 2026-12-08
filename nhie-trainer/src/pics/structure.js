// Pictures for Structure (NHIE Volume 1): lessons 0 to 4. One per lesson section.
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }

  // ---------- shared: a gable roof in section (flat drawing) ----------
  // walls at xl and xr, top plate at py, ridge at height ry. Returns the drawing and a point finder along the rafters.
  function gable(o) {
    o = o || {};
    var xl = o.xl || 100, xr = o.xr || 380, cx = (xl + xr) / 2, py = o.py || 215, ry = o.ry || 105, ov = 22, sl = (py - ry) / (cx - xl);
    var eL = [xl - ov, py + ov * sl], eR = [xr + ov, py + ov * sl], top = [cx, ry], floor = o.floor || 282;
    function at(t, side) { var e = side ? eR : eL; return [e[0] + (top[0] - e[0]) * t, e[1] + (top[1] - e[1]) * t]; }
    var s = K.soil(0, floor, 480, 300 - floor);
    s += K.R(xl - 12, py, 12, floor - py, C.wall) + K.R(xr, py, 12, floor - py, C.wall);
    if (o.mid) s += K.R(cx - 6, py, 12, floor - py, C.wall);
    if (o.joists !== false) s += K.bm([xl - 12, py - 4], [xr + 12, py - 4], 8, C.wood2);
    s += K.bm(eL, top, 11) + K.bm(eR, top, 11);
    if (o.ridge !== false) s += K.R(cx - 4, ry - 9, 8, 22, C.wood2);
    return { s: s, at: at, eL: eL, eR: eR, top: top, xl: xl, xr: xr, py: py, cx: cx, floor: floor, sl: sl };
  }

  K.gable = gable; K.ring = function (cx, y, cz, r) { var a = []; for (var i = 0; i < 16; i++) a.push([cx + Math.cos(i / 16 * 6.283) * r, y, cz + Math.sin(i / 16 * 6.283) * r]); return a; };
  K.ijoist = function (x0, x1) { return K.box(x0, 0, 0, x1 - x0, 0.5, 0.3, C.wood) + K.box(x0, 0.2, 0.3, x1 - x0, 0.1, 1.5, C.osb) + K.box(x0, 0, 1.8, x1 - x0, 0.5, 0.3, C.wood); };

  // ---------- Lesson 0: scope, forces, words ----------
  PIC("structure", 0, "Forces", function () {
    K.view(200, 100, 14);
    var s = K.poly([[-3, -3, 0], [13, -3, 0], [13, 12, 0], [-3, 12, 0]], "#CFE3B8");
    s += K.house(10, 8, 5, 0.6, 0.6);
    s += K.arrow([3, 6, 9.6], [3, 6, 6.5], "#10241F") + K.arrow([7, 6, 9.6], [7, 6, 6.5], "#10241F");
    s += K.arrow([1.5, 12.5, 2.5], [1.5, 8.4, 2.5], "#1B6FB5") + K.arrow([5, 12.5, 2.5], [5, 8.4, 2.5], "#1B6FB5");
    s += K.arrow([5, 7.6, 5.6], [5, 7.6, 9], "#7A4FB5");
    s += K.arrow([5, 10.6, 0], [0.5, 10.6, 0], "#C2582B") + K.arrow([5, 10.6, 0], [9.5, 10.6, 0], "#C2582B");
    s += K.arrow([14, 2, 0.4], [10.4, 2, 0.4], "#2A8FA8") + K.arrow([14, 5, 0.4], [10.4, 5, 0.4], "#2A8FA8");
    s += K.lbl([3, 6, 9.6], -40, -18, "Gravity pulls down", "gravity") +
      K.lbl([1.5, 12.5, 2.5], -10, 34, "Wind pushes sideways\n(racking)", "racking") +
      K.lbl([5, 7.6, 9], 60, -40, "Wind can lift the house", "lift the house") +
      K.lbl([9.5, 10.6, 0], 40, 34, "Earthquakes push sideways", "earthquake") +
      K.lbl([14, 3.5, 0.4], 20, -40, "Water pushes and lifts", "water pushes");
    return K.svg(s, "Forces acting on a house");
  });

  PIC("structure", 0, "Two limits for the inspector", function () {
    var s = flat();
    s += K.soil(0, 190, 480, 110);
    s += K.R(105, 190, 270, 82, "#EFEAE0") + K.R(95, 190, 12, 90, C.conc) + K.R(373, 190, 12, 90, C.conc) + K.R(95, 272, 290, 10, C.conc);
    s += K.R(95, 100, 290, 90, C.wall);
    for (var x = 115; x < 380; x += 22) s += K.line([x, 104], [x, 186], "#B7A27F", 1.2, "4 3");
    s += K.R(95, 180, 290, 10, C.wood2);
    s += K.poly([[80, 100], [240, 30], [400, 100]], C.roof) + K.poly([[104, 96], [240, 40], [376, 96]], "#F2E2C4");
    for (var r = 130; r < 360; r += 28) s += K.line([r, 96], [r, 96 - Math.max(0, 56 - Math.abs(r - 240) * 0.41)], "#C99A5B", 3);
    s += '<polygon points="150,84 330,60 330,96 150,92" fill="#F6D65A" opacity=".45"/><polygon points="160,215 350,200 350,262 160,226" fill="#F6D65A" opacity=".45"/>';
    s += K.circ(150, 88, 5, "#F6D65A") + K.circ(160, 220, 5, "#F6D65A");
    s += K.lbl([300, 75], 70, -45, "Attic framing you can see:\nin scope", "in scope") +
      K.lbl([300, 235], 60, 30, "Visible, accessible foundation\nand floor framing: in scope", "accessible") +
      K.lbl([250, 145], 140, -8, "Hidden in walls:\nlook for clues, refer", "hidden|clues") +
      K.lbl([150, 145], -50, 20, "Not an engineer:\ndon't judge adequacy", "engineer|adequate");
    return K.svg(s, "What the inspector can and cannot judge");
  });

  PIC("structure", 0, "Terms", function () {
    var s = flat(), g = gable({ ry: 140, py: 215, mid: true, joists: false });
    s += g.s;
    for (var x = g.xl + 10; x < g.xr; x += 26) s += K.R(x - 3, g.py - 8, 6, 8, C.wood2);
    var c1 = g.at(0.82, 0), c2 = g.at(0.82, 1), t1 = g.at(0.32, 0), t2 = g.at(0.32, 1), pp = g.at(0.58, 0);
    s += K.bm(c1, c2, 7, "#E7C48F") + K.bm(t1, t2, 7, "#E7C48F");
    s += K.bm([pp[0] + 4, pp[1] + 14], [g.cx - 4, g.py - 8], 6, C.wood2) + K.R(pp[0] - 4, pp[1] + 5, 12, 12, C.wood2);
    var q = g.at(0.45, 1);
    s += K.path("M" + (q[0] - 48) + " " + (q[1] - 34) + " h48 v" + (48 * g.sl), "none", "#B7812B", 1.6) + K.txt(q[0] - 24, q[1] - 39, "12", 11, "#8E5C00", "middle", 700) + K.txt(q[0] + 4, q[1] - 34 + 24 * g.sl + 4, String(Math.round(12 * g.sl)), 11, "#8E5C00", "start", 700);
    s += K.lbl([g.cx, c1[1]], 0, -48, "Collar tie: upper third", "collar tie") +
      K.lbl([g.cx + 70, t1[1]], 80, 40, "Rafter tie / kicker: low,\nstops rafter thrust", "rafter tie|kicker") +
      K.lbl([pp[0] + 2, pp[1] + 11], -80, -40, "Purlin + brace to\na bearing wall", "purlin") +
      K.lbl([q[0] - 24, q[1] - 34], 40, -50, "Slope: rise per 12\" run", "slope") +
      K.lbl([g.xl - 6, 255], -40, 0, "Stud", "stud:") +
      K.lbl([g.xl + 66, g.py - 4], 30, 48, "Ceiling joists (ends)", "ceiling joist");
    return K.svg(s, "Roof framing words");
  });

  // ---------- Lesson 1: footings, piers, columns ----------
  PIC("structure", 1, "Footings", function () {
    var s = flat();
    s += K.R(0, 60, 210, 180, C.air, ' stroke-width="0"') + K.soil(0, 240, 480, 60) + K.soil(250, 120, 230, 120);
    s += '<path d="M250 120 h230" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.R(0, 228, 220, 12, C.conc) + K.R(210, 70, 40, 180, C.conc) + K.R(180, 250, 100, 32, C.conc);
    s += K.R(204, 56, 52, 14, C.treated) + K.R(212, 22, 10, 34, C.wall) + K.R(238, 22, 10, 34, C.wall);
    s += K.line([280, 232], [480, 232], "#1B6FB5", 1.6, "7 4") + K.txt(470, 226, "frost line", 11, "#1B6FB5", "end", 700);
    s += K.path("M230 130 l-6 14 l8 10 l-5 16", "none", "#10241F", 1.4);
    s += K.dim([300, 120], [300, 282], "", 0, 0) + K.dim([180, 292], [280, 292], "12–49\" wide", 0, -4);
    s += K.lbl([195, 262], -60, -60, "Continuous spread (ribbon)\nfooting under bearing walls", "continuous|ribbon") +
      K.lbl([300, 180], 30, -40, "Bottom 12\" below undisturbed\nsoil AND below frost line", "12 inches|frost line") +
      K.lbl([280, 270], 50, 12, "6–19\" thick; size depends\non stories, soil, loads", "thickness") +
      K.lbl([230, 150], -110, -40, "Rarely visible: judge by\ncracks + movement above", "cracks and movement|rarely visible");
    return K.svg(s, "A spread footing in section");
  });

  function pier(x, y, courses, good) {
    var s = K.box(x - 0.5, y - 0.5, -0.4, 3, 3, 0.4, C.conc);
    for (var i = 0; i < courses; i++) {
      var z = i * 1;
      var parts = i % 2 ? [[x, y, 1, 2], [x + 1, y, 1, 2]] : [[x, y, 2, 1], [x, y + 1, 2, 1]];
      parts.forEach(function (p) {
        s += K.box(p[0], p[1], z, p[2], p[3], 0.96, C.block);
        if (!good && i === courses - 1) { var cx = p[0] + p[2] / 2; s += K.poly([[cx - 0.6, p[1] + p[3], z + 0.2], [cx - 0.1, p[1] + p[3], z + 0.2], [cx - 0.1, p[1] + p[3], z + 0.76], [cx - 0.6, p[1] + p[3], z + 0.76]], "#3E4247") + K.poly([[cx + 0.1, p[1] + p[3], z + 0.2], [cx + 0.6, p[1] + p[3], z + 0.2], [cx + 0.6, p[1] + p[3], z + 0.76], [cx + 0.1, p[1] + p[3], z + 0.76]], "#3E4247"); }
      });
    }
    return s;
  }
  PIC("structure", 1, "Piers", function () {
    K.view(160, 150, 19);
    var s = pier(0, 0, 4, true);
    s += K.box(0, 0, 4, 2, 2, 0.5, "#8F9398") + K.box(-1.5, 0.6, 4.5, 5, 0.8, 0.9, C.wood);
    s += pier(7, 0, 5, false) + K.bad([9.2, 2, 4.4]);
    s += K.lbl([2, 1, 4.25], 90, -30, "Solid cap ≥ 4\" thick,\nmin 8\" dimension", "cap") +
      K.lbl([0, 2, 2.5], -40, 10, "Laid in mortar\n(dry stacking: no)", "mortar") +
      K.lbl([0, 2, 0.5], -60, 50, "Hollow 8x16 block: ≤ 32\" tall\nSolid block: up to 80\"", "32 inches|80 inches") +
      K.lbl([8.5, 2, 4.5], 50, 40, "Hollow cores sideways:\nwrong (must be vertical)", "cores");
    return K.svg(s, "Masonry piers");
  });

  PIC("structure", 1, "Columns", function () {
    var s = flat();
    s += K.R(0, 248, 480, 12, C.conc) + K.soil(0, 260, 480, 40) + K.R(30, 36, 420, 26, C.wood) + K.line([30, 49], [450, 49], "#B08D55", 1);
    // steel pipe on a footing pad
    s += K.R(85, 258, 70, 24, "#B5B8BB") + K.R(100, 68, 40, 180, C.steel) + K.R(106, 68, 8, 180, "#A5B0BA", ' stroke-width="0"') + K.R(92, 62, 56, 6, "#5E6A75") + K.R(92, 242, 56, 6, "#5E6A75");
    s += K.circ(98, 65, 2, "#ccc") + K.circ(142, 65, 2, "#ccc") + K.circ(98, 245, 2, "#ccc") + K.circ(142, 245, 2, "#ccc") + K.ok([120, 150]);
    // wood post
    s += K.R(205, 258, 70, 24, "#B5B8BB") + K.R(225, 62, 30, 186, C.treated) + K.R(221, 230, 38, 18, C.steel) + K.R(221, 62, 38, 14, C.steel) + K.ok([240, 150]);
    // telescoping jack
    s += K.R(342, 150, 36, 98, C.steel) + K.R(350, 82, 20, 68, "#9AA6B1") + K.R(338, 76, 44, 6, "#5E6A75") + K.R(340, 242, 40, 6, "#5E6A75");
    for (var y = 92; y < 145; y += 12) s += K.circ(360, y, 3, "#3E4247");
    s += K.line([346, 120], [374, 120], "#10241F", 3) + K.bad([395, 150]);
    s += K.lbl([120, 110], -30, 0, "Steel: ≥ 3\" Schedule 40,\npainted inside + out", "schedule 40") +
      K.lbl([240, 190], 0, 26, "Wood: ≥ 4x4,\ntreated / decay resistant", "4x4") +
      K.lbl([148, 245], 40, -22, "Secured top + bottom", "secured") +
      K.lbl([380, 130], 0, -88, "Telescoping temporary jack:\nnot acceptable", "telescoping|adjustable") +
      K.lbl([120, 270], -40, 18, "On a footing", "on a footing");
    return K.svg(s, "Columns under a beam");
  });

  PIC("structure", 1, "Report these", function () {
    var s = flat();
    s += K.card(8, 30, 110, 262, "Bowed column") + K.card(128, 30, 110, 262, "Footing crack") + K.card(248, 30, 110, 262, "Dry-stacked pier") + K.card(368, 30, 104, 262, "No footing");
    s += K.R(20, 52, 86, 14, C.wood) + K.R(20, 250, 86, 10, C.conc) + K.path("M56 66 Q78 158 56 250", "none", C.steel, 12) + K.line([56, 66], [56, 250], "#B7812B", 1.4, "4 3") + K.bad([86, 200]);
    s += K.soil(134, 200, 98, 86) + K.R(150, 120, 30, 120, C.conc) + K.R(138, 240, 86, 34, C.conc) + K.path("M182 240 l-8 10 l6 9 l-9 15", "none", C.red, 3) + K.bad([210, 222]);
    for (var i = 0; i < 4; i++) s += K.R(272 + (i % 2) * 6, 200 - i * 30, 56, 26, C.block) + K.R(284 + (i % 2) * 6, 208 - i * 30, 10, 10, "#3E4247") + K.R(306 + (i % 2) * 6, 208 - i * 30, 10, 10, "#3E4247");
    s += K.R(262, 226, 86, 10, C.conc) + K.bad([340, 120]);
    s += K.soil(374, 236, 92, 50) + K.R(380, 52, 80, 14, C.wood) + K.R(410, 66, 20, 170, C.steel) + K.bad([440, 236]);
    s += K.lbl([62, 150], 0, 90, "Bow or rotation\n> 3/4\" in 8 ft", "3/4 inch|bowed") +
      K.lbl([178, 255], 0, -150, "Over 1/4\" wide\nor offset", "1/4 inch wide") +
      K.lbl([300, 140], 0, -90, "Dry-stacked or\nhollow side out", "dry-stacked") +
      K.lbl([420, 236], 0, -150, "Column on bare\nsoil: no footing", "no footing");
    return K.svg(s, "Footing, pier and column defects to report");
  });

  // ---------- Lesson 2: basements, crawl spaces, slabs ----------
  PIC("structure", 2, "Wall types", function () {
    var s = flat();
    s += K.soil(0, 262, 480, 38) + K.soil(250, 80, 230, 182) + '<path d="M250 80 h230" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.gravel(244, 196, 90, 66) + K.R(200, 48, 40, 200, C.conc) + K.R(176, 236, 96, 30, C.conc);
    s += K.R(240, 82, 4, 154, "#2B2B2B") + K.line([247, 84], [247, 234], "#1B6FB5", 2, "5 3");
    s += K.circ(296, 246, 13, "none", ' stroke-dasharray="3 2"') + K.circ(296, 246, 10, "#3E4247");
    for (var a = 0; a < 6; a++) s += K.circ(296 + Math.cos(a) * 6, 246 + Math.sin(a) * 6, 1.4, "#ddd", ' stroke-width="0"');
    var sw = [["Poured concrete", "poured", C.conc], ["Concrete block", "concrete block", C.block], ["Precast panels", "precast", "#C8CCD0"], ["Treated wood", "treated plywood", C.treated], ["Stone (16\"+)", "stone", "#B9A98F"]];
    sw.forEach(function (w, i) {
      var y = 36 + i * 44;
      s += K.R(14, y, 30, 30, w[2]);
      if (i === 1) s += K.line([14, y + 15], [44, y + 15], "#555", 1) + K.line([29, y], [29, y + 15], "#555", 1) + K.line([22, y + 15], [22, y + 30], "#555", 1);
      if (i === 2) s += K.line([29, y], [29, y + 30], "#555", 2);
      if (i === 4) s += K.path("M14 " + (y + 12) + " l10 -4 l8 6 l12 -3 M22 " + (y + 30) + " l4 -12 M34 " + (y + 30) + " l-2 -15", "none", "#6A5D48", 1);
      s += K.lbl([44, y + 15], 14, 0, w[0], w[1]);
    });
    s += K.lbl([242, 120], 50, -50, "Waterproofing: tar + 6 mil\npoly, or a membrane", "waterproofing") +
      K.lbl([242, 175], 60, -10, "Dampproofing: tar, or 3/8\"\nparging (moisture only)", "dampproofing") +
      K.lbl([296, 246], 50, 10, "Drain: perforated pipe\nin a sock, in gravel", "foundation drain|perforated");
    return K.svg(s, "Foundation walls, coatings and drains");
  });

  PIC("structure", 2, "Reading cracks", function () {
    var s = flat(), x0 = 20, x1 = 330, y0 = 46, y1 = 238;
    s += K.R(x0, y0, x1 - x0, y1 - y0, C.block);
    for (var y = y0; y < y1; y += 16) { s += K.line([x0, y], [x1, y], "#7E8388", 0.8); var off = ((y - y0) / 16) % 2 ? 16 : 0; for (var x = x0 + off; x < x1; x += 32) s += K.line([x, y], [x, y + 16], "#7E8388", 0.8); }
    s += K.R(x0 - 4, y0 - 10, x1 - x0 + 8, 10, C.treated) + K.R(0, y1, 345, 12, C.conc);
    [x0 + 10, 190, x1 - 10].forEach(function (x) { s += K.R(x - 4, y0 - 16, 8, 6, "#5E6A75") + K.line([x, y0 - 10], [x, y0 + 14], "#5E6A75", 2.5); });
    s += K.path("M30 126 C100 124 160 130 230 127", "none", "#10241F", 2.4);
    var st = "M250 230", px = 250, py = 230;
    for (var k = 0; k < 6; k++) { py -= 16; st += " L" + px + " " + py; px += 16; st += " L" + px + " " + py; }
    s += K.path(st, "none", C.red, 1.6) + K.path("M" + (px - 16) + " " + py + " L" + px + " " + py, "none", C.red, 5);
    s += K.path("M86 70 L88 110 L85 150 L87 200", "none", "#10241F", 1);
    // side view: leaning wall
    s += K.card(350, 40, 122, 214, "Side view") + K.soil(352, 214, 118, 38) + K.soil(420, 70, 50, 144) + K.poly([[398, 214], [418, 214], [432, 70], [412, 70]], C.block) + K.line([408, 214], [408, 70], "#10241F", 1, "3 3");
    s += K.arrow([462, 130], [436, 130], C.blue) + K.dim([408, 62], [422, 62], "", 0, 0);
    s += K.lbl([150, 127], -30, -58, "Long horizontal crack / bulge:\nsoil + water pressure", "horizontal|bulging") +
      K.lbl([px - 8, py], 20, 0, "Wider at one end\n> 1/4\": settlement", "wider at one end|settlement") +
      K.lbl([87, 160], -30, 20, "Uniform < 1/4\": shrinkage", "shrinkage") +
      K.lbl([190, y0 - 13], 90, -18, "Anchor bolts ≤ 6 ft apart,\n≤ 12\" from plate ends", "anchor bolts") +
      K.lbl([420, 100], 0, -46, "Leans in at top\n> 1\" in 8 ft", "leaning|rotation") +
      K.lbl([400, 200], 0, 80, "Shifted sideways\n= serious", "shifted|out of plane") +
      K.lbl([60, 215], 40, 30, "Honeycombing: poor\nvibration (poured)", "honeycomb");
    return K.svg(s, "Reading foundation wall cracks");
  });

  PIC("structure", 2, "Crawl spaces", function () {
    var s = flat();
    s += K.soil(0, 232, 480, 68) + K.soil(0, 196, 40, 36) + K.soil(440, 196, 40, 36) + '<path d="M0 196 h40 M440 196 h40" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.R(40, 110, 26, 140, C.conc) + K.R(414, 110, 26, 140, C.conc) + K.R(30, 250, 46, 16, C.conc) + K.R(404, 250, 46, 16, C.conc);
    s += K.R(66, 222, 348, 10, "#D7E4EC", ' stroke-width=".6"');
    s += K.R(225, 168, 30, 54, C.block) + K.R(214, 222, 52, 10, C.conc) + K.R(200, 150, 80, 18, C.wood2);
    s += K.R(40, 70, 400, 40, C.wood) + K.R(36, 62, 408, 8, C.osb);
    s += K.R(418, 150, 18, 46, C.air);
    s += K.dim([120, 110], [120, 222], "≥ 18\"", 8, 4, "start") + K.dim([310, 168], [310, 222], "≥ 12\"", 8, 4, "start");
    s += K.lbl([120, 83], -20, -45, "Untreated joists ≥ 18\" above soil", "18 inches above") +
      K.lbl([280, 159], 60, -60, "Untreated beams ≥ 12\" above soil", "beams at least 12") +
      K.lbl([427, 173], -10, 70, "Access: 16x24 through a wall,\n18x24 through a floor, 22x30\nif equipment is inside", "access");
    return K.svg(s, "Crawl space clearances and access");
  });

  PIC("structure", 2, "Slabs", function () {
    var s = flat();
    s += K.soil(0, 205, 480, 95) + K.soil(0, 196, 120, 10) + '<path d="M0 196 h120" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.gravel(170, 188, 310, 22) + K.line([170, 186], [480, 186], C.blue, 2.4, "6 3");
    s += K.poly([[120, 160], [480, 160], [480, 186], [170, 186], [160, 250], [128, 250]], C.conc);
    s += K.R(126, 140, 12, 20, C.treated) + K.R(128, 60, 8, 80, C.wall);
    // surface card
    s += K.card(300, 26, 172, 118, "Slab surface") + K.R(312, 46, 148, 88, C.conc);
    s += K.path("M318 60 l18 10 l12 -6 l14 14 l20 -8 l10 12 M330 100 l14 -6 l18 10 l16 -4 l20 10", "none", "#6A6F75", 1);
    s += K.circ(420, 64, 7, "#9EA2A6") + K.circ(436, 110, 6, "#9EA2A6") + K.path("M352 112 q14 -14 30 0 q-8 16 -30 0", "#A3A7AB");
    s += K.dim([200, 188], [200, 210], "4\"+", 8, 4, "start");
    s += K.lbl([250, 200], 40, 60, "≥ 4\" of sand or gravel", "4 inches of sand") +
      K.lbl([330, 186], 60, 20, "6 mil vapor retarder", "6 mil") +
      K.lbl([144, 230], -60, 40, "Monolithic: turned-down\nedge, one pour", "monolithic") +
      K.lbl([380, 80], -120, -30, "Crazing, dusting, spalling,\npopouts: not structural", "crazing|spalling");
    return K.svg(s, "Slab on grade");
  });

  // ---------- Lesson 3: floor systems ----------
  PIC("structure", 3, "Loads and deflection", function () {
    var s = flat();
    s += K.R(40, 176, 30, 100, C.wall) + K.R(410, 176, 30, 100, C.wall) + K.soil(0, 276, 480, 24);
    s += K.R(40, 142, 400, 30, C.wood, ' fill-opacity=".35" stroke-dasharray="4 3"');
    s += K.path("M40 142 Q240 168 440 142 L440 172 Q240 198 40 172 Z", C.wood);
    for (var x = 300; x < 430; x += 14) s += K.R(x, 140 + Math.max(0, 9 - Math.abs(x - 240) * 0.05), 13, 5, "#E7E2D6", ' stroke-width=".6"');
    for (var a = 80; a <= 280; a += 40) s += K.arrow([a, 70], [a, 136], C.blue);
    for (var b = 320; b <= 400; b += 40) s += K.arrow([b, 96], [b, 132], "#6A6F75");
    s += K.dim([40, 210], [440, 210], "span L", 0, 16);
    s += K.lbl([120, 80], -10, -40, "Live load: 30 psf bedrooms,\n40 psf other rooms", "live load") +
      K.lbl([360, 100], 30, -50, "Dead load ~10 psf\n(the floor itself)", "dead load") +
      K.lbl([240, 172], -40, 70, "Deflection limit L/360\n(it can still bounce)", "deflection|bounce") +
      K.lbl([400, 142], 20, 50, "Tile may need a\nstiffer floor", "tile");
    return K.svg(s, "Floor loads and deflection");
  });

  // a framed floor seen in 3D: joists along x, spaced along y
  function floorFrame(o) {
    o = o || {};
    var L = o.L || 13, W = o.W || 9, sp = 4 / 3, dep = 0.8, s = "";
    s += K.box(-0.4, -0.2, -2.5, 1, W + 0.6, 2.5, C.conc) + K.box(-0.4, -0.2, 0, 1, W + 0.6, 0.15, C.treated);
    if (o.cant) s += K.box(o.cant - 0.5, -0.2, -2.5, 1, W + 0.6, 2.5, C.conc) + K.box(o.cant - 0.5, -0.2, 0, 1, W + 0.6, 0.15, C.treated);
    else s += K.box(L - 0.6, -0.2, -2.5, 1, W + 0.6, 2.5, C.conc) + K.box(L - 0.6, -0.2, 0, 1, W + 0.6, 0.15, C.treated);
    var hole = o.hole;
    for (var y = 0; y <= W + 0.01; y += sp) {
      var inHole = hole && y > hole.y0 + 0.1 && y < hole.y1 - 0.1;
      if (inHole) { s += K.box(0, y, 0.15, hole.x0, 0.13, dep, C.wood) + K.box(hole.x1, y, 0.15, L - hole.x1, 0.13, dep, C.wood); }
      else s += K.box(0, y, 0.15, L, 0.13, dep, C.wood);
      if (hole && (Math.abs(y - hole.y0) < 0.1 || Math.abs(y - hole.y1) < 0.1)) s += K.box(0, y + 0.13, 0.15, L, 0.13, dep, C.wood2);
    }
    if (hole) { s += K.box(hole.x0 - 0.26, hole.y0, 0.15, 0.13, hole.y1 - hole.y0, dep, C.wood2) + K.box(hole.x0 - 0.13, hole.y0, 0.15, 0.13, hole.y1 - hole.y0, dep, C.wood2); s += K.box(hole.x1, hole.y0, 0.15, 0.13, hole.y1 - hole.y0, dep, C.wood2) + K.box(hole.x1 + 0.13, hole.y0, 0.15, 0.13, hole.y1 - hole.y0, dep, C.wood2); }
    s += K.box(L, -0.1, 0.15, 0.13, W + 0.4, dep, C.wood2);
    return s;
  }
  PIC("structure", 3, "Lumber", function () {
    K.view(215, 95, 13);
    var s = floorFrame({ L: 14, W: 9.33, cant: 10.5, hole: { x0: 4, x1: 8.5, y0: 4, y1: 6.67 } });
    for (var y = 0.13; y < 9; y += 4 / 3) s += K.line([2.5, y, 0.15], [2.5, y + 1.2, 0.95], "#7A5A3C", 1.4) + K.line([2.5, y, 0.95], [2.5, y + 1.2, 0.15], "#7A5A3C", 1.4);
    s += K.lbl([12, 1.33, 0.95], 60, -40, "Joists usually 16\" apart", "16 inches apart") +
      K.lbl([0.1, 9.5, 0.1], -40, 30, "Bearing ≥ 1 1/2\" on wood,\n3\" on concrete", "bearing") +
      K.lbl([2.5, 0.6, 0.6], -30, -50, "Bridging: only for joists\ndeeper than 2x12", "bridging") +
      K.lbl([6, 6.8, 0.95], 60, 70, "Opening > 4 ft: doubled\nheaders + trimmers", "openings over 4 feet") +
      K.lbl([14.1, 5, 0.5], 40, 40, "Rim at joist ends\n(lateral restraint)", "lateral restraint") +
      K.lbl([12.3, 9.4, 0.2], -10, 50, "Cantilever: back span ≥ 3x\nthe overhang", "cantilevers") +
      K.lbl([8, 0, 0.95], 30, -60, "2x10 is really 1 1/2 x 9 1/4", "actual size|grades");
    return K.svg(s, "Floor framing");
  });

  PIC("structure", 3, "Sheathing", function () {
    K.view(140, 90, 16);
    var s = floorFrame({ L: 13, W: 9.33 }), z = 0.98;
    var panel = function (x, y, w, d, c) { return K.poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], c || C.osb); };
    s += panel(0, 0, 4, 8) + panel(0, 8, 4, 1.33, "#D7B36E") + panel(4, 0, 4, 4) + panel(4, 4, 4, 5.33);
    s += K.line([2, 2, z], [2, 6, z], "#8E6A30", 1, "3 2") + K.txt.apply(null, K.P(1.4, 4.2, z).concat(["OSB", 10, "#6B4E1F", "middle", 700]));
    s += K.lbl([0.2, 4, z], -30, -55, "Long side across\n≥ 3 joists", "long side") +
      K.lbl([2, 8.7, z], -40, 50, "No piece narrower\nthan 24\"", "24 inches") +
      K.lbl([8, 4, z], 70, -30, "Edges blocked or\ntongue and groove", "tongue and groove") +
      K.lbl([6, 2, z], 40, -70, "Plywood or OSB", "plywood or osb");
    return K.svg(s, "Subfloor sheathing on joists");
  });

  PIC("structure", 3, "Notches and holes in solid joists", function () {
    var s = flat(), x0 = 30, x1 = 450, y0 = 120, d = 60;
    s += K.R(10, y0 + d, 40, 90, C.wall) + K.R(430, y0 + d, 40, 90, C.wall);
    s += K.R(170, y0 - 6, 140, d + 12, "#F4C5BE", ' stroke-width="0"');
    s += K.path("M" + x0 + " " + y0 + " H95 V" + (y0 + 10) + " H115 V" + y0 + " H" + x1 + " V" + (y0 + d - 15) + " H430 V" + (y0 + d) + " H" + x0 + " Z", C.wood);
    s += K.circ(370, y0 + d / 2, 10, "#FBF8F2") + K.line([170, y0 - 20], [170, y0 + d + 20], C.red, 1.4, "5 3") + K.line([310, y0 - 20], [310, y0 + d + 20], C.red, 1.4, "5 3");
    s += K.dim([60, y0], [60, y0 + 10], "", 0, 0) + K.dim([350, y0 + d / 2 + 10], [350, y0 + d], "", 0, 0);
    s += K.txt(240, y0 + d / 2 + 4, "middle third", 12, C.red, "middle", 700);
    s += K.lbl([240, y0], 50, -55, "No notches in the middle third", "middle third") +
      K.lbl([105, y0 + 5], -10, -60, "Notch: depth ≤ 1/6 of joist,\nlength ≤ 1/3 of depth", "notches") +
      K.lbl([440, y0 + d - 8], -10, 75, "End notch ≤ 1/4 of depth", "1/4 at the end") +
      K.lbl([370, y0 + d / 2], -120, 90, "Hole ≤ 1/3 of depth, ≥ 2\" from\nedges and other holes", "holes");
    return K.svg(s, "Where you can notch or drill a joist");
  });

  function ijoist(x0, x1, opt) {
    opt = opt || {};
    var s = K.box(x0, 0, 0, x1 - x0, 0.5, 0.3, C.wood) + K.box(x0, 0.2, 0.3, x1 - x0, 0.1, 1.5, C.osb) + K.box(x0, 0, 1.8, x1 - x0, 0.5, 0.3, C.wood);
    return s;
  }
  function ring(cx, y, cz, r) { var a = []; for (var i = 0; i < 16; i++) a.push([cx + Math.cos(i / 16 * 6.283) * r, y, cz + Math.sin(i / 16 * 6.283) * r]); return a; }
  PIC("structure", 3, "I-joists", function () {
    K.view(110, 120, 24);
    var s = K.box(-0.6, -0.6, -1.2, 2, 1.8, 1.2, C.block) + K.box(-0.6, -0.6, -0.15, 2, 1.8, 0.15, C.treated);
    s += ijoist(-0.4, 11);
    s += K.box(0.4, 0.3, 0.3, 0.15, 0.2, 1.5, C.wood2);
    s += K.poly(ring(5.5, 0.3, 1.05, 0.45), "#FBF8F2");
    s += K.poly([[8.3, 0.5, 2.1], [8.8, 0.5, 2.1], [8.8, 0.5, 1.85], [8.3, 0.5, 1.85]], "#3E4247") + K.bad([8.55, 0.5, 2.7]);
    s += K.lbl([6.5, 0, 2.1], 40, -60, "Never cut or notch\nthe flanges", "flanges") +
      K.lbl([4, 0.3, 0.6], 10, 95, "OSB web (since the 1990s;\nnot 'TJI', that's a brand)", "osb web|tjis") +
      K.lbl([5.5, 0.3, 1.05], 70, 40, "Web holes only where the\nmaker allows (1 1/2\" often OK)", "holes") +
      K.lbl([0.5, 0.5, 1.2], -60, -70, "Web stiffener", "stiffener") +
      K.lbl([0.2, 1.2, -0.15], -50, 40, "Bearing ≥ 1 3/4\" on wood,\n3\" on masonry", "1 3/4");
    return K.svg(s, "I-joist parts");
  });

  PIC("structure", 3, "Floor trusses", function () {
    var s = flat(), y0 = 100, y1 = 180, x0 = 40, x1 = 440;
    s += K.R(x0 - 20, y1 + 14, 40, 90, C.wall) + K.R(x1 - 20, y1 + 14, 40, 90, C.wall);
    for (var x = x0; x < x1; x += 40) {
      s += K.bm([x + 6, y1], [x + 34, y0 + 14], 8, C.wood2);
    }
    for (var v = x0; v <= x1; v += 40) s += K.bm([v, y0 + 14], [v, y1], 8, C.wood2);
    s += K.R(x0 - 10, y0, x1 - x0 + 20, 14, C.wood) + K.R(x0 - 10, y1, x1 - x0 + 20, 14, C.wood);
    for (var g = x0; g <= x1; g += 40) { s += K.R(g - 9, y0 + 6, 18, 16, "#B9C0C6", ' stroke-width=".8"') + K.R(g - 9, y1 - 8, 18, 16, "#B9C0C6", ' stroke-width=".8"'); }
    s += K.path("M196 160 l10 -12", "none", C.red, 3) + K.bad([214, 150]);
    s += K.card(300, 206, 172, 86, "Plate pulled out") + K.R(330, 240, 60, 40, C.wood2) + K.R(352, 226, 34, 30, "#B9C0C6", ' transform="rotate(-8 369 241)"') + K.bad([420, 250]);
    s += K.lbl([200, y0], 0, -50, "Engineered: never cut or alter\nwithout an engineer", "never cut") +
      K.lbl([360, 232], -150, 30, "Gusset plate gap > 1/16\":\nnot acceptable", "gusset");
    return K.svg(s, "Open-web floor truss");
  });

  PIC("structure", 3, "Draftstopping", function () {
    K.view(150, 70, 12);
    var s = K.poly([[0, 0, 0], [18, 0, 0], [18, 12, 0], [0, 12, 0]], C.dry);
    for (var x = 0.5; x < 18; x += 1.6) s += K.box(x, 0, 0, 0.15, 12, 1.3, C.wood) + K.line([x + 0.15, 0.4, 1.2], [x + 0.15, 11.6, 1.2], "#8E6A30", 0.6);
    s += K.box(9, 0, 0, 0.15, 12, 1.4, "#E7E4DC");
    s += K.poly([[0, 12, 0], [18, 12, 0], [18, 12, 1.4], [0, 12, 1.4]], "#FFFFFF", ' fill-opacity=".2"');
    s += K.lbl([4.5, 6, 1.4], 0, -1, "< 1,000 sq ft", "under 1,000") + K.lbl([13.5, 6, 1.4], 0, -1, "< 1,000 sq ft", "under 1,000");
    s += K.lbl([9.1, 10, 1.4], -40, 50, "Draftstop divides the open\nspace between floors", "divide") +
      K.lbl([14, 2, 1.3], 60, -50, "Needed when the open space\nis over 1,000 sq ft", "1,000") +
      K.lbl([2, 1, 1.3], -40, -40, "Open-web floor trusses", "truss floors");
    return K.svg(s, "Draftstopping in a truss floor");
  });

  // ---------- Lesson 4: fire blocking and separation ----------
  PIC("structure", 4, "Fireblocking", function () {
    var s = flat(), fb = "#E58A54";
    s += K.R(20, 30, 300, 250, C.air, ' stroke-width="0"');
    for (var x = 30; x <= 300; x += 30) { s += K.R(x, 38, 8, 102, C.wood) + K.R(x, 170, 8, 100, C.wood); }
    s += K.R(24, 270, 290, 8, fb) + K.R(24, 162, 290, 8, fb) + K.R(24, 140, 290, 8, fb) + K.R(24, 30, 290, 8, fb);
    s += K.R(24, 148, 290, 14, C.wood2);
    s += K.R(90, 200, 8, 70, C.wood) + K.R(150, 200, 8, 70, C.wood);
    s += K.R(330, 30, 70, 250, "#C8CCD0") + K.R(400, 30, 8, 250, C.wood) + K.R(322, 140, 8, 30, C.wood);
    s += K.R(330, 140, 78, 8, "#B9C0C6");
    s += K.R(250, 20, 12, 30, "#9AA6B1") + K.R(244, 30, 24, 8, "#E05A4E", ' fill-opacity=".9"');
    s += K.lbl([150, 144], -40, -60, "Fireblocks at floor and\nceiling levels in walls", "floor and ceiling levels") +
      K.lbl([365, 144], 0, -95, "Around chimneys, vents, pipes:\nsheet metal, fire caulk/foam", "chimneys|caulk") +
      K.lbl([256, 34], -70, 4, "Pipe through plate:\nfire caulk", "pipes") +
      K.lbl([100, 274], 0, 18, "2\" lumber, 23/32\" OSB, 1/2\" drywall,\nbatts are all OK materials", "materials") +
      K.lbl([94, 230], 70, -20, "Every 10 ft in long\nconcealed spaces", "10 feet");
    return K.svg(s, "Where fireblocking goes");
  });

  function garage(bad) {
    var s = K.soil(0, 250, 480, 50);
    s += K.R(30, 100, 200, 150, C.air) + K.line([30, 175], [230, 175], "#10241F", 2);
    s += K.poly([[20, 100], [130, 38], [240, 100]], C.roof) + K.poly([[40, 96], [130, 46], [220, 96]], "#F2E2C4");
    s += K.R(76, 24, 18, 72, "#9AA6B1");
    s += K.R(230, 140, 220, 110, C.air) + K.R(230, 80, 110, 60, "#F6EFE3") + K.poly([[225, 80], [285, 50], [345, 80]], C.roof) + K.poly([[340, 100], [455, 140], [340, 140]], C.roof);
    s += K.txt(285, 115, "Bedroom", 11, "#6A5D48", "middle", 600) + K.txt(130, 215, "House", 11, "#6A5D48", "middle", 600) + K.txt(130, 140, "", 11);
    s += K.R(230, 140, 6, 110, "#E9E7E1") + K.R(236, 135, 104, 6, "#F0C9C0");
    s += K.R(222, 186, 16, 64, "#7A5A3C") + K.R(380, 138, 34, 5, bad ? "#C99A5B" : "#E9E7E1");
    s += K.path("M262 242 h150 v-22 q-10 -18 -40 -18 h-50 q-24 0 -40 18 z", "#8FB3CF");
    s += K.circ(290, 244, 8, "#333") + K.circ(390, 244, 8, "#333");
    if (bad) {
      s += K.path("M150 165 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0", "none", "#B9C0C6", 8);
      s += K.R(224, 232, 12, 14, "#F6EFE3") + K.path("M300 170 l10 8 l-4 10 l8 6", "none", "#10241F", 1.6) + K.circ(300, 182, 9, "#FBF8F2", ' stroke-dasharray="2 2"');
      s += K.R(70, 96, 30, 6, "#FBF8F2", ' stroke-dasharray="2 2"');
    } else s += K.R(150, 158, 150, 12, "#B9C0C6");
    return s;
  }
  PIC("structure", 4, "Attached garage", function () {
    var s = flat() + garage(false);
    s += K.lbl([233, 160], -80, 20, "1/2\" drywall on the garage side\nof shared walls + ceiling", "1/2 inch drywall") +
      K.lbl([300, 138], 60, -90, "Room above: 5/8\" Type X\nceiling + supporting walls", "type x") +
      K.lbl([230, 220], -100, 30, "Door: solid wood/steel ≥ 1 3/8\"\nor 20-minute rated", "door to the house") +
      K.lbl([280, 164], 60, -20, "Duct: ≥ 26 ga sheet metal,\nno openings in garage", "ducts") +
      K.lbl([397, 140], 50, 60, "Attic access: keep the\nfire separation", "attic access") +
      K.lbl([230, 242], 90, 36, "Pet doors break it", "pet doors");
    return K.svg(s, "Garage to house fire separation");
  });

  PIC("structure", 4, "Lot lines", function () {
    var s = flat(), px = 12;
    s += K.R(0, 0, 480, 300, "#DCEBCB", ' stroke-width="0"');
    s += K.line([390, 10], [390, 290], C.red, 2.4, "10 6") + '<text x="404" y="150" font-size="12" font-weight="700" fill="#B1342A" font-family="Inter,sans-serif" transform="rotate(90 404 150)" text-anchor="middle">LOT LINE</text>';
    s += K.R(60, 30, 4 * px + 282, 100, C.wall) + K.R(338, 30, 6, 100, "#E58A54");
    s += K.R(334, 60, 14, 26, "#8EC3E6");
    s += K.R(60, 170, 306, 100, C.wall) + K.R(362, 170, 6, 100, "#E58A54") + K.R(358, 200, 14, 26, "#8EC3E6") + K.bad([365, 213]);
    s += K.dim([344, 140], [390, 140], "4 ft", 0, 14) + K.dim([368, 282], [390, 282], "2 ft", 0, -8);
    s += K.lbl([341, 80], -140, -40, "Closer than 5 ft: 1-hour\nrated wall on that side", "5 feet") +
      K.lbl([365, 240], -150, 20, "Closer than 3 ft: no windows\nor doors on that side", "3 feet");
    return K.svg(s, "House walls near a lot line (plan view)");
  });

  PIC("structure", 4, "Townhouses", function () {
    var s = flat();
    s += K.soil(0, 262, 480, 38) + K.R(30, 110, 420, 152, C.wall);
    s += K.R(30, 100, 420, 10, C.roof);
    [30, 170, 310].forEach(function (x, i) { s += K.R(x + 30, 160, 36, 50, "#8EC3E6") + K.R(x + 80, 200, 26, 62, "#7A5A3C"); });
    s += K.R(165, 76, 10, 186, "#E58A54");
    s += K.R(302, 110, 5, 152, "#E58A54") + K.R(313, 110, 5, 152, "#E58A54") + K.R(270, 96, 80, 6, "#9AA6B1");
    s += K.dim([180, 76], [180, 100], "30\"", 6, 4, "start");
    s += K.lbl([170, 200], -70, 50, "One 2-hour wall, foundation\nto roof (or two 1-hour walls)", "2-hour") +
      K.lbl([170, 82], -60, -44, "Parapet ≥ 30\" above roof", "parapet") +
      K.lbl([310, 230], 50, 30, "Two 1-hour walls", "1-hour walls") +
      K.lbl([330, 98], 40, -50, "Or: noncombustible roofing +\nrated sheathing near the wall", "noncombustible");
    return K.svg(s, "Fire walls between townhouses");
  });

  PIC("structure", 4, "Report these", function () {
    var s = flat() + garage(true);
    s += K.bad([85, 98]) + K.bad([230, 165]) + K.bad([230, 239]) + K.bad([300, 182]) + K.bad([397, 128]);
    s += K.lbl([85, 99], -30, -60, "Unblocked chase around\nprefab chimney", "unblocked chases") +
      K.lbl([397, 140], 40, -100, "Thin plywood hatch / stairs\nin garage ceiling", "thin plywood") +
      K.lbl([229, 239], -90, 34, "Pet door", "pet doors") +
      K.lbl([200, 165], -60, -40, "Flex duct through\ngarage wall", "flex duct") +
      K.lbl([300, 182], 80, 50, "Holes in garage drywall", "holes in garage");
    return K.svg(s, "Fire separation defects to report");
  });
})();
