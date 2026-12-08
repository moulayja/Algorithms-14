// Structure: pictures for single slides (one fact each). Key: "structure|lesson|Section title|fact number".
(function () {
  var K = window.PK, C = K.C;
  function flat() { K.view(0, 0, 1); return ""; }

  PIC("structure", 0, "Terms|0", function () {
    var s = flat();
    s += K.soil(0, 150, 480, 150) + '<path d="M0 150 h480" stroke="' + C.grass + '" stroke-width="5"/>';
    s += K.R(120, 150, 240, 110, "#EFEAE0") + K.R(110, 140, 12, 130, C.conc) + K.R(358, 140, 12, 130, C.conc) + K.R(110, 260, 260, 10, C.conc);
    s += K.R(110, 60, 260, 80, C.wall) + K.R(110, 132, 260, 10, C.wood2) + K.poly([[96, 60], [240, 14], [384, 60]], C.roof);
    s += K.dim([300, 142], [300, 260], "7 ft+", 8, 4, "start");
    s += K.lbl([200, 200], -60, 60, "Basement: partly or fully\nbelow grade", "basement") + K.lbl([300, 200], 80, -70, "Often 7 ft or more\nof headroom", "7 feet");
    return K.svg(s, "Basement");
  });

  PIC("structure", 0, "Terms|5", function () {
    var s = flat(), k = 40, x = 120, y = 250;
    s += K.R(0, 0, 480, 300, "#F3EEE3", ' stroke-width="0"') + K.R(x - 10, 40, 10, 220, C.wall) + K.R(x - 10, y, 300, 10, C.wall);
    s += K.poly([[x, y], [x + 4 * k, y], [x, y - 3 * k]], "#BFE0F2", ' fill-opacity=".7"');
    s += K.txt(x + 2 * k, y + 28, "4 ft", 13, "#8E5C00", "middle", 800) + K.txt(x - 18, y - 1.5 * k, "3 ft", 13, "#8E5C00", "end", 800) + K.txt(x + 2 * k + 16, y - 1.5 * k - 8, "5 ft", 13, "#8E5C00", "start", 800);
    s += K.path("M" + x + " " + (y - 16) + " h16 v16", "none", "#10241F", 1.6);
    s += K.lbl([x + 8, y - 8], 120, -150, "Square = 90°. Check: 3² + 4² = 5²\n(A² + B² = C²)", "square");
    return K.svg(s, "Checking a corner for square");
  });

  PIC("structure", 0, "Terms|7", function () {
    var s = flat();
    s += K.card(8, 26, 200, 266, "Condominium") + K.card(216, 26, 256, 266, "Townhouses");
    s += K.soil(10, 262, 196, 28) + K.R(40, 70, 136, 192, C.wall);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) s += K.R(52 + c * 42, 82 + r * 44, 28, 26, "#8EC3E6");
    s += K.R(130, 150, 70, 30, "#F6D65A") + K.txt(165, 169, "OWNED", 11, "#10241F", "middle", 800);
    s += K.soil(218, 262, 252, 28);
    [0, 1, 2].forEach(function (i) { var x = 236 + i * 74; s += K.R(x, 120, 74, 142, ["#E2C9A8", "#D9C29A", "#E8D5B5"][i]) + K.poly([[x - 4, 120], [x + 37, 86], [x + 78, 120]], C.roof) + K.R(x + 26, 210, 22, 52, "#7A5A3C"); });
    s += K.lbl([165, 165], -30, 80, "A form of ownership,\nnot a building type", "condominium") +
      K.lbl([347, 190], 0, -150, "3+ attached units, each from\nfoundation to roof, open on 2 sides", "townhouse");
    return K.svg(s, "Condominium vs townhouse");
  });

  PIC("structure", 0, "Terms|8", function () {
    var s = flat();
    s += K.path("M60 90 L140 60 L250 70 L360 56 L420 90 L430 150 L380 210 L330 230 L300 270 L270 220 L200 230 L130 200 L70 180 Z", "#DCEBCB");
    s += K.path("M60 90 L140 60 L170 100 L150 170 L130 200 L70 180 Z", "#F4C5BE", "none") + K.path("M330 230 L380 210 L430 150 L420 120 L360 160 Z", "#BFE0F2", "none") + K.path("M250 70 L360 56 L370 110 L300 130 Z", "#E6D7F2", "none");
    s += K.path("M60 90 L140 60 L250 70 L360 56 L420 90 L430 150 L380 210 L330 230 L300 270 L270 220 L200 230 L130 200 L70 180 Z", "none", "#10241F", 1.4);
    s += K.R(320, 236, 150, 56, "#FFFFFF") + K.txt(395, 256, "IRC Table R301.2(1)", 11, "#10241F", "middle", 700) + K.txt(395, 276, "wind · flood · seismic", 10, "#4A5A63", "middle", 600);
    s += K.lbl([110, 130], -40, -80, "Seismic risk", "seismic") + K.lbl([390, 180], 40, -110, "Wind / flood risk", "wind, flood") +
      K.lbl([230, 160], -80, 110, "Existing houses don't have to\nbe upgraded to new rules", "existing houses");
    return K.svg(s, "Risk maps");
  });

  PIC("structure", 5, "Wood-framed walls|6", function () {
    var s = flat();
    var nail = function (y, len, d, head, col) { return K.R(60, y - d / 2, len, d, col) + K.R(52, y - head / 2, 8, head, col) + K.poly([[60 + len, y - d / 2], [76 + len, y], [60 + len, y + d / 2]], col); };
    s += nail(70, 300, 14, 34, "#9AA6B1") + nail(150, 290, 11, 26, "#8C7A5A") + nail(230, 280, 8, 16, "#B9C0C6");
    s += K.txt(70, 100, "16d common", 13, "#10241F", "start", 800) + K.txt(70, 180, "16d sinker (coated)", 13, "#10241F", "start", 800) + K.txt(70, 258, "Gun nail", 13, "#10241F", "start", 800);
    s += K.lbl([360, 70], 40, 30, "Biggest", "16d common is bigger") + K.lbl([350, 150], 40, 30, "Smaller", "sinker") + K.lbl([340, 230], 40, 30, "Smallest", "gun nail");
    return K.svg(s, "Nail sizes differ");
  });

  PIC("structure", 6, "Ceiling joists and rafter ties|2", function () {
    K.view(140, 120, 13);
    var s = K.poly([[0, 0, 0], [20, 0, 0], [20, 10, 0], [0, 10, 0]], C.dry);
    for (var y = 0; y <= 10; y += 4 / 3) s += K.box(0, y, 0, 20, 0.13, 0.8, C.wood);
    [3, 11, 19].forEach(function (x) { s += K.box(x, -0.2, 0.8, 0.13, 10.4, 0.8, C.wood2) + K.box(x + 0.13, -0.2, 0.8, 0.13, 10.4, 0.13, C.wood2); });
    s += K.dim(K.P(3, 10.6, 1.6), K.P(11, 10.6, 1.6), "8 ft", 0, 18);
    s += K.lbl([11, 4, 1.6], 70, -70, "Strongbacks: braces across the\nceiling joists, about every 8 ft", "strongback");
    return K.svg(s, "Strongbacks across ceiling joists");
  });
})();
