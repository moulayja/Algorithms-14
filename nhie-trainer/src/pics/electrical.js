// Electrical, lessons 0-6. Flat drawings in the 480x300 box. Helpers are shared with electrical2.js and electrical3.js.
(function () {
  var K = window.PK, C = K.C;
  var HOT = "#22252A", NEU = "#F4F4F2", GRD = "#B87333", RED = "#C2402F", GRN = "#2E8B57";
  K.E = { HOT: HOT, NEU: NEU, GRD: GRD, RED: RED, GRN: GRN };
  function flat() { K.view(0, 0, 1); return ""; }
  // a wire as a thick colored path with a dark outline
  function wire(d, col, w) { return K.path(d, "none", "#10241F", (w || 4) + 2) + K.path(d, "none", col, w || 4); }
  // an open panel: enclosure, two bus bars with breakers, neutral bar (left) and ground bar (right)
  function panel(x, y, w, h, o) {
    o = o || {}; var s = K.R(x, y, w, h, "#AEB6BD", ' rx="3"') + K.R(x + 6, y + 6, w - 12, h - 12, "#DDE2E6");
    var cx = x + w / 2, n = o.n || 6, top = y + (o.main === false ? 16 : 40), step = (h - (top - y) - 16) / n;
    s += K.R(cx - 4, top - 4, 8, n * step + 4, "#C9A15E");
    if (o.main !== false) s += K.R(cx - 18, y + 12, 36, 22, "#3E4247") + K.R(cx - 4, y + 16, 8, 14, "#9AA6B1");
    for (var i = 0; i < n; i++) { var yy = top + i * step; s += K.R(cx - 30, yy, 26, step - 3, "#3E4247") + K.R(cx + 4, yy, 26, step - 3, "#3E4247") + K.R(cx - 22, yy + step / 2 - 4, 10, 5, "#9AA6B1") + K.R(cx + 12, yy + step / 2 - 4, 10, 5, "#9AA6B1"); }
    if (o.bars !== false) { s += K.R(x + 10, top, 7, n * step - 6, "#D7DADC") + K.R(x + w - 17, top, 7, n * step - 6, "#C9A15E"); }
    return { s: s, cx: cx, main: [cx, y + 23], bus: [cx, top + step * n / 2], nbar: [x + 13, top + 10], gbar: [x + w - 13, top + 10], brk: function (i, side) { return [cx + (side ? 17 : -17), top + i * step + step / 2]; } };
  }
  function recept(x, y, k) {
    k = k || 1; var s = K.R(x - 14 * k, y - 22 * k, 28 * k, 44 * k, "#F4F4F2", ' rx="3"');
    [-10, 10].forEach(function (d) { s += K.R(x - 9 * k, y + d * k - 8 * k, 18 * k, 16 * k, "#EDEBE6", ' rx="4"') + K.R(x - 6 * k, y + d * k - 5 * k, 2.4 * k, 6 * k, "#10241F", ' stroke-width="0"') + K.R(x + 4 * k, y + d * k - 5 * k, 2 * k, 5 * k, "#10241F", ' stroke-width="0"') + K.circ(x, y + d * k + 4 * k, 1.6 * k, "#10241F"); });
    return s;
  }
  function pole(x, gy, h) { return K.R(x - 5, gy - h, 10, h, "#8A6A48") + K.R(x - 24, gy - h + 10, 48, 6, "#8A6A48") + K.R(x + 6, gy - h + 22, 18, 26, "#7D8A96", ' rx="4"'); }
  function bulb(x, y, on) { return K.circ(x, y, 12, on ? "#FFE08A" : "#F4F4F2") + K.R(x - 6, y + 10, 12, 8, "#9AA6B1"); }
  function rod(x, y, L) { return K.R(x - 3, y, 6, L, GRD); }
  K.E.flat = flat; K.E.wire = wire; K.E.panel = panel; K.E.recept = recept; K.E.pole = pole; K.E.bulb = bulb; K.E.rod = rod;
  function ground(y) { return K.soil(0, y, 480, 300 - y) + '<path d="M0 ' + y + ' h480" stroke="' + C.grass + '" stroke-width="5"/>'; }
  K.E.ground = ground;
  // side view of a house wall with a mast, service head, drip loops, meter and a panel inside
  function serviceWall(o) {
    o = o || {}; var s = ground(250);
    s += K.R(250, 90, 230, 160, C.wall) + K.poly([[230, 98], [480, 20], [480, 34], [250, 104]], C.roof);
    s += K.R(300, 30, 7, 140, "#9AA6B1") + K.path("M303 30 q0 -12 14 -10", "none", "#10241F", 6);
    s += K.R(285, 170, 36, 46, "#C9CED3", ' rx="14"') + K.circ(303, 190, 10, "#EDF3F6");
    s += K.R(307, 216, 6, 34, "#9AA6B1");
    return s;
  }

  // ---- L0 The words
  PIC("electrical", 0, "", function () {
    var s = flat() + ground(250) + pole(40, 250, 170);
    s += K.R(170, 110, 300, 140, C.wall) + K.poly([[150, 116], [320, 40], [480, 110], [480, 120], [320, 50], [150, 126]], C.roof);
    s += K.path("M64 104 Q140 130 196 100", "none", HOT, 2.5) + K.R(196, 92, 8, 70, "#9AA6B1") + K.R(186, 150, 28, 34, "#C9CED3", ' rx="10"');
    var p = panel(250, 150, 60, 80, { n: 3 }); s += p.s + wire("M310 170 H380 V150", HOT, 3) + recept(380, 140, 0.8) + wire("M310 200 H420 V160", HOT, 3) + bulb(420, 150, true);
    [[60, 90], [190, 100], [280, 160], [380, 128]].forEach(function (q, i, a) { if (i) s += K.arrow([a[i - 1][0] + 10, a[i - 1][1] + 20], [q[0] - 6, q[1] + 20], "#B7812B", 2); });
    s += K.lbl([60, 110], 30, 120, "Street → meter → panel → outlet:\nlearn words in that order", "order the electricity travels");
    return K.svg(s, "The path electricity travels");
  });

  PIC("electrical", 0, "From the street to the house", function () {
    var s = flat() + ground(250) + pole(40, 250, 180) + serviceWall();
    s += K.path("M64 92 Q180 118 292 46", "none", HOT, 2.5) + K.path("M292 46 q8 14 12 -8", "none", HOT, 2.5);
    s += K.path("M40 250 v30 H305", "none", HOT, 3, ' stroke-dasharray="7 5"');
    var p = panel(380, 140, 60, 90, { n: 3 }); s += p.s + wire("M310 236 H360 V180 H380", HOT, 3);
    s += K.lbl([170, 98], -30, -60, "Service drop: overhead", "service drop") +
      K.lbl([170, 280], -40, -16, "Service lateral: underground", "service lateral") +
      K.lbl([296, 48], -80, 40, "Service point: where the utility\nends (usually the drip loops)", "where the utility") +
      K.lbl([340, 236], -10, -150, "Service entrance conductors", "service entrance conductors") +
      K.lbl([410, 160], 0, -110, "Service equipment =\nmain disconnect", "main disconnect");
    return K.svg(s, "From the street to the house");
  });

  PIC("electrical", 0, "Inside the house", function () {
    var s = flat(); var p = panel(40, 30, 120, 220, { n: 6 }); s += p.s;
    s += K.R(176, 40, 70, 150, "#AEB6BD", ' rx="3"') + K.R(186, 60, 50, 110, "#C7CDD2") + K.txt(211, 120, "cover", 10, "#4A5A63", "middle");
    var q = panel(300, 40, 70, 110, { n: 3, main: false }); s += q.s + wire("M100 240 V270 H335 V150", HOT, 3);
    s += wire("M160 90 H270 V210 H300", "#E8E8E2", 3) + recept(310, 230, 0.8) + bulb(430, 210, true) + wire("M370 110 H430 V198", HOT, 2.5);
    s += K.R(400, 260, 70, 10, "#F2EAD0", ' rx="4"') + K.R(400, 280, 70, 8, "#9AA6B1");
    s += K.lbl([60, 50], 10, -30, "Panelboard inside the enclosure", "panelboard") +
      K.lbl([211, 100], 10, -70, "Dead front cover", "dead front") +
      K.lbl(p.bus, 40, -30, "Bus: heavy metal bar", "heavy metal bar") +
      K.lbl(p.nbar, 70, 100, "Terminal bars", "terminal bars") +
      K.lbl([100, 30], -60, -15, "Lug", "lug") +
      K.lbl([335, 60], 20, -40, "Subpanel", "subpanel") +
      K.lbl([200, 270], 0, 16, "Feeder conductors", "feeder conductors") +
      K.lbl([270, 180], -40, 40, "Branch circuit", "branch circuit") +
      K.lbl([430, 210], 0, -40, "Outlet: receptacle or light", "an outlet is") +
      K.lbl([435, 264], -60, 0, "NM cable", "nm cable") + K.lbl([435, 284], -60, 4, "Raceway (conduit)", "raceway");
    return K.svg(s, "Inside the house");
  });

  PIC("electrical", 0, "The three kinds of wire", function () {
    var s = flat();
    s += K.R(30, 100, 160, 40, "#F2EAD0", ' rx="18"') + wire("M190 108 H300", HOT, 6) + wire("M190 120 H300", NEU, 6) + K.path("M190 132 H300", "none", GRD, 3);
    var p = panel(330, 40, 90, 140, { n: 4 }); s += p.s + K.path("M412 150 V250 H440 V230", "none", GRD, 3) + ground(230) + rod(440, 232, 60);
    s += K.lbl([290, 108], -20, -70, "Hot = ungrounded conductor", "ungrounded conductor") +
      K.lbl([290, 120], 10, 50, "Neutral = grounded conductor", "grounded conductor") +
      K.lbl([280, 132], -120, 100, "Bare/green = equipment grounding\nconductor (EGC), since ~1960", "equipment grounding conductor") +
      K.lbl([440, 270], -80, 0, "Grounding electrode (rod)", "grounding electrode =") +
      K.lbl([412, 200], -110, 0, "GEC: wire to the electrode", "grounding electrode conductor");
    return K.svg(s, "Hot, neutral and ground");
  });

  // ---- L1 How electricity works
  PIC("electrical", 1, "", function () {
    var s = flat() + K.R(30, 110, 70, 80, "#7D8A96", ' rx="8"') + K.txt(65, 156, "SOURCE", 11, "#fff", "middle", 800);
    s += wire("M100 130 H300 V120", HOT, 5) + wire("M100 170 H300 V180", NEU, 5) + bulb(320, 150, true);
    s += K.arrow([150, 120], [240, 120], RED, 2.5) + K.arrow([240, 182], [150, 182], C.blue, 2.5);
    s += K.lbl([200, 130], 0, -70, "Out on the hot wire", "hot wire") + K.lbl([320, 150], 40, -60, "Work at the load", "load") +
      K.lbl([200, 170], 0, 70, "Back on the neutral: always a loop", "always a loop");
    return K.svg(s, "Electricity runs in a loop");
  });

  PIC("electrical", 1, "Four measurements", function () {
    var s = flat() + K.card(8, 20, 228, 130, "Volts = pressure") + K.card(244, 20, 228, 130, "Amps = flow") + K.card(8, 160, 228, 130, "Watts = work") + K.card(244, 160, 228, 130, "Ohms = resistance");
    s += K.R(30, 90, 180, 20, "#9FD3F2") + K.circ(120, 70, 16, "#fff") + K.line([120, 70], [130, 60], RED, 2);
    s += K.R(266, 90, 180, 20, "#9FD3F2") + K.arrow([290, 100], [430, 100], C.blue, 3);
    s += K.circ(120, 230, 34, "#EDE7DB") + K.path("M120 196 v68 M86 230 h68 M96 206 l48 48 M144 206 l-48 48", "none", "#8A6A48", 3) + K.path("M30 190 h50", "none", "#5AA9E6", 8);
    s += K.R(266, 220, 70, 20, "#9FD3F2") + K.R(336, 225, 40, 10, "#9FD3F2") + K.R(376, 220, 70, 20, "#9FD3F2");
    s += K.lbl([120, 70], 60, -10, "Pushes", "pressure") + K.lbl([360, 100], 0, 30, "Gallons per minute", "gallons") +
      K.lbl([120, 230], 60, 30, "Work done", "work being done") + K.lbl([356, 230], 0, 40, "Holds flow back", "holds the flow back");
    return K.svg(s, "Volts, amps, watts, ohms");
  });

  PIC("electrical", 1, "Two formulas", function () {
    var s = flat() + K.poly([[110, 40], [200, 190], [20, 190]], "#FFF6DD") + K.line([42, 135], [178, 135]) + K.line([110, 135], [110, 190]);
    s += K.txt(110, 115, "P", 26, "#10241F", "middle", 800) + K.txt(70, 175, "E", 24, "#10241F", "middle", 800) + K.txt(150, 175, "I", 24, "#10241F", "middle", 800);
    s += bulb(300, 80, true) + K.txt(330, 70, "100 W ÷ 120 V", 12, "#10241F", "start", 700) + K.txt(330, 88, "= 0.83 A", 12, RED, "start", 800);
    s += wire("M240 230 H470", HOT, 2) + K.txt(250, 220, "120 V", 11, "#10241F", "start", 700) + K.txt(440, 220, "less", 11, RED, "middle", 700);
    s += K.lbl([110, 190], 0, 60, "15 A × 120 V = 1,800 W", "1,800") + K.lbl([300, 80], 20, 50, "Ohm's Law: amps = volts / ohms", "0.83") +
      K.lbl([440, 230], -60, 40, "Long or small wire: voltage drops", "voltage at the far end");
    return K.svg(s, "Watt's Law and Ohm's Law");
  });

  PIC("electrical", 1, "What comes into a house", function () {
    var s = flat() + K.card(8, 20, 228, 120, "AC vs DC");
    var d = "M24 80"; for (var i = 0; i <= 100; i++) d += " L" + (24 + i * 1.9) + " " + (80 - 28 * Math.sin(i / 100 * Math.PI * 4)); s += K.path(d, "none", C.blue, 2.4) + K.path("M24 124 H214", "none", RED, 2.4);
    s += K.R(40, 170, 80, 90, "#7D8A96", ' rx="8"') + wire("M120 185 H300", HOT, 4) + wire("M120 215 H300", NEU, 4) + wire("M120 245 H300", RED, 4);
    s += K.dim([320, 185], [320, 245], "240 V", 22, 4) + K.dim([370, 185], [370, 215], "120 V", 22, 4) + K.txt(80, 280, "transformer", 10, "#4A5A63", "middle");
    s += K.lbl([120, 60], 200, -10, "AC: 60 cycles per second", "60 cycles") + K.lbl([214, 124], 16, 0, "DC: one way (batteries)", "direct current") +
      K.lbl([320, 215], 70, 50, "Hot to hot: 240 V", "hot to hot") + K.lbl([370, 200], 60, -60, "Hot to neutral: 120 V", "hot to neutral") +
      K.lbl([80, 170], 10, -12, "Single phase; 3-phase = commercial", "three phase");
    return K.svg(s, "Single phase 240/120 volt service");
  });

  PIC("electrical", 1, "Old work and new rules", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Existing work") + K.card(244, 20, 228, 270, "New or changed work");
    s += recept(122, 130, 1.4) + K.ok([160, 90]);
    s += recept(330, 130, 1.4) + K.path("M360 130 h60 v-40", "none", HOT, 3) + K.R(406, 70, 30, 24, "#F2C14E") + K.txt(421, 86, "NEW", 9, "#10241F", "middle", 800);
    s += K.R(300, 210, 70, 50, "#fff") + K.txt(335, 232, "PERMIT", 10, "#10241F", "middle", 800) + K.txt(335, 248, "?", 14, RED, "middle", 800);
    s += K.lbl([122, 160], 0, 70, "Met the rules then, works\nsafely: no update needed", "existing work") +
      K.lbl([421, 82], 0, 40, "Meets today's rules", "new, changed") + K.lbl([370, 235], 40, 30, "Ask about permits", "permits");
    return K.svg(s, "Old work and new work");
  });

  // ---- L2 Grounding and bonding
  PIC("electrical", 2, "", function () {
    var s = flat() + K.card(8, 30, 228, 250, "Grounding") + K.card(244, 30, 228, 250, "Bonding");
    s += K.path("M122 60 l-18 40 h14 l-12 36", "none", "#E9B30C", 5) + ground(220).replace(/<rect x="0"/, '<rect x="9"') ;
    s += rod(122, 200, 60) + K.person(358, 210, 1);
    s += K.lbl([122, 120], 0, 110, "Both are safety systems,\nidle in normal use", "safety systems");
    return K.svg(s, "Grounding vs bonding");
  });

  PIC("electrical", 2, "Grounding: mostly protects equipment", function () {
    var s = flat() + ground(240) + pole(80, 240, 190) + K.path("M90 30 l-18 40 h14 l-12 36", "none", "#E9B30C", 5);
    s += K.R(260, 120, 200, 120, C.wall) + K.path("M104 84 Q200 110 280 130", "none", HOT, 2.5) + K.R(330, 160, 40, 60, "#AEB6BD");
    s += K.path("M350 220 V250 H400", "none", GRD, 3) + rod(400, 250, 46) + K.arrow([400, 262], [400, 296], "#E9B30C", 3);
    s += K.lbl([400, 270], -100, 10, "Connects the system to the earth", "to the earth") +
      K.lbl([84, 70], 70, -30, "Lightning near the transformer", "lightning") +
      K.lbl([180, 108], 20, 60, "High voltage line falls on the drop", "high voltage line") +
      K.lbl([350, 160], 40, -60, "Like a surge suppressor (it isn't one)", "surge suppressor");
    return K.svg(s, "Grounding sends surges to earth");
  });

  PIC("electrical", 2, "Bonding: mostly protects people", function () {
    var s = flat(); var p = panel(30, 40, 90, 160, { n: 5 }); s += p.s;
    s += K.R(300, 100, 120, 130, "#E9EEF2", ' rx="6"') + K.txt(360, 170, "appliance", 11, "#4A5A63", "middle");
    s += wire("M120 80 H260 V120 H300", HOT, 3) + K.path("M300 120 l-12 8", "none", "#E9B30C", 3) + K.path("M300 210 H200 V190 H112", "none", GRD, 3);
    s += K.arrow([250, 222], [140, 222], RED, 2.5) + K.bad([75, 70]);
    s += K.R(160, 250, 280, 10, "#B87333") + K.path("M220 250 V240 H260 V210", "none", GRD, 2);
    s += K.lbl([330, 255], 0, 30, "Bond metal pipes, boxes, cases", "joins metal") +
      K.lbl([300, 122], 60, -70, "Ground fault: hot touches metal", "ground fault") +
      K.lbl([75, 70], 70, -40, "Big current: the breaker trips", "breaker trips") +
      K.lbl([190, 222], -10, -60, "Clearing the fault", "clearing the fault");
    return K.svg(s, "Bonding clears a fault");
  });

  PIC("electrical", 2, "Why the path must be low resistance", function () {
    var s = flat(); var p = panel(30, 40, 90, 160, { n: 5 }); s += p.s;
    s += K.R(330, 120, 30, 120, "#B87333") + K.R(320, 150, 50, 16, "#9AA6B1") + K.R(322, 152, 46, 12, "#E9D8B6", ' fill-opacity=".8"');
    s += K.path("M112 190 V260 H300 V158 H320", "none", GRD, 3) + K.txt(220, 150, "120 V ÷ 10 Ω = 12 A", 15, RED, "middle", 800);
    s += K.lbl([345, 158], 0, -100, "Painted or loose clamp: +10 ohms", "10 ohms") +
      K.lbl(p.brk(1, 0), 160, -10, "12 A won't trip a 15 A breaker,\nbut it can kill", "12 amps");
    return K.svg(s, "A bad clamp adds resistance");
  });

  PIC("electrical", 2, "Two myths the exam likes", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Returns to source") + K.card(165, 20, 150, 270, "All paths") + K.card(322, 20, 150, 270, "EGC = bonding");
    s += K.R(40, 60, 80, 50, "#7D8A96", ' rx="6"') + K.arrow([80, 230], [80, 120], C.blue, 3) + K.txt(80, 250, "load", 10, "#4A5A63", "middle");
    s += K.path("M190 80 H290 M190 80 V220 H290 V80 M190 150 H290", "none", HOT, 2) + K.R(225, 140, 30, 20, "#E9B30C") + K.arrow([240, 230], [240, 260], C.blue, 2);
    s += K.R(350, 90, 94, 30, "#F2EAD0", ' rx="12"') + K.path("M397 120 V220", "none", GRD, 3);
    s += K.lbl([80, 80], 0, 150, "To the transformer,\nnot to the ground", "return to its source") +
      K.lbl([240, 150], 0, 120, "Current on every path", "all available paths") +
      K.lbl([397, 180], 0, 70, "Not part of the\nelectrode system", "really a bonding wire");
    return K.svg(s, "Myths");
  });

  // ---- L3 Electrodes
  PIC("electrical", 3, "Grounding electrodes: 20, 8, 10", function () {
    var s = flat() + ground(120) + K.R(20, 60, 200, 60, C.wall) + K.R(10, 200, 220, 40, C.conc);
    for (var i = 0; i < 4; i++) s += K.R(20, 210 + i * 7, 200, 3, "#8E5C00", ' stroke-width="0"');
    s += K.R(220, 140, 250, 12, "#B87333") + rod(300, 120, 160);
    s += K.path("M60 120 V200 M120 100 H300 V120 M200 100 V140", "none", GRD, 2.5);
    s += K.dim([10, 250], [230, 250], "≥ 20 ft", 0, 14) + K.dim([316, 120], [316, 280], "≥ 8 ft", 10, 0, "start") + K.dim([220, 166], [470, 166], "≥ 10 ft in earth", 0, 14);
    s += K.lbl([120, 220], 0, -70, "Ufer: #4 rebar or bare copper\nin the footing", "concrete-encased") +
      K.lbl([300, 250], 60, 10, "Rod driven 8 ft", "driven at least 8") +
      K.lbl([420, 146], 0, -60, "Metal water pipe or well casing", "metal water service pipe") +
      K.lbl([200, 100], 40, -60, "All present: bonded together", "bonded together");
    return K.svg(s, "Grounding electrodes");
  });

  PIC("electrical", 3, "Grounding electrode conductor (GEC) size, copper", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Copper GEC size");
    s += K.circ(60, 90, 8, "#B87333") + K.circ(60, 150, 11, "#B87333") + K.circ(60, 220, 14, "#B87333");
    s += K.txt(90, 94, "#8", 14, "#10241F", "start", 800) + K.txt(90, 154, "#6", 14, "#10241F", "start", 800) + K.txt(90, 224, "#4", 14, "#10241F", "start", 800);
    s += K.R(250, 60, 210, 200, C.wall) + K.R(250, 200, 210, 12, "#B87333") + K.R(330, 194, 20, 24, "#9AA6B1") + K.dim([260, 230], [340, 230], "≤ 5 ft", 0, 14);
    s += K.lbl([120, 90], 60, -10, "125 A and smaller", "125 amps") + K.lbl([120, 150], 60, -10, "150 A and larger", "150 amps") +
      K.lbl([120, 220], 40, 40, "Ufer with 200 A+ service", "#4 for a ufer") + K.lbl([340, 206], 20, -90, "Water pipe clamp within 5 ft\nof where the pipe enters", "within 5 feet");
    return K.svg(s, "GEC size");
  });

  PIC("electrical", 3, "One connection only", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Service equipment") + K.card(244, 20, 228, 270, "After it: never again");
    var a = panel(50, 50, 140, 180, { n: 5 }); s += a.s + K.R(60, 236, 120, 5, GRN);
    var b = panel(290, 50, 140, 180, { n: 5, main: false }); s += b.s + K.R(300, 236, 120, 5, RED) + K.bad([440, 250]);
    s += K.lbl([120, 238], 0, 40, "Neutral meets ground here, once", "joins the neutral at the service") +
      K.lbl([360, 238], 0, 40, "2nd connection: neutral current\non bonding wires", "second connection");
    return K.svg(s, "One neutral-ground connection");
  });

  PIC("electrical", 3, "What gets bonded", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F3EEE4", ' stroke-width="0"');
    s += K.R(20, 80, 440, 12, "#B87333") + K.R(110, 70, 40, 32, "#5E6A75", ' rx="4"') + K.R(260, 70, 30, 32, "#9FB3BF", ' rx="4"');
    s += K.path("M100 76 Q130 50 160 76", "none", GRD, 3) + K.path("M250 76 Q275 50 300 76", "none", GRD, 3);
    s += K.R(20, 190, 120, 10, "#5E6A75") + K.path("M140 195 Q190 195 200 230 T260 250 H460", "none", "#E9B30C", 6);
    s += K.R(130, 186, 14, 18, "#9AA6B1") + K.path("M137 186 V150", "none", GRD, 2.5);
    s += K.R(360, 130, 50, 40, "#C9CED3") + K.R(366, 136, 38, 28, "#E9D8B6");
    s += K.lbl([20, 86], 20, 50, "Metal water, gas pipes, ducts", "metal water and gas") +
      K.lbl([385, 150], 20, 70, "Clamp on clean metal", "clean metal") +
      K.lbl([130, 60], 40, -30, "Jumper around the water meter", "water meter") +
      K.lbl([275, 60], 80, 0, "…and softener or filter", "softener") +
      K.lbl([137, 186], 120, -30, "CSST: bond at first metal pipe\nafter the meter", "csst");
    return K.svg(s, "What gets bonded");
  });

  PIC("electrical", 3, "Report these", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#F3EEE4", ' stroke-width="0"');
    s += K.path("M40 40 V150 l10 6 l-10 6 V260", "none", GRD, 3) + K.R(34, 146, 14, 20, "#C4C4C4") + K.bad([60, 120]);
    s += K.R(120, 60, 12, 220, "#B87333") + K.R(110, 120, 32, 14, "#8E7350") + K.bad([150, 110]);
    s += K.R(200, 40, 10, 100, "#9AA6B1") + K.R(198, 140, 14, 14, "#E8E8E2") + K.R(200, 154, 10, 100, "#9AA6B1") + K.bad([224, 148]);
    s += K.R(280, 200, 190, 10, "#B87333") + K.R(420, 196, 16, 18, "#9AA6B1") + K.dim([290, 230], [428, 230], "> 5 ft", 0, 14);
    s += K.R(330, 80, 40, 32, "#5E6A75", ' rx="4"') + K.R(290, 90, 140, 12, "#B87333", ' fill-opacity=".9"') + K.R(330, 80, 40, 32, "#5E6A75", ' rx="4"') + K.bad([380, 70]);
    s += K.lbl([40, 156], 30, 110, "GEC loose, small, badly spliced", "gec loose") +
      K.lbl([126, 127], 30, -100, "Clamp painted or corroded", "painted or corroded") +
      K.lbl([205, 147], 30, 70, "Plastic fitting on metal conduit", "plastic fittings") +
      K.lbl([428, 205], -40, 60, "Clamp > 5 ft from pipe entry", "more than 5 feet") +
      K.lbl([350, 96], 30, 50, "No jumper at meter; CSST unbonded", "no jumper");
    return K.svg(s, "Grounding and bonding defects");
  });

  // ---- L4 Service size
  PIC("electrical", 4, "Voltage and current", function () {
    var s = flat() + K.txt(240, 26, "Service size (amps)", 13, "#10241F", "middle", 800);
    s += K.bars([["Two-family unit", 60, "#F2C14E"], ["Minimum house", 100, "#E07B39"], ["Newer houses", 150, C.blue, 200], ["Large houses", 400, "#7FB069"]], 130, 50, 0.7, 40, " A");
    s += K.txt(240, 236, "240 V single phase = normal", 13, "#10241F", "middle", 700);
    s += K.lbl([240, 240], 0, 36, "120 V only: deficiency; no 220 V today", "120 volt only") +
      K.lbl([200, 100], 150, 0, "< 100 A: report, even original", "100 amps") +
      K.lbl([172, 60], 130, -12, "Each unit may have 60 A; tell client", "60 amps") +
      K.lbl([270, 140], 160, 0, "Newer: 150 or 200", "150 or 200") + K.lbl([400, 180], -30, 30, "Up to 400", "up to 400");
    return K.svg(s, "Service voltage and amps");
  });

  PIC("electrical", 4, "Finding the service amperage", function () {
    var s = flat();
    s += K.R(20, 40, 100, 80, "#fff", ' rx="8"') + K.R(190, 40, 100, 80, "#fff", ' rx="8"') + K.R(360, 40, 100, 80, "#fff", ' rx="8"');
    s += K.txt(70, 70, "SE wires", 12, "#10241F", "middle", 800) + K.txt(70, 96, "2/0 Cu: 200", 13, "#4A5A63", "middle", 700) + K.txt(240, 70, "Service eqpt", 12, "#10241F", "middle", 800) + K.txt(240, 96, "150", 15, RED, "middle", 800) + K.txt(410, 70, "Panel", 12, "#10241F", "middle", 800) + K.txt(410, 96, "150", 15, RED, "middle", 800);
    s += K.arrow([122, 80], [186, 80], "#10241F", 2) + K.arrow([292, 80], [356, 80], "#10241F", 2) + K.txt(240, 152, "= 150 A service", 18, RED, "middle", 800);
    s += K.R(40, 210, 50, 60, "#C9CED3", ' rx="18"') + K.circ(65, 236, 14, "#EDF3F6") + K.bad([100, 214]);
    s += K.R(340, 205, 40, 46, "#AEB6BD") + K.R(390, 205, 40, 46, "#AEB6BD") + K.R(440, 205, 30, 46, "#AEB6BD");
    s += K.lbl([300, 156], 20, 30, "Lowest rated part = the service", "lowest rated") +
      K.lbl([70, 100], 0, 80, "2/0 copper (200) + 150 A gear", "2/0") +
      K.lbl([65, 236], 30, 40, "Not by the meter or meter base", "meter base") +
      K.lbl([400, 251], 0, 34, "Several disconnects? Say so;\nrecommend an electrician", "cannot tell");
    return K.svg(s, "The service is its smallest part");
  });

  PIC("electrical", 4, "Finding the service amperage|3", function () {
    var s = flat(); var p = panel(260, 40, 140, 220, { n: 6 }); s += p.s + K.txt(330, 32, "NEW 200 A", 12, "#10241F", "middle", 800);
    s += K.path("M80 0 V60 Q80 80 120 80 H330 V52", "none", "#10241F", 4) + K.path("M80 0 V60 Q80 80 120 80 H330 V52", "none", RED, 2.4);
    s += K.path("M150 60 q6 -10 0 -20 q-6 -10 0 -20 M180 60 q6 -10 0 -20 q-6 -10 0 -20", "none", "#E07B39", 2);
    s += K.lbl([120, 80], 0, 100, "Old, smaller service entrance\nwires: can overheat. Report.", "danger case");
    return K.svg(s, "New big panel on old small wires");
  });

  PIC("electrical", 4, "Circuits a modern house needs", function () {
    var s = flat(); var p = panel(20, 40, 100, 220, { n: 6 }); s += p.s;
    var icons = [["Kitchen counter ×2", 50, "kitchen countertop", "20 A ×2"], ["Laundry", 95, "laundry receptacles", "20 A"], ["Bathroom", 140, "bathroom receptacles", "20 A"], ["Furnace / air handler", 185, "furnace", "own"], ["Range, dryer (240 V)", 230, "240 volt appliances", "own"]];
    icons.forEach(function (r, i) { var b = p.brk(i, 1); s += K.path("M" + b[0] + " " + b[1] + " H200 V" + r[1], "none", i > 3 ? RED : HOT, 2) + K.R(200, r[1] - 16, 50, 32, "#fff", ' rx="6"') + K.txt(225, r[1] + 5, r[3], 11, "#10241F", "middle", 800); s += K.lbl([250, r[1]], 30, 0, r[0], r[2]); });
    return K.svg(s, "Required circuits");
  });

  PIC("electrical", 4, "Multiwire branch circuits", function () {
    var s = flat(); var p = panel(20, 40, 100, 220, { n: 6 }); s += p.s + K.R(46, 96, 48, 6, "#F2C14E");
    s += wire("M53 99 H200 V110 H300", HOT, 3) + wire("M87 120 H190 V150 H300", RED, 3) + wire("M30 70 H180 V130 H300", NEU, 3);
    s += recept(330, 130, 1.4) + K.path("M318 130 h24", "none", RED, 2);
    s += K.dim([400, 110], [400, 150], "240 V", 24, 4) + K.dim([430, 110], [430, 130], "120", 24, 4);
    s += K.R(380, 226, 80, 44, "#fff", ' rx="6"') + K.txt(420, 252, "load calc", 11, "#4A5A63", "middle", 700) + K.bad([460, 226]);
    s += K.lbl([240, 130], 40, -100, "Two hots share one neutral", "share one neutral") +
      K.lbl([330, 150], 0, 70, "Split-wired kitchen; dryer, range", "split-wired") +
      K.lbl([70, 99], 150, 170, "Approved handle tie", "handle tie") +
      K.lbl([420, 270], 0, 20, "Load calculation: electrician", "load calculation");
    return K.svg(s, "Multiwire branch circuit");
  });

  // ---- L5 Service drop and lateral
  PIC("electrical", 5, "The parts", function () {
    var s = flat() + pole(40, 250, 180) + serviceWall() + K.path("M64 92 Q180 118 292 46", "none", HOT, 2.5) + K.path("M292 46 q8 14 12 -8", "none", HOT, 2.5);
    s += K.path("M40 250 v30 H305", "none", HOT, 3, ' stroke-dasharray="7 5"');
    s += K.lbl([170, 98], -40, -60, "Service drop: overhead", "overhead") + K.lbl([170, 280], -40, -16, "Lateral: underground", "underground") +
      K.lbl([303, 90], 60, -10, "Service mast", "service mast") + K.lbl([316, 22], 60, 10, "Service head (gooseneck) down", "service head") +
      K.lbl([296, 50], -70, 50, "Drip loops below the head", "drip loops") + K.lbl([303, 190], 60, 20, "Water in → corrosion → heat → fire", "corrosion");
    return K.svg(s, "Service drop parts");
  });

  PIC("electrical", 5, "Clearance above the roof", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Under 4/12") + K.card(165, 20, 150, 270, "4/12 or steeper") + K.card(322, 20, 150, 270, "At the edge");
    s += K.poly([[20, 230], [146, 210], [146, 220], [20, 240]], C.roof) + K.path("M20 110 H146", "none", HOT, 2.5) + K.dim([90, 112], [90, 218], "8 ft", 18, 4);
    s += K.poly([[177, 260], [303, 170], [303, 182], [177, 272]], C.roof) + K.path("M177 120 H303", "none", HOT, 2.5) + K.dim([260, 122], [260, 200], "3 ft", 18, 4);
    s += K.poly([[334, 240], [430, 180], [430, 192], [334, 252]], C.roof) + K.R(420, 140, 6, 60, "#9AA6B1") + K.path("M423 140 Q380 150 334 150", "none", HOT, 2.5) + K.dim([380, 152], [380, 212], "18\"", 14, 4);
    s += K.lbl([60, 110], 30, -50, "8 ft", "less than 4/12") + K.lbl([220, 120], 20, -50, "3 ft", "4/12 or steeper") +
      K.lbl([380, 150], 0, -80, "< 6 ft of wire over\n≤ 4 ft of roof: 18 in", "18 inches");
    return K.svg(s, "Clearance above the roof");
  });

  PIC("electrical", 5, "Clearance above the ground", function () {
    var s = flat() + ground(260) + pole(20, 260, 230);
    s += K.R(60, 254, 60, 6, "#D8CBB4") + K.R(150, 254, 80, 6, "#8A8F96") + K.R(260, 254, 100, 6, "#4A4F56") + K.R(380, 252, 90, 8, "#7FC4E8");
    s += K.path("M30 40 Q240 60 470 40", "none", HOT, 2.5);
    s += K.dim([90, 254], [90, 180], "10'", 12, 0, "start") + K.dim([190, 254], [190, 160], "12'", 12, 0, "start") + K.dim([310, 254], [310, 110], "18'", 12, 0, "start") + K.dim([425, 252], [425, 50], "22 1/2'", 12, 0, "start");
    s += K.lbl([90, 256], -20, 25, "Walkway 10 ft", "walkway") + K.lbl([190, 256], 0, 25, "Driveway 12 ft", "driveway") +
      K.lbl([310, 256], 0, 25, "Street 18 ft", "public street") + K.lbl([425, 256], 10, 25, "Pool 22 1/2 ft", "swimming pool");
    return K.svg(s, "Clearance above the ground");
  });

  PIC("electrical", 5, "Clearance to openings", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(120, 90, 110, 120, "#BFE0F2") + K.R(110, 210, 130, 10, "#EDE7DB");
    s += K.path("M330 0 V260", "none", HOT, 3) + K.path("M40 250 H330", "none", HOT, 3) + K.dim([232, 150], [328, 150], "3 ft", 0, -6) + K.dim([175, 222], [175, 248], "3 ft", 18, 4);
    s += K.poly([[360, 180], [480, 140], [480, 150], [360, 190]], C.roof) + K.path("M330 230 q14 20 28 0", "none", HOT, 3);
    s += K.lbl([280, 150], 30, -90, "3 ft from sides and sill", "sill") + K.lbl([175, 85], 0, -50, "Nothing needed above", "no clearance is required above") +
      K.lbl([344, 240], 50, 30, "Measure to the lowest wire", "lowest wire") + K.lbl([420, 160], 10, 60, "New porch roof can break it", "porch roof");
    return K.svg(s, "Clearance to windows and doors");
  });

  PIC("electrical", 5, "Report these", function () {
    var s = flat() + pole(40, 250, 180) + serviceWall();
    s += K.path("M64 92 Q180 118 292 46", "none", HOT, 2.5) + K.path("M120 60 l40 40 m-20 -48 l10 60 M100 80 l70 10", "none", "#6B8E4E", 5);
    s += K.path("M300 30 l8 -8", "none", "#9AA6B1", 7) + K.bad([320, 60]) + K.R(282, 168, 42, 52, "none", ' stroke="#B1342A" stroke-width="2.5"');
    s += K.dim([200, 140], [200, 250], "low", 12, 0, "start");
    s += K.lbl([140, 80], -40, 70, "Wires in tree limbs; bare splice", "tree limbs") + K.lbl([306, 26], 70, 0, "Loose or bent mast; bad flashing", "bent mast") +
      K.lbl([200, 200], -60, 30, "Clearance too small", "clearance that is too small") + K.lbl([303, 190], 60, 30, "Meter base loose or unsealed", "meter base");
    return K.svg(s, "Service drop defects");
  });

  // ---- L6 Service equipment and panels
  PIC("electrical", 6, "Service equipment", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"');
    for (var i = 0; i < 6; i++) s += K.R(20 + (i % 3) * 70, 40 + Math.floor(i / 3) * 90, 56, 76, "#AEB6BD", ' rx="3"') + K.R(66 + (i % 3) * 70, 60 + Math.floor(i / 3) * 90, 6, 22, "#3E4247");
    s += K.ok([120, 230]) + K.R(240, 40, 56, 76, "#AEB6BD", ' rx="3"', ' rx="3"') + K.bad([268, 130]);
    s += K.R(330, 40, 120, 40, "#fff") + K.txt(390, 64, "SERVICE DISCONNECT", 9, RED, "middle", 800);
    s += K.R(340, 160, 100, 90, "#5E6A75", ' rx="4"') + K.R(360, 180, 60, 50, "#2B2E35");
    s += K.lbl([120, 230], 40, 0, "≤ 6 switches, one location", "no more than six") + K.lbl([390, 60], 0, 50, "Labeled; listed as service eqpt", "labeled as the disconnect") +
      K.lbl([390, 205], -10, 70, "Old fuse block: may stay if safe", "fuse blocks");
    return K.svg(s, "Service equipment");
  });

  PIC("electrical", 6, "Kinds of enclosure", function () {
    var s = flat(), cards = [["Meter-main", "meter-main"], ["Main breaker", "main breaker panel"], ["Main lug", "main lug panel"], ["Subpanel", "downstream"], ["Split-bus", "split-bus"], ["Manufactured home", "manufactured home"]];
    cards.forEach(function (c, i) {
      var x = 8 + (i % 3) * 158, y = 20 + Math.floor(i / 3) * 140; s += K.card(x, y, 150, 132, c[0]);
      var cx = x + 75, cy = y + 30;
      if (i === 0) s += K.R(cx - 30, cy, 60, 90, "#AEB6BD") + K.circ(cx, cy + 20, 12, "#EDF3F6") + K.R(cx - 14, cy + 44, 28, 10, "#3E4247");
      if (i === 1) s += K.R(cx - 26, cy, 52, 90, "#AEB6BD") + K.R(cx - 14, cy + 6, 28, 14, "#3E4247");
      if (i === 2) s += K.R(cx - 26, cy, 52, 90, "#AEB6BD") + K.R(cx - 14, cy + 6, 28, 10, "#C9A15E");
      if (i === 3) s += K.R(cx - 26, cy, 52, 90, "#AEB6BD") + K.R(cx - 20, cy + 20, 6, 60, "#E8E8E2") + K.R(cx + 14, cy + 20, 6, 60, "#C9A15E");
      if (i === 4) s += K.R(cx - 26, cy, 52, 90, "#AEB6BD") + K.R(cx - 22, cy + 4, 44, 34, "#3E4247") + K.line([cx - 26, cy + 44], [cx + 26, cy + 44], "#10241F", 2);
      if (i === 5) s += K.R(cx - 40, cy + 50, 30, 40, "#AEB6BD") + K.R(cx - 27, cy + 20, 4, 70, "#8A6A48") + K.poly([[cx, cy + 40], [cx + 50, cy + 40], [cx + 50, cy + 90], [cx, cy + 90]], C.wall);
      var lines = ["Meter + main + panel", "Main + panel", "No main breaker", "Neutrals apart from grounds", "≤ 6 upper breakers", "Main on a yard post"];
      s += K.lbl([cx, cy + 40], 0, 52, lines[i], c[1]);
    });
    return K.svg(s, "Kinds of enclosure");
  });

  PIC("electrical", 6, "The enclosure itself", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Outdoors (side)") + K.card(165, 20, 150, 270, "Finished wall") + K.card(322, 20, 150, 270, "No enclosure");
    s += K.R(30, 50, 14, 220, "#E6D3B0") + K.R(52, 80, 50, 140, "#AEB6BD") + K.R(44, 100, 8, 8, "#5E6A75") + K.R(44, 190, 8, 8, "#5E6A75");
    s += K.R(180, 50, 120, 220, C.wall) + K.R(208, 90, 64, 120, "#AEB6BD") + K.R(204, 86, 72, 128, "none", ' stroke="#B7812B" stroke-dasharray="3 2"');
    s += K.R(370, 120, 50, 30, "#3E4247") + wire("M395 150 V220", HOT, 3) + K.bad([440, 110]);
    s += K.lbl([48, 140], 40, 90, "1/4 in air space", "1/4 inch") + K.lbl([206, 150], 20, 90, "Gap ≤ 1/8 in", "1/8 inch") + K.lbl([395, 135], 0, 100, "Not in a listed\nenclosure: defect", "not inside a listed enclosure");
    return K.svg(s, "The enclosure");
  });

  PIC("electrical", 6, "Where panels may not be", function () {
    var s = flat(), items = [["Closet", 0], ["Bathroom", 1], ["Storage", 2], ["Over stairs", 3], ["Stair landing", 4]];
    items.forEach(function (it, i) {
      var x = 14 + i * 93; s += K.card(x, 60, 86, 150, it[0]) + K.R(x + 28, 100, 30, 46, "#AEB6BD");
      if (i === 0) s += K.line([x + 10, 94], [x + 76, 94], "#5E6A75", 3);
      if (i === 1) s += K.R(x + 12, 160, 60, 30, "#F4F4F2", ' rx="10"');
      if (i === 2) s += K.R(x + 10, 160, 30, 30, "#C99A5B") + K.R(x + 46, 166, 26, 24, "#C99A5B");
      if (i === 3) s += K.path("M" + (x + 10) + " 200 h16 v-12 h16 v-12 h16 v-12 h16", "none", "#8A6A48", 3);
      if (i === 4) s += K.R(x + 10, 186, 66, 6, "#8A6A48");
      s += i < 4 ? K.bad([x + 70, 96]) : K.ok([x + 70, 96]);
    });
    s += K.lbl([200, 210], 0, 50, "Not in closets, baths, storage, over steps", "clothes closets") + K.lbl([410, 189], -10, -150, "Landing OK with working space", "stair landing");
    return K.svg(s, "Where panels can't go");
  });

  PIC("electrical", 6, "Working space", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4");
    s += K.R(150, 20, 150, 250, "#DDEFE6", ' stroke="#1B7A46" stroke-dasharray="5 4" fill-opacity=".6"') + K.R(190, 90, 70, 100, "#AEB6BD");
    s += K.R(225, 10, 10, 80, "#B87333") + K.bad([248, 40]);
    s += K.dim([150, 280], [300, 280], "30\" wide", 0, -4) + K.dim([120, 20], [120, 270], "78\" high", -6, 0, "end") + K.dim([340, 100], [340, 270], "≤ 79\"", 6, 0, "start");
    s += K.lbl([300, 30], 40, -5, "36\" deep; door opens 90°", "36 inches deep") + K.lbl([230, 40], 120, 60, "Above/below: electrical only", "directly above") +
      K.lbl([250, 96], 90, 60, "Top handle ≤ 79\"; no minimum", "79 inches");
    return K.svg(s, "Working space");
  });

  PIC("electrical", 6, "Working space|3", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Not readily accessible") + K.card(244, 20, 228, 270, "OK");
    s += K.R(70, 70, 100, 140, "#AEB6BD") + K.R(40, 150, 160, 60, "#C99A5B") + K.R(60, 60, 80, 60, "#E9D8B6", ' rx="3"') + K.bad([210, 50]);
    s += K.R(310, 70, 100, 140, "#AEB6BD") + K.R(395, 130, 12, 18, "#E9B30C") + K.path("M430 160 l14 -14 m-6 6 l6 6", "none", "#B7812B", 3) + K.ok([450, 50]);
    s += K.lbl([120, 180], 0, 80, "Behind a picture, shelf, bench", "workbench") + K.lbl([401, 139], 0, 100, "Locked is fine if the key is there", "locked panel");
    return K.svg(s, "Readily accessible");
  });
})();
