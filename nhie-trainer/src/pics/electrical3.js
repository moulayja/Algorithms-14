// Electrical, lessons 13-18.
(function () {
  var K = window.PK, C = K.C, E = K.E, HOT = E.HOT, NEU = E.NEU, GRD = E.GRD, RED = E.RED, flat = E.flat, wire = E.wire, panel = E.panel, recept = E.recept, bulb = E.bulb;
  function three(a, b, c) { return K.card(8, 20, 150, 270, a) + K.card(165, 20, 150, 270, b) + K.card(322, 20, 150, 270, c); }
  function two(a, b) { return K.card(8, 20, 228, 270, a) + K.card(244, 20, 228, 270, b); }
  function wallBg() { return K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4"); }

  // ---- L13 Old wiring
  PIC("electrical", 13, "Knob and tube", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F2E6CF", ' stroke-width="0"');
    for (var i = 0; i < 4; i++) { var x = 40 + i * 120; s += K.R(x, 20, 24, 260, C.wood); s += K.R(x + 4, 96, 16, 10, "#F4F4F2", ' rx="3"') + K.R(x + 4, 156, 16, 10, "#F4F4F2", ' rx="3"'); }
    s += K.path("M0 101 H480", "none", "#2B2E35", 2.5) + K.path("M0 161 H480", "none", "#2B2E35", 2.5);
    s += K.circ(110, 60, 8, "#F4F4F2") + K.circ(230, 60, 8, "#F4F4F2") + K.path("M110 68 V101 M230 68 V161", "none", "#2B2E35", 2);
    s += K.path("M180 101 l8 0", "none", "#10241F", 5) + K.fluff(330, 120, 150, 70);
    s += K.R(370, 210, 50, 40, "#3E5DA8") + K.path("M395 250 V300", "none", "#F2EAD0", 5);
    s += K.lbl([110, 60], 50, -40, "Ceramic knobs and tubes, 1900s–30s", "ceramic knobs") +
      K.lbl([184, 101], -30, 60, "1\" from surfaces; soldered splices", "1 inch from surfaces") +
      K.lbl([52, 161], 40, 80, "No ground; 15 A; overloaded", "no ground wire") +
      K.lbl([400, 150], 30, -95, "Insulation over it: report", "thermal insulation over it") +
      K.lbl([395, 230], -120, 40, "Report it; insurer, lender may refuse", "insurance");
    return K.svg(s, "Knob and tube wiring");
  });

  PIC("electrical", 13, "Cloth-covered NM (rag wire)", function () {
    var s = flat() + K.R(40, 120, 400, 36, "#B8A27A", ' rx="16"');
    for (var x = 50; x < 436; x += 8) s += K.line([x, 122], [x + 6, 154], "#8E7350", 1);
    s += K.path("M300 120 l6 -8 l6 8 l6 -10 l6 10", "#F3E7D3", "#10241F", 1.2) + K.path("M380 156 q10 14 20 0", "#F3E7D3", "#10241F", 1.2);
    s += K.lbl([310, 116], -20, -70, "Cloth, insulation brittle (1920s–60)", "brittle") + K.lbl([390, 160], 0, 70, "Vermin chew it; no ground", "vermin");
    return K.svg(s, "Cloth-covered cable");
  });

  PIC("electrical", 13, "Solid aluminum branch wiring", function () {
    var s = flat() + recept(120, 150, 3);
    s += K.path("M220 120 Q180 120 168 136", "none", "#C9CED3", 6) + K.circ(164, 138, 8, "#C9A15E") + K.path("M190 100 q6 -10 0 -20 M210 100 q6 -10 0 -20", "none", "#E07B39", 2);
    s += K.R(300, 60, 160, 60, "#fff", ' rx="6"') + K.txt(380, 96, "CU/AL", 16, RED, "middle", 800) + K.R(300, 150, 160, 60, "#fff", ' rx="6"') + K.txt(380, 186, "CO/ALR", 16, "#1B7A46", "middle", 800);
    s += K.lbl([220, 120], 20, 150, "Solid #12–#8, from 1964", "1964") + K.lbl([164, 138], -20, -100, "Expands, creeps, oxidizes:\nloose, hot", "creep") +
      K.lbl([380, 90], -10, -60, "CU/AL: did not solve it", "cu/al") + K.lbl([380, 180], 0, 70, "CO/ALR: works", "co/alr");
    return K.svg(s, "Solid aluminum wiring");
  });
  PIC("electrical", 13, "Solid aluminum branch wiring|2", function () {
    var s = flat() + K.line([40, 150], [440, 150], "#10241F", 3);
    [["1964", 60, "Made from about 1964", "1964"], ["1972", 180, "Better alloy", "1972"], ["~1980", 300, "No longer sold", "1980"], ["1981", 420, "Alloy required", "1981"]].forEach(function (t, i) { s += K.circ(t[1], 150, 9, "#7D8A96") + K.txt(t[1], 130, t[0], 13, "#10241F", "middle", 800) + K.lbl([t[1], 150], 0, i % 2 ? -80 : 70, t[2], t[3]); });
    return K.svg(s, "Aluminum wiring timeline");
  });
  PIC("electrical", 13, "Solid aluminum branch wiring|4", function () {
    var s = flat() + three("Rewire copper", "COPALUM crimp", "AlumiConn");
    s += K.path("M40 150 H130", "none", "#B87333", 6) + K.ok([140, 50]);
    s += K.path("M180 140 H240 M180 160 H240", "none", "#C9CED3", 5) + K.R(236, 134, 40, 32, "#9AA6B1", ' rx="4"') + K.path("M276 150 H300", "none", "#B87333", 5);
    s += K.R(360, 120, 70, 50, "#7FB3E0", ' rx="6"') + K.path("M330 140 H360 M330 160 H360", "none", "#C9CED3", 5) + K.path("M430 150 H460", "none", "#B87333", 5);
    s += K.lbl([85, 150], 0, 80, "Best", "rewire with copper") + K.lbl([256, 150], 0, 80, "CPSC; costly; trained", "copalum") + K.lbl([395, 145], 0, 80, "Cheaper", "alumiconn");
    return K.svg(s, "Aluminum wiring repairs");
  });

  PIC("electrical", 13, "Aluminum that is fine", function () {
    var s = flat() + three("Stranded #8+", "Copper-clad", "Tin-coated copper");
    for (var i = 0; i < 7; i++) s += K.circ(83 + Math.cos(i) * (i ? 14 : 0), 120 + Math.sin(i) * (i ? 14 : 0), 7, "#C9CED3");
    s += K.circ(240, 120, 26, "#B87333") + K.circ(240, 120, 20, "#C9CED3");
    s += K.circ(397, 120, 26, "#C9CED3") + K.circ(397, 120, 18, "#B87333") + K.R(370, 170, 54, 30, "#2B2E35", ' rx="10"');
    s += K.lbl([83, 120], 0, 100, "Service, feeders; paste\nrecommended", "stranded aluminum") + K.lbl([240, 120], 0, 60, "No known problems", "copper-clad") +
      K.lbl([397, 120], 0, 100, "Looks like Al; copper inside;\nrubber insulation", "tin-coated");
    return K.svg(s, "Aluminum that is fine");
  });

  // ---- L14 Receptacles
  PIC("electrical", 14, "How a 120 volt receptacle is laid out", function () {
    var s = flat() + recept(110, 150, 4);
    s += K.R(100, 145, 20, 10, "#B9C0C6") + K.R(76, 99, 10, 4, "#10241F", ' stroke-width="0"');
    s += K.R(400, 226, 30, 46, "#F2F2F2") + K.R(436, 226, 30, 46, "#F2F2F2") + K.R(405, 240, 6, 12, "#10241F") + K.R(419, 240, 6, 12, "#10241F");
    s += K.lbl([91, 94], 139, -54, "Neutral: larger slot, left", "larger slot") + K.lbl([80, 101], 150, -26, "20 A: sideways notch on neutral", "sideways notch") +
      K.lbl([130, 100], 100, 14, "Hot: smaller, right; ground below", "hot is the smaller") +
      K.lbl([110, 150], 120, 0, "Duplex = 2; break the tab to split", "tab") +
      K.lbl([400, 249], -170, 0, "New: 3-slot, tamper-resistant", "tamper-resistant");
    return K.svg(s, "Receptacle layout");
  });
  PIC("electrical", 14, "How a 120 volt receptacle is laid out|4", function () {
    var s = flat() + wallBg() + K.R(260, 170, 200, 100, "#C99A5B") + K.R(250, 160, 220, 12, "#D8C9A8");
    s += recept(80, 246, 0.8) + recept(360, 120, 0.8);
    s += K.dim([120, 270], [120, 246], "~12\"", 6, 4, "start") + K.dim([420, 270], [420, 120], "~45\"", 6, 0, "start");
    s += K.lbl([80, 246], 0, -100, "Heights are custom, not rules", "custom");
    return K.svg(s, "Receptacle heights");
  });

  PIC("electrical", 14, "Ungrounded 3-slot receptacles", function () {
    var s = flat() + two("Approved fixes", "Bootleg ground");
    s += E.gfci(80, 130, 1.6) + K.R(40, 180, 100, 20, "#fff") + K.txt(90, 194, "NO EQUIP. GROUND", 8, RED, "middle", 800) + K.path("M160 120 H220", "none", GRD, 3);
    s += recept(330, 120, 2) + K.path("M300 200 Q330 230 360 200", "none", "#10241F", 3) + K.R(380, 170, 60, 30, "#FFE08A", ' rx="5"') + K.bad([450, 60]);
    s += K.lbl([120, 150], 0, 90, "GFCI + label, or run a ground", "two approved fixes") + K.lbl([330, 212], 0, 50, "Ground jumped to neutral:\ntester says OK; shock hazard", "bootleg");
    return K.svg(s, "Ungrounded 3-slot receptacles");
  });

  PIC("electrical", 14, "Spacing in newer houses", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F7F3EA", ' stroke-width="0"');
    s += K.R(20, 30, 220, 240, "none", ' stroke="#10241F" stroke-width="5"') + [[20, 60], [20, 180], [100, 270], [240, 100], [200, 30]].map(function (p) { return K.R(p[0] - 5, p[1] - 5, 10, 10, "#1B6FB5"); }).join("");
    s += K.dim([30, 60], [30, 180], "≤ 12'", 8, 0, "start");
    s += K.R(270, 30, 190, 40, "#D8C9A8") + [300, 350, 400, 450].map(function (x) { return K.R(x - 5, 32, 10, 10, "#1B6FB5"); }).join("") + K.dim([300, 56], [350, 56], "4'", 0, 12);
    s += K.R(310, 110, 100, 50, "#D8C9A8") + K.R(355, 160, 10, 10, "#1B6FB5");
    s += K.R(290, 200, 160, 70, "#EDE7DB") + K.circ(330, 225, 14, "#fff") + K.R(371, 216, 10, 10, "#1B6FB5") + K.dim([330, 250], [376, 250], "≤ 3'", 0, 12);
    s += K.lbl([20, 120], 60, 20, "Room: ≤ 6 ft to one (every 12)", "6 feet from a receptacle") + K.lbl([350, 37], -40, 50, "Counter: ≤ 2 ft to one (every 4)", "2 feet from a receptacle") +
      K.lbl([360, 165], 60, 20, "Island: at least one", "island") + K.lbl([376, 221], 40, 50, "Within 3 ft of each sink", "each sink");
    return K.svg(s, "Receptacle spacing");
  });
  PIC("electrical", 14, "Spacing in newer houses|4", function () {
    var s = flat() + E.ground(250) + K.R(100, 110, 280, 140, C.wall) + K.poly([[80, 116], [240, 40], [400, 116]], C.roof) + K.R(380, 170, 90, 10, "#9C6B3C");
    s += E.gfci(140, 210, 0.8) + E.gfci(420, 150, 0.8) + K.dim([160, 250], [160, 210], "≤ 78\"", 6, 4, "start");
    s += K.lbl([140, 210], -40, -60, "Front and rear, GFCI, ≤ 78\" up", "front and one at the rear") + K.lbl([420, 150], 0, -60, "Deck or porch reached inside", "deck");
    return K.svg(s, "Outdoor receptacles");
  });
  PIC("electrical", 14, "Spacing in newer houses|5", function () {
    var s = flat(); [["Hall ≥ 10 ft: 1", "hallway"], ["Laundry: 1 GFCI", "laundry"], ["Unfinished bsmt: GFCI", "unfinished basement"], ["Garage: 1 per car", "per car space"]].forEach(function (c, i) {
      var x = 8 + i * 118; s += K.card(x, 40, 112, 220, "") + E.gfci(x + 56, 120, 1.2) + K.lbl([x + 56, 140], 0, 80, c[0], c[1]);
    });
    return K.svg(s, "More receptacles");
  });
  PIC("electrical", 14, "Spacing in newer houses|6", function () {
    var s = flat() + E.ground(250) + K.R(330, 190, 90, 60, "#C9CED3", ' rx="6"') + E.gfci(60, 200, 0.9) + K.dim([60, 260], [330, 260], "≤ 25 ft, same level", 0, 18);
    s += K.lbl([375, 220], 0, -100, "HVAC: receptacle within 25 ft", "25 feet");
    return K.svg(s, "Receptacle near HVAC");
  });

  PIC("electrical", 14, "Covers", function () {
    var s = flat() + two("Wet (rain hits it)", "Damp (under a roof)");
    s += K.R(70, 80, 100, 130, "#C9D6DE", ' rx="14" fill-opacity=".7"') + recept(120, 140, 1.4) + K.path("M120 210 V250", "none", "#2B2E35", 3) + K.drops(60, 50, 5);
    s += K.R(310, 90, 100, 110, "#9AA6B1", ' rx="6"') + K.poly([[260, 60], [460, 60], [460, 70], [260, 70]], C.roof);
    s += K.lbl([120, 100], 60, 115, "Bubble cover: weatherproof\nwith a plug in it", "bubble") + K.lbl([360, 150], 0, 110, "Weatherproof when closed", "damp location");
    return K.svg(s, "Receptacle covers");
  });

  PIC("electrical", 14, "Load on a general circuit", function () {
    var s = flat() + K.bars([["Fixed appliance", 50, "#E07B39"], ["Plug-in", 80, C.blue]], 150, 100, 3, 70, "%");
    s += K.lbl([300, 110], 40, -60, "Fixed: ≤ 50% of the rating", "fixed appliance") + K.lbl([390, 180], -40, 70, "Plug-in: ≤ 80% (12 A of 15)", "80%");
    return K.svg(s, "Load limits");
  });

  PIC("electrical", 14, "Report these", function () {
    var s = flat() + wallBg() + recept(80, 150, 1.6) + K.path("M70 130 q6 -14 14 -4", "#3E3E3E", "none") + K.R(200, 120, 70, 60, "#FFE08A", ' rx="6"') + K.circ(220, 165, 5, RED) + K.circ(235, 165, 5, "#FFE08A") + K.circ(250, 165, 5, RED);
    s += K.R(360, 200, 110, 70, "#F4F4F2", ' rx="10"') + recept(415, 170, 1) + K.bad([450, 140]);
    s += K.lbl([76, 132], 0, 100, "Loose, scorched, painted", "scorched") + K.lbl([235, 140], 0, -80, "Reverse polarity, ungrounded,\nopen neutral, no power", "reverse polarity") +
      K.lbl([415, 170], 0, -90, "Missing; or above a tub", "above a tub");
    return K.svg(s, "Receptacle defects");
  });

  // ---- L15 Switches, disconnects, lights
  function sw(x, y, k) { k = k || 1; return K.R(x - 10 * k, y - 16 * k, 20 * k, 32 * k, "#F4F4F2", ' rx="3"') + K.R(x - 3 * k, y - 9 * k, 6 * k, 10 * k, "#E8E8E2"); }
  K.E.sw = sw;
  PIC("electrical", 15, "Switches", function () {
    var s = flat() + wallBg();
    s += sw(60, 164) + K.dim([90, 270], [90, 96], "max 79\"", 6, 0, "start") + K.dim([30, 270], [30, 164], "~48\"", -6, 0, "end");
    s += bulb(245, 40, true) + sw(160, 164) + sw(245, 164) + sw(330, 164) + K.path("M160 148 V60 H330 V148 M245 148 V52", "none", "#7D8A96", 1.5, ' stroke-dasharray="4 3"');
    s += K.R(380, 230, 90, 40, "#F4F4F2", ' rx="10"') + sw(425, 210, 0.8) + K.bad([455, 196]);
    s += K.R(170, 220, 40, 30, "#7D8A96") + K.R(250, 220, 36, 30, "#E8E8E2");
    s += K.lbl([60, 164], 40, -100, "≤ 79\"; ON is up", "79 inches") + K.lbl([160, 164], 0, 40, "3-way at each end, 4-way between", "two places") +
      K.lbl([60, 180], 0, 85, "Silent 1960s–70s: mercury", "mercury") + K.lbl([190, 250], 30, 25, "Low-voltage relays", "relays") +
      K.lbl([425, 210], -40, -80, "None in tubs; timers: override", "inside tubs") + K.lbl([268, 235], 60, -20, "Warm, noisy, loose: report", "warm");
    return K.svg(s, "Switches");
  });

  PIC("electrical", 15, "Appliance disconnects", function () {
    var s = flat() + E.ground(250) + K.R(300, 180, 110, 70, "#C9CED3", ' rx="6"') + K.R(260, 130, 30, 40, "#9AA6B1") + K.R(266, 136, 18, 28, "#3E4247") + K.R(270, 145, 10, 12, "#B8312F");
    s += K.R(20, 60, 70, 110, "#AEB6BD") + K.path("M90 100 L250 150", "none", "#7D8A96", 1.5, ' stroke-dasharray="4 4"') + K.bad([170, 112]);
    s += K.R(120, 190, 80, 60, "#E9EEF2", ' rx="4"') + K.path("M160 250 v-6 h20", "none", "#2B2E35", 3);
    s += K.lbl([355, 215], 0, -120, "Fixed appliances need a shutoff", "fixed appliances") + K.lbl([60, 110], 0, -70, "Panel out of sight: add disconnect", "within sight") +
      K.lbl([175, 246], -20, 40, "Plug counts (dishwasher)", "a plug counts") + K.lbl([275, 151], -100, -20, "Look inside pull-outs", "pull-outs");
    return K.svg(s, "Appliance disconnects");
  });

  PIC("electrical", 15, "Required lights", function () {
    var s = flat() + K.house2d({ ins: false });
    s += bulb(140, 122, true) + sw(90, 160, 0.7) + bulb(240, 90, true) + K.path("M300 206 l90 -80", "none", "#8A6A48", 6) + sw(300, 186, 0.6) + sw(380, 130, 0.6);
    s += bulb(450, 150, true) + K.R(440, 166, 20, 4, "#10241F") + K.circ(470, 220, 5, "#FFE08A");
    s += K.lbl([140, 122], -20, -100, "Habitable rooms: wall switch\n(kitchen, bath: fixed light)", "habitable room") +
      K.lbl([450, 150], -40, -120, "Halls, stairs, garage, ext. doors", "exterior doors") + K.lbl([340, 170], 0, 70, "6+ risers: switch top and bottom", "six or more risers") +
      K.lbl([240, 90], 40, -15, "Attic/crawl/basement storage:\nlight, switch at entrance", "attics, crawl") + K.lbl([470, 220], -60, 50, "Low voltage: out of scope", "low voltage lighting");
    return K.svg(s, "Required lights");
  });

  PIC("electrical", 15, "Fixture support", function () {
    var s = flat() + K.R(0, 0, 480, 40, C.wall) + three("≤ 6 lb", "> 6 lb", "> 50 lb");
    s += K.R(68, 40, 30, 12, "#3E5DA8") + bulb(83, 90, true) + K.R(225, 40, 30, 12, "#9AA6B1") + K.path("M240 52 v40", "none", "#10241F", 2) + K.circ(240, 110, 22, "#E8E8E2");
    s += K.R(382, 40, 30, 12, "#9AA6B1") + K.path("M380 40 l-10 -20 M414 40 l10 -20", "none", "#5E6A75", 3) + K.path("M397 52 v40", "none", "#10241F", 3) + K.poly([[360, 100], [434, 100], [420, 150], [374, 150]], "#F2C14E");
    s += K.lbl([83, 46], 0, 150, "Ordinary box", "up to 6 pounds") + K.lbl([240, 46], 0, 150, "Box listed for it", "over 6 pounds") + K.lbl([397, 46], 0, 150, "Supported apart from the box", "50 pounds");
    return K.svg(s, "Fixture support");
  });

  PIC("electrical", 15, "Near tubs and showers", function () {
    var s = flat() + wallBg() + K.R(140, 210, 200, 60, "#F4F4F2", ' rx="12"');
    s += K.R(80, 30, 320, 180, "#F6D7D2", ' stroke="#B1342A" stroke-dasharray="5 4" fill-opacity=".5"') + K.circ(240, 60, 16, "#F2C14E") + K.bad([270, 50]);
    s += K.dim([340, 220], [400, 220], "3 ft", 0, -6) + K.dim([430, 210], [430, 30], "8 ft", 6, 0, "start");
    s += K.lbl([240, 60], -40, 60, "No hanging, track, fans in zone", "3 feet horizontally") + K.lbl([150, 30], -40, 20, "Over tub: damp/wet listed", "damp or wet");
    return K.svg(s, "Lights near tubs");
  });

  PIC("electrical", 15, "Clothes closets", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(20, 130, 440, 140, "#E6D3B0", ' fill-opacity=".6"') + K.R(20, 130, 440, 6, "#8A6A48");
    s += bulb(80, 20, true) + K.bad([110, 20]) + K.R(220, 4, 50, 10, "#F4F4F2") + K.dim([245, 14], [245, 128], "12\"", 6, 0, "start") + K.R(370, 4, 70, 8, "#F4F4F2") + K.dim([405, 12], [405, 128], "6\"", 6, 0, "start");
    s += K.lbl([80, 20], 30, 100, "Bare bulbs: never", "exposed incandescent") + K.lbl([245, 10], 20, 40, "Surface bulb/LED: 12\"", "12 inches from the storage") + K.lbl([405, 10], -20, 80, "Fluorescent, recessed: 6\"", "6 inches");
    return K.svg(s, "Closet lights");
  });

  PIC("electrical", 15, "Ceiling fans and recessed lights", function () {
    var s = flat() + K.R(0, 0, 480, 40, C.wall) + K.R(105, 40, 30, 10, "#9AA6B1") + K.path("M120 50 v30", "none", "#10241F", 3) + K.path("M40 90 L120 80 L200 70", "none", "#8A6A48", 6) + K.path("M60 100 q6 4 0 8 M180 60 q6 4 0 8", "none", "#B1342A", 2);
    s += K.fluff(280, 0, 200, 40) + K.R(340, 10, 40, 32, "#E8E8E2") + K.dim([380, 30], [420, 30], "3\"", 0, -6);
    s += K.lbl([120, 45], 30, 120, "Box labeled for fan support", "fan support") + K.lbl([60, 104], 0, 90, "Wobbling fan: defect", "wobbling") + K.lbl([360, 40], 0, 110, "Not IC rated: 3\" from insulation", "ic rated");
    return K.svg(s, "Fans and recessed lights");
  });

  // ---- L16 Smoke and CO alarms; out of scope
  function alarm(x, y, c) { return K.circ(x, y, 12, c || "#F4F4F2") + K.circ(x, y, 3, "#B1342A"); }
  PIC("electrical", 16, "What the standard asks", function () {
    var s = flat() + K.R(0, 0, 480, 50, C.wall) + alarm(120, 60) + alarm(340, 60, "#E8E8E2") + K.path("M120 60 L170 180", "none", "#10241F", 2) + K.person(180, 280, 1.1);
    s += K.R(300, 160, 70, 18, "#E8E8E2") + K.bad([390, 160]);
    s += K.lbl([340, 60], 40, 40, "Report present or absent", "present or absent") + K.lbl([120, 60], -40, 40, "Test button: sounder only", "sounder") + K.lbl([335, 169], 0, 60, "Never a smoke pen", "smoke pen");
    return K.svg(s, "What to report");
  });

  PIC("electrical", 16, "Two kinds of smoke alarm", function () {
    var s = flat() + three("Ionization", "Photoelectric", "From below");
    s += alarm(83, 70) + K.path("M70 220 q10 -40 14 -60 q10 20 16 60 z", "#E07B39") + alarm(240, 70) + K.path("M215 230 q20 -40 0 -80 q40 30 20 80", "#9AA6B1", "none") + alarm(397, 70) + K.person(397, 270, 1);
    s += K.lbl([83, 190], 0, 70, "Fast flames; false alarms", "ionization") + K.lbl([240, 190], 0, 70, "Smoky, smoldering fires", "photoelectric") + K.lbl([397, 70], 0, 100, "Can't tell the type", "from below");
    return K.svg(s, "Smoke alarm types");
  });

  PIC("electrical", 16, "Service life", function () {
    var s = flat() + K.bars([["Smoke alarm", 10, "#E07B39"], ["CO alarm", 5, C.blue, 7]], 150, 110, 24, 70, " yr");
    s += K.lbl([390, 120], -40, -60, "Smoke: replace ~10 years", "10 years") + K.lbl([318, 190], 0, 60, "CO: 5–7 years", "5 to 7");
    return K.svg(s, "Alarm service life");
  });

  PIC("electrical", 16, "Where smoke alarms go", function () {
    var s = flat() + K.house2d({ ins: false }) + K.R(180, 112, 8, 94, C.wall) + K.R(300, 112, 8, 94, C.wall);
    s += alarm(120, 120) + alarm(240, 120) + alarm(240, 240) + K.R(340, 170, 50, 36, "#B9C0C6") + alarm(360, 120, "#E8E8E2") + K.bad([380, 120]);
    s += K.txt(120, 196, "bedroom", 10, "#4A5A63", "middle") + K.txt(240, 196, "hall", 10, "#4A5A63", "middle") + K.txt(360, 160, "kitchen", 10, "#4A5A63", "middle");
    s += K.path("M120 120 H360", "none", "#1B6FB5", 1.4, ' stroke-dasharray="3 3"');
    s += K.lbl([120, 120], -20, -100, "Each bedroom, hall, each story", "each bedroom") + K.lbl([240, 240], 70, 40, "Not in crawl spaces", "crawl spaces") +
      K.lbl([380, 120], 30, -90, "Not kitchens, baths, near furnaces", "kitchens or garages") + K.lbl([240, 120], 40, 50, "New: interconnected, wired,\nbattery backup", "interconnected");
    return K.svg(s, "Where smoke alarms go");
  });
  PIC("electrical", 16, "Where smoke alarms go|2", function () {
    var s = flat() + K.R(0, 0, 480, 30, C.wall) + K.R(0, 30, 40, 270, C.wall) + alarm(110, 40) + K.dim([40, 60], [110, 60], "≥ 4\"", 0, 14);
    s += K.R(40, 70, 8, 24, "#F4F4F2") + K.dim([60, 30], [60, 70], "4\"", 6, 0, "start") + K.dim([80, 30], [80, 150], "12\"", 6, 0, "start") + K.R(40, 70, 6, 80, "#DDEFE6", ' fill-opacity=".8"');
    s += K.lbl([110, 40], 60, 40, "Ceiling: ≥ 4\" from the wall", "4 inches from the wall") + K.lbl([44, 110], 100, 60, "Wall: top 4–12\" below ceiling", "4 to 12");
    return K.svg(s, "Alarm placement");
  });

  PIC("electrical", 16, "CO alarms", function () {
    var s = flat() + K.house2d({ ins: false }) + K.R(300, 112, 8, 94, C.wall) + K.R(360, 160, 40, 46, "#9AA6B1") + K.path("M380 160 q8 -12 0 -24", "none", "#E07B39", 2.5);
    s += K.circ(200, 170, 11, "#F4F4F2") + K.txt(200, 174, "CO", 8, "#B1342A", "middle", 800);
    s += K.lbl([380, 170], 20, -110, "Fuel appliance or attached garage", "attached garage") + K.lbl([200, 170], -60, 90, "Near bedrooms; lower on wall OK", "lower on the wall");
    return K.svg(s, "CO alarms");
  });

  PIC("electrical", 16, "Out of scope: report, disclaim, recommend", function () {
    var s = flat() + three("Load controller", "Generator", "Solar PV");
    s += K.R(48, 70, 70, 50, "#9AA6B1", ' rx="6"') + K.R(60, 150, 50, 70, "#C9CED3", ' rx="6"');
    s += K.R(195, 120, 90, 60, "#F2C14E", ' rx="8"') + K.R(210, 60, 60, 40, "#AEB6BD") + K.path("M240 100 V120", "none", HOT, 3);
    s += K.poly([[340, 160], [400, 90], [460, 90], [400, 160]], "#2D4A80") + K.line([360, 136], [420, 136], "#9FB3BF", 1);
    s += K.lbl([83, 95], 0, 140, "Utility may switch off AC;\ncall the utility", "load controllers") + K.lbl([240, 80], 0, 120, "Transfer switch stops backfeed", "transfer switch") +
      K.lbl([400, 125], 0, 120, "Makes DC; report, disclaim", "solar panels make dc");
    return K.svg(s, "Out of scope systems");
  });

  // ---- L17 Alternative energy
  PIC("electrical", 17, "The rule for all alternative energy", function () {
    var s = flat() + K.R(80, 40, 320, 220, "#fff", ' rx="10"');
    ["Present: yes", "Disclaimed", "Specialist", "Permits?"].forEach(function (t, i) { s += K.ok([110, 80 + i * 40]) + K.txt(130, 85 + i * 40, t, 14, "#10241F", "start", 700); });
    s += K.lbl([300, 100], 40, -50, "Report, disclaim, recommend", "disclaim it") + K.lbl([300, 220], 40, 40, "If you comment: state the limits", "state the limits");
    return K.svg(s, "Alternative energy rule");
  });

  PIC("electrical", 17, "Solar photovoltaic (PV)", function () {
    var s = flat() + E.ground(250) + K.R(40, 120, 300, 130, C.wall) + K.poly([[20, 126], [190, 40], [360, 126]], C.roof) + K.poly([[60, 110], [170, 56], [230, 86], [120, 140]], "#2D4A80");
    s += K.circ(420, 60, 30, "#5E8E3E") + K.R(414, 90, 12, 40, "#8A6A48");
    var y = 180; [["DC", 60], ["INV", 120], ["AC", 180]].forEach(function (b) { s += K.R(b[1], y, 40, 36, "#AEB6BD") + K.txt(b[1] + 20, y + 22, b[0], 10, "#10241F", "middle", 800); });
    var p = panel(250, 150, 60, 90, { n: 3 }); s += p.s + K.R(258, 224, 44, 6, RED);
    s += K.path("M150 120 V160 H80 V180 M100 198 H120 M160 198 H180 M220 198 H250", "none", "#7D8A96", 2.5) + K.arrow([310, 200], [380, 200], "#1B7A46", 2.5);
    s += K.lbl([380, 200], 30, 30, "Grid-tied: extra goes to grid", "grid-connected") + K.lbl([80, 198], -30, 60, "DC disconnect → inverter → AC", "dc disconnect") +
      K.lbl([280, 227], 30, 50, "Backfed breaker: labeled, secured", "backfed breaker") + K.lbl([150, 120], -60, -90, "Conduit; seal penetrations", "penetrations") +
      K.lbl([400, 60], -30, 70, "Shading, off, missing labels", "shading");
    return K.svg(s, "Solar PV system");
  });
  PIC("electrical", 17, "Solar photovoltaic (PV)|0", function () {
    var s = flat(); s += K.R(30, 120, 30, 30, "#2D4A80") + K.arrow([70, 135], [100, 135], "#10241F", 2);
    for (var i = 0; i < 4; i++) s += K.R(110 + (i % 2) * 32, 105 + Math.floor(i / 2) * 32, 30, 30, "#2D4A80");
    s += K.arrow([180, 135], [210, 135], "#10241F", 2) + K.R(220, 100, 70, 70, "#2D4A80") + K.arrow([300, 135], [330, 135], "#10241F", 2);
    for (var j = 0; j < 4; j++) s += K.R(340 + (j % 2) * 66, 80 + Math.floor(j / 2) * 66, 60, 60, "#2D4A80");
    s += K.lbl([45, 135], 0, 80, "Cell: small DC", "cells make") + K.lbl([142, 137], 0, -80, "Module", "modules form") + K.lbl([255, 135], 0, 80, "Panel", "panels form") + K.lbl([405, 145], 0, 100, "Array", "arrays");
    return K.svg(s, "Cells to arrays");
  });
  PIC("electrical", 17, "Solar photovoltaic (PV)|2", function () {
    var s = flat() + E.ground(250) + K.poly([[40, 200], [140, 120], [220, 120], [120, 200]], "#2D4A80") + K.R(260, 170, 100, 80, C.wall) + K.R(380, 200, 80, 50, "#4A4F56", ' rx="4"');
    s += K.lbl([420, 225], 0, -100, "Stand-alone: batteries or a\ngenerator; no grid", "stand-alone");
    return K.svg(s, "Stand-alone PV");
  });
  PIC("electrical", 17, "Solar photovoltaic (PV)|5", function () {
    var s = flat() + K.bars([["Panels", 20, "#2D4A80", 25], ["Inverter", 5, "#E07B39", 15], ["Other parts", 30, "#7D8A96", 50]], 140, 80, 6, 60, " yr");
    s += K.lbl([290, 90], 40, -50, "Output drops with age", "output drops") + K.lbl([210, 150], 60, 20, "Inverter 5–15", "inverters about");
    return K.svg(s, "PV service life");
  });

  PIC("electrical", 17, "Wind turbines", function () {
    var s = flat() + E.ground(260) + K.R(116, 60, 8, 200, "#9AA6B1") + K.circ(120, 56, 6, "#5E6A75") + K.path("M120 56 l-4 -50 M120 56 l44 26 M120 56 l-40 30", "none", "#10241F", 4);
    s += K.R(330, 210, 90, 50, C.wall) + K.R(300, 230, 20, 16, "#F2C14E") + E.rod(120, 262, 34) + K.path("M124 250 H300", "none", "#7D8A96", 2);
    s += K.dim([150, 6], [150, 250], "60–100 ft", 6, 0, "start") + K.dim([125, 280], [470, 280], "", 0, -6);
    s += K.lbl([300, 280], 40, 0, "30 ft above anything in 300 ft", "300 feet") + K.lbl([150, 100], 80, -20, "Tower 60+ ft; wind ≥ 10 mph", "60 feet or more") +
      K.lbl([310, 238], 0, -60, "Surge device (lightning arrestor)", "lightning arrestor") + K.lbl([120, 56], -50, 40, "Rotor 5–15 years", "5 to 15 years") +
      K.lbl([120, 262], 10, -50, "Tower not grounded: defect", "not grounded");
    return K.svg(s, "Wind turbine");
  });

  PIC("electrical", 17, "Solar water heating", function () {
    var s = flat() + K.poly([[30, 110], [200, 30], [370, 110]], C.roof) + K.poly([[80, 90], [150, 56], [200, 80], [130, 114]], "#1F3A5F") + K.R(60, 120, 300, 160, C.wall);
    s += K.R(120, 170, 50, 100, "#9FB3BF", ' rx="10"') + K.R(250, 170, 50, 100, "#C9CED3", ' rx="10"') + K.path("M140 98 V170 M165 104 V150 Q165 140 175 140", "none", RED, 3) + K.path("M170 220 H250", "none", C.blue, 3);
    s += K.path("M145 200 q8 -6 0 -12 q-8 -6 0 -12 q8 -6 0 -12", "none", RED, 2) + K.circ(200, 130, 10, "#5E6A75");
    s += K.R(380, 200, 80, 60, "#fff", ' rx="6"') + K.txt(420, 225, "TOXIC", 11, RED, "middle", 800) + K.bad([458, 196]);
    s += K.lbl([275, 220], 40, -80, "Preheats for the water heater", "preheat") + K.lbl([145, 188], -60, 70, "Indirect: heat exchanger;\nactive: pump", "heat exchanger") +
      K.lbl([420, 230], -10, 46, "No toxic or flammable fluid", "toxic") + K.lbl([200, 130], 70, -60, "Backflow, relief valve, leaks", "backflow");
    return K.svg(s, "Solar water heating");
  });
  PIC("electrical", 17, "Solar water heating|2", function () {
    var s = flat() + three("Batch", "Flat plate", "Insulated tube");
    s += K.R(30, 100, 106, 80, "#C9A15E") + K.R(44, 114, 78, 50, "#10241F", ' rx="20"');
    s += K.R(185, 100, 110, 80, "#1F3A5F"); for (var i = 0; i < 6; i++) s += K.line([195 + i * 18, 100], [195 + i * 18, 180], "#B87333", 2);
    for (var j = 0; j < 6; j++) s += K.R(340 + j * 20, 90, 14, 100, "#DDEFF8", ' rx="7"');
    s += K.lbl([83, 140], 0, 90, "Black tank in a box", "batch") + K.lbl([240, 140], 0, 90, "Pipes on black fins", "flat plate") + K.lbl([397, 140], 0, 90, "Glass tubes", "insulated tube");
    return K.svg(s, "Solar collectors");
  });
  PIC("electrical", 17, "Solar water heating|4", function () {
    var s = flat() + K.bars([["Collectors", 20, "#1F3A5F"], ["Pumps, controls", 5, "#E07B39", 15]], 160, 100, 10, 70, " yr");
    s += K.lbl([360, 110], 0, -60, "Collectors 20+ years", "collectors 20") + K.lbl([300, 180], 0, 60, "Direct systems: mineral buildup", "mineral buildup");
    return K.svg(s, "Solar water heater life");
  });

  // ---- L18 Details people miss
  PIC("electrical", 18, "Service types", function () {
    var s = flat() + K.R(30, 100, 90, 100, "#7D8A96", ' rx="8"') + K.txt(75, 154, "3φ", 22, "#fff", "middle", 800);
    s += K.path("M120 130 H220 M120 150 H220 M120 170 H220", "none", HOT, 3) + K.R(220, 110, 60, 80, "#9AA6B1", ' rx="6"') + K.path("M280 140 H400 M280 160 H400", "none", HOT, 3) + K.R(400, 110, 60, 80, C.wall);
    s += K.lbl([75, 150], 0, 90, "Generated three phase", "three phase") + K.lbl([340, 150], 0, -80, "Houses: single phase", "single phase");
    return K.svg(s, "Three phase vs single phase");
  });

  PIC("electrical", 18, "Fuses", function () {
    var s = flat() + K.circ(60, 80, 30, "#C9CED3") + K.circ(60, 80, 10, "#7D8A96") + K.circ(140, 80, 18, "#E8E8E2") + K.txt(140, 85, "W", 13, RED, "middle", 800) + K.circ(200, 80, 18, "#E8E8E2") + K.txt(200, 85, "L/D", 11, "#1B7A46", "middle", 800);
    [["30", "#2E8B57"], ["25", "#E2C33E"], ["20", "#E07B39"], ["15", "#3D6FB5"], ["10", "#8C8C8C"]].forEach(function (c, i) { s += K.circ(60 + i * 50, 200, 18, c[1]) + K.txt(60 + i * 50, 205, c[0], 12, "#fff", "middle", 800); });
    s += K.R(330, 60, 120, 30, "#C7A96A", ' rx="12"') + K.R(310, 68, 22, 14, "#9AA6B1") + K.R(448, 68, 22, 14, "#9AA6B1") + K.circ(400, 200, 16, "#B87333");
    s += K.lbl([140, 80], -20, -60, "W: instant; wrong for motors", "type w") + K.lbl([200, 80], 30, -45, "L, D: short delay", "type l") +
      K.lbl([160, 200], 0, 60, "30 green, 20 orange/red, 15 blue", "fuse color code") + K.lbl([450, 75], -20, 50, "100 A+: blades both ends", "blades") +
      K.lbl([400, 200], 0, 60, "Penny: report", "penny");
    return K.svg(s, "Fuse details");
  });

  PIC("electrical", 18, "Breaker case styles", function () {
    var s = flat() + K.R(40, 60, 50, 160, "#3E4247") + K.R(110, 60, 50, 78, "#3E4247") + K.R(110, 142, 50, 78, "#3E4247") + K.R(180, 60, 50, 160, "#3E4247") + K.line([188, 140], [222, 140], "#9AA6B1", 3);
    s += K.R(300, 40, 160, 200, "#fff", ' rx="6"'); for (var i = 0; i < 8; i++) s += K.R(316, 60 + i * 20, 128, 6, "#C9D6DE");
    s += K.lbl([65, 140], 0, 110, "Full 1\"", "full-height") + K.lbl([205, 140], 0, 110, "Tandem / handle tie: 240 V", "tandem") + K.lbl([380, 140], 0, 120, "Panel label: slots, maximum", "panel label");
    return K.svg(s, "Breaker case styles");
  });

  PIC("electrical", 18, "Cables", function () {
    var s = flat() + K.path("M30 60 H120 Q160 60 160 100 V150", "none", "#F2EAD0", 10) + K.dim([130, 66], [160, 96], "≥ 5×", 20, 0);
    s += K.R(220, 20, 18, 160, C.wood) + K.path("M200 120 H460", "none", "#B9C0C6", 8) + K.R(300, 110, 6, 20, "#7D8A96") + K.R(440, 100, 30, 40, "#3E5DA8");
    s += K.R(40, 200, 120, 60, "#7FC4E8", ' rx="10"') + K.bad([170, 200]);
    s += K.R(300, 200, 140, 80, "#AEB6BD") + K.line([370, 200], [370, 280], "#F2C14E", 4) + K.path("M310 240 h50 M380 250 h50", "none", HOT, 3);
    s += K.lbl([140, 80], 30, -50, "Bend radius ≥ 5× cable width", "bend radius") + K.lbl([303, 120], 20, -60, "Support 4 1/2 ft; within 1 ft of box", "within 1 foot") +
      K.lbl([100, 230], 30, 50, "UF: not for pools, spas", "uf may not") + K.lbl([370, 240], 0, -50, "Low voltage: barrier needed", "non-conductive barrier");
    return K.svg(s, "Cable details");
  });

  PIC("electrical", 18, "Receptacles you might forget", function () {
    var s = flat() + three("Foyer > 60 sq ft", "Hall ≥ 10 ft", "Garage bay");
    s += K.R(30, 70, 106, 130, "#F7F3EA") + E.gfci(83, 220, 0.7) + K.R(180, 120, 120, 40, "#F7F3EA") + recept(240, 200, 0.8);
    s += K.R(350, 90, 94, 120, "#E6E8EA") + E.gfci(397, 230, 0.7);
    s += K.lbl([83, 130], 0, 120, "Each wall ≥ 3 ft", "foyer") + K.lbl([240, 140], 0, 110, "At least one", "hallway 10") + K.lbl([397, 150], 0, 110, "One GFCI each bay", "vehicle bay");
    return K.svg(s, "Receptacles often missed");
  });

  PIC("electrical", 18, "Lights", function () {
    var s = flat() + three("New homes", "Low voltage", "Halogen");
    s += K.bars([["", 75, "#1B7A46"]], 30, 120, 1.3, 30, "%");
    s += E.ground(220).replace('<rect x="0"', '<rect x="166"') + K.R(236, 180, 8, 40, "#5E6A75") + K.circ(240, 176, 8, "#FFE08A");
    s += K.circ(397, 120, 22, "#FFF2B3") + K.path("M380 90 q8 -12 0 -24 M414 90 q8 -12 0 -24", "none", "#E07B39", 2);
    s += K.lbl([80, 130], 0, 90, "≥ 75% high-efficacy", "75%") + K.lbl([240, 176], 0, -80, "Landscape 12/24 V: out of scope", "landscape") + K.lbl([397, 120], 0, 100, "Very hot: special socket", "halogen");
    return K.svg(s, "Lighting details");
  });
})();
