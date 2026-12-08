  // ---------- Watch this lesson: the lesson played like a short narrated video ----------
  // Inserted into app.js by tools/build.js (shares its scope). One slide per lesson line: a picture of the part,
  // the fact in large type, a small house map showing where that part is, and the voice reading it aloud.
  var WI = {
    shingles: '<rect x="8" y="14" width="84" height="36" fill="#5A5F6A" stroke="#10241F" stroke-width="2"/><path d="M8 26H92M8 38H92M22 14V26M50 14V26M78 14V26M36 26V38M64 26V38M22 38V50M50 38V50M78 38V50" stroke="#2B2E35" stroke-width="2"/>',
    slope: '<path d="M14 52 L86 52 L86 16 Z" fill="#D9A953" stroke="#10241F" stroke-width="2"/><path d="M14 52 L86 52" stroke="#10241F" stroke-width="3"/><text x="44" y="60" font-size="8" font-family="Inter,sans-serif" fill="#10241F">12 (run)</text><text x="83" y="44" text-anchor="end" font-size="8" font-family="Inter,sans-serif" fill="#10241F">rise</text>',
    felt: '<rect x="8" y="34" width="84" height="16" fill="#C88B4A" stroke="#10241F" stroke-width="2"/><rect x="8" y="26" width="84" height="8" fill="#2F2F2F" stroke="#10241F" stroke-width="1.5"/><rect x="8" y="14" width="84" height="12" fill="#5A5F6A" stroke="#10241F" stroke-width="1.5"/><text x="10" y="58" font-size="7" font-family="Inter,sans-serif" fill="#10241F">sheathing · underlayment · shingles</text>',
    nail: '<rect x="8" y="34" width="84" height="18" fill="#C88B4A" stroke="#10241F" stroke-width="2"/><path d="M50 10V46" stroke="#10241F" stroke-width="4"/><rect x="40" y="8" width="20" height="5" fill="#9AA0A6" stroke="#10241F" stroke-width="1.5"/>',
    valley: '<path d="M10 10 L50 50 L90 10 L90 56 L10 56 Z" fill="#5A5F6A" stroke="#10241F" stroke-width="2"/><path d="M10 10 L50 50 L90 10" fill="none" stroke="#A87523" stroke-width="4"/>',
    flashing: '<rect x="10" y="30" width="80" height="24" fill="#5A5F6A"/><rect x="38" y="8" width="26" height="46" fill="#B85C4A" stroke="#10241F" stroke-width="2"/><path d="M30 30 H38 V22 M72 30 H64 V22" fill="none" stroke="#A87523" stroke-width="4"/>',
    gutter: '<path d="M8 18 h70 v12 q-35 10 -70 0 z" fill="#E7E7E7" stroke="#10241F" stroke-width="2"/><rect x="66" y="28" width="12" height="28" fill="#E7E7E7" stroke="#10241F" stroke-width="2"/><path d="M84 46 q4 6 0 10 q-4 -4 0 -10" fill="#5AB0E8"/>',
    chimney: '<rect x="34" y="12" width="32" height="46" fill="#B85C4A" stroke="#10241F" stroke-width="2"/><path d="M34 22H66M34 32H66M34 42H66M50 12V22M42 22V32M58 22V32M50 32V42" stroke="#7A3326" stroke-width="1.5"/><rect x="30" y="8" width="40" height="6" fill="#999" stroke="#10241F" stroke-width="2"/>',
    pipe: '<path d="M10 20 H60 Q72 20 72 32 V56" fill="none" stroke="#10241F" stroke-width="13"/><path d="M10 20 H60 Q72 20 72 32 V56" fill="none" stroke="#C9CDD2" stroke-width="9"/>',
    waterheater: '<rect x="30" y="12" width="40" height="46" rx="6" fill="#E9E9E9" stroke="#10241F" stroke-width="2"/><path d="M70 22 H84 V54" fill="none" stroke="#A87523" stroke-width="4"/><circle cx="70" cy="22" r="4" fill="#B1342A" stroke="#10241F"/><path d="M40 6V12M60 6V12" stroke="#10241F" stroke-width="4"/>',
    faucet: '<path d="M20 26 H56 Q66 26 66 36 V40" fill="none" stroke="#9AA0A6" stroke-width="8"/><rect x="30" y="14" width="10" height="12" fill="#9AA0A6" stroke="#10241F"/><path d="M66 44 q4 6 0 10 q-4 -4 0 -10" fill="#5AB0E8"/><rect x="10" y="54" width="80" height="6" fill="#fff" stroke="#10241F"/>',
    wire: '<path d="M6 40 C30 10 50 60 94 22" fill="none" stroke="#10241F" stroke-width="7"/><path d="M6 40 C30 10 50 60 94 22" fill="none" stroke="#D9A953" stroke-width="4"/>',
    panel: '<rect x="26" y="6" width="48" height="52" fill="#B9BEC4" stroke="#10241F" stroke-width="2"/><g fill="#10241F"><rect x="34" y="14" width="13" height="5"/><rect x="53" y="14" width="13" height="5"/><rect x="34" y="24" width="13" height="5"/><rect x="53" y="24" width="13" height="5"/><rect x="34" y="34" width="13" height="5"/><rect x="53" y="34" width="13" height="5"/></g><rect x="34" y="44" width="32" height="8" fill="#A87523"/>',
    outlet: '<rect x="32" y="8" width="36" height="48" rx="5" fill="#fff" stroke="#10241F" stroke-width="2"/><g fill="#10241F"><rect x="42" y="16" width="3" height="9"/><rect x="55" y="16" width="3" height="9"/><circle cx="50" cy="31" r="3"/><rect x="42" y="38" width="3" height="9"/><rect x="55" y="38" width="3" height="9"/></g>',
    ground: '<path d="M50 6V32" stroke="#1B7A46" stroke-width="4"/><path d="M30 32H70M37 40H63M44 48H56" stroke="#10241F" stroke-width="4"/>',
    furnace: '<rect x="28" y="6" width="44" height="52" fill="#D4D7DB" stroke="#10241F" stroke-width="2"/><rect x="36" y="34" width="28" height="16" fill="#10241F"/><path d="M42 48 q4 -10 8 -4 q4 -10 8 4" fill="#F28B30"/>',
    duct: '<path d="M6 18 H70 V56" fill="none" stroke="#10241F" stroke-width="18"/><path d="M6 18 H70 V56" fill="none" stroke="#C9CDD2" stroke-width="14"/>',
    ac: '<rect x="18" y="14" width="64" height="42" fill="#DCDFE3" stroke="#10241F" stroke-width="2"/><circle cx="50" cy="35" r="15" fill="#fff" stroke="#10241F" stroke-width="2"/><path d="M50 35 L50 22 M50 35 L61 41 M50 35 L39 41" stroke="#10241F" stroke-width="3"/>',
    thermostat: '<circle cx="50" cy="32" r="24" fill="#fff" stroke="#10241F" stroke-width="2"/><text x="50" y="38" text-anchor="middle" font-size="16" font-family="Inter,sans-serif" font-weight="700" fill="#10241F">68°</text>',
    insulation: '<path d="M8 50 Q18 30 28 50 Q38 30 48 50 Q58 30 68 50 Q78 30 92 50 V58 H8 Z" fill="#F2C7A5" stroke="#10241F" stroke-width="2"/><path d="M8 50 L50 8 L92 50" fill="none" stroke="#C88B4A" stroke-width="5"/>',
    foundation: '<rect x="8" y="8" width="84" height="16" fill="#E2C9A8" stroke="#10241F" stroke-width="2"/><rect x="18" y="24" width="64" height="24" fill="#B9B4AA" stroke="#10241F" stroke-width="2"/><rect x="10" y="48" width="80" height="10" fill="#8F8A80" stroke="#10241F" stroke-width="2"/>',
    framing: '<path d="M10 14H90M10 50H90" stroke="#C88B4A" stroke-width="8"/><path d="M20 14V50M40 14V50M60 14V50M80 14V50" stroke="#C88B4A" stroke-width="6"/>',
    crack: '<rect x="8" y="8" width="84" height="48" fill="#C9C3B8" stroke="#10241F" stroke-width="2"/><path d="M40 8 L48 22 L42 32 L54 44 L50 56" fill="none" stroke="#10241F" stroke-width="3"/>',
    drop: '<path d="M50 6 C38 24 30 34 30 42 A20 20 0 0 0 70 42 C70 34 62 24 50 6Z" fill="#5AB0E8" stroke="#10241F" stroke-width="2"/>',
    window: '<rect x="22" y="6" width="56" height="52" fill="#CFEAF6" stroke="#10241F" stroke-width="3"/><path d="M50 6V58M22 32H78" stroke="#10241F" stroke-width="3"/>',
    stairs: '<path d="M8 58 V46 H26 V34 H44 V22 H62 V10 H92 V58 Z" fill="#C88B4A" stroke="#10241F" stroke-width="2"/><path d="M14 40 L72 4" stroke="#10241F" stroke-width="3"/>',
    siding: '<rect x="8" y="8" width="84" height="48" fill="#9FC7C0" stroke="#10241F" stroke-width="2"/><path d="M8 20H92M8 32H92M8 44H92" stroke="#10241F" stroke-width="1.5"/>',
    deck: '<rect x="8" y="22" width="84" height="8" fill="#C88B4A" stroke="#10241F" stroke-width="2"/><path d="M16 30V58M84 30V58M16 22V8M84 22V8M16 10H84" stroke="#10241F" stroke-width="4"/>',
    site: '<rect width="100" height="62" fill="#CFEAF6"/><path d="M0 44 Q30 30 60 40 T100 36 V62 H0Z" fill="#6DBE5A" stroke="#10241F" stroke-width="2"/><rect x="18" y="22" width="5" height="18" fill="#7A5A3C"/><circle cx="20" cy="18" r="11" fill="#3F8F3A" stroke="#10241F"/>',
    stove: '<rect x="24" y="8" width="52" height="50" fill="#F0F0F0" stroke="#10241F" stroke-width="2"/><g fill="#10241F"><circle cx="38" cy="16" r="5"/><circle cx="62" cy="16" r="5"/></g><rect x="30" y="28" width="40" height="24" fill="#333"/>',
    alarm: '<circle cx="50" cy="30" r="24" fill="#fff" stroke="#10241F" stroke-width="2"/><circle cx="50" cy="30" r="5" fill="#B1342A"/>',
    clipboard: '<rect x="26" y="8" width="48" height="52" rx="3" fill="#C88B4A" stroke="#10241F" stroke-width="2"/><rect x="31" y="14" width="38" height="42" fill="#fff"/><rect x="40" y="4" width="20" height="8" fill="#9AA0A6" stroke="#10241F"/><path d="M36 24h28M36 32h28M36 40h20" stroke="#10241F" stroke-width="2"/>',
    garage: '<path d="M10 24 L50 6 L90 24 V58 H10Z" fill="#E2C9A8" stroke="#10241F" stroke-width="2"/><rect x="24" y="28" width="52" height="30" fill="#fff" stroke="#10241F" stroke-width="2"/><path d="M24 36H76M24 44H76M24 52H76" stroke="#10241F"/>',
    hazard: '<path d="M50 6 L92 56 H8 Z" fill="#D9A953" stroke="#10241F" stroke-width="3"/><rect x="47" y="22" width="6" height="18" fill="#10241F"/><circle cx="50" cy="47" r="3.5" fill="#10241F"/>'
  };
  var WKEY = [
    [/asbestos|lead paint|radon|hazard|danger|unsafe/i, "hazard"],
    [/smoke alarm|smoke detector|carbon monoxide|\bCO alarm/i, "alarm"],
    [/garage|opener|auto-reverse/i, "garage"],
    [/valley/i, "valley"], [/underlayment|felt|ice barrier/i, "felt"],
    [/shingle|roof covering|tile roof|slate|metal roof|membrane|built-up|EPDM/i, "shingles"],
    [/nail|fastener|staple/i, "nail"], [/flashing|drip edge|cricket|skylight/i, "flashing"],
    [/gutter|downspout/i, "gutter"], [/slope|pitch|:12/i, "slope"],
    [/chimney|flue|creosote|firebox|damper|hearth|fireplace|wood stove/i, "chimney"],
    [/grounding|ground rod|bond|electrode|equipment ground/i, "ground"],
    [/water heater|relief valve|TPR|T&P|anode/i, "waterheater"],
    [/faucet|fixture|toilet|sink|tub|shower|lavatory/i, "faucet"],
    [/breaker|panel|fuse|bus bar|service entrance|main disconnect|meter|subpanel/i, "panel"],
    [/outlet|receptacle|GFCI|AFCI|switch/i, "outlet"],
    [/wire|wiring|cable|conductor|\bNM\b/i, "wire"],
    [/pipe|drain|trap|DWV|sewer|vent stack|supply line|PEX|copper|galvanized|polybutylene|sump/i, "pipe"],
    [/furnace|burner|heat exchanger|combustion|boiler|flame|radiator|baseboard|gas valve/i, "furnace"],
    [/duct|register|plenum|filter|air handler|blower|return air/i, "duct"],
    [/condenser|compressor|refrigerant|evaporator|SEER|heat pump|condensate|line set/i, "ac"],
    [/thermostat/i, "thermostat"],
    [/insulation|R-value|vapor|ventilation|soffit|ridge vent|attic|exhaust fan/i, "insulation"],
    [/foundation|footing|slab|crawl|pier|basement/i, "foundation"],
    [/crack|settle|heave|deflect|sag/i, "crack"],
    [/beam|joist|rafter|truss|stud|header|framing|girder|post|column|sheathing/i, "framing"],
    [/window|door|glass|glazing|egress/i, "window"],
    [/stair|handrail|guard|baluster|tread|riser/i, "stairs"],
    [/deck|porch|balcony|ledger/i, "deck"],
    [/siding|stucco|brick|veneer|masonry|EIFS|trim|cladding/i, "siding"],
    [/grade|grading|swale|drainage|retaining|driveway|walkway|tree|vegetation|soil/i, "site"],
    [/range|oven|dishwasher|disposal|microwave|refrigerator|cooktop|hood|appliance/i, "stove"],
    [/water|moisture|leak|damp|efflorescence|stain|mold|condensation/i, "drop"],
    [/report|recommend|client|contract|agreement|liabil|standard|SOP|ethic|referral|disclaim/i, "clipboard"]
  ];
  var WFALL = { electrical: "panel", cooling: "ac", heating: "furnace", plumbing: "pipe", fireplaces: "chimney", kitchen: "stove", site: "site", exterior: "siding", roof: "shingles", structure: "framing", insulation: "insulation", interior: "stairs", reporting: "clipboard", professional: "clipboard" };
  // Which part of the house each picture belongs to, for the small "where is it" map.
  var WZONE = { shingles: "roof", slope: "roof", felt: "roof", nail: "roof", valley: "roof", flashing: "roof", gutter: "roof", chimney: "chim", pipe: "plumb", waterheater: "plumb", faucet: "plumb", wire: "panel", panel: "panel", outlet: "panel", ground: "panel", furnace: "furnace", duct: "furnace", thermostat: "furnace", ac: "ac", insulation: "attic", foundation: "found", framing: "walls", crack: "found", drop: "found", window: "walls", stairs: "rooms", siding: "walls", deck: "walls", site: "ground", stove: "kitchen", alarm: "rooms", garage: "walls", hazard: "all", clipboard: "all" };
  function wIcon(text, topic) { for (var i = 0; i < WKEY.length; i++) if (WKEY[i][0].test(text)) return WKEY[i][1]; return WFALL[topic] || "clipboard"; }
  function wHouse(zone) {
    var on = function (k) { return zone === "all" || zone === k ? " on" : ""; };
    return '<svg viewBox="0 0 400 260" class="wmap' + (zone === "all" ? "" : " dim") + '" role="img" aria-label="Where in the house">' +
      '<rect width="400" height="260" fill="#EAF4F8"/>' +
      '<g class="z' + on("ground") + '"><path d="M0 214 Q100 206 200 212 T400 208 V260 H0Z" fill="#6DBE5A"/><rect x="352" y="160" width="7" height="50" fill="#7A5A3C"/><circle cx="355" cy="152" r="22" fill="#3F8F3A"/></g>' +
      '<g class="z' + on("found") + '"><rect x="50" y="196" width="240" height="56" fill="#B9B4AA" stroke="#10241F" stroke-width="2"/></g>' +
      '<g class="z' + on("walls") + '"><rect x="50" y="96" width="240" height="100" fill="#E2C9A8" stroke="#10241F" stroke-width="2"/><rect x="240" y="116" width="32" height="32" fill="#fff" stroke="#10241F" stroke-width="2"/></g>' +
      '<g class="z' + on("rooms") + '"><rect x="64" y="106" width="78" height="84" fill="#FBF6EC" stroke="#10241F" stroke-width="1.5"/><path d="M70 190 V176 H84 V162 H98 V148 H112 V134 H126 V120" fill="none" stroke="#C88B4A" stroke-width="5"/></g>' +
      '<g class="z' + on("kitchen") + '"><rect x="150" y="106" width="78" height="84" fill="#FBF6EC" stroke="#10241F" stroke-width="1.5"/><rect x="160" y="152" width="30" height="38" fill="#F0F0F0" stroke="#10241F" stroke-width="1.5"/></g>' +
      '<g class="z' + on("panel") + '"><rect x="62" y="204" width="24" height="32" fill="#B9BEC4" stroke="#10241F" stroke-width="2"/><rect x="68" y="210" width="12" height="4" fill="#10241F"/><rect x="68" y="218" width="12" height="4" fill="#10241F"/></g>' +
      '<g class="z' + on("furnace") + '"><rect x="100" y="204" width="36" height="44" fill="#D4D7DB" stroke="#10241F" stroke-width="2"/><path d="M108 240 q4 -10 8 -4 q4 -10 8 4" fill="#F28B30"/></g>' +
      '<g class="z' + on("plumb") + '"><rect x="150" y="206" width="24" height="42" rx="4" fill="#E9E9E9" stroke="#10241F" stroke-width="2"/><path d="M210 190 V244 H284" fill="none" stroke="#7D838A" stroke-width="7"/></g>' +
      '<g class="z' + on("ac") + '"><rect x="300" y="176" width="46" height="34" fill="#DCDFE3" stroke="#10241F" stroke-width="2"/><circle cx="323" cy="193" r="11" fill="#fff" stroke="#10241F" stroke-width="1.5"/></g>' +
      '<g class="z' + on("attic") + '"><path d="M58 96 L170 36 L282 96 Z" fill="#F2C7A5" stroke="#10241F" stroke-width="1.5"/></g>' +
      '<g class="z' + on("roof") + '"><path d="M36 100 L170 26 L304 100 L292 104 L170 38 L48 104 Z" fill="#5A5F6A" stroke="#10241F" stroke-width="2"/></g>' +
      '<g class="z' + on("chim") + '"><rect x="224" y="40" width="26" height="46" fill="#B85C4A" stroke="#10241F" stroke-width="2"/></g></svg>';
  }
  // Turn a lesson into slides.
  function wSlides(t, L) {
    var fi = 0, out = [{ k: "intro", head: L.t, body: L.goal, say: "Lesson " + (L.i + 1) + ". " + L.t + ". " + L.goal, pic: WFALL[t.id], zone: "all" }], sec = "";
    L.teach.forEach(function (x) {
      var k = x.slice(0, 2), body = x.slice(2);
      if (k === "# ") { sec = body; fi = 0; out.push({ k: "sec", head: body, body: "", say: body + ".", pic: wIcon(body, t.id), key: t.id + "|" + L.i + "|" + body }); return; }
      var m = /^([^:]{2,60}):\s*(.+)$/.exec(body), head = m ? m[1] : "", rest = m ? m[2] : body;
      if (k === "! ") out.push({ k: "rem", head: "Remember", body: body, say: "Remember. " + body, pic: wIcon(body, t.id), keys: [t.id + "|" + L.i + "|!"] });
      else { var base = t.id + "|" + L.i + "|" + sec; out.push({ k: "fact", sec: sec, head: head, body: rest, say: body, pic: wIcon(body, t.id), keys: [base + "|" + fi, base] }); fi++; }
    });
    var secKeys = out.filter(function (s) { return s.k === "sec"; }).map(function (s) { return s.key; });
    out.forEach(function (s) { if (s.k === "rem") s.keys = s.keys.concat(secKeys); });
    out.push({ k: "end", head: "That is the lesson", body: "Watch it again, or test yourself on it now.", say: "That is the lesson. Now test yourself on it.", pic: "clipboard", zone: "all" });
    out.forEach(function (s) { if (!s.zone) s.zone = WZONE[s.pic] || "all"; });
    return out;
  }
  // Make the voice read numbers and roof slopes naturally.
  function wSpeech(s) {
    return s.replace(/(\d+(?:\/\d+)?):12/g, "$1 in 12").replace(/(\d)\/(\d)/g, "$1 over $2").replace(/#(\d+)/g, "number $1").replace(/\be\.g\./gi, "for example").replace(/\bi\.e\./gi, "that is").replace(/\s*;\s*/g, ". ").replace(/[()]/g, ", ");
  }
  var W = null;
  function watchOpen(a) {
    var x = String(a).split("|"), t = TOPIC[x[0]], L = t && t.ls[+x[1]]; if (!L) return;
    if (W) watchStop();
    W = { t: t, L: L, s: wSlides(t, L), i: 0, playing: true, voice: !!AI.tts, speed: 1, timer: 0, token: 0, started: 0, dur: 0 };
    var ov = document.getElementById("wov") || document.createElement("div"); ov.id = "wov"; document.body.appendChild(ov); document.body.style.overflow = "hidden";
    if (location.hash !== "#watch/" + t.id + "/" + L.i) location.hash = "watch/" + t.id + "/" + L.i;
    wPaint(); wRun();
  }
  function watchStop() { if (!W) return; clearTimeout(W.timer); W.token++; if (AI.tts && W.voice) { try { AI.tts.stop(); } catch (e) {} } }
  function watchClose() {
    var w = W; watchStop(); W = null;
    var ov = document.getElementById("wov"); if (ov) ov.remove(); document.body.style.overflow = "";
    if (w) { tab = "study"; sub = { t: w.t.id, sec: w.L.i }; session = null; if (/^#watch\//.test(location.hash)) location.replace("#study/" + w.t.id + "/" + w.L.i); }
    render();
  }
  window.addEventListener("hashchange", function () { if (W && !/^#watch\//.test(location.hash)) watchClose(); });
  function wDur(sl) { var words = (sl.head + " " + sl.body).split(/\s+/).length; return Math.max(3500, words / 2.6 * 1000 + 1200) / W.speed; }
  function wRun() {
    if (!W) return; watchStop();
    var sl = W.s[W.i], tok = W.token, bar = document.querySelector("#wov .wbar i");
    W.dur = wDur(sl); W.started = performance.now();
    if (bar) { bar.style.transition = "none"; bar.style.width = "0%"; }
    if (!W.playing) return;
    if (bar) { void bar.offsetWidth; bar.style.transition = "width " + W.dur + "ms linear"; bar.style.width = "100%"; }
    var next = function () { if (!W || tok !== W.token || !W.playing) return; if (W.i < W.s.length - 1) { W.i++; wPaint(); wRun(); } else { W.playing = false; wPaint(); } };
    if (W.voice && AI.tts) {
      // After the voice ends, pause briefly; if the voice failed, fall back to the reading-time timer.
      AI.tts.speak([{ text: wSpeech(sl.say), language: "en" }]).then(function () { return true; }, function () { return false; }).then(function (ok) {
        if (!W || tok !== W.token) return;
        var spent = performance.now() - W.started;
        W.timer = setTimeout(next, ok ? Math.max(600, 2500 - spent) : Math.max(0, W.dur - spent));
      });
    } else W.timer = setTimeout(next, W.dur);
  }
  function wPaint() {
    var ov = document.getElementById("wov"); if (!W || !ov) return;
    var sl = W.s[W.i], t = W.t, n = W.s.length;
    var keys = sl.keys || (sl.key ? [sl.key] : []), draw = null;
    if (sl.k === "rem") draw = wBest(keys, sl.body);
    for (var q = 0; q < keys.length && !draw; q++) draw = window.NHIE_PICS && NHIE_PICS[keys[q]];
    var pic = draw ? draw(window.PK) : '<svg viewBox="0 0 100 62" class="wpic" aria-hidden="true">' + WI[sl.pic] + "</svg>";
    var text = sl.k === "intro" ? '<span class="eyebrow">' + esc(t.title) + " · lesson " + (W.L.i + 1) + '</span><h2 class="whead">' + esc(sl.head) + '</h2><p class="wbody">' + esc(sl.body) + "</p>"
      : sl.k === "sec" ? '<span class="eyebrow">Part of this lesson</span><h2 class="whead big">' + esc(sl.head) + "</h2>"
      : sl.k === "rem" ? '<span class="wrem">Remember</span><p class="wbody strong">' + esc(sl.body) + "</p>"
      : sl.k === "end" ? '<h2 class="whead">' + esc(sl.head) + '</h2><p class="wbody">' + esc(sl.body) + '</p><div class="row"><button class="primary" data-act="wTest">Test me now</button><button data-act="wAgain">Watch again</button></div>'
      : (sl.sec ? '<span class="eyebrow">' + esc(sl.sec) + "</span>" : "") + (sl.head ? '<h2 class="whead">' + esc(sl.head) + "</h2>" : "") + '<p class="wbody">' + esc(sl.body) + "</p>";
    ov.innerHTML = '<div class="wtop"><button class="wx" data-act="wClose" aria-label="Close the video">✕</button><div class="grow"><b>' + esc(W.L.t) + '</b><span class="num">' + esc(t.title) + " · slide " + (W.i + 1) + " of " + n + "</span></div></div>" +
      '<div class="wstage' + (draw ? " diag" : "") + '" style="--c:' + t.color + '"><div class="wvis" data-k="' + sl.k + '">' + pic + (draw ? "" : '<div class="wwhere">' + wHouse(sl.zone) + "<span>Where it is</span></div>") + "</div>" +
      '<div class="wtext" aria-live="polite">' + text + "</div></div>" +
      '<div class="wbar" aria-hidden="true"><i></i></div><div class="wdots" aria-hidden="true">' + W.s.map(function (_, k) { return '<span class="' + (k < W.i ? "done" : k === W.i ? "now" : "") + '"></span>'; }).join("") + "</div>" +
      '<div class="wctl"><button data-act="wPrev" aria-label="Previous slide"' + (W.i ? "" : " disabled") + '>⏮</button><button class="primary wplay" data-act="wPlay" aria-label="' + (W.playing ? "Pause" : "Play") + '">' + (W.playing ? "❚❚ Pause" : "▶ Play") + '</button><button data-act="wNext" aria-label="Next slide"' + (W.i < n - 1 ? "" : " disabled") + ">⏭</button>" +
      (AI.tts ? '<button class="quiet" data-act="wVoice">' + (W.voice ? "🔊 Voice on" : "🔇 Voice off") + "</button>" : "") +
      (!W.voice || !AI.tts ? '<button class="quiet num" data-act="wSpeed">' + W.speed + "×</button>" : "") + "</div>";
    wLight(sl);
  }
  // For a "Remember" slide: the lesson picture whose labels match the sentence best.
  function wBest(keys, body) {
    if (!window.NHIE_PICS) return null;
    if (NHIE_PICS[keys[0]]) return NHIE_PICS[keys[0]];
    var text = body.toLowerCase(), best = null, bn = 0;
    keys.slice(1).forEach(function (k) {
      var f = NHIE_PICS[k]; if (!f) return;
      var n = 0, re = /data-m="([^"]*)"/g, m, svg = f(window.PK);
      while ((m = re.exec(svg))) if (m[1].toLowerCase().split("|").some(function (w) { return w && text.indexOf(w) >= 0; })) n++;
      if (n > bn) { bn = n; best = f; }
    });
    return best;
  }
  // Light up the labels of the part this slide is about; dim the others.
  function wLight(sl) {
    var svg = document.querySelector("#wov svg.pk"); if (!svg) return;
    var text = (sl.head + " " + sl.body).toLowerCase(), any = false;
    svg.querySelectorAll(".lb").forEach(function (g) {
      var hit = sl.k !== "sec" && (g.getAttribute("data-m") || "").toLowerCase().split("|").some(function (w) { return w && text.indexOf(w) >= 0; });
      g.classList.toggle("on", hit); if (hit) any = true;
    });
    svg.classList.toggle("focus", any);
    svg.classList.toggle("quiet", sl.k === "sec" && svg.querySelectorAll(".lb").length > 6);
    wZoom(svg, any ? svg.querySelectorAll(".lb.on") : []);
  }
  // Move the camera onto the part being read: zoom to the lit labels and what they point at.
  function wZoom(svg, lit) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var i = 0; i < lit.length; i++) { try { var b = lit[i].getBBox(); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); } catch (e) {} }
    var to = [0, 0, 480, 300];
    if (lit.length && x1 > x0) {
      var w = Math.max(250, x1 - x0 + 50), h = Math.max(156, y1 - y0 + 40);
      if (w / h > 1.6) h = w / 1.6; else w = h * 1.6;
      if (w < 470) { var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; to = [Math.max(0, Math.min(480 - w, cx - w / 2)), Math.max(0, Math.min(300 - h, cy - h / 2)), w, h]; }
    }
    var from = [0, 0, 480, 300], t0 = 0;
    svg.setAttribute("viewBox", from.join(" "));
    if (to[2] >= 480) return;
    function step(ts) {
      if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 900), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (!svg.isConnected) return;
      svg.setAttribute("viewBox", from.map(function (v, j) { return (v + (to[j] - v) * e).toFixed(1); }).join(" "));
      if (k < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 350);
  }
  document.addEventListener("keydown", function (e) {
    if (!W) return;
    if (e.key === " ") { e.preventDefault(); WACT.wPlay(); } else if (e.key === "ArrowRight") WACT.wNext(); else if (e.key === "ArrowLeft") WACT.wPrev(); else if (e.key === "Escape") watchClose();
  });
  var WACT = {
    wOpen: function (a) { watchOpen(a); },
    wClose: function () { watchClose(); },
    wPlay: function () { if (!W) return; if (!W.playing && W.i === W.s.length - 1) W.i = 0; W.playing = !W.playing; if (!W.playing) watchStop(); wPaint(); wRun(); },
    wNext: function () { if (W && W.i < W.s.length - 1) { W.i++; wPaint(); wRun(); } },
    wPrev: function () { if (W && W.i > 0) { W.i--; wPaint(); wRun(); } },
    wVoice: function () { if (!W) return; watchStop(); W.voice = !W.voice; wPaint(); wRun(); },
    wSpeed: function () { if (!W) return; W.speed = W.speed >= 1.5 ? 0.75 : W.speed + 0.25; wPaint(); wRun(); },
    wAgain: function () { if (!W) return; W.i = 0; W.playing = true; wPaint(); wRun(); },
    wTest: function () { var w = W; if (!w) return; watchClose(); var L = w.t.ls[w.L.i]; startCards(L.cards, "Lesson recall", L); }
  };
  setTimeout(function () { var m = /^#watch\/([^/]+)\/(\d+)/.exec(location.hash); if (m && TOPIC[m[1]] && TOPIC[m[1]].ls[+m[2]]) { tab = "study"; sub = { t: m[1], sec: +m[2] }; render(); watchOpen(m[1] + "|" + m[2]); } }, 0);
