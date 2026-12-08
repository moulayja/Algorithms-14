// Exterior, lessons 5-9.
(function () {
  var K = window.PK, C = K.C, L = K.CL, X = K.EX, flat = L.flat, cards = L.cards, RED = L.RED, BLU = L.BLU, grid = X.grid;
  var SKY = X.SKY, SID = X.SID, TRIM = X.TRIM, SOIL = X.SOIL, GL = "#BFE0F2", TW = C.treated;

  // ---- L5 Windows
  PIC("exterior", 5, "Types", function () {
    var g = grid(["Fixed", "Double hung", "Casement", "Hopper", "Bay / transom"], 5), s = flat() + g.s, c;
    function win(x, y, w, h) { return K.R(x, y, w, h, TRIM) + K.R(x + 5, y + 5, w - 10, h - 10, GL); }
    c = g.c(0); s += win(c[0] - 30, c[1] - 60, 60, 80);
    c = g.c(1); s += win(c[0] - 30, c[1] - 60, 60, 80) + K.line([c[0] - 30, c[1] - 20], [c[0] + 30, c[1] - 20], TRIM, 5) + K.arrow([c[0] + 40, c[1]], [c[0] + 40, c[1] - 30], "#10241F", 2);
    c = g.c(2); s += win(c[0] - 30, c[1] - 60, 60, 80) + K.path("M" + (c[0] + 30) + " " + (c[1] - 60) + " l20 10 v80 l-20 -10", "none", "#10241F", 1.5);
    c = g.c(3); s += win(c[0] - 30, c[1] - 40, 60, 60) + K.path("M" + (c[0] - 30) + " " + (c[1] + 20) + " l-10 -50 h80 l-10 50", "none", "#10241F", 1.5);
    c = g.c(4); s += K.poly([[c[0] - 40, c[1] + 10], [c[0] - 26, c[1] - 30], [c[0] + 26, c[1] - 30], [c[0] + 40, c[1] + 10]], GL) + K.R(c[0] - 20, c[1] - 66, 40, 20, GL);
    var T = [["Fixed: light only", "fixed windows"], ["Hung, sliding, casement", "double hung"], ["Casement cranks out", "double hung"], ["Hopper swings in", "double hung"], ["Bay, bow, transom", "bay window"]];
    s += K.lbl([g.c(0)[0], g.c(0)[1] + 30], 0, 26, T[0][0], T[0][1]) + K.lbl([g.c(2)[0], g.c(2)[1] + 30], 0, 26, "Hung, casement, hopper...", "double hung") + K.lbl([g.c(4)[0], g.c(4)[1] + 30], 0, 26, T[4][0], T[4][1]);
    return K.svg(s, "Window types");
  });
  function win() {
    var s = flat() + K.R(0, 0, 480, 300, SID, ' stroke-width="0"');
    for (var y = 6; y < 300; y += 12) s += K.line([0, y], [480, y], "#A9B4BD", 1);
    s += K.R(140, 40, 200, 220, TRIM) + K.R(152, 52, 176, 94, GL) + K.R(152, 154, 176, 94, GL) + K.R(140, 146, 200, 8, TRIM) + K.R(130, 258, 220, 10, TRIM) + K.R(230, 140, 20, 8, "#7D8A96");
    return s;
  }
  PIC("exterior", 5, "Glass and energy", function () {
    var s = win() + '<ellipse cx="240" cy="100" rx="50" ry="22" fill="#fff" opacity=".6"/>';
    s += K.lbl([180, 200], -60, 70, "Double pane since 1980s; argon", "single pane") + K.lbl([240, 100], 120, -60, "Fogged: failed seal", "fog or streaks");
    return K.svg(s, "Glass and energy");
  });
  PIC("exterior", 5, "Inspecting", function () {
    var s = win() + K.arrow([370, 220], [370, 170], "#10241F", 2) + K.R(150, 266, 40, 20, "#8C6A44", ' fill-opacity=".4"') + K.R(152, 52, 10, 10, "#D9C9A0");
    s += K.lbl([370, 200], 20, 60, "Operate one per room", "at least one window") + K.lbl([170, 270], -60, 20, "Check head, sill, wall below", "head, sill") +
      K.lbl([157, 57], -60, -30, "Old glass: points, putty", "glazier points") + K.lbl([240, 144], 140, -100, "Stuck, broken springs, rot", "broken springs");
    return K.svg(s, "Inspecting windows");
  });
  PIC("exterior", 5, "Emergency escape and rescue openings", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, C.wood) + K.R(150, 60, 150, 150, TRIM) + K.R(160, 70, 130, 130, GL);
    s += K.dim([160, 50], [290, 50], "≥ 20\"", 0, -4) + K.dim([310, 70], [310, 200], "≥ 24\"", 6, 0, "start") + K.dim([130, 210], [130, 270], "≤ 44\"", -6, 0, "end") + K.R(380, 200, 80, 70, "#B08A5A");
    s += K.lbl([60, 150], 0, -80, "Bedrooms, basements", "sleeping rooms") + K.lbl([225, 135], 0, 40, "5.7 sq ft; sill ≤ 44\"", "5.7") + K.lbl([420, 235], 20, -100, "Well ≥ 36×36; ladder > 44\"", "window wells");
    return K.svg(s, "Escape openings");
  });
  PIC("exterior", 5, "Safety glazing", function () {
    var g = cards(["Tubs, pools", "Large panes", "Near stairs", "Older houses"]), s = flat() + g.s, c;
    c = g.c(0); s += K.R(c[0] - 50, c[1] - 10, 70, 24, "#fff", ' rx="8"') + K.R(c[0] + 26, c[1] - 44, 30, 40, GL);
    c = g.c(1); s += K.R(c[0] - 30, c[1] - 44, 60, 50, GL) + K.R(c[0] - 50, c[1] + 6, 100, 6, C.wood);
    c = g.c(2); s += K.path("M" + (c[0] - 50) + " " + (c[1] + 10) + " h20 v-12 h20 v-12 h20 v-12 h20", "none", "#10241F", 3) + K.R(c[0] + 20, c[1] - 44, 30, 30, GL);
    c = g.c(3); s += K.txt(c[0], c[1] - 20, "?", 30, "#10241F", "middle", 900);
    var T = [["60\" from water, < 60\" up", "tubs, showers"], ["> 9 sq ft + 18/36/36", "large panes"], ["Within 36\" of landing", "near stairs"], ["Use judgment", "older houses"]];
    T.forEach(function (t, i) { var c = g.c(i); s += K.lbl([c[0], c[1] + 30], 0, 26, t[0], t[1]); });
    return K.svg(s, "Safety glazing");
  });
  PIC("exterior", 5, "Fall protection", function () {
    var s = flat() + K.R(0, 0, 240, 300, C.wall, ' stroke-width="0"') + K.R(240, 0, 240, 300, SKY, ' stroke-width="0"') + K.R(0, 160, 240, 10, C.wood) + K.R(230, 0, 14, 300, SID) + K.R(228, 100, 18, 60, GL);
    s += K.dim([200, 140], [200, 160], "< 24\"", -6, 0, "end") + K.dim([300, 160], [300, 290], "> 6'", 6, 0, "start") + K.R(240, 290, 240, 10, SOIL);
    s += K.lbl([237, 130], 80, -60, "Opening < 4\" (2012)", "under 4 inches");
    return K.svg(s, "Window fall protection");
  });

  // ---- L6 Stoops, porches, balconies
  function porch() {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 30, 120, 240, SID) + K.R(0, 270, 480, 30, SOIL) + K.poly([[110, 50], [400, 80], [400, 90], [110, 62]], C.roof);
    s += K.R(120, 196, 220, 16, C.conc) + K.R(130, 212, 200, 58, "#C9B8A0") + K.R(340, 220, 30, 10, C.conc) + K.R(370, 240, 30, 10, C.conc) + K.R(320, 84, 12, 112, TRIM) + K.R(316, 190, 20, 6, "#7D8A96");
    s += K.R(140, 270, 30, 26, C.conc) + K.R(290, 270, 30, 26, C.conc) + K.line([0, 290], [480, 290], "#7D8A96", 1, "6 4");
    return s;
  }
  PIC("exterior", 6, "Stoops and porches", function () {
    var s = porch() + K.R(120, 200, 6, 10, "#fff") + K.path("M220 200 l6 6 l-4 6", "none", RED, 2);
    s += K.lbl([230, 196], -60, -110, "Stoop small; porch bigger", "small landing at a door") + K.lbl([230, 220], -110, 0, "Wood: inspect as a deck", "built like decks") +
      K.lbl([305, 283], 60, 0, "Footing below frost", "below the frost line") + K.lbl([230, 240], 60, 30, "Solid, filled or open shell", "four ways") +
      K.lbl([326, 140], 60, -10, "Columns anchored top/bottom", "roof columns") + K.lbl([200, 198], 30, -70, "Slope to house, settling", "sloping toward the house; settled") +
      K.lbl([123, 205], -20, -100, "Gap > 1\", crack > 1/4\"", "1/4 inch wide") + K.lbl([355, 225], 60, -60, "Steps follow deck rules", "steps, guards");
    return K.svg(s, "Stoops and porches");
  });
  function balc() {
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 0, 160, 300, SID) + K.R(0, 140, 300, 14, C.wood2) + K.R(300, 140, 4, 14, "#10241F");
    s += K.R(160, 120, 140, 20, C.wood) + K.line([300, 60], [300, 120], "#3E4247", 3) + K.line([160, 60], [300, 60], "#3E4247", 3) + K.R(140, 40, 20, 100, "#8E5C3A") + K.R(0, 270, 480, 30, SOIL);
    return s;
  }
  PIC("exterior", 6, "Balconies", function () {
    var s = balc() + K.dim([160, 170], [300, 170], "1 out", 0, 14) + K.dim([0, 170], [160, 170], "2 in", 0, 14) + K.R(155, 138, 10, 8, "#7D8A96") + K.R(296, 120, 8, 12, "#7D8A96");
    s += K.lbl([230, 120], 0, -100, "Platform at 2nd floor+", "outdoor platform") + K.lbl([230, 147], 60, 60, "Cantilevered or on posts", "cantilevered (joists") +
      K.lbl([100, 170], -20, 50, "1\" out per 2\" inside", "1 inch out") + K.lbl([160, 142], -100, -70, "Each joist through wall leaks", "every joist through") +
      K.lbl([300, 126], 60, -40, "Walled: scuppers, drains", "scuppers") + K.lbl([230, 150], 120, 40, "No vents; slope; flashing", "no ventilation") + K.lbl([230, 146], -100, 100, "Hidden framing rots", "hidden balcony framing");
    return K.svg(s, "Balconies");
  });

  // ---- L7/L8 Decks
  function deck(o) {
    o = o || {};
    var s = flat() + K.R(0, 0, 480, 300, SKY, ' stroke-width="0"') + K.R(0, 0, 90, 300, SID) + K.R(0, 270, 480, 30, SOIL);
    s += K.R(60, 40, 30, 90, "#8E5C3A") + K.R(90, 130, 14, 26, TW) + K.R(80, 130, 10, 26, C.wood2);
    s += K.R(104, 134, 300, 18, TW) + K.R(90, 126, 320, 8, "#C9A97A") + K.R(380, 152, 40, 20, TW) + K.R(390, 172, 20, 98, TW) + K.R(380, 266, 40, 14, C.conc);
    s += K.R(404, 60, 10, 66, TW) + K.line([104, 70], [404, 70], "#3E4247", 3);
    for (var x = 120; x < 400; x += 18) s += K.line([x, 70], [x, 126], "#3E4247", 1.5);
    s += K.path("M410 152 L470 260", "none", "#10241F", 10) + K.path("M410 152 L470 260", "none", TW, 8) + K.R(440, 262, 40, 10, C.conc);
    s += K.path("M90 120 h-10 l-6 4", "none", "#7D8A96", 3) + [104, 134].map(function (y) { return ""; }).join("");
    for (var i = 0; i < 3; i++) s += K.circ(97, 136 + i * 8, 2.5, "#5E6A75");
    return s;
  }
  PIC("exterior", 7, "Materials", function () {
    var s = deck() + K.R(330, 134, 10, 18, "#C9CED3");
    s += K.lbl([250, 143], 0, 70, "Treated or durable wood", "southern pine") + K.lbl([250, 130], 0, -100, "CCA ended 2003", "cca") + K.lbl([335, 143], 60, 60, "Hot-dip galv. or stainless", "electroplated");
    return K.svg(s, "Deck materials");
  });
  PIC("exterior", 7, "Flashing", function () {
    var s = deck() + K.dim([60, 120], [60, 130], "", 0, 0) + K.R(60, 118, 20, 0, "none") + K.R(70, 120, 14, 6, "#F2DC6B");
    s += K.lbl([97, 142], 30, 80, "Ledger pull-off: collapse", "catastrophic") + K.lbl([84, 121], 40, -80, "Flashing ties into door, wrap", "door flashing and house wrap") +
      K.lbl([75, 128], -20, -110, "Step down ≤ 7 3/4\"", "7 3/4") + K.lbl([77, 123], 40, -40, "Heavy caulk: past leaks", "heavy caulk");
    return K.svg(s, "Deck flashing");
  });
  PIC("exterior", 7, "Ledger attachment", function () {
    var s = deck() + K.R(120, 160, 14, 10, "#7D8A96");
    s += K.lbl([97, 136], 60, -80, "Resists 3,000 lb pull", "3,000 pounds") + K.lbl([97, 144], 40, 50, "1/2\" lags or bolts, staggered", "lag screws") +
      K.lbl([127, 165], 60, 60, "Lateral load connectors", "lateral load") + K.lbl([85, 143], -10, 80, "I-joist rims may not hold", "i-joists") + K.lbl([75, 90], 30, -60, "Not through siding/brick", "through siding");
    return K.svg(s, "Ledger attachment");
  });
  PIC("exterior", 7, "Report these", function () {
    var s = deck() + K.bad([60, 160]) + K.R(70, 120, 14, 6, "#C9CED3");
    s += K.lbl([77, 123], 40, -80, "Aluminum on treated wood; gaps", "aluminum flashing against") + K.lbl([97, 144], 40, 60, "Nails only at ledger", "held only by nails");
    return K.svg(s, "Ledger defects");
  });
  PIC("exterior", 8, "Stairs", function () {
    var s = deck() + K.R(408, 150, 10, 10, "#7D8A96") + K.R(436, 260, 44, 12, C.conc);
    s += K.lbl([413, 155], -40, -110, "Stringer hangers, not toe nails", "stringer hangers") + K.lbl([440, 205], -60, -10, "Throat ≥ 5\"; span ≤ 6'", "throat") +
      K.lbl([400, 160], -100, 0, "Drop header: bolts", "drop headers") + K.lbl([450, 225], -60, 40, "Riser ≤ 7 3/4, tread ≥ 10", "riser at most") +
      K.lbl([455, 235], -10, -150, "Open riser: 4\" sphere", "open risers: a 4") + K.lbl([458, 266], -30, 20, "Landings 36 × 36", "solid landing");
    return K.svg(s, "Deck stairs");
  });
  PIC("exterior", 8, "Handrails", function () {
    var s = deck() + K.path("M420 150 L478 250", "none", "#3E4247", 4);
    s += K.lbl([450, 200], -60, -150, "4+ risers; 34–38\"; graspable", "graspable");
    return K.svg(s, "Handrails");
  });
  PIC("exterior", 8, "Guards", function () {
    var s = deck() + K.dim([440, 70], [440, 126], "36\"", 6, 0, "start") + K.dim([200, 152], [200, 270], "> 30\"", 6, 0, "start");
    s += K.lbl([200, 210], 60, 30, "Over 30\" high: guards 36\"", "more than 30 inches above") + K.lbl([250, 70], -60, -40, "200 lb at top", "200 pounds") +
      K.lbl([409, 90], -20, -70, "4×4 posts, not notched, ≤ 6'", "not notched") + K.lbl([300, 100], -150, -20, "4\" sphere; no climbing", "infill");
    return K.svg(s, "Deck guards");
  });
  PIC("exterior", 8, "Framing", function () {
    var s = deck() + K.R(110, 150, 14, 10, "#7D8A96") + K.R(320, 152, 20, 6, "#C9A97A");
    s += K.lbl([117, 155], 20, 60, "Hangers fully nailed", "ledger strips") + K.lbl([400, 140], -40, 30, "Cantilever ≤ 1/4 back span", "1/4 of the back span") +
      K.lbl([250, 128], 0, -90, "Screws; 1/8\" gaps; 24\"/16\" span", "ring shank") + K.lbl([330, 155], 40, 70, "Bracing on tall decks", "bracing parallel") + K.lbl([200, 143], -60, 110, "Field-treat cut ends", "field-treated");
    return K.svg(s, "Deck framing");
  });
  PIC("exterior", 8, "Posts, beams and footings", function () {
    var s = deck() + K.R(386, 148, 48, 6, "#7D8A96") + K.line([300, 290], [480, 290], "#7D8A96", 1, "6 4");
    s += K.lbl([400, 220], -60, -20, "6×6 to 14'; 4×4 to 8'", "6x6 wood posts") + K.lbl([400, 162], -100, -10, "Beam on top: post cap", "post cap") + K.lbl([400, 274], -80, 10, "Footings below frost", "frost line on attached");
    return K.svg(s, "Posts and footings");
  });
  PIC("exterior", 8, "Report these", function () {
    var s = deck() + K.bad([460, 160]) + K.R(395, 200, 10, 30, "#6E4B2A");
    s += K.lbl([440, 205], -60, -10, "Loose stringers; thin throat", "throat under 5") + K.lbl([409, 90], -40, -70, "Guards loose or low", "not-graspable") + K.lbl([400, 215], -80, 40, "Posts leaning, rotten", "posts too tall");
    return K.svg(s, "Deck defects");
  });

  // ---- L9 Garage doors
  function gar() {
    var s = flat() + K.R(0, 0, 480, 300, "#EFEDE6", ' stroke-width="0"') + K.R(0, 270, 480, 30, C.conc) + K.R(60, 60, 360, 210, C.wood2) + K.R(70, 70, 340, 200, "#F4F4F2");
    for (var y = 70; y < 270; y += 40) s += K.line([70, y], [410, y], "#B9C0C6", 2);
    s += K.R(60, 46, 360, 10, "#7D8A96") + K.circ(90, 51, 8, "#5E6A75") + K.circ(390, 51, 8, "#5E6A75") + K.R(410, 60, 8, 210, "#7D8A96") + K.R(62, 60, 8, 210, "#7D8A96");
    s += K.R(220, 10, 40, 24, "#3E4247") + K.line([240, 34], [240, 60], "#5E6A75", 3) + K.R(224, 34, 4, 30, "#B1342A");
    s += K.R(72, 254, 10, 10, "#E9B30C") + K.R(398, 254, 10, 10, "#E9B30C") + K.R(440, 140, 16, 24, "#fff");
    return s;
  }
  PIC("exterior", 9, "What makes it a garage", function () { return K.svg(gar() + K.lbl([240, 160], 0, -120, "Vehicle door; none = carport", "carport"), "Garage"); });
  PIC("exterior", 9, "Doors", function () {
    var s = gar() + K.dim([60, 285], [420, 285], "16–18'", 0, -4);
    s += K.lbl([240, 110], 0, 70, "Sectional; 8/9' single, 16/18' double", "sectional") + K.lbl([300, 230], 40, -110, "Wood > 400 lb; steel ~200", "400 pounds");
    return K.svg(s, "Garage doors");
  });
  PIC("exterior", 9, "Springs", function () {
    var s = gar() + K.path("M110 51 q5 -6 10 0 t10 0 t10 0 t10 0 t10 0", "none", "#10241F", 2);
    s += K.lbl([140, 51], 40, 50, "Torsion spring; cables on extension", "torsion spring") + K.lbl([390, 51], -20, 100, "High tension: pros only", "great tension") + K.lbl([240, 150], 0, 60, "Balanced: stays at 4'", "balanced sectional");
    return K.svg(s, "Garage door springs");
  });
  PIC("exterior", 9, "Installation", function () {
    var s = gar() + K.R(412, 70, 4, 60, "#E9B30C") + K.line([240, 0], [240, 10], "#7D8A96", 3) + K.R(226, 30, 4, 30, "#B1342A");
    s += K.lbl([414, 100], -60, 30, "Solid framing, not drywall", "never through drywall") + K.lbl([240, 5], 60, 20, "Hangers to ceiling; braced", "track hangers") + K.lbl([228, 50], -100, 20, "Remove pull rope and lock", "pull rope");
    return K.svg(s, "Garage door installation");
  });
  PIC("exterior", 9, "Openers", function () {
    var s = gar() + K.R(230, 60, 20, 14, "#7D8A96");
    s += K.lbl([240, 22], 70, 10, "1/2 hp; chain, belt, screw", "chain drives") + K.lbl([240, 67], 70, 40, "Stress at bracket", "stress there");
    return K.svg(s, "Openers");
  });
  PIC("exterior", 9, "Opener safety", function () {
    var s = gar() + K.dim([30, 254], [30, 270], "≤ 6\"", -4, 0, "end") + K.R(232, 120, 16, 12, "#B1342A") + K.R(200, 262, 60, 8, C.wood);
    s += K.lbl([77, 259], 40, -60, "Eyes ≤ 6\" up", "photo-eye") + K.lbl([448, 152], -30, -110, "Button ≥ 60\" up", "wall button") + K.lbl([226, 50], -90, 30, "Release ≥ 72\" up", "manual release") + K.lbl([230, 266], 70, 10, "Reverse test: 2×4 flat", "1 1/2 inch object");
    return K.svg(s, "Opener safety");
  });
  PIC("exterior", 9, "Report these", function () {
    var s = gar() + K.bad([420, 40]) + K.R(412, 70, 4, 60, "#E9B30C");
    s += K.lbl([414, 100], -60, 40, "Tracks through drywall; springs", "tracks or bucks") + K.lbl([240, 22], 80, 10, "Opener loose; eyes; no reverse", "opener not reinforced");
    return K.svg(s, "Garage door defects");
  });
})();
