// Electrical, lessons 7-12 (plus one slide picture for lesson 2).
(function () {
  var K = window.PK, C = K.C, E = K.E, HOT = E.HOT, NEU = E.NEU, GRD = E.GRD, RED = E.RED, flat = E.flat, wire = E.wire, panel = E.panel, recept = E.recept;

  PIC("electrical", 2, "Bonding: mostly protects people|2", function () {
    var s = flat(); var p = panel(30, 40, 90, 160, { n: 5 }); s += p.s + K.ok([75, 26]);
    s += K.R(260, 90, 120, 130, "#E9EEF2", ' rx="6"') + wire("M120 80 H220 V110 H260", HOT, 3) + K.path("M260 110 l-12 8", "none", "#E9B30C", 3);
    s += K.path("M380 140 l20 -10 l-10 20 l20 -10", "none", "#E9B30C", 3) + K.person(430, 270, 1.1, "#2F5D7C") + K.path("M418 220 L384 160", "none", "#2F5D7C", 4);
    s += K.lbl([320, 220], -40, 40, "Not bonded: no current, no trip", "not bonded") + K.lbl([430, 200], -30, -150, "The person becomes the path", "becomes the path");
    return K.svg(s, "Unbonded metal stays live");
  });

  // ---- L7 Opening the panel; fuses and breakers
  PIC("electrical", 7, "Two dangers for the inspector", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4");
    var p = panel(60, 40, 120, 200, { n: 6 }); s += p.s + K.R(240, 60, 90, 170, "#AEB6BD", ' rx="3"') + K.R(250, 80, 70, 130, "#C7CDD2");
    s += K.path("M120 140 l18 -6 l-10 12 l20 -6", "none", "#F2C14E", 3) + K.circ(128, 140, 14, "#FFF4C2", ' fill-opacity=".7"');
    s += K.R(64, 44, 6, 10, "#5E6A75") + K.path("M67 44 l0 -6", "none", "#10241F", 2);
    s += K.person(400, 270, 1.3) + K.R(388, 186, 28, 6, "#10241F") + K.R(380, 264, 40, 8, "#3E4247");
    s += K.lbl([67, 48], 120, -26, "Pointed screw can make the box live", "pointed screw") +
      K.lbl([128, 140], 60, 50, "Arc-flash: light and heat", "arc-flash") +
      K.lbl([360, 200], -30, -150, "Touch with the back of the hand", "back of your hand") +
      K.lbl([285, 140], 0, 110, "Take the cover off slowly", "slowly") +
      K.lbl([402, 189], 30, -60, "Safety glasses, rubber soles", "safety glasses");
    return K.svg(s, "Opening the panel safely");
  });

  PIC("electrical", 7, "You may decide not to open it", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Unsafe? Don't") + K.card(244, 20, 228, 270, "Then report it");
    s += K.R(70, 60, 100, 150, "#AEB6BD") + K.R(40, 160, 70, 60, "#C99A5B") + K.R(110, 180, 90, 40, "#B08D55") + K.R(60, 130, 50, 30, "#C99A5B") + K.bad([200, 60]);
    s += K.R(300, 60, 120, 170, "#fff", ' rx="6"'); for (var i = 0; i < 5; i++) s += K.R(316, 84 + i * 26, 88, 6, "#C9D6DE");
    s += K.lbl([110, 190], 0, 70, "Blocked by belongings", "belongings") + K.lbl([360, 100], 0, 150, "Not done + why; recommend it", "report that it was not done");
    return K.svg(s, "Deciding not to open");
  });

  PIC("electrical", 7, "What overcurrent protection devices (OPDs) do", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Overload") + K.card(165, 20, 150, 270, "Short circuit") + K.card(322, 20, 150, 270, "Protects");
    s += recept(83, 120, 1.4); for (var i = 0; i < 4; i++) s += K.path("M" + (60 + i * 15) + " 160 v60", "none", "#10241F", 3);
    s += K.path("M60 240 q6 -10 0 -20 M90 240 q6 -10 0 -20", "none", "#E07B39", 2);
    s += wire("M190 100 H290", HOT, 4) + wire("M190 180 H290", NEU, 4) + K.path("M240 100 V180", "none", "#10241F", 2) + K.path("M226 140 l14 -8 l-6 14 l16 -8", "none", "#F2C14E", 3);
    s += K.R(360, 80, 74, 20, "#F2EAD0", ' rx="8"') + K.ok([450, 90]) + K.person(397, 260, 1) + K.bad([440, 180]);
    s += K.lbl([83, 200], 0, 70, "Too much current: heat, fire", "overload") + K.lbl([240, 140], 0, 110, "Sparks can start a fire", "short circuit") +
      K.lbl([397, 220], 0, 50, "Wires, not people", "not there to protect people");
    return K.svg(s, "What fuses and breakers do");
  });

  PIC("electrical", 7, "Fuses", function () {
    var s = flat() + K.R(20, 30, 160, 230, "#5E6A75", ' rx="6"');
    var cols = ["#3D6FB5", "#E07B39", "#3D6FB5", "#2E8B57"];
    cols.forEach(function (c, i) { var x = 60 + (i % 2) * 80, y = 80 + Math.floor(i / 2) * 90; s += K.circ(x, y, 24, "#E8E8E2") + K.circ(x, y, 15, c); });
    s += K.circ(140, 170, 12, "#B87333") + K.txt(140, 174, "1¢", 9, "#fff", "middle", 800);
    s += K.R(220, 50, 50, 70, "#E8E8E2", ' rx="6"') + K.R(232, 120, 26, 30, "#9AA6B1") + K.R(300, 60, 150, 30, "#C7A96A", ' rx="14"') + K.R(290, 66, 12, 18, "#9AA6B1") + K.R(448, 66, 12, 18, "#9AA6B1");
    s += K.R(220, 180, 70, 30, "#fff", ' rx="6"') + K.txt(255, 200, "W | L D", 12, "#10241F", "middle", 800);
    [["15", "#3D6FB5"], ["20", "#E07B39"], ["30", "#2E8B57"]].forEach(function (c, i) { s += K.circ(340 + i * 50, 200, 16, c[1]) + K.txt(340 + i * 50, 205, c[0], 12, "#fff", "middle", 800); });
    s += K.lbl([60, 40], 60, -10, "Fused panels: through the 1950s", "through the 1950s") +
      K.lbl([60, 170], -20, 90, "Edison base: any size fits", "edison base") + K.lbl([140, 170], 140, 90, "Penny: report it", "penny") +
      K.lbl([245, 100], 0, -70, "Type S: each size its own base", "type s") +
      K.lbl([375, 75], 0, -50, "Cartridge: mains, disconnects", "cartridge") +
      K.lbl([255, 195], -10, 60, "W instant; L, D time delay", "type w") + K.lbl([390, 200], 0, 60, "15 blue, 20 orange/red, 30 green", "colors");
    return K.svg(s, "Fuses");
  });

  PIC("electrical", 7, "Circuit breakers", function () {
    var s = flat() + K.R(40, 40, 160, 220, "#3E4247", ' rx="8"') + K.R(60, 70, 50, 10, "#B87333") + K.path("M70 80 q20 30 0 80", "none", "#E07B39", 6);
    for (var i = 0; i < 6; i++) s += K.path("M140 " + (120 + i * 10) + " h40", "none", "#B87333", 4);
    s += K.R(150, 46, 30, 20, "#9AA6B1");
    s += K.R(300, 60, 60, 160, "#3E4247") + K.R(370, 60, 60, 80, "#3E4247") + K.R(370, 140, 60, 80, "#3E4247") + K.txt(330, 240, "1\"", 12, "#10241F", "middle", 800) + K.txt(400, 240, "1/2\" ×2", 12, "#10241F", "middle", 800);
    s += K.lbl([60, 60], 80, -40, "In houses since the 1930s", "since the 1930s") + K.lbl([80, 120], -30, 150, "Thermal: heat, overload", "thermal (heat)") +
      K.lbl([160, 140], 60, 90, "Magnetic: short circuit", "magnetic trips") + K.lbl([400, 140], 20, -100, "Half-height: only where\nthe panel label allows", "half-height");
    return K.svg(s, "Circuit breakers");
  });

  // ---- L8 GFCI and AFCI
  PIC("electrical", 8, "", function () {
    var s = flat() + K.card(8, 20, 228, 270, "GFCI") + K.card(244, 20, 228, 270, "AFCI");
    s += recept(122, 120, 2) + K.R(108, 112, 28, 14, "#10241F") + K.person(122, 270, 0.8);
    s += K.R(330, 70, 60, 110, "#3E4247") + K.path("M330 230 l20 -10 l-6 14 l20 -10", "none", "#E07B39", 3);
    s += K.lbl([240, 150], 0, 110, "Look alike, different dangers", "different dangers");
    return K.svg(s, "GFCI vs AFCI");
  });

  function gfci(x, y, k) { return recept(x, y, k) + K.R(x - 9 * k, y - 4 * k, 8 * k, 8 * k, "#10241F", ' rx="1"') + K.R(x + 1 * k, y - 4 * k, 8 * k, 8 * k, RED, ' rx="1"'); }
  K.E.gfci = gfci;

  PIC("electrical", 8, "GFCI: protects people from shock", function () {
    var s = flat() + gfci(80, 140, 2.4);
    s += K.circ(220, 80, 30, "none", ' stroke-width="6" stroke="#9AA6B1"') + wire("M190 70 H250", HOT, 3) + wire("M190 90 H250", NEU, 3);
    s += K.R(300, 180, 140, 28, "#fff", ' rx="4"') + K.txt(370, 199, "NO EQUIPMENT GROUND", 9, RED, "middle", 800);
    s += K.R(320, 50, 40, 70, "#3E4247") + K.R(326, 58, 12, 8, RED);
    s += K.R(400, 40, 60, 110, "#E9EEF2", ' rx="6"') + K.line([400, 80], [460, 80]);
    s += K.lbl([220, 80], 0, 70, "Hot vs neutral differ by ~6 mA: trips", "6 milliamps") +
      K.lbl([340, 90], -60, -50, "Receptacle or breaker", "receptacle or a breaker") +
      K.lbl([370, 195], 0, 50, "On 2-wire circuits: 3-slot GFCI\nlabeled NO EQUIPMENT GROUND", "no equipment ground") +
      K.lbl([80, 152], 0, 110, "TEST button; downstream goes off", "test button") +
      K.lbl([430, 95], 0, -60, "Check the fridge runs after", "refrigerator");
    return K.svg(s, "GFCI");
  });

  function rooms(list) {
    var s = "", names = [["Kitchen", 20, 30], ["Bath", 170, 30], ["Garage", 320, 30], ["Laundry", 20, 120], ["Basement", 170, 120], ["Crawl space", 320, 120], ["Outdoors", 20, 210], ["Bedroom", 170, 210], ["Living", 320, 210]];
    names.forEach(function (r) { var on = list.indexOf(r[0]) >= 0; s += K.R(r[1], r[2], 140, 80, on ? "#DDEFE6" : "#F4F4F2", ' rx="6"') + K.txt(r[1] + 70, r[2] + 46, r[0], 13, "#10241F", "middle", 700) + (on ? K.ok([r[1] + 126, r[2] + 14]) : ""); });
    return s;
  }
  PIC("electrical", 8, "GFCI: protects people from shock|1", function () {
    var s = flat() + rooms(["Kitchen", "Bath", "Garage", "Laundry", "Basement", "Crawl space", "Outdoors"]);
    s += K.lbl([90, 70], 60, 30, "Countertops, dishwasher", "dishwasher") + K.lbl([240, 160], 60, 40, "Unfinished basement", "unfinished basements");
    return K.svg(s, "Where GFCI is required");
  });
  PIC("electrical", 8, "GFCI: protects people from shock|4", function () {
    var s = flat() + K.line([40, 150], [440, 150], "#10241F", 3);
    [["1970s", 80, "Bathrooms, garages, outdoors", "1970s"], ["1990s", 240, "Kitchen counters", "1990s"], ["2000s", 400, "Laundry, bar sinks", "2000s"]].forEach(function (t, i) { s += K.circ(t[1], 150, 10, "#1B7A46") + K.txt(t[1], 130, t[0], 13, "#10241F", "middle", 800) + K.lbl([t[1], 150], 0, i % 2 ? -80 : 70, t[2], t[3]); });
    return K.svg(s, "GFCI history");
  });

  PIC("electrical", 8, "AFCI: protects the house from fire", function () {
    var s = flat() + K.R(40, 60, 70, 140, "#3E4247") + K.R(52, 74, 20, 12, "#F2F2F2") + K.R(56, 150, 40, 8, "#E8E8E2");
    s += wire("M200 90 C260 60 300 140 360 100 S440 120 470 90", "#F4F4F2", 6) + K.path("M300 112 l12 -8 l-4 12 l12 -8", "none", "#E07B39", 3);
    s += K.card(170, 170, 300, 110, "") + wire("M190 200 H450", HOT, 3) + wire("M190 230 H450", NEU, 3) + K.path("M260 200 l6 6 l-4 8 l6 8 v8", "none", "#E07B39", 2.5) + K.path("M380 194 l6 6 l-6 6", "none", "#E07B39", 2.5);
    s += K.lbl([306, 110], 60, -80, "Detects arcing from damaged cords", "arcing") +
      K.lbl([75, 120], 70, 30, "Should be an AFCI breaker", "afci breaker") +
      K.lbl([320, 215], 0, 70, "Combination: parallel + series arcs", "combination") +
      K.lbl([62, 80], 40, 150, "Testing not required", "occupied");
    return K.svg(s, "AFCI");
  });
  PIC("electrical", 8, "AFCI: protects the house from fire|1", function () {
    var s = flat() + rooms(["Kitchen", "Bedroom", "Living"]);
    s += K.lbl([390, 250], -40, 30, "Most 15/20 A, 120 V circuits", "most 15 and 20") + K.lbl([240, 160], 0, 45, "Not: bath, laundry, basement, crawl, garage, outdoors", "main exceptions");
    return K.svg(s, "Where AFCI is required");
  });
  PIC("electrical", 8, "AFCI: protects the house from fire|4", function () {
    var s = flat() + K.R(140, 60, 200, 150, "#F4F4F2", ' rx="8"') + K.R(170, 140, 140, 50, "#8FA9C7", ' rx="6"') + K.R(170, 120, 40, 24, "#fff", ' rx="4"');
    s += K.lbl([240, 160], 0, 90, "Bedrooms first: early 2000s;\nrules differ by area", "bedroom");
    return K.svg(s, "AFCI history");
  });

  PIC("electrical", 8, "Breaker age", function () {
    var s = flat() + K.bars([["Breakers", 30, "#E07B39", 50], ["Replace panels?", 50, RED]], 160, 100, 5, 60, " yr");
    s += K.lbl([310, 110], 0, -60, "Last about 30–50 years", "30 to 50") + K.lbl([410, 170], -40, 70, "Some say replace > ~50 years", "older than");
    return K.svg(s, "Breaker age");
  });

  // ---- L9 Wire and breaker size; defects in the panel
  PIC("electrical", 9, "The wire must match the breaker", function () {
    var s = flat(); [["#14", 15, 6], ["#12", 20, 8], ["#10", 30, 10]].forEach(function (w, i) {
      var y = 60 + i * 60; s += K.R(40, y - 16, 40, 32, "#3E4247") + K.txt(60, y + 5, w[1], 12, "#fff", "middle", 800) + K.path("M80 " + y + " H220", "none", "#B87333", w[2]) + K.txt(240, y + 5, w[0], 14, "#10241F", "start", 800);
    });
    s += K.R(300, 160, 40, 32, "#3E4247") + K.txt(320, 181, "30", 12, "#fff", "middle", 800) + K.path("M340 176 H450", "none", "#B87333", 6) + K.bad([460, 150]) + K.path("M380 166 q6 -10 0 -20 M410 166 q6 -10 0 -20", "none", "#E07B39", 2);
    s += K.lbl([100, 60], 0, 210, "#14 = 15 A, #12 = 20, #10 = 30", "#14 wire") + K.lbl([380, 176], 0, 70, "Breaker too big for the wire", "larger than the wire allows");
    return K.svg(s, "Wire size and breaker size");
  });
  PIC("electrical", 9, "The wire must match the breaker|2", function () {
    var s = flat() + K.R(40, 60, 200, 180, "#C9CED3", ' rx="8"'); for (var i = 0; i < 10; i++) s += K.R(56, 76 + i * 15, 168, 6, "#9AA6B1");
    s += K.R(280, 60, 180, 120, "#fff", ' rx="6"') + K.txt(296, 90, "MIN CIRCUIT AMPACITY 17", 10, "#10241F", "start", 800) + K.txt(296, 120, "MAX BREAKER 30 A", 10, RED, "start", 800);
    s += K.lbl([370, 116], 0, 110, "Check the breaker against the label", "read the condenser label") + K.lbl([140, 150], 0, 120, "Motor surge at start: breaker may\nlook too big for the wire", "surge");
    return K.svg(s, "Condenser label");
  });

  PIC("electrical", 9, "How many wires under one screw", function () {
    var s = flat() + K.R(40, 80, 30, 160, "#D7DADC") + K.R(180, 80, 30, 160, "#C9A15E");
    for (var i = 0; i < 5; i++) { s += K.circ(55, 100 + i * 30, 6, "#9AA6B1") + K.path("M55 " + (100 + i * 30) + " H10", "none", "#F4F4F2", 4); s += K.circ(195, 100 + i * 30, 6, "#9AA6B1") + K.path("M195 " + (98 + i * 30) + " H130 M195 " + (102 + i * 30) + " H130", "none", GRD, 2.5); }
    s += K.R(330, 80, 60, 80, "#3E4247") + K.circ(360, 140, 6, "#9AA6B1") + K.path("M356 140 V260 M364 140 V260", "none", HOT, 3) + K.bad([400, 70]);
    s += K.lbl([55, 100], 40, -60, "Neutral/hot: one per lug", "one wire per lug") + K.lbl([195, 130], 40, -80, "Grounds: two if same size", "two per lug") +
      K.lbl([360, 140], 40, 80, "Double tap (unless label allows)", "double tap");
    return K.svg(s, "Wires per terminal");
  });

  function defects(set) {
    var s = flat(); var p = panel(150, 20, 180, 260, { n: 7 }); s += p.s;
    if (set === 1) {
      s += '<ellipse cx="180" cy="240" rx="20" ry="10" fill="#A0522D" opacity=".7"/>' + K.path("M240 90 H200", "none", "#2B2E35", 5) + K.path("M215 90 l6 -4", "none", "#E07B39", 3);
      s += K.path("M262 140 h14", "none", "#B87333", 3) + K.circ(156, 30, 4, "#5E6A75") + K.R(30, 60, 90, 120, "#fff") + K.txt(75, 120, "? ? ?", 14, RED, "middle", 800);
      s += K.path("M280 190 H360", "none", "#F4F4F2", 4) + K.R(290, 186, 10, 8, "#10241F") + K.R(370, 160, 80, 60, "#AEB6BD") + K.txt(410, 195, "brand X", 11, "#10241F", "middle", 700);
      s += K.lbl([180, 240], -60, 30, "Rust, paint, drywall mud", "rust") + K.lbl([220, 90], -150, -60, "Charred or nicked wire", "charred") +
        K.lbl([270, 140], 120, -100, "Bare wire past the breaker", "past the breaker") + K.lbl([156, 30], -100, 10, "Pointed screws", "pointed screws") +
        K.lbl([75, 120], 0, 80, "Circuits not labeled", "not labeled") + K.lbl([295, 190], 30, 70, "White wire used as hot", "white wire") + K.lbl([410, 190], 0, -80, "Other brand breaker", "brand");
    } else {
      s += K.R(205, 96, 24, 14, "#B1342A", ' fill-opacity=".3"') + K.circ(330, 120, 8, "#fff") + K.R(140, 210, 30, 30, "#E9D8B6");
      s += K.R(205, 230, 50, 12, "#3E4247") + K.path("M330 60 H440", "none", "#B87333", 4) + K.path("M240 20 V0", "none", "#B87333", 5) + K.R(214, 280, 24, 8, "#F4F4F2");
      s += K.R(30, 120, 60, 40, "#7D8A96") + K.txt(60, 146, "fuse N", 10, "#fff", "middle", 800);
      s += K.lbl([215, 103], -110, -60, "Missing or homemade handle tie", "handle ties") + K.lbl([330, 120], 60, 20, "Open knockout", "knockouts") +
        K.lbl([155, 225], -60, 40, "Doorbell transformer inside", "doorbell") + K.lbl([230, 236], -120, 30, "Too many / wrong slots", "more breakers than") +
        K.lbl([400, 60], 0, 40, "Panel rated above its feed", "rated higher") + K.lbl([240, 10], 70, 10, "Cable without a clamp", "without a clamp") +
        K.lbl([60, 140], 0, -70, "Fused neutral (old)", "fused neutral");
    }
    return K.svg(s, "Defects inside the panel");
  }
  PIC("electrical", 9, "Defects to report inside the enclosure", function () { return defects(1); });
  for (var d = 7; d <= 13; d++) PIC("electrical", 9, "Defects to report inside the enclosure|" + d, function () { return defects(2); });

  // ---- L10 Subpanels, detached buildings, problem panels
  PIC("electrical", 10, "Subpanels", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Main disconnect") + K.card(165, 20, 150, 270, "Subpanel: right") + K.card(322, 20, 150, 270, "Subpanel: wrong");
    s += K.R(48, 60, 70, 90, "#AEB6BD") + K.R(66, 80, 34, 20, "#3E4247") + K.R(48, 170, 70, 90, "#AEB6BD") + K.txt(83, 220, "main lug", 10, "#10241F", "middle", 700);
    var a = panel(190, 50, 100, 200, { n: 5, main: false }); s += a.s + K.R(196, 120, 4, 60, "#fff");
    var b = panel(347, 50, 100, 200, { n: 5, main: false }); s += b.s + K.R(353, 250, 88, 5, RED) + K.bad([447, 40]);
    s += K.lbl([83, 215], 0, 50, "Main lug next to a main = sub", "main lug panel next to") +
      K.lbl([83, 160], 0, 0, "No N–G connection after the main", "no connection between") +
      K.lbl(a.nbar, 50, 110, "Neutral bar insulated; grounds\nbonded to the box", "insulated from the box") +
      K.lbl([397, 252], -20, 30, "Neutrals and grounds on one bar", "same bar") +
      K.lbl([442, 150], -10, 80, "Box can become live", "can become live");
    return K.svg(s, "Subpanel wiring");
  });

  PIC("electrical", 10, "Detached buildings", function () {
    var s = flat() + K.card(8, 20, 150, 270, "One circuit") + K.card(165, 20, 150, 270, "2+ circuits / feeder") + K.card(322, 20, 150, 270, "Old feeder");
    [8, 165, 322].forEach(function (x, i) { s += K.poly([[x + 30, 120], [x + 75, 80], [x + 120, 120], [x + 120, 210], [x + 30, 210]], C.wall) + K.R(x + 60, 140, 30, 40, "#AEB6BD"); if (i) s += E.rod(x + 75, 214, 50); });
    s += K.lbl([83, 160], 0, 80, "One 15/20 A + EGC: no rod", "no ground rod needed") + K.lbl([240, 240], 0, 30, "Own electrode; N and G apart", "its own grounding electrode") +
      K.lbl([397, 160], 0, 80, "No EGC: wire like a main", "old feeder");
    return K.svg(s, "Detached buildings");
  });

  PIC("electrical", 10, "Problem panels", function () {
    var s = flat(), names = [["FPE Stab-Lok", "stab-lok", "Mid-50s to early 80s; may not trip"], ["Zinsco", "zinsco", "1940s to 1970s"], ["Pushmatic", "pushmatic", "Parts hard to find"], ["What to do", "qualified electrician", "Report, explain, electrician"]];
    names.forEach(function (n, i) {
      var x = 8 + i * 118; s += K.card(x, 20, 112, 270, n[0]);
      if (i < 3) { s += K.R(x + 26, 50, 60, 150, "#AEB6BD"); for (var j = 0; j < 5; j++) s += K.R(x + 34, 64 + j * 26, 44, 18, i === 0 ? "#3E4247" : i === 1 ? "#5A7DA8" : "#8A6A48"); }
      else s += K.R(x + 20, 60, 72, 120, "#fff", ' rx="6"');
      s += K.lbl([x + 56, 150], 0, i % 2 ? 70 : 110, n[2].replace(/; /, ";\n"), n[1]);
    });
    return K.svg(s, "Problem panels");
  });

  // ---- L11 Cables
  PIC("electrical", 11, "Nonmetallic sheathed cable (NM)", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F3EEE4", ' stroke-width="0"');
    for (var i = 0; i < 4; i++) s += K.R(40 + i * 110, 20, 18, 120, C.wood) + K.circ(49 + i * 110, 70, 6, "#fff");
    s += wire("M0 70 H470", "#F2EAD0", 5);
    s += K.R(0, 140, 480, 6, "#9C6B3C") + K.R(320, 190, 40, 50, "#3E5DA8", ' rx="3"') + wire("M100 200 H320", "#F2EAD0", 5);
    s += K.R(200, 194, 6, 14, "#9AA6B1") + K.dim([206, 228], [320, 228], "≤ 12\"", 0, 14) + K.R(310, 197, 16, 7, "#F2EAD0");
    s += K.R(30, 250, 90, 30, "#F2EAD0", ' rx="12"') + K.txt(75, 270, "14/2", 13, "#10241F", "middle", 800);
    s += K.lbl([40, 265], 0, -35, "NM, not \"Romex\"", "romex") + K.lbl([100, 265], 40, 10, "#14, two wires + ground", "14/2") +
      K.lbl([203, 200], -60, -40, "Support every 4 1/2 ft", "4 1/2 feet") + K.lbl([318, 200], 60, -40, "1/4\" sheath into the box", "1/4 inch of sheathing") +
      K.lbl([159, 70], 0, -50, "Basement: through joist holes", "holes in the joists");
    return K.svg(s, "NM cable");
  });
  PIC("electrical", 11, "Nonmetallic sheathed cable (NM)|2", function () {
    var s = flat(); [["White", "#F4F4F2", "#14"], ["Yellow", "#F2D04E", "#12"], ["Orange", "#E8893A", "#10"], ["Black", "#2B2E35", "#8, #6"]].forEach(function (c, i) {
      s += K.R(60, 40 + i * 60, 220, 36, c[1], ' rx="16"') + K.txt(300, 64 + i * 60, c[0] + " = " + c[2], 16, "#10241F", "start", 800);
    });
    s += K.lbl([170, 40], 140, -20, "Jacket color = wire size", "jacket colors");
    return K.svg(s, "NM jacket colors");
  });
  PIC("electrical", 11, "Nonmetallic sheathed cable (NM)|3", function () {
    var s = flat() + K.card(8, 20, 228, 270, "OK: dry, indoors") + K.card(244, 20, 228, 270, "Not OK");
    s += K.R(40, 120, 160, 20, "#F2EAD0", ' rx="9"') + K.ok([200, 60]);
    s += K.soil(250, 180, 216, 100) + K.R(270, 220, 180, 16, "#F2EAD0", ' rx="8"') + K.drops(290, 70, 5) + K.bad([440, 60]);
    s += K.lbl([120, 130], 0, 90, "Dry indoor locations only", "dry indoor") + K.lbl([360, 228], 0, -80, "Outdoors, buried, concrete,\nwet conduit", "not buried");
    return K.svg(s, "Where NM may go");
  });

  PIC("electrical", 11, "Underground feeder (UF)", function () {
    var s = flat() + K.soil(0, 120, 300, 180) + '<path d="M0 120 h300" stroke="' + C.grass + '" stroke-width="5"/>' + K.R(30, 200, 240, 18, "#9EA4AA", ' rx="8"');
    s += K.R(320, 160, 150, 70, "#7FC4E8", ' rx="10"') + K.bad([450, 150]);
    s += K.lbl([150, 209], 0, 60, "UF: gray, wet places, burial", "burial") + K.lbl([395, 195], 0, -100, "Not for pools, spas:\nbare ground wire", "pools");
    return K.svg(s, "UF cable");
  });

  PIC("electrical", 11, "Armored cable (AC) and metal-clad cable (MC)", function () {
    var s = flat(), coil = function (y) { var o = K.R(40, y, 260, 30, "#B9C0C6", ' rx="12"'); for (var x = 50; x < 296; x += 12) o += K.path("M" + x + " " + y + " l6 30", "none", "#7D8A96", 1.5); return o; };
    s += coil(60) + wire("M300 68 H380", HOT, 3) + wire("M300 82 H380", NEU, 3) + K.R(298, 64, 14, 22, RED) + K.R(320, 62, 30, 10, "#C7A96A", ' fill-opacity=".8"');
    s += coil(190) + wire("M300 198 H380", HOT, 3) + wire("M300 212 H380", NEU, 3) + K.path("M300 205 H380", "none", GRN = "#2E8B57", 3);
    s += K.lbl([305, 74], 60, -40, "AC (BX): paper wrap, red\nanti-short bushing; 4 1/2 ft", "anti-short") + K.lbl([170, 205], 0, 70, "MC: no paper; may be buried\nif listed; support 6 ft", "no paper");
    return K.svg(s, "AC and MC cable");
    var GRN;
  });

  PIC("electrical", 11, "Service entrance cable (SE)", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(200, 0, 22, 300, "#9EA4AA", ' rx="8"');
    for (var y = 30; y < 300; y += 80) s += K.R(194, y, 34, 8, "#7D8A96");
    s += K.dim([250, 34], [250, 114], "30\"", 10, 0, "start");
    s += K.lbl([211, 154], -60, -30, "SE: support every 30 in;\nnot for burial (USE is)", "30 inches");
    return K.svg(s, "SE cable");
  });

  PIC("electrical", 11, "Nail guards", function () {
    var s = flat() + K.R(140, 20, 120, 260, C.wood) + K.circ(160, 150, 10, "#fff") + wire("M0 150 H480", "#F2EAD0", 5) + K.R(140, 120, 8, 60, "#9AA6B1");
    s += K.dim([140, 200], [160, 200], "< 1 1/4\"", 0, 18) + K.path("M60 120 L130 145", "none", "#5E6A75", 4);
    s += K.lbl([144, 130], -100, -80, "Steel plate when closer than 1 1/4\"", "1 1/4");
    return K.svg(s, "Nail guard");
  });

  PIC("electrical", 11, "Subject to physical damage", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F2E6CF", ' stroke-width="0"') + K.R(180, 220, 120, 20, "#9C6B3C") + K.R(186, 226, 108, 8, "#2B2E35");
    s += K.R(60, 40, 360, 180, "#DDEFE6", ' stroke="#1B7A46" stroke-dasharray="5 4" fill-opacity=".4"') + wire("M20 120 H460", "#F2EAD0", 4);
    s += K.dim([60, 30], [420, 30], "6 ft each side", 0, -4) + K.dim([440, 40], [440, 220], "7 ft", 8, 0, "start");
    s += K.lbl([240, 230], 0, 46, "Near the attic access", "attic access") + K.lbl([120, 120], 0, 50, "Judgment: sinks, low walls,\nunfinished basements", "kitchen sinks");
    return K.svg(s, "Cable subject to damage");
  });

  // ---- L12 Conduit, burial, cords
  PIC("electrical", 12, "Conduit and tubing (raceways)", function () {
    var s = flat(), items = [["EMT", "emt", "#B9C0C6", "Thin wall; 10 ft"], ["RMC / IMC", "rmc", "#7D8A96", "Heavy; anywhere"], ["PVC", "pvc", "#9EA4AA", "Gray; 3 ft"], ["FMC", "fmc (flexible", "#B9C0C6", "Spiral; 4 1/2 ft"], ["LFMC", "lfmc", "#5E6A75", "Liquidtight"], ["ENT", "ent (", "#7FB3E0", "Corrugated; 3 ft"]];
    items.forEach(function (it, i) {
      var x = 8 + (i % 3) * 158, y = 20 + Math.floor(i / 3) * 140; s += K.card(x, y, 150, 132, it[0]);
      s += K.R(x + 20, y + 50, 110, i === 1 ? 26 : 20, it[2], ' rx="' + (i >= 3 ? 9 : 2) + '"');
      if (i >= 3) for (var j = x + 26; j < x + 130; j += 8) s += K.line([j, y + 50], [j + 3, y + 70], "#10241F", 0.8);
      s += K.lbl([x + 75, y + 60], 0, 50, it[3], it[1]);
    });
    return K.svg(s, "Raceways");
  });

  PIC("electrical", 12, "Burial depths", function () {
    var s = flat() + K.soil(0, 50, 480, 250) + '<path d="M0 50 h480" stroke="' + C.grass + '" stroke-width="5"/>';
    [["24\"", 60, 230, "#9EA4AA", "uf and mc", "UF / MC cable"], ["18\"", 160, 180, "#9EA4AA", "pvc and liquidtight", "PVC, liquidtight"], ["6\"", 260, 80, "#7D8A96", "rigid and intermediate", "Rigid/IMC metal"], ["12\"", 360, 130, "#F2EAD0", "gfci protected", "GFCI, ≤ 20 A"]].forEach(function (c) {
      s += K.R(c[1], c[2] - 8, 70, 16, c[3], ' rx="7"') + K.dim([c[1] + 85, 52], [c[1] + 85, c[2]], c[0], 6, 0, "start") + K.lbl([c[1] + 35, c[2]], 0, 34, c[5], c[4]);
    });
    s += K.lbl([440, 50], -20, -30, "Usually can't see depth", "usually cannot be seen");
    return K.svg(s, "Burial depths");
  });

  PIC("electrical", 12, "Flexible cords and extension cords", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(140, 0, 30, 300, "#D8CBB4") + wire("M40 120 H260", "#2B2E35", 3) + K.bad([155, 90]);
    s += K.R(300, 180, 120, 80, "#E9EEF2", ' rx="6"') + wire("M360 260 V290", "#2B2E35", 3) + K.dim([380, 262], [380, 298], "≤ 36\"", 8, 0, "start");
    s += K.lbl([80, 120], 0, 60, "Cords: not through walls;\nnot permanent wiring", "not permanent wiring") + K.lbl([360, 220], -20, -110, "Disposer cord 36\";\nhood, compactor 48\"", "disposer 36");
    return K.svg(s, "Cords");
  });

  PIC("electrical", 12, "Report these wiring defects", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F3EEE4", ' stroke-width="0"') + K.R(0, 30, 480, 14, "#9C6B3C");
    s += wire("M20 80 H90", "#F2EAD0", 4) + K.path("M90 80 l10 0 m0 -4 l10 8", "none", "#2B2E35", 3) + wire("M110 80 H180", "#F2EAD0", 4);
    s += K.R(220, 60, 40, 46, "#3E5DA8") + K.path("M240 106 V150", "none", "#F2EAD0", 4) + K.R(232, 112, 16, 10, "#2B2E35");
    s += wire("M300 44 Q340 120 380 60 T460 90", "#F2EAD0", 4);
    s += K.R(40, 180, 120, 90, "#fff") + wire("M100 270 V300", "#F2EAD0", 4) + K.drops(60, 150, 4);
    s += K.R(220, 210, 50, 60, "#F4F4F2") + wire("M245 210 V180 H330", "#2B2E35", 3) + K.R(330, 172, 18, 16, "#F4F4F2");
    s += K.lbl([100, 80], -30, 40, "Splice outside a box", "splices not inside") + K.lbl([240, 128], 60, 30, "No clamp; tape repair", "no clamp") +
      K.lbl([380, 60], 0, 50, "Not secured", "not secured") + K.lbl([100, 225], 0, 50, "Indoor cable outdoors", "indoor wiring methods") +
      K.lbl([240, 117], -110, 40, "Electrical tape repairs", "electrical tape") + K.lbl([339, 180], 60, 50, "Plug feeding permanent wiring", "plug feeding");
    return K.svg(s, "Wiring defects");
  });
})();
