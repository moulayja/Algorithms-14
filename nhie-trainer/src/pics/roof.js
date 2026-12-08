// Pictures for Roof Components (NHIE Volume 2, chapter 3). One per lesson section.
(function () {
  var K = window.PK;
  // point on a sloped quad: a-b is the eave edge, d-c the top edge; u along the eave, t up the slope
  function Q(a, b, c, d, u, t) { return K.lerp(K.lerp(a, b, u), K.lerp(d, c, u), t); }
  function quadAt(a, b, c, d, u0, u1, t0, t1, dz) { var o = function (p) { return [p[0], p[1], p[2] + (dz || 0)]; }; return [o(Q(a, b, c, d, u0, t0)), o(Q(a, b, c, d, u1, t0)), o(Q(a, b, c, d, u1, t1)), o(Q(a, b, c, d, u0, t1))]; }
  // a shingled roof plane with courses and staggered tab cuts
  function shingles(a, b, c, d, courses, tabs, col, dz) {
    var s = K.poly([a, b, c, d].map(function (p) { return [p[0], p[1], p[2] + (dz || 0)]; }), col || "#5A5F6A");
    for (var i = 0; i < courses; i++) {
      var t0 = i / courses, t1 = (i + 1) / courses;
      s += K.line(Q(a, b, c, d, 0, t1).map(function (v, k) { return k === 2 ? v + (dz || 0) : v; }), Q(a, b, c, d, 1, t1).map(function (v, k) { return k === 2 ? v + (dz || 0) : v; }), "#2B2E35", 1.1);
      for (var j = 1; j < tabs; j++) { var u = (j + (i % 2) * 0.5) / tabs; if (u >= 1) continue; s += K.line(Q(a, b, c, d, u, t0).map(function (v, k) { return k === 2 ? v + (dz || 0) : v; }), Q(a, b, c, d, u, t0 + (t1 - t0) * 0.55).map(function (v, k) { return k === 2 ? v + (dz || 0) : v; }), "#2B2E35", 0.9); }
    }
    return s;
  }
  // standard roof plane used by several pictures: eave at y=9 z=0, top at y=1 z=4
  var A = [0, 9, 0], B = [12, 9, 0], C = [12, 1, 4], D = [0, 1, 4];

  PIC("roof", 0, "Scope", function () {
    K.view(205, 105, 15);
    var w = 10, d = 8, h = 5, r = 0.6, o = 0.6, ez = h - o * r, rz = h + d / 2 * r;
    var rp = function (x, t) { return [x, d + o - (d / 2 + o) * t, ez + (rz - ez) * t]; };
    var s = K.house(w, d, h, r, o);
    s += shingles(rp(-o, 0), rp(w + o, 0), rp(w + o, 1), rp(-o, 1), 7, 9, "#5A5F6A");
    s += K.poly([rp(6, 0.35), rp(7.6, 0.35), rp(7.6, 0.62), rp(6, 0.62)], "#8EC3E6") + K.line(rp(6, 0.35), rp(7.6, 0.62), "#fff", 1.5);
    s += K.box(2, 5.2, 6.1, 1.3, 1.1, 2.8, "#B85C4A") + K.poly([rp(1.9, 0.5), rp(3.4, 0.5), rp(3.4, 0.56), rp(1.9, 0.56)], "#C99A4B");
    s += K.box(-o, d + o, ez - 0.45, w + 2 * o, 0.45, 0.45, "#E7E7E7") + K.box(w + 0.1, d + o, 0, 0.35, 0.35, ez - 0.45, "#E7E7E7");
    s += K.poly([[2, d, 1.2], [3.6, d, 1.2], [3.6, d, 3.2], [2, d, 3.2]], "#CFE6F2") + K.poly([[6, d, 0], [7.4, d, 0], [7.4, d, 3.2], [6, d, 3.2]], "#7A5A3C");
    s += K.lbl(rp(4.5, 0.25), -150, -10, "Roof covering", "roof covering|coverings") + K.lbl([0, d + o, ez - 0.2], -30, 70, "Gutters", "gutter") +
      K.lbl([w + 0.25, d + o + 0.2, 2], 60, 30, "Downspouts", "downspout") + K.lbl(rp(2.6, 0.53), -110, -40, "Flashing", "flashing") + K.lbl(rp(6.8, 0.5), 70, -60, "Skylights", "skylight");
    return K.svg(s, "What the roof inspection covers");
  });

  PIC("roof", 0, "Steep slope vs low slope", function () {
    var s = K.view(0, 0, 1);
    // steep roof (left)
    s += '<rect x="45" y="175" width="160" height="80" fill="#E2C9A8" stroke="#10241F"/>';
    s += '<polygon points="30,180 125,125 220,180 220,186 125,131 30,186" fill="#5A5F6A" stroke="#10241F"/><polyline points="30,188 125,133 220,188" fill="none" stroke="#111" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) s += '<line x1="' + (40 + i * 14) + '" y1="' + (178 - i * 8) + '" x2="' + (46 + i * 14) + '" y2="' + (182 - i * 8) + '" stroke="#2B2E35"/>';
    s += K.arrow([120, 118], [60, 152], "#1B6FB5") + K.arrow([165, 140], [212, 168], "#1B6FB5");
    s += '<path d="M220 186 h-90 v-52" fill="none" stroke="#B7812B" stroke-width="1.6" stroke-dasharray="4 3"/>' + K.txt(170, 200, "12", 12, "#8E5C00", "middle", 700) + K.txt(122, 165, "4+", 12, "#8E5C00", "end", 700);
    s += K.lbl([62, 165], -10, -95, "STEEP SLOPE: 2:12 or more\nsheds water; underlayment\nis the second barrier", "steep");
    // low slope roof (right)
    s += '<rect x="285" y="185" width="160" height="70" fill="#E2C9A8" stroke="#10241F"/>';
    s += '<polygon points="272,176 458,183 458,191 272,184" fill="#2F3236" stroke="#10241F"/>';
    s += K.arrow([300, 168], [440, 173], "#1B6FB5") + '<circle cx="452" cy="196" r="4" fill="#1B6FB5"/>';
    s += K.lbl([365, 180], 20, -100, "LOW SLOPE: 1/4:12 to 2:12\nmembrane is waterproof\nby itself", "low slope");
    s += '<line x1="0" y1="256" x2="480" y2="256" stroke="#6DBE5A" stroke-width="6"/>';
    return K.svg(s, "Steep slope and low slope roofs");
  });

  PIC("roof", 0, "Asbestos cement shingles", function () {
    K.view(150, 60, 17);
    var s = K.poly([A, B, C, D], "#9DA3A8");
    for (var i = 0; i < 6; i++) for (var j = 0; j < 9; j++) {
      var u = (j + (i % 2) * 0.5) / 9, t = (i + 0.5) / 6; if (u > 0.97) continue;
      var du = 0.5 / 9, dt = 0.5 / 6;
      s += K.poly([Q(A, B, C, D, u, t - dt), Q(A, B, C, D, u + du, t), Q(A, B, C, D, u, t + dt), Q(A, B, C, D, u - du < 0 ? 0 : u - du, t)], i === 2 && j === 4 ? "#C4BDB0" : "#D3CDC1");
    }
    var c0 = Q(A, B, C, D, 4 / 9 + 0.03, 2.5 / 6 - 0.06), c1 = Q(A, B, C, D, 4 / 9 - 0.02, 2.5 / 6 + 0.05);
    s += K.line(c0, c1, "#B1342A", 2.4) + K.bad(Q(A, B, C, D, 4 / 9 + 0.06, 2.5 / 6 + 0.02));
    s += K.lbl(Q(A, B, C, D, 0.15, 0.85), -60, -45, "Rigid squares or polygons", "rigid|polygons") +
      K.lbl(Q(A, B, C, D, 4 / 9, 2.5 / 6), 140, -40, "Crack: report it\n(possible friable asbestos)", "crack|friable") +
      K.lbl(Q(A, B, C, D, 0.8, 0.2), 60, 40, "1910s–1950s; life 50–75 yrs\nRemoval needs abatement", "popular|50 years|abatement|removal");
    return K.svg(s, "Asbestos cement shingles");
  });

  PIC("roof", 0, "Asphalt (composition) shingles", function () {
    K.view(170, 55, 17);
    var a = [0, 9, 0], b = [11, 9, 0], c = [11, 1, 4], d = [0, 1, 4], s = "";
    for (var x = 0.6; x < 11; x += 2.2) s += K.poly([[x, 9.4, -0.6], [x + 0.35, 9.4, -0.6], [x + 0.35, 1, 3.6], [x, 1, 3.6]], "#C88B4A") + K.poly([[x + 0.35, 9.4, -0.6], [x + 0.35, 1, 3.6], [x + 0.35, 1, 3.0], [x + 0.35, 9.4, -1.2]], "#A86E33");
    s += K.poly(quadAt(a, b, c, d, 0, 0.92, 0, 1, 0), "#D9B47A") + K.rows(...quadAt(a, b, c, d, 0, 0.92, 0, 1, 0), 2, "#B08D55");
    s += K.poly([[0, 9, 0.05], [10.1, 9, 0.05], [10.1, 9.35, -0.45], [0, 9.35, -0.45]], "#B9C0C6");
    s += K.poly(quadAt(a, b, c, d, 0, 0.7, -0.02, 1, 0.12), "#2F3236");
    for (var k = 1; k < 4; k++) s += K.line(Q(a, b, c, d, 0, k / 4), Q(a, b, c, d, 0.7, k / 4).map(function (v, i) { return i === 2 ? v + 0.12 : v; }), "#6A6F75", 1);
    s += shingles(Q(a, b, c, d, 0, -0.02), Q(a, b, c, d, 0.45, -0.02), Q(a, b, c, d, 0.45, 0.8), Q(a, b, c, d, 0, 0.8), 6, 4, "#5A5F6A", 0.25);
    s += K.line(Q(a, b, c, d, 0, 0.73).map(function (v, i) { return i === 2 ? v + 0.25 : v; }), Q(a, b, c, d, 0.45, 0.73).map(function (v, i) { return i === 2 ? v + 0.25 : v; }), "#E8D36A", 2);
    [0.07, 0.17, 0.28, 0.38].forEach(function (u) { var p = K.P.apply(null, Q(a, b, c, d, u, 0.76).map(function (v, i) { return i === 2 ? v + 0.25 : v; })); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#C9CDD2" stroke="#10241F" stroke-width=".8"/>'; });
    s += K.lbl(Q(a, b, c, d, 0.2, 0.35), -120, 70, "Shingles: three-tab ~20 yrs, 200 lb/sq\nlaminated 35+ yrs, 400+ lb/sq", "three-tab|organic|fiberglass|laminated|dimensional");
    s += K.lbl(Q(a, b, c, d, 0.28, 0.76), -60, -40, "Nails: 4 per strip, 3/4\" into deck,\nBELOW the seal strip (yellow)", "nails");
    s += K.lbl(Q(a, b, c, d, 0.6, 0.6), 80, -70, "Underlayment #15 felt, lapped;\ndouble from 2:12 to 4:12", "underlayment");
    s += K.lbl(Q(a, b, c, d, 0.85, 0.5), 70, -10, "Solid sheathing\nmin slope 2:12 (4:12 rec.)", "sheathing|minimum slope");
    s += K.lbl([7, 9.2, -0.2], 60, 40, "Drip edge at eaves:\nunderlayment goes OVER it", "drip edge");
    s += '<g transform="translate(372,218)"><rect x="-6" y="-8" width="104" height="76" rx="6" fill="#fff" stroke="#10241F"/><polygon points="0,0 46,50 92,0 92,62 0,62" fill="#5A5F6A"/><polyline points="0,0 46,50 92,0" fill="none" stroke="#C99A4B" stroke-width="5"/></g>';
    s += K.lbl([418, 262], -40, 25, "Valley: no pipes or vents in it", "valley");
    return K.svg(s, "Asphalt shingle roof, layer by layer");
  });

  PIC("roof", 0, "Repairs and growth", function () {
    K.view(150, 60, 17);
    var s = shingles(A, B, C, D, 7, 7, "#5E636D");
    for (var i = 0; i < 4; i++) s += K.line(Q(A, B, C, D, 0.62 + i * 0.05, 0.95), Q(A, B, C, D, 0.6 + i * 0.05, 0.25), "rgba(20,30,25,.55)", 5);
    [[0.25, 0.55], [0.3, 0.6], [0.22, 0.62], [0.28, 0.5]].forEach(function (q) { var p = K.P.apply(null, Q(A, B, C, D, q[0], q[1])); s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="#4E9A3F" stroke="#24481d"/>'; });
    var pc = K.P.apply(null, Q(A, B, C, D, 0.85, 0.25)); s += '<path d="M' + (pc[0] - 18) + " " + pc[1] + " q8 -14 20 -6 q14 -8 18 6 q-4 12 -20 8 q-14 6 -18 -8z" + '" fill="#141414" stroke="#000"/>';
    s += K.lbl(Q(A, B, C, D, 0.25, 0.55), -40, -70, "Moss: loosens granules → report", "moss");
    s += K.lbl(Q(A, B, C, D, 0.67, 0.6), 60, -70, "Dark streaks = algae: cosmetic", "algae");
    s += K.lbl(Q(A, B, C, D, 0.85, 0.25), 50, 40, "Roofing cement is NOT a repair\n(sunlight breaks it down)", "cement");
    return K.svg(s, "Roof repairs, algae and moss");
  });

  PIC("roof", 0, "Report these", function () {
    K.view(150, 60, 17);
    var s = shingles(A, B, C, D, 7, 7, "#5E636D");
    s += K.poly(quadAt(A, B, C, D, 3 / 7, 4 / 7, 2 / 7, 3 / 7), "#2F3236");
    s += K.poly([Q(A, B, C, D, 0.7, 4 / 7), Q(A, B, C, D, 0.84, 4 / 7), Q(A, B, C, D, 0.84, 4.5 / 7).map(function (v, i) { return i === 2 ? v + 0.5 : v; }), Q(A, B, C, D, 0.7, 4.5 / 7).map(function (v, i) { return i === 2 ? v + 0.5 : v; })], "#4D525B");
    for (var i = 0; i < 26; i++) { var p = K.P.apply(null, Q(A, B, C, D, 0.1 + (i * 37 % 23) / 100, 0.15 + (i * 17 % 19) / 100)); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#B8BCC2"/>'; }
    [0.12, 0.2].forEach(function (u) { var p = K.P.apply(null, Q(A, B, C, D, u, 0.86)); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#C9CDD2" stroke="#10241F"/>'; });
    s += K.poly([[12, 9, 0], [12, 1, 4], [12, 1, 3.6], [12, 9, -0.4]], "#3E424A") + K.rows([12, 9, 0], [12, 1, 4], [12, 1, 3.6], [12, 9, -0.4], 3, "#9AA0A6");
    s += K.lbl(Q(A, B, C, D, 0.18, 0.25), -60, 60, "Granule loss, curling, brittle", "granule|curling|brittle");
    s += K.lbl(Q(A, B, C, D, 0.5, 0.36), -30, 110, "Missing tab (wind, hail, limbs)", "missing|damaged tabs|hail");
    s += K.lbl(Q(A, B, C, D, 0.77, 0.62), 90, -50, "Lifted / curled shingle", "curling|lifted");
    s += K.lbl(Q(A, B, C, D, 0.16, 0.86), -40, -40, "Exposed or backing-out nails", "nails|nailing");
    s += K.lbl([12, 5, 1.6], 70, 20, "3 layers at the edge:\n2 allowed, 3+ = defect", "layers");
    return K.svg(s, "Asphalt shingle defects to report");
  });

  PIC("roof", 1, "Clay and concrete tile", function () {
    K.view(150, 60, 17);
    var s = K.poly([A, B, C, D], "#2F3236");
    for (var i = 0; i < 6; i++) for (var j = 0; j < 9; j++) {
      var u0 = j / 9, u1 = (j + 1) / 9, t0 = i / 6, t1 = (i + 1) / 6 + 0.03, pts = [];
      if (i === 5 && j < 3) continue;
      for (var k = 0; k <= 8; k++) { var u = u0 + (u1 - u0) * k / 8, z = Math.sin(Math.PI * k / 8) * 0.45; pts.push(Q(A, B, C, D, u, t0).map(function (v, m) { return m === 2 ? v + z : v; })); }
      pts.push(Q(A, B, C, D, u1, t1)); pts.push(Q(A, B, C, D, u0, t1));
      s += K.poly(pts, (i + j) % 3 ? "#C8683F" : "#B85A34");
    }
    s += K.poly([[0, 1, 4.2], [12, 1, 4.2], [12, 1.4, 4.75], [0, 1.4, 4.75]], "#A64E2C");
    s += K.lbl(Q(A, B, C, D, 0.5, 0.3), -150, 120, "Spanish (S), Mission or flat tile\nHead lap usually 3\"", "shapes|spanish|mission|head lap");
    s += K.lbl(Q(A, B, C, D, 0.12, 0.93), -60, -40, "Underlayment (#30 felt min.)\nfails long before the tile", "underlayment|100 years|#30");
    s += K.lbl([6, 1.2, 4.5], 120, -40, "Ridge tiles on a 2x4 nailer,\nmortar at the ends", "ridge|nailer|hip");
    s += K.lbl(Q(A, B, C, D, 0.95, 0.4), 60, 30, "Heavy: 600–1,100 lb/sq\n(engineer if framed for shingles)", "heavy|pounds|engineer");
    s += K.lbl(Q(A, B, C, D, 0.02, 0.1), -20, 70, "Fasten all perimeter tiles\nMin slope 2 1/2:12", "fastened|perimeter|slope");
    return K.svg(s, "Clay and concrete tile roof");
  });

  PIC("roof", 1, "Fiber cement shingles", function () {
    K.view(150, 60, 17);
    var s = shingles(A, B, C, D, 8, 6, "#8E9399");
    s += K.poly([Q(A, B, C, D, 0.5, 3 / 8), Q(A, B, C, D, 0.67, 3 / 8), Q(A, B, C, D, 0.67, 3.5 / 8).map(function (v, i) { return i === 2 ? v + 0.35 : v; }), Q(A, B, C, D, 0.5, 3.5 / 8).map(function (v, i) { return i === 2 ? v + 0.35 : v; })], "#A5AAB0");
    s += K.line(Q(A, B, C, D, 0.2, 0.6), Q(A, B, C, D, 0.28, 0.7), "#B1342A", 2);
    s += K.lbl(Q(A, B, C, D, 0.3, 0.2), -80, 70, "About 1/4\" thick, 325–500 lb/sq\n(lighter than tile)", "lighter|thick|pounds");
    s += K.lbl(Q(A, B, C, D, 0.58, 3.4 / 8), 130, -110, "1980s–1990s versions:\ncracking and delamination", "1980s|delamin|crack");
    s += K.lbl(Q(A, B, C, D, 0.85, 0.8), 40, 60, "Life 25 to 45 years", "life|45");
    return K.svg(s, "Fiber cement shingles");
  });

  PIC("roof", 1, "Slate", function () {
    K.view(140, 60, 16);
    var s = shingles(A, B, C, D, 9, 8, "#4B5868");
    s += K.poly([Q(A, B, C, D, 0.62, 4 / 9), Q(A, B, C, D, 0.75, 4 / 9), Q(A, B, C, D, 0.75, 5 / 9), Q(A, B, C, D, 0.62, 5 / 9)], "#3A4553") + K.line(Q(A, B, C, D, 0.64, 4.2 / 9), Q(A, B, C, D, 0.72, 4.9 / 9), "#B1342A", 2);
    s += '<g transform="translate(360,40)"><rect width="108" height="100" rx="8" fill="#fff" stroke="#10241F"/><rect x="24" y="12" width="60" height="78" fill="#4B5868" stroke="#10241F"/><circle cx="38" cy="40" r="4" fill="#B87333" stroke="#10241F"/><circle cx="70" cy="40" r="4" fill="#B87333" stroke="#10241F"/></g>';
    s += K.lbl([414, 80], -10, 90, "2 copper nails per slate,\nset flush, not tight", "nails|copper|flush");
    s += K.lbl(Q(A, B, C, D, 0.2, 0.3), -90, 80, "Min slope 4:12\n700–1,000 lb/sq (thick: up to 8,000)", "slope|heavy|pounds|4:12");
    s += K.lbl(Q(A, B, C, D, 0.3, 0.85), -60, -45, "Quarried stone ~1/4\"; soft 20–40 yrs,\nhard 200+ yrs", "quarried|stone|life|soft|hard");
    s += K.lbl(Q(A, B, C, D, 0.68, 4.5 / 9), 30, 90, "Cracked/slipped: replace,\nnever cement. Closed valleys 8:12+", "report|slipped|cracked|valley|cement");
    return K.svg(s, "Slate roof");
  });

  PIC("roof", 2, "Metal: shingle or panel", function () {
    K.view(150, 60, 17);
    var s = K.poly([A, B, C, D], "#7E9AA8");
    for (var j = 1; j < 8; j++) { var u = j / 8; s += K.poly([Q(A, B, C, D, u - 0.008, 0), Q(A, B, C, D, u + 0.008, 0), Q(A, B, C, D, u + 0.008, 1).map(function (v, i) { return i === 2 ? v + 0.35 : v; }), Q(A, B, C, D, u - 0.008, 1).map(function (v, i) { return i === 2 ? v + 0.35 : v; })], "#B9CCD5"); s += K.line(Q(A, B, C, D, u, 0).map(function (v, i) { return i === 2 ? v + 0.35 : v; }), Q(A, B, C, D, u, 1).map(function (v, i) { return i === 2 ? v + 0.35 : v; }), "#E6EEF2", 1.4); }
    for (var k = 0; k < 4; k++) { var p = K.P.apply(null, Q(A, B, C, D, 0.32 + k * 0.012, 0.45 + k * 0.04)); s += '<path d="M' + (p[0] - 14) + " " + p[1] + " q7 -6 14 0 t14 0" + '" stroke="#E6EEF2" fill="none" stroke-width="1.5"/>'; }
    var r = K.P.apply(null, Q(A, B, C, D, 0.85, 0.3)); s += '<circle cx="' + r[0] + '" cy="' + r[1] + '" r="12" fill="#B4552F" opacity=".75"/>';
    s += K.lbl(Q(A, B, C, D, 0.5, 0.95), 0, -40, "Standing seam panel: min 1/4:12  ·  panel = 3 sq ft or more", "standing seam|panel|3 square feet|square feet");
    s += K.lbl(Q(A, B, C, D, 0.35, 0.5), -150, -40, "Oil-canning (rippling),\nopen seams, loose screws: report", "report|oil|seams|screws");
    s += K.lbl(Q(A, B, C, D, 0.85, 0.3), 30, -20, "Rust, worn coating;\nfasteners must match the metal", "rust|coating|fasteners|galvanized|match");
    s += K.lbl(Q(A, B, C, D, 0.05, 0.05), -10, 80, "~100 lb/sq, 50+ yrs. May cover an old roof;\nno underlayment → condensation drips", "light|50 years|underlayment|condensation|old roof");
    return K.svg(s, "Standing seam metal roof");
  });

  PIC("roof", 2, "Wood shingles and shakes", function () {
    K.view(150, 60, 17);
    var s = "";
    for (var x = 0.6; x < 12; x += 2.4) s += K.poly([[x, 9.3, -0.6], [x + 0.35, 9.3, -0.6], [x + 0.35, 1, 3.4], [x, 1, 3.4]], "#A86E33");
    for (var b = 0; b < 8; b++) { var t0 = b / 8, t1 = t0 + 0.06; s += K.poly(quadAt(A, B, C, D, 0.62, 1, t0, t1), "#C99A5E"); }
    for (var i = 0; i < 7; i++) for (var j = 0; j < 7; j++) {
      var u0 = (j + (i % 2) * 0.45) / 7 * 0.6, u1 = u0 + 0.6 / 7 - 0.012; if (u1 > 0.6) u1 = 0.6; if (u0 >= u1) continue;
      s += K.poly(quadAt(A, B, C, D, u0, u1, i / 7, (i + 1) / 7 + 0.04, 0.15), j % 2 ? "#B98A55" : "#A97C4A");
    }
    [[0.13, 0.45], [0.2, 0.45]].forEach(function (q) { var p = K.P.apply(null, Q(A, B, C, D, q[0], q[1]).map(function (v, i) { return i === 2 ? v + 0.15 : v; })); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#C9CDD2" stroke="#10241F" stroke-width=".8"/>'; });
    s += K.lbl(Q(A, B, C, D, 0.8, 0.35), 60, -10, "Spaced sheathing (1x4s):\nwood dries from both sides", "spaced|sheathing");
    s += K.lbl(Q(A, B, C, D, 0.16, 0.45), -120, 70, "2 nails each, 3/4\" from edges;\ngaps 1/4–3/8\" (shakes 3/8–5/8)", "nails|gaps|offset");
    s += K.lbl(Q(A, B, C, D, 0.3, 0.85), -60, -45, "Sawn = shingle (smooth); split = shake\n(shakes need felt between courses)", "shakes|sawn|split|interlayment|cedar");
    s += K.lbl(Q(A, B, C, D, 0.45, 0.2), 60, 95, "Min slope 3:12; exposure 5–7 1/2\"\nmoss → report", "slope|exposure|moss|report");
    return K.svg(s, "Wood shingles on spaced sheathing");
  });

  function iceProfile(fix) {
    var s = '<rect x="0" y="236" width="480" height="64" fill="#EAF4F8"/>';
    s += '<rect x="80" y="150" width="230" height="86" fill="#FBF6EC" stroke="#10241F"/><rect x="300" y="150" width="12" height="86" fill="#E2C9A8" stroke="#10241F"/>';
    s += '<polygon points="70,40 450,182 450,192 70,52" fill="#5A5F6A" stroke="#10241F"/><line x1="80" y1="150" x2="312" y2="150" stroke="#10241F" stroke-width="3"/>';
    s += '<polygon points="70,30 300,116 300,126 70,40" fill="#fff" stroke="#AFC6D3"/>';
    if (!fix) {
      s += '<polygon points="300,116 395,152 395,164 300,128" fill="#BFE0F5" opacity=".9"/><polygon points="395,150 440,167 440,192 395,178" fill="#D4ECFA" stroke="#8DBBD8"/>';
      for (var i = 0; i < 4; i++) s += '<polygon points="' + (405 + i * 10) + "," + (182 + i * 4) + " " + (409 + i * 10) + "," + (182 + i * 4) + " " + (407 + i * 10) + "," + (202 + i * 4) + '" fill="#D4ECFA" stroke="#8DBBD8"/>';
      [[150, 140], [200, 140], [250, 140]].forEach(function (p) { s += '<path d="M' + p[0] + " " + p[1] + " q-8 -14 0 -28 q8 -14 0 -26" + '" stroke="#D9573C" stroke-width="3" fill="none"/>'; });
      s += K.arrow([360, 150], [312, 175], "#1B6FB5");
      s += '<rect x="312" y="196" width="0" height="0"/><path d="M296 160 q2 20 -6 40" stroke="#1B6FB5" stroke-width="2" stroke-dasharray="3 3" fill="none"/>';
      s += K.lbl([200, 112], -60, -75, "Heat leaks into the attic,\nwarms the roof, melts snow", "heat|warms|melts");
      s += K.lbl([418, 170], 0, -90, "Water refreezes at the cold eave\n(outside the heated walls)", "cold eaves|freezes|runs");
      s += K.lbl([340, 150], -20, 105, "Ice dam: meltwater backs up under\nthe shingles, into walls and ceilings", "block of ice|backs up|repeated");
      s += K.lbl([420, 200], 0, 60, "Signs: icicles, stains near\noutside walls", "signs|icicles|stains");
    } else {
      s += '<polygon points="300,116 450,172 450,182 300,126" fill="#F28B30" opacity=".85"/>';
      for (var j = 0; j < 9; j++) s += '<rect x="' + (90 + j * 23) + '" y="128" width="20" height="21" rx="6" fill="#F2C7A5" stroke="#C9926A"/>';
      s += K.ok([140, 156]) + '<rect x="132" y="146" width="16" height="4" fill="#fff" stroke="#10241F"/>';
      s += K.arrow([430, 200], [380, 165], "#1B6FB5") + K.arrow([180, 100], [110, 70], "#1B6FB5");
      s += '<path d="M440 190 l6 4 l-6 4 l6 4 l-6 4" stroke="#B1342A" stroke-width="2.5" fill="none"/>' + K.bad([458, 206]);
      s += '<line x1="260" y1="210" x2="312" y2="210" stroke="#8E5C00" stroke-width="1.5"/>' + K.txt(286, 225, "2 ft", 11, "#8E5C00", "middle", 700);
      s += K.lbl([140, 156], -40, 85, "BEST FIX: seal air leaks into the\nattic (lights, ducts, chases)", "air leaks|seal|recessed");
      s += K.lbl([200, 138], 0, -105, "More insulation + attic ventilation\nhelp, but less than air sealing", "insulation|ventilation");
      s += K.lbl([360, 148], 30, -80, "Ice barrier: eave to 2 ft\ninside the wall line", "ice barrier|peel");
      s += K.lbl([450, 200], -20, 70, "Heat cables: symptom only,\nreport and disclaim", "heat cables|cables");
    }
    return s;
  }
  PIC("roof", 3, "", function () { return K.svg(iceProfile(false), "How an ice dam forms"); });
  PIC("roof", 3, "What fixes it", function () { return K.svg(iceProfile(true), "How to prevent ice dams"); });

  function lowRoof(extra) {
    K.view(200, 80, 16);
    var s = K.box(0, 0, 0, 14, 9, 4, "#E2C9A8") + K.poly([[0, 0, 4.05], [14, 0, 4.05], [14, 9, 4.05], [0, 9, 4.05]], "#3A3F45");
    return s + (extra || "");
  }
  PIC("roof", 4, "Basics", function () {
    var s = lowRoof();
    var p = K.P(7, 4, 4.05); s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="46" ry="17" fill="#8C7A5A" opacity=".8"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="38" ry="13" fill="#6FB0E0"/>';
    s += K.arrow(K.P(3, 2, 4.1), K.P(11, 7.4, 4.1), "#1B6FB5");
    var dr = K.P(13, 8.2, 4.05); s += '<ellipse cx="' + dr[0] + '" cy="' + dr[1] + '" rx="7" ry="4" fill="#111"/>';
    s += K.lbl([p[0], p[1]], -140, -50, "Ponding: water or stains that stayed\nmore than 48 hours → report", "ponding|48");
    s += K.lbl(dr, 40, 40, "Never 'flat': must slope to drains", "flat|slope to drains|waterproof");
    return K.svg(s, "Low slope roof with ponding");
  });
  PIC("roof", 4, "Where low slope roofs leak", function () {
    var s = lowRoof();
    s += K.box(0, -1.2, 4.05, 14, 1.2, 1.6, "#D8C3A4") + K.poly([[0, 0, 4.05], [14, 0, 4.05], [14, 0, 4.9], [0, 0, 4.9]], "#B9C0C6");
    s += K.box(9, 4.5, 4.05, 0.5, 0.5, 1.4, "#D4D7DB");
    s += K.box(2, 4, 4.05, 0.6, 2.6, 0.6, "#A86E33") + K.box(1.8, 4.2, 4.65, 2.6, 2.2, 1.6, "#C9CDD2");
    s += K.box(10.5, 6, 4.05, 2.8, 2.4, 0.7, "#B9C0C6") + K.box(10.7, 6.2, 4.75, 2.4, 2, 1.4, "#DCDFE3");
    s += K.bad(K.P(2.6, 6.6, 5)) + K.ok(K.P(13.3, 8.4, 5.4));
    s += K.lbl([9.25, 5, 5.45], 60, -60, "Penetrations: pipes, vents, drains", "penetration|vents|pipes");
    s += K.lbl([5, 0, 4.6], -60, -60, "Wall/parapet: base flashing +\ncounterflashing", "parapet|base flashing|counterflashing|walls");
    s += K.lbl([2.6, 6.6, 4.6], -120, 60, "Equipment on wood blocks (dunnage):\nwears holes, holds water", "dunnage|wood blocks|equipment");
    s += K.lbl([12, 8.4, 4.8], 60, 50, "Correct: raised, flashed curb", "curb");
    s += K.lbl([14, 0, 4.9], 50, -10, "Transitions from steep roofs", "transition|steep");
    return K.svg(s, "Where low slope roofs leak");
  });
  function layers(list, s0) {
    K.view(160, 60, 16);
    var s = s0 || "", z = 0;
    list.forEach(function (L, i) { var x0 = i * 1.6; s += K.box(x0, 0, z, 14 - x0, 9, L[1], L[0]); z += L[1]; });
    return s;
  }
  PIC("roof", 4, "Built-up roof (BUR, tar and gravel)", function () {
    var s = layers([["#D9B47A", 0.5], ["#6B5B45", 0.15], ["#1E1E1E", 0.12], ["#6B5B45", 0.15], ["#1E1E1E", 0.12], ["#6B5B45", 0.15], ["#1E1E1E", 0.15]]);
    for (var i = 0; i < 120; i++) { var p = K.P(10 + (i * 7 % 40) / 10, (i * 13 % 88) / 10, 1.34); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#BDB6A6"/>'; }
    s += K.poly([[14, 0, 1.4], [14, 9, 1.4], [14.5, 9, 0.4], [14.5, 0, 0.4]], "#B9C0C6");
    s += K.lbl([1, 9, 0.3], -40, 60, "Roof deck", "deck");
    s += K.lbl([5, 9, 0.9], -80, 90, "Layers of felt + hot bitumen\n(1960s–70s may contain asbestos)", "layers|felt|bitumen|asbestos|1880");
    s += K.lbl([11.5, 4, 1.36], 30, -80, "Gravel surface", "gravel");
    s += K.lbl([14.3, 5, 0.9], 70, 0, "Gravel stop edge", "gravel stop|edge");
    s += K.lbl([8, 2, 1.36], -10, -70, "Min 1/4:12; life 10–40 yrs. Report deep\nalligatoring, blisters, wrinkles, ponding", "slope|life|report|alligator|blister");
    return K.svg(s, "Built-up roof layers");
  });
  PIC("roof", 4, "Mineral-surfaced roll roofing", function () {
    K.view(150, 70, 16);
    var s = K.poly([[0, 0, 0], [14, 0, 0], [14, 10, 0], [0, 10, 0]], "#D9B47A") + K.poly([[0, 0, 0.05], [14, 0, 0.05], [14, 10, 0.05], [0, 10, 0.05]], "#2F3236", ' opacity=".9"');
    for (var r = 0; r < 3; r++) s += K.poly([[0, 7 - r * 3, 0.1 + r * 0.03], [14, 7 - r * 3, 0.1 + r * 0.03], [14, 10 - r * 3 + 0.3, 0.1 + r * 0.03], [0, 10 - r * 3 + 0.3, 0.1 + r * 0.03]], ["#7D7A74", "#86837C", "#8F8C85"][r]);
    var c = K.P(14, 1.5, 0.6); s += '<ellipse cx="' + (c[0] + 6) + '" cy="' + c[1] + '" rx="10" ry="26" fill="#6E6B64" stroke="#10241F"/>';
    s += K.lbl([6, 7.15, 0.1], -120, 60, "Laps 2\" sealed with lap cement;\nend laps 6\"", "laps");
    s += K.lbl([14, 1.5, 0.6], 40, -40, "36\" × 36 ft roll = 1 square (#90)", "36 inch|rolls|square|#90");
    s += K.lbl([2, 2, 0.1], -40, -50, "#15 felt under; min slope 1:12", "#15|felt under|slope");
    s += K.lbl([10, 9, 0.1], 40, 60, "Life ≤ 10 yrs: not recommended for houses", "life|not recommended");
    return K.svg(s, "Roll roofing laps");
  });
  PIC("roof", 4, "Modified bitumen", function () {
    K.view(150, 70, 16);
    var s = K.poly([[0, 0, 0], [14, 0, 0], [14, 10, 0], [0, 10, 0]], "#D9B47A");
    for (var r = 0; r < 3; r++) s += K.poly([[0, 6.4 - r * 3.2, 0.1 + r * 0.04], [14, 6.4 - r * 3.2, 0.1 + r * 0.04], [14, 10 - r * 3.2, 0.1 + r * 0.04], [0, 10 - r * 3.2, 0.1 + r * 0.04]], ["#7E7C78", "#888680", "#929089"][r]);
    var p = K.P(8, 5, 0.3); s += '<rect x="' + (p[0] - 22) + '" y="' + (p[1] - 13) + '" width="44" height="26" rx="10" fill="#A3A099" stroke="#10241F" transform="skewX(-20)"/>';
    s += K.lbl([5, 6.4, 0.15], -120, 60, "Sheets ~39\" wide; side laps 3\",\nend laps 6\", heat or adhesive", "39 inches|laps|wide|thicker");
    s += K.lbl(p, 80, -60, "Patch: rounded corners,\nat least 16\"", "patch");
    s += K.lbl([2, 1, 0.2], -30, -50, "Asphalt membrane, granule surface;\n12–20 yrs; min slope 1/4:12", "asphalt|life|slope|granule");
    return K.svg(s, "Modified bitumen sheets");
  });
  PIC("roof", 4, "Spray polyurethane foam", function () {
    var s = '<rect x="40" y="190" width="300" height="30" fill="#D9B47A" stroke="#10241F"/><path d="M40 190 V140 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V190z" fill="#F2D27A" stroke="#10241F"/><path d="M40 140 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="5"/>';
    s += '<line x1="355" y1="140" x2="355" y2="190" stroke="#8E5C00" stroke-width="1.5"/>' + K.txt(362, 170, "1\"–4\"", 12, "#8E5C00", "start", 700);
    s += '<g transform="translate(60,40)"><rect width="80" height="56" rx="6" fill="#EDEDED" stroke="#10241F"/>' + Array.from({ length: 30 }, function (_, i) { return '<circle cx="' + (8 + (i * 13 % 66)) + '" cy="' + (8 + (i * 7 % 42)) + '" r="3" fill="#D9D9D9"/>'; }).join("") + "</g>";
    s += '<g transform="translate(250,40)"><rect width="80" height="56" rx="6" fill="#EDEDED" stroke="#10241F"/><path d="M4 12 l10 8 l-6 10 l12 6 l-8 12 M30 6 l8 14 l-10 8 l14 12 M54 8 l8 12 l-10 10 l14 14" stroke="#8C8C8C" stroke-width="4" fill="none"/></g>';
    s += K.ok([150, 50]) + K.bad([340, 50]);
    s += K.lbl([100, 96], -30, 25, "Orange peel: OK", "orange peel|surface");
    s += K.lbl([290, 96], 30, 25, "Tree bark texture: improper", "tree bark|improper");
    s += K.lbl([200, 142], 120, -95, "UV coating within 3 days,\nrenewed about every 15 yrs", "coating|uv|15 years");
    s += K.lbl([120, 170], -60, 95, "Foam insulates (real R-value);\nmin 1/4:12; ~30 yr life", "insulates|r-value|slope|1970s");
    return K.svg(s, "Spray foam roof cross-section");
  });
  PIC("roof", 4, "EPDM (rubber)", function () {
    K.view(150, 70, 16);
    var s = K.poly([[0, 0, 0], [14, 0, 0], [14, 10, 0], [0, 10, 0]], "#1F2226") + K.poly([[0, 5, 0.08], [14, 5, 0.08], [14, 10, 0.08], [0, 10, 0.08]], "#2A2E33");
    s += K.line([0, 5.3, 0.1], [14, 5.3, 0.1], "#5A5F66", 1.2);
    var p = K.P(4, 2.4, 0.1); s += '<rect x="' + (p[0] - 18) + '" y="' + (p[1] - 11) + '" width="36" height="22" rx="9" fill="#3A3F45" stroke="#888" transform="skewX(-20)"/>';
    s += K.lbl([7, 5.1, 0.1], 120, -70, "Lap seams about 3\"", "laps|seam");
    s += K.lbl(p, -120, -40, "Patch: rounded corners, 8\" each way\n(or tape at least 6\")", "patch|tape");
    s += K.lbl([12, 8, 0.1], 40, 50, "45 or 60 mil rubber, ~30 yrs;\nmin slope 1/4:12", "mil|rubber|slope|1970s|life");
    return K.svg(s, "EPDM rubber roof");
  });

  PIC("roof", 5, "Gutters", function () {
    K.view(170, 95, 12);
    var s = K.box(0, 0, 0, 13, 6, 7, "#E2C9A8");
    s += K.poly([[-0.5, 6.6, 7], [13.5, 6.6, 7], [13.5, 2, 10], [-0.5, 2, 10]], "#5A5F6A");
    s += K.box(-0.5, 6.6, 6.4, 14, 0.7, 0.6, "#E7E7E7");
    for (var i = 0; i < 5; i++) { var p = K.P(1 + i * 3, 6.95, 7.02); s += '<path d="M' + (p[0] - 5) + " " + p[1] + " l5 -3 l6 2" + '" stroke="#7B5B2A" stroke-width="3" fill="none"/>'; }
    s += K.box(12.6, 6.6, 0.4, 0.5, 0.5, 6.0, "#E7E7E7") + K.box(12.6, 7.1, 0, 0.5, 4.6, 0.4, "#E7E7E7") + K.box(12.2, 11.7, -0.05, 1.3, 1.4, 0.2, "#B9B4AA");
    s += K.arrow(K.P(1, 7.3, 7.3), K.P(10, 7.3, 7.0), "#1B6FB5");
    s += K.line([12.85, 7.1, -0.1], [12.85, 11.7, -0.1], "#8E5C00", 1.2) + K.txt(K.P(14.2, 9.4, 0)[0], K.P(14.2, 9.4, 0)[1], "5 ft min", 11, "#8E5C00", "start", 700);
    s += K.lbl([5, 6.9, 6.7], -90, 60, "K gutter 5\" or 6\" (half-round also);\naluminum, steel, copper, vinyl", "styles|k gutters|half-round|5 inch|aluminum");
    s += K.lbl([6, 7.3, 7.2], 90, -50, "Slope 1/16\" per foot toward the downspout", "slope|1/16|reverse");
    s += K.lbl([12.85, 6.85, 4], 70, -40, "Downspout 2x3 or 3x4", "downspout|2x3");
    s += K.lbl([12.85, 12.4, 0], -60, 40, "Discharge 5 ft from foundation\n(extension or splash block)", "discharge|5 feet|splash|extension|dry soil|foundation");
    s += K.lbl([4, 6.95, 7.02], -110, -60, "Hangers (or spike & ferrule)", "spike|hangers|attached");
    return K.svg(s, "Gutters and downspouts");
  });
  PIC("roof", 5, "Low slope drainage", function () {
    K.view(200, 80, 16);
    var s = K.box(0, 0, 0, 14, 9, 4, "#E2C9A8") + K.poly([[0, 0, 4.05], [14, 0, 4.05], [14, 9, 4.05], [0, 9, 4.05]], "#3A3F45");
    s += K.box(14, 0, 4.05, 0.6, 9, 1.4, "#D8C3A4") + K.box(0, 9, 4.05, 14.6, 0.6, 1.4, "#D8C3A4");
    s += K.poly([[14.6, 3, 4.1], [14.6, 4.4, 4.1], [14.6, 4.4, 4.7], [14.6, 3, 4.7]], "#222") + K.poly([[14.6, 6, 4.4], [14.6, 7.4, 4.4], [14.6, 7.4, 5], [14.6, 6, 5]], "#222");
    var d = K.P(6, 5, 4.06); s += '<ellipse cx="' + d[0] + '" cy="' + d[1] + '" rx="10" ry="5" fill="#111"/><path d="M' + (d[0] - 6) + " " + (d[1] - 2) + " h12 M" + (d[0] - 5) + " " + (d[1] + 2) + ' h10" stroke="#aaa"/>';
    s += K.lbl([14.6, 3.7, 4.4], 50, 40, "Scupper: leaks often, look below", "scupper");
    s += K.lbl([14.6, 6.7, 4.7], 60, -40, "Secondary (overflow) scupper:\nas big, 2\" higher", "secondary|overflow|2 inches");
    s += K.lbl(d, -120, -60, "Internal drain with strainer", "internal drains|drain|screens|strainer");
    s += K.lbl([3, 2, 4.06], -40, 80, "Report: ponding over 48 h, missing\nscreens or flashing, blocked drains", "report|ponding");
    return K.svg(s, "Low slope roof drainage");
  });

  function slopePlane() { K.view(150, 60, 17); return shingles(A, B, C, D, 7, 7, "#5E636D"); }
  PIC("roof", 6, "Penetrations", function () {
    var s = slopePlane();
    var b = Q(A, B, C, D, 0.25, 0.5); s += K.poly([K.lerp(b, Q(A, B, C, D, 0.18, 0.4), 1), Q(A, B, C, D, 0.32, 0.4), Q(A, B, C, D, 0.32, 0.6), Q(A, B, C, D, 0.18, 0.6)], "#8D8F94") + K.box(b[0] - 0.4, b[1] - 0.3, b[2], 0.7, 0.7, 1.4, "#3E4248") + K.box(b[0] - 0.35, b[1] - 0.25, b[2] + 1.4, 0.6, 0.6, 0.6, "#E7E7E7");
    var v = Q(A, B, C, D, 0.6, 0.5); s += K.poly([Q(A, B, C, D, 0.53, 0.4), Q(A, B, C, D, 0.67, 0.4), Q(A, B, C, D, 0.67, 0.6), Q(A, B, C, D, 0.53, 0.6)], "#B9C0C6") + K.box(v[0] - 0.4, v[1] - 0.4, v[2] + 0.2, 0.8, 0.8, 0.35, "#9AA0A6") + K.box(v[0] - 0.3, v[1] - 0.3, v[2], 0.6, 0.6, 2.6, "#C9CDD2") + K.box(v[0] - 0.6, v[1] - 0.6, v[2] + 2.6, 1.2, 1.2, 0.4, "#6B7076");
    var e = Q(A, B, C, D, 0.88, 0.45); s += K.box(e[0] - 0.6, e[1] - 0.6, e[2], 1.2, 1.2, 0.7, "#8D8F94");
    s += K.lbl(Q(A, B, C, D, 0.25, 0.42), -110, 70, "Plumbing vent boot: neoprene/plastic\n10–20 yrs, lead 30+; must fit the slope", "plumbing|boot|neoprene|lead");
    s += K.lbl([v[0] - 0.4, v[1] - 0.4, v[2] + 0.4], -60, -60, "Appliance vent: matching boot\n+ storm collar above it", "appliance|storm collar|galvanized|stainless");
    s += K.lbl([e[0], e[1], e[2] + 0.7], 70, -30, "Exhaust duct: roof jack + cap", "exhaust|roof jack|cap");
    return K.svg(s, "Roof penetrations");
  });
  PIC("roof", 6, "Chimneys", function () {
    var s = slopePlane();
    var c = Q(A, B, C, D, 0.42, 0.45), cw = 3.2;
    s += K.poly([Q(A, B, C, D, 0.42, 0.73).map(function (v, i) { return i === 2 ? v + 0.02 : v; }), Q(A, B, C, D, 0.42 + cw / 12, 0.73), [c[0] + cw / 2, c[1] - 2.2, c[2] + 1.6]], "#7E8086") + K.poly([Q(A, B, C, D, 0.42 + cw / 12, 0.73), Q(A, B, C, D, 0.42 + cw / 12, 0.62), [c[0] + cw / 2, c[1] - 2.2, c[2] + 1.6]], "#9A9CA2");
    s += K.box(c[0], c[1] - 2.2, c[2] - 0.6, cw, 2.2, 4.4, "#B85C4A");
    for (var k = 0; k < 4; k++) s += K.poly([Q(A, B, C, D, 0.42 + cw / 12, 0.45 + k * 0.05), Q(A, B, C, D, 0.42 + cw / 12 + 0.04, 0.45 + k * 0.05), Q(A, B, C, D, 0.42 + cw / 12 + 0.04, 0.49 + k * 0.05).map(function (v, i) { return i === 2 ? v + 0.6 : v; }), Q(A, B, C, D, 0.42 + cw / 12, 0.49 + k * 0.05).map(function (v, i) { return i === 2 ? v + 0.6 : v; })], "#C99A4B");
    s += '<g transform="translate(330,170)"><rect width="140" height="120" rx="8" fill="#fff" stroke="#10241F"/><polygon points="10,105 130,35 130,41 10,111" fill="#5E636D" stroke="#10241F"/><polygon points="58,77 84,62 84,40" fill="#9A9CA2" stroke="#10241F"/><rect x="84" y="18" width="26" height="60" fill="#B85C4A" stroke="#10241F"/>' + K.txt(70, 16, "side view", 10, "#4D635C", "middle") + '</g>';
    s += K.lbl([400, 228], -150, -190, "Cricket (saddle) on the upslope side of a\nchimney wider than 30\" (unless at the ridge)", "cricket|saddle|30 inches");
    s += K.lbl([c[0] + cw, c[1] - 1, c[2] + 0.8], 60, -60, "Brick chimney: flashed like a brick\nsidewall (step + counterflashing)", "brick chimneys|flashed|framed");
    return K.svg(s, "Chimney flashing and cricket");
  });
  function sidewall(bad) {
    K.view(215, 128, 13);
    var a = [2, 10, 0], b = [14, 10, 0], c = [14, 2, 4], d = [2, 2, 4];
    var s = K.poly([[2, 0, 0], [2, 12, 0], [2, 12, 9], [2, 0, 9]], "#E2C9A8") + K.rows([2, 0, 0], [2, 12, 0], [2, 12, 9], [2, 0, 9], 12, "#C9A982", 0.8);
    s += shingles(a, b, c, d, 6, 6, "#5E636D");
    for (var i = 0; i < 6; i++) { var t = i / 6 + 0.04; s += K.poly([Q(a, b, c, d, 0, t), Q(a, b, c, d, 0.06, t), Q(a, b, c, d, 0.06, t + 0.14), Q(a, b, c, d, 0, t + 0.14)].map(function (p) { return [p[0], p[1], p[2] + 0.05]; }), "#C99A4B") + K.poly([Q(a, b, c, d, 0, t), Q(a, b, c, d, 0, t + 0.14), Q(a, b, c, d, 0, t + 0.14).map(function (v, k) { return k === 2 ? v + 0.8 : v; }), Q(a, b, c, d, 0, t).map(function (v, k) { return k === 2 ? v + 0.8 : v; })], "#D9AE62"); }
    s += K.poly([[2, 10, 1.3], [2, 2, 5.3], [2, 2, 5.6], [2, 10, 1.6]], "#9AA0A6");
    s += K.box(2, 10, -0.6, 12, 0.6, 0.5, "#E7E7E7");
    if (!bad) s += K.poly([[2.05, 10, 0.2], [2.05, 11.2, 0.2], [2.05, 11.2, 1.3], [2.05, 10, 1.3]], "#C99A4B") + K.arrow(K.P(2.6, 9.6, 0.6), K.P(5, 10.3, -0.3), "#1B6FB5");
    return { s: s, Q: function (u, t) { return Q(a, b, c, d, u, t); } };
  }
  PIC("roof", 6, "Sidewalls and headwalls", function () {
    var w = sidewall(false), s = w.s;
    s += K.lbl(w.Q(0.03, 0.5), 120, -90, "Step flashing: one piece per course,\n4\" on each leg; upper laps lower 2\"", "step flashing|base flashing|4 inches|lap");
    s += K.lbl([2, 6, 3.45], -90, -60, "Counterflashing over it (in a cut\nmortar groove on brick)", "counterflashing|mortar|brick");
    s += K.lbl([2, 3, 6], -40, -50, "Underlayment & WRB tie in behind", "underlayment|wrb|two parts");
    s += K.lbl(w.Q(0.6, 0.3), 90, 70, "Headwall: apron at least 4\", flat on roof\nStucco/stone: weep screed above roof", "headwall|apron|stucco|weep");
    return K.svg(s, "Sidewall step flashing");
  });
  PIC("roof", 6, "Kickout flashing", function () {
    var w = sidewall(false), s = w.s;
    s += K.lbl([2.05, 10.6, 1], -110, 60, "Kickout: ~4\" × 4\", angled ~120°,\nturns water into the gutter", "kickout|4 inches|120");
    s += K.lbl([2, 11.5, 3], -120, -40, "Missing kickout = reportable at any\nage (water soaks the wall)", "missing|reportable|older");
    return K.svg(s, "Kickout flashing");
  });
  PIC("roof", 6, "Report these", function () {
    var w = sidewall(true), s = w.s;
    s += K.bad([2, 10.8, 0.8]) + K.bad([2, 4, 4.9]) + K.bad(w.Q(0.03, 0.35));
    s += '<path d="M' + K.P(2, 11.4, 0.2)[0] + " " + K.P(2, 11.4, 0.2)[1] + " q-6 30 4 60" + '" stroke="#8C6A3A" stroke-width="7" opacity=".5" fill="none"/>';
    s += K.lbl([2, 10.8, 0.8], -110, 60, "Missing kickout → stained, rotted wall", "kickout|missing");
    s += K.lbl([2, 4, 4.9], -80, -60, "Counterflashing nailed through\nor only caulked on", "counterflashing|caulked|nailed");
    s += K.lbl(w.Q(0.03, 0.35), 110, -70, "Flashing too short, or upper piece\ntucked UNDER the lower one", "too short|tucked|upper");
    return K.svg(s, "Flashing defects to report");
  });

  function skyPlane(extra) { K.view(150, 60, 17); return shingles(A, B, C, D, 7, 7, "#5E636D") + (extra || ""); }
  function skylight(u, t, w, h, curb, glass) {
    var p0 = Q(A, B, C, D, u, t), s = "";
    s += K.box(p0[0], p0[1] - h, p0[2], w, h, curb, "#C99A4B");
    s += K.poly([[p0[0] + 0.15, p0[1] - h + 0.15, p0[2] + curb + 0.05], [p0[0] + w - 0.15, p0[1] - h + 0.15, p0[2] + curb + 0.05], [p0[0] + w - 0.15, p0[1] - 0.15, p0[2] + curb + 0.05], [p0[0] + 0.15, p0[1] - 0.15, p0[2] + curb + 0.05]], glass || "#8EC3E6");
    return s;
  }
  PIC("roof", 7, "What counts as a skylight", function () {
    var s = skyPlane(skylight(0.2, 0.35, 3, 2.4, 0.6));
    var d = K.P.apply(null, Q(A, B, C, D, 0.72, 0.5)); s += '<ellipse cx="' + d[0] + '" cy="' + (d[1] - 6) + '" rx="22" ry="13" fill="#CFE6F2" stroke="#10241F"/><path d="M' + (d[0] - 14) + " " + (d[1] - 2) + " q14 -18 28 0" + '" fill="none" stroke="#fff" stroke-width="3"/>';
    s += '<g transform="translate(330,200)"><rect width="140" height="92" rx="8" fill="#fff" stroke="#10241F"/><rect x="58" y="8" width="24" height="60" fill="#E6EEF2" stroke="#10241F"/><path d="M62 10 v56 M78 10 v56" stroke="#C9CDD2"/><ellipse cx="70" cy="74" rx="22" ry="6" fill="#FFF6C9" stroke="#10241F"/><path d="M70 82 l-12 8 M70 82 l12 8 M70 82 v9" stroke="#E8C64A" stroke-width="2"/></g>';
    s += K.lbl(Q(A, B, C, D, 0.32, 0.42), -110, 90, "Rectangular unit (some open)", "rectangular");
    s += K.lbl([d[0], d[1] - 6], 60, -50, "Tubular: dome + reflective tube\nto a ceiling diffuser", "tubular");
    s += K.lbl(Q(A, B, C, D, 0.5, 0.9), -60, -45, "Skylight = any glazed opening sloped\nmore than 15° from vertical", "15 degrees|glazed|sloped");
    return K.svg(s, "Skylight types");
  });
  PIC("roof", 7, "Glazing", function () {
    var s = "";
    s += '<g transform="translate(40,70)">' + ['#CFE6F2', '#F6E7A8', '#CFE6F2'].map(function (c, i) { return '<polygon points="' + (i * 26) + "," + (i * 14) + " " + (130 + i * 26) + "," + (i * 14) + " " + (160 + i * 26) + "," + (60 + i * 14) + " " + (30 + i * 26) + "," + (60 + i * 14) + '" fill="' + c + '" stroke="#10241F" opacity=".95"/>'; }).join("") + "</g>";
    s += '<g transform="translate(70,190)"><polygon points="0,0 130,0 160,40 30,40" fill="none" stroke="#10241F" stroke-width="1"/>' + Array.from({ length: 9 }, function (_, i) { return '<line x1="' + (i * 16 + 3) + '" y1="2" x2="' + (i * 16 + 33) + '" y2="38" stroke="#6B7076"/>'; }).join("") + "</g>";
    s += '<line x1="330" y1="60" x2="330" y2="270" stroke="#8E5C00" stroke-width="1.5"/>' + K.txt(338, 165, "> 12 ft", 13, "#8E5C00", "start", 700) + '<rect x="300" y="52" width="70" height="10" fill="#8EC3E6" stroke="#10241F"/><circle cx="410" cy="226" r="9" fill="#10241F"/><path d="M410 236 v24 M398 246 h24 M410 260 l-8 12 M410 260 l8 12" stroke="#10241F" stroke-width="3"/>';
    s += K.lbl([120, 110], 20, -85, "Glass must be laminated, tempered,\nwired or heat-strengthened", "laminated|tempered|wired|glass must");
    s += K.lbl([150, 210], 150, 40, "Screen may be required under glass", "screen");
    s += K.lbl([370, 57], 0, 40, "> 12 ft up and > 16 sq ft, no screen:\nmay need evaluation", "12 feet|16 square");
    s += K.lbl([100, 150], -40, 120, "Adds heat, fades furnishings:\nLow-E glass and shades help", "heat|fade|low-e");
    return K.svg(s, "Skylight glazing");
  });
  PIC("roof", 7, "Installation", function () {
    var s = skyPlane(skylight(0.35, 0.35, 3.2, 2.6, 0.7));
    var p0 = Q(A, B, C, D, 0.35, 0.35);
    s += K.poly([[p0[0] - 0.3, p0[1] + 0.05, p0[2] + 0.02], [p0[0] + 3.5, p0[1] + 0.05, p0[2] + 0.02], [p0[0] + 3.5, p0[1] + 0.9, p0[2] - 0.4], [p0[0] - 0.3, p0[1] + 0.9, p0[2] - 0.4]], "#C99A4B");
    s += '<g transform="translate(345,175)"><rect width="128" height="118" rx="8" fill="#fff" stroke="#10241F"/><rect x="14" y="14" width="12" height="90" fill="#C88B4A" stroke="#10241F"/><rect x="26" y="14" width="12" height="90" fill="#C88B4A" stroke="#10241F"/><rect x="90" y="14" width="12" height="90" fill="#C88B4A" stroke="#10241F"/><rect x="102" y="14" width="12" height="90" fill="#C88B4A" stroke="#10241F"/><rect x="42" y="40" width="44" height="40" fill="#8EC3E6" stroke="#10241F"/></g>';
    s += K.lbl([p0[0] + 3.2, p0[1] - 1.3, p0[2] + 0.4], 100, -40, "Curb at least 4\" (required\nunder 3:12)", "curb|4 inches");
    s += K.lbl([p0[0] + 1.6, p0[1] + 0.5, p0[2] - 0.2], -140, 70, "Flash like a chimney: backer upslope,\nstep flashing sides, apron downslope", "flashed|apron|step|backer");
    s += K.lbl([409, 190], -150, -40, "Cut rafters: load moved to doubled\nneighbors (no cut trusses w/o engineer)", "rafters|trusses|doubled|cut");
    s += K.lbl(Q(A, B, C, D, 0.2, 0.85), -40, -45, "Light shaft insulated like an outside wall", "shaft|insulated");
    return K.svg(s, "Skylight installation");
  });
  PIC("roof", 7, "Report these", function () {
    var s = skyPlane(skylight(0.35, 0.35, 3.2, 2.6, 0.7, "#B9C7CF"));
    var p0 = Q(A, B, C, D, 0.35, 0.35);
    [[0.4, 0.62], [0.47, 0.64], [0.55, 0.62], [0.5, 0.6]].forEach(function (q) { var p = K.P.apply(null, Q(A, B, C, D, q[0], q[1])); s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="5" fill="#8A6A3A" stroke="#5a4425"/>'; });
    s += K.bad(K.P(p0[0] + 1.6, p0[1] - 1.3, p0[2] + 0.75));
    s += K.lbl(Q(A, B, C, D, 0.47, 0.63), -60, -60, "Debris piled on the upslope side;\nice dams there in winter", "debris|ice dams|upslope");
    s += K.lbl([p0[0] + 1.6, p0[1] - 1.3, p0[2] + 0.75], 120, -40, "Broken glass, failed seal (fogged),\nleaks", "broken|failed seals|leaks");
    s += K.lbl(Q(A, B, C, D, 0.6, 0.25), 60, 70, "Stains: condensation (kitchens, baths)\ncan look like leaks; uninsulated shaft", "condensation|stains|shaft|cut framing");
    return K.svg(s, "Skylight defects to report");
  });
})();
