// Heating, lessons 6-10.
(function () {
  var K = window.PK, C = K.C, L = K.CL, H = K.HT, flat = L.flat, furn = L.furn, thermo = L.thermo, cards = L.cards, RED = L.RED, BLU = L.BLU, chim = H.chim, flame = H.flame, boiler = H.boiler, vent = H.vent, seq = H.seq, lbls = H.lbls;

  // ---- L6 Special vents and oil
  PIC("heating", 6, "Category III and IV vents", function () {
    var s = flat() + K.R(0, 0, 300, 300, "#EFE9DD", ' stroke-width="0"') + K.R(300, 0, 12, 300, C.wall) + K.soil(312, 250, 168, 50);
    s += K.R(120, 140, 80, 120, "#D9DDE1") + K.path("M150 140 V100 H360 M180 140 V120 H360", "none", "#F4F4F2", 8) + [180, 250].map(function (x) { return K.R(x - 3, 92, 6, 16, "#7D8A96"); }).join("");
    s += K.dim([400, 250], [400, 110], "≥ 12\"", 6, 0, "start");
    s += K.lbl([250, 100], 0, -60, "Maker's pipe: often Sch 40 PVC;\nsupport every 3–5 ft", "pvc") + K.lbl([360, 110], 0, 70, "≥ 12\" above grade/snow;\nsame wall", "12 inches above grade");
    return K.svg(s, "Category III and IV vents");
  });

  PIC("heating", 6, "Oil burners", function () {
    var s = flat() + K.R(220, 60, 200, 190, "#C9584A", ' rx="6"') + K.R(240, 110, 120, 90, "#7A4A3E") + K.R(250, 120, 100, 70, "#2B2E35");
    s += K.path("M260 155 q30 -18 70 0 q-40 18 -70 0", "#FFF6DD", "#E9B30C", 1.5);
    s += K.R(110, 130, 110, 50, "#7D8A96", ' rx="6"') + K.R(70, 140, 40, 30, "#5E6A75") + K.R(150, 110, 30, 20, "#3E4247") + K.R(185, 112, 12, 12, RED) + K.circ(130, 155, 10, "#9AA6B1");
    s += K.path("M20 240 H90 V170", "none", "#8E5C00", 3) + K.R(36, 232, 18, 16, "#E07B39") + K.R(10, 30, 30, 40, "#B1342A", ' rx="4"');
    s += K.lbl([215, 155], -10, 70, "Pump → filter → nozzle mist; spark", "nozzle") + K.lbl([130, 155], -60, -90, "Pre-purge and post-purge", "pre-purge") +
      K.lbl([300, 115], 40, -70, "Refractory: cracks, soot, oil", "refractory") + K.lbl([300, 155], 90, 70, "Flame white, ~5\" wide", "white") +
      K.lbl([191, 118], 40, -80, "Cad cell; press reset once", "cad cell") + K.lbl([45, 240], 30, 30, "Oil line safety valve", "oil line safety valve") +
      K.lbl([25, 50], 40, -20, "Emergency switch at stair top", "emergency shutoff") + K.lbl([380, 240], 0, 40, "Soot, puffback: report", "puffback");
    return K.svg(s, "Oil burner");
  });

  PIC("heating", 6, "Oil vents", function () {
    var s = flat() + K.R(0, 0, 480, 300, "#EFE9DD", ' stroke-width="0"') + chim(380, 0, 70, 300) + K.R(396, 0, 38, 300, "#5E5550") + K.R(400, 0, 30, 300, "#9AA6B1");
    s += K.R(60, 170, 110, 100, "#C9584A") + K.path("M115 170 V110 L400 100", "none", "#9AA6B1", 14) + K.R(240, 104, 20, 30, "#9AA6B1") + K.circ(250, 128, 12, "#C9CED3");
    s += K.R(20, 40, 40, 30, "#C9CED3") + K.bad([70, 40]) + K.dim([170, 116], [170, 170], "", 0, 0);
    s += K.lbl([40, 55], 30, -30, "No Type B for oil: L or chimney", "type b may not") + K.lbl([250, 128], 0, 70, "Barometric damper: free, level,\n18\" from combustibles", "swing freely") +
      K.lbl([180, 110], -20, -70, "Clearance: L 3\", single-wall 9\"", "single-wall 9") + K.lbl([440, 40], -60, 30, "Type L ends: rules near windows", "4 feet below") +
      K.lbl([115, 200], 0, 80, "≥ 5 ft above collar, 12 ft above base", "12 feet above the appliance") + K.lbl([300, 100], 0, -60, "Horizontal ≤ 75% of rise", "75%") +
      K.lbl([400, 100], -20, 130, "Flush with the liner, sealed", "flush");
    return K.svg(s, "Oil vents");
  });

  // ---- L7 Electric
  PIC("heating", 7, "", function () {
    var s = flat() + K.R(140, 80, 200, 140, "#D9DDE1", ' rx="6"'); for (var i = 0; i < 4; i++) s += K.path("M160 " + (110 + i * 25) + " q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0", "none", RED, 3);
    s += K.lbl([240, 150], 0, 110, "Resistance heat: no fuel, no vent", "no vent");
    return K.svg(s, "Electric resistance heat");
  });

  PIC("heating", 7, "Electric furnace (air handler)", function () {
    var s = flat() + K.R(0, 270, 480, 30, C.conc) + K.R(160, 30, 140, 240, "#D9DDE1", ' rx="3"');
    for (var i = 0; i < 4; i++) s += K.path("M176 " + (60 + i * 18) + " q9 -6 18 0 t18 0 t18 0 t18 0 t18 0 t18 0", "none", RED, 2.5);
    s += K.circ(230, 200, 30, "#B9C0C6") + K.R(260, 140, 30, 20, "#3E4247") + K.R(180, 140, 20, 14, "#F2F2F2") + K.R(330, 100, 50, 80, "#F2C14E", ' rx="8"') + K.bad([395, 100]);
    s += K.dim([440, 270], [440, 230], "18\"", 6, 0, "start");
    s += K.lbl([275, 150], 60, -90, "Sequencer: elements in stages", "sequencer") + K.lbl([190, 147], -60, -40, "High limit switch", "high limit") +
      K.lbl([355, 140], 30, 60, "Measuring current: out of scope", "measuring current") + K.lbl([440, 250], -40, 30, "Garage: elements ≥ 18\" up", "18 inches above a garage");
    return K.svg(s, "Electric furnace");
  });

  PIC("heating", 7, "Baseboard and wall heaters", function () {
    var s = flat() + K.R(0, 0, 480, 300, C.wall, ' stroke-width="0"') + K.R(0, 270, 480, 30, "#D8CBB4") + K.R(30, 0, 12, 270, "#E8DBC4");
    s += K.R(80, 240, 200, 26, "#F4F4F2") + K.dim([42, 252], [80, 252], "6\"", 0, -6) + K.R(150, 190, 22, 32, "#F4F4F2") + K.bad([185, 180]);
    s += K.R(340, 200, 60, 50, "#E07B39", ' rx="6"') + K.bad([410, 190]);
    s += K.lbl([370, 225], 0, -150, "Plug-in heaters: personal property", "plug-in heaters") + K.lbl([60, 252], 0, -110, "~6\" from an inside corner", "inside corner") +
      K.lbl([161, 206], 40, -60, "Receptacle right above: report", "receptacle right above");
    return K.svg(s, "Baseboard heaters");
  });

  PIC("heating", 7, "Electric radiant", function () {
    var s = flat() + K.R(40, 160, 400, 20, "#E6D3B0") + K.path("M60 170 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0", "none", RED, 2);
    s += L.flat() + K.R(380, 80, 30, 46, "#F4F4F2") + K.R(388, 94, 14, 8, RED);
    s += K.lbl([395, 100], -60, -60, "GFCI in baths, kitchens", "gfci") + K.lbl([200, 170], 0, 70, "Just see it warms up", "warms up");
    return K.svg(s, "Electric radiant");
  });

  // ---- L8 Hot water
  PIC("heating", 8, "Open vs closed", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Open (old)") + K.card(244, 20, 228, 270, "Closed (today)");
    s += K.poly([[30, 110], [122, 40], [214, 110]], "#F2E6CF") + K.R(100, 80, 44, 26, "#7FC4E8") + K.R(80, 190, 80, 80, "#C9584A") + K.path("M122 190 V106", "none", "#7D8A96", 4);
    s += boiler(310, 140) + K.R(400, 100, 30, 50, "#C9CED3", ' rx="12"');
    s += K.lbl([122, 90], 0, 120, "Open tank in the attic", "open tank") + K.lbl([355, 140], 0, -60, "Closed, pressurized", "pressurized");
    return K.svg(s, "Open vs closed hot water systems");
  });

  PIC("heating", 8, "Normal readings", function () {
    var s = flat() + K.circ(240, 140, 90, "#fff") + K.path("M180 200 A80 80 0 1 1 300 200", "none", "#B9C0C6", 6) + K.path("M240 140 L200 100", "none", RED, 4) + K.circ(240, 140, 6, "#10241F");
    s += K.txt(240, 190, "psi / °F", 14, "#10241F", "middle", 800);
    s += K.lbl([200, 100], -80, -50, "Cold ~12 psig; hot 20 to < 30", "12 psig") + K.lbl([300, 130], 50, 40, "Water 120–200 F; 160–180 common", "160 to 180");
    return K.svg(s, "Boiler gauge");
  });

  function hydro() {
    var s = flat() + K.R(0, 0, 480, 300, "#EFE9DD", ' stroke-width="0"') + K.R(0, 270, 480, 30, C.conc) + boiler(160, 140);
    s += K.path("M180 140 V60 H440 M230 140 V100 H200", "none", "#B87333", 6) + K.path("M440 60 V240 H250", "none", "#B87333", 6);
    s += K.R(300, 70, 40, 60, "#C9CED3", ' rx="12"') + K.R(380, 52, 30, 16, "#5E6A75") + K.circ(330, 240, 14, "#3E6FB0") + K.R(280, 232, 16, 16, "#7D8A96");
    s += K.R(90, 170, 40, 14, "#B1342A") + K.path("M110 184 V264", "none", "#B87333", 4) + K.R(60, 80, 40, 14, "#7D8A96") + K.path("M20 87 H60 M100 87 H160 V140", "none", "#B87333", 4);
    s += K.R(196, 150, 30, 20, "#F2F2F2") + K.R(240, 150, 14, 14, "#E9B30C") + K.R(160, 260, 90, 10, "#F4F4F2");
    return s;
  }
  PIC("heating", 8, "Parts", function () {
    var s = hydro();
    s += K.lbl([80, 87], -20, -50, "Shutoff + backflow preventer", "backflow preventer") + K.lbl([211, 160], -50, -100, "Aquastat: high, low, DIFF", "aquastat") +
      K.lbl([247, 157], 60, 30, "Low water cutoff", "low water cutoff") + K.lbl([110, 177], -40, 70, "Relief 30 psi; pipe to 6\" of floor", "relief valve:") +
      K.lbl([395, 60], 40, -40, "Air scoop, bleeders", "air scoop") + K.lbl([320, 100], 20, -80, "Expansion tank", "expansion tank") +
      K.lbl([330, 240], 60, 20, "Pump; check valves", "check valves") + K.lbl([440, 150], 0, -100, "Series loop: far = cooler", "series loops") +
      K.lbl([205, 265], -40, 20, "Tankless coil for hot water", "tankless coil");
    return K.svg(s, "Hot water boiler parts");
  });

  PIC("heating", 8, "Report these", function () {
    var s = hydro() + K.R(176, 120, 12, 10, "#F4F4F2") + K.R(400, 180, 60, 40, "#C9584A") + K.txt(430, 205, "cold", 11, "#fff", "middle", 800) + K.R(150, 260, 30, 8, "#7FC4E8");
    s += K.lbl([182, 125], -60, -60, "White crust: old leak", "mineral crust") + K.lbl([430, 200], -10, -50, "Cold radiator", "cold radiators") +
      K.lbl([330, 240], 50, 30, "Pump noisy; gurgling = air", "gurgling") + K.lbl([320, 100], 60, -80, "High pressure: waterlogged tank", "high pressure") +
      K.lbl([250, 60], -10, -40, "Covers missing; fins bent", "fins");
    return K.svg(s, "Hot water defects");
  });

  // ---- L9 Steam
  function steam() {
    var s = flat() + K.R(0, 0, 480, 300, "#EFE9DD", ' stroke-width="0"') + K.R(0, 270, 480, 30, C.conc) + boiler(60, 140);
    s += K.R(70, 150, 10, 40, "#BFE0F2") + K.R(72, 168, 6, 20, "#5AA9E6") + K.circ(130, 130, 12, "#fff") + K.R(160, 120, 16, 18, "#5E6A75");
    s += K.path("M105 140 V60 L420 80 V230", "none", "#7D8A96", 6) + K.R(360, 150, 90, 70, "#9AA6B1") + K.R(450, 160, 8, 12, "#E8E8E2");
    s += K.path("M420 250 H150 V230", "none", "#7D8A96", 6) + K.path("M150 230 V214 H120", "none", "#7D8A96", 4);
    return s;
  }
  PIC("heating", 9, "Basics", function () {
    var s = steam() + K.R(200, 52, 120, 18, "#F4F4F2", ' rx="6"');
    s += K.lbl([300, 80], 0, 70, "Late 1800s–1940s; needs care", "late 1800s") + K.lbl([260, 61], -20, -40, "Old pipe wrap: likely asbestos", "asbestos");
    return K.svg(s, "Steam basics");
  });
  PIC("heating", 9, "Pressure and temperature", function () {
    var s = steam() + K.R(40, 120, 16, 20, "#B1342A");
    s += K.lbl([130, 130], 30, -80, "Low 1 to < 2; vapor < 1 psig", "vapor systems") + K.lbl([105, 180], 120, 90, "Standby 180–200 F; runs ~212", "212") +
      K.lbl([168, 129], 70, -30, "Gauge 0–3; pressuretrol", "pressuretrol") + K.lbl([48, 130], -10, -70, "Relief 15 psi", "15 psi") +
      K.lbl([75, 170], -20, 90, "Sight glass, low water cutoff", "sight glass");
    return K.svg(s, "Steam pressure");
  });
  PIC("heating", 9, "How it cycles", function () {
    var s = steam() + K.arrow([105, 120], [105, 70], RED, 3) + K.arrow([300, 250], [200, 250], BLU, 3);
    s += K.lbl([300, 68], 0, -40, "Boils, rises, condenses, returns", "boils");
    return K.svg(s, "Steam cycle");
  });
  PIC("heating", 9, "Piping", function () {
    var s = steam() + K.path("M140 214 V180 H200", "none", "#B87333", 3) + K.R(200, 60, 100, 10, "#F2DC6B", ' fill-opacity=".7"');
    s += K.lbl([260, 72], 0, -50, "One pipe counterflow: slope back", "counterflow") + K.lbl([300, 250], 40, 30, "Parallel flow; wet return", "parallel flow") +
      K.lbl([150, 200], -60, 60, "Hartford loop: boiler can't run dry", "hartford loop") + K.lbl([454, 166], -20, -80, "Two pipe: traps at radiators", "two pipe:") +
      K.lbl([220, 64], -60, 20, "Insulate: else water hammer", "water hammer");
    return K.svg(s, "Steam piping");
  });
  PIC("heating", 9, "Vents and traps", function () {
    var s = steam() + K.R(420, 230, 12, 16, "#E8E8E2");
    s += K.lbl([426, 236], -40, -60, "Main vent near end of return", "main vent") + K.lbl([454, 166], -30, -70, "Radiator vent, mid-height", "mid-height");
    return K.svg(s, "Steam vents");
  });
  PIC("heating", 9, "Report these", function () {
    var s = steam() + K.path("M300 64 l10 -10 m0 20 l10 -10", "none", RED, 2);
    s += K.lbl([300, 70], 0, -50, "Banging, leaks, cold radiators", "banging");
    return K.svg(s, "Steam defects");
  });
  PIC("heating", 9, "Related components", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Condensate") + K.card(244, 20, 228, 270, "Humidifier");
    s += K.R(70, 100, 80, 120, "#D9DDE1") + K.path("M150 200 H200 V260", "none", "#F4F4F2", 5);
    s += furn(330, 70) + K.R(300, 60, 30, 40, "#7FB3E0") + K.path("M315 100 V170 H330", "none", "#B9C0C6", 8);
    s += K.lbl([175, 200], 0, 50, "Condensate disposal", "condensate disposal") + K.lbl([315, 80], 0, 140, "Metal bypass, damper; clean pads", "humidifiers");
    return K.svg(s, "Condensate and humidifiers");
  });

  // ---- L10 Ignition, flames, blowers, humidifiers
  PIC("heating", 10, "Listen to the ignition sequence", function () {
    var s = flat() + K.txt(20, 40, "Draft hood", 11, "#10241F", "start", 800) + seq(["Click", "Burners", "Blower"], 110, 22, 60);
    s += K.txt(20, 100, "Induced", 11, "#10241F", "start", 800) + seq(["Inducer", "Igniter", "Click", "Burners", "Blower"], 110, 82, 58);
    s += K.R(110, 130, 60, 20, "#E9EEF2", ' rx="4"') + K.txt(140, 144, "pressure sw", 9, "#10241F", "middle", 700);
    s += K.card(8, 170, 150, 120, "Floor / wall") + K.card(165, 170, 150, 120, "Repeats?") + K.card(322, 170, 150, 120, "Category IV");
    s += K.path("M220 230 a20 20 0 1 1 20 20", "none", RED, 3) + K.bad([270, 210]) + K.path("M350 210 h90 v14 h-90 v14 h90 v14 h-90", "none", "#7D8A96", 3);
    s += K.lbl([292, 37], 20, 0, "Click, burners, blower", "draft hood (natural") + K.lbl([160, 97], 200, -30, "Inducer, igniter, click, burners, blower", "draft inducer fan starts") +
      K.lbl([140, 140], 40, 0, "Stops if draft is weak", "pressure switch") + K.lbl([83, 230], 0, 40, "Click, burner lights", "floor and wall") +
      K.lbl([240, 230], 0, 40, "Fails or retries: report", "over and over") + K.lbl([397, 230], 0, 40, "Serpentine exchanger", "serpentine");
    return K.svg(s, "Ignition sequence");
  });

  PIC("heating", 10, "Flames", function () {
    var s = flat() + K.card(8, 20, 150, 270, "Burners") + K.card(165, 20, 150, 270, "Pilot") + K.card(322, 20, 150, 270, "Registers");
    s += flame(55, 150, "#3D7BD9", 40) + flame(110, 150, "#F2A23A", 40) + K.ok([55, 90]) + K.bad([110, 90]);
    s += flame(230, 150, "#3D7BD9", 26) + K.R(244, 128, 30, 6, "#B87333");
    s += K.R(360, 110, 74, 30, "#fff") + [0, 1, 2, 3].map(function (i) { return K.line([366, 116 + i * 7], [428, 116 + i * 7], "#7D8A96", 1.5); }).join("") + '<ellipse cx="397" cy="146" rx="34" ry="8" fill="#2B2E35" opacity=".6"/>';
    s += K.lbl([110, 140], -20, 100, "Blue, steady; yellow = defect", "yellow or orange") + K.lbl([255, 131], 0, 59, "Pilot touches thermocouple", "thermocouple") + K.lbl([397, 146], 0, 94, "Soot: cracked exchanger?", "soot at supply");
    return K.svg(s, "Flames");
  });

  PIC("heating", 10, "Blower (fan)", function () {
    var s = flat() + K.circ(240, 150, 80, "#B9C0C6") + K.circ(240, 150, 50, "#8E99A3") + '<ellipse cx="240" cy="190" rx="50" ry="10" fill="#5E5550" opacity=".7"/>';
    s += K.lbl([240, 190], 0, 80, "Dirty, loose, shaking: report", "dirty fan");
    return K.svg(s, "Blower");
  });

  PIC("heating", 10, "Humidifiers", function () {
    var s = flat() + K.R(0, 270, 480, 30, C.conc) + furn(200, 90) + K.R(140, 60, 60, 40, "#7FB3E0") + K.path("M170 100 V200 H190", "none", "#B9C0C6", 12) + K.R(160, 150, 20, 8, "#E07B39");
    s += K.path("M170 60 V40 H100 V266", "none", "#F4F4F2", 3) + K.R(84, 266, 32, 6, "#5E6A75") + K.R(150, 66, 40, 28, "#D9DDE1");
    s += K.lbl([300, 110], 60, 20, "Adds moisture to forced air", "add moisture") + K.lbl([170, 80], -20, -60, "On the supply plenum, not cabinet", "supply plenum is preferred") +
      K.lbl([140, 80], -40, 40, "Level; not where it freezes", "should be level") + K.lbl([170, 154], 80, 70, "Bypass: metal, with damper", "bypass duct") +
      K.lbl([100, 268], 40, 20, "Drain to a floor drain", "floor drain") + K.lbl([170, 80], 110, -50, "Pads: clean, replace", "pads");
    return K.svg(s, "Humidifiers");
  });

  PIC("heating", 10, "Supplemental heat", function () {
    var s = flat() + K.card(8, 20, 228, 270, "Stoves, room heaters") + K.card(244, 20, 228, 270, "Baseboard");
    s += K.R(80, 100, 80, 110, "#3E4247", ' rx="6"') + K.path("M120 100 V40", "none", "#5E6A75", 10) + K.R(270, 200, 180, 26, "#F4F4F2");
    s += K.lbl([120, 160], 0, 90, "Often extra heat or additions", "wood and biomass") + K.lbl([360, 213], 0, -90, "Its own (dedicated) circuit", "dedicated circuit");
    return K.svg(s, "Supplemental heat");
  });
})();
