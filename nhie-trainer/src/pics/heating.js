// Heating, lessons 0-5. Uses the cooling helpers (K.CL) and adds a few (K.HT).
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, furn = L.furn, thermo = L.thermo, cards = L.cards, RED = L.RED, BLU = L.BLU, CU = L.CU;
  function chim(x, y, w, h) { var s = K.R(x, y, w, h, "#B5654A"); for (var j = y + 8; j < y + h; j += 8) s += K.line([x, j], [x + w, j], "#8E4A35", 0.8); return s; }
  function flame(x, y, col, h) { h = h || 20; return K.path("M" + x + " " + y + " q-8 -" + h * 0.6 + " 0 -" + h + " q8 " + h * 0.4 + " 0 " + h, col || "#3D7BD9", "#10241F", 1); }
  function boiler(x, y) { return K.R(x, y, 90, 120, "#C9584A", ' rx="4"') + K.R(x + 10, y + 70, 70, 36, "#B04A3E") + K.R(x + 20, y + 80, 50, 16, "#2B2E35"); }
  function vent(x, y1, y2) { return K.R(x - 7, y1, 14, y2 - y1, "#C9CED3"); }
  function seq(items, x0, y, w) { var s = ""; items.forEach(function (t, i) { var x = x0 + i * (w + 14); s += K.R(x, y, w, 30, "#fff", ' rx="6"') + K.txt(x + w / 2, y + 19, t, 10, "#10241F", "middle", 700); if (i) s += K.arrow([x - 13, y + 15], [x - 2, y + 15], "#10241F", 1.6); }); return s; }
  K.HT = { chim: chim, flame: flame, boiler: boiler, vent: vent, seq: seq };
  function lbls(c, list, dy) { return list.map(function (l, i) { var q = c.c(i); return K.lbl([q[0], q[1] + (l[2] || 20)], 0, dy || 40, l[0], l[1]); }).join(""); }
  K.HT.lbls = lbls;

  // ---- L0
  PIC("heating", 0, "Scope", function () {
    var c = cards(["68 F", "Not habitable", "Portable", "Unvented", "In scope"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 60, p[1] - 40, 10, 80, C.wall) + thermo(p[0] + 10, p[1] - 10, "68°", RED) + K.dim([p[0] - 50, p[1] + 10], [p[0] - 5, p[1] + 10], "2'", 0, 12);
    p = c.c(1); s += K.R(p[0] - 30, p[1] - 30, 60, 40, "#F4F4F2", ' rx="10"');
    p = c.c(2); s += K.R(p[0] - 20, p[1] - 30, 40, 50, "#E07B39", ' rx="6"') + K.bad([p[0] + 40, p[1] - 30]);
    p = c.c(3); s += K.R(p[0] - 30, p[1] - 30, 60, 46, "#D9DDE1") + flame(p[0], p[1] + 8, "#F2C14E");
    p = c.c(4); s += K.R(p[0] - 50, p[1] - 30, 30, 50, "#D9DDE1") + vent(p[0] - 35, p[1] - 50, p[1] - 30) + K.R(p[0] - 20, p[1] - 30, 70, 10, "#B9C0C6") + K.R(p[0] + 20, p[1], 26, 30, "#F4F4F2", ' rx="4"');
    s += lbls(c, [["3 ft up, 2 ft from wall", "68 f"], ["Bath, laundry, closets", "not habitable"], ["Personal property", "portable heaters"], ["Can't be the required heat", "unvented room heaters"], ["Source, ducts, vents, controls", "distribution"]]);
    return K.svg(s, "Heating scope");
  });

  PIC("heating", 0, "Words", function () {
    var c = cards(["AFUE", "Chimney and vent", "Barometric damper", "Draft", "Direct vent", "Hydronic"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 50, p[1] - 20, 80, 16, "#E07B39") + K.R(p[0] + 30, p[1] - 20, 20, 16, "#B9C0C6");
    p = c.c(1); s += chim(p[0] + 20, p[1] - 46, 30, 80) + K.R(p[0] + 28, p[1] - 46, 14, 80, "#3E3E3E") + K.path("M" + (p[0] - 50) + " " + (p[1] + 10) + " H" + (p[0] + 20), "none", "#9AA6B1", 8);
    p = c.c(2); s += K.path("M" + (p[0] - 50) + " " + p[1] + " H" + (p[0] + 40), "none", "#9AA6B1", 14) + K.circ(p[0], p[1] - 14, 10, "#C9CED3");
    p = c.c(3); s += K.arrow([p[0] - 30, p[1] + 20], [p[0] - 30, p[1] - 30], RED, 2.5) + K.circ(p[0] + 10, p[1], 10, "#9AA6B1") + K.arrow([p[0] + 30, p[1] + 20], [p[0] + 30, p[1] - 30], "#5E6A75", 2.5);
    p = c.c(4); s += K.R(p[0] + 20, p[1] - 40, 10, 70, C.wall) + K.path("M" + (p[0] - 30) + " " + (p[1] - 10) + " H" + (p[0] + 50) + " M" + (p[0] - 30) + " " + (p[1] + 10) + " H" + (p[0] + 50), "none", "#F4F4F2", 6);
    p = c.c(5); for (var i = 0; i < 5; i++) s += K.R(p[0] - 40 + i * 16, p[1] - 30, 12, 50, "#D9DDE1", ' rx="5"');
    s += lbls(c, [["80 = 80% becomes heat", "afue"], ["Flue inside; vent connector", "vent connector"], ["Oil, into a masonry chimney", "barometric damper"], ["Natural, induced, forced", "induced"], ["Air in and out outside", "direct vent"], ["Hot water or steam", "hydronic"]], 34);
    return K.svg(s, "Heating words");
  });

  PIC("heating", 0, "How heat moves", function () {
    var c = cards(["Conduction", "Convection", "Radiation", "Stack effect"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 60, p[1] - 10, 120, 12, "#9AA6B1") + flame(p[0] - 50, p[1] + 26, "#E07B39");
    p = c.c(1); s += K.path("M" + (p[0] - 40) + " " + (p[1] + 20) + " q0 -40 40 -40 q40 0 40 40", "none", RED, 2.5);
    p = c.c(2); s += K.circ(p[0] - 40, p[1], 14, "#F2C14E") + K.path("M" + (p[0] - 20) + " " + p[1] + " h60 M" + (p[0] - 20) + " " + (p[1] - 12) + " l60 -14 M" + (p[0] - 20) + " " + (p[1] + 12) + " l60 14", "none", "#E07B39", 2, ' stroke-dasharray="4 3"');
    p = c.c(3); s += chim(p[0] - 15, p[1] - 50, 30, 80) + K.arrow([p[0], p[1] + 20], [p[0], p[1] - 40], RED, 3);
    s += lbls(c, [["Through solids", "conduction"], ["Moving air or water", "convection"], ["Infrared", "radiation"], ["Hot gas rises: natural draft", "stack effect"]], 30);
    return K.svg(s, "How heat moves");
  });

  PIC("heating", 0, "Combustion", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Burning") + K.card(244, 20, 228, 270, "Wood creosote");
    s += flame(70, 140, "#3D7BD9", 40) + flame(170, 140, "#F2A23A", 40) + K.R(140, 160, 60, 10, "#2B2E35");
    ["I flaky", "II tar", "III glazed"].forEach(function (t, i) { s += K.R(270 + i * 64, 100, 54, 90, ["#5E5550", "#2E2622", "#111"][i], ' rx="4"') + K.txt(297 + i * 64, 210, t, 11, "#10241F", "middle", 700); });
    s += K.lbl([70, 120], 0, 110, "Complete: CO2 + water", "carbon dioxide") + K.lbl([170, 160], 0, 80, "Incomplete: CO, soot", "carbon monoxide") + K.lbl([425, 140], -40, 110, "Stage III: most flammable", "creosote");
    return K.svg(s, "Combustion");
  });

  // ---- L1 Combustion air
  PIC("heating", 1, "", function () {
    var s = flat() + furn(180, 60) + K.arrow([80, 210], [175, 210], BLU, 3) + vent(220, 0, 40) + K.arrow([220, 30], [220, 4], RED, 2);
    s += K.lbl([120, 210], 0, 50, "Every appliance needs air: burn, vent, cool", "needs air");
    return K.svg(s, "Combustion air");
  });

  PIC("heating", 1, "From inside the house", function () {
    var s = flat() + K.R(20, 150, 440, 130, "#F7F3EA") + K.R(20, 20, 440, 130, "#F7F3EA") + K.line([20, 150], [460, 150], "#10241F", 4) + K.line([240, 150], [240, 280], "#10241F", 4);
    s += furn(60, 120, { plenum: false }).replace(/y=/g, "y=") + K.R(150, 200, 40, 70, "#C9CED3", ' rx="14"');
    s += K.R(236, 160, 8, 16, "#fff") + K.R(236, 256, 8, 16, "#fff") + K.R(120, 146, 40, 8, "#fff");
    s += K.lbl([120, 240], 40, -30, "50 cu ft per 1,000 Btu/h", "50 cubic feet") + K.lbl([240, 168], 60, 20, "Adjoining room: 2 openings,\n12\" of floor and ceiling", "adjoining room") +
      K.lbl([140, 150], 40, -70, "Another floor: 2 sq in per 1,000", "another floor") + K.lbl([350, 260], 0, -10, "Inside air: not best practice", "not best practice");
    return K.svg(s, "Combustion air from inside");
  });

  PIC("heating", 1, "From outside (vented attics and crawl spaces count as outside)", function () {
    var c = cards(["Two openings", "Horizontal ducts", "One high opening"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 50, p[1] - 80, 8, 160, C.wall) + K.R(p[0] - 52, p[1] - 70, 12, 14, "#fff") + K.R(p[0] - 52, p[1] + 50, 12, 14, "#fff") + K.R(p[0] - 10, p[1] - 20, 50, 80, "#D9DDE1");
    p = c.c(1); s += K.R(p[0] - 70, p[1] - 70, 140, 14, "#C9CED3") + K.R(p[0] - 70, p[1] + 50, 140, 14, "#C9CED3");
    p = c.c(2); s += K.R(p[0] - 50, p[1] - 80, 8, 160, C.wall) + K.R(p[0] - 52, p[1] - 70, 12, 14, "#fff") + K.R(p[0] - 10, p[1] - 20, 50, 80, "#D9DDE1");
    s += lbls(c, [["1 sq in per 4,000 Btu/h each", "1 square inch per 4,000"], ["1 sq in per 2,000 each", "2,000"], ["1 per 3,000 (oil 5,000)", "3,000"]], 80);
    return K.svg(s, "Combustion air from outside");
  });

  PIC("heating", 1, "Openings and ducts", function () {
    var c = cards(["Louvers", "Duct material", "Outdoor end", "Room on outside air", "Fireplace air"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 40, p[1] - 30, 80, 50, "#C99A5B") + [0, 1, 2, 3].map(function (i) { return K.line([p[0] - 36, p[1] - 22 + i * 12], [p[0] + 36, p[1] - 22 + i * 12], "#7A5A3C", 3); }).join("");
    p = c.c(1); s += K.R(p[0] - 50, p[1] - 20, 100, 24, "#C9CED3") + K.bad([p[0] + 50, p[1] - 34]);
    p = c.c(2); s += K.soil(p[0] - 70, p[1] + 10, 140, 20) + K.R(p[0] - 20, p[1] - 30, 40, 24, "#C9CED3") + K.dim([p[0] + 30, p[1] - 18], [p[0] + 30, p[1] + 10], "12\"", 6, 4, "start");
    p = c.c(3); s += K.R(p[0] - 50, p[1] - 40, 100, 70, "#F2DC6B", ' fill-opacity=".5"') + K.R(p[0] - 10, p[1] - 30, 30, 60, "#C99A5B");
    p = c.c(4); s += K.R(p[0] - 50, p[1] - 30, 100, 50, "#B5654A") + K.R(p[0] - 30, p[1] - 10, 60, 30, "#2B2E35");
    s += lbls(c, [["Wood 25% open, metal 75%", "louvers"], ["28 ga steel; no flex", "28 gauge"], ["Screen it; 12\" above grade", "screen"], ["Insulate; solid door", "unconditioned space"], ["6–55 sq in, closable", "fireplace air duct"]], 34);
    return K.svg(s, "Combustion air openings");
  });

  PIC("heating", 1, "Forbidden locations", function () {
    var c = cards(["Bedroom", "Bathroom", "Closet"]), s = flat() + c.s;
    [0, 1, 2].forEach(function (i) { var p = c.c(i); s += K.R(p[0] - 25, p[1] - 40, 50, 80, "#D9DDE1") + K.bad([p[0] + 40, p[1] - 50]); });
    s += K.lbl([c.c(1)[0], c.c(1)[1]], 0, 90, "No gas/oil appliance here (direct vent is an exception)", "bedroom");
    return K.svg(s, "Forbidden locations");
  });

  PIC("heating", 1, "Makeup air", function () {
    var s = flat() + K.R(20, 40, 440, 230, "#F7F3EA") + furn(320, 80, { plenum: false }) + L.CL ? "" : "";
    s = flat() + K.R(20, 40, 440, 230, "#F7F3EA") + furn(320, 80, { plenum: false }) + vent(360, 0, 100) + K.arrow([360, 60], [360, 140], RED, 3);
    s += K.R(40, 170, 70, 80, "#E9EEF2") + K.R(140, 60, 90, 30, "#9AA6B1") + K.arrow([75, 160], [75, 60], "#5E6A75", 2.5) + K.arrow([185, 92], [185, 30], "#5E6A75", 2.5);
    s += K.lbl([185, 75], 0, 100, "Dryer, hood, bath fans pull air:\nmakeup air replaces it", "makeup air") + K.lbl([360, 110], -20, -70, "Backdrafting", "backdrafting");
    return K.svg(s, "Makeup air");
  });

  PIC("heating", 1, "Report these", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F2E6CF", ' stroke-width="0"') + K.R(150, 100, 180, 60, "#C9CED3") + K.fluff(150, 70, 180, 50);
    s += K.lbl([240, 95], 0, 110, "Opening blocked by insulation", "blocked");
    return K.svg(s, "Combustion air defects");
  });

  // ---- L2 Capacity, types, inspecting
  PIC("heating", 2, "Capacity", function () {
    var s = flat() + K.R(140, 70, 200, 160, "#fff", ' rx="6"') + K.txt(240, 120, "Manual J: load", 15, "#10241F", "middle", 800) + K.txt(240, 160, "Manual S: equipment", 15, "#10241F", "middle", 800);
    s += K.lbl([240, 120], 0, 140, "Not required to judge", "manual j");
    return K.svg(s, "Heating capacity");
  });

  PIC("heating", 2, "By energy source", function () {
    var c = cards(["Wood, pellets", "Oil", "Gas", "Electric", "Solar"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 40, p[1] - 10, 80, 16, "#8A6A48", ' rx="8"') + K.R(p[0] - 30, p[1] - 26, 70, 16, "#9C7A55", ' rx="8"');
    p = c.c(1); s += K.R(p[0] - 30, p[1] - 30, 60, 50, "#5E6A75", ' rx="14"');
    p = c.c(2); s += flame(p[0], p[1] + 10, "#3D7BD9", 36);
    p = c.c(3); s += K.path("M" + p[0] + " " + (p[1] - 30) + " l-12 24 h14 l-10 24", "none", "#E9B30C", 5);
    p = c.c(4); s += K.circ(p[0], p[1] - 10, 20, "#F2C14E");
    s += K.lbl([c.c(0)[0], c.c(0)[1]], 0, 40, "Solid fuel", "solid fuel") + K.lbl([c.c(4)[0], c.c(4)[1]], 0, 40, "Solar: usually disclaimed", "solar");
    return K.svg(s, "Energy sources");
  });

  PIC("heating", 2, "By distribution", function () {
    var c = cards(["Forced air", "Gravity", "Hydronic", "Radiant"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 70, p[1] - 30, 140, 20, "#D9DDE1") + K.arrow([p[0] - 60, p[1] - 20], [p[0] + 60, p[1] - 20], RED, 2);
    p = c.c(1); s += K.circ(p[0], p[1] - 10, 30, "#D9DDE1") + [-1, 0, 1].map(function (d) { return K.R(p[0] + d * 30 - 5, p[1] - 60, 10, 30, "#D9DDE1"); }).join("");
    p = c.c(2); for (var i = 0; i < 6; i++) s += K.R(p[0] - 48 + i * 16, p[1] - 30, 12, 46, "#C9584A", ' rx="5"');
    p = c.c(3); s += K.R(p[0] - 70, p[1], 140, 14, "#E6D3B0") + K.path("M" + (p[0] - 60) + " " + (p[1] + 7) + " q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0", "none", RED, 2);
    s += lbls(c, [["Fan and ducts; uneven", "forced air"], ["No fan; 1800s–1900s", "gravity"], ["Water or steam in pipes", "hydronic"], ["Heated surfaces", "radiant"]], 34);
    return K.svg(s, "Distribution types");
  });

  PIC("heating", 2, "Inspecting", function () {
    var c = cards(["Look first", "Disrepair", "Off or manual", "Hot day", "Access"]), s = flat() + c.s, p;
    p = c.c(0); s += K.circ(p[0], p[1] - 10, 20, "#fff") + K.circ(p[0], p[1] - 10, 8, "#10241F");
    p = c.c(1); s += K.R(p[0] - 30, p[1] - 30, 60, 50, "#C9CED3") + K.path("M" + (p[0] - 20) + " " + (p[1] - 20) + " l14 20 l12 -14", "none", "#8E5C00", 3);
    p = c.c(2); s += K.R(p[0] - 30, p[1] - 30, 60, 50, "#C9584A") + K.txt(p[0], p[1] + 2, "OFF", 12, "#fff", "middle", 800);
    p = c.c(3); s += thermo(p[0], p[1] - 10, "85°", RED);
    p = c.c(4); s += K.R(p[0] - 50, p[1] - 20, 100, 16, "#C9A15E") + K.R(p[0] + 30, p[1] - 40, 30, 40, "#D9DDE1");
    s += lbls(c, [["Cabinet, fuel, power, vent", "look first"], ["May not run; report why", "bad disrepair"], ["Need not light it; report", "manual lighting"], ["Some won't run above 80–90 F", "80 to 90"], ["20 ft, 30×30, 24\" path", "service access"]], 34);
    return K.svg(s, "Inspecting heating");
  });

  // ---- L3 Gas categories and furnaces
  PIC("heating", 3, "Categories (by vent gas temperature and vent pressure)", function () {
    var c = cards(["Category I", "Category II", "Category III", "Category IV"]), s = flat() + c.s, p;
    p = c.c(0); s += vent(p[0], p[1] - 60, p[1] + 10) + K.arrow([p[0], p[1]], [p[0], p[1] - 50], RED, 3);
    p = c.c(1); s += K.txt(p[0], p[1] - 10, "none known", 12, "#4A5A63", "middle", 700);
    p = c.c(2); s += K.R(p[0] - 6, p[1] - 60, 12, 70, "#9AA6B1") + K.arrow([p[0] + 20, p[1]], [p[0] + 20, p[1] - 50], "#E07B39", 3);
    p = c.c(3); s += K.R(p[0] - 6, p[1] - 60, 12, 70, "#F4F4F2") + K.arrow([p[0] + 20, p[1]], [p[0] + 20, p[1] - 50], BLU, 3) + K.drops(p[0] - 30, p[1] + 10, 2);
    s += lbls(c, [["~300 F, rises; B vent, chimney", "category i:", 10], ["Cool, natural draft", "category ii:", 10], ["Hot, pushed; maker's vent", "category iii:", 10], ["~140 F, pushed, PVC; condensing", "category iv:", 10]], 36);
    return K.svg(s, "Gas appliance categories");
  });

  function furnCut(x, y) {
    var s = K.R(x, y, 140, 220, "#D9DDE1", ' rx="3"') + K.R(x + 10, y + 10, 120, 100, "#EEF0F2");
    for (var i = 0; i < 4; i++) s += K.path("M" + (x + 25 + i * 28) + " " + (y + 100) + " v-70 q0 -10 10 -10 q10 0 10 10 v70", "#B9C0C6", "#7D8A96", 1);
    for (var j = 0; j < 4; j++) s += flame(x + 35 + j * 28, y + 118, "#3D7BD9", 14);
    s += K.R(x + 10, y + 120, 120, 8, "#7D8A96") + K.circ(x + 70, y + 175, 30, "#B9C0C6") + K.circ(x + 70, y + 175, 18, "#8E99A3");
    return s;
  }
  K.HT.furnCut = furnCut;
  PIC("heating", 3, "Gas furnace parts", function () {
    var s = flat() + furnCut(170, 40) + K.path("M60 168 H170", "none", "#E9B30C", 6) + K.path("M20 168 q20 -10 40 0", "none", "#B9C0C6", 4) + K.circ(184, 152, 5, "#E8E8E2") + K.circ(296, 152, 5, "#E8E8E2");
    s += K.path("M230 70 l8 12 l-6 10", "none", RED, 2);
    s += K.lbl([240, 215], 70, 40, "Squirrel cage blower (PSC or variable)", "squirrel cage") + K.lbl([234, 80], 80, -50, "Heat exchanger: crack = major safety", "heat exchanger:") +
      K.lbl([100, 168], 0, 60, "Solid pipe into the cabinet", "solid pipe") + K.lbl([296, 152], 70, 0, "Rollout switches; high limit", "rollout");
    return K.svg(s, "Gas furnace parts");
  });

  PIC("heating", 3, "Two kinds of Category I furnace", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Draft hood (~65%)") + K.card(244, 20, 228, 270, "Induced draft (~80%)");
    s += K.R(70, 120, 100, 150, "#D9DDE1") + K.poly([[90, 120], [150, 120], [135, 95], [105, 95]], "#B9C0C6") + vent(120, 40, 95) + [0, 1, 2].map(function (i) { return K.R(84 + i * 26, 230, 18, 8, "#7D8A96"); }).join("");
    s += K.R(306, 120, 100, 150, "#D9DDE1") + K.circ(356, 140, 14, "#9AA6B1") + vent(356, 40, 126);
    s += K.lbl([120, 108], 50, -30, "Not made since 1970s; past life", "draft hood") + K.lbl([356, 140], 0, 80, "Fan pulls the gases", "induced draft");
    return K.svg(s, "Two kinds of Category I furnace");
  });

  PIC("heating", 3, "Inspecting", function () {
    var s = flat() + furnCut(30, 40) + K.R(190, 120, 30, 8, "#9AA6B1") + K.circ(222, 124, 10, "#BFE0F2") + K.R(196, 150, 40, 14, "#F2C14E", ' rx="4"');
    s += seq(["Inducer", "Igniter", "Click", "Flame", "Blower"], 250, 30, 32) + flame(290, 140, "#3D7BD9", 36) + flame(380, 140, "#F2A23A", 36) + K.ok([310, 100]) + K.bad([400, 100]);
    s += K.path("M120 260 q40 20 80 0", "none", "#F4F4F2", 5);
    s += K.lbl([215, 130], 10, 70, "Mirror + light on the exchanger", "mirror") + K.lbl([330, 45], 0, 40, "Induced draft start order", "ignition order") +
      K.lbl([380, 120], 0, 80, "Yellow/orange, or bends: defect", "yellow or orange") + K.lbl([160, 268], 40, 10, "Cat IV: tubes not kinked", "condensate tubes");
    return K.svg(s, "Inspecting a gas furnace");
  });

  PIC("heating", 3, "Report these", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#E6E8EA", ' stroke-width="0"') + K.R(0, 270, 480, 30, C.conc) + furnCut(170, 40);
    s += K.R(120, 120, 50, 100, "#C9CED3") + K.path("M180 160 C200 150 240 170 290 160", "none", "#2B2E35", 3) + K.dim([350, 268], [350, 158], "≥ 18\"", 6, 0, "start");
    s += K.R(400, 80, 60, 80, "#fff") + K.txt(430, 110, "CLR", 11, "#10241F", "middle", 800);
    s += K.lbl([145, 140], -20, -80, "Return into cabinet, no plenum", "no plenum") + K.lbl([240, 163], 20, 90, "Wires through burner area", "burner area") +
      K.lbl([350, 210], 30, 40, "Garage: burners ≥ 18\" up", "18 inches") + K.lbl([430, 120], 0, -80, "Clearance per the label", "clearance to combustibles");
    return K.svg(s, "Gas furnace defects");
  });

  // ---- L4 Floor, wall, room heaters
  PIC("heating", 4, "Floor furnaces", function () {
    var s = flat() + K.R(0, 0, 480, 120, "#F7F3EA", ' stroke-width="0"') + K.R(0, 120, 480, 14, C.wood2) + K.R(0, 0, 14, 134, C.wall) + K.soil(0, 250, 480, 50);
    s += K.R(160, 116, 100, 10, "#5E6A75") + K.R(170, 134, 80, 90, "#C9CED3") + K.dim([14, 100], [160, 100], "≥ 6\" wall", 0, -6) + K.dim([280, 224], [280, 250], "6\"", 6, 4, "start");
    s += K.path("M250 160 H330 V0", "none", "#C9CED3", 10) + K.path("M200 110 q6 -10 0 -20 M220 110 q6 -10 0 -20", "none", RED, 2) + K.R(360, 60, 30, 60, "#C99A5B");
    s += K.lbl([210, 121], -40, -80, "Floor grille; furnace below", "floor grille") + K.lbl([220, 96], 60, -60, "Hot grille: children burned", "children") +
      K.lbl([87, 100], 0, 60, "6\" walls, 12\" drapes, doors", "6 inches from walls") + K.lbl([280, 238], 60, 30, "≥ 6\" above soil", "6 inches above the crawl") +
      K.lbl([330, 60], 50, -20, "Type B or L vent", "type l") + K.lbl([210, 200], -60, 50, "Abandoned, rusted, soot", "abandoned");
    return K.svg(s, "Floor furnace");
  });

  PIC("heating", 4, "Wall furnaces", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4") + K.R(180, 90, 90, 150, "#C9CED3") + K.R(194, 110, 62, 90, "#9AA6B1");
    s += K.R(330, 80, 70, 190, "#C99A5B") + K.dim([272, 180], [328, 180], "≥ 12\"", 0, -6) + K.R(220, 0, 14, 90, "#C9CED3");
    s += K.lbl([300, 180], 40, 60, "≥ 12\" from a door; corners 4–6\"", "12 inches from a door") + K.lbl([227, 40], -60, 10, "Oval Type BW vent", "type bw");
    return K.svg(s, "Wall furnace");
  });

  PIC("heating", 4, "Vented room heaters", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4") + K.R(150, 140, 120, 130, "#8E99A3", ' rx="6"') + K.R(170, 170, 80, 60, "#5E6A75");
    s += K.R(400, 230, 20, 30, "#E9B30C") + K.path("M270 260 H400", "none", "#E9B30C", 3) + K.dim([150, 100], [270, 100], "", 0, 0);
    s += K.lbl([210, 140], 0, -80, "Console: no ducts to other rooms", "consoles") + K.lbl([410, 240], -20, -100, "Shutoff elsewhere if labeled", "shutoff");
    return K.svg(s, "Vented room heaters");
  });

  PIC("heating", 4, "Unvented appliances (vent-free heaters, logs, fireplaces)", function () {
    var c = cards(["Controversial", "Not the only heat", "Room size", "Bed / bath", "Soot"]), s = flat() + c.s, p;
    p = c.c(0); s += K.R(p[0] - 30, p[1] - 30, 60, 46, "#D9DDE1") + flame(p[0], p[1], "#F2C14E", 20) + K.drops(p[0] + 34, p[1] - 30, 2);
    p = c.c(1); s += K.R(p[0] - 30, p[1] - 30, 60, 46, "#D9DDE1") + K.bad([p[0] + 40, p[1] - 30]);
    p = c.c(2); s += K.R(p[0] - 50, p[1] - 30, 100, 50, "none", ' stroke="#B7812B" stroke-dasharray="4 3"') + K.txt(p[0], p[1], "1 ft³ / 20 Btu", 11, "#10241F", "middle", 800);
    p = c.c(3); s += K.R(p[0] - 30, p[1] - 30, 60, 40, "#8FA9C7", ' rx="6"');
    p = c.c(4); s += K.R(p[0] - 30, p[1] - 30, 60, 46, "#D9DDE1") + '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 30) + '" rx="30" ry="8" fill="#2B2E35" opacity=".6"/>';
    s += lbls(c, [["Vapor, CO2, CO into house", "controversial"], ["Never the only heat", "only heat source"], ["1 cu ft per 20 Btu/h", "per 20 btu"], ["Bath 6,000; bedroom 10,000", "6,000"], ["Soot = poor air or flame", "soot"]], 34);
    return K.svg(s, "Unvented heaters");
  });

  PIC("heating", 4, "Vented gas fireplaces and gas logs", function () {
    var s = flat() + K.R(120, 40, 240, 230, "#B5654A") + K.R(160, 140, 160, 110, "#2B2E35") + K.R(200, 220, 80, 14, "#8A6A48") + flame(220, 220, "#3D7BD9", 20) + flame(260, 220, "#F2A23A", 24);
    s += K.R(200, 110, 80, 10, "#5E6A75") + K.R(236, 104, 8, 22, "#E07B39") + K.R(140, 50, 200, 30, "#C9CED3", ' fill-opacity=".8"');
    s += K.lbl([240, 115], 100, -40, "Damper clamped open", "damper clamp") + K.lbl([240, 65], 0, -40, "Shroud approved for unit", "shrouds") + K.lbl([260, 210], 80, 50, "Yellow flame, soot: report", "yellow");
    return K.svg(s, "Gas fireplaces and logs");
  });

  PIC("heating", 4, "Ignition for all of these", function () {
    var s = flat() + seq(["Click", "Burner lights"], 130, 120, 100) + K.lbl([180, 135], 0, 80, "Fails, or lights and quits again: report", "click");
    return K.svg(s, "Ignition");
  });

  // ---- L5 Category I vents
  PIC("heating", 5, "Parts", function () {
    var s = flat() + K.R(80, 160, 80, 110, "#D9DDE1") + K.R(220, 140, 60, 130, "#C9CED3", ' rx="20"') + vent(340, 20, 250) + K.R(326, 10, 28, 12, "#5E6A75");
    s += K.path("M120 160 V120 H333 M250 140 V100 H333", "none", "#C9CED3", 10);
    s += K.lbl([340, 16], -60, 20, "Listed cap", "listed cap") + K.lbl([250, 110], -40, -70, "Two appliances: common vent", "common vent");
    return K.svg(s, "Category I vent parts");
  });

  PIC("heating", 5, "Using a masonry chimney", function () {
    var s = flat() + K.R(0, 0, 360, 300, C.wall, ' stroke-width="0"') + chim(240, 0, 70, 300) + K.R(256, 0, 38, 300, "#5E5550") + K.R(260, 0, 30, 300, "#9AA6B1");
    s += K.R(100, 160, 80, 110, "#D9DDE1") + K.path("M140 160 V120 H240", "none", "#C9CED3", 10) + K.circ(160, 180, 12, "#9AA6B1");
    s += K.lbl([275, 60], 60, -10, "Inside the house; lined", "inside the house") + K.lbl([160, 180], -60, 60, "Not one induced draft alone", "induced draft") +
      K.lbl([275, 200], 60, 20, "Flue: 1× to < 7× connector", "seven times");
    return K.svg(s, "Using a masonry chimney");
  });

  PIC("heating", 5, "Clearances and heights", function () {
    var s = flat() + K.R(60, 150, 260, 120, C.wall) + K.poly([[40, 156], [190, 70], [340, 156]], C.roof) + vent(150, 30, 120) + K.R(140, 20, 20, 10, "#5E6A75");
    s += K.R(360, 60, 14, 210, C.wall) + vent(330, 40, 160) + K.R(410, 150, 40, 26, "#9AA6B1");
    s += K.dim([150, 120], [150, 90], "", 0, 0) + K.dim([100, 150], [100, 80], "≥ 5 ft", -6, 0, "end");
    s += K.lbl([150, 60], -60, -30, "Type B 1\"; single-wall 6\"", "type b 1 inch") + K.lbl([336, 60], 40, -30, "8 ft from sidewall or 2 ft above", "8 feet from a vertical") +
      K.lbl([430, 163], 0, 70, "10 ft from / 3 ft above intakes", "mechanical air intake") + K.lbl([160, 30], 60, 20, "1–4 ft above roof; snow", "above the roof") +
      K.lbl([100, 120], 20, 100, "≥ 5 ft above draft hood; ≤ 50 ft", "5 feet above the draft hood");
    return K.svg(s, "Vent clearances and heights");
  });

  function connectors() {
    var s = flat() + K.R(0, 0, 480, 300, "#EFE9DD", ' stroke-width="0"') + chim(380, 0, 70, 300) + K.R(396, 0, 38, 300, "#5E5550");
    s += K.R(40, 170, 90, 100, "#D9DDE1") + K.R(190, 190, 60, 80, "#C9CED3", ' rx="18"');
    s += K.path("M85 170 V110 L396 95", "none", "#C9CED3", 12) + K.path("M220 190 V150 L300 104", "none", "#C9CED3", 10);
    s += [120, 200, 280].map(function (x) { return K.circ(x, 109 - (x - 85) * 0.05, 2.5, "#10241F"); }).join("");
    return s;
  }
  PIC("heating", 5, "Connectors", function () {
    var s = connectors();
    s += K.lbl([200, 104], -40, -70, "3 screws per joint; right way up", "three screws") + K.lbl([330, 98], 0, -60, "Slope up 1/4\" per foot", "1/4 inch per foot") +
      K.lbl([85, 130], -20, 80, "Long run or > 180° of elbows", "elbows totaling") + K.lbl([150, 108], 20, 160, "Common: 1 1/2 ft per inch dia.", "1 1/2 feet per inch") +
      K.lbl([260, 128], 60, 80, "Smaller above larger; 45°", "smaller appliance") + K.lbl([410, 96], -10, 100, "Not near the far wall; sealed", "far wall");
    return K.svg(s, "Vent connectors");
  });
  PIC("heating", 5, "Connectors|2", function () {
    var s = flat() + [["Type B", "#C9CED3"], ["Type L", "#AEB6BD"], ["Single-wall ≥ 28 ga", "#9AA6B1"]].map(function (m, i) { return K.R(60, 60 + i * 70, 260, 30, m[1], ' rx="15"') + K.txt(340, 80 + i * 70, m[0], 14, "#10241F", "start", 800); }).join("");
    s += K.lbl([190, 75], 0, 200, "Connector materials", "materials");
    return K.svg(s, "Connector materials");
  });
  PIC("heating", 5, "Connectors|3", function () {
    var c = cards(["Attic", "Crawl space", "Cold garage", "Through ceiling"]), s = flat() + c.s;
    for (var i = 0; i < 4; i++) { var p = c.c(i); s += K.R(p[0] - 60, p[1] - 10, 120, 14, "#9AA6B1", ' rx="7"') + K.bad([p[0] + 70, p[1] - 30]); }
    s += K.lbl([c.c(0)[0], c.c(0)[1]], 0, 50, "Single-wall: not here", "single-wall pipe");
    return K.svg(s, "Where single-wall pipe can't go");
  });
  PIC("heating", 5, "Connectors|4", function () {
    var s = flat(); for (var i = 0; i < 16; i++) s += K.R(100 + i * 18, 120, 16, 50, "#C9CED3", ' rx="6"');
    s += K.bad([420, 110]) + K.lbl([240, 145], 0, 80, "Flex Type B: not through walls,\nnot cut, bent > 90° or squashed", "flexible type b");
    return K.svg(s, "Flexible Type B connectors");
  });

  PIC("heating", 5, "Report these", function () {
    var s = connectors() + K.R(96, 100, 30, 14, "#E8E8E2") + K.path("M140 112 l12 10", "none", "#A0522D", 3);
    s += K.lbl([110, 107], -20, -70, "Transite (asbestos) pre-1970s; rust,\nstains, gaps, no cap", "transite");
    return K.svg(s, "Vent defects");
  });
})();
