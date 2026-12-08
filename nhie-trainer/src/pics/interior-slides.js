// Interior: pictures for single slides. Key: "interior|lesson|Section title|fact number".
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }
  function two(a, b) { return K.card(8, 26, 228, 266, a) + K.card(244, 26, 228, 266, b); }

  PIC("interior", 0, "Report these|1", function () {
    var s = flat();
    s += K.R(20, 20, 440, 14, "#EDE7DB") + K.R(20, 34, 440, 236, "#F7F3EA") + '<ellipse cx="200" cy="40" rx="50" ry="12" fill="#C9B48A" opacity=".8"/>';
    s += K.R(230, 90, 70, 110, "#3E4247", ' rx="8"') + K.R(240, 102, 50, 30, "#BFE0F2") + K.txt(265, 123, "DRY", 12, "#10241F", "middle", 800) + K.line([265, 90], [220, 46], "#3E4247", 3);
    s += K.lbl([200, 46], -80, 80, "Dry stain: still report it", "dry stain") +
      K.lbl([265, 150], 70, 50, "Say the source was not\ndetermined; recommend evaluation", "not determined");
    return K.svg(s, "A dry stain");
  });

  PIC("interior", 1, "Interior doors|2", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(120, 40, 160, 230, "#E6D3B0") + K.poly([[134, 50], [266, 46], [266, 270], [134, 270]], "#C99A5B");
    s += K.poly([[266, 46], [272, 46], [272, 120], [266, 120]], "#F7F3EA") + K.path("M134 260 l130 4", "none", C.red, 2);
    s += K.R(128, 80, 6, 18, "#9AA6B1") + K.R(128, 200, 6, 18, "#9AA6B1") + K.circ(256, 160, 5, "#B9C0C6") + K.bad([300, 160]);
    s += K.lbl([268, 80], 60, -30, "Out of plumb: gap at the top\n(possible movement)", "out of plumb") +
      K.lbl([200, 262], -60, 30, "Rubs at the floor", "rubs") + K.lbl([256, 160], 60, 40, "Won't latch", "will not latch") +
      K.lbl([131, 90], -70, -30, "Loose hinges; warped; damaged", "loose hinges");
    return K.svg(s, "Door defects");
  });

  PIC("interior", 1, "Interior doors|3", function () {
    var s = flat();
    for (var i = 0; i < 6; i++) { var x = 30 + i * 76; s += K.R(x, 90, 56, 140, "#C99A5B") + K.circ(x + 48, 160, 3, "#B9C0C6") + (i % 2 === 0 ? K.ok([x + 28, 70]) : ""); }
    s += K.R(0, 230, 480, 40, "#D8CBB4");
    s += K.lbl([58, 70], 60, 190, "Operate a representative number", "representative");
    return K.svg(s, "Operate a representative number of doors");
  });

  PIC("interior", 1, "Floor coverings|2", function () {
    var s = flat() + two("Laminate", "Engineered wood");
    s += K.R(30, 120, 184, 6, "#EDE7DB") + K.R(30, 126, 184, 8, "#C99A5B") + K.R(30, 134, 184, 26, "#C9B48A") + K.R(30, 166, 184, 6, "#3D6FB5") + K.R(30, 172, 184, 20, C.osb);
    for (var i = 0; i < 5; i++) s += K.R(266, 120 + i * 9, 170, 9, i === 0 ? "#9C6B3C" : i % 2 ? "#D9B47A" : "#C99A5B");
    s += K.R(266, 166, 184, 6, "#3D6FB5") + K.R(266, 172, 184, 20, C.osb) + K.R(452, 100, 14, 100, C.dry);
    s += K.lbl([120, 129], 0, -70, "Photo layer on fiberboard", "photo layer") +
      K.lbl([350, 130], -20, -55, "Real wood plies at 90°,\nreal wood top", "real wood plies") +
      K.lbl([120, 169], 0, 70, "Floats over underlayment;\nacclimate first", "float over") +
      K.lbl([444, 140], -10, 90, "Expansion gap at walls", "expansion gaps");
    return K.svg(s, "Laminate and engineered wood");
  });

  PIC("interior", 1, "Floor coverings|3", function () {
    var s = flat() + two("Linoleum", "Vinyl");
    s += K.R(30, 130, 184, 12, "#C7A96A") + K.R(30, 142, 184, 12, "#A08560");
    for (var x = 34; x < 214; x += 8) s += K.line([x, 142], [x + 4, 154], "#7A6240", 1);
    s += K.R(266, 130, 184, 12, "#C9D6DE") + K.R(266, 142, 184, 6, "#F0F0EE");
    s += K.lbl([120, 136], 0, -70, "Linseed oil; jute backing", "linseed") + K.lbl([358, 136], 0, -70, "Petrochemical", "petrochemical") +
      K.lbl([240, 150], 0, 90, "Both: possible asbestos if before the 1970s", "asbestos");
    return K.svg(s, "Linoleum vs vinyl");
  });

  function winder(cx, cy, R0, R1, a0, a1, n, col) {
    var s = "";
    for (var i = 0; i < n; i++) {
      var p = a0 + (a1 - a0) * i / n, q = a0 + (a1 - a0) * (i + 1) / n;
      s += K.poly([[cx + Math.cos(p) * R0, cy + Math.sin(p) * R0], [cx + Math.cos(p) * R1, cy + Math.sin(p) * R1], [cx + Math.cos(q) * R1, cy + Math.sin(q) * R1], [cx + Math.cos(q) * R0, cy + Math.sin(q) * R0]], i % 2 ? col : K.shade(col, 1.1));
    }
    return s;
  }
  PIC("interior", 2, "Risers and treads|5", function () {
    var s = flat();
    s += K.txt(240, 24, "Winder stair, seen from above", 12, "#10241F", "middle", 700);
    s += winder(120, 260, 10, 220, -1.5708, 0, 3, "#D9B47A");
    s += K.path("M120 260 m0 -70 a70 70 0 0 1 70 70", "none", "#B7812B", 1.4, ' stroke-dasharray="4 3"');
    s += K.lbl([170, 210], 60, -60, "≥ 10\" deep measured 12\"\nfrom the narrow side", "12 inches from the narrow") +
      K.lbl([126, 250], 120, 20, "≥ 6\" anywhere", "6 inches anywhere");
    return K.svg(s, "Winder treads");
  });

  PIC("interior", 2, "Risers and treads|6", function () {
    var s = flat();
    s += K.txt(240, 24, "Spiral stair, seen from above", 12, "#10241F", "middle", 700);
    s += winder(240, 160, 14, 110, 0, 6.0, 12, "#D9B47A") + K.circ(240, 160, 14, "#9AA6B1");
    s += K.dim([254, 160], [350, 160], "26\" wide", 0, -6);
    s += K.lbl([300, 120], 80, -60, "Tread 7 1/2\" at 12\" from the\nnarrow side; riser ≤ 9 1/2\"", "spiral");
    return K.svg(s, "Spiral stair");
  });

  PIC("interior", 2, "Width, headroom and landings|3", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.poly([[40, 270], [240, 270], [240, 253]], "#BFC2C5") + K.poly([[260, 270], [440, 270], [440, 247]], "#BFC2C5");
    s += K.R(230, 150, 30, 103, "#7A5A3C");
    s += K.txt(140, 292, "12", 11, "#8E5C00", "middle", 700) + K.txt(350, 292, "8", 11, "#8E5C00", "middle", 700);
    s += K.lbl([180, 264], -40, -80, "At the egress door: 1 in 12", "1 in 12") + K.lbl([400, 255], 0, -90, "Elsewhere: 1 in 8", "1 in 8");
    return K.svg(s, "Ramp slopes");
  });

  PIC("interior", 3, "Cabinets|3", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(40, 160, 160, 110, "#C99A5B") + K.R(36, 152, 168, 10, "#DCD6CA") + K.R(60, 180, 120, 80, "#E9D8B6");
    s += '<ellipse cx="110" cy="250" rx="40" ry="8" fill="#8E7350" opacity=".6"/>' + K.R(220, 160, 120, 110, "#E9EEF2") + K.R(214, 140, 132, 20, "#3E4247") + K.R(230, 170, 90, 8, "#B9C0C6");
    s += K.R(340, 160, 100, 110, "#C99A5B") + K.R(322, 180, 30, 20, "#B08D55") + K.bad([350, 210]);
    s += K.lbl([110, 250], -20, -150, "Water-damaged sink base", "water-damaged") +
      K.lbl([336, 190], 50, -100, "Drawer hits the range handle", "hit appliances") +
      K.lbl([440, 200], -40, 80, "Loose, not level, wrong fasteners", "wrong fasteners");
    return K.svg(s, "Cabinet defects");
  });

  PIC("interior", 3, "Countertops|1", function () {
    var s = flat();
    s += K.R(20, 140, 440, 18, "#D8C9A8") + K.R(20, 158, 440, 130, "#C99A5B");
    s += K.path("M60 140 q20 -8 40 0 v18 h-40 z", "#B59E74") + K.R(200, 136, 90, 22, "#F4F4F2") + K.line([300, 140], [300, 158], "#10241F", 2) + K.R(440, 120, 20, 20, "#F7F3EA");
    s += K.poly([[460, 140], [480, 140], [480, 158], [460, 158]], "#D8C9A8") + K.bad([470, 180]);
    s += K.lbl([80, 146], -10, -80, "Swollen particleboard under laminate", "swollen") +
      K.lbl([300, 149], 40, -80, "Seam near the sink; peeling", "seams near the sink") +
      K.lbl([470, 150], -60, 90, "Poorly supported overhang", "overhangs");
    return K.svg(s, "Countertop defects");
  });

  PIC("interior", 3, "Smart homes|1", function () {
    var s = flat() + two("Operate normally", "Disclaim");
    s += K.circ(120, 150, 50, "#F4F4F2") + K.txt(120, 158, "72°", 22, "#10241F", "middle", 800) + K.ok([180, 100]);
    s += K.R(320, 110, 80, 80, "#3E4247") + K.circ(360, 150, 20, "#5E6A75") + K.bad([420, 100]);
    s += K.lbl([120, 150], 0, 100, "Thermostat: only by its\nnormal controls", "thermostat") + K.lbl([360, 150], 0, 100, "Smart devices and wiring:\nout of scope", "out of scope");
    return K.svg(s, "Smart devices");
  });

  PIC("interior", 4, "Trim names (so you can say where a defect is)|1", function () {
    var s = flat() + two("Finger-jointed", "Pulling away");
    for (var i = 0; i < 4; i++) s += K.R(30 + i * 46, 130, 46, 40, "#F4F4F2") + K.path("M" + (76 + i * 46) + " 130 l-6 8 l6 8 l-6 8 l6 8 l-6 8", "none", "#9AA6B1", 1);
    s += K.R(266, 50, 12, 220, "#F7F3EA") + K.poly([[290, 230], [450, 238], [450, 262], [290, 254]], "#FFFFFF") + K.path("M278 240 l12 -10", "none", C.red, 2);
    s += K.lbl([120, 150], 0, 90, "Short pieces glued together", "finger-jointed") + K.lbl([300, 244], 40, -100, "Gap at the wall/floor:\ncan point to movement", "pulling away");
    return K.svg(s, "Trim details");
  });

  PIC("interior", 4, "Laminate and engineered wood|2", function () {
    var s = flat();
    s += K.R(20, 170, 440, 26, "#C9B48A") + K.R(20, 140, 440, 30, "#B07E45");
    for (var i = 0; i < 6; i++) s += K.line([60 + i * 70, 150], [80 + i * 70, 190], "#5E6A75", 2.4);
    s += K.path("M180 196 q10 -8 20 0", "#C9B48A", C.red, 2) + K.bad([210, 214]);
    s += K.lbl([150, 165], -40, -80, "Blind nailing / stapling: common\nfor wood floors", "blind nailing") +
      K.lbl([190, 190], 60, 70, "May not suit a particleboard\nsubfloor", "particleboard");
    return K.svg(s, "Nailing wood floors");
  });

  PIC("interior", 4, "Tile and stone|1", function () {
    var s = flat() + two("Repair first: no", "Find and fix the cause");
    s += K.R(30, 120, 184, 14, "#DCD6CA") + K.R(30, 134, 184, 60, C.conc) + K.path("M120 120 l6 14 l-4 20 l6 30", "none", C.red, 2) + K.R(100, 112, 40, 8, "#F2C14E") + K.bad([180, 90]);
    s += K.R(266, 120, 184, 14, "#DCD6CA") + K.R(266, 134, 184, 60, C.conc) + K.path("M356 120 l6 14 l-4 20 l6 30", "none", C.red, 2) + K.R(330, 200, 50, 40, "#5E6A75") + K.ok([420, 90]);
    s += K.lbl([120, 116], 0, 110, "Patching tile alone hides it", "should not be repaired") + K.lbl([356, 220], 0, 50, "Stop the movement first", "cause is found");
    return K.svg(s, "Tile cracked by foundation movement");
  });

  PIC("interior", 4, "Mirrors and cabinets|1", function () {
    var s = flat();
    s += K.txt(240, 24, "Inside corner, seen from above", 12, "#10241F", "middle", 700);
    s += K.R(40, 40, 120, 200, "#C99A5B") + K.R(160, 40, 280, 120, "#C99A5B") + K.R(160, 160, 24, 12, "#E6D3B0");
    s += K.R(40, 240, 120, 8, "#9C6B3C") + K.R(184, 160, 256, 8, "#9C6B3C");
    s += K.lbl([172, 166], 80, 60, "Filler strip: doors and drawers\ndon't hit each other", "filler strip") +
      K.lbl([300, 164], 60, -60, "Face frame (front frame)", "face frame");
    return K.svg(s, "Cabinet face frames and filler strips");
  });
})();
