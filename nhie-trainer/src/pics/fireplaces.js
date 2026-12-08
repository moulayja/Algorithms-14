// Fireplaces and chimneys, all lessons.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, RED = L.RED, BLU = L.BLU, cards = L.cards;
  function flame(x, y, col, h) { h = h || 20; return K.path("M" + x + " " + y + " q-8 -" + h * 0.6 + " 0 -" + h + " q8 " + h * 0.4 + " 0 " + h, col || "#3D7BD9", "#10241F", 1); }
  var BR = "#B8693D", FB = "#E2B48A", DK = "#2B2E35", ST = "#5E6A75", MT = "#9AA6B1";
  // side section of a masonry fireplace and chimney; room on the left
  function mas(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, "#E7F1F8", ' stroke-width="0"') + K.R(0, 80, 200, 124, C.wall) + K.R(0, 212, 480, 88, "#D8CBB4", ' stroke-width="0"');
    s += K.poly([[0, 70], [480, 30], [480, 42], [0, 82]], C.roof);
    s += K.R(230, 8, 90, 104, BR) + K.R(200, 104, 130, 100, BR) + K.R(210, 204, 110, 58, BR) + K.R(190, 262, 150, 24, C.conc);
    s += K.R(258, 0, 34, 112, "#D9B99A") + K.R(222, 8, 106, 8, C.conc);
    s += K.poly([[206, 132], [294, 132], [292, 108], [258, 100]], "#5E5550") + K.R(200, 138, 82, 62, DK) + K.R(282, 132, 14, 68, FB) + K.R(206, 192, 76, 8, FB);
    s += K.line([214, 130], [244, 118], ST, 4) + K.R(194, 130, 24, 8, ST);
    s += K.R(0, 204, 210, 8, C.wood) + K.R(140, 196, 62, 8, FB) + K.R(200, 196, 82, 8, FB) + K.R(176, 112, 24, 6, C.wood2);
    s += K.R(296, 232, 16, 16, ST) + K.R(230, 196, 14, 6, DK);
    if (o.fire) s += flame(230, 190, "#F2A23A", 26) + flame(250, 190, "#E9B30C", 32);
    return s;
  }
  function room() { return flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 260, 480, 40, C.wood, ' stroke-width="0"'); }
  // front view of a fireplace in a room
  function front() {
    var s = room() + K.R(140, 60, 200, 200, BR) + K.R(190, 150, 100, 90, DK) + K.R(180, 144, 120, 8, ST) + K.R(100, 252, 280, 10, FB) + K.R(150, 110, 180, 10, C.wood2);
    return s;
  }

  // ---- L0
  PIC("fireplaces", 0, "What counts", function () {
    var g = cards(["Fireplace", "Gas look-alike", "Two types", "Stoves, heaters", "Hidden parts"]), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 40, c[1] - 50, 80, 60, BR) + K.R(c[0] - 26, c[1] - 30, 52, 40, DK) + flame(c[0], c[1] + 6, "#F2A23A", 22);
    c = g.c(1); s += K.R(c[0] - 40, c[1] - 50, 80, 60, "#3E4247") + K.R(c[0] - 26, c[1] - 30, 52, 40, DK) + flame(c[0], c[1] + 6, "#3D7BD9", 18);
    c = g.c(2); s += K.R(c[0] - 60, c[1] - 50, 50, 60, BR) + K.R(c[0] + 10, c[1] - 50, 50, 60, MT);
    c = g.c(3); s += K.R(c[0] - 24, c[1] - 40, 48, 50, "#3E4247", ' rx="6"') + K.R(c[0] - 4, c[1] - 60, 8, 20, ST);
    c = g.c(4); s += K.R(c[0] - 14, c[1] - 60, 28, 70, BR, ' stroke-dasharray="4 3" fill-opacity=".4"');
    var T = [["Solid fuel only", "opening at the base"], ["Gas/oil: decorative", "decorative appliances"], ["Masonry or prefab", "two types"], ["Stoves: door closed", "masonry heaters"], ["Visible parts only", "much of a chimney"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 16], 0, 30, t[0], t[1]); });
    return K.svg(s, "What counts as a fireplace");
  });
  PIC("fireplaces", 0, "Words", function () {
    var s = mas() + K.poly([[320, 40], [350, 30], [320, 56]], "#7D8A96") + K.R(316, 70, 18, 6, BR) + K.R(254, -4, 42, 6, ST) + K.R(286, 70, 6, 30, "#3E3A36");
    s += K.lbl([275, 60], 80, 20, "Chimney holds flues", "flue: the passage") + K.lbl([230, 12], -40, 20, "Crown: top around flue", "crown (cap)") +
      K.lbl([335, 40], 40, -20, "Cricket: chimney > 30\" wide", "cricket (saddle)") + K.lbl([260, 116], -110, -70, "Damper, firebox, throat, smoke chamber", "smoke chamber:") +
      K.lbl([325, 73], 50, 40, "Corbel; spark arrestor", "corbel:") + K.lbl([240, 170], -130, 10, "Rumford: tall, shallow", "rumford") + K.lbl([289, 90], 60, 90, "Creosote: flammable", "creosote:");
    return K.svg(s, "Fireplace words");
  });

  // ---- L1 Masonry construction
  PIC("fireplaces", 1, "Footing", function () {
    var s = mas() + K.dim([190, 292], [340, 292], "", 0, 0);
    s += K.lbl([265, 274], 80, 0, "≥ 12\" thick, 6\" past all sides", "12 inches thick");
    return K.svg(s, "Footing");
  });
  PIC("fireplaces", 1, "Hearth and hearth extension", function () {
    var s = mas() + K.dim([140, 186], [200, 186], "16–20\"", 0, -4);
    s += K.lbl([240, 200], 60, 40, "Hearth ≥ 4\" thick, 20\" deep", "20 inches deep") + K.lbl([170, 200], -60, 40, "Extension 16/8 or 20/12", "hearth extension:");
    return K.svg(s, "Hearth");
  });
  PIC("fireplaces", 1, "Firebox", function () {
    var s = mas() + K.path("M290 150 l-4 10 l4 10", "none", RED, 2) + K.R(282, 132, 14, 68, "none", ' stroke="#10241F"');
    s += K.lbl([289, 140], 80, -30, "8\" + 2\" firebrick, or 10\"", "2 inch firebrick") + K.lbl([290, 160], 80, 20, "Cracks, missing mortar", "missing mortar") + K.lbl([240, 170], -130, 0, "Steel liners: rust, burn-through", "steel firebox liners");
    return K.svg(s, "Firebox");
  });
  PIC("fireplaces", 1, "Lintel, throat, damper, smoke chamber", function () {
    var s = mas() + pipeGas();
    s += K.lbl([206, 134], -60, 50, "Lintel: 4\" bearing each side", "lintel bears") + K.lbl([240, 122], -120, -40, "Throat ≥ 8\" over lintel", "throat at least") +
      K.lbl([229, 124], -80, -80, "Damper works from room", "damper operable") + K.lbl([270, 108], 90, -40, "Smoke chamber parged", "parged") +
      K.lbl([304, 240], 60, 10, "Ash dump, cleanout door", "ash dump") + K.lbl([296, 186], 70, -20, "Gas lighter pipe sealed", "log lighter");
    return K.svg(s, "Lintel, throat and damper");
  });
  function pipeGas() { return K.path("M340 186 H284", "none", "#E9B30C", 3) + K.R(340, 180, 12, 12, "#B1342A"); }
  PIC("fireplaces", 1, "Clearances", function () {
    var s = mas() + K.R(196, 104, 4, 100, C.wood) + K.R(330, 104, 4, 100, C.wood) + K.R(160, 60, 0, 0, "#fff") + K.path("M196 120 q-10 -30 10 -60", "none", "#5E5550", 6, ' opacity=".5"');
    s += K.lbl([332, 150], 60, 40, "Framing 2\" sides, 4\" back", "wood framing") + K.lbl([188, 115], -60, -20, "Mantel ≥ 6\" from opening", "mantel") + K.lbl([200, 80], -80, -40, "Smoke stains: draft issue", "smoke stains");
    return K.svg(s, "Clearances");
  });

  // ---- L2 Draft, air, doors
  PIC("fireplaces", 2, "Efficiency", function () {
    var s = mas({ fire: true }) + K.arrow([275, 120], [275, 20], RED, 3) + K.arrow([100, 150], [190, 170], BLU, 3) + K.R(196, 140, 6, 60, "#BFE0F2", ' fill-opacity=".8"');
    s += K.lbl([275, 40], 60, -20, "Up to 85% of heat lost", "85%") + K.lbl([199, 170], -100, 60, "Outside air, tight doors help", "outside combustion air and tight");
    return K.svg(s, "Fireplace efficiency");
  });
  PIC("fireplaces", 2, "Outside combustion air (masonry)", function () {
    var s = mas() + K.path("M480 240 H330 M330 240 H310 V200", "none", "#10241F", 10) + K.path("M480 240 H310 V200", "none", "#B9C0C6", 8) + K.R(456, 230, 10, 20, "#7D8A96") + K.R(300, 192, 20, 6, ST);
    s += K.lbl([461, 240], -20, -100, "Intake outdoors; 1/4\" mesh", "intake outdoors") + K.lbl([310, 195], 60, -30, "Outlet in firebox, with damper", "outlet in the back") +
      K.lbl([400, 240], 0, 40, "Duct 6–55 sq in", "6 to 55") + K.lbl([250, 170], -150, 10, "May hurt draft: specialist", "hurt draft");
    return K.svg(s, "Outside combustion air");
  });
  PIC("fireplaces", 2, "Doors", function () {
    var s = front() + K.R(188, 150, 104, 90, "#BFE0F2", ' fill-opacity=".6"') + K.line([240, 150], [240, 240], "#3E4247", 3);
    s += K.lbl([240, 195], 0, -150, "New: tight listed doors", "tight-fitting");
    return K.svg(s, "Fireplace doors");
  });
  PIC("fireplaces", 2, "Why fireplaces draft poorly", function () {
    var g = cards(["Exhaust fans", "Outside wall", "Flue too big", "Too short", "Low vs roofs", "Report it"]), s = flat() + g.s, c;
    c = g.c(0); s += L.fan(c[0], c[1] - 16, 20);
    c = g.c(1); s += K.R(c[0] - 40, c[1] - 50, 30, 60, BR) + K.R(c[0] - 10, c[1] - 50, 10, 60, "#BFE0F2");
    c = g.c(2); s += K.R(c[0] - 30, c[1] - 50, 60, 60, BR) + K.R(c[0] - 24, c[1] - 50, 48, 60, "#D9B99A");
    c = g.c(3); s += K.R(c[0] - 14, c[1] - 20, 28, 30, BR) + K.poly([[c[0] - 60, c[1]], [c[0], c[1] - 40], [c[0] + 60, c[1]]], C.roof, ' fill-opacity=".5"');
    c = g.c(4); s += K.R(c[0] - 50, c[1] - 30, 16, 40, BR) + K.poly([[c[0] - 20, c[1] + 10], [c[0] + 20, c[1] - 50], [c[0] + 60, c[1] + 10]], C.roof) + K.arrow([c[0] - 10, c[1] - 50], [c[0] - 40, c[1] - 30], ST, 2);
    c = g.c(5); s += K.path("M" + (c[0] - 20) + " " + (c[1] - 10) + " q-10 -30 10 -50", "none", "#5E5550", 8, ' opacity=".5"');
    var T = [["Fans pull room air", "depressurization"], ["Cold flue on outside wall", "outside wall"], ["Big flue: gases cool", "flue too big"], ["Short, many offsets", "too short"], ["Below roofs/trees", "lower than nearby"], ["Report smoke stains", "diagnosing"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 14], 0, 28, t[0], t[1]); });
    return K.svg(s, "Why fireplaces draft poorly");
  });

  // ---- L3 Masonry chimneys
  PIC("fireplaces", 3, "Structure", function () {
    var s = mas() + K.R(316, 70, 18, 6, BR) + K.R(310, 30, 4, 80, "#7D8A96");
    s += K.lbl([265, 274], 90, 6, "Footing; steel in seismic areas", "seismic") + K.lbl([235, 40], -60, 40, "Walls ≥ 4\" solid masonry", "one wythe") +
      K.lbl([325, 73], 60, 30, "Corbel ≤ half wall", "corbelling") + K.lbl([230, 50], -80, -30, "No size change near roof/floor", "change of size") + K.lbl([312, 50], 60, -30, "Offset limits", "offsets");
    return K.svg(s, "Chimney structure");
  });
  PIC("fireplaces", 3, "Height and clearance", function () {
    var s = mas() + K.dim([340, 8], [340, 42], "3'", 6, 0, "start") + K.R(316, 60, 4, 40, C.wood);
    s += K.lbl([340, 25], 50, 30, "3' above roof; 2' above within 10'", "3 feet above the roof") + K.lbl([275, 100], -150, -60, "No min height; short = weak", "no minimum height") + K.lbl([318, 80], 60, 60, "2\" to framing; 1\" soffit", "1 inch to soffits");
    return K.svg(s, "Height and clearance");
  });
  PIC("fireplaces", 3, "Liners", function () {
    var s = mas() + K.R(258, 0, 34, 112, "none", ' stroke="#10241F" stroke-width="2"');
    s += K.lbl([275, 6], 60, 20, "Clay liner 4–6\" above crown", "clay liner") + K.lbl([275, 60], 80, 20, "Flue ≥ 1/12 of opening", "1/12") + K.lbl([275, 80], 80, 50, "Own flue per fireplace", "its own flue") +
      K.lbl([275, 40], -120, 50, "Reline: stainless for wood", "relining") + K.lbl([275, 90], -120, 50, "Unlined: sweep", "unlined");
    return K.svg(s, "Flue liners");
  });
  PIC("fireplaces", 3, "Crown", function () {
    var s = mas() + K.R(218, 8, 114, 8, C.conc) + K.path("M218 16 v4 M332 16 v4", "none", "#10241F", 2);
    s += K.lbl([300, 12], 60, 40, "Overhang, drip edge", "drip edge");
    return K.svg(s, "Crown");
  });
  PIC("fireplaces", 3, "Report these", function () {
    var s = mas() + K.path("M240 20 l10 20 l-6 10 l8 16", "none", "#10241F", 2) + K.R(230, 70, 30, 10, "#F4F4F2", ' fill-opacity=".8"') + K.bad([210, 40]);
    s += K.lbl([245, 74], -100, 40, "Cracks, spalling, efflorescence", "spalling");
    return K.svg(s, "Chimney defects");
  });

  // ---- L4 Factory-built
  function prefab(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, "#E7F1F8", ' stroke-width="0"') + K.R(0, 90, 480, 210, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, C.wood);
    s += K.poly([[0, 90], [240, 40], [480, 90], [480, 100], [240, 50], [0, 100]], C.roof) + K.R(0, 140, 480, 8, C.wood2) + K.fluff(0, 120, 480, 20, "#F2DC6B");
    s += K.R(170, 170, 120, 100, MT) + K.R(190, 200, 80, 60, DK) + K.R(270, 196, 6, 64, FB) + K.R(130, 262, 40, 8, FB);
    s += K.R(220, 10, 20, 160, "#C9CED3") + K.R(212, 4, 36, 10, ST) + K.R(214, 56, 32, 6, ST) + K.R(208, 140, 44, 8, "#7D8A96");
    return s;
  }
  PIC("fireplaces", 4, "", function () {
    var s = prefab();
    s += K.lbl([230, 220], 140, -40, "Since 1970s; listed as one system", "since the 1970s") + K.lbl([230, 100], 140, -20, "Life ~15–30 years", "15 to 30 years");
    return K.svg(s, "Factory-built fireplace");
  });
  PIC("fireplaces", 4, "Cabinet and hearth", function () {
    var s = prefab() + K.R(160, 120, 0, 0, "#fff") + K.R(150, 150, 150, 6, C.wood2);
    s += K.lbl([230, 268], 140, 0, "OK on wood floor; 1/2\" framing", "combustible floors") + K.lbl([150, 266], -70, -30, "Hearth board 16/8 or 20/12", "noncombustible board") +
      K.lbl([180, 200], -100, -10, "12\" to sidewall, 48\" in front", "12 inches from a sidewall") + K.lbl([225, 153], -120, -40, "Mantel ≥ 12\" above", "mantel shelf");
    return K.svg(s, "Cabinet and hearth");
  });
  PIC("fireplaces", 4, "Firebox", function () {
    var s = prefab() + K.path("M273 210 l-3 10 l3 10", "none", RED, 2) + K.path("M300 240 H276", "none", "#E9B30C", 3);
    s += K.lbl([272, 220], 80, -30, "Cracks > 1/4\": defect", "hairline") + K.lbl([290, 240], 80, 20, "Gas pipe sealed", "gas pipe");
    return K.svg(s, "Prefab firebox");
  });
  PIC("fireplaces", 4, "Metal chimney", function () {
    var s = prefab() + K.R(206, 116, 48, 6, "#B9C0C6");
    s += K.lbl([230, 119], -100, -20, "2\" to combustibles; shield", "insulation shield") + K.lbl([230, 144], 120, 20, "Firestops each floor", "firestops") +
      K.lbl([230, 160], -130, 30, "~15' tall; ≤ 4 elbows", "four elbows") + K.lbl([230, 20], 100, 10, "3-2-10; ≤ 6' unsupported", "6 feet unsupported") + K.lbl([230, 59], -110, -30, "Storm collar, flashing", "storm collar");
    return K.svg(s, "Metal chimney");
  });
  PIC("fireplaces", 4, "Report these", function () {
    var s = prefab() + K.path("M273 206 l-3 12 l3 10 l-3 12", "none", RED, 2) + K.bad([290, 180]);
    s += K.lbl([272, 220], 80, -10, "Crumbling panels, gaps, rust", "crumbling panels");
    return K.svg(s, "Prefab defects");
  });

  // ---- L5 Stoves, inserts, accessories
  function stove() {
    var s = room() + K.R(140, 250, 200, 10, "#BFC2C5") + K.R(190, 170, 100, 80, "#3E4247", ' rx="6"') + K.R(206, 186, 50, 44, "#1A1C20") + flame(231, 224, "#F2A23A", 20);
    s += K.R(250, 30, 12, 140, "#3E4247") + K.R(250, 30, 140, 12, "#3E4247") + K.R(390, 0, 20, 260, C.wood2, ' fill-opacity=".6"');
    return s;
  }
  PIC("fireplaces", 5, "Pyrolysis and creosote", function () {
    var s = stove() + K.R(380, 20, 10, 32, "#6E4B2A") + K.R(252, 60, 8, 60, "#1A1C20");
    s += K.lbl([392, 36], -10, 140, "Heat lowers wood's ignition temp", "lower temperature") + K.lbl([256, 90], -110, 0, "Creosote: flaky, tar, glazed", "flaky");
    return K.svg(s, "Pyrolysis and creosote");
  });
  PIC("fireplaces", 5, "Wood stoves", function () {
    var s = stove() + K.dim([290, 210], [390, 210], "36\"", 0, -6) + K.R(150, 230, 30, 20, "#E07B39");
    s += K.lbl([240, 178], -60, -60, "Non-catalytic or catalytic", "catalytic") + K.lbl([340, 210], 0, -60, "Unlisted: 36\" to combustibles", "36 inches") +
      K.lbl([160, 255], -60, 30, "Pad 16\" front, 8\" sides", "pad at least 16") + K.lbl([165, 236], -40, -60, "Pellet: don't run", "pellet");
    return K.svg(s, "Wood stoves");
  });
  PIC("fireplaces", 5, "Connectors (stove pipe)", function () {
    var s = stove() + K.dim([262, 100], [390, 100], "18\"", 0, -6) + K.R(390, 24, 20, 24, BR);
    s += K.lbl([256, 140], -110, 0, "26/24 gauge; 3 screws", "26 gauge") + K.lbl([330, 100], 0, 40, "18\" to combustibles", "18 inches to combustibles") +
      K.lbl([256, 36], -110, 0, "One 90° elbow; ~15' chimney", "one 90 degree") + K.lbl([400, 36], -20, 140, "Masonry chimney if allowed", "masonry chimney may serve");
    return K.svg(s, "Stove pipe");
  });
  PIC("fireplaces", 5, "Inserts", function () {
    var s = front() + K.R(200, 160, 80, 70, "#3E4247", ' rx="4"') + K.R(212, 172, 56, 40, "#1A1C20") + K.path("M240 160 V40", "none", "#C9CED3", 6) + K.path("M186 150 q-6 -20 6 -30", "none", "#5E5550", 6, ' opacity=".5"');
    s += K.lbl([240, 80], 80, -30, "Liner to cap; direct connect drafts poorly", "direct connection") + K.lbl([188, 130], -80, 0, "Soot around = poor draft", "soot around");
    return K.svg(s, "Inserts");
  });
  PIC("fireplaces", 5, "Accessories", function () {
    var s = mas() + K.poly([[320, 40], [350, 30], [320, 56]], "#7D8A96") + K.R(250, 0, 50, 5, ST) + K.line([252, 7], [298, 7], "#10241F", 1, "2 2");
    s += K.lbl([335, 42], 60, 30, "Cricket if > 30\" wide", "more than 30 inches wide") + K.lbl([275, 3], -120, 30, "Cap + arrestor: 4× flue area", "four times");
    return K.svg(s, "Chimney accessories");
  });
  PIC("fireplaces", 5, "Clearance reduction", function () {
    var s = stove() + K.R(370, 60, 8, 180, "#C9CED3") + K.dim([378, 150], [390, 150], "", 0, 0);
    s += K.lbl([374, 150], -40, -110, "24 ga shield, 1\" air: up to half", "approved shields");
    return K.svg(s, "Clearance reduction");
  });
  PIC("fireplaces", 5, "Report these", function () {
    var s = stove() + K.bad([290, 160]) + K.R(196, 182, 4, 52, RED);
    s += K.lbl([198, 208], -70, 40, "Bad door/gasket, rust, soot", "bad door");
    return K.svg(s, "Stove defects");
  });

  // ---- L6 Details
  PIC("fireplaces", 6, "Masonry fireplace design", function () {
    var s = mas() + K.R(200, 138, 82, 62, MT, ' fill-opacity=".35"');
    s += K.lbl([250, 112], -130, -60, "Not to design? specialist", "debate") + K.lbl([240, 170], -130, 20, "Steel kit: describe it", "brand names");
    return K.svg(s, "Masonry design");
  });
  PIC("fireplaces", 6, "Opening the damper", function () {
    var s = mas() + K.drops(220, 150, 3, "#6E5A3B");
    s += K.lbl([229, 124], -100, -60, "Debris or animals may fall", "dead animals");
    return K.svg(s, "Opening the damper");
  });
  PIC("fireplaces", 6, "Factory-built fireplaces and chimneys", function () {
    var s = prefab() + K.path("M273 206 l-3 12 l3 10", "none", RED, 2) + K.R(300, 230, 60, 10, "#B9C0C6") + K.R(300, 10, 80, 120, C.wood2, ' fill-opacity=".4"') + K.line([300, 60], [380, 40], "#3E4247", 2);
    s += K.lbl([230, 30], -110, 10, "Never mix makers' parts", "one maker") + K.lbl([330, 235], 40, 30, "Maker's air kit only", "combustion air kits") +
      K.lbl([272, 214], -150, 20, "Cracked panels: aging", "near the end of their life") + K.lbl([340, 50], 50, -20, "Strap the chase", "blow off");
    return K.svg(s, "Factory-built details");
  });
  PIC("fireplaces", 6, "Flues and liners", function () {
    var s = mas() + K.R(258, 0, 34, 112, "none", ' stroke="#10241F" stroke-width="2"') + K.R(300, 80, 20, 14, "#fff");
    s += K.lbl([275, 30], -120, 30, "Too big or cold: poor draft", "stack effect") + K.lbl([310, 87], 60, 40, "Liner label lists fuels", "permanent label");
    return K.svg(s, "Flues and liners");
  });
  PIC("fireplaces", 6, "Caps and crickets", function () {
    var s = mas() + K.R(250, 0, 50, 5, ST) + K.poly([[320, 40], [350, 30], [320, 56]], "#7D8A96");
    s += K.lbl([275, 3], -120, 30, "Cap, arrestor: ideal, often optional", "rain cap and a spark arrestor") + K.lbl([335, 42], 60, 40, "Roofed and flashed", "covered with roofing");
    return K.svg(s, "Caps and crickets");
  });
  PIC("fireplaces", 6, "Wood stoves", function () {
    var s = stove() + K.R(286, 200, 8, 12, "#C9CED3");
    s += K.lbl([290, 206], 60, 10, "Door, gasket, latch work", "latch");
    return K.svg(s, "Wood stove details");
  });
})();
