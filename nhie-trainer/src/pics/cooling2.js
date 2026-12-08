// Cooling, lessons 6-10.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, cond = L.cond, furn = L.furn, RED = L.RED, BLU = L.BLU, CU = L.CU, cards = L.cards;
  function duct(d, w) { return K.path(d, "none", "#10241F", (w || 16) + 2) + K.path(d, "none", "#D9DDE1", w || 16); }
  function flex(d, w) { return K.path(d, "none", "#10241F", (w || 16) + 2) + K.path(d, "none", "#E8E2D4", w || 16) + K.path(d, "none", "#B9AE96", 1, ' stroke-dasharray="2 5"'); }
  K.CL.duct = duct; K.CL.flex = flex;

  // ---- L6 Defects
  PIC("cooling", 6, "Evaporator coil and air handler", function () {
    var s = flat() + K.R(0, 270, 480, 30, "#D8CBB4") + furn(160, 70, { plenum: true });
    s += '<g transform="rotate(-4 200 115)">' + K.R(160, 90, 80, 50, "#C3CAD0") + "</g>" + K.R(150, 200, 16, 40, "#A0522D", ' fill-opacity=".55"');
    s += K.path("M240 108 l14 -4 m-14 14 l14 2", "none", "#7FC4E8", 2) + K.R(164, 118, 12, 8, "#2B2E35");
    s += K.R(330, 100, 100, 40, "#fff", ' rx="6"') + K.txt(380, 125, "coil 4 t / cond 2 t", 10, "#10241F", "middle", 700);
    s += K.path("M240 120 H320", "none", "#fff", 10) + K.path("M240 120 H320", "none", "#9FD3F2", 4);
    s += K.R(40, 90, 80, 40, "#D9DDE1") + K.R(40, 130, 80, 90, "#C3CAD0") + K.bad([80, 80]);
    s += K.lbl([200, 95], -10, -70, "Not level: poor drainage", "not level") + K.lbl([158, 220], -30, 50, "Rust or water: tray leaking", "condensate tray") +
      K.lbl([247, 110], 50, -80, "Air leaks; open holes", "air leaks") + K.lbl([80, 110], -20, 120, "Coil before the furnace", "before the furnace") +
      K.lbl([380, 120], 0, 50, "Coil and condenser > 1/2 ton apart", "half a ton") + K.lbl([290, 120], 40, 120, "Ice on coil or line: turn it off", "ice on the coil");
    return K.svg(s, "Coil and air handler defects");
  });

  PIC("cooling", 6, "Condenser", function () {
    var s = flat() + K.R(0, 0, 160, 300, C.wall, ' stroke-width="0"') + K.soil(160, 250, 320, 50) + K.R(0, 250, 160, 50, C.conc);
    s += '<g transform="rotate(-3 300 200)">' + cond(240, 150, 120, 90) + "</g>" + K.R(250, 240, 100, 14, C.conc) + K.path("M330 254 l10 -6 l8 8", "none", "#10241F", 1.5);
    s += K.R(130, 160, 30, 16, "#9AA6B1") + K.path("M160 168 q30 -10 60 4", "none", "#B9C0C6", 2, ' stroke-dasharray="3 3"');
    s += K.dim([160, 120], [240, 120], "≥ 30\"", 0, -6) + K.dim([300, 140], [300, 60], "48\" above", 8, 0, "start") + K.dim([380, 240], [380, 250], "", 0, 0);
    s += K.path("M262 170 l6 10 l-6 10", "none", "#10241F", 2) + '<ellipse cx="320" cy="250" rx="16" ry="4" fill="#3E3E3E" opacity=".6"/>' + K.path("M380 170 l10 -6 m-10 16 l12 0 m-12 10 l10 6", "none", RED, 2);
    s += K.R(60, 80, 36, 44, "#AEB6BD");
    s += K.lbl([300, 248], -40, 40, "Not level; pad broken", "pad broken") + K.lbl([200, 120], 0, -60, "30\" service side; 48\" above", "30 inches on the service side") +
      K.lbl([370, 245], 60, 30, "Bottom ≥ 3\" above grade", "3 inches above grade") + K.lbl([145, 168], -20, 60, "Dryer exhaust within 3 ft", "dryer exhaust") +
      K.lbl([266, 180], 50, -130, "Fins bent, dirty", "fins bent") + K.lbl([320, 250], 60, -40, "Oil: possible leak", "oil on the base") +
      K.lbl([385, 176], 50, -60, "Unusual noise", "unusual noise") + K.lbl([78, 100], 0, -60, "Breaker over label max", "breaker larger");
    return K.svg(s, "Condenser defects");
  });

  PIC("cooling", 6, "Small units", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Window, wall unit") + K.card(165, 20, 150, 270, "Mini-split") + K.card(322, 20, 150, 270, "Evaporative");
    s += K.R(30, 100, 20, 120, C.wall) + K.R(40, 130, 80, 50, "#D9DDE1") + K.path("M50 128 l-4 -8 m4 60 l-4 8", "none", RED, 2) + K.drops(60, 190, 3);
    s += K.R(190, 80, 100, 30, "#F4F4F2", ' rx="10"') + K.drops(210, 120, 4);
    s += K.R(350, 100, 94, 80, "#C9CED3") + '<ellipse cx="397" cy="182" rx="40" ry="6" fill="#A0522D" opacity=".5"/>';
    s += K.lbl([80, 155], 0, 100, "Poor seal; into a garage", "poor seal") + K.lbl([240, 95], 0, 140, "Loose, low, leaking, dirty", "mini-split") + K.lbl([397, 140], 0, 100, "Rust, pads, leaks, belt", "evaporative cooler");
    return K.svg(s, "Small unit defects");
  });

  // ---- L7 Condensate, line set, thermostats
  PIC("cooling", 7, "Primary condensate drain", function () {
    var s = flat() + K.R(0, 0, 330, 300, "#F7F3EA", ' stroke-width="0"') + K.R(330, 0, 10, 300, C.wall) + K.soil(340, 250, 140, 50);
    s += furn(60, 60) + K.path("M140 120 h14 v16 q0 8 8 8 q8 0 8 -8 v-6 H330 V150", "none", "#F4F4F2", 6) + K.path("M340 150 H380 v20", "none", "#F4F4F2", 6);
    s += K.R(200, 210, 50, 40, "#E8EBEE", ' rx="4"') + K.path("M225 210 V180", "none", "#F4F4F2", 4);
    s += K.R(270, 200, 14, 70, "#F4F4F2") + K.path("M277 160 V200", "none", "#F4F4F2", 4) + K.path("M270 250 h-10 q-6 0 -6 6 v6", "none", "#10241F", 2);
    s += K.lbl([250, 132], 0, -70, "≥ 3/4\" pipe, slope 1/8\"/ft", "3/4 inch") + K.lbl([225, 230], -60, 40, "Pump if gravity won't work", "condensate pump") +
      K.lbl([162, 146], -60, 70, "Trap near the coil", "trap near the coil") + K.lbl([380, 170], 0, -80, "Outside: away, elbow down", "elbow pointing down") +
      K.lbl([277, 230], 40, 40, "Into a drain upstream of a trap", "upstream of a trap");
    return K.svg(s, "Primary condensate drain");
  });

  PIC("cooling", 7, "Auxiliary (backup) system", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F2E6CF", ' stroke-width="0"') + K.R(60, 160, 240, 14, "#C9A15E") + K.R(80, 90, 200, 60, "#D9DDE1") + K.R(70, 148, 220, 14, "#B9C0C6");
    s += K.R(80, 154, 200, 6, "#7FC4E8") + K.path("M290 155 H420 V240", "none", "#F4F4F2", 5) + K.R(400, 240, 60, 50, "#BFE0F2") + K.drops(418, 230, 1);
    s += K.R(250, 100, 20, 30, "#F2C14E") + K.path("M290 120 H360 V140 H290", "none", RED, 2) + K.bad([370, 120]);
    s += K.lbl([180, 120], 0, -80, "Needed where overflow can damage", "overflow could damage") + K.lbl([200, 157], 0, 60, "Pan ≥ 1 1/2\" deep, 3\" wider", "1 1/2 inches deep") +
      K.lbl([260, 115], 40, -60, "Or a water level shutoff switch", "water level shutoff") + K.lbl([430, 238], 0, -100, "Drips where seen: primary blocked", "primary is blocked") +
      K.lbl([330, 130], 20, 60, "Don't join the two drains", "do not join");
    return K.svg(s, "Backup condensate system");
  });

  PIC("cooling", 7, "Refrigerant line set", function () {
    var s = flat() + K.R(0, 0, 300, 300, C.wall, ' stroke-width="0"') + K.soil(300, 250, 180, 50);
    s += K.path("M20 60 H220 Q240 60 240 90 V200 H300", "none", "#10241F", 10) + K.path("M20 60 H140", "none", "#2B2E35", 8) + K.path("M140 60 H220 Q240 60 240 90 V200 H300", "none", CU, 5);
    s += [60, 120].map(function (x) { return K.R(x - 4, 52, 8, 16, "#7D8A96"); }).join("") + K.path("M240 140 l6 6 l-6 6", "none", "#10241F", 2);
    s += K.circ(380, 220, 22, "none", ' stroke="' + CU + '" stroke-width="4"') + K.circ(380, 220, 14, "none", ' stroke="' + CU + '" stroke-width="4"') + K.R(296, 192, 10, 20, "#2B2E35");
    s += K.lbl([60, 60], 0, -40, "Support ~every 8 ft", "every 8 feet") + K.lbl([180, 60], 20, 60, "Suction insulation whole;\nseal the wall hole", "insulation must be whole") +
      K.lbl([380, 220], 0, 60, "Report kinks, ice, coiled excess", "kinks");
    return K.svg(s, "Refrigerant line set");
  });

  PIC("cooling", 7, "Thermostats", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4") + K.R(200, 110, 60, 80, "#F4F4F2", ' rx="8"') + K.circ(230, 150, 18, "#fff");
    s += K.R(330, 180, 80, 60, "#fff") + [0, 1, 2, 3].map(function (i) { return K.line([334, 188 + i * 14], [406, 188 + i * 14], "#7D8A96", 2); }).join("") + K.R(40, 60, 90, 120, "#BFE0F2") + K.bad([140, 60]);
    s += K.path("M230 190 V270", "none", "#9C6B3C", 2) + K.line([210, 200], [250, 200], "#10241F", 1.5);
    s += K.lbl([230, 230], -60, 40, "Low voltage switch (12–24 V)", "low voltage") + K.lbl([370, 210], 0, -110, "Inside hall near a return; not by\nwindows, sun, registers", "inside hallway") +
      K.lbl([230, 200], 60, 20, "Old mercury: must be level", "must be level");
    return K.svg(s, "Thermostats");
  });

  // ---- L8 Ducts
  PIC("cooling", 8, "Basics", function () {
    var s = flat() + K.card(8, 20, 228, 132, "Bends cost") + K.card(244, 20, 228, 132, "Air must get back") + K.card(8, 160, 228, 130, "High velocity") + K.card(244, 160, 228, 130, "Multi-story");
    s += duct("M30 100 H120 V60 H200") + K.R(274, 50, 100, 90, "#F4F4F2") + K.R(374, 60, 10, 80, "#C99A5B") + K.R(330, 120, 40, 14, "#fff");
    s += K.circ(70, 230, 8, "#D9DDE1") + K.circ(170, 230, 30, "#D9DDE1") + K.R(300, 200, 110, 80, C.wall) + K.line([300, 240], [410, 240]) + K.txt(355, 226, "80°", 11, RED, "middle", 800) + K.txt(355, 266, "72°", 11, BLU, "middle", 800);
    s += K.lbl([120, 80], 30, 40, "90° bend ≈ +20 ft", "90 degree bend") + K.lbl([350, 127], -20, -50, "Transfer grille or return", "transfer grille") +
      K.lbl([70, 230], 0, 40, "2–3\" ducts: HVAC contractor", "high velocity") + K.lbl([355, 240], 40, 30, "One system: uneven temps", "multi-story");
    return K.svg(s, "Duct basics");
  });

  PIC("cooling", 8, "Materials", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Duct types") + K.card(165, 20, 150, 270, "Stud cavity") + K.card(322, 20, 150, 270, "Under a slab");
    s += K.R(30, 60, 100, 30, "#D9DDE1") + K.R(30, 110, 100, 30, "#F2EAD0") + flex("M30 175 H130", 26);
    s += K.R(190, 50, 14, 220, C.wood) + K.R(280, 50, 14, 220, C.wood) + K.R(204, 50, 76, 220, "#F4F4F2", ' fill-opacity=".6"') + K.arrow([240, 240], [240, 80], BLU, 3);
    s += K.R(330, 120, 134, 60, C.conc) + K.circ(397, 160, 14, "#9AA6B1") + K.R(385, 166, 24, 8, "#7FC4E8") + K.R(380, 114, 34, 8, "#7D8A96");
    s += K.lbl([80, 125], 0, 120, "Metal, duct board, flex", "fiberglass duct board") + K.lbl([240, 160], 0, 100, "Return only, old; never supply", "stud and joist") + K.lbl([397, 160], 0, 90, "Water, rust; camera", "under a slab");
    return K.svg(s, "Duct materials");
  });

  PIC("cooling", 8, "Support", function () {
    var s = flat() + K.R(0, 0, 480, 30, C.wood) + flex("M20 90 Q100 140 180 90 Q260 140 340 90 Q420 140 470 90", 22);
    [20, 180, 340].forEach(function (x) { s += K.R(x - 6, 30, 12, 60, "#7D8A96"); });
    s += K.dim([100, 90], [100, 115], "", 0, 0) + duct("M20 220 H460", 26) + [40, 250].map(function (x) { return K.R(x - 4, 200, 8, 32, "#5E6A75"); }).join("") + K.dim([40, 260], [250, 260], "10 ft metal", 0, 14);
    s += K.lbl([180, 60], 70, -30, "Flex: every 4 ft, straps 1 1/2\"", "every 10 feet") + K.lbl([100, 115], 0, 50, "Sag ≤ 1/2\" per foot", "1/2 inch per foot");
    return K.svg(s, "Duct support");
  });

  PIC("cooling", 8, "Flex duct rules", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Splice") + K.card(244, 20, 228, 270, "Bends");
    s += flex("M20 140 H100", 30) + flex("M140 140 H220", 30) + K.R(90, 128, 60, 24, "#B9C0C6") + K.dim([90, 170], [150, 170], "≥ 8\"", 0, 14);
    s += flex("M270 240 V160 Q270 100 330 100 H450", 30) + K.R(390, 60, 10, 80, C.wood) + K.bad([440, 160]);
    s += K.lbl([120, 140], 0, -80, "Metal sleeve ≥ 8\"; never push in", "metal sleeve") + K.lbl([290, 130], 30, 100, "Bend radius ≥ duct size;\nfull length; not over framing", "bend radius");
    return K.svg(s, "Flex duct rules");
  });

  PIC("cooling", 8, "Sealing", function () {
    var s = flat() + duct("M30 110 H210", 40) + duct("M220 110 H450", 40) + K.R(206, 86, 18, 48, "#C7CCB4") + K.R(30, 200, 420, 40, "#D9DDE1");
    s += K.path("M200 220 l14 -6 l-4 10 l14 -4", "none", "#10241F", 1.5) + K.arrow([180, 250], [230, 225], "#8E7350", 2) + K.arrow([260, 260], [240, 228], "#8E7350", 2);
    s += K.lbl([215, 110], 0, -70, "Mastic, listed foil tape; not duct tape", "mastic") + K.lbl([230, 220], 40, 60, "Return leaks pull dust, attic air", "return leaks");
    return K.svg(s, "Duct sealing");
  });

  PIC("cooling", 8, "Zoned systems", function () {
    var s = flat() + duct("M30 150 H440", 34) + duct("M140 150 V60", 30) + duct("M320 150 V60", 30) + K.R(126, 90, 28, 10, "#5E6A75") + K.R(306, 90, 28, 10, "#5E6A75");
    s += duct("M230 150 V250", 26) + K.R(218, 210, 24, 8, "#E07B39");
    s += K.lbl([140, 95], -60, -50, "Motorized zone dampers: test each", "motorized dampers") + K.lbl([230, 214], 60, 40, "Bypass damper: moves freely?", "bypass");
    return K.svg(s, "Zoned systems");
  });

  PIC("cooling", 8, "Report these", function () {
    var s = flat() + K.R(0, 0, 300, 300, "#EFE9DD", ' stroke-width="0"') + K.soil(0, 250, 300, 50) + K.R(300, 0, 180, 300, "#E6E8EA", ' stroke-width="0"');
    s += flex("M20 60 Q80 150 140 80 L170 70 H290", 22) + K.path("M140 80 l30 -10", "none", "#F7F3EA", 10) + flex("M30 230 Q120 260 220 210", 20);
    s += K.R(200, 120, 60, 40, "#D9DDE1") + K.drops(204, 168, 4) + K.R(20, 150, 60, 30, "#D9DDE1") + K.R(40, 146, 20, 8, "#E07B39");
    s += K.R(340, 80, 100, 160, "#D9DDE1") + K.R(360, 120, 60, 30, "#fff") + K.bad([440, 70]);
    s += K.lbl([80, 120], 40, -90, "Sagging, crushed, torn, apart", "crushed") + K.lbl([120, 248], 40, 30, "Touching soil (keep 4\" up)", "touching soil") +
      K.lbl([230, 170], 10, 50, "Heavy condensation", "condensation") + K.lbl([50, 150], -10, -50, "Damper on a return", "dampers on return") +
      K.lbl([390, 135], 0, 120, "Garage: house-duct openings", "garage");
    return K.svg(s, "Duct defects");
  });

  // ---- L9 Return air and filters
  PIC("cooling", 9, "Return air", function () {
    var s = flat() + K.R(20, 30, 440, 250, "#F7F3EA") + K.line([170, 30], [170, 280], "#10241F", 3) + K.line([320, 30], [320, 280], "#10241F", 3) + K.line([20, 150], [170, 150], "#10241F", 3);
    s += K.txt(95, 90, "bath", 11, "#4A5A63", "middle") + K.txt(95, 215, "closet", 11, "#4A5A63", "middle") + K.txt(390, 90, "garage", 11, "#4A5A63", "middle") + K.txt(245, 60, "hall", 11, "#4A5A63", "middle");
    s += K.R(80, 100, 30, 14, "#fff") + K.bad([120, 100]) + K.R(80, 230, 30, 14, "#fff") + K.bad([120, 230]) + K.R(230, 80, 30, 14, "#fff") + K.ok([270, 80]);
    s += K.R(210, 200, 40, 60, "#D9DDE1") + K.path("M230 200 q6 -10 0 -18", "none", "#E07B39", 2) + K.R(330, 240, 30, 14, "#fff") + K.dim([250, 250], [330, 250], "≥ 10 ft", 0, -6);
    s += K.lbl([245, 87], 60, 40, "Returns matter as much as supply", "matter as much") + K.lbl([95, 237], 30, 40, "Not from closet, bath, kitchen,\ngarage, attic", "closet") +
      K.lbl([345, 247], 20, -60, "≥ 10 ft from fuel burners", "10 feet");
    return K.svg(s, "Return air");
  });

  PIC("cooling", 9, "Filters", function () {
    var s = flat() + furn(60, 70, { plenum: false }) + K.R(56, 190, 88, 14, "#F2EAD0") + K.arrow([30, 197], [56, 197], BLU, 2.4);
    s += K.R(210, 50, 120, 90, "#F4F4F2") + [0, 1, 2, 3, 4, 5].map(function (i) { return K.path("M" + (220 + i * 18) + " 50 l9 90", "none", "#B9C0C6", 1.5); }).join("") + K.arrow([230, 120], [300, 120], RED, 3);
    s += K.R(210, 180, 240, 20, "#F4F4F2") + K.R(210, 180, 60, 20, "#B9C0C6") + K.R(270, 180, 120, 20, "#7FB3E0") + K.R(390, 180, 60, 20, "#E07B39") + K.txt(210, 218, "1", 10, "#10241F") + K.txt(444, 218, "20", 10, "#10241F");
    s += K.R(380, 40, 80, 60, "#F2E6CF") + K.R(400, 60, 40, 20, "#B9C0C6");
    s += K.lbl([100, 140], -30, -90, "First job: protect equipment", "protect the equipment") + K.lbl([330, 190], 0, 50, "MERV 1–20; mesh 3–6, pleated 6–16", "merv scale") +
      K.lbl([420, 190], 0, -60, "11+: can restrict airflow", "high merv") + K.lbl([265, 120], -10, -100, "Arrow, right size", "arrow") +
      K.lbl([420, 70], 0, -50, "Mesh monthly; hard-to-reach spot", "monthly") + K.lbl([100, 197], 0, 70, "Very dirty: pull before temp test", "very dirty");
    return K.svg(s, "Filters");
  });

  PIC("cooling", 9, "Air cleaners", function () {
    var s = flat() + furn(180, 50, { plenum: false }) + K.R(170, 230, 100, 40, "#7D8A96") + K.R(300, 100, 70, 16, "#B49CE0");
    s += K.lbl([220, 250], -60, 30, "Electronic cleaner: disclaim", "electronic") + K.lbl([335, 108], 30, -50, "UV light: out of scope", "uv lights");
    return K.svg(s, "Air cleaners");
  });

  PIC("cooling", 9, "Duct cleaning", function () {
    var s = flat() + duct("M20 150 H460", 60) + '<ellipse cx="200" cy="150" rx="40" ry="14" fill="#5E6A75" opacity=".5"/>' + K.circ(320, 150, 10, "#7FB069");
    s += K.lbl([200, 150], 0, -90, "EPA: not routine", "epa") + K.lbl([320, 150], 0, 90, "Only for mold, heavy dirt, vermin", "as needed");
    return K.svg(s, "Duct cleaning");
  });

  PIC("cooling", 9, "Report these", function () {
    var s = flat() + furn(220, 60, { plenum: false }) + K.R(216, 180, 88, 14, "#8E7350") + K.R(60, 120, 60, 40, "#fff") + K.R(64, 124, 52, 32, "#8E7350");
    s += K.R(380, 130, 40, 60, "#F4F4F2") + K.bad([430, 120]);
    s += K.lbl([260, 187], 60, 60, "Dirty, missing, wrong size filter", "dirty, blocked") + K.lbl([90, 140], 0, 90, "Filters at grille and unit both", "both the return grille") +
      K.lbl([400, 160], 0, -100, "Return in a wrong place", "wrong place");
    return K.svg(s, "Return and filter defects");
  });

  // ---- L10 Details
  PIC("cooling", 10, "Package units", function () {
    var s = flat() + K.R(0, 0, 200, 300, C.wall, ' stroke-width="0"') + K.soil(200, 250, 280, 50) + K.R(260, 170, 160, 80, "#C9CED3", ' rx="4"') + K.R(250, 250, 180, 8, C.conc);
    s += K.R(200, 180, 60, 50, "#B9C0C6") + K.R(196, 176, 12, 58, "#5E6A75");
    s += K.poly([[240, 70], [480, 30], [480, 44], [240, 84]], C.roof) + K.R(330, 30, 80, 30, "#C9CED3") + K.R(320, 56, 100, 6, "#7D8A96");
    s += K.lbl([340, 210], 0, -100, "Whole system, one cabinet", "one cabinet") + K.lbl([202, 205], 20, 70, "Duct shroud: watertight", "shroud") +
      K.lbl([370, 60], -60, -40, "Roof: secured angle iron", "angle iron");
    return K.svg(s, "Package units");
  });

  PIC("cooling", 10, "Window and through-wall units", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(150, 60, 180, 180, "#BFE0F2") + K.R(160, 160, 160, 70, "#D9DDE1") + K.bad([340, 160]);
    s += K.lbl([240, 195], 0, 80, "Window unit: out of scope; note it", "window units");
    return K.svg(s, "Window units");
  });

  PIC("cooling", 10, "Mini-split systems", function () {
    var s = flat() + K.R(0, 0, 340, 300, "#F7F3EA", ' stroke-width="0"') + K.R(340, 0, 8, 300, C.wall) + K.soil(348, 250, 132, 50);
    s += K.R(60, 60, 140, 40, "#F4F4F2", ' rx="12"') + K.R(240, 160, 70, 50, "#3E4247") + K.dim([200, 180], [240, 180], "≥ 3 ft", 0, -6);
    s += cond(380, 190, 80, 60) + K.path("M200 80 H360 V210 H380", "none", CU, 3) + K.R(70, 180, 70, 50, "#fff", ' rx="6"') + K.txt(105, 210, "maker", 10, "#10241F", "middle", 700);
    s += K.lbl([130, 80], 0, -50, "Heads, no ducts", "one or more indoor heads") + K.lbl([220, 180], 0, 70, "3 ft from TV, router", "3 feet from electronic") +
      K.lbl([105, 205], 0, -60, "Install details: maker specific", "maker specific") + K.lbl([130, 100], 70, 40, "Run it; listen; feel air", "listen");
    return K.svg(s, "Mini-split systems");
  });

  PIC("cooling", 10, "Current draw", function () {
    var s = flat() + cond(60, 110, 160, 130) + K.R(260, 80, 70, 110, "#F2C14E", ' rx="8"') + K.R(270, 92, 50, 30, "#BFE0F2") + K.txt(295, 112, "17.8", 12, "#10241F", "middle", 800);
    s += K.R(360, 60, 100, 60, "#fff", ' rx="6"') + K.txt(410, 96, "RLA 18", 14, "#10241F", "middle", 800);
    s += K.lbl([410, 90], 0, 80, "Vs Rated Load Amps: out of scope", "rated load amps") + K.lbl([295, 110], -40, 140, "Near RLA or swinging: be cautious", "swings");
    return K.svg(s, "Current draw");
  });

  PIC("cooling", 10, "Ducts in odd places", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Stud/joist cavity") + K.card(244, 20, 228, 270, "Buried duct");
    s += K.R(60, 50, 14, 220, C.wood) + K.R(170, 50, 14, 220, C.wood) + K.R(74, 50, 96, 220, "#F4F4F2", ' fill-opacity=".6"') + K.R(60, 150, 124, 8, "#8A6A48");
    s += K.R(254, 140, 208, 120, C.conc) + K.circ(358, 200, 20, "#9AA6B1") + K.R(344, 206, 28, 10, "#7FC4E8") + K.R(340, 130, 36, 10, "#7D8A96");
    s += K.lbl([122, 100], 0, 100, "Return only, one floor, fireblocked", "stud and joist cavities") + K.lbl([358, 200], 0, -110, "Pull registers; camera", "buried underground");
    return K.svg(s, "Ducts in odd places");
  });
})();
