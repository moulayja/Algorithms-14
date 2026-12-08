// Pictures for Structure (NHIE Volume 1): lessons 5 to 9. One per lesson section.
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }

  // ---------- Lesson 5: walls ----------
  PIC("structure", 5, "Wood-framed walls", function () {
    K.view(140, 150, 15);
    var s = K.box(-0.3, -0.3, -1.5, 12.6, 0.9, 1.5, C.conc) + K.box(0, 0, 0, 12, 0.3, 0.13, C.treated);
    for (var x = 0; x <= 11.9; x += 4 / 3) s += K.box(x, 0, 0.13, 0.13, 0.3, 7.6, C.wood);
    s += K.box(11.87, 0, 0.13, 0.13, 0.3, 7.6, C.wood);
    s += K.box(0, 0, 7.73, 12, 0.3, 0.13, C.wood2) + K.box(0, 0, 7.86, 12, 0.3, 0.13, C.wood2);
    s += K.line([4, 0.3, 7.73], [4, 0.3, 7.86], "#10241F", 2.4) + K.line([7, 0.3, 7.86], [7, 0.3, 7.99], "#10241F", 2.4);
    s += K.poly([[9.5, 0.3, 7.73], [10.1, 0.3, 7.73], [10.1, 0.3, 7.99], [9.5, 0.3, 7.99]], "#3E4247") + K.box(8.9, 0, 7.99, 1.8, 0.3, 0.04, C.steel);
    s += K.box(0.15, 0.3, 0.2, 0.12, 0.06, 1.2, C.steel);
    s += K.dim(K.P(4, 0.3, 8.5), K.P(7, 0.3, 8.5), "≥ 24\"", 0, -6);
    s += K.lbl([6, 0.3, 0.06], 60, 30, "Treated sill plate, at least\nas wide as the stud", "sill plate") +
      K.lbl([2, 0.3, 7.85], -60, -20, "Double top plate,\njoints offset ≥ 24\"", "top plates") +
      K.lbl([9.8, 0.15, 8], 40, -50, "Notched > 50%: 16 ga strap,\neight 16d nails each side", "50%") +
      K.lbl([6.7, 0.3, 4], 120, 40, "Bearing studs: 2x4 @ 16\"\n(24\" max for 1 story + roof;\n2 stories: 2x4 @ 16 or 2x6)", "bearing walls up to 10") +
      K.lbl([1.4, 0.3, 5], -70, 0, "Stud grade to 10 ft;\ntaller: #2 or better", "stud grade") +
      K.lbl([0.2, 0.36, 0.8], -60, 30, "Hold-downs + bracing:\nhigh wind, seismic", "high wind") +
      K.lbl([9.3, 0.3, 6.5], 70, -40, "Deflection limit H/180\n(H/360 with stucco)", "h/180");
    return K.svg(s, "A framed bearing wall");
  });

  PIC("structure", 5, "Sheathing and bracing", function () {
    K.view(135, 120, 9);
    var s = K.box(-0.2, -0.2, -0.8, 28.4, 0.7, 0.8, C.conc);
    s += K.poly([[0, 0.3, 0], [28, 0.3, 0], [28, 0.3, 8], [0, 0.3, 8]], "#F1E3C7");
    for (var x = 0; x <= 28; x += 4 / 3) s += K.line([x, 0.3, 0.13], [x, 0.3, 7.74], "#C99A5B", 2.2);
    s += K.line([0, 0.3, 0.07], [28, 0.3, 0.07], C.wood2, 3) + K.line([0, 0.3, 7.8], [28, 0.3, 7.8], C.wood2, 4);
    s += K.line([6, 0.3, 0.2], [13.6, 0.3, 7.8], "#7A5A3C", 5);
    s += K.line([13.6, 0.3, 0.2], [21, 0.3, 7.8], C.steel, 2.2);
    s += K.poly([[22, 0.32, 0], [28, 0.32, 0], [28, 0.32, 8], [22, 0.32, 8]], C.osb) + K.line([25, 0.32, 0], [25, 0.32, 8], "#8E6A30", 1);
    s += K.dim(K.P(0, 0.3, -1.4), K.P(6, 0.3, -1.4), "≤ 12 1/2 ft", 0, 18) + K.dim(K.P(6, 0.3, -1.4), K.P(22, 0.3, -1.4), "≤ 25 ft", 0, 18);
    s += K.lbl([9.8, 0.3, 4], -60, 30, "Let-in 1x4 brace at 45°", "let-in") +
      K.lbl([17.3, 0.3, 4], 20, -80, "or a metal strap", "metal straps") +
      K.lbl([25, 0.32, 5], 50, -40, "or structural panels\n(plywood / OSB)", "structural panels") +
      K.lbl([3, 0.3, 6], -10, -60, "Old: boards or asphalt\nfiberboard. New: plywood, OSB", "board sheathing") +
      K.lbl(K.P(14, 0.3, -1.4), 60, 40, "Braces at least every 25 ft, first\nwithin 12 1/2 ft (10 newer) of the end", "every 25 feet");
    return K.svg(s, "Wall bracing");
  });

  PIC("structure", 5, "Notches and holes in studs", function () {
    var s = flat();
    s += K.txt(105, 28, "Bearing wall stud", 12, "#10241F", "middle", 700) + K.txt(335, 28, "Non-bearing stud", 12, "#10241F", "middle", 700);
    s += K.path("M70 40 H140 V270 H70 V95 H87.5 V70 H70 Z", C.wood) + K.circ(105, 180, 14, "#FBF8F2");
    s += K.path("M300 40 H370 V270 H300 V95 H328 V70 H300 Z", C.wood) + K.circ(335, 180, 21, "#FBF8F2");
    s += K.dim([70, 62], [87.5, 62], "", 0, 0) + K.dim([91, 200], [119, 200], "", 0, 0) + K.dim([300, 62], [328, 62], "", 0, 0) + K.dim([314, 207], [356, 207], "", 0, 0);
    s += K.dim([70, 160], [91, 160], "", 0, 0);
    s += K.lbl([84, 82], 70, -30, "Notch ≤ 25% of width", "notch up to 25%") +
      K.lbl([112, 175], 60, -30, "Hole ≤ 40%\n(60% if doubled,\nonly 2 in a row)", "hole up to 40%|doubled") +
      K.lbl([320, 82], 60, -30, "Notch ≤ 40%", "non-bearing: notch") +
      K.lbl([345, 185], 60, 40, "Hole ≤ 60%", "hole 60%") +
      K.lbl([80, 160], 30, 90, "Hole ≥ 5/8\" from the edge", "5/8");
    return K.svg(s, "How much of a stud you can cut");
  });

  PIC("structure", 5, "Load path", function () {
    var s = flat(), hot = "#E58A54";
    s += K.soil(0, 270, 480, 30) + K.R(50, 250, 380, 26, C.conc) + K.R(40, 276, 400, 14, C.conc);
    s += K.poly([[30, 92], [240, 26], [450, 92]], C.roof);
    s += K.R(60, 92, 360, 70, C.air) + K.R(60, 176, 360, 74, C.air);
    for (var x = 60; x <= 412; x += 32) { if (x > 190 && x < 290) continue; s += K.R(x, 98, 8, 64, C.wood) + K.R(x, 182, 8, 62, C.wood); }
    s += K.R(60, 92, 360, 6, C.wood2) + K.R(60, 162, 360, 14, C.wood2) + K.R(60, 176, 360, 6, C.wood2) + K.R(60, 244, 360, 6, C.wood2);
    s += K.R(206, 110, 68, 40, "#BFE0F2") + K.R(192, 100, 96, 12, hot) + K.R(192, 112, 10, 50, hot) + K.R(278, 112, 10, 50, hot);
    s += K.R(192, 162, 10, 14, hot) + K.R(278, 162, 10, 14, hot) + K.R(192, 182, 10, 62, hot) + K.R(278, 182, 10, 62, hot);
    s += K.arrow([240, 40], [240, 96], C.red) + K.arrow([197, 150], [197, 262], C.red) + K.arrow([283, 150], [283, 262], C.red);
    s += K.lbl([240, 60], 60, -30, "Load from above", "loads from above") +
      K.lbl([240, 106], -150, -20, "Header", "headers") +
      K.lbl([197, 130], -90, 6, "Extra studs under\nthe header", "extra studs") +
      K.lbl([283, 169], 70, 0, "Solid blocking through\nthe floor", "solid support") +
      K.lbl([283, 262], 60, 16, "All the way to the foundation", "foundation");
    return K.svg(s, "A continuous load path");
  });

  PIC("structure", 5, "Other walls", function () {
    var s = flat();
    s += K.card(8, 8, 228, 138, "Concrete block") + K.card(244, 8, 228, 138, "Brick (2 wythes)") + K.card(8, 154, 228, 138, "") + K.card(244, 154, 228, 138, "");
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) s += K.R(30 + c * 40 + (r % 2) * 20, 112 - r * 20, 40, 20, C.block);
    s += K.R(30, 32, 180, 20, "#8F9398") + K.R(28, 26, 184, 6, C.treated);
    for (var b = 0; b < 6; b++) { s += K.R(300, 120 - b * 14, 40, 14, "#B85C4A") + K.R(344, 120 - b * 14, 40, 14, "#B85C4A"); }
    s += K.R(300, 64, 84, 14, "#C76A55") + K.line([300, 134], [292, 36], C.red, 1.4, "4 3");
    s += K.R(40, 190, 10, 80, C.osb) + K.R(50, 190, 40, 80, C.foam) + K.R(90, 190, 10, 80, C.osb);
    s += K.R(140, 190, 14, 80, "#E9EEF2") + K.R(154, 190, 30, 80, C.conc) + K.R(184, 190, 14, 80, "#E9EEF2");
    for (var l = 0; l < 5; l++) s += K.circ(290, 270 - l * 18, 9, "#A9774A") + K.circ(290, 270 - l * 18, 4, "#C99A5B", ' stroke-width=".6"');
    s += K.R(360, 196, 60, 80, "#E5CF8A") + K.R(354, 196, 6, 80, "#EFEDE6") + K.R(420, 196, 6, 80, "#EFEDE6");
    s += K.lbl([120, 42], -10, 88, "8x8x16; solid 4\" cap or\ngrouted top course", "8x8x16") +
      K.lbl([384, 71], 20, 30, "Header bricks tie\nthe wythes", "wythes") +
      K.lbl([300, 60], 10, -30, "Report lean > 1/4\"\nin 10 ft, cracks > 1/4\"", "lean over 1/4") +
      K.lbl([70, 230], 0, -60, "SIP: foam + OSB", "sips") +
      K.lbl([169, 230], 20, 46, "ICF: foam forms", "insulating concrete forms") +
      K.lbl([290, 200], 20, -36, "Log: spiked 18–36\"", "log (spiked") +
      K.lbl([390, 236], 0, 46, "Straw bale > 20\" + plaster", "straw bale");
    return K.svg(s, "Other wall systems");
  });

  // ---------- Lesson 6: roof and ceiling framing ----------
  PIC("structure", 6, "Loads", function () {
    var s = flat(), g = K.gable({ ry: 110 });
    s += g.s;
    var up = function (p, d) { return [p[0], p[1] - d]; };
    s += K.bm(up(g.eL, 12), up(g.top, 12), 9, "#FFFFFF") + K.bm(up(g.eR, 12), up(g.top, 12), 9, "#FFFFFF");
    s += K.R(g.xl - 12, g.py, g.xr - g.xl + 24, 4, "#E9E7E1");
    s += K.dim([g.cx + 34, g.py - 9], [g.cx + 34, g.top[1] + 34 * g.sl + 8], "> 42\"", 8, 4, "start");
    for (var i = 1; i < 6; i++) { var p = g.at(i / 6, 1); s += K.path("M" + (p[0] - 7) + " " + (p[1] - 12) + " q7 -9 14 -2", "none", "#B85C4A", 3); }
    s += K.lbl(up(g.at(0.4, 0), 18), -40, -40, "Snow load", "snow") +
      K.lbl(g.at(0.55, 1), 60, -40, "Dead load: 10 psf light roof,\n20 psf heavy (tile)", "dead load") +
      K.lbl([g.cx + 34, 170], 80, 20, "Over 42\" of headroom =\nstorage: higher loads", "42 inches") +
      K.lbl([g.cx - 60, g.py + 3], -40, 50, "Deflection: L/180 no ceiling,\nL/240 with drywall", "deflection");
    return K.svg(s, "Roof loads");
  });

  PIC("structure", 6, "Ceiling joists and rafter ties", function () {
    var s = flat(), g = K.gable({ xl: 50, xr: 290, ry: 120, py: 205, mid: true, joists: false });
    s += g.s;
    s += K.bm([g.xl - 12, g.py - 4], [g.cx + 16, g.py - 4], 8, C.wood2) + K.bm([g.cx - 16, g.py - 4], [g.xr + 12, g.py - 4], 8, "#E7C48F");
    s += K.circ(g.cx - 8, g.py - 4, 1.6, "#333") + K.circ(g.cx + 8, g.py - 4, 1.6, "#333");
    var a = g.at(0.35, 0), b = g.at(0.35, 1);
    s += K.line(a, b, "#7A5A3C", 3, "6 4");
    s += K.card(312, 40, 160, 210, "No ties") + K.soil(314, 230, 156, 18);
    s += K.poly([[330, 230], [340, 230], [330, 160], [320, 160]], C.wall) + K.poly([[444, 230], [454, 230], [464, 160], [454, 160]], C.wall);
    s += K.line([320, 160], [392, 100], "#10241F", 1, "4 3") + K.line([464, 160], [392, 100], "#10241F", 1, "4 3");
    s += K.path("M318 160 Q356 138 392 118", "none", C.wood, 8) + K.path("M466 160 Q428 138 392 118", "none", C.wood, 8);
    s += K.arrow([322, 175], [302, 175], C.red) + K.arrow([462, 175], [482, 175], C.red);
    s += K.lbl([g.xl + 30, g.py - 4], -10, 50, "Ceiling joists parallel to the\nrafters tie the rafter feet", "parallel to the rafters") +
      K.lbl([g.cx, g.py - 4], 40, 60, "Lap ≥ 3\", nailed by schedule", "lap at least") +
      K.lbl([g.cx - 40, a[1]], -60, -60, "Joists run the other way?\nRafter ties / kickers needed", "other way") +
      K.lbl([392, 118], 0, -64, "Walls push out,\nridge sags", "without ties");
    return K.svg(s, "Ceiling joists hold the rafters together");
  });

  PIC("structure", 6, "Ridge", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "At the ridge") + K.card(244, 26, 228, 266, "At the wall: bird's mouth");
    s += K.poly([[113, 80], [113, 140], [20, 196], [20, 136]], C.wood) + K.poly([[123, 80], [123, 140], [216, 196], [216, 136]], C.wood);
    s += K.R(113, 66, 10, 90, C.wood2) + K.bm([50, 168], [186, 168], 8, "#E7C48F");
    s += K.poly([[250, 58], [470, 190], [470, 260], [370, 200], [330, 200], [330, 176], [250, 128]], C.wood);
    s += K.R(326, 200, 48, 12, C.wood2) + K.R(326, 212, 48, 12, C.wood2) + K.R(336, 224, 28, 66, C.wood);
    s += K.dim([320, 106], [320, 200], "", 0, 0) + K.dim([330, 207], [370, 207], "", 0, 0);
    s += K.lbl([118, 70], 0, -26, "Ridge board ≥ 1\" nominal,\nas deep as the rafter cut", "ridge board at least") +
      K.lbl([118, 130], 50, 50, "Whole cut bears; rafters\ndirectly opposite", "opposite") +
      K.lbl([90, 168], -40, 80, "No ridge board: straps or\ncollar ties every 4 ft", "no ridge board") +
      K.lbl([320, 150], 30, -80, "Bird's mouth: ≥ 3 1/2\" of\nrafter left above the cut", "bird's mouth") +
      K.lbl([350, 207], 30, 60, "Bears ≥ 1 1/2\" on wood,\n3\" on masonry", "bear at least");
    return K.svg(s, "Ridge and rafter seat");
  });

  PIC("structure", 6, "Purlins", function () {
    var s = flat(), g = K.gable({ ry: 100, mid: true });
    s += g.s;
    var pL = g.at(0.72, 0), pR = g.at(0.72, 1);
    s += K.bm([pL[0], pL[1] + 18], [g.cx - 6, g.py - 8], 7, C.wood2) + K.R(pL[0] - 7, pL[1] + 5, 14, 14, C.wood2);
    s += K.bm([pR[0], pR[1] + 18], [g.cx + 60, g.py - 8], 7, C.wood2) + K.R(pR[0] - 7, pR[1] + 5, 14, 14, C.wood2) + K.bad([g.cx + 70, g.py - 26]);
    s += K.lbl([pL[0], pL[1] + 12], -110, -30, "Purlin at least as deep\nas the rafters", "as deep as the rafters") +
      K.lbl([(pL[0] + g.cx) / 2, (pL[1] + g.py) / 2 + 6], -150, 40, "Braces: 2x4+ (doubled if > 8 ft),\n≤ 4 ft apart, ≥ 45° from flat", "45 degrees") +
      K.lbl([g.cx, 250], -60, 20, "Lands on a bearing wall", "bearing wall") +
      K.lbl([g.cx + 60, g.py - 8], 90, 40, "Not on a ceiling joist", "not a ceiling");
    return K.svg(s, "Purlins and braces");
  });

  PIC("structure", 6, "Sheathing", function () {
    K.view(150, 70, 17);
    var A = [0, 9, 0], B = [12, 9, 0], Cc = [12, 1, 4], D = [0, 1, 4], s = "";
    var Q = function (u, t, dz) { var p = K.lerp(K.lerp(A, B, u), K.lerp(D, Cc, u), t); return [p[0], p[1], p[2] + (dz || 0)]; };
    for (var x = 0.3; x < 12; x += 2) s += K.poly([[x, 9.4, -0.6], [x + 0.3, 9.4, -0.6], [x + 0.3, 1, 3.6], [x, 1, 3.6]], C.wood) + K.poly([[x + 0.3, 9.4, -0.6], [x + 0.3, 1, 3.6], [x + 0.3, 1, 3.0], [x + 0.3, 9.4, -1.2]], C.wood2);
    for (var t = 0; t < 0.98; t += 0.14) s += K.poly([Q(0, t, 0.05), Q(0.33, t, 0.05), Q(0.33, t + 0.09, 0.05), Q(0, t + 0.09, 0.05)], "#D2B07A");
    s += K.poly([Q(0.33, 0, 0.05), Q(1, 0, 0.05), Q(1, 0.5, 0.05), Q(0.33, 0.5, 0.05)], C.osb) + K.poly([Q(0.33, 0.5, 0.05), Q(0.66, 0.5, 0.05), Q(0.66, 1, 0.05), Q(0.33, 1, 0.05)], C.osb) + K.poly([Q(0.66, 0.5, 0.05), Q(1, 0.5, 0.05), Q(1, 1, 0.05), Q(0.66, 1, 0.05)], C.osb);
    [0.45, 0.62, 0.79, 0.95].forEach(function (u) { s += K.poly([Q(u - 0.012, 0.49, 0.08), Q(u + 0.012, 0.49, 0.08), Q(u + 0.012, 0.51, 0.08), Q(u - 0.012, 0.51, 0.08)], C.steel); });
    var st = K.P.apply(null, Q(0.72, 0.25, 0.05));
    s += K.txt(st[0], st[1], "24/16", 12, "#6B4E1F", "middle", 800);
    s += K.lbl(Q(0.16, 0.6, 0.05), -60, -40, "Old: 1x4–1x8 boards\n(spaced for wood shingles)", "boards") +
      K.lbl(Q(0.55, 0.8, 0.05), 20, -60, "Plywood since the 1950s, then OSB", "plywood") +
      K.lbl(Q(0.66, 0.15, 0.05), -40, 80, "Long side across ≥ 3 rafters;\nno piece under 24\" wide", "long side") +
      K.lbl(Q(0.79, 0.5, 0.08), 110, -10, "Panel clips or blocking\nat the edges", "panel clips") +
      K.lbl([st[0], st[1] - 4], 90, 40, "Span rating 24/16: 24\" roof,\n16\" floor", "span rating");
    return K.svg(s, "Roof sheathing");
  });

  PIC("structure", 6, "Trusses", function () {
    var s = flat(), L = [40, 230], Rr = [440, 230], A = [240, 90];
    s += K.soil(0, 284, 480, 16) + K.R(30, 236, 14, 48, C.wall) + K.R(436, 236, 14, 48, C.wall);
    var b1 = [173, 230], b2 = [307, 230], t1 = [140, 160], t2 = [340, 160];
    s += K.bm(b1, t1, 8, C.wood2) + K.bm(b1, A, 8, C.wood2) + K.bm(b2, A, 8, C.wood2) + K.bm(b2, t2, 8, C.wood2);
    s += K.bm(L, A, 11) + K.bm(Rr, A, 11) + K.bm([30, 230], [450, 230], 11);
    [L, Rr, A, b1, b2, t1, t2].forEach(function (p, i) { s += K.R(p[0] - 10, p[1] - 9, 20, 18, "#B9C0C6", ' stroke-width=".8"' + (i === 4 ? ' transform="rotate(14 ' + p[0] + " " + p[1] + ')"' : "")); });
    s += K.path("M318 196 l12 -6", "none", C.red, 3) + K.bad([338, 205]) + K.bad([322, 214]);
    s += K.path("M40 246 Q240 262 440 246", "none", "#B7812B", 1.4, ' stroke-dasharray="4 3"');
    s += K.lbl([90, 194], -40, -60, "Top chord", "chords") + K.lbl([110, 230], -10, 40, "Bottom chord", "chords") +
      K.lbl([206, 160], -20, -90, "Webs: engineered 2x4,\nnever cut", "never cut") +
      K.lbl([240, 99], 70, -40, "Gusset plates: gap > 1/16\"\nnot acceptable", "gusset") +
      K.lbl([240, 256], 30, 30, "Chords straight within\nL/200 or 2\"", "l/200") +
      "";
    return K.svg(s, "A roof truss");
  });

  PIC("structure", 6, "Report these", function () {
    var s = flat();
    s += K.soil(0, 282, 480, 18);
    s += K.poly([[88, 282], [100, 282], [100, 215], [86, 215]], C.wall) + K.poly([[380, 282], [392, 282], [394, 215], [380, 215]], C.wall);
    s += K.poly([[78, 215], [100, 215], [96, 224], [76, 224]], "#10241F", ' fill-opacity="0"');
    s += K.line([70, 233], [240, 105], "#10241F", 1, "5 4") + K.line([410, 233], [240, 105], "#10241F", 1, "5 4");
    s += K.path("M66 236 Q150 186 240 128", "none", C.wood, 11) + K.path("M414 236 Q330 186 240 128", "none", C.wood, 11) + K.R(236, 118, 8, 20, C.wood2);
    s += K.arrow([88, 220], [62, 220], C.red) + K.arrow([392, 220], [418, 220], C.red);
    s += K.bm([300, 175], [330, 210], 6, C.wood2) + K.bad([330, 196]);
    s += K.bm([130, 186], [160, 168], 4, C.osb) + K.bad([145, 162]);
    s += K.lbl([240, 128], 0, -60, "Sagging ridge / rafters", "sagging") +
      K.lbl([62, 220], 10, 40, "Walls spreading", "walls spreading") +
      K.lbl([330, 210], 50, 30, "Bad purlin braces", "bad purlins") +
      K.lbl([145, 170], -50, -60, "Short sheathing pieces", "short sheathing") +
      K.lbl([244, 128], 110, -40, "Poor bearing at ridge,\nhip or valley", "poor bearing");
    return K.svg(s, "Roof framing defects");
  });

  // ---------- Lesson 7: attic access ----------
  function attic(o) {
    o = o || {};
    K.view(170, 100, 14);
    var s = K.poly([[0, 0, 0], [14, 0, 0], [14, 5, 6], [0, 5, 6]], "#E3C894");
    for (var x = 0; x <= 14; x += 4 / 3) s += K.line([x, 0, 0], [x, 5, 6], "#B08D55", 3);
    s += K.poly([[0, 0, 0], [0, 10, 0], [0, 5, 6]], "#E2D6BF");
    s += K.poly([[0, 0, 0], [14, 0, 0], [14, 10, 0], [0, 10, 0]], "#EADFC8");
    for (var y = 0.66; y < 10; y += 4 / 3) s += K.line([0, y, 0], [14, y, 0], "#C99A5B", 2.4);
    var h = o.hatch || [1, 4, 2.5, 1.83];
    s += K.poly([[h[0], h[1], 0], [h[0] + h[2], h[1], 0], [h[0] + h[2], h[1] + h[3], 0], [h[0], h[1] + h[3], 0]], "#3E4247");
    for (var x2 = 0; x2 <= 14; x2 += 4 / 3) s += K.line([x2, 10, 0], [x2, 9.2, 0.96], C.wood, 3);
    s += K.line([0, 5, 6], [14, 5, 6], "#7A5A3C", 3);
    return s;
  }
  PIC("structure", 7, "Access", function () {
    var s = attic({ hatch: [5.5, 4, 2.5, 1.83] });
    s += K.dim(K.P(6.75, 4.9, 0), K.P(6.75, 4.9, 2.5), "30\"", 8, 0, "start");
    s += K.lbl([6.75, 5.83, 0], -40, 70, "Opening ≥ 22 x 30\"", "22 by 30") +
      K.lbl([6.75, 4.9, 2.5], 100, -60, "≥ 30\" headroom above it", "headroom above") +
      K.lbl([11, 2, 3], 70, -20, "Required: attic area > 30 sq ft\nwith ≥ 30\" headroom somewhere", "30 square feet") +
      K.lbl([2, 8, 0], -40, 40, "Older houses often don't comply", "older houses") +
      K.lbl([1, 1, 1.2], -30, -50, "In a garage: drywall cover,\nfire-rated pull-down stairs", "attached garage");
    return K.svg(s, "Attic access opening");
  });

  PIC("structure", 7, "Appliances in the attic", function () {
    var s = attic({ hatch: [0.5, 4.5, 2.5, 1.67] });
    s += K.poly([[3, 4.5, 0.05], [9.5, 4.5, 0.05], [9.5, 6.5, 0.05], [3, 6.5, 0.05]], "#D9B47A") + K.rows([3, 4.5, 0.05], [9.5, 4.5, 0.05], [9.5, 6.5, 0.05], [3, 6.5, 0.05], 3, "#A8823F");
    s += K.poly([[9.5, 4.25, 0.08], [12, 4.25, 0.08], [12, 6.75, 0.08], [9.5, 6.75, 0.08]], C.osb);
    s += K.box(12, 4.5, 0.08, 1.6, 2, 2.6, "#C9CDD2") + K.box(12.1, 7, 0.8, 0.4, 0.15, 0.4, "#FFFFFF") + K.box(1.2, 3.6, 1.2, 0.3, 0.1, 0.5, "#FFFFFF");
    s += K.lbl([1.75, 6.17, 0], -40, 70, "Opening ≥ 20 x 30\", or big\nenough for the largest part", "20 by 30") +
      K.lbl([6, 6.5, 0.05], 40, 80, "Floored path ≥ 24\" wide,\n30\" high, ≤ 20 ft long", "passage") +
      K.lbl([10.7, 6.75, 0.08], 110, 40, "Level platform ≥ 30 x 30\"\nat the service side", "platform") +
      K.lbl([1.35, 3.6, 1.45], -50, -50, "Light switch at the access", "light switch") +
      K.lbl([12.3, 7.1, 1], 90, -60, "Receptacle near the appliance", "receptacle");
    return K.svg(s, "Getting to an attic furnace");
  });

  PIC("structure", 7, "Pull-down stairs", function () {
    var s = flat();
    s += K.R(0, 40, 480, 26, C.wood) + K.R(0, 66, 480, 5, C.dry) + K.R(0, 270, 480, 30, "#D8CBB4");
    s += K.R(150, 40, 150, 31, "#3E4247") + K.R(150, 66, 150, 6, C.wood2);
    var p0 = [165, 72], p1 = [345, 270], dx = p1[0] - p0[0], dy = p1[1] - p0[1];
    var pt = function (t, o) { return [p0[0] + dx * t + o * 0.74, p0[1] + dy * t - o * 0.67]; };
    s += K.bm(pt(0, -8), pt(1, -8), 7) + K.bm(pt(0, 8), pt(1, 8), 7);
    for (var t = 0.08; t < 1; t += 0.11) s += K.bm(pt(t, -12), pt(t, 12), 4, C.wood2);
    s += K.circ.apply(null, pt(1 / 3, 0).concat([4, C.steel])) + K.circ.apply(null, pt(2 / 3, 0).concat([4, C.steel]));
    s += K.R(152, 66, 20, 18, C.steel) + K.circ(158, 75, 2, "#fff") + K.circ(166, 75, 2, "#fff");
    s += K.ok([360, 258]);
    s += K.card(370, 120, 104, 150, "Wrong") + K.R(372, 252, 100, 16, "#D8CBB4") + K.bm([400, 140], [432, 238], 8) + K.line([436, 238], [436, 252], C.red, 1.4, "3 2") + K.bad([452, 230]);
    s += K.lbl([162, 75], -20, 60, "Fasten per the label: 16d nails\nor lags in every bracket hole", "16d|lag") +
      K.lbl([162, 80], 160, -40, "Drywall screws: wrong", "drywall screws") +
      K.lbl([345, 270], -120, 16, "Legs cut to sit flat, no gap", "legs cut") +
      K.lbl(pt(2 / 3, 0), 80, -60, "Hinges straight", "hinges");
    return K.svg(s, "Pull-down attic stairs");
  });

  PIC("structure", 7, "Report these", function () {
    var s = attic({ hatch: [1, 4.5, 1.5, 1.2] });
    s += K.box(11.5, 4.5, 0, 1.6, 2, 2.6, "#C9CDD2") + K.bad([12.3, 6.5, 3]);
    s += K.poly([[1.2, 7, 0.05], [2.8, 7, 0.05], [2.4, 8.2, 0.05], [1.2, 8.4, 0.05]], "#E9E7E1") + K.line([1.4, 7.3, 0.06], [2.4, 8, 0.06], "#10241F", 1);
    s += K.bad([1.75, 5.1, 0]) + K.bad([2, 7.8, 0.06]);
    s += K.lbl([1.75, 5.7, 0], -50, 70, "No access, too small, too low;\nor shelving must be torn out", "too small|shelving") +
      K.lbl([2, 8, 0.06], 80, 60, "Damaged cover; garage cover\nbreaking the fire separation", "damaged cover") +
      K.lbl([12.3, 5.5, 2.6], 70, -60, "No safe path to the appliance", "poor path") +
      K.lbl([7, 0, 3], -40, -60, "Stairs loose, cut wrong, missing\nfasteners or bent hinges", "stairs loose");
    return K.svg(s, "Attic access defects");
  });

  // ---------- Lesson 8: foundation types and building systems ----------
  PIC("structure", 8, "Piles and piers", function () {
    var s = flat();
    s += K.R(0, 200, 310, 50, "#D9C29A", ' stroke-width="0"') + K.R(0, 250, 310, 50, "#9EA0A3", ' stroke-width="0"') + K.line([0, 250], [310, 250], "#555", 1);
    s += K.R(0, 168, 310, 32, "#8EC3E6", ' fill-opacity=".55" stroke-width="0"') + K.line([0, 168], [310, 168], C.blue, 2, "6 4");
    [50, 120, 190, 260].forEach(function (x) { s += K.R(x - 7, 120, 14, 160, C.treated); });
    s += K.R(30, 108, 250, 12, C.wood2) + K.R(40, 50, 230, 58, C.wall) + K.poly([[30, 50], [155, 14], [280, 50]], C.roof);
    s += K.card(320, 60, 152, 232, "Pier on a pad") + K.soil(322, 220, 148, 70) + K.R(366, 120, 60, 100, C.block) + K.R(346, 220, 100, 22, C.conc) + K.R(340, 108, 112, 12, C.wood2);
    s += K.lbl([155, 60], 0, -30, "House raised above flood level", "flood") +
      K.lbl([190, 210], 40, 40, "Piles: columns in the ground\nfor concentrated loads", "column set in the ground") +
      K.lbl([260, 270], -60, 20, "Driven or drilled to bedrock", "bedrock") +
      K.lbl([396, 231], 0, 50, "Pier pad (pad footing)", "pad footing");
    return K.svg(s, "Piles and piers");
  });

  PIC("structure", 8, "Slab types", function () {
    var s = flat();
    s += K.card(8, 8, 228, 138, "Monolithic") + K.card(244, 8, 228, 138, "Slab on stem wall") + K.card(8, 154, 228, 138, "Mat slab") + K.card(244, 154, 228, 138, "Post-tensioned");
    s += K.soil(10, 80, 224, 64) + K.poly([[20, 66], [224, 66], [224, 120], [204, 120], [196, 82], [130, 82], [124, 110], [104, 110], [98, 82], [44, 82], [36, 120], [20, 120]], C.conc);
    s += K.soil(246, 80, 224, 64) + K.R(266, 116, 44, 16, C.conc) + K.R(278, 66, 20, 50, C.block) + K.R(298, 68, 160, 14, C.conc) + K.line([246, 112], [470, 112], C.blue, 1.4, "6 4");
    s += K.soil(10, 230, 224, 60) + K.R(24, 206, 196, 26, C.conc) + K.line([10, 246], [234, 246], C.blue, 1.4, "6 4");
    s += K.soil(246, 230, 224, 60) + K.R(260, 206, 200, 26, C.conc) + K.line([262, 219], [458, 219], "#3E4247", 2.4, "8 3") + K.R(256, 213, 6, 12, C.steel) + K.R(458, 213, 6, 12, C.steel);
    s += K.R(330, 178, 60, 20, "#F6D65A") + K.txt(360, 192, "WARNING", 10, "#10241F", "middle", 800) + K.bad([440, 196]);
    s += K.lbl([110, 100], 30, 30, "One pour, thick edges", "monolithic") +
      K.lbl([288, 90], 60, 30, "Footing + short wall first;\ncan go below frost", "stem wall") +
      K.lbl([120, 218], 0, -48, "Only where frost is shallow", "mat slab") +
      K.lbl([360, 219], -20, 50, "Steel cables under tension:\nno drilling without a tech", "post-tensioned");
    return K.svg(s, "Slab types");
  });

  PIC("structure", 8, "Stone foundations", function () {
    var s = flat(), x0 = 160, x1 = 270;
    s += K.R(0, 60, x0, 230, C.air, ' stroke-width="0"') + K.soil(x1, 80, 210, 220) + K.soil(0, 270, 480, 30) + '<path d="M270 80 h210" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.R(x0, 50, x1 - x0, 222, "#D9D2C2");
    var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var y = 54; y < 268; y += 26) for (var x = x0 + 3 - rnd() * 20; x < x1 - 4; x += 30 + rnd() * 18) {
      var w = 26 + rnd() * 16, xa = Math.max(x0 + 3, x), xb = Math.min(x1 - 3, x + w);
      if (xb - xa > 8) s += '<rect x="' + xa.toFixed(1) + '" y="' + y + '" width="' + (xb - xa).toFixed(1) + '" height="22" rx="6" fill="' + ["#9C9384", "#A99F8C", "#8E8678"][Math.floor(rnd() * 3)] + '" stroke="#5E574C" stroke-width="1"/>';
    }
    s += K.R(x0 - 2, 128, 10, 22, "#3E4247", ' stroke-width="0"') + K.R(x0 - 2, 180, 8, 18, "#3E4247", ' stroke-width="0"');
    s += '<rect x="112" y="252" width="34" height="18" rx="6" fill="#A99F8C" stroke="#5E574C"/>';
    s += K.dim([x0, 40], [x1, 40], "≥ 16\"", 0, -6) + K.dim([300, 80], [300, 270], "≤ 8 ft of soil", 8, 0, "start");
    s += K.lbl([x0 + 2, 139], -60, -60, "Soft lime mortar washes\nout when wet: check joints", "lime mortar") +
      K.lbl([129, 261], -30, -50, "Loose stones", "loose stones") +
      K.lbl([215, 271], 90, 14, "Very old: often no footing", "no separate footing") +
      K.lbl([215, 40], 90, 4, "Current rules: ≥ 16\" thick", "16 inches thick") +
      K.lbl([300, 175], 50, 40, "Not allowed new in\nhigh seismic (D) zones", "seismic");
    return K.svg(s, "Stone foundation wall");
  });

  function cmu(x, y, z, col) {
    var s = K.box(x, y, z, 2, 1, 1, col);
    [0.25, 1.1].forEach(function (cx) { s += K.poly([[x + cx, y + 0.2, z + 1], [x + cx + 0.65, y + 0.2, z + 1], [x + cx + 0.65, y + 0.8, z + 1], [x + cx, y + 0.8, z + 1]], "#4A4E53"); });
    return s;
  }
  PIC("structure", 8, "Concrete block (CMU)", function () {
    K.view(180, 150, 34);
    var s = cmu(0, 0, 0, C.block) + cmu(2.1, 0, 0, C.block) + cmu(1, 0, 1, C.block) + cmu(4.6, 1.2, 0, "#6F6A64");
    var sp = ""; for (var i = 0; i < 40; i++) { var p = K.P(4.6 + ((i * 37) % 20) / 10, 2.2, 0.1 + ((i * 53) % 9) / 10); sp += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.3" fill="#2E2B28"/>'; }
    s += sp;
    s += K.lbl([2, 0.5, 2], -40, -50, "Concrete block (CMU):\nhollow cores", "concrete block") +
      K.lbl([5.6, 2.2, 0.5], 60, 50, "Cinder block: more common in old\nhouses; you can't tell by looking", "cinders");
    return K.svg(s, "Concrete masonry units");
  });

  PIC("structure", 8, "Other building systems", function () {
    var s = flat(), cw = 152, ch = 140;
    var cell = function (i, t) { var x = 8 + (i % 3) * (cw + 6), y = 10 + Math.floor(i / 3) * (ch + 6); return K.card(x, y, cw, ch, t); };
    s += cell(0, "Rammed earth") + cell(1, "Log house") + cell(2, "Post and beam") + cell(3, "Timber frame") + cell(4, "SIPs") + cell(5, "ICF");
    for (var r = 0; r < 6; r++) s += K.R(30, 110 - r * 12, 110, 12, ["#C9A97A", "#B89668", "#D4B88A"][r % 3], ' stroke-width=".5"');
    s += K.R(28, 38, 114, 10, C.conc);
    for (var l = 0; l < 5; l++) s += K.R(190, 122 - l * 16, 120, 16, "#A9774A", ' rx="7"');
    s += K.poly([[176, 58], [250, 30], [324, 58], [324, 64], [250, 36], [176, 64]], C.roof);
    s += K.R(400, 60, 22, 80, C.wood) + K.R(352, 40, 116, 22, C.wood) + K.R(394, 56, 34, 30, C.steel, ' fill-opacity=".8"') + K.circ(402, 64, 2.5, "#fff") + K.circ(420, 64, 2.5, "#fff") + K.circ(402, 78, 2.5, "#fff") + K.circ(420, 78, 2.5, "#fff");
    s += K.R(70, 200, 26, 86, C.wood) + K.R(30, 182, 110, 22, C.wood) + K.R(76, 196, 14, 10, "#B08D55") + K.circ(83, 193, 3, "#7A5A3C");
    s += K.R(200, 182, 10, 100, C.osb) + K.R(210, 182, 40, 100, C.foam) + K.R(250, 182, 10, 100, C.osb);
    s += K.R(350, 182, 14, 100, "#E9EEF2") + K.R(364, 182, 30, 100, C.conc) + K.R(394, 182, 14, 100, "#E9EEF2") + K.R(408, 214, 50, 12, C.wood2) + K.R(404, 208, 8, 24, C.steel);
    s += K.lbl([85, 80], 0, 46, "Soil packed in forms", "rammed earth") +
      K.lbl([250, 95], 0, 42, "Needs deep eaves", "log houses") +
      K.lbl([411, 70], 0, 56, "Bolts + steel plates", "post and beam vs") +
      K.lbl([83, 200], 0, 56, "Mortise and tenon", "mortise") +
      K.lbl([230, 230], 0, 40, "Foam + OSB", "sips") +
      K.lbl([430, 220], -30, 50, "Approved deck connectors", "icf");
    return K.svg(s, "Other building systems");
  });

  // ---------- Lesson 9: framing details ----------
  PIC("structure", 9, "Lumber", function () {
    var s = flat(), k = 12;
    s += K.card(8, 8, 160, 284, "Nominal vs actual") + K.card(176, 8, 150, 284, "Crown up") + K.card(334, 8, 138, 284, "Engineered");
    s += K.R(30, 250 - 6 * k, 2 * k, 6 * k, "none", ' stroke-dasharray="4 3"') + K.R(30, 250 - 5.5 * k, 1.5 * k, 5.5 * k, C.wood);
    s += K.R(100, 250 - 10 * k, 2 * k, 10 * k, "none", ' stroke-dasharray="4 3"') + K.R(100, 250 - 9.25 * k, 1.5 * k, 9.25 * k, C.wood);
    s += K.txt(42, 270, "2x6", 11, "#10241F", "middle", 700) + K.txt(112, 270, "2x10", 11, "#10241F", "middle", 700);
    s += K.path("M190 170 Q251 140 312 170 L312 186 Q251 156 190 186 Z", C.wood) + K.R(186, 186, 16, 60, C.wall) + K.R(300, 186, 16, 60, C.wall) + K.arrow([251, 130], [251, 100], C.blue);
    s += K.R(350, 60, 106, 40, "#D7B36E");
    for (var i = 1; i < 7; i++) s += K.line([350, 60 + i * 5.7], [456, 60 + i * 5.7], "#9E7A3C", 0.8);
    s += K.R(350, 130, 106, 40, "#C99A5B");
    for (var j = 0; j < 14; j++) s += K.line([352 + (j * 13) % 100, 134 + (j * 7) % 32], [370 + (j * 13) % 100, 134 + (j * 7) % 32], "#7A5A3C", 1.6);
    s += K.R(350, 200, 106, 40, "#D2B07A");
    for (var m = 0; m < 20; m++) s += K.line([352 + (m * 17) % 98, 203 + (m * 11) % 34], [362 + (m * 17) % 98, 205 + (m * 11) % 34], "#9E7A3C", 1);
    s += K.txt(403, 116, "LVL", 11, "#10241F", "middle", 700) + K.txt(403, 186, "PSL", 11, "#10241F", "middle", 700) + K.txt(403, 256, "LSL / OSL", 11, "#10241F", "middle", 700);
    s += K.lbl([39, 190], 10, -100, "2x6 = 1 1/2 x 5 1/2", "2x6") +
      K.lbl([109, 160], 10, -110, "2x10 = 1 1/2 x 9 1/4", "2x10") +
      K.lbl([251, 160], 0, 110, "Crown high side up;\nit flattens under load", "crown") +
      K.lbl([403, 80], 0, 160, "Install per maker\nand plans", "engineered lumber");
    return K.svg(s, "Lumber sizes and types");
  });

  PIC("structure", 9, "Anchoring the house", function () {
    K.view(90, 80, 13);
    var s = K.box(0, 0, -2.2, 20, 1, 2.2, C.conc) + K.box(0, 0.1, 0, 12, 0.8, 0.15, C.treated) + K.box(12, 0.1, 0, 8, 0.8, 0.15, C.treated);
    [0.8, 6.4, 11.2, 12.8, 16, 19.2].forEach(function (x) { s += K.box(x - 0.15, 0.35, 0.15, 0.3, 0.3, 0.05, C.steel) + K.line([x, 0.5, 0.2], [x, 0.5, 0.55], "#3E4247", 3); });
    s += K.box(19.4, 0.1, 0.15, 0.13, 0.8, 4, C.wood) + K.box(19.53, 0.5, 0.3, 0.05, 0.25, 2, C.steel);
    s += K.dim(K.P(0.8, 1, 0.9), K.P(6.4, 1, 0.9), "≤ 6 ft", 0, -8) + K.dim(K.P(0, 1, -2.8), K.P(0.8, 1, -2.8), "", 0, 0) + K.dim(K.P(12, 1, -2.8), K.P(12.8, 1, -2.8), "", 0, 0);
    s += K.lbl([3.6, 0.5, 0.5], -20, -60, "1/2\" bolts (or straps):\nat least every 6 ft", "every 6 feet|bolts") +
      K.lbl(K.P(12.4, 1, -2.8), 40, 40, "Within 1 ft of each plate end", "within 1 foot") +
      K.lbl([19.5, 0.6, 1.6], 60, -10, "Hold-downs, straps,\nthreaded rods", "hold-downs");
    return K.svg(s, "Anchoring the sill plate");
  });

  PIC("structure", 9, "Cantilevers", function () {
    var s = flat();
    s += K.soil(0, 270, 480, 30) + K.R(0, 170, 20, 100, C.conc) + K.R(296, 170, 22, 100, C.conc);
    s += K.R(0, 148, 410, 22, C.wood) + K.R(392, 60, 16, 88, C.wall) + K.poly([[380, 60], [470, 26], [470, 34], [392, 66]], C.roof);
    s += K.arrow([400, 20], [400, 56], C.red);
    s += K.dim([20, 186], [296, 186], "backspan (3)", 0, -6) + K.dim([318, 186], [410, 186], "1", 0, -6);
    s += K.lbl([150, 159], -40, -80, "Floor extends past its support", "extends past") +
      K.lbl([150, 186], 0, 50, "Backspan ≥ 3 ft for every\n1 ft of overhang", "backspan") +
      K.lbl([400, 100], -80, -50, "Carrying a bearing wall + roof", "bearing wall and a roof");
    return K.svg(s, "Cantilevered floor");
  });

  PIC("structure", 9, "I-joists", function () {
    K.view(120, 140, 22);
    var s = K.box(-0.6, -0.6, -1, 2, 1.8, 1, C.block) + K.ijoist(-0.4, 11);
    s += K.box(4.2, 0.5, 0, 0.3, 0.25, 2.1, C.wood2) + K.box(4.2, -0.75, 0, 0.3, 0.25, 2.1, C.wood2);
    s += K.box(3.8, -1.2, 2.1, 0.9, 2.6, 0.25, C.wood2) + K.box(3.95, -1.2, 2.35, 0.3, 2.6, 2.2, "#E8DCC6");
    s += K.box(0.5, 0.3, 0.3, 0.15, 0.2, 1.5, C.wood2) + K.box(9.4, 0.3, 0.3, 0.15, 0.2, 1.5, C.wood2);
    s += K.box(11, -0.5, 0.1, 0.25, 1.5, 1.6, "#B48A52") + K.bad([11.2, 1, 2.2]);
    s += K.lbl([4.1, 1.4, 4], -40, -40, "Bearing wall on I-joists", "bearing wall sits") +
      K.lbl([4.35, 0.75, 1], -50, 70, "Squash blocks", "squash") +
      K.lbl([9.5, 0.5, 1], -60, 70, "Web stiffeners (also under\nnon-bearing walls)", "web stiffeners") +
      K.lbl([11.1, 1, 0.9], 40, -60, "Lumber rim: don't mix\ninto an I-joist system", "do not mix");
    return K.svg(s, "I-joists under a bearing wall");
  });

  PIC("structure", 9, "Walls", function () {
    var s = flat();
    s += K.R(40, 270, 400, 10, C.wood2) + K.R(40, 30, 400, 10, C.wood2) + K.R(40, 40, 400, 10, C.wood2);
    for (var x = 40; x <= 432; x += 40) { if (x > 160 && x < 310) continue; s += K.R(x, 50, 8, 220, C.wood); }
    s += K.R(172, 50, 8, 220, "#E7C48F") + K.R(300, 50, 8, 220, "#E7C48F") + K.R(180, 110, 8, 160, C.wood2) + K.R(292, 110, 8, 160, C.wood2);
    s += K.R(180, 80, 120, 30, "#B08D55") + K.R(188, 178, 104, 8, C.wood2) + K.R(188, 110, 104, 68, "#BFE0F2");
    [214, 266].forEach(function (x) { s += K.R(x, 50, 8, 30, C.wood); });
    [206, 236, 266].forEach(function (x) { s += K.R(x, 186, 8, 84, C.wood); });
    s += K.lbl([120, 40], -40, -26, "Two top plates, each as\nwide as the studs", "two top plates") +
      K.lbl([240, 95], 0, -76, "Header", "headers are held") +
      K.lbl([176, 160], -90, 20, "King stud: full height", "king") +
      K.lbl([296, 200], 70, -40, "Jack (trimmer) stud\nunder the header", "jack") +
      K.lbl([240, 230], 70, 40, "Cripples: short studs\nunder the window", "cripples");
    return K.svg(s, "Framing around a window");
  });

  PIC("structure", 9, "Roof framing", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Ridge board") + K.card(244, 26, 228, 266, "Vaulted: ridge beam");
    s += K.soil(10, 270, 224, 20) + K.R(26, 190, 10, 80, C.wall) + K.R(208, 190, 10, 80, C.wall) + K.R(117, 190, 10, 80, C.wall) + K.bm([26, 186], [218, 186], 6, C.wood2);
    s += K.bm([18, 196], [118, 110], 9) + K.bm([226, 196], [126, 110], 9) + K.R(118, 96, 8, 22, C.wood2);
    s += K.bm([82, 146], [117, 182], 5, "#E7C48F");
    s += K.soil(246, 270, 224, 20) + K.R(262, 190, 10, 80, C.wall) + K.R(444, 190, 10, 80, C.wall);
    s += K.bm([254, 196], [356, 110], 9) + K.bm([462, 196], [360, 110], 9) + K.R(346, 100, 28, 34, "#9C6B3C") + K.R(352, 134, 16, 136, "#9C6B3C");
    s += K.lbl([122, 100], 40, -40, "Ridge board: a nailing surface,\nnot structural; ≥ 1\" nominal", "ridge board") +
      K.lbl([100, 166], -60, 60, "Hip/valley rafters may need\na brace to a bearing wall", "hip and valley") +
      K.lbl([370, 117], 20, -50, "Structural ridge beam,\npost down to support", "vaulted") +
      K.lbl([126, 112], 80, 80, "Whole plumb cut bears;\nrafters opposite", "entire plumb cut");
    return K.svg(s, "Ridge board and ridge beam");
  });

  PIC("structure", 9, "Foam insulation", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Living space wall") + K.card(244, 26, 228, 266, "Attic, no appliances");
    for (var y = 50; y < 280; y += 60) s += K.R(40, y, 120, 8, C.wood);
    s += K.R(40, 58, 120, 214, C.foam, ' fill-opacity=".85"') + K.R(160, 50, 12, 230, C.dry) + K.R(28, 50, 12, 230, C.osb);
    s += K.poly([[250, 270], [460, 80], [460, 100], [272, 270]], C.osb) + K.poly([[272, 270], [460, 100], [460, 130], [304, 270]], C.foam);
    s += K.line([306, 268], [460, 132], "#7A8A9C", 3, "6 3");
    s += K.lbl([166, 120], 20, -50, "Thermal barrier:\ndrywall over the foam", "thermal barrier") +
      K.lbl([390, 180], -20, 70, "Ignition barrier coating\nmay be used instead", "ignition barrier");
    return K.svg(s, "Covering foam plastic");
  });
})();
