/* Spring 2027 course pictures, drawn in the same style as the original scenes. */
(function () {
  "use strict";
  if (!window.AP || !AP.draw) return;
  const { SCENES, KN_KEY, OUTDOOR, rng, stage, rrect, knRoom, knBeam } = AP.draw;

  /* CRIM 1115: scales of justice on a desk under a warm beam */
  function drawCrim(g, W, H) {
    const { ax, ay, s } = stage(W, H), desk = ay + s * .3, r = rng(61);
    knRoom(g, W, H, "#170d1c", "#3a1a2a", desk, "#33201b");
    for (let i = 0; i < 7; i++) {                                 // courtroom columns behind
      const x = W * (i + .5) / 7, w = W * .062, c = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
      c.addColorStop(0, "rgba(255,190,170,.02)"); c.addColorStop(.35, "rgba(255,190,170,.13)"); c.addColorStop(1, "rgba(0,0,0,.12)");
      g.fillStyle = c; g.fillRect(x - w / 2, 0, w, desk);
    }
    knBeam(g, ax, 0, ax - s * .75, ax + s * .75, desk + s * .3, "rgba(255,216,160,.22)");
    const gl = g.createRadialGradient(ax, ay - s * .1, 0, ax, ay - s * .1, s * .75);
    gl.addColorStop(0, "rgba(255,196,130,.22)"); gl.addColorStop(1, "rgba(255,196,130,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const gold = (x, w) => { const c = g.createLinearGradient(x - w, 0, x + w, 0); c.addColorStop(0, "#8a5a22"); c.addColorStop(.4, "#ffdf9b"); c.addColorStop(1, "#a06a2a"); return c; };
    const by = desk + s * .13, top = ay - s * .42;
    g.fillStyle = "rgba(0,0,0,.4)"; g.beginPath(); g.ellipse(ax, by + s * .045, s * .3, s * .04, 0, 0, 7); g.fill();
    g.fillStyle = gold(ax, s * .22); rrect(g, ax - s * .22, by - s * .015, s * .44, s * .05, s * .02); g.fill();
    rrect(g, ax - s * .14, by - s * .06, s * .28, s * .05, s * .02); g.fill();
    g.fillStyle = gold(ax, s * .03); g.beginPath(); g.moveTo(ax - s * .014, top); g.lineTo(ax + s * .014, top); g.lineTo(ax + s * .028, by - s * .05); g.lineTo(ax - s * .028, by - s * .05); g.fill();
    g.beginPath(); g.arc(ax, top - s * .02, s * .032, 0, 7); g.fill();
    const arm = s * .4, ty = top + s * .07, dip = s * .035;       // beam with a slight tilt
    g.strokeStyle = "#f0c67c"; g.lineWidth = Math.max(2, s * .022); g.lineCap = "round";
    g.beginPath(); g.moveTo(ax - arm, ty + dip); g.quadraticCurveTo(ax, ty - s * .07, ax + arm, ty - dip); g.stroke();
    for (const [x, y] of [[ax - arm, ty + dip], [ax + arm, ty - dip]]) {
      const py = y + s * .37, pw = s * .165;
      g.strokeStyle = "rgba(255,223,160,.6)"; g.lineWidth = Math.max(1, s * .005);
      g.beginPath(); g.moveTo(x - pw, py); g.lineTo(x, y); g.lineTo(x + pw, py); g.moveTo(x, y); g.lineTo(x, py); g.stroke();
      g.fillStyle = gold(x, pw); g.beginPath(); g.moveTo(x - pw * 1.08, py); g.quadraticCurveTo(x, py + s * .15, x + pw * 1.08, py); g.closePath(); g.fill();
      g.fillStyle = "rgba(90,50,20,.55)"; g.beginPath(); g.ellipse(x, py, pw * 1.08, s * .018, 0, 0, 7); g.fill();
      g.fillStyle = "#f0c67c"; g.beginPath(); g.arc(x, y, s * .016, 0, 7); g.fill();
    }
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,226,180,${.05 + r() * .22})`; g.beginPath(); g.arc(ax + (r() - .5) * s * 1.3, r() * desk, .6 + r() * 1.4, 0, 7); g.fill(); }
  }

  /* FMGT 1215: a laptop with growing bars, coins beside it, late at the desk */
  function drawFin2(g, W, H) {
    const { ax, ay, s } = stage(W, H), desk = ay + s * .24, r = rng(29);
    knRoom(g, W, H, "#0c1026", "#1b2146", desk, "#2b211d");
    const gl = g.createRadialGradient(ax, ay, 0, ax, ay, s * .95); gl.addColorStop(0, "rgba(120,140,255,.34)"); gl.addColorStop(1, "rgba(120,140,255,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const w = s * .9, h = s * .56, x = ax - w / 2, y = desk + s * .05 - h;
    g.fillStyle = "#2b2f3d"; rrect(g, x - s * .022, y - s * .022, w + s * .044, h + s * .044, s * .035); g.fill();
    const sc = g.createLinearGradient(x, y, x, y + h); sc.addColorStop(0, "#18204a"); sc.addColorStop(1, "#263173"); g.fillStyle = sc; rrect(g, x, y, w, h, s * .018); g.fill();
    g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 1; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x + s * .05, y + h * i / 5); g.lineTo(x + w - s * .05, y + h * i / 5); g.stroke(); }
    const v = [.22, .34, .29, .46, .55, .72], bw = w * .085, px = [];
    v.forEach((k, i) => { const bx = x + w * .1 + i * w * .142, bh = h * k; const c = g.createLinearGradient(0, y + h - bh, 0, y + h); c.addColorStop(0, i === 5 ? "#ffd48a" : "#93a4ff"); c.addColorStop(1, i === 5 ? "#c98a3c" : "#4656c8"); g.fillStyle = c; rrect(g, bx, y + h * .93 - bh, bw, bh, Math.min(bw * .2, s * .01)); g.fill(); px.push([bx + bw / 2, y + h * .86 - bh]); });
    g.strokeStyle = "#ffe3ae"; g.lineWidth = Math.max(1.5, s * .009); g.lineJoin = "round"; g.beginPath(); px.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke();
    px.forEach(([a, b]) => { g.fillStyle = "#fff3d6"; g.beginPath(); g.arc(a, b, s * .011, 0, 7); g.fill(); });
    const ky = desk + s * .072;                                    // keyboard deck
    g.fillStyle = "rgba(0,0,0,.4)"; g.beginPath(); g.ellipse(ax, ky + s * .13, w * .66, s * .045, 0, 0, 7); g.fill();
    g.fillStyle = "#3b4052"; g.beginPath(); g.moveTo(x - s * .02, ky); g.lineTo(x + w + s * .02, ky); g.lineTo(x + w + s * .1, ky + s * .12); g.lineTo(x - s * .1, ky + s * .12); g.closePath(); g.fill();
    g.fillStyle = "rgba(10,12,24,.55)"; for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const ex = s * (.02 + j * .025), a = x - ex + s * .05 + i * (w + ex * 2 - s * .1) / 12; g.fillRect(a, ky + s * (.018 + j * .028), (w / 12) * .8, s * .017); }
    const st = (cx, n) => { for (let i = 0; i < n; i++) { const cy = desk + s * .34 - i * s * .03; g.fillStyle = "#a9742b"; g.beginPath(); g.ellipse(cx, cy + s * .016, s * .075, s * .024, 0, 0, 7); g.fill(); g.fillStyle = i === n - 1 ? "#ffd98f" : "#e3b05a"; g.beginPath(); g.ellipse(cx, cy, s * .075, s * .024, 0, 0, 7); g.fill(); } };
    st(ax + s * .12, 2); st(ax + s * .29, 4); st(ax + s * .46, 6);
    for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(190,200,255,${.05 + r() * .18})`; g.beginPath(); g.arc(r() * W, r() * desk, .6 + r() * 1.2, 0, 7); g.fill(); }
  }

  /* POLI 1119: Parliament Hill and the Peace Tower at dusk, reflected in the river */
  function drawParl(g, W, H) {
    const hy = H * .74, r = rng(17), tall = H > W * .9, cx = tall ? W * .5 : W * .68, U = Math.min(W * .9, H * 1.4) / 100;
    const sky = g.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, "#101a3a"); sky.addColorStop(.45, "#3a3a72"); sky.addColorStop(.78, "#b5627c"); sky.addColorStop(1, "#f7ae7c"); g.fillStyle = sky; g.fillRect(0, 0, W, hy);
    const sun = g.createRadialGradient(W * .3, hy, 0, W * .3, hy, H * .65); sun.addColorStop(0, "rgba(255,206,150,.55)"); sun.addColorStop(1, "rgba(255,206,150,0)"); g.fillStyle = sun; g.fillRect(0, 0, W, hy);
    for (let i = 0; i < 90; i++) { const s = r(); g.fillStyle = `rgba(255,255,255,${.15 + s * .5})`; g.fillRect(r() * W, r() * hy * .45, s > .9 ? 2 : 1, s > .9 ? 2 : 1); }
    const off = document.createElement("canvas"); off.width = W; off.height = Math.ceil(hy); const o = off.getContext("2d"), b = hy, ink = "#17152e", cop = "#2f5a58";
    const box = (x, w, h, c) => { o.fillStyle = c || ink; o.fillRect(cx + x * U, b - h * U, w * U, h * U); };
    const tri = (x, w, y, h, c) => { o.fillStyle = c || cop; o.beginPath(); o.moveTo(cx + x * U, b - y * U); o.lineTo(cx + (x + w / 2) * U, b - (y + h) * U); o.lineTo(cx + (x + w) * U, b - y * U); o.fill(); };
    const roof = (x, w, y, h) => { o.fillStyle = cop; o.beginPath(); o.moveTo(cx + x * U, b - y * U); o.lineTo(cx + (x + 2) * U, b - (y + h) * U); o.lineTo(cx + (x + w - 2) * U, b - (y + h) * U); o.lineTo(cx + (x + w) * U, b - y * U); o.fill(); };
    const lit = (x, y, w, h) => { o.fillStyle = `rgba(255,${205 + r() * 30 | 0},${130 + r() * 40 | 0},${.65 + r() * .35})`; const a = cx + x * U, t = b - y * U, ww = w * U, hh = h * U; o.beginPath(); o.moveTo(a, t); o.lineTo(a, t - hh * .7); o.lineTo(a + ww / 2, t - hh); o.lineTo(a + ww, t - hh * .7); o.lineTo(a + ww, t); o.fill(); };
    box(-46, 92, 5, "#0f1022");                                    // hill
    box(-40, 80, 17); roof(-40, 34, 17, 5); roof(6, 34, 17, 5);
    for (const x of [-42, -23, 16, 35]) { box(x, 7, 22); tri(x - .6, 8.2, 22, 9); }
    for (let i = 0; i < 26; i++) { const x = -37 + i * 2.95; if (Math.abs(x) < 6) continue; lit(x, 7, 1.1, 3.2); lit(x, 12, 1.1, 2.8); }
    box(-4.5, 9, 46); box(-5.4, 10.8, 1.2); box(-5.2, 10.4, 47); tri(-5.2, 10.4, 47, 15); // Peace Tower
    for (const x of [-5.2, 4]) tri(x, 1.2, 47, 4, ink);
    lit(-1.6, 7, 3.2, 7); for (const y of [18, 25, 32]) { lit(-2.6, y, 1.4, 5); lit(1.2, y, 1.4, 5); }
    o.fillStyle = "#ffe9b8"; o.beginPath(); o.arc(cx, b - 42.5 * U, 2.6 * U, 0, 7); o.fill(); o.strokeStyle = "#3a2a3a"; o.lineWidth = Math.max(1, .4 * U); o.beginPath(); o.moveTo(cx, b - 44.4 * U); o.lineTo(cx, b - 42.5 * U); o.lineTo(cx + 1.4 * U, b - 42 * U); o.stroke();
    o.strokeStyle = "#d8cfe0"; o.lineWidth = Math.max(1, .3 * U); o.beginPath(); o.moveTo(cx, b - 62 * U); o.lineTo(cx, b - 69 * U); o.stroke();
    o.fillStyle = "#f4f0f2"; o.fillRect(cx, b - 69 * U, 5.6 * U, 2.9 * U); o.fillStyle = "#d8344a"; o.fillRect(cx, b - 69 * U, 1.4 * U, 2.9 * U); o.fillRect(cx + 4.2 * U, b - 69 * U, 1.4 * U, 2.9 * U); o.fillRect(cx + 2.3 * U, b - 68.2 * U, 1 * U, 1.3 * U);
    const glow = g.createRadialGradient(cx, hy - 14 * U, 0, cx, hy - 14 * U, 52 * U); glow.addColorStop(0, "rgba(255,190,120,.28)"); glow.addColorStop(1, "rgba(255,190,120,0)"); g.fillStyle = glow; g.fillRect(0, 0, W, hy);
    g.drawImage(off, 0, hy - off.height);
    const wat = g.createLinearGradient(0, hy, 0, H); wat.addColorStop(0, "#7a4a68"); wat.addColorStop(.35, "#2c2a55"); wat.addColorStop(1, "#0d1230"); g.fillStyle = wat; g.fillRect(0, hy, W, H - hy);
    g.save(); g.beginPath(); g.rect(0, hy, W, H - hy); g.clip(); g.globalAlpha = .42;
    for (let y = 0; y < H - hy; y += 2) { const sy = off.height - y * 1.5 - 2; if (sy < 0) break; g.drawImage(off, 0, sy, W, 2, Math.sin(y * .45) * (1 + y * .03), hy + y, W, 2); }
    g.restore(); g.fillStyle = "rgba(255,214,170,.28)"; for (let i = 0; i < 34; i++) { const y = hy + 4 + r() * (H - hy); g.fillRect(r() * W, y, (6 + r() * 34) * W / 500, 1); }
  }

  Object.assign(SCENES, { crim: drawCrim, fin2: drawFin2, parl: drawParl });
  Object.assign(KN_KEY, { crim: "255,120,110", fin2: "94,107,255", parl: "255,138,96" });
  OUTDOOR.parl = .45; // keep the dusk mood in daytime
})();
