// Drawing kit for the lesson pictures: small 3D (isometric) building blocks and labels.
// Each picture is registered with PIC("chapter", lessonIndex, "Section title", function (K) { return K.svg(...); }).
// Labels carry the words they belong to (m), so the slide that talks about a part lights up its label.
(function () {
  var PICS = window.NHIE_PICS = window.NHIE_PICS || {};
  window.PIC = function (topic, li, sec, fn) { PICS[topic + "|" + li + "|" + sec] = fn; };
  var V = { ox: 240, oy: 70, s: 16 };
  function hex(c) { c = c.replace("#", ""); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
  function shade(c, f) { var h = hex(c); return "rgb(" + h.map(function (v) { return Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)); }).join(",") + ")"; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function n(v) { return Math.round(v * 10) / 10; }
  var K = {
    shade: shade,
    view: function (ox, oy, s) { V = { ox: ox, oy: oy, s: s }; return ""; },
    P: function (x, y, z) { return [V.ox + (x - y) * 0.866 * V.s, V.oy + (x + y) * 0.5 * V.s - (z || 0) * V.s]; },
    pts: function (a) { return a.map(function (p) { var q = p.length === 3 ? K.P(p[0], p[1], p[2]) : p; return n(q[0]) + "," + n(q[1]); }).join(" "); },
    poly: function (a, fill, extra) { return '<polygon points="' + K.pts(a) + '" fill="' + fill + '" stroke="#10241F" stroke-width="1.2" stroke-linejoin="round"' + (extra || "") + "/>"; },
    line: function (a, b, col, w, dash) { var p = a.length === 3 ? K.P(a[0], a[1], a[2]) : a, q = b.length === 3 ? K.P(b[0], b[1], b[2]) : b; return '<line x1="' + n(p[0]) + '" y1="' + n(p[1]) + '" x2="' + n(q[0]) + '" y2="' + n(q[1]) + '" stroke="' + (col || "#10241F") + '" stroke-width="' + (w || 1.2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linecap="round"/>'; },
    // a box with its three visible faces (top, +x side, +y side)
    box: function (x, y, z, w, d, h, c) {
      return K.poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], shade(c, 0.78)) +
        K.poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], shade(c, 0.9)) +
        K.poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], shade(c, 1.12));
    },
    // lines across a 3D quad a-b-c-d, parallel to a-b, n of them (shingle courses, boards)
    rows: function (a, b, c, d, count, col, w) {
      var o = "";
      for (var i = 1; i < count; i++) { var t = i / count; o += K.line(K.lerp(a, d, t), K.lerp(b, c, t), col || "#2B2E35", w || 1); }
      return o;
    },
    lerp: function (a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); },
    txt: function (x, y, s, size, col, anchor, weight) { return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + (size || 11) + '" font-family="Inter,system-ui,sans-serif" font-weight="' + (weight || 600) + '" fill="' + (col || "#10241F") + '" text-anchor="' + (anchor || "start") + '">' + s + "</text>"; },
    arrow: function (a, b, col, w) {
      var p = a.length === 3 ? K.P(a[0], a[1], a[2]) : a, q = b.length === 3 ? K.P(b[0], b[1], b[2]) : b, ang = Math.atan2(q[1] - p[1], q[0] - p[0]), L = 8;
      return K.line(p, q, col || "#1B6FB5", w || 2.2) + '<polygon points="' + n(q[0]) + "," + n(q[1]) + " " + n(q[0] - L * Math.cos(ang - 0.45)) + "," + n(q[1] - L * Math.sin(ang - 0.45)) + " " + n(q[0] - L * Math.cos(ang + 0.45)) + "," + n(q[1] - L * Math.sin(ang + 0.45)) + '" fill="' + (col || "#1B6FB5") + '"/>';
    },
    // a label: leader line from the part to a text pill. m = words that make it light up.
    lbl: function (at, dx, dy, text, m) {
      var p = at.length === 3 ? K.P(at[0], at[1], at[2]) : at, x = p[0] + dx, y = p[1] + dy, lines = String(text).split("\n");
      var w = Math.max.apply(null, lines.map(function (l) { return l.length; })) * 6.1 + 14, h = lines.length * 13 + 8;
      var bx = dx < 0 ? x - w : dx === 0 ? x - w / 2 : x, by = y - h / 2;
      bx = Math.max(2, Math.min(478 - w, bx)); by = Math.max(2, Math.min(298 - h, by));
      return '<g class="lb" data-m="' + (m || "").replace(/"/g, "") + '"><line x1="' + n(p[0]) + '" y1="' + n(p[1]) + '" x2="' + n(Math.max(bx, Math.min(bx + w, x))) + '" y2="' + n(Math.max(by, Math.min(by + h, y))) + '" stroke="#10241F" stroke-width="1"/><circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="2.6" fill="#10241F"/>' +
        '<rect x="' + n(bx) + '" y="' + n(by) + '" width="' + n(w) + '" height="' + h + '" rx="5"/>' +
        lines.map(function (l, i) { return '<text x="' + n(bx + 7) + '" y="' + n(by + 15 + i * 13) + '">' + l + "</text>"; }).join("") + "</g>";
    },
    bad: function (at) { var p = at.length === 3 ? K.P(at[0], at[1], at[2]) : at; return '<g><circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="9" fill="#B1342A" stroke="#fff" stroke-width="1.5"/><path d="M' + n(p[0] - 4) + " " + n(p[1] - 4) + "l8 8M" + n(p[0] + 4) + " " + n(p[1] - 4) + 'l-8 8" stroke="#fff" stroke-width="2.2"/></g>'; },
    ok: function (at) { var p = at.length === 3 ? K.P(at[0], at[1], at[2]) : at; return '<g><circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="9" fill="#1B7A46" stroke="#fff" stroke-width="1.5"/><path d="M' + n(p[0] - 4) + " " + n(p[1]) + "l3 3.5 5.5 -6.5" + '" stroke="#fff" stroke-width="2.2" fill="none"/></g>'; },
    // a simple gable house: footprint w (along x) by d (along y), walls h tall, roof pitch r (rise per 1 run), overhang o
    house: function (w, d, h, r, o, wall, roof) {
      wall = wall || "#E2C9A8"; roof = roof || "#5A5F6A";
      var rz = h + (d / 2) * r, ez = h - o * r;
      var s = K.poly([[w, 0, 0], [w, d, 0], [w, d, h], [w, d / 2, rz], [w, 0, h]], shade(wall, 0.9)) +
        K.poly([[0, d, 0], [w, d, 0], [w, d, h], [0, d, h]], shade(wall, 0.8));
      s += K.poly([[-o, d + o, ez], [w + o, d + o, ez], [w + o, d / 2, rz], [-o, d / 2, rz]], roof);
      s += K.poly([[w + o, d / 2, rz], [w + o, d + o, ez], [w + o, d + o, ez - 0.25], [w + o, d / 2, rz - 0.25]], shade(roof, 0.6));
      return s;
    },
    // ---- flat (2D) helpers for section drawings: plain SVG coordinates in the 480x300 box
    C: { wood: "#D9B47A", wood2: "#C99A5B", treated: "#9DB07A", conc: "#BFC2C5", block: "#A9ADB2", soil: "#C9A97A", gravel: "#9C9384", dry: "#EEEDE8", steel: "#7D8A96", osb: "#C9A15E", roof: "#5A5F6A", foam: "#F2DC6B", wall: "#F3E7D3", air: "#FBF8F2", red: "#B1342A", blue: "#1B6FB5", grass: "#7FB069" },
    R: function (x, y, w, h, f, ex) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + f + '" stroke="#10241F" stroke-width="1.2"' + (ex || "") + "/>"; },
    // a member (board, beam) between two points, w thick
    bm: function (p, q, w, f) { var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * w / 2, ny = dx / L * w / 2; return K.poly([[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]], f || K.C.wood); },
    circ: function (x, y, r, f, ex) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '" stroke="#10241F" stroke-width="1.2"' + (ex || "") + "/>"; },
    path: function (d, f, st, w, ex) { return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + (st || "#10241F") + '" stroke-width="' + (w || 1.2) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + "/>"; },
    // dimension line with end ticks and a value
    dim: function (p, q, t, tx, ty, anchor) {
      var a = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, c = Math.cos(a) * 4, d = Math.sin(a) * 4;
      return K.line(p, q, "#B7812B", 1.4, "4 3") + K.line([p[0] - c, p[1] - d], [p[0] + c, p[1] + d], "#B7812B", 1.6) + K.line([q[0] - c, q[1] - d], [q[0] + c, q[1] + d], "#B7812B", 1.6) +
        (t ? '<text x="' + n((p[0] + q[0]) / 2 + (tx || 0)) + '" y="' + n((p[1] + q[1]) / 2 + (ty || 0)) + '" font-size="11" font-family="Inter,system-ui,sans-serif" font-weight="700" fill="#8E5C00" text-anchor="' + (anchor || "middle") + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + t + "</text>" : "");
    },
    // soil block with a few specks
    soil: function (x, y, w, h, f) {
      var o = K.R(x, y, w, h, f || K.C.soil, ' stroke-width="0"'), seed = Math.round(x * 7 + y * 13 + w);
      for (var i = 0; i < w * h / 700; i++) { seed = (seed * 9301 + 49297) % 233280; var px = x + 3 + (seed / 233280) * (w - 6); seed = (seed * 9301 + 49297) % 233280; var py = y + 3 + (seed / 233280) * (h - 6); o += '<circle cx="' + n(px) + '" cy="' + n(py) + '" r="1.1" fill="#8E7350"/>'; }
      return o;
    },
    gravel: function (x, y, w, h) { var o = K.R(x, y, w, h, K.C.gravel, ' stroke-width="0"'); for (var i = x + 4; i < x + w - 2; i += 7) for (var j = y + 4; j < y + h - 2; j += 6) o += '<circle cx="' + n(i + ((j / 6) % 2) * 3) + '" cy="' + n(j) + '" r="2" fill="#C3BBAE" stroke="#6F675C" stroke-width=".6"/>'; return o; },
    // a white card with a title, for pictures made of several small panels
    card: function (x, y, w, h, title) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="8" fill="#FFFFFF" fill-opacity=".55" stroke="#9FB3BF" stroke-width="1"/>' + (title ? K.txt(x + w / 2, y + 15, title, 11, "#10241F", "middle", 700) : ""); },
    // water drops (n of them, in a loose row)
    drops: function (x, y, n, col) { var o = ""; for (var i = 0; i < n; i++) o += K.path("M" + n1(x + i * 14) + " " + n1(y + (i % 2) * 8) + " q-4 7 0 9 q4 -2 0 -9", col || "#5AA9E6", "#2F7FB8", 1); return o; },
    // fluffy insulation in a box
    fluff: function (x, y, w, h, col) {
      var o = K.R(x, y, w, h, col || K.C.foam, ' stroke-width=".8"'), d = "";
      for (var j = y + 5; j < y + h - 2; j += 8) { d += "M" + n1(x + 2) + " " + n1(j); for (var i = x + 2; i < x + w - 6; i += 8) d += " q2 -4 4 0 t4 0"; }
      return o + K.path(d, "none", "#C9A93A", 0.8);
    },
    // a simple standing person, feet at (x, y)
    person: function (x, y, sc, col) {
      sc = sc || 1; col = col || "#2F5D7C";
      return K.circ(x, y - 58 * sc, 7 * sc, "#E8C4A0") + K.path("M" + x + " " + (y - 50 * sc) + " v26 M" + x + " " + (y - 24 * sc) + " l-8 24 M" + x + " " + (y - 24 * sc) + " l8 24 M" + x + " " + (y - 44 * sc) + " l-12 12 M" + x + " " + (y - 44 * sc) + " l12 10", "none", col, 4 * sc);
    },
    // horizontal bar chart. rows: [name, value, color, (top of range)]. Returns svg; k = px per unit.
    bars: function (rows, x0, y0, k, gap, unit, hi) {
      var o = "";
      rows.forEach(function (r, i) {
        var y = y0 + i * (gap || 30);
        o += K.txt(x0 - 8, y + 15, r[0], 11, "#10241F", "end", hi === i ? 800 : 600) + K.R(x0, y, r[1] * k, 20, r[2]);
        if (r[3]) o += K.R(x0 + r[1] * k, y, (r[3] - r[1]) * k, 20, r[2], ' fill-opacity=".35"');
        o += K.txt(x0 + (r[3] || r[1]) * k + 6, y + 15, (r[4] || (r[1] + (r[3] ? "–" + r[3] : ""))) + (unit || ""), 11, "#4A5A63", "start", 700);
      });
      return o;
    },
    // a house in section (flat): attic, rooms, crawl space. o.base: "crawl" | "basement" | "slab"
    house2d: function (o) {
      o = o || {}; var C = K.C, s = "";
      s += K.R(0, 0, 480, 300, "none", ' stroke-width="0"');
      s += K.soil(0, 226, 480, 74);
      s += '<path d="M0 226 h56 M424 226 h56" stroke="' + C.grass + '" stroke-width="5"/>';
      if (o.base !== "slab") s += K.R(68, 218, 344, 52, o.crawlCol || "#EFE9DD", ' stroke-width="0"');
      s += K.R(56, 206, 12, 66, C.conc) + K.R(412, 206, 12, 66, C.conc);
      s += K.R(56, 206, 368, 12, C.wood2);
      s += K.R(68, 112, 344, 94, o.room || "#FBF8F2", ' stroke-width="0"') + K.R(56, 112, 12, 94, C.wall) + K.R(412, 112, 12, 94, C.wall);
      s += K.poly([[48, 112], [240, 40], [432, 112]], o.attic || "#F2E6CF");
      s += K.R(56, 104, 368, 8, C.wood2);
      if (o.ins !== false) s += K.fluff(68, o.insTop || 90, 344, 104 - (o.insTop || 90));
      s += K.poly([[30, 120], [240, 32], [450, 120], [450, 128], [240, 40], [30, 128]], C.roof);
      return s;
    },
    svg: function (body, cap) {
      return '<svg viewBox="0 0 480 300" class="pk" role="img" aria-label="' + (cap || "Diagram") + '"><defs><linearGradient id="pksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4F1F8"/><stop offset="1" stop-color="#F7FBFD"/></linearGradient></defs><rect width="480" height="300" fill="url(#pksky)"/>' + body + "</svg>";
    }
  };
  window.PK = K;
})();
