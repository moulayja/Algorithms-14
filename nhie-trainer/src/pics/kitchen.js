// Kitchen appliances, all lessons.
(function () {
  var K = window.PK, C = K.C, L = K.CL, flat = L.flat, cards = L.cards, RED = L.RED, BLU = L.BLU, flame = K.HT.flame;
  var SS = "#C9CED3", CAB = "#C99A5B", TOP = "#7D8A96";
  // kitchen elevation: sink + disposer, dishwasher, range + hood/microwave, wall oven, fridge
  function kit(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4");
    s += K.R(20, 30, 160, 70, CAB) + K.R(300, 30, 30, 70, CAB) + K.R(20, 180, 110, 90, CAB) + K.R(130, 180, 60, 90, SS) + K.R(136, 190, 48, 8, "#5E6A75");
    s += K.R(290, 180, 40, 90, CAB) + K.R(14, 172, 316, 10, TOP);
    s += K.R(50, 172, 60, 10, "#E8E8E2") + K.path("M80 172 v-24 h14", "none", "#5E6A75", 4) + K.R(70, 200, 30, 30, "#3E4247", ' rx="6"') + K.path("M85 230 v8 h20 v-50 M60 182 v40", "none", "#F4F4F2", 4);
    s += K.R(200, 170, 80, 100, SS) + K.R(208, 196, 64, 50, "#2B2E35") + K.R(200, 164, 80, 8, "#3E4247") + K.R(196, 150, 8, 30, "#3E4247");
    if (o.mw) s += K.R(200, 60, 80, 40, "#3E4247", ' rx="3"') + K.R(206, 66, 50, 28, "#1A1C20");
    else s += K.poly([[196, 100], [284, 100], [270, 70], [210, 70]], SS) + K.R(226, 30, 28, 40, SS);
    s += K.R(340, 30, 60, 240, CAB) + K.R(346, 90, 48, 44, "#2B2E35") + K.R(346, 140, 48, 44, "#2B2E35");
    s += K.R(406, 30, 70, 240, "#E6E8EA", ' rx="4"') + K.line([406, 110], [476, 110], "#10241F", 1.2) + K.R(466, 60, 4, 30, "#7D8A96") + K.R(466, 130, 4, 40, "#7D8A96");
    if (o.fire) s += flame(220, 162, "#3D7BD9", 12) + flame(260, 162, "#3D7BD9", 12);
    return s;
  }

  // ---- L0
  PIC("kitchen", 0, "Scope", function () {
    var s = kit() + K.R(140, 120, 40, 30, "#fff") + K.line([146, 130], [174, 130], "#7D8A96", 1) + K.line([146, 138], [170, 138], "#7D8A96", 1);
    s += K.lbl([160, 135], -40, -110, "Know your own standard", "know your own") + K.lbl([240, 220], 0, -180, "Installed appliances usually", "not named") +
      K.lbl([204, 165], -40, -40, "Normal controls only", "normal controls") + K.lbl([440, 150], -20, 80, "Recalls: suggest client checks", "recalls");
    return K.svg(s, "Kitchen appliance scope");
  });
  PIC("kitchen", 0, "Cooking appliances", function () {
    var s = kit() + K.dim([300, 100], [300, 164], "30\"", 6, 0, "start") + K.R(276, 256, 10, 12, "#E9B30C") + K.path("M290 262 h-20", "none", "#E9B30C", 3);
    s += K.lbl([240, 166], -60, -40, "Cooktop 30/36\", no gaps", "cooktops 30") + K.lbl([240, 260], -60, 30, "Anti-tip bracket", "anti-tip") +
      K.lbl([370, 112], -10, -100, "Wall oven fits cutout", "wall ovens") + K.lbl([304, 130], 40, -50, "30\" to wood cabinets", "unprotected combustibles") + K.lbl([281, 262], 50, 20, "Gas shutoff accessible", "shutoff valve");
    return K.svg(s, "Cooking appliances");
  });
  PIC("kitchen", 0, "How to test", function () {
    var s = kit({ fire: true });
    s += K.lbl([240, 220], -60, 60, "Every burner; oven heats", "each burner") + K.lbl([220, 156], -60, -60, "Blue flame good", "gas flame: blue");
    return K.svg(s, "Testing the range");
  });
  PIC("kitchen", 0, "Report these", function () {
    var s = kit() + flame(220, 162, "#F2A23A", 12) + K.bad([260, 150]);
    s += K.lbl([240, 166], -40, -70, "Burner dead or slow to light", "slow to light") + K.lbl([220, 156], -40, 100, "Yellow flame, knobs, no anti-tip", "knobs");
    return K.svg(s, "Range defects");
  });

  // ---- L1 Dishwasher, disposer, compactor, fridge
  PIC("kitchen", 1, "Dishwashers", function () {
    var s = kit() + K.path("M150 230 q-10 -70 -60 -40", "none", "#5E6A75", 3) + K.R(120, 176, 10, 10, "#E8E8E2");
    s += K.lbl([160, 230], 40, 50, "24\" opening; secured; GFCI newer", "24 inch opening") + K.lbl([120, 190], -40, -110, "Drain hose: high loop or air gap", "high loop") +
      K.lbl([160, 210], 70, -50, "Run one full cycle", "full cycle") + K.lbl([85, 215], -50, 50, "Knockout plug removed", "knockout");
    return K.svg(s, "Dishwasher");
  });
  PIC("kitchen", 1, "Food-waste disposers", function () {
    var s = kit() + K.path("M100 214 h10 v20", "none", "#10241F", 2);
    s += K.lbl([85, 215], -40, 60, "1/3–3/4 hp; cord ≤ 36\"", "horsepower") + K.lbl([80, 150], -40, -110, "Cold water; look, listen", "cold water") +
      K.lbl([100, 225], 70, -110, "Outlet turns down: directional fitting", "directional fitting") + K.lbl([70, 210], -50, -20, "Humming = jammed", "humming");
    return K.svg(s, "Disposer");
  });
  PIC("kitchen", 1, "Trash compactors", function () {
    var s = kit() + K.R(290, 180, 40, 90, "#E6E8EA");
    s += K.lbl([310, 225], 0, -170, "4–5 to 1; cord ≤ 48\"", "4 or 5 to 1");
    return K.svg(s, "Trash compactor");
  });
  PIC("kitchen", 1, "Refrigerators", function () {
    var s = kit() + K.dim([406, 280], [476, 280], "< 36\"", 0, -4) + K.drops(420, 268, 3, "#5AA9E6");
    s += K.lbl([441, 140], -50, -110, "One side < 36\" to fit doors", "36 inches to fit") + K.lbl([441, 200], -60, 30, "Not cooling, gaskets, water", "not cooling");
    return K.svg(s, "Refrigerator");
  });

  // ---- L2 Microwaves and hoods
  PIC("kitchen", 2, "Microwave ovens", function () {
    var s = kit({ mw: true }) + K.R(214, 80, 14, 12, "#7FC4E8") + K.dim([180, 30], [180, 270], "66\"", 6, 0, "start");
    s += K.lbl([240, 62], 0, -40, "Over-the-range ~30\"; secured", "over-the-range") + K.lbl([221, 86], -100, 20, "Heat water ~10 s", "10 seconds") + K.lbl([180, 150], -60, 20, "Maker: 66\" up, 30\" gap", "66 inches");
    return K.svg(s, "Microwave");
  });
  function hood() { return kit() + K.path("M240 30 V0", "none", "#10241F", 14) + K.path("M240 30 V0", "none", SS, 12) + K.R(232, 6, 16, 6, "#5E6A75"); }
  PIC("kitchen", 2, "Range hoods", function () {
    var s = hood() + K.R(420, 120, 40, 30, "#fff") + K.R(206, 160, 68, 4, "#5E6A75");
    s += K.lbl([240, 85], -60, -60, "30\" wide, ~100 cfm", "100 cfm") + K.lbl([440, 135], -20, 80, "> 400 cfm: makeup air", "makeup air") +
      K.lbl([240, 12], 60, 20, "Smooth metal to outdoors; damper", "smooth metal") + K.lbl([240, 162], -100, 90, "Downdraft under slab: PVC OK", "downdraft") +
      K.lbl([254, 70], 80, 90, "Recirculating: OK", "recirculating hoods") + K.lbl([226, 85], -110, 20, "Run all speeds, light", "all speeds");
    return K.svg(s, "Range hood");
  });
  PIC("kitchen", 2, "Report these", function () {
    var s = kit() + K.path("M240 70 V40 q20 -10 0 -20 q-20 -10 0 -20", "none", "#C9CED3", 10) + K.bad([270, 30]);
    s += K.lbl([240, 50], -60, 10, "Foil duct, attic end, no damper", "flexible foil");
    return K.svg(s, "Hood defects");
  });

  // ---- L3 Details
  PIC("kitchen", 3, "Scope", function () {
    var g = cards(["In writing", "Dishwasher power", "Compactor"]), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 30, c[1] - 70, 60, 80, "#fff") + [0, 1, 2, 3].map(function (i) { return K.line([c[0] - 22, c[1] - 56 + i * 14], [c[0] + 22, c[1] - 56 + i * 14], "#7D8A96", 1.5); }).join("");
    c = g.c(1); s += K.R(c[0] - 30, c[1] - 70, 60, 80, SS) + K.R(c[0] - 20, c[1] - 50, 40, 10, "#5E6A75") + K.bad([c[0] + 30, c[1] - 70]);
    c = g.c(2); s += K.R(c[0] - 30, c[1] - 70, 60, 80, "#E6E8EA") + K.txt(c[0], c[1] - 24, "?", 26, "#10241F", "middle", 900);
    var T = [["Exclude by name", "exclude them"], ["No power; no dishes", "dishes"], ["Can't tell? Disclaim", "compacts"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 20], 0, 40, t[0], t[1]); });
    return K.svg(s, "Kitchen scope details");
  });
  PIC("kitchen", 3, "Cooking", function () {
    var s = hood() + K.R(196, 104, 88, 46, "#E8E3D8");
    s += K.lbl([240, 126], -100, 20, "Noncombustible backsplash", "backsplash") + K.lbl([370, 112], -10, -100, "Oven needs matching cutout", "cutout") + K.lbl([240, 15], 60, 60, "Vent out; recirc if window", "operable window");
    return K.svg(s, "Cooking details");
  });
  PIC("kitchen", 3, "Disposers", function () {
    var s = flat() + K.R(0, 0, 480, 300, CAB, ' stroke-width="0"') + K.R(60, 40, 360, 20, TOP) + K.R(100, 60, 120, 10, "#E8E8E2") + K.R(260, 60, 120, 10, "#E8E8E2");
    s += K.R(140, 70, 40, 14, "#9AA6B1") + K.R(125, 84, 70, 90, "#3E4247", ' rx="10"') + K.path("M195 130 h40 v20 a14 14 0 0 0 28 0 v-20 M320 70 v50 h-85", "none", "#F4F4F2", 6) + K.path("M160 174 v40 h-60", "none", "#10241F", 3) + K.R(150, 174, 20, 10, "#7D8A96");
    s += K.lbl([160, 77], -60, -50, "Ring tight; plumber's putty", "plumber's putty") + K.lbl([160, 180], 60, 60, "Cable in strain relief", "strain relief clamp") + K.lbl([235, 125], 100, -60, "Diverter tee, not plain tee", "diverter tee");
    return K.svg(s, "Disposer details");
  });
  PIC("kitchen", 3, "Dishwashers", function () {
    var s = kit() + K.path("M150 230 q-10 -70 -60 -40", "none", "#5E6A75", 3);
    s += K.lbl([125, 200], -40, -100, "Hose ≥ 3/4\"; door moves freely", "free of splits");
    return K.svg(s, "Dishwasher details");
  });
  PIC("kitchen", 3, "Refrigerators", function () {
    var s = kit() + K.R(400, 40, 0, 0, "#fff") + K.R(386, 200, 16, 22, "#F4F4F2") + K.R(390, 206, 8, 4, RED) + K.R(420, 40, 40, 16, "#fff");
    s += K.lbl([394, 211], -30, 50, "Not on GFCI", "gfci protected") + K.lbl([440, 48], -40, -30, "Both on coldest: suspect", "coldest setting");
    return K.svg(s, "Refrigerator details");
  });
})();
