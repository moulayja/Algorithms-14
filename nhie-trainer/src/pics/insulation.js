// Pictures for Insulation and Ventilation (NHIE Volume 2). Section pictures; one label per fact where possible.
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }
  var warm = "#D9534F", cold = "#2F7FB8";
  function roofY(x) { return x <= 240 ? 128 - (x - 30) * 0.419 : 128 - (450 - x) * 0.419; }
  function hood(x, y, flip) { return K.R(flip ? x - 14 : x, y - 7, 14, 14, "#B9C0C6") + K.line([flip ? x - 14 : x + 14, y - 7], [flip ? x - 20 : x + 20, y + 7], "#5E6A75", 2); }

  // ---------- Lesson 0 ----------
  PIC("insulation", 0, "Scope", function () {
    var s = flat() + K.house2d();
    s += K.R(236, 30, 8, 8, "#3E4247") + K.arrow([180, 106], [230, 50], cold) + K.arrow([66, 124], [100, 108], cold);
    s += K.R(300, 112, 40, 8, "#C9CDD2") + K.path("M320 104 v-36", "none", "#9AA6B1", 6) + K.R(314, 60, 12, 10, "#5E6A75");
    s += K.R(90, 150, 60, 14, "#C9CDD2") + K.R(110, 120, 20, 30, "#C9CDD2") + K.path("M120 120 v-6 h-52", "none", "#9AA6B1", 6);
    s += K.R(360, 180, 40, 26, "#E9EEF2") + K.path("M400 192 h12", "none", "#9AA6B1", 6) + hood(424, 192);
    s += K.R(72, 254, 336, 4, "#2B2B2B") + K.R(412, 232, 12, 10, "#3E4247");
    s += K.lbl([240, 150], 0, 0, "Goal: comfort, energy, moisture control", "comfort") +
      K.lbl([200, 97], -60, -70, "Visible attic insulation", "in scope") +
      K.lbl([230, 50], 70, -30, "Attic ventilation", "in scope") +
      K.lbl([320, 80], 80, 0, "Bath exhaust", "in scope") +
      K.lbl([120, 157], -40, 40, "Kitchen exhaust", "in scope") +
      K.lbl([380, 193], 30, 60, "Laundry (dryer) exhaust", "in scope") +
      K.lbl([240, 256], -80, 28, "Crawl space vents + vapor retarder", "in scope") +
      K.lbl([300, 97], 60, -60, "Measuring it: not required", "measuring");
    return K.svg(s, "What the insulation and ventilation inspection covers");
  });

  PIC("insulation", 0, "Air tightness", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Old house: leaky") + K.card(244, 26, 228, 266, "New house: sealed");
    [[20, 1], [256, 0]].forEach(function (c) {
      var x = c[0];
      s += K.R(x + 30, 130, 144, 120, C.wall) + K.poly([[x + 16, 130], [x + 102, 70], [x + 188, 130]], C.roof) + K.R(x + 6, 250, 192, 30, C.soil, ' stroke-width="0"');
      if (c[1]) { [[x + 30, 160, -1], [x + 174, 190, 1], [x + 60, 130, 0], [x + 120, 250, 2], [x + 174, 150, 1], [x + 30, 220, -1]].forEach(function (a) { var dx = a[2] === 1 ? 26 : a[2] === -1 ? -26 : 0, dy = a[2] === 0 ? -26 : a[2] === 2 ? 0 : 0; s += K.arrow([a[0], a[1]], [a[0] + dx, a[1] + dy], a[1] < 170 ? warm : cold); }); }
      else s += K.R(x + 120, 150, 40, 22, "#C9CDD2") + K.path("M" + (x + 160) + " 161 h40", "none", "#9AA6B1", 6) + K.arrow([x + 214, 161], [x + 186, 161], cold);
    });
    s += K.lbl([122, 200], 0, 60, "Leaked plenty of air", "old houses") +
      K.lbl([358, 200], 0, 50, "≤ 5 air changes per hour\n(≤ 3 in zones 3 to 8)", "5 air changes") +
      K.lbl([396, 161], -40, -110, "At 5 or fewer: mechanical\noutside air required", "mechanical outside air");
    return K.svg(s, "Air tightness");
  });

  PIC("insulation", 0, "Terms", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Thin: low R, high U") + K.card(244, 26, 228, 266, "Thick: high R, low U");
    s += K.R(110, 60, 30, 200, C.foam) + K.R(330, 60, 90, 200, C.foam);
    for (var i = 0; i < 4; i++) { s += K.arrow([40, 90 + i * 50], [200, 90 + i * 50], warm); }
    s += K.arrow([270, 130], [320, 130], warm) + K.arrow([270, 190], [320, 190], warm) + K.arrow([424, 160], [450, 160], warm);
    s += K.lbl([125, 160], 0, 110, "Heat flows through easily", "u-value") +
      K.lbl([375, 160], 0, 110, "R: resistance, higher is better\nU: heat flow, lower is better", "r-value") +
      K.lbl([375, 80], 0, -40, "R = 1/U", "r = 1/u");
    return K.svg(s, "R-value and U-value");
  });

  PIC("insulation", 0, "Climate zones", function () {
    var s = flat(), cols = ["#C0392B", "#E05A2B", "#EE8B33", "#F2C14E", "#BFD77A", "#7FC3A8", "#5AA0CF", "#3D6FB5"];
    s += K.txt(240, 26, "Climate zones (simplified)", 13, "#10241F", "middle", 700);
    for (var z = 0; z < 8; z++) { var y = 250 - z * 26; s += K.R(60, y, 300, 26, cols[z], ' stroke="#fff"') + K.txt(76, y + 18, String(z + 1), 13, "#fff", "middle", 800); }
    s += K.R(370, 92, 100, 26, "#7FC3A8") + K.txt(420, 110, "A moist", 11, "#10241F", "middle", 700) + K.R(370, 124, 100, 26, "#F2C14E") + K.txt(420, 142, "B dry", 11, "#10241F", "middle", 700) + K.R(370, 156, 100, 26, "#9EC5E8") + K.txt(420, 174, "C marine", 11, "#10241F", "middle", 700);
    s += K.path("M370 248 v-176", "none", "#10241F", 1, ' stroke-dasharray="3 3"');
    s += K.lbl([220, 263], 60, 20, "Zone 1: hottest", "zones 1 (hottest)") + K.lbl([220, 81], 60, -40, "Zone 8: coldest", "zones 1 (hottest)") +
      K.lbl([420, 140], 0, 110, "Moist / dry / marine", "moist (a)") + K.lbl([200, 172], -120, 0, "Most of the U.S.:\nzones 2 to 7", "most of the continental");
    return K.svg(s, "Climate zones");
  });

  // ---------- Lesson 1: pressures and holes ----------
  PIC("insulation", 1, "", function () {
    var s = flat() + K.house2d({ room: "#FFF4EC" });
    s += K.arrow([12, 160], [52, 160], cold) + K.arrow([12, 180], [52, 180], cold);
    s += K.arrow([240, 150], [240, 112], warm) + K.arrow([236, 100], [236, 60], warm) + K.arrow([62, 196], [96, 196], cold);
    s += K.R(330, 112, 30, 6, "#C9CDD2") + K.arrow([345, 110], [345, 70], "#7A4FB5");
    s += K.circ(236, 104, 4, "#10241F");
    s += K.lbl([30, 170], -10, -60, "Wind pushes air in", "wind") +
      K.lbl([240, 130], 70, 0, "Stack effect: warm air rises\nand leaks out up high", "stack effect") +
      K.lbl([80, 196], 10, 40, "...pulling cold air in low", "stack effect") +
      K.lbl([345, 80], 50, -40, "Exhaust fans, duct leaks", "exhaust fans") +
      K.lbl([236, 104], -110, -70, "A hole: the path", "pressures and holes|holes") +
      K.lbl([180, 170], 40, -40, "Vapor pressure: moist to dry", "vapor pressure");
    return K.svg(s, "Pressures push air and moisture through holes");
  });

  PIC("insulation", 1, "Book example: attic mold (cold, moist climate 5A in winter)", function () {
    var s = flat() + K.house2d({ room: "#FFF4EC", attic: "#E6EEF4" });
    s += K.R(150, 112, 24, 8, "#F6D65A") + K.arrow([162, 112], [162, 70], warm) + K.arrow([320, 104], [320, 72], warm) + K.R(312, 104, 16, 8, "#3E4247");
    s += K.drops(150, 64, 4) + K.drops(290, 70, 3);
    [[120, 84], [200, 60], [280, 64], [340, 80]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#2E4A2E" opacity=".7"/>'; });
    s += K.R(90, 140, 30, 30, "#E9EEF2") + K.txt(105, 160, "✕", 14, C.red, "middle", 800) + K.txt(105, 186, "no bath fan", 10, C.red, "middle", 700);
    for (var i = 0; i < 5; i++) s += '<text x="' + (370 + i * 18) + '" y="' + (20 + (i % 2) * 14) + '" font-size="14" fill="#9EC5E8">❄</text>';
    s += K.lbl([105, 155], -30, 70, "No bath or kitchen fans\nto the outside", "no bath") +
      K.lbl([162, 116], 30, 76, "Leaky old recessed lights\nand chases", "recessed lights") +
      K.lbl([240, 70], 60, -50, "Warm moist air condenses on\ncold sheathing: mold and rot", "condenses");
    return K.svg(s, "Attic mold in a cold climate");
  });

  PIC("insulation", 1, "Book example: crawl space mold (warm, moist climate 3A in summer)", function () {
    var s = flat() + K.house2d({ room: "#EAF3FA", crawlCol: "#F3E5CF", ins: false });
    s += K.fluff(68, 218, 344, 14) + K.R(68, 216, 344, 3, "#2B2B2B");
    s += K.R(56, 232, 12, 10, "#3E4247") + K.arrow([20, 237], [78, 237], warm) + K.arrow([440, 237], [404, 237], warm);
    s += K.drops(150, 224, 5) + '<circle cx="300" cy="225" r="5" fill="#2E4A2E" opacity=".7"/><circle cx="330" cy="222" r="4" fill="#2E4A2E" opacity=".7"/>';
    s += K.txt(240, 160, "air conditioned: cool floor", 11, cold, "middle", 700) + '<text x="440" y="40" font-size="26" fill="#F2B51E">☀</text>';
    s += K.lbl([30, 237], 0, -60, "Humid outside air enters\nthe vented crawl space", "humid outside air") +
      K.lbl([240, 217], 60, 60, "Vapor retarder facing up\ntraps condensation in batts", "facing up") +
      K.lbl([180, 228], -80, 50, "Mold and rot", "mold and rot");
    return K.svg(s, "Crawl space mold in a hot humid climate");
  });

  // ---------- Lesson 2: insulation types ----------
  PIC("insulation", 2, "Batts", function () {
    var s = flat();
    s += K.txt(260, 26, "R-value per inch: batts", 13, "#10241F", "middle", 700);
    s += K.bars([["Fiberglass, standard", 3, "#F2C14E"], ["Fiberglass, high density", 4, "#E5A92A"], ["Mineral wool", 3.7, "#9C8F7A"], ["Cotton", 3.7, "#8FB3CF"], ["Plastic", 4, "#B4A0D0"]], 170, 44, 50, 30);
    s += K.fluff(40, 220, 170, 50) + K.R(250, 214, 170, 8, "#C9A15E") + K.fluff(250, 222, 170, 48);
    s += K.lbl([125, 245], 0, -40, "Unfaced: not an air barrier\nor vapor retarder", "unfaced");
    return K.svg(s, "Batt insulation");
  });

  PIC("insulation", 2, "Loose fill", function () {
    var s = flat();
    s += K.txt(240, 30, "R-value per inch: loose fill", 13, "#10241F", "middle", 700);
    s += K.bars([["Fiberglass, low density", 2.2, "#F2C14E"], ["Fiberglass, high density", 2.7, "#E5A92A"], ["Cellulose", 3.5, "#9A8B74"], ["Mineral wool", 3.1, "#7E7466"]], 190, 60, 60, 40, "", 2);
    s += K.lbl([190 + 3.5 * 60, 150], 40, 50, "Cellulose: highest of these", "cellulose r-3.5");
    return K.svg(s, "Loose fill insulation");
  });

  PIC("insulation", 2, "Rigid sheets", function () {
    K.view(140, 150, 22);
    var s = K.box(0, 0, 0, 8, 4, 0.8, "#F4F4F2") + K.box(0, 0, 0.8, 8, 4, 0.8, "#8FB8E0") + K.box(0, 0, 1.6, 8, 4, 0.8, "#F2C14E") + K.poly([[0, 0, 2.4], [8, 0, 2.4], [8, 4, 2.4], [0, 4, 2.4]], "#D9DDE1");
    for (var i = 0; i < 30; i++) { var p = K.P(0.5 + (i * 37 % 75) / 10, 4, 0.1 + (i * 13 % 6) / 10); s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2" fill="none" stroke="#C9CDD2"/>'; }
    s += K.lbl([4, 4, 0.4], -40, 60, "EPS: white beads, ~R-4/inch,\nClass III", "eps") +
      K.lbl([8, 2, 1.2], 50, 30, "XPS: blue, pink or green,\n~R-5/inch", "xps") +
      K.lbl([6, 2, 2.4], 40, -60, "Polyiso: yellow, foil faced,\n~R-8 at first (drops); foil = Class I", "polyiso");
    return K.svg(s, "Rigid foam boards");
  });

  PIC("insulation", 2, "Spray foam", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Open cell") + K.card(244, 26, 228, 266, "Closed cell");
    [[20, "#F6E7A8", 1], [256, "#E8C65A", 0]].forEach(function (c) {
      var x = c[0];
      s += K.R(x + 10, 50, 12, 230, C.osb) + K.R(x + 22, 60, 120, 210, c[1], ' rx="18"') + K.R(x + 150, 50, 10, 230, C.dry);
      for (var i = 0; i < (c[2] ? 40 : 16); i++) s += '<circle cx="' + (x + 30 + (i * 37) % 104) + '" cy="' + (70 + (i * 53) % 190) + '" r="' + (c[2] ? 4 : 2) + '" fill="none" stroke="#B59A3A" stroke-width=".8"/>';
      s += K.drops(x - 4, 120, 1) + (c[2] ? K.arrow([x + 40, 160], [x + 140, 160], cold) : K.bad([x + 50, 160]));
    });
    s += K.lbl([80, 200], 0, 70, "Light; not a vapor retarder;\nlets liquid water through", "open cell") +
      K.lbl([316, 200], 0, 70, "Heavier; vapor retarder at\nthickness; blocks water", "closed cell") +
      K.lbl([175, 120], 50, -80, "Both are air barriers", "both are air barriers") +
      K.lbl([411, 120], 30, -80, "Cover: ignition or\nthermal barrier", "ignition or thermal barrier");
    return K.svg(s, "Open and closed cell spray foam");
  });

  PIC("insulation", 2, "Others", function () {
    var s = flat();
    s += K.R(20, 200, 440, 12, C.wood2) + K.R(20, 212, 440, 8, C.dry);
    for (var i = 0; i < 160; i++) { var x = 30 + (i * 53) % 420, y = 160 + (i * 29) % 40; s += '<rect x="' + x + '" y="' + y + '" width="7" height="4" rx="1" fill="' + (i % 3 ? "#B8A36A" : "#8E8E86") + '" transform="rotate(' + ((i * 47) % 90) + " " + x + " " + y + ')"/>'; }
    s += K.R(300, 40, 150, 70, "#FFFFFF") + K.txt(375, 66, "DO NOT DISTURB", 12, C.red, "middle", 800) + K.txt(375, 88, "test for asbestos", 11, "#10241F", "middle", 600);
    s += K.lbl([150, 180], -40, -80, "Vermiculite: gray-gold flakes\n(Zonolite, mostly before 1950)", "vermiculite") +
      K.lbl([375, 75], -60, 120, "May contain asbestos:\ndon't disturb, recommend testing", "asbestos");
    return K.svg(s, "Vermiculite in an attic");
  });

  PIC("insulation", 2, "Report these", function () {
    var s = flat() + K.house2d({ insTop: 96 });
    s += K.R(160, 84, 6, 22, "#FFFFFF") + K.fluff(150, 78, 30, 26);
    s += K.poly([[60, 112], [100, 104], [100, 94], [72, 104]], "#FFFFFF");
    s += K.poly([[80, 110], [120, 90], [120, 104]], "#F2E6CF", ' stroke-width="0"') + K.R(116, 72, 8, 32, C.wood) + K.bad([120, 80]);
    s += K.R(200, 98, 50, 6, "#E5A92A") + K.R(270, 90, 18, 14, "#8E8E86") + K.R(300, 70, 22, 34, "#E9EEF2") + K.path("M300 70 v34 M322 70 v34", "none", "#10241F", 1.4);
    s += K.R(350, 96, 14, 8, "#3E4247") + K.R(380, 50, 14, 54, "#9AA6B1");
    s += K.path("M120 220 q10 30 30 22 M260 220 q6 26 24 26", "none", C.foam, 7);
    s += K.lbl([170, 82], -60, -50, "Shallower than the card says\n(piled at depth markers)", "shallower than the card") +
      K.lbl([118, 92], -110, 40, "Missing: kneewalls, skylight\nshafts, where trades dug in", "kneewalls") +
      K.lbl([225, 101], -10, -70, "Widely compressed", "compressed") +
      K.lbl([135, 240], -40, 40, "Batts hanging in crawl space", "batts hanging") +
      K.lbl([70, 110], -10, 100, "Blocking eave vents\n(baffle: ≥ 1\" air space)", "eave vents") +
      K.lbl([279, 97], 90, -60, "Not cut around wires,\nboxes, pipes", "not cut around") +
      K.lbl([311, 87], 120, -20, "Chases not fireblocked\nor insulated", "chases") +
      K.lbl([387, 75], 50, 60, "Touching vents, chimneys,\nnon-IC lights", "touching vents");
    return K.svg(s, "Insulation defects");
  });

  // ---------- Lesson 3 ----------
  PIC("insulation", 3, "Water-resistive barriers", function () {
    var s = flat();
    s += K.card(8, 26, 150, 266, "Felt / Grade D") + K.card(166, 26, 150, 266, "House wrap") + K.card(324, 26, 148, 266, "Coated sheathing");
    s += K.R(24, 46, 118, 236, C.osb);
    for (var i = 0; i < 5; i++) s += K.R(22, 236 - i * 42, 122, 50, i % 2 ? "#3A3A3A" : "#2B2B2B", ' fill-opacity=".9"');
    s += K.arrow([84, 60], [84, 120], C.blue);
    s += K.R(182, 46, 118, 236, "#F0F2F4") + K.line([182, 160], [300, 160], "#1B6FB5", 6) + K.txt(241, 110, "WRAP", 14, "#9AA6B1", "middle", 800);
    s += K.R(340, 46, 116, 115, "#5E8F5A") + K.R(340, 164, 116, 118, "#5E8F5A") + K.line([340, 162], [456, 162], "#3E4247", 6);
    s += K.lbl([84, 160], 0, 90, "Laps: upper over lower", "lapped shingle-style") +
      K.lbl([241, 200], 0, 70, "Since the 1970s", "house wraps") +
      K.lbl([241, 160], 0, -100, "Taped seams help\nair sealing", "air sealing") +
      K.lbl([398, 162], 0, 90, "WRB built in, taped", "built-in wrb");
    return K.svg(s, "Water-resistive barriers");
  });

  PIC("insulation", 3, "Radiant barriers", function () {
    var s = flat() + K.house2d({ attic: "#FFF3E0" });
    s += K.path("M48 118 L240 46 L432 118", "none", "#C9CDD2", 4);
    s += '<text x="40" y="34" font-size="34" fill="#F2B51E">☀</text>';
    for (var i = 0; i < 3; i++) s += K.arrow([80 + i * 30, 30], [110 + i * 40, 80 - i * 14], "#E58A2B");
    s += K.arrow([180, 66], [170, 30], "#E58A2B");
    s += K.lbl([300, 82], 60, -50, "Foil reflects radiant heat:\nnot insulation, no R-value", "no r-value") +
      K.lbl([150, 80], -40, 110, "Best in zones 1 and 2 (lots of\nsun: Deep South, Desert SW)", "zones 1 and 2");
    return K.svg(s, "Radiant barrier in an attic");
  });

  PIC("insulation", 3, "Fenestration (windows, doors, skylights)", function () {
    var s = flat();
    s += K.txt(240, 30, "Window R-values (whole window)", 13, "#10241F", "middle", 700);
    s += K.bars([["Single pane wood", 1, "#9EC5E8"], ["Double pane", 1.8, "#6FA8D6"], ["Best triple pane, gas", 5, "#3D6FB5"]], 170, 60, 50, 46);
    s += K.lbl([170 + 1 * 50, 70], 60, 140, "Glass is the weak spot", "single pane");
    return K.svg(s, "Window R-values");
  });

  // ---------- Lesson 4: whole house ventilation ----------
  PIC("insulation", 4, "", function () {
    var s = flat(), mini = function (x, t) { return K.card(x, 60, 150, 200, t) + K.R(x + 25, 140, 100, 90, C.wall) + K.poly([[x + 15, 140], [x + 75, 100], [x + 135, 140]], C.roof); };
    s += mini(8, "Exhaust-only") + mini(165, "Supply-only") + mini(322, "Balanced");
    s += K.arrow([95, 170], [150, 170], warm) + K.R(70, 162, 22, 14, "#C9CDD2");
    s += K.arrow([170, 190], [220, 190], cold) + K.R(230, 184, 26, 30, "#B9C0C6");
    s += K.arrow([330, 170], [380, 170], cold) + K.arrow([420, 200], [470, 200], warm) + K.R(380, 176, 40, 30, "#E9EEF2");
    s += K.lbl([240, 120], 0, -80, "Tight houses need planned outside air", "planned outside air") +
      K.lbl([81, 169], 0, 100, "Bath fans run all the time", "exhaust-only") +
      K.lbl([243, 199], 0, 70, "Outdoor air duct to the\nfurnace return", "supply-only") +
      K.lbl([400, 191], 0, 80, "In and out together", "balanced");
    return K.svg(s, "Whole-house ventilation types");
  });

  PIC("insulation", 4, "HRV and ERV", function () {
    var s = flat();
    s += K.R(160, 80, 160, 140, "#E9EEF2") + K.poly([[240, 100], [300, 150], [240, 200], [180, 150]], "#C9D6DE");
    for (var i = 0; i < 6; i++) s += K.line([200 + i * 8, 120 + i * 6], [260 + i * 8, 170 + i * 6].map(function (v, j) { return j ? v - 60 : v - 60; }), "#9AA6B1", 0.8);
    s += K.arrow([40, 110], [176, 110], cold) + K.arrow([304, 190], [440, 190], C.blue) + K.arrow([440, 110], [304, 110], warm) + K.arrow([176, 190], [40, 190], "#8E7350");
    s += K.txt(40, 100, "fresh outdoor air in", 11, cold, "start", 700) + K.txt(440, 100, "stale house air", 11, warm, "end", 700) + K.txt(440, 214, "fresh air to rooms", 11, C.blue, "end", 700) + K.txt(40, 214, "stale air out", 11, "#8E7350", "start", 700);
    s += K.path("M240 220 v40 h40", "none", "#5AA9E6", 3);
    s += K.lbl([240, 150], -20, -110, "Heat exchanger core: HRV moves heat;\nERV moves heat and moisture", "heat exchanger") +
      K.lbl([280, 260], 60, 10, "HRVs make condensate", "condensate") +
      K.lbl([90, 190], -10, 60, "Own ducts or shared HVAC ducts", "share hvac");
    return K.svg(s, "HRV / ERV");
  });

  PIC("insulation", 4, "Clearances", function () {
    var s = flat();
    s += K.soil(0, 270, 480, 30) + K.R(30, 60, 420, 210, "#E2C9A8") + K.poly([[20, 60], [240, 10], [460, 60]], C.roof);
    s += K.R(60, 190, 44, 80, "#7A5A3C") + K.R(140, 110, 50, 60, "#BFE0F2") + K.R(380, 20, 16, 40, "#9AA6B1");
    s += hood(300, 120, false) + K.txt(312, 104, "intake", 10, cold, "middle", 700) + hood(230, 220, false) + K.txt(242, 204, "exhaust", 10, warm, "middle", 700);
    s += K.dim([307, 60], [307, 113], "≥ 3 ft below", 6, 0, "start") + K.dim([314, 140], [388, 140], "10 ft", 0, 14) + K.dim([104, 230], [228, 230], "≥ 3 ft", 0, 14);
    s += K.lbl([307, 120], 60, 40, "Intake: 10 ft sideways or 3 ft below\nchimneys, vents, exhausts; 6 ft from\nits own exhaust", "air intake") +
      K.lbl([237, 220], 40, 40, "Exhaust: 3 ft from doors, windows,\nproperty line; 10 ft from intakes", "exhaust: at least 3") +
      K.lbl([300, 120], -150, -70, "Screens (not dryers) + dampers", "screened");
    return K.svg(s, "Intake and exhaust clearances");
  });

  PIC("insulation", 4, "HRV/ERV defects", function () {
    var s = flat();
    s += K.R(170, 90, 150, 120, "#E9EEF2") + K.R(184, 104, 60, 90, "#8E8676") + K.path("M320 120 h60 q10 0 10 10 v10 q0 6 -10 6 h-20 q-10 0 -10 8 v6 h40", "none", "#9AA6B1", 14) + K.path("M170 150 h-50", "none", "#9AA6B1", 14);
    s += K.path("M120 150 q-20 -8 -40 0", "none", "#7E8A95", 6);
    s += K.bad([214, 150]) + K.bad([360, 138]) + K.bad([90, 150]);
    s += K.lbl([214, 150], -40, 100, "Dirty or missing filter / core", "filter") +
      K.lbl([360, 140], 40, 80, "Crushed duct", "crushed") +
      K.lbl([90, 150], -10, -80, "Openings too close,\nunscreened or blocked", "too close");
    return K.svg(s, "HRV/ERV defects");
  });

  PIC("insulation", 4, "Whole-house fans", function () {
    var s = flat() + K.house2d({ room: "#F4FAFE" });
    s += K.R(200, 104, 80, 8, "#5E6A75") + K.circ(240, 92, 14, "#B9C0C6");
    s += K.arrow([16, 160], [80, 160], cold) + K.arrow([464, 160], [400, 160], cold) + K.arrow([240, 160], [240, 116], cold) + K.arrow([260, 80], [330, 66], "#7A8A9C") + K.arrow([230, 80], [140, 66], "#7A8A9C");
    s += K.R(56, 140, 12, 40, "#BFE0F2") + K.R(412, 140, 12, 40, "#BFE0F2") + K.R(320, 160, 40, 46, "#C9CDD2");
    s += K.lbl([240, 108], 0, -84, "24–36\" fan in a central hall;\nlouvers open", "central hall") +
      K.lbl([30, 160], 30, 60, "Pulls air in through open\nwindows", "open windows") +
      K.lbl([340, 182], 30, 50, "Windows shut: can backdraft\nfuel appliances", "backdraft") +
      K.lbl([300, 70], 80, -40, "Needs lots of attic vent area", "attic vent area") +
      K.lbl([216, 108], -130, -40, "Defects: won't run, stuck louvers,\nworn belt, no winter cover", "does not run");
    return K.svg(s, "Whole-house fan");
  });

  // ---------- Lesson 5: exhaust ----------
  PIC("insulation", 5, "Clothes dryer exhaust", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(330, 40, 16, 230, "#E2C9A8");
    s += K.R(40, 170, 90, 100, "#E9EEF2") + K.circ(85, 220, 26, "#C9D6DE");
    s += K.path("M130 200 q30 -10 30 -40 q0 -30 40 -30 h130", "none", "#C9CDD2", 12) + K.path("M130 200 q30 -10 30 -40 q0 -30 40 -30 h130", "none", "#9AA6B1", 1, ' stroke-dasharray="3 3"');
    s += K.R(200, 122, 146, 16, "#B9C0C6") + K.R(346, 120, 18, 20, "#9AA6B1") + K.line([364, 120], [372, 140], "#5E6A75", 2);
    s += K.line([250, 110], [250, 122], "#5E6A75", 2) + K.line([300, 110], [300, 122], "#5E6A75", 2) + K.R(390, 60, 60, 70, "#BFE0F2");
    s += K.dim([346, 150], [390, 150], "3 ft+", 0, 14);
    s += K.lbl([270, 130], 0, -80, "4\" smooth metal (≥ 28 ga); foil tape,\nno screws; male ends with the flow", "4 inch") +
      K.lbl([275, 116], -60, 60, "Support every 4 ft", "supported every") +
      K.lbl([160, 160], -40, -80, "Transition: listed metal, ≤ 8 ft,\nnot hidden or through walls", "transition duct") +
      K.lbl([368, 130], 20, 90, "Outside: damper, NO screen;\n3 ft from doors, windows, intakes", "termination") +
      K.lbl([200, 130], -60, 120, "Max 35 ft (less 5 ft per 90°)", "35 feet");
    return K.svg(s, "Dryer exhaust");
  });

  PIC("insulation", 5, "Kitchen exhaust", function () {
    var s = flat();
    s += K.R(0, 270, 480, 30, "#D8CBB4") + K.R(380, 20, 16, 250, "#E2C9A8");
    s += K.R(120, 200, 140, 70, "#E9EEF2") + K.R(130, 192, 120, 10, "#3E4247") + K.poly([[130, 110], [250, 110], [230, 80], [150, 80]], "#B9C0C6") + K.R(150, 106, 80, 4, "#8E9AA6");
    s += K.path("M190 80 v-30 h190", "none", "#B9C0C6", 16) + K.R(396, 40, 18, 20, "#9AA6B1") + K.line([414, 40], [420, 60], "#5E6A75", 2);
    s += K.arrow([190, 180], [190, 120], "#8E8676");
    s += K.R(40, 230, 50, 40, "#C9CDD2") + K.arrow([30, 160], [62, 220], cold);
    s += K.lbl([190, 95], -60, -60, "If a hood is installed: ≥ 100 cfm\n(or an operable window)", "100 cfm") +
      K.lbl([62, 230], -10, -60, "Over 400 cfm: makeup air\n(fuel appliance inside)", "400 cfm") +
      K.lbl([300, 50], 20, 60, "Smooth metal duct (6\" round or\n3 1/4 x 10), airtight, damper", "galvanized");
    return K.svg(s, "Kitchen exhaust");
  });

  PIC("insulation", 5, "Bathroom exhaust", function () {
    var s = flat() + K.house2d();
    s += K.R(300, 112, 40, 8, "#C9CDD2") + K.path("M320 104 q0 -20 30 -30 l30 -10", "none", "#C9CDD2", 10) + K.path("M320 104 q0 -20 30 -30 l30 -10", "none", C.foam, 3, ' stroke-dasharray="4 3"') + K.R(372, 60, 14, 12, "#5E6A75");
    s += K.R(290, 160, 40, 46, "#E9EEF2") + K.arrow([320, 150], [320, 124], "#8E8676");
    s += K.lbl([320, 116], -60, 60, "≥ 50 cfm (20 continuous)\nor an operable window", "50 cfm") +
      K.lbl([350, 74], 60, -40, "Ducted outdoors, insulated in\ncold attic, with a damper", "duct to the outdoors");
    return K.svg(s, "Bath exhaust");
  });

  // ---------- Lesson 6: attic and crawl ventilation ----------
  PIC("insulation", 6, "Attics", function () {
    var s = flat() + K.house2d();
    s += K.R(228, 26, 24, 8, "#3E4247");
    s += K.arrow([26, 132], [74, 112], cold) + K.arrow([454, 132], [406, 112], cold) + K.arrow([120, 96], [200, 62], cold) + K.arrow([236, 50], [236, 20], warm);
    s += K.path("M70 114 L118 92", "none", "#C9CDD2", 5);
    s += K.dim([150, 140], [330, 140], "", 0, 0);
    s += K.lbl([240, 30], 70, -16, "Continuous ridge vent", "continuous ridge") +
      K.lbl([40, 128], -10, 60, "Continuous eave (soffit) vents", "continuous ridge") +
      K.lbl([100, 102], 20, -70, "Baffle: ≥ 1\" air path", "baffles") +
      K.lbl([240, 150], 0, 10, "1 sq ft vent per 150 sq ft of attic floor;\n1:300 if 40–50% is near the ridge", "net free area per 150");
    return K.svg(s, "Attic ventilation");
  });

  PIC("insulation", 6, "Closed (unvented) attics", function () {
    var s = flat() + K.house2d({ ins: false, attic: "#FBF3E4" });
    s += K.path("M44 118 L240 44 L436 118", "none", "#E8C65A", 14);
    s += K.R(100, 160, 20, 10, "none");
    s += K.R(230, 40, 20, 10, "#9EC5E8");
    s += K.lbl([150, 80], -50, -40, "Insulation at the roof deck\n(usually spray foam)", "roof deck") +
      K.lbl([240, 45], 60, -30, "Zones 1–3 with air-permeable\ninsulation: vapor diffusion port", "vapor diffusion port") +
      K.lbl([240, 150], 0, 10, "Attic becomes part of the conditioned space", "insulation at the roof deck");
    return K.svg(s, "Closed attic");
  });

  PIC("insulation", 6, "Vented crawl spaces", function () {
    var s = flat();
    s += K.txt(240, 24, "Crawl space, plan view", 12, "#10241F", "middle", 700);
    s += K.R(60, 40, 360, 220, "#E9E1D0") + K.R(60, 40, 360, 220, "none", ' stroke-width="10" stroke="#BFC2C5"');
    [[90, 40], [390, 40], [90, 260], [390, 260], [60, 150], [420, 150]].forEach(function (p) { s += K.R(p[0] - (p[1] === 150 ? 6 : 14), p[1] - (p[1] === 150 ? 14 : 6), p[1] === 150 ? 12 : 28, p[1] === 150 ? 28 : 12, "#3E4247"); });
    s += K.arrow([96, 60], [380, 240], C.blue) + K.dim([60, 280], [90, 280], "≤ 3 ft", 0, 14);
    s += K.lbl([240, 150], 0, 0, "1 sq ft per 150 sq ft of floor;\n1 per 1,500 with Class I cover", "1 square foot per 150") +
      K.lbl([390, 40], 40, -20, "A vent within 3 ft of each corner", "3 feet of each corner");
    return K.svg(s, "Vented crawl space");
  });

  PIC("insulation", 6, "Closed (conditioned) crawl spaces", function () {
    var s = flat() + K.house2d({ crawlCol: "#EAF3FA" });
    s += K.R(68, 262, 344, 4, "#2B2B2B") + K.R(68, 218, 4, 46, "#2B2B2B") + K.R(408, 218, 4, 46, "#2B2B2B") + K.R(72, 218, 8, 44, C.foam) + K.R(400, 218, 8, 44, C.foam);
    s += K.R(200, 206, 30, 12, "#9AA6B1") + K.arrow([215, 214], [215, 240], cold) + K.R(412, 232, 12, 14, "#7A5A3C");
    s += K.lbl([300, 264], 20, 26, "Vapor retarder sealed at seams\nand up the walls", "vapor retarder sealed") +
      K.lbl([76, 240], -20, -60, "Walls and rim insulated", "walls and rim") +
      K.lbl([215, 230], -20, -110, "Air: 1 cfm per 50 sq ft of floor", "1 cfm per 50") +
      K.lbl([418, 239], 30, -60, "Sealed to outside; insulated,\nweatherstripped door", "sealed to outside");
    return K.svg(s, "Closed crawl space");
  });

  // ---------- Lesson 7: details ----------
  PIC("insulation", 7, "Installing insulation right", function () {
    var s = flat();
    for (var x = 40; x <= 440; x += 100) s += K.R(x, 30, 12, 250, C.wood);
    s += K.fluff(52, 30, 88, 250) + K.fluff(152, 30, 88, 250) + K.fluff(252, 30, 88, 250) + K.fluff(352, 30, 88, 250);
    s += K.R(180, 140, 30, 40, "#3E7CB1") + K.path("M195 140 V30", "none", "#2B2B2B", 3) + K.path("M290 30 v250", "none", "#B87333", 8);
    s += K.path("M176 136 h38 v48 h-38 z", "none", "#10241F", 1, ' stroke-dasharray="3 2"');
    s += K.lbl([195, 160], -60, 90, "Cut around wires, boxes, pipes", "cut around wires") +
      K.lbl([400, 150], 30, -100, "Cut to fit odd framing widths", "cut to fit");
    return K.svg(s, "Batts cut to fit");
  });

  PIC("insulation", 7, "Radiant barriers", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Perforated: OK") + K.card(244, 26, 228, 266, "Solid foil: traps moisture");
    for (var x = 30; x < 230; x += 50) s += K.R(x, 180, 10, 40, C.wood) + K.R(x + 236, 180, 10, 40, C.wood);
    s += K.R(24, 172, 200, 8, "#D3D8DD") + K.R(260, 172, 200, 8, "#D3D8DD");
    for (var i = 0; i < 18; i++) s += K.circ(32 + i * 11, 176, 1.6, "#5E6A75", ' stroke-width="0"');
    s += K.arrow([90, 230], [90, 130], C.blue) + K.ok([180, 130]) + K.drops(300, 186, 4) + K.bad([430, 130]) + '<circle cx="330" cy="205" r="6" fill="#2E4A2E" opacity=".7"/>';
    s += K.lbl([120, 176], 0, 80, "Lets vapor through", "perforated") + K.lbl([360, 176], 0, 80, "Mold and rot", "trapped");
    return K.svg(s, "Radiant barrier on ceiling joists");
  });

  PIC("insulation", 7, "Dryer ducts", function () {
    var s = flat();
    s += K.R(40, 150, 100, 120, "#E9EEF2") + K.circ(90, 210, 30, "#C9D6DE") + K.R(300, 40, 16, 230, "#E2C9A8") + K.R(0, 270, 480, 30, "#D8CBB4");
    s += K.path("M140 180 q50 0 60 -30 q10 -30 100 -30", "none", "#C9CDD2", 12);
    for (var i = 0; i < 9; i++) { var t = i / 9, x = 140 + 160 * t; s += K.line([x, 186 - 70 * t], [x + 4, 174 - 70 * t], "#7E8A95", 1); }
    s += K.R(316, 112, 120, 16, "#B9C0C6");
    s += K.lbl([200, 150], -40, -90, "Transition duct: metal listed to\nUL 2158A, short, not crimped", "ul 2158a");
    return K.svg(s, "Dryer transition duct");
  });

  PIC("insulation", 7, "Vent openings", function () {
    var s = flat();
    s += K.txt(240, 30, "Net free area: assume at least this much is lost", 13, "#10241F", "middle", 700);
    s += K.bars([["Open hole", 100, "#9EC5E8", 0, "100%"], ["Screen", 75, "#6FA8D6", 0, "≥ 25% lost"], ["Screen + louvers", 50, "#3D6FB5", 0, "≥ 50% lost"]], 150, 70, 2.4, 60);
    s += K.lbl([150 + 75 * 2.4, 140], 30, 60, "Screens: −25%", "screens cut") + K.lbl([150 + 50 * 2.4, 200], 30, 60, "Screens + louvers: −50%", "louvers or grilles");
    return K.svg(s, "Vent net free area");
  });

  PIC("insulation", 7, "Windows", function () {
    var s = flat();
    s += K.card(8, 26, 228, 266, "Existing house") + K.card(244, 26, 228, 266, "Replacement window");
    s += K.R(60, 80, 120, 150, C.wood) + K.R(72, 92, 96, 60, "#BFE0F2") + K.R(72, 158, 96, 60, "#BFE0F2") + K.ok([190, 80]);
    s += K.R(300, 80, 120, 150, "#F4F4F2") + K.R(312, 92, 96, 126, "#9EC5E8") + K.R(380, 196, 60, 30, "#F6D65A") + K.txt(410, 215, "CODE", 10, "#10241F", "middle", 800);
    s += K.lbl([120, 160], 0, 90, "Need not meet current energy rules", "existing houses") +
      K.lbl([410, 210], -60, 60, "Replacements may have to", "replacement windows");
    return K.svg(s, "Windows and energy rules");
  });

  PIC("insulation", 7, "Basements", function () {
    var s = flat();
    s += K.soil(0, 40, 60, 260) + K.soil(420, 40, 60, 260) + K.R(60, 40, 360, 240, "#F7F3EA") + K.R(60, 270, 360, 30, C.conc);
    s += K.R(60, 40, 14, 230, C.dry) + K.R(406, 40, 14, 230, C.dry) + K.R(74, 250, 332, 20, "#FFFFFF");
    s += '<path d="M76 240 q20 -12 40 0 q20 12 40 0" fill="none" stroke="#8E7350" stroke-width="5" opacity=".5"/><circle cx="380" cy="244" r="8" fill="#2E4A2E" opacity=".6"/>';
    s += K.R(230, 60, 14, 210, C.steel) + K.R(230, 180, 14, 40, "#A0522D", ' fill-opacity=".7"') + K.R(320, 210, 40, 50, "#E9EEF2") + K.txt(340, 240, "DH", 11, "#10241F", "middle", 800);
    s += K.circ(110, 120, 2, "#A0522D") + K.circ(110, 160, 2, "#A0522D");
    s += K.drops(20, 150, 2);
    s += K.lbl([96, 240], -10, -60, "Stains and growth near the floor", "stains") +
      K.lbl([110, 140], 70, -60, "Rusty drywall and trim nails", "rusty drywall") +
      K.lbl([237, 200], 60, -40, "Rust on metal columns", "rust on metal") +
      K.lbl([340, 230], 50, 30, "Dehumidifier always running;\nmusty smell", "dehumidifier") +
      K.lbl([30, 160], 30, 100, "Stop all water entry\nbefore finishing", "liquid water entry");
    return K.svg(s, "Moisture signs in a finished basement");
  });
})();
