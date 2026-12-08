// Exterior, lessons 0-4. Shared helpers go on K.EX for exterior2.js.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, cards = L.cards, RED = L.RED, BLU = L.BLU;
  var SKY = "#E7F1F8", SID = "#DCE3E8", BR = "#B8693D", TRIM = "#F4F4F2", WRB = "#E9EEF6", SOIL = "#B08A5A";
  function grid(names, cols) {
    var n = names.length, rows = Math.ceil(n / cols), w = (464 - (cols - 1) * 8) / cols, h = (280 - (rows - 1) * 8) / rows, s = "";
    names.forEach(function (t, i) { s += K.card(8 + (i % cols) * (w + 8), 12 + Math.floor(i / cols) * (h + 8), w, h, t); });
    return { s: s, c: function (i) { return [8 + (i % cols) * (w + 8) + w / 2, 12 + Math.floor(i / cols) * (h + 8) + h / 2 + 6]; } };
  }
  // house front elevation
  function elev(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 270, 480, 30, SOIL) + K.R(0, 266, 480, 6, C.grass);
    s += K.R(50, 90, 380, 180, o.brick ? BR : SID);
    if (!o.brick) for (var y = 100; y < 262; y += 12) s += K.line([50, y], [430, y], "#A9B4BD", 1);
    else for (y = 96; y < 268; y += 8) s += K.line([50, y], [430, y], "#E8D7C4", 1);
    s += K.R(50, 250, 380, 20, C.conc) + K.poly([[20, 90], [240, 20], [460, 90]], C.roof) + K.R(20, 90, 440, 8, TRIM) + K.R(30, 98, 420, 6, "#C9CED3");
    s += K.R(90, 130, 80, 90, TRIM) + K.R(98, 138, 64, 74, "#BFE0F2") + K.line([98, 175], [162, 175], TRIM, 4) + K.R(84, 218, 92, 6, TRIM);
    s += K.R(290, 150, 56, 100, TRIM) + K.R(296, 156, 44, 94, "#8E5C3A") + K.circ(332, 204, 3, "#E9B30C") + K.R(270, 250, 96, 10, C.conc) + K.R(276, 260, 84, 10, C.conc);
    return s;
  }
  // wall section, layers from inside (left) to outside (right)
  function wsec(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(300, 0, 180, 300, SKY, ' stroke-width="0"') + K.R(0, 260, 480, 40, SOIL);
    s += K.R(160, 0, 60, 230, C.wood) + K.R(220, 0, 14, 230, C.osb) + K.R(234, 0, 5, 230, WRB) + K.R(150, 230, 110, 70, C.conc);
    if (o.brick) { s += K.R(239, 0, 14, 230, "#fff", ' fill-opacity=".2"') + K.R(253, 0, 40, 240, BR); for (var y = 10; y < 240; y += 14) s += K.line([253, y], [293, y], "#E8D7C4", 1); }
    else for (y = 0; y < 230; y += 24) s += K.poly([[239, y], [252, y + 26], [239, y + 26]], o.col || "#F2F2EE");
    return s;
  }
  K.EX = { grid: grid, elev: elev, wsec: wsec, SKY: SKY, SID: SID, BR: BR, TRIM: TRIM, SOIL: SOIL };

  // ---- L0
  PIC("exterior", 0, "Terms", function () {
    var s = elev() + K.R(80, 124, 100, 6, "#5E6A75");
    s += K.lbl([240, 180], 0, -150, "Cladding: not load-bearing", "wall covering (cladding)") + K.lbl([410, 200], -20, 40, "WRB: felt or house wrap", "water-resistive barrier") +
      K.lbl([30, 94], 20, 60, "Fascia, soffit, frieze", "fascia:") + K.lbl([130, 127], 60, -40, "Lintel over openings", "lintel:") +
      K.lbl([318, 255], 80, 10, "Stoop; porch; wythe", "stoop:") + K.lbl([200, 240], -40, 40, "EIFS is not stucco", "eifs looks");
    return K.svg(s, "Exterior words");
  });
  PIC("exterior", 0, "Two jobs of a wall covering", function () {
    var s = wsec() + K.arrow([330, 40], [256, 60], BLU, 2) + K.path("M237 70 V230", "none", BLU, 2, ' stroke-dasharray="4 3"') + K.arrow([237, 220], [300, 250], BLU, 2);
    s += K.lbl([300, 60], 40, -30, "Shed water; protect the WRB", "shed liquid") + K.lbl([237, 150], 100, 0, "WRB, flashing: 2nd line", "not a water barrier") + K.lbl([190, 100], -60, -60, "Looks: out of scope", "looks and style");
    return K.svg(s, "Two jobs of a wall covering");
  });
  PIC("exterior", 0, "Three kinds of veneer", function () {
    var g = cards(["Attached", "Anchored", "Adhered", "Solid wall"]), s = flat() + g.s, c;
    c = g.c(0); for (var i = 0; i < 3; i++) s += K.poly([[c[0] - 20, c[1] - 40 + i * 16], [c[0] + 6, c[1] - 24 + i * 16], [c[0] - 20, c[1] - 24 + i * 16]], SID);
    c = g.c(1); for (i = 0; i < 4; i++) s += K.R(c[0] - 20, c[1] - 40 + i * 12, 40, 10, BR); s += K.line([c[0] - 30, c[1] - 20], [c[0] - 20, c[1] - 20], "#5E6A75", 2);
    c = g.c(2); s += K.R(c[0] - 20, c[1] - 40, 12, 48, "#C9C2B6") + K.R(c[0] - 8, c[1] - 40, 24, 48, "#E6DCCB");
    c = g.c(3); s += K.R(c[0] - 30, c[1] - 40, 60, 48, BR);
    var T = [["Siding, EIFS: fastened", "attached:"], ["Brick, stone: tied", "anchored:"], ["Stucco: mortar", "adhered:"], ["Solid: no covering", "need no wall covering"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 14], 0, 26, t[0], t[1]); });
    return K.svg(s, "Three kinds of veneer");
  });

  // ---- L1 Masonry, stone, stucco, EIFS
  PIC("exterior", 1, "Brick and natural stone (anchored)", function () {
    var s = wsec({ brick: true }) + K.R(253, 100, 50, 6, "#5E6A75") + K.R(286, 160, 7, 3, "#fff") + K.R(253, 196, 40, 4, TRIM) + K.R(288, 226, 6, 8, "#fff") + K.path("M270 130 l6 8 l-4 6", "none", RED, 2);
    s += K.lbl([273, 40], 40, -20, "Modular brick 7 5/8 × 2 1/4", "modular brick") + K.lbl([246, 60], -100, 0, "Air space, WRB, ledge/lintel", "air space") +
      K.lbl([280, 103], 60, -20, "Lintel 4\" bearing; painted", "lintels over openings") + K.lbl([290, 162], 50, 20, "Raked joints hold water", "raked") +
      K.lbl([273, 198], -120, 10, "Expansion joints", "expansion joints") + K.lbl([291, 230], 40, 30, "Weeps every 32\"", "weep holes at least") + K.lbl([274, 138], -130, -30, "Cracks through bricks: worse", "cracks through the bricks");
    return K.svg(s, "Brick veneer");
  });
  function lay(names, cols) {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"'), x = 120;
    names.forEach(function (n, i) { s += K.R(x, 30, cols[i][1], 220, cols[i][0]); x += cols[i][1]; });
    return s;
  }
  PIC("exterior", 1, "Adhered masonry veneer (manufactured stone)", function () {
    var s = lay(["sh", "wrb", "lath", "mortar", "stone"], [[C.osb, 20], [WRB, 8], ["#9AA6B1", 4], ["#C9C2B6", 14], ["#A39B8E", 30]]);
    for (var y = 40; y < 250; y += 30) s += K.path("M196 " + y + " q14 -6 30 4", "none", "#6E665A", 1);
    s += K.R(150, 250, 50, 6, "#7D8A96") + K.bad([230, 262]);
    s += K.lbl([212, 100], 60, -40, "Mortar on lath; since mid-1980s", "mid-1980s") + K.lbl([175, 253], 80, 20, "Known problem: flashing, screed", "known problem cover");
    return K.svg(s, "Adhered stone");
  });
  PIC("exterior", 1, "Stucco", function () {
    var s = lay(["sh", "wrb", "lath", "scratch", "brown", "finish"], [[C.osb, 20], [WRB, 8], ["#9AA6B1", 4], ["#D5CDBE", 10], ["#C9C2B6", 10], ["#EEE6D6", 6]]) + K.R(150, 250, 60, 6, "#7D8A96") + K.R(0, 270, 480, 30, SOIL) + K.R(300, 160, 40, 20, "#EEE6D6");
    s += K.dim([360, 256], [360, 270], "4\"", 6, 0, "start");
    s += K.lbl([168, 80], 80, -40, "Three-coat ~7/8\" on lath", "three-coat") + K.lbl([148, 140], -100, 0, "One-coat: foam + thin layer", "one-coat") +
      K.lbl([360, 262], 20, -40, "4\" above grade, 2\" above paving", "4 inches above grade") + K.lbl([320, 170], 40, -60, "Cracks, bulges, no screed", "bulges");
    return K.svg(s, "Stucco");
  });
  PIC("exterior", 1, "EIFS", function () {
    var s = lay(["sh", "foam", "mesh", "finish"], [[C.osb, 20], ["#F2DC6B", 40], ["#C9CED3", 4], ["#EEE6D6", 4]]) + K.R(140, 30, 4, 220, WRB, ' fill-opacity=".9"');
    s += K.lbl([186, 120], 80, -60, "Finish, mesh, foam board", "mesh base coat") + K.lbl([142, 180], -100, 0, "Barrier EIFS traps water", "barrier eifs") + K.lbl([160, 240], 120, 30, "Specialist; invasive testing", "invasive");
    return K.svg(s, "EIFS");
  });

  // ---- L2 Siding types
  PIC("exterior", 2, "Clearance numbers", function () {
    var s = elev() + K.dim([440, 250], [440, 270], "6\"", 6, 0, "start") + K.R(370, 260, 110, 10, "#D3D5D2");
    s += K.lbl([60, 260], 20, -60, "Wood: 6\" grade, 2\" paving", "wood siding and plywood") + K.lbl([440, 258], -40, -60, "Fiber cement: 6\" / 1–2\"", "fiber cement: 6") +
      K.lbl([200, 260], 0, -10, "Hardboard: 1–6\" per maker", "hardboard: 1 to 6") + K.lbl([120, 262], -20, 26, "Too low: edges soak", "soaks the bottom");
    return K.svg(s, "Siding clearance");
  });
  PIC("exterior", 2, "Fiber cement", function () {
    var s = elev() + K.R(420, 98, 10, 152, TRIM) + K.R(405, 180, 14, 14, "#7D8A96") + K.R(400, 176, 24, 22, "none", ' stroke="#10241F"');
    s += K.lbl([240, 200], 0, -130, "Cement + fiber; looks like wood", "cement, sand and fiber") + K.lbl([425, 150], -40, 100, "1/8\" gap at trim; blocks at bibbs", "1/8 inch movement");
    return K.svg(s, "Fiber cement");
  });
  PIC("exterior", 2, "Hardboard", function () {
    var s = elev() + K.path("M200 238 q20 8 40 0 q20 -8 40 0", "none", "#8C6A44", 3);
    s += K.lbl([240, 238], 0, -110, "~7/16\" wood product; known problem", "7/16");
    return K.svg(s, "Hardboard");
  });
  PIC("exterior", 2, "Plywood panels", function () {
    var s = elev() + K.line([50, 170], [430, 170], "#5E6A75", 3) + K.R(200, 166, 40, 6, "#7D8A96");
    s += K.lbl([220, 169], 40, -90, "T1-11: Z flashing at seams", "z flashing");
    return K.svg(s, "Plywood panels");
  });
  PIC("exterior", 2, "Vinyl", function () {
    var s = elev() + K.path("M180 220 q30 -14 60 0", "none", "#5E6A75", 2) + K.R(84, 124, 92, 4, "#fff") + K.R(50, 244, 380, 6, "#C9CED3");
    s += K.lbl([210, 216], 40, -110, "Fades, cracks, warps", "fades, cracks") + K.lbl([240, 120], 80, -60, "Hang loose: 1/4\" gaps", "hang loose") + K.lbl([130, 126], -20, -60, "J-channel; starter strip", "j-channel");
    return K.svg(s, "Vinyl siding");
  });
  PIC("exterior", 2, "Aluminum and steel", function () {
    var s = elev() + K.circ(220, 200, 8, "#C9CED3") + K.R(380, 200, 16, 30, "#7D8A96");
    s += K.lbl([220, 200], 0, -120, "Aluminum: dents, chalks", "peaked in the 1950s") + K.lbl([388, 210], -20, -100, "No grounding rule", "grounded or bonded");
    return K.svg(s, "Metal siding");
  });
  PIC("exterior", 2, "Asbestos cement and Insulbrick", function () {
    var g = cards(["Asbestos cement", "Insulbrick"]), s = flat() + g.s, c;
    c = g.c(0); for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) s += K.R(c[0] - 75 + j * 50, c[1] - 80 + i * 30, 48, 28, "#E3E0D6");
    c = g.c(1); for (i = 0; i < 6; i++) s += K.R(c[0] - 75, c[1] - 80 + i * 20, 150, 20, "#8E5240") + K.line([c[0] - 75 + (i % 2) * 20, c[1] - 70 + i * 20], [c[0] + 75, c[1] - 70 + i * 20], "#C9A08C", 1);
    s += K.lbl([g.c(0)[0], g.c(0)[1] + 50], 0, 40, "18 × 24\" shingles; suspect asbestos", "18 by 24") + K.lbl([g.c(1)[0], g.c(1)[1] + 50], 0, 40, "Asphalt board printed as brick", "insulbrick:");
    return K.svg(s, "Asbestos cement and Insulbrick");
  });
  PIC("exterior", 2, "Trim", function () {
    var s = elev() + K.R(420, 98, 10, 152, TRIM) + K.R(420, 236, 10, 14, "#8C6A44");
    s += K.lbl([425, 243], -40, -80, "Corner boards rot at bottom", "corner boards");
    return K.svg(s, "Trim");
  });

  // ---- L3 Flashing and eaves
  PIC("exterior", 3, "Why flashing matters more now", function () {
    var g = cards(["Older house", "Tight house"]), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 40, c[1] - 60, 80, 100, SID) + K.arrow([c[0] + 50, c[1] - 30], [c[0] + 70, c[1] - 50], RED, 2);
    c = g.c(1); s += K.R(c[0] - 40, c[1] - 60, 80, 100, SID) + K.drops(c[0] - 20, c[1] - 20, 3, "#5AA9E6");
    s += K.lbl([g.c(1)[0], g.c(1)[1] + 50], 0, 40, "Tighter: water stays longer", "dried out");
    return K.svg(s, "Why flashing matters");
  });
  function head() {
    var s = wsec() + K.R(239, 120, 70, 70, TRIM) + K.R(239, 126, 60, 58, "#BFE0F2") + K.path("M220 116 H252 L262 124", "none", "#7D8A96", 3) + K.path("M234 186 H300 V192", "none", "#7D8A96", 3);
    return s;
  }
  PIC("exterior", 3, "Flashing vs sealant", function () {
    var s = head() + K.R(250, 112, 12, 6, "#F2DC6B");
    s += K.lbl([258, 120], 60, -60, "Flashing lasts; caulk needs upkeep", "no upkeep") + K.lbl([256, 115], -110, -60, "Caulk for flashing: defect", "patch flashing") + K.lbl([237, 220], 80, 30, "Water runs down the WRB", "works with the wrb");
    return K.svg(s, "Flashing vs sealant");
  });
  PIC("exterior", 3, "Where flashing goes", function () {
    var s = elev() + K.path("M84 126 H176", "none", "#7D8A96", 3) + K.R(150, 30, 30, 30, "#C9CED3") + K.R(130, 220, 30, 30, "#8C6A44", ' fill-opacity=".5"');
    s += K.lbl([130, 126], -20, -60, "Windows, doors, seams, decks", "openings:") + K.lbl([165, 50], 80, -30, "Roof penetrations, walls, valleys", "roofs:") + K.lbl([145, 235], 40, 40, "Hidden: find by stains", "water stains and damage");
    return K.svg(s, "Where flashing goes");
  });
  PIC("exterior", 3, "What you can see", function () {
    var g = cards(["L / Z flashing", "J-channel", "Brick flashing", "Transition", "Penetrations"]), s = flat() + g.s, c;
    c = g.c(0); s += K.path("M" + (c[0] - 40) + " " + (c[1] - 40) + " h40 v-10 M" + (c[0] - 40) + " " + (c[1] - 10) + " h30 l10 10 h30", "none", "#7D8A96", 4);
    c = g.c(1); s += K.path("M" + (c[0] - 30) + " " + (c[1] - 50) + " v40 h12 v-6", "none", "#F4F4F2", 5) + K.path("M" + (c[0] - 30) + " " + (c[1] - 50) + " v40 h12 v-6", "none", "#10241F", 1);
    c = g.c(2); for (var i = 0; i < 4; i++) s += K.R(c[0] - 30, c[1] - 56 + i * 12, 60, 10, BR); s += K.path("M" + (c[0] - 34) + " " + (c[1] - 8) + " h70 l6 6", "none", "#5E6A75", 3);
    c = g.c(3); s += K.R(c[0] - 30, c[1] - 60, 60, 30, SID) + K.R(c[0] - 30, c[1] - 30, 60, 26, BR) + K.path("M" + (c[0] - 34) + " " + (c[1] - 32) + " h70", "none", "#5E6A75", 3);
    c = g.c(4); s += K.R(c[0] - 20, c[1] - 50, 40, 30, "#C9CED3") + K.circ(c[0], c[1] - 35, 8, "#7D8A96");
    var T = [["L above trim; Z at seams", "l flashing"], ["J-channel on vinyl", "j-channel around openings on vinyl"], ["Sticks out below weeps", "ideally sticking out"], ["Laps 1\"+ over lower", "transition flashing"], ["Caps bedded; gaps sealed", "exhaust caps"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 10], 0, 30, t[0], t[1]); });
    return K.svg(s, "Visible flashing");
  });
  PIC("exterior", 3, "Eaves", function () {
    var s = elev() + K.R(30, 98, 30, 6, "#8C6A44") + K.R(440, 92, 20, 6, "#2B2E35") + K.circ(440, 101, 3, "#10241F");
    s += K.lbl([60, 104], 30, 60, "Eaves shade the walls", "shade") + K.lbl([240, 94], 0, -60, "Open or boxed (fascia, soffit)", "open eaves") + K.lbl([440, 100], -30, 100, "Rot, stains, vent screens, animals", "vent screens");
    return K.svg(s, "Eaves");
  });

  // ---- L4 Exterior doors
  function door(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, SID, ' stroke-width="0"') + K.R(0, 270, 480, 30, SOIL) + K.R(150, 250, 180, 20, C.conc);
    s += K.R(176, 40, 128, 210, TRIM) + K.R(186, 50, 108, 200, "#8E5C3A") + K.R(330, 50, 40, 150, "#BFE0F2") + K.R(326, 46, 48, 158, "none", ' stroke="#10241F"');
    [70, 140, 210].forEach(function (y) { s += K.R(186, y, 6, 18, "#5E6A75"); });
    s += K.circ(282, 150, 5, "#E9B30C") + K.R(276, 128, 10, 10, "#E9B30C") + K.R(186, 226, 108, 24, "#B9C0C6");
    return s;
  }
  PIC("exterior", 4, "Hinged doors", function () {
    var s = door() + K.R(176, 246, 128, 6, "#7D8A96");
    s += K.lbl([189, 79], -80, -40, "80\" tall; 3–4 hinges", "three or four hinges") + K.lbl([240, 46], 0, -30, "Plumb, square; 1/8\" gap", "plumb and square") +
      K.lbl([240, 120], -140, 10, "Ghosting: install or shift", "ghosting") + K.lbl([240, 250], -110, 30, "Threshold supported; pan", "thresholds") +
      K.lbl([189, 149], -80, 40, "Out-swing: pick-proof hinges", "pick-proof") + K.lbl([281, 133], 80, -60, "Double-cylinder lock: defect", "double-cylinder") + K.lbl([240, 238], 120, 20, "Kickplate may hide damage", "kickplate");
    return K.svg(s, "Hinged door");
  });
  PIC("exterior", 4, "Sliding doors", function () {
    var s = flat() + K.R(0, 0, 480, 300, SID, ' stroke-width="0"') + K.R(0, 270, 480, 30, SOIL) + K.R(100, 50, 280, 210, TRIM) + K.R(110, 60, 130, 190, "#BFE0F2") + K.R(240, 60, 130, 190, "#BFE0F2") + K.R(100, 250, 280, 10, "#7D8A96");
    s += K.lbl([240, 255], 0, 30, "Worn tracks, rollers, foggy panes", "worn tracks");
    return K.svg(s, "Sliding door");
  });
  PIC("exterior", 4, "Bulkhead (cellar) doors", function () {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 200, 480, 100, SOIL) + K.R(0, 60, 160, 140, SID) + K.poly([[160, 120], [380, 190], [380, 210], [160, 210]], "#7D8A96") + K.circ(300, 170, 4, "#B1342A");
    s += K.lbl([300, 170], 30, -80, "Damage, rust, leaks", "rust and leaks");
    return K.svg(s, "Bulkhead door");
  });
  PIC("exterior", 4, "The egress door", function () {
    var s = door() + K.dim([176, 30], [304, 30], "36\"", 0, -4) + K.dim([160, 50], [160, 250], "80\"", -6, 0, "end");
    s += K.lbl([240, 150], 0, 140, "Side-hinged, straight outside", "side-hinged door opening straight");
    return K.svg(s, "Egress door");
  });
  PIC("exterior", 4, "Landings", function () {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 40, 160, 220, SID) + K.R(0, 200, 160, 10, C.wood) + K.R(160, 216, 120, 54, C.conc) + K.R(280, 238, 60, 32, C.conc) + K.R(0, 270, 480, 30, SOIL);
    s += K.R(150, 60, 10, 140, "#8E5C3A") + K.dim([160, 280], [280, 280], "36\"", 0, -4) + K.dim([300, 200], [300, 216], "≤ 7 3/4\"", 6, 0, "start");
    s += K.lbl([220, 216], 0, -100, "Landing both sides; 36\" deep", "both sides of every") + K.lbl([310, 240], 60, -60, "Up to 2 risers down", "two risers down") + K.lbl([300, 208], 60, -150, "Step down ≤ 7 3/4\"", "7 3/4");
    return K.svg(s, "Door landings");
  });
  PIC("exterior", 4, "Safety glazing near doors", function () {
    var s = door() + K.R(196, 60, 88, 50, "#BFE0F2") + K.dim([304, 210], [330, 210], "≤ 24\"", 0, -4) + K.R(340, 186, 14, 10, "#fff");
    s += K.lbl([240, 85], -120, -30, "All glass in doors", "all glass in doors") + K.lbl([350, 120], 40, -60, "Within 24\", under 60\"", "within 24 inches") + K.lbl([347, 191], 40, 40, "Look for etched label", "etched label");
    return K.svg(s, "Safety glazing near doors");
  });
  PIC("exterior", 4, "Report these", function () {
    var s = door() + K.R(186, 236, 108, 14, "#6E4B2A") + K.bad([300, 40]);
    s += K.lbl([240, 243], -100, 30, "Sticking, rot, light at edges", "sticking");
    return K.svg(s, "Door defects");
  });
})();
