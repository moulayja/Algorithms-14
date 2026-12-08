// Insulation and Ventilation: pictures for single slides. Key: "insulation|lesson|Section title|fact number".
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }
  var warm = "#D9534F", cold = "#2F7FB8";
  function two(a, b) { return K.card(8, 26, 228, 266, a) + K.card(244, 26, 228, 266, b); }

  PIC("insulation", 0, "Terms|1", function () {
    var s = flat();
    s += K.txt(240, 24, "Wall seen from above", 12, "#10241F", "middle", 700);
    s += K.R(40, 110, 400, 10, C.osb) + K.R(40, 200, 400, 8, C.dry);
    for (var x = 40; x < 440; x += 100) { s += K.R(x, 120, 16, 80, C.wood); if (x + 16 < 440) s += K.fluff(x + 16, 120, 84, 80); }
    s += K.arrow([48, 230], [48, 90], warm) + K.arrow([148, 230], [148, 90], warm) + K.arrow([248, 230], [248, 90], warm);
    s += K.arrow([100, 230], [100, 196], warm) + K.arrow([200, 230], [200, 196], warm);
    s += K.lbl([148, 160], 40, 110, "Heat bridges through the wood", "thermal bridging") +
      K.lbl([248, 160], 100, -100, "2x4 ≈ R-4.4, 2x6 ≈ R-6.9:\nwood is a poor insulator", "2x4 is about");
    return K.svg(s, "Thermal bridging through studs");
  });

  PIC("insulation", 0, "Terms|2", function () {
    var s = flat();
    s += K.soil(220, 150, 260, 150) + '<path d="M220 150 h260" stroke="' + C.grass + '" stroke-width="5"/>' + K.R(0, 60, 210, 230, "#FBF8F2", ' stroke-width="0"');
    s += K.R(200, 60, 20, 230, C.conc) + K.R(0, 280, 220, 12, C.conc);
    s += K.dim([240, 60], [240, 150], "above", 6, 0, "start") + K.dim([240, 150], [240, 280], "≥ 50% below", 6, 0, "start");
    s += K.lbl([100, 170], -20, -60, "Conditioned space inside", "enclosing conditioned") + K.lbl([210, 220], 100, 50, "Basement wall: at least 50%\nbelow grade", "basement wall");
    return K.svg(s, "What counts as a basement wall");
  });

  PIC("insulation", 0, "Terms|3", function () {
    var s = flat(), x = function (p) { return 60 + (Math.log(p) / Math.LN10 + 2) * 120; };
    s += K.txt(240, 28, "Vapor permeance (perm), log scale", 13, "#10241F", "middle", 700);
    s += K.R(x(0.01), 120, x(0.1) - x(0.01), 40, "#3D6FB5") + K.R(x(0.1), 120, x(1) - x(0.1), 40, "#6FA8D6") + K.R(x(1), 120, x(10) - x(1), 40, "#BFE0F2");
    [0.01, 0.1, 1, 10].forEach(function (p) { s += K.txt(x(p), 178, String(p), 11, "#4A5A63", "middle", 700); });
    s += K.txt((x(0.01) + x(0.1)) / 2, 145, "Class I", 12, "#fff", "middle", 800) + K.txt((x(0.1) + x(1)) / 2, 145, "Class II", 12, "#10241F", "middle", 800) + K.txt((x(1) + x(10)) / 2, 145, "Class III", 12, "#10241F", "middle", 800);
    s += K.lbl([(x(0.01) + x(0.1)) / 2, 160], 0, 70, "≤ 0.1 perm: poly, foil", "class i 0.1") +
      K.lbl([(x(0.1) + x(1)) / 2, 160], 0, 100, "0.1–1.0: kraft facing", "class ii") +
      K.lbl([(x(1) + x(10)) / 2, 120], 0, -60, "1.0–10: latex paint", "class iii");
    return K.svg(s, "Vapor retarder classes");
  });

  PIC("insulation", 0, "Terms|4", function () {
    var s = flat();
    s += K.R(60, 40, 40, 240, "#B85C4A") + K.R(130, 40, 6, 240, "#F0F2F4") + K.R(136, 40, 16, 240, C.osb) + K.fluff(152, 40, 110, 240) + K.R(262, 40, 12, 240, C.dry);
    for (var i = 0; i < 4; i++) s += K.arrow([300, 80 + i * 50], [40, 80 + i * 50], "#7A8A9C");
    s += K.drops(108, 120, 1) + K.arrow([30, 200], [124, 200], cold) + K.bad([126, 220]);
    s += K.lbl([80, 70], -30, -40, "Brick, siding, felt, batts:\nvapor passes", "brick, wood") +
      K.lbl([133, 160], 60, -110, "House wrap: vapor out,\nliquid water stopped", "house wraps");
    return K.svg(s, "What lets vapor pass");
  });

  PIC("insulation", 0, "Climate zones|1", function () {
    var s = flat() + two("Zones 1–3 (hot)", "Zones 5–8, Marine 4 (cold)");
    [[30, 0], [266, 1]].forEach(function (c) { var x = c[0]; s += K.R(x, 50, 30, 230, "#E2C9A8") + K.fluff(x + 34, 50, 120, 230) + K.R(x + 154, 50, 12, 230, C.dry); if (c[1]) s += K.R(x + 150, 50, 4, 230, "#3D6FB5"); });
    s += K.lbl([120, 160], 0, 110, "No vapor retarder needed\nor recommended", "zones 1 to 3") +
      K.lbl([418, 160], -20, 110, "Class I or II on the inside\n(warm-in-winter side)", "zones 5 to 8");
    return K.svg(s, "Wall vapor retarders by climate");
  });

  PIC("insulation", 0, "Climate zones|2", function () {
    var s = flat() + K.house2d();
    s += K.R(68, 102, 344, 3, "#3D6FB5") + K.arrow([20, 132], [70, 112], cold) + K.R(230, 26, 20, 8, "#3E4247");
    s += K.lbl([240, 104], 0, 70, "Zones 6–8: vapor retarder on the attic floor\nallows the reduced 1:300 vent ratio", "zones 6 to 8") +
      K.lbl([240, 30], 80, -10, "Well ventilated: none needed", "well ventilated");
    return K.svg(s, "Attic vapor retarder");
  });

  PIC("insulation", 1, "|3", function () {
    var s = flat();
    s += K.R(200, 30, 30, 250, "#9EC5E8") + K.R(230, 30, 240, 250, "#E6EEF4", ' stroke-width="0"') + K.R(10, 30, 190, 250, "#FFF1E6", ' stroke-width="0"');
    for (var i = 0; i < 3; i++) s += K.arrow([40, 80 + i * 70], [192, 80 + i * 70], warm);
    s += K.drops(186, 100, 1) + K.drops(186, 170, 1) + K.drops(186, 240, 1);
    s += '<text x="330" y="160" font-size="40" fill="#9EC5E8">❄</text>';
    s += K.lbl([100, 80], 0, -30, "Warm, moist air", "warm moist air") + K.lbl([200, 170], 60, 80, "Surface colder than the\ndew point: water forms", "dew point");
    return K.svg(s, "Condensation at the dew point");
  });

  PIC("insulation", 1, "Book example: crawl space mold (warm, moist climate 3A in summer)|1", function () {
    var s = flat() + two("Cold climate, winter", "Hot humid climate, summer");
    [[20, 1], [256, 0]].forEach(function (c) {
      var x = c[0];
      s += K.R(x, 80, 200, 70, c[1] ? "#FFF1E6" : "#EAF3FA") + K.R(x, 150, 200, 12, C.wood2) + K.fluff(x, 162, 200, 30) + K.R(x, 160, 200, 3, "#2B2B2B") + K.R(x, 192, 200, 70, c[1] ? "#E6EEF4" : "#FFF1E6");
      s += c[1] ? K.arrow([x + 100, 110], [x + 100, 150], warm) + K.ok([x + 170, 120]) : K.arrow([x + 100, 250], [x + 100, 200], warm) + K.drops(x + 70, 170, 4) + K.bad([x + 170, 120]);
    });
    s += K.lbl([120, 160], 0, 110, "Same retarder facing up: OK", "a moisture solution") + K.lbl([356, 176], 0, 90, "Damage: water trapped", "cause damage");
    return K.svg(s, "One climate's fix is another's problem");
  });

  PIC("insulation", 2, "Loose fill|1", function () {
    var s = flat();
    for (var x = 40; x <= 440; x += 100) s += K.R(x - 6, 80, 12, 40, C.wood);
    s += K.fluff(40, 30, 400, 50, "#B6A88E") + K.path("M40 120 Q90 150 140 120 Q190 150 240 120 Q290 150 340 120 Q390 150 440 120", "none", "#10241F", 1.4) + K.path("M40 126 Q90 156 140 126 Q190 156 240 126 Q290 156 340 126 Q390 156 440 126", "none", C.dry, 6);
    s += K.dim([40, 180], [140, 180], "24\"", 0, 16);
    s += K.lbl([90, 140], 0, 80, "Heavy cellulose / mineral wool:\nsagging drywall on 24\" framing", "sagging drywall");
    return K.svg(s, "Heavy insulation sags ceilings");
  });

  PIC("insulation", 2, "Others|1", function () {
    var s = flat();
    for (var i = 0; i < 120; i++) s += '<circle cx="' + (60 + (i * 37) % 360) + '" cy="' + (140 + (i * 23) % 100) + '" r="' + (3 + (i % 3)) + '" fill="#FAFAF7" stroke="#B9BCC0" stroke-width=".8"/>';
    s += K.lbl([240, 190], 0, -110, "Perlite: white, gravel-like, ~R-2.4;\nnot an asbestos concern", "perlite");
    return K.svg(s, "Perlite");
  });

  PIC("insulation", 2, "Others|2", function () {
    var s = flat();
    s += K.R(100, 30, 280, 250, "#D9C8A6");
    for (var y = 50; y < 280; y += 20) s += K.line([100, y], [380, y], "#B8A27A", 1);
    [[160, 80], [260, 80], [160, 200], [260, 200], [340, 140]].forEach(function (p) { s += K.circ(p[0], p[1], 7, "#EEE6D2"); });
    s += K.lbl([260, 80], 60, -40, "UFFI: foam pumped into walls through\nholes, 1970s to early 1980s", "urea-formaldehyde") +
      K.lbl([160, 200], -60, 70, "Stopped: formaldehyde off-gassing", "off-gassing");
    return K.svg(s, "Urea-formaldehyde foam");
  });

  PIC("insulation", 2, "Report these|0", function () {
    var s = flat() + two("Older house", "Newer house");
    s += K.R(40, 180, 160, 10, C.wood2) + K.fluff(40, 160, 160, 20) + K.R(276, 180, 160, 10, C.wood2) + K.fluff(276, 150, 160, 30);
    s += K.dim([216, 160], [216, 180], "", 0, 0) + K.ok([120, 110]) + K.bad([356, 110]);
    s += K.lbl([120, 170], 0, 70, "Below today's level: not a\ndefect; may suggest upgrading", "recommend upgrading") +
      K.lbl([356, 165], 0, 80, "Below the standard it was\nbuilt to: a defect", "only a defect in newer");
    return K.svg(s, "Less insulation than current standards");
  });

  PIC("insulation", 2, "Report these|8", function () {
    var s = flat();
    s += K.card(8, 26, 150, 266, "Faced the wrong way") + K.card(166, 26, 150, 266, "Two retarders") + K.card(324, 26, 148, 266, "Exposed kraft");
    s += K.R(20, 50, 20, 230, "#E2C9A8") + K.R(40, 50, 4, 230, "#C9A15E") + K.fluff(44, 50, 80, 230) + K.R(124, 50, 12, 230, C.dry) + K.bad([84, 60]) + '<text x="16" y="44" font-size="12" fill="#2F7FB8">cold</text>';
    s += K.R(180, 50, 20, 230, "#E2C9A8") + K.R(200, 50, 4, 230, "#3D6FB5") + K.fluff(204, 50, 76, 230) + K.R(280, 50, 4, 230, "#3D6FB5") + K.R(284, 50, 12, 230, C.dry) + K.bad([242, 60]);
    s += K.R(340, 50, 110, 140, "#C9A15E") + K.path("M380 230 q6 -20 12 -6 q4 -16 12 0 q8 10 -4 22 h-16 q-10 -6 -4 -16", "#F2994A") + K.bad([430, 60]);
    s += K.lbl([42, 160], 30, 100, "Facing the cold side", "facing the cold side") + K.lbl([242, 160], 0, 100, "More than one", "more than one") + K.lbl([395, 120], 0, 130, "Fire hazard", "exposed kraft");
    return K.svg(s, "Vapor retarder defects");
  });

  PIC("insulation", 3, "Fenestration (windows, doors, skylights)|1", function () {
    var s = flat();
    s += K.R(150, 40, 180, 220, "#F4F4F2") + K.R(166, 56, 148, 188, "#9EC5E8");
    s += K.R(250, 120, 150, 70, "#FFFFFF") + K.txt(325, 146, "Minimum R", 12, "#10241F", "middle", 800) + K.txt(325, 170, "~2.5 warm → 3.1 cold", 11, "#10241F", "middle", 600);
    s += K.lbl([325, 155], 0, 90, "Minimum: about R-2.5 (warm)\nto R-3.1 (cold climates)", "minimum fenestration") +
      K.lbl([200, 100], -100, -40, "Judging R-values and Low-E:\nout of scope", "out of scope");
    return K.svg(s, "Window minimums");
  });

  PIC("insulation", 5, "Kitchen exhaust|3", function () {
    var s = flat() + K.house2d();
    s += K.poly([[100, 170], [170, 170], [160, 150], [110, 150]], "#B9C0C6") + K.path("M135 150 q0 -20 10 -30 q10 -10 0 -20 q-10 -10 10 -20", "none", "#C9CDD2", 10) + K.bad([150, 84]);
    s += K.R(300, 150, 70, 30, "#C99A5B") + K.R(310, 180, 50, 10, "#B9C0C6") + K.arrow([335, 176], [335, 156], "#8E8676") + K.bad([380, 160]);
    s += K.lbl([150, 100], -60, -60, "Plastic or flex duct, ending\ninside (attic counts as inside)", "plastic or flex") +
      K.lbl([335, 165], 20, 60, "Fan blowing into the cabinet", "into the cabinet") +
      K.lbl([135, 168], -30, 70, "Missing grease filters, stuck\ndamper, small duct", "grease filters");
    return K.svg(s, "Kitchen exhaust defects");
  });

  PIC("insulation", 5, "Bathroom exhaust|2", function () {
    var s = flat() + K.house2d();
    s += K.R(300, 112, 40, 8, "#C9CDD2") + K.path("M320 104 q0 -20 20 -24", "none", "#C9CDD2", 10) + K.arrow([344, 78], [370, 70], "#8E8676") + K.bad([380, 82]);
    s += K.R(120, 112, 40, 8, "#C9CDD2") + K.path("M140 104 q-30 0 -60 14", "none", "#C9CDD2", 10) + K.bad([90, 104]);
    s += K.lbl([360, 74], 40, -40, "Ends in the attic (or disconnected)", "ending in the attic") + K.lbl([84, 112], -20, 60, "Ends at the soffit", "soffit");
    return K.svg(s, "Bath fan defects");
  });

  PIC("insulation", 6, "Attics|1", function () {
    var s = flat() + two("What it looks like", "What actually vents");
    s += K.R(60, 90, 120, 120, "#E7E7E7") + K.R(100, 130, 40, 40, "#3E4247", ' fill-opacity=".5"');
    for (var i = 0; i < 10; i++) s += K.line([66, 98 + i * 11], [174, 98 + i * 11], "#9AA6B1", 2);
    s += K.R(316, 130, 40, 40, "#3E4247") + K.bad([200, 100]);
    s += K.lbl([120, 150], 0, 100, "Big cover over a small hole:\na common defect", "vent cover") +
      K.lbl([336, 150], 0, 90, "Net free area from the maker;\nscreens and louvers cut it", "net free area comes") +
      K.lbl([336, 130], 0, -70, "You estimate, not calculate", "estimate");
    return K.svg(s, "Estimating vent area");
  });

  PIC("insulation", 6, "Attics|3", function () {
    var s = flat() + K.house2d({ room: "#FFF4EC" });
    s += K.R(330, 66, 30, 14, "#5E6A75") + K.arrow([345, 66], [380, 30], "#7A8A9C");
    s += K.arrow([200, 160], [200, 100], warm) + K.R(360, 150, 34, 56, "#C9CDD2") + K.path("M377 150 v-46", "none", "#9AA6B1", 5) + K.arrow([370, 140], [330, 110], "#8E8676");
    s += K.lbl([345, 73], -60, -50, "Power attic fan", "power attic fans") +
      K.lbl([200, 130], -80, 40, "Pulls conditioned house air\nup through leaks", "conditioned air") +
      K.lbl([377, 170], 40, 50, "...and can pull combustion gases\nfrom fuel appliances", "combustion gases");
    return K.svg(s, "Power attic fan risks");
  });

  PIC("insulation", 6, "Attics|4", function () {
    var s = flat() + K.house2d();
    s += K.fluff(56, 106, 30, 18) + K.bad([60, 128]) + K.R(230, 28, 20, 8, "#3E4247") + K.bad([270, 30]);
    s += K.lbl([60, 128], -20, 60, "Eave vents blocked by\ninsulation or paint", "eave vents blocked") +
      K.lbl([270, 30], 60, 10, "Ridge vent with no intake", "ridge vent with no intake") +
      K.lbl([240, 150], 0, 10, "Too little vent area; covers over small holes", "too little vent area");
    return K.svg(s, "Attic vent defects");
  });

  PIC("insulation", 6, "Closed (unvented) attics|1", function () {
    var s = flat() + K.house2d({ ins: false, attic: "#FBF3E4" });
    s += K.path("M44 118 L240 44 L436 118", "none", "#E8C65A", 14) + K.R(60, 112, 20, 6, "#3E4247") + K.bad([70, 100]) + K.bad([300, 80]);
    s += K.lbl([70, 100], -20, 70, "Openings to outside not sealed", "openings to outside") +
      K.lbl([300, 80], 80, -40, "Foam not covered by an ignition\nor thermal barrier", "not covered") +
      K.lbl([240, 150], 0, 10, "Vapor retarder missing or wrong", "vapor retarder missing");
    return K.svg(s, "Closed attic defects");
  });

  PIC("insulation", 6, "Vented crawl spaces|1", function () {
    var s = flat();
    s += K.soil(0, 200, 480, 100) + K.R(60, 60, 30, 200, C.conc) + K.R(390, 60, 30, 200, C.conc) + K.R(60, 50, 360, 14, C.wood2);
    s += K.path("M90 120 V200 H230", "none", "#2B2B2B", 4) + K.path("M210 204 H390 V130", "none", "#3A3A3A", 4);
    s += K.dim([210, 222], [230, 222], "6\"", 0, 16);
    s += K.lbl([300, 204], 30, 40, "Ground cover ≥ 6 mil (10–12 mil\nreinforced is more realistic)", "6 mil") +
      K.lbl([220, 204], -40, -80, "Seams lapped ~6\"", "seams lapped") + K.lbl([90, 150], 60, -50, "Up the walls", "up the walls");
    return K.svg(s, "Crawl space ground cover");
  });

  PIC("insulation", 6, "Vented crawl spaces|2", function () {
    var s = flat() + K.house2d({ crawlCol: "#E3D8C0" });
    s += K.R(56, 232, 12, 10, "#3E4247") + K.fluff(40, 230, 20, 14, "#7FB069") + K.bad([40, 250]);
    s += K.R(150, 262, 60, 6, "#5E5040") + K.path("M240 264 l30 -4 l10 6 l-40 2 z", "#2B2B2B") + '<circle cx="330" cy="212" r="6" fill="#2E4A2E" opacity=".7"/><circle cx="345" cy="214" r="4" fill="#2E4A2E" opacity=".7"/>';
    s += K.lbl([40, 250], 20, 30, "Blocked / too few vents", "blocked vents") + K.lbl([180, 264], 0, 24, "Wet soil", "wet soil") +
      K.lbl([260, 264], 70, 26, "Torn or missing ground cover", "torn ground cover") + K.lbl([336, 212], 60, -60, "Wood rot, fungal growth", "wood rot");
    return K.svg(s, "Crawl space defects");
  });

  PIC("insulation", 6, "Closed (conditioned) crawl spaces|1", function () {
    var s = flat() + K.house2d({ crawlCol: "#EAF3FA" });
    s += K.path("M72 262 h120 l10 -6 l10 6 h196", "none", "#2B2B2B", 4) + K.R(412, 232, 12, 10, "#3E4247") + K.bad([206, 248]) + K.bad([430, 250]) + K.bad([86, 236]);
    s += K.R(72, 220, 8, 40, C.foam);
    s += K.lbl([206, 250], -20, 40, "Torn or unsealed vapor retarder", "torn or unsealed") + K.lbl([430, 250], 20, 30, "Openings not sealed", "openings not sealed") +
      K.lbl([86, 236], -40, -80, "Foam not protected; loose\ninsulation; no air supply", "foam not protected");
    return K.svg(s, "Closed crawl defects");
  });

  PIC("insulation", 7, "Installing insulation right|1", function () {
    var s = flat() + two("Full height", "Compressed");
    s += K.R(40, 200, 160, 10, C.wood2) + K.fluff(40, 140, 160, 60) + K.R(276, 200, 160, 10, C.wood2) + K.fluff(276, 180, 160, 20) + K.path("M330 120 l40 0 l10 50 l-50 0 z", "#2B2E35");
    s += K.lbl([120, 170], 0, 80, "Full R-value", "lowers r-value") + K.lbl([356, 190], 0, 70, "Any compression lowers R;\nfoot traffic is normal, widespread\nis not", "compression");
    return K.svg(s, "Compressed insulation");
  });

  PIC("insulation", 7, "Installing insulation right|2", function () {
    var s = flat();
    s += K.R(20, 200, 440, 12, C.wood2);
    for (var i = 0; i < 120; i++) { var x = 30 + (i * 53) % 420, y = 160 + (i * 29) % 40; s += '<rect x="' + x + '" y="' + y + '" width="7" height="4" rx="1" fill="#B8A36A" transform="rotate(' + ((i * 47) % 90) + " " + x + " " + y + ')"/>'; }
    s += K.person(380, 150, 0.9, "#6A8A3A");
    s += K.lbl([380, 100], -40, -60, "Removal: qualified abatement\ncontractor only", "abatement") +
      K.lbl([150, 180], 0, 80, "Vermiculite itself rarely has asbestos; much\ncame from a mine that did", "vermiculite itself");
    return K.svg(s, "Asbestos-containing insulation");
  });

  PIC("insulation", 7, "Installing insulation right|3", function () {
    var s = flat() + two("Old recessed light", "IC rated, air sealed");
    [[20, 0], [256, 1]].forEach(function (c) {
      var x = c[0];
      s += K.R(x, 180, 200, 10, C.dry) + K.fluff(x, 120, 200, 60) + K.poly([[x + 80, 190], [x + 120, 190], [x + 114, 140], [x + 86, 140]], "#C9CDD2");
      s += c[1] ? K.ok([x + 100, 90]) : K.arrow([x + 100, 180], [x + 100, 80], warm) + K.arrow([x + 80, 180], [x + 60, 80], warm);
    });
    s += K.lbl([120, 100], 0, 150, "Leaks house air into the attic", "not air sealed") + K.lbl([356, 160], 0, 90, "Insulation contact (IC) rated,\nair sealed: or avoid them", "insulation contact");
    return K.svg(s, "Recessed lights in insulated ceilings");
  });

  PIC("insulation", 7, "Radiant barriers|1", function () {
    var s = flat();
    s += K.R(180, 90, 100, 120, "#C9CDD2") + K.R(176, 80, 108, 14, "#9AA6B1") + K.txt(230, 160, "RADIANT", 11, "#10241F", "middle", 800) + K.txt(230, 176, "PAINT", 11, "#10241F", "middle", 800);
    s += K.txt(330, 150, "?", 40, C.red, "middle", 800);
    s += K.lbl([230, 150], -80, 90, "Some paints may not really work\nas radiant barriers", "radiant barrier paints");
    return K.svg(s, "Radiant barrier paint");
  });

  PIC("insulation", 7, "Dryer ducts|1", function () {
    var s = flat();
    s += K.R(60, 126, 200, 28, "#C9CDD2") + K.R(236, 118, 190, 44, "#B9C0C6") + K.R(236, 126, 24, 28, "#C9CDD2", ' fill-opacity=".6" stroke-dasharray="3 2"') + K.arrow([80, 100], [420, 100], cold);
    s += K.txt(150, 190, "upstream: smaller end", 11, "#10241F", "middle", 700) + K.txt(340, 190, "downstream: larger end", 11, "#10241F", "middle", 700);
    s += K.lbl([240, 140], 0, 90, "Smaller end into larger end,\npointing with the air flow", "smaller end into larger");
    return K.svg(s, "Dryer duct joints");
  });

  PIC("insulation", 7, "Dryer ducts|2", function () {
    var s = flat() + two("Right size", "Too big");
    s += K.R(40, 140, 170, 30, "#C9CDD2") + K.arrow([50, 155], [200, 155], cold) + K.R(270, 120, 180, 70, "#C9CDD2") + K.arrow([280, 155], [330, 155], cold);
    for (var i = 0; i < 8; i++) s += K.circ(340 + (i * 13) % 100, 176 + (i % 3) * 4, 4, "#E0DCD4");
    s += K.lbl([360, 176], 0, 70, "Air slows; lint settles", "slow the air");
    return K.svg(s, "Oversized dryer duct");
  });

  PIC("insulation", 7, "Windows|1", function () {
    var s = flat(), x0 = 70;
    s += K.txt(240, 30, "Payback on energy savings", 13, "#10241F", "middle", 700);
    s += K.line([x0, 200], [440, 200], "#10241F", 2);
    [0, 10, 20, 30, 40].forEach(function (y, i) { s += K.line([x0 + i * 90, 196], [x0 + i * 90, 204], "#10241F", 2) + K.txt(x0 + i * 90, 222, y + " yr", 11, "#4A5A63", "middle", 600); });
    s += K.R(x0, 150, 300, 30, "#F2C14E") + K.R(x0 - 50, 140, 40, 50, "#9EC5E8");
    s += K.lbl([x0 + 300, 165], 20, -70, "Usually decades to pay back:\nquestionable on savings alone", "decades");
    return K.svg(s, "Window replacement payback");
  });

  PIC("insulation", 7, "Basements|2", function () {
    var s = flat() + K.house2d({ base: "slab" });
    s += K.R(230, 28, 20, 8, "#3E4247") + K.ok([270, 30]) + K.drops(160, 236, 3) + K.bad([210, 246]);
    s += K.lbl([270, 30], 60, 10, "Attic ventilation fixed...", "attic ventilation") + K.lbl([190, 246], -60, 30, "...but water still gets in below", "may not solve");
    return K.svg(s, "Fixing one system may not be enough");
  });
})();
