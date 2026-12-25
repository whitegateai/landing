// Renders the WhiteGate agent sprite sheets: node scripts/generate-agents.mjs
// Each sheet in public/gate-assets/agents has four frames: stand, step, step, wave.
// Frames are 240x288; the "-lg" sheets used by the home page demo are twice that.
import fs from "node:fs";
import os from "node:os";
import zlib from "node:zlib";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

const big = !isMainThread && workerData.name.endsWith("-lg");
const W = big ? 480 : 240, H = big ? 576 : 288, S = 2;

const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
const mat = (color, gloss = 0.06, shine = 16, glow = 0, fuzz = 0) => ({ color: hex(color), gloss, shine, glow, fuzz });

// primitives -> signed distance
const sph = (c, r) => (x, y, z) => Math.hypot(x - c[0], y - c[1], z - c[2]) - r;
const ell = (c, r) => (x, y, z) => {
  const px = x - c[0], py = y - c[1], pz = z - c[2];
  const k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  const k1 = Math.hypot(px / r[0] ** 2, py / r[1] ** 2, pz / r[2] ** 2);
  return k1 ? (k0 * (k0 - 1)) / k1 : -Math.min(...r);
};
const cap = (a, b, r, r2 = r) => (x, y, z) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
  const px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1)));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (r + (r2 - r) * t);
};
const rbox = (c, s, r) => (x, y, z) => {
  const qx = Math.abs(x - c[0]) - s[0] + r, qy = Math.abs(y - c[1]) - s[1] + r, qz = Math.abs(z - c[2]) - s[2] + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };

// each group is [material, blend, ...primitives]
const eyePair = (dx, y, z, rx, ry, color = "#0b0d10") => [
  [mat(color, 0.5, 80), 0, ell([-dx, y, z], [rx, ry, 0.07]), ell([dx, y, z], [rx, ry, 0.07])],
  [mat("#ffffff", 0, 1, 0.9), 0, sph([-dx + rx * 0.35, y + ry * 0.4, z + 0.065], rx * 0.26), sph([dx + rx * 0.35, y + ry * 0.4, z + 0.065], rx * 0.26)],
];
const smile = (y, z, w, color = "#0b0d10") => [mat(color, 0.2, 30), 0, cap([-w, y + 0.03, z], [0, y - 0.02, z + 0.012], 0.022), cap([0, y - 0.02, z + 0.012], [w, y + 0.03, z], 0.022)];

const BLACK = mat("#16181d", 0.35, 40), WHITE = mat("#f7f8fa", 0.3, 50), PUPIL = mat("#08090b", 0.6, 90);
const GLOW = mat("#ffffff", 0, 1, 0.8), INKB = mat("#0b0d10", 0.5, 60), LCD = mat("#b9cf7a", 0.25, 26);
const GOLD = mat("#f2b632", 0.9, 30, 0.12), SKY = mat("#89cff0", 0.3, 30), CASE = mat("#d9dde6", 0.3, 40);
const holo = { ...mat("#ffffff", 1, 70, 0.55), color: (p) => [0, 1, 2].map((k) => 0.12 + 0.78 * (0.5 + 0.5 * Math.cos(6.283 * (p[0] * 0.75 + p[1] * 0.9 + k / 3))) ** 1.4) };

/* The crest: the logo's sliver of light, thick in the middle and pointed at both ends. */
const crescent = (cx, cy, z, h, bend, thick, tilt) => Array.from({ length: 18 }, (_, i) => {
  const at = (k) => { const s = k / 18 - 0.5; const x = bend * (4 * s * s), y = -s * h; return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt), z]; };
  const r = (k) => 0.008 + thick * Math.sin(Math.PI * Math.max(0.02, Math.min(0.98, k / 18)));
  return cap(at(i), at(i + 1), r(i), r(i + 1));
});

/* pose: 0 stands, 1 and 2 are the stride, 3 waves. Items sit in the right hand, so the left one waves. */
const body = (pose, holding) => {
  const leg = (side) => {
    const lifted = pose === (side < 0 ? 1 : 2);
    const x = side * (lifted ? 0.4 : pose === 1 || pose === 2 ? 0.34 : 0.32);
    const y = lifted ? 0.34 : 0.2, z = lifted ? 0.2 : 0.02;
    return { bone: cap([side * 0.3, 0.68, 0], [x, y, z], 0.17), shoe: ell([x, y - 0.08, z + 0.1], [0.21, 0.13, 0.26]) };
  };
  const l = leg(-1), r = leg(1);
  const left = pose === 3 ? cap([-0.6, 1.2, 0.02], [-0.95, 1.78, 0.14], 0.15, 0.13) : cap([-0.6, 1.12, 0.02], [-0.86, pose === 2 ? 0.78 : 0.62, 0.1], 0.15, 0.13);
  const right = holding ? cap([0.6, 1.08, 0.04], [0.8, 0.86, 0.4], 0.14, 0.12) : cap([0.6, 1.12, 0.02], [0.86, pose === 1 ? 0.78 : 0.62, 0.1], 0.15, 0.13);
  return [
    [BLACK, 0.11, rbox([0, 1.28, 0], [0.64, 0.68, 0.46], 0.4), l.bone, r.bone, left, right],
    [WHITE, 0.02, l.shoe, r.shoe],
    [GLOW, 0.01, ...crescent(-0.03, 2.13, 0.16, 0.52, 0.13, 0.062, -0.6)],
    [INKB, 0, cap([-0.07, 1.2, 0.475], [0.02, 1.18, 0.485], 0.02), cap([0.02, 1.18, 0.485], [0.12, 1.23, 0.475], 0.02)],
  ];
};

const eyes = (lid) => {
  const dx = 0.24, y = 1.52, z = 0.43, r = 0.19;
  const cover = (px) => { const e = ell([px, y, z + 0.035], [r * 1.14, r * 1.18, 0.14]); return (a, b, c) => Math.max(e(a, b, c), y + r * lid - b); };
  return [
    [WHITE, 0, ell([-dx, y, z], [r, r * 1.04, 0.09]), ell([dx, y, z], [r, r * 1.04, 0.09])],
    [PUPIL, 0, sph([-dx + 0.025, y - 0.03, z + 0.07], r * 0.48), sph([dx - 0.005, y - 0.03, z + 0.07], r * 0.48)],
    [mat("#ffffff", 0, 1, 0.95), 0, sph([-dx + 0.06, y + 0.015, z + 0.155], 0.03), sph([dx + 0.03, y + 0.015, z + 0.155], 0.03)],
    [BLACK, 0, cover(-dx), cover(dx)],
  ];
};
const chain = [[GOLD, 0.012, ...Array.from({ length: 25 }, (_, i) => { const s = i / 12 - 1; return sph([s * 0.5, 0.8 + 0.28 * s * s, 0.52 - 0.06 * s ** 4], 0.045); }), ell([0, 0.72, 0.54], [0.11, 0.11, 0.035])]];
const visor = [
  [INKB, 0, rbox([0, 1.53, 0.5], [0.56, 0.2, 0.075], 0.12)],
  [holo, 0, rbox([0, 1.53, 0.545], [0.515, 0.155, 0.05], 0.09)],
];
const px = 0.085, rows = ["1111111111111", "0111110111110", "0121110121110", "0012100012100"];
const squares = (mark, depth) => rows.flatMap((row, j) => [...row].flatMap((c, i) => c === mark ? [rbox([(i - 6) * px, 1.66 - j * px, 0.55], [px / 2 + 0.002, px / 2 + 0.002, depth], 0.006)] : []));
const shades = [[INKB, 0, ...squares("1", 0.04)], [mat("#ffffff", 0, 1, 0.85), 0, ...squares("2", 0.043)]];
const earring = [[GOLD, 0, ...Array.from({ length: 14 }, (_, i) => { const t = (i / 14) * 6.283; return sph([0.67 + Math.cos(t) * 0.085, 1.22 + Math.sin(t) * 0.11, 0.12], 0.028); })]];
const headset = [[LCD, 0.012,
  ...Array.from({ length: 16 }, (_, i) => { const at = (k) => { const t = Math.PI - (Math.PI * k) / 16; return [Math.cos(t) * 0.7, 1.55 + Math.sin(t) * 0.5, -0.14]; }; return cap(at(i), at(i + 1), 0.045); }),
  ell([-0.66, 1.46, 0], [0.13, 0.22, 0.22]), ell([0.66, 1.46, 0], [0.13, 0.22, 0.22]),
  cap([0.68, 1.34, 0.12], [0.55, 1.12, 0.48], 0.03), cap([0.55, 1.12, 0.48], [0.34, 1.08, 0.56], 0.03), sph([0.3, 1.08, 0.57], 0.065)]];

/* work items */
const thumb = [BLACK, 0, ell([0.74, 0.84, 0.57], [0.09, 0.075, 0.07])];
const phone = [
  [CASE, 0, rbox([0.85, 1.02, 0.52], [0.16, 0.31, 0.07], 0.06)],
  [LCD, 0, rbox([0.85, 1.12, 0.585], [0.115, 0.105, 0.015], 0.02)],
  [INKB, 0, ...[0.93, 0.84, 0.75].flatMap((y) => [-0.072, 0, 0.072].map((x) => sph([0.85 + x, y, 0.585], 0.026)))],
  thumb,
];
const mail = [
  [WHITE, 0, rbox([0.78, 0.98, 0.54], [0.3, 0.2, 0.035], 0.03)],
  [INKB, 0, cap([0.52, 1.14, 0.585], [0.78, 0.96, 0.59], 0.018), cap([0.78, 0.96, 0.59], [1.04, 1.14, 0.585], 0.018)],
  thumb,
];
const note = [
  [WHITE, 0, rbox([0.84, 1.04, 0.52], [0.22, 0.3, 0.03], 0.03)],
  [CASE, 0, rbox([0.84, 1.34, 0.545], [0.11, 0.05, 0.03], 0.02)],
  [SKY, 0, ...[1.18, 1.07, 0.96].map((y) => cap([0.73, y, 0.56], [0.96, y, 0.56], 0.022)), cap([0.73, 0.85, 0.56], [0.86, 0.85, 0.56], 0.022)],
  thumb,
];
const coffee = [
  [WHITE, 0.01, rbox([0.83, 0.98, 0.54], [0.17, 0.2, 0.15], 0.1), ...Array.from({ length: 12 }, (_, i) => { const t = -1.57 + (Math.PI * i) / 11; return sph([1.0 + Math.cos(t) * 0.11, 0.98 + Math.sin(t) * 0.11, 0.54], 0.04); })],
  [SKY, 0, rbox([0.83, 0.95, 0.54], [0.18, 0.06, 0.16], 0.05)],
  thumb,
];
const check = [
  [LCD, 0, rbox([0.84, 1.02, 0.52], [0.25, 0.25, 0.04], 0.08)],
  [INKB, 0, cap([0.72, 1.02, 0.575], [0.81, 0.93, 0.575], 0.035), cap([0.81, 0.93, 0.575], [0.98, 1.12, 0.575], 0.035)],
  thumb,
];

const agents = {
  visor: { extras: [...visor, ...chain] },
  headset: { extras: [...eyes(0.3), ...headset] },
  shades: { extras: [...shades, ...chain, ...earring] },
  phone: { extras: [...eyes(0.45), ...phone], holding: true },
  mail: { extras: [...eyes(0.45), ...mail], holding: true },
  note: { extras: [...eyes(0.45), ...note], holding: true },
  coffee: { extras: [...eyes(0.25), ...coffee], holding: true },
  check: { extras: [...eyes(0.45), ...check], holding: true },
};
agents["hero-lg"] = { extras: eyes(0.3) };
for (const name of ["note", "check"]) agents[`${name}-lg`] = agents[name];

const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/* Cel shading in two tones with a heavy ink outline. Returns RGBA. */
function render(groups) {
  const scene = (x, y, z) => {
    let best = 1e9, material = null, id = 0;
    for (let g = 0; g < groups.length; g++) {
      const [m, k, ...prims] = groups[g];
      let d = prims[0](x, y, z);
      for (let i = 1; i < prims.length; i++) d = k ? smin(d, prims[i](x, y, z), k) : Math.min(d, prims[i](x, y, z));
      if (d < best) { best = d; material = m; id = g + 1; }
    }
    return [best, material, id];
  };
  const dist = (x, y, z) => scene(x, y, z)[0];
  const key = norm([-0.55, 0.7, 0.65]), back = norm([0.85, 0.3, -0.45]);
  const w = W * S, h = H * S, viewH = 2.84, viewW = (viewH * W) / H;
  const eye = [0.75, 1.55, 7.6], target = [0, 1.27, 0];
  const fwd = norm(target.map((v, i) => v - eye[i]));
  const right = norm([-fwd[2], 0, fwd[0]]);
  const up = [right[1] * fwd[2] - right[2] * fwd[1], right[2] * fwd[0] - right[0] * fwd[2], right[0] * fwd[1] - right[1] * fwd[0]];
  const color = new Float32Array(w * h * 3), ids = new Uint8Array(w * h), depth = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = ((i + 0.5) / w - 0.5) * viewW, v = (0.5 - (j + 0.5) / h) * viewH;
    const rd = norm(target.map((c, k) => c + right[k] * u + up[k] * v - eye[k]));
    let t = 4.5;
    for (let s = 0; s < 110 && t < 11; s++) {
      const p = [eye[0] + rd[0] * t, eye[1] + rd[1] * t, eye[2] + rd[2] * t];
      const [d, m, id] = scene(...p);
      if (d < 0.0015) {
        const e = 0.0018;
        const n = norm([
          dist(p[0] + e, p[1], p[2]) - dist(p[0] - e, p[1], p[2]),
          dist(p[0], p[1] + e, p[2]) - dist(p[0], p[1] - e, p[2]),
          dist(p[0], p[1], p[2] + e) - dist(p[0], p[1], p[2] - e),
        ]);
        const albedo = typeof m.color === "function" ? m.color(p) : m.color;
        const facing = Math.max(0, -dot(n, rd));
        const lit = Math.max(0, dot(n, key));
        const spec = Math.max(0, dot(n, norm([key[0] - rd[0], key[1] - rd[1], key[2] - rd[2]]))) ** m.shine;
        const black = m === BLACK;
        const band = lit > 0.45 ? 1 : lit > 0.08 ? 0.82 : 0.56;
        let c = albedo.map((a) => a * band * (1 - m.glow) + a * m.glow);
        if (black) c = hex(lit > 0.45 ? "#2c313c" : "#14161b");
        if (spec > (black ? 0.35 : 0.6) && m.gloss > 0.2) c = black ? hex("#8d97ab") : [0.93, 0.93, 0.93];
        if (black && Math.max(0, dot(n, back)) * (1 - facing) ** 1.5 > 0.3) c = hex("#4b5468");
        color.set(c, (j * w + i) * 3);
        ids[j * w + i] = id;
        depth[j * w + i] = t;
        break;
      }
      t += d * 0.9;
    }
  }
  const mark = new Uint8Array(w * h);
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const a = j * w + i;
    for (const b of [a + 1, a + w]) {
      const outer = !ids[a] !== !ids[b];
      const inner = ids[a] && ids[b] && (ids[a] !== ids[b] || Math.abs(depth[a] - depth[b]) > 0.06);
      if (!outer && !inner) continue;
      const r = (outer ? 5 : 2) * (big ? 2 : 1);
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++)
        if (x * x + y * y <= r * r && j + y >= 0 && j + y < h && i + x >= 0 && i + x < w) mark[(j + y) * w + i + x] = 1;
    }
  }
  const ink = hex("#08090b");
  const pixels = Buffer.alloc(W * H * 4);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let covered = 0;
    const sum = [0, 0, 0];
    for (const at of [0, 1, w, w + 1].map((o) => j * S * w + i * S + o)) {
      if (!mark[at] && !ids[at]) continue;
      covered++;
      for (let k = 0; k < 3; k++) sum[k] += mark[at] ? ink[k] : Math.min(1, color[at * 3 + k]);
    }
    if (!covered) continue;
    for (let k = 0; k < 3; k++) pixels[(j * W + i) * 4 + k] = Math.round((sum[k] / covered) ** (1 / 2.2) * 255);
    pixels[(j * W + i) * 4 + 3] = Math.round((covered / 4) * 255);
  }
  return pixels;
}

const png = (width, height, rgba) => {
  const crc = (b) => { let c = ~0; for (const v of b) { c ^= v; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const chunk = (type, data) => { const part = Buffer.concat([Buffer.from(type), data]); const out = Buffer.alloc(part.length + 8); out.writeUInt32BE(data.length, 0); part.copy(out, 4); out.writeUInt32BE(crc(part), part.length + 4); return out; };
  const header = Buffer.alloc(13); header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4); header.set([8, 6, 0, 0, 0], 8);
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", header), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
};

if (!isMainThread) {
  const { name, pose } = workerData;
  const { extras, holding } = agents[name];
  parentPort.postMessage(render([...body(pose, holding), ...extras]));
} else {
  const out = new URL("../public/gate-assets/agents/", import.meta.url);
  fs.mkdirSync(out, { recursive: true });
  const jobs = Object.keys(agents).flatMap((name) => [0, 1, 2, 3].map((pose) => ({ name, pose })));
  const frames = {};
  await Promise.all(Array.from({ length: Math.max(1, os.cpus().length - 2) }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const pixels = await new Promise((ok, no) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: job });
        worker.on("message", (m) => ok(Buffer.from(m)));
        worker.on("error", no);
      });
      (frames[job.name] ??= [])[job.pose] = pixels;
    }
  }));
  for (const [name, list] of Object.entries(frames)) {
    const scale = name.endsWith("-lg") ? 2 : 1, fw = W * scale, fh = H * scale;
    const sheet = Buffer.alloc(fw * 4 * fh * 4);
    list.forEach((frame, n) => {
      for (let y = 0; y < fh; y++) frame.copy(sheet, (y * fw * 4 + n * fw) * 4, y * fw * 4, (y + 1) * fw * 4);
    });
    fs.writeFileSync(new URL(name + ".png", out), png(fw * 4, fh, sheet));
  }
  console.log(Object.keys(frames).length + " sheets");
}
