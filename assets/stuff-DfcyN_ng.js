var e = [
    [``, `باشد`],
    [`no`, `نباشد`],
  ],
  t = [
    {
      id: `rug`,
      fa: `قالین‌ها`,
      icon: `rug`,
      fields: [
        {
          key: `rug`,
          fa: `نقش`,
          options: [
            [``, `مثل طرح`],
            [`bukhara`, `سرخ بخارا`],
            [`navy`, `سورمه‌یی`],
            [`plain`, `ساده`],
            [`none`, `بدون قالین`],
          ],
        },
        { key: `rugColor`, fa: `رنگ قالین ساده`, color: `#8a4b3a`, when: [`rug`, `plain`] },
      ],
    },
    {
      id: `door`,
      fa: `دروازه‌ها`,
      icon: `door`,
      fields: [
        { key: `doorColor`, fa: `رنگ دروازه`, color: `#6b4428` },
        { key: `casingColor`, fa: `رنگ چوکات`, color: `#4a3020` },
      ],
    },
    {
      id: `bath`,
      fa: `تشناب`,
      icon: `bath`,
      fields: [
        { key: `tileColor`, fa: `کاشی دیوار`, color: `#ffffff` },
        { key: `bathFloor`, fa: `کاشی فرش`, color: `#ffffff` },
        { key: `vanityColor`, fa: `الماری دست‌شوی`, color: `#6b4428` },
        { key: `tubColor`, fa: `تب و دست‌شوی`, color: `#f5f3ee` },
      ],
    },
    {
      id: `toilet`,
      fa: `کمود`,
      icon: `toilet`,
      fields: [
        { key: `toiletColor`, fa: `رنگ کمود`, color: `#f5f3ee` },
        { key: `toiletWall`, fa: `سنگ پشت کمود`, color: `#ffffff` },
      ],
    },
    {
      id: `mirror`,
      fa: `آیینه‌ها`,
      icon: `mirror`,
      fields: [
        {
          key: `mirror`,
          fa: `شکل`,
          options: [
            [``, `چهارکنج`],
            [`round`, `گرد`],
            [`none`, `بدون آیینه`],
          ],
        },
        { key: `mirrorLight`, fa: `چراغ دور آیینه`, options: e },
      ],
    },
    {
      id: `balcony`,
      fa: `بالکن`,
      icon: `balcony`,
      fields: [
        {
          key: `rail`,
          fa: `کتاره`,
          options: [
            [``, `شیشه‌یی`],
            [`bars`, `آهنی`],
            [`wall`, `دیوار کوتاه`],
            [`none`, `بدون کتاره`],
          ],
        },
        { key: `balconyFloor`, fa: `رنگ فرش`, color: `#b9b0a0` },
        { key: `lounge`, fa: `چوکی و میز`, options: e },
      ],
    },
    {
      id: `light`,
      fa: `چراغ‌ها`,
      icon: `bulb`,
      fields: [
        {
          key: `tone`,
          fa: `رنگ نور`,
          options: [
            [``, `گرم`],
            [`neutral`, `میانه`],
            [`white`, `سفید`],
          ],
        },
        {
          key: `power`,
          fa: `روشنی`,
          options: [
            [``, `عادی`],
            [`soft`, `کم‌نور`],
            [`bright`, `پرنور`],
          ],
        },
        { key: `chandelier`, fa: `چلچراغ`, options: e },
        { key: `spots`, fa: `چراغ‌های خرد سقف`, options: e },
      ],
    },
    {
      id: `ceiling`,
      fa: `سقف‌ها`,
      icon: `ceiling`,
      fields: [
        {
          key: `ceiling`,
          fa: `دیزاین`,
          options: [
            [``, `قاب با نور پنهان`],
            [`plain`, `ساده`],
            [`beams`, `تیر چوبی`],
            [`coffer`, `خانه‌خانه`],
            [`wood`, `تمام چوبی`],
          ],
        },
        { key: `ceilingColor`, fa: `رنگ سقف`, color: `#f4f0e8` },
      ],
    },
    {
      id: `wall`,
      fa: `دیوارها`,
      icon: `roller`,
      fields: [{ key: `wallColor`, fa: `رنگ دیوار`, color: `#ece5d8` }],
    },
    {
      id: `floor`,
      fa: `فرش زمین`,
      icon: `floors`,
      fields: [
        {
          key: `floor`,
          fa: `جنس`,
          options: [
            [``, `چوبی`],
            [`marble`, `مرمر`],
          ],
        },
        { key: `floorColor`, fa: `رنگ`, color: `#ffffff` },
      ],
    },
    {
      id: `curtain`,
      fa: `پرده‌ها`,
      icon: `window`,
      fields: [
        { key: `curtain`, fa: `پرده`, options: e },
        { key: `curtainColor`, fa: `رنگ پرده`, color: `#f1ece2` },
      ],
    },
    {
      id: `kitchen`,
      fa: `آشپزخانه`,
      icon: `kitchen`,
      fields: [
        { key: `cabinetColor`, fa: `رنگ الماری‌ها`, color: `#2a3d50` },
        { key: `counterColor`, fa: `سنگ روی میز`, color: `#ffffff` },
      ],
    },
    {
      id: `sofa`,
      fa: `کوچ و فرنیچر`,
      icon: `sofa`,
      fields: [
        { key: `sofaColor`, fa: `رنگ کوچ`, color: `#e2d8c6` },
        { key: `plant`, fa: `گلدان‌ها`, options: e },
      ],
    },
    {
      id: `metal`,
      fa: `دستگیره و نل`,
      icon: `key`,
      fields: [{ key: `metalColor`, fa: `رنگ فلز`, color: `#c9985a` }],
    },
  ];
Object.fromEntries(t.flatMap((e) => e.fields).map((e) => [e.key, e]));
var n = {
    rug: `rug`,
    door: `door`,
    casing: `door`,
    tile: `bath`,
    bathFloor: `bath`,
    vanity: `bath`,
    basin: `bath`,
    toilet: `toilet`,
    toiletWall: `toilet`,
    mirror: `mirror`,
    mirrorLight: `mirror`,
    lounge: `balcony`,
    balcony: `balcony`,
    chandelier: `light`,
    spot: `light`,
    cove: `ceiling`,
    ceiling: `ceiling`,
    wall: `wall`,
    floor: `floor`,
    curtain: `curtain`,
    cabinet: `kitchen`,
    counter: `kitchen`,
    sofa: `sofa`,
    plant: `sofa`,
    metal: `metal`,
  },
  r = Object.keys(n),
  i = /^(\d{1,3})(?:p(\d{1,6})(?:-(\d{1,5}))?|f(\d{1,6})-(\d{1,5}))?$/,
  a = 2e3,
  o = (e) => (e.includes(`f`) ? 3 : e.includes(`-`) ? 2 : +!!e.includes(`p`)),
  s = (e) => parseInt(e, 10),
  c = [`color`, `kind`, `gloss`, `size`, `clear`, `turn`],
  l = c.slice(2),
  u = (e, t) => c.every((n) => e[n] === t[n]),
  d = (e) =>
    e.reduce((e, t) => {
      if (t?.kind) for (let t of l) delete e[t];
      return Object.assign(e, t);
    }, {}),
  f = (e, t) => {
    let n = 0;
    for (; e[n] < t; ) n++;
    return n;
  },
  p = (e, { p: t, f: n, lines: r }) => {
    let [, , a, s, c, l] = i.exec(e),
      u = f(r, s ?? l);
    return [0, t[a ?? c], t[a ?? c] * 256 + u, n[c] * 256 + u].slice(0, o(e) + 1);
  };
function m(e, t, n) {
  let r = [0, new Map(), new Map(), new Map()],
    { p: i, f: a, from: c, floor: l } = n;
  for (let i of e) o(i) && s(i) === t && r[o(i)].set(p(i, n).at(-1), i);
  return (e) => {
    let t = i[c[e]],
      n = l[e];
    return [r[1].get(t), r[2].get(t * 256 + n), r[3].get(a[c[e]] * 256 + n)].filter(Boolean);
  };
}
function h(e, t, n) {
  let r = m(Object.keys(e), t, n),
    i = { tris: [] },
    a = {},
    o = new Map([[``, { set: i }]]),
    s = (n) => {
      let r = d([e[t], ...n.map((t) => e[t])]);
      for (let e in r) r[e] === `file` && delete r[e];
      let { color: i, ...o } = r,
        s = `${[o.kind, ...l.map((e) => o[e] && e + o[e])].filter(Boolean).join(` `)}${i ? ` ink` : ``}`;
      return (
        o.kind !== `hide` && { color: i, set: (a[s] ??= { id: s, look: o, tris: [], ...(i && { ink: [] }) }) }
      );
    };
  for (let e = 0; e < n.from.length; e++) {
    let t = r(e),
      n = t.join();
    o.has(n) || o.set(n, s(t));
    let { set: i, color: a } = o.get(n);
    i && (i.tris.push(e), i.ink?.push(a));
  }
  return [i, ...Object.values(a)];
}
function g(e, t, n, r) {
  let i = e.includes(String(n)),
    a = m(e, n, r),
    o = m(i ? Object.keys(t) : [], n, r);
  return Array.from(r.from.keys()).filter((e) => a(e).length || (i && !o(e).length));
}
function _(e, t, { p: n, f: r, from: i, floor: a, mid: o }) {
  let s = n[i[t]],
    c = r[i[t]],
    l = o[t],
    u = `${e}f${c}-${l}`,
    d = new Set(),
    f = new Set(),
    p = !1;
  for (let e = 0; e < i.length; e++)
    n[i[e]] === s && (d.add(o[e]), r[i[e]] === c ? f.add(o[e]) : o[e] === l && (p = !0));
  return {
    part: e,
    floor: a[t],
    at: u,
    piece: [`${e}p${s}-${l}`],
    face: p && [u],
    tall: d.size > 1 && { piece: [`${e}p${s}`], face: [...f].map((t) => `${e}f${c}-${t}`) },
  };
}
var v = (e, t, n) => {
    let r = e.filter((e) => n(e) !== n(t));
    return r.length < e.length ? r : [...e, t];
  },
  y = (e, t, n) => {
    let r = o(t) ? p(t, n) : [];
    return Object.keys(e)
      .filter((e) => s(e) === s(t) && o(e) <= o(t) && (!o(e) || p(e, n).at(-1) === r[o(e)]))
      .sort((e, t) => o(e) - o(t));
  },
  b = (e, t, n) => d(y(e, t, n).map((t) => e[t]));
function x(e, t, n, r = []) {
  let i = s(t),
    a = y(e, t, n).at(-1);
  if (!a)
    return [i, ...r.keys()]
      .filter((t, n) => !n || (t !== i && !e[t] && !r[i].pic && !r[t].pic && r[t].color === r[i].color))
      .map(String);
  let o = Object.values(e[a]).includes(`file`);
  return Object.keys(e).filter((t) => u(e[t], e[a]) && (!o || s(t) === i));
}
function S(e, t, n, r) {
  let i = { ...e },
    a = (e, t) => {
      let n = { ...i[e], ...t };
      for (let e in n) n[e] || delete n[e];
      Object.keys(n).length ? (i[e] = n) : delete i[e];
    },
    c = (e, t) => {
      let n =
        o(e) &&
        !(l.includes(t) && i[e]?.kind) &&
        d(
          y(i, e, r[s(e)])
            .filter((t) => t !== e)
            .map((e) => i[e]),
        )[t];
      return n && n !== `file`;
    };
  `kind` in n && (n = { ...n, ...Object.fromEntries(l.map((e) => [e, n[e]])) });
  for (let e of t) {
    let t = o(e),
      l = r[s(e)],
      u = t && p(e, l)[t];
    if (t)
      for (let r of Object.keys(i))
        s(r) === s(e) &&
          o(r) > t &&
          p(r, l)[t] === u &&
          a(r, Object.fromEntries(Object.keys(n).map((e) => [e])));
    for (let t in n) a(e, { [t]: n[t] || (c(e, t) && `file`) });
  }
  for (let e of Object.keys(i)) for (let t in i[e]) i[e][t] === `file` && !c(e, t) && a(e, { [t]: void 0 });
  return i;
}
var C = {
    paint: `پلستر`,
    stone: `سنگ و خشت`,
    marble: `مرمر`,
    wood: `چوب`,
    metal: `فلز`,
    glass: `شیشه`,
    more: `دیگر`,
  },
  w = {
    paint: { fa: `رنگ ساده`, in: `paint`, as: `up`, rough: 0.85, metal: 0 },
    stone: { fa: `سنگ`, in: `stone`, as: `beige`, rough: 0.8, metal: 0 },
    marble: { fa: `مرمر`, in: `marble`, as: `marble`, rough: 0.25, metal: 0 },
    wood: { fa: `چوب`, in: `wood`, as: `wood`, rough: 0.6, metal: 0 },
    metal: { fa: `فلز`, in: `metal`, as: `metal`, rough: 0.42, metal: 0.5 },
    glass: { fa: `شیشهٔ کلکین`, in: `glass`, as: `glass` },
    rail: { fa: `کتارهٔ شیشه‌یی`, in: `glass`, as: `rail_glass` },
    light: { fa: `چراغ`, in: `more`, as: `led`, rough: 0.5, metal: 0 },
    hide: { fa: `پنهان`, in: `more` },
    plaster: {
      fa: `پلستر`,
      in: `paint`,
      as: `up`,
      color: `#e4dccd`,
      rough: 0.95,
      metal: 0,
      tile: [3, 99, 0, 0.05],
      more: [0, 1.25, 0],
    },
    concrete: {
      fa: `کانکریت`,
      in: `paint`,
      as: `concrete`,
      color: `#a5a39d`,
      rough: 0.88,
      metal: 0,
      tile: [2.4, 1.2, 0.35, 0.09],
      more: [0, 0.6, 0],
    },
    boards: {
      fa: `کانکریت تخته‌یی`,
      in: `paint`,
      as: `concrete`,
      color: `#98958e`,
      rough: 0.9,
      metal: 0,
      tile: [0.18, 99, 0.3, 0.12],
      more: [0.25, 0.8, 0],
      turn: !0,
    },
    limestone: {
      fa: `سنگ سفید`,
      in: `stone`,
      as: `beige`,
      color: `#ebe6da`,
      rough: 0.75,
      metal: 0,
      tile: [1.2, 0.6, 0.28, 0.06],
      more: [0, 0.6, 0],
    },
    travertine: {
      fa: `تراورتن`,
      in: `stone`,
      as: `beige`,
      color: `#d8c4a2`,
      rough: 0.55,
      metal: 0,
      tile: [0.6, 1.2, 0.3, 0.07],
      more: [0.42, 0.5, 0],
      turn: !0,
    },
    granite: {
      fa: `گرانیت`,
      in: `stone`,
      as: `beige`,
      color: `#7b7a7c`,
      rough: 0.3,
      metal: 0,
      tile: [1.2, 0.8, 0.35, 0.06],
      vein: -0.9,
      more: [0, 0.5, 0],
    },
    slate: {
      fa: `سنگ لوح`,
      in: `stone`,
      as: `darkstone`,
      color: `#454a50`,
      rough: 0.7,
      metal: 0,
      tile: [0.6, 0.3, 0.45, 0.22],
      more: [0, 1.35, 0],
    },
    rubble: {
      fa: `سنگ ناهموار`,
      in: `stone`,
      as: `beige`,
      color: `#a5937b`,
      rough: 0.95,
      metal: 0,
      tile: [0.46, 0.23, 0.6, 0.32],
      more: [0, 1.9, 0],
    },
    brick: {
      fa: `خشت سرخ`,
      in: `stone`,
      as: `beige`,
      color: `#97492f`,
      rough: 0.9,
      metal: 0,
      tile: [0.25, 0.08, -0.75, 0.24],
      more: [0, 0.8, 0],
    },
    brick_light: {
      fa: `خشت کرمی`,
      in: `stone`,
      as: `beige`,
      color: `#c6a47a`,
      rough: 0.9,
      metal: 0,
      tile: [0.25, 0.08, -0.6, 0.2],
      more: [0, 0.8, 0],
    },
    tile: {
      fa: `کاشی سفید`,
      in: `stone`,
      as: `beige`,
      color: `#eceae4`,
      rough: 0.12,
      metal: 0,
      tile: [0.3, 0.3, 0.3, 0.02, 0],
      more: [0, 0.7, 0],
    },
    tile_blue: {
      fa: `کاشی آبی`,
      in: `stone`,
      as: `beige`,
      color: `#1f6f8c`,
      rough: 0.12,
      metal: 0,
      tile: [0.12, 0.12, -0.5, 0.2, 0],
      more: [0, 0.8, 0],
    },
    marble_white: {
      fa: `مرمر سفید`,
      in: `marble`,
      as: `marble`,
      color: `#f3f1ec`,
      rough: 0.18,
      metal: 0,
      vein: 2,
    },
    marble_cream: {
      fa: `مرمر کرمی`,
      in: `marble`,
      as: `marble`,
      color: `#d9c39c`,
      rough: 0.2,
      metal: 0,
      vein: 2,
    },
    marble_grey: { fa: `مرمر خاکستری`, in: `marble`, as: `marble`, color: `#8c8f94`, rough: 0.2, metal: 0 },
    marble_green: { fa: `مرمر سبز`, in: `marble`, as: `marble`, color: `#2c4a3e`, rough: 0.18, metal: 0 },
    marble_black: { fa: `مرمر سیاه`, in: `marble`, as: `marble`, color: `#17181c`, rough: 0.14, metal: 0 },
    walnut: {
      fa: `چهارمغز`,
      in: `wood`,
      as: `wood`,
      color: `#5e3c26`,
      rough: 0.5,
      metal: 0,
      tile: [0.14, 99, 0.5, 0.2],
      more: [0.75, 0.8, 0],
    },
    oak: {
      fa: `بلوط`,
      in: `wood`,
      as: `wood`,
      color: `#b98d5a`,
      rough: 0.55,
      metal: 0,
      tile: [0.16, 99, 0.45, 0.15],
      more: [0.55, 0.8, 0],
    },
    teak: {
      fa: `ساج`,
      in: `wood`,
      as: `wood`,
      color: `#91592f`,
      rough: 0.45,
      metal: 0,
      tile: [0.12, 99, 0.5, 0.2],
      more: [0.6, 0.8, 0],
      turn: !0,
    },
    pine: {
      fa: `ناجو`,
      in: `wood`,
      as: `wood`,
      color: `#d6b182`,
      rough: 0.6,
      metal: 0,
      tile: [0.2, 99, 0.35, 0.12],
      more: [0.5, 0.7, 0],
      turn: !0,
    },
    smoked: {
      fa: `چوب دودی`,
      in: `wood`,
      as: `wood`,
      color: `#332a26`,
      rough: 0.6,
      metal: 0,
      tile: [0.14, 99, 0.55, 0.22],
      more: [0.8, 0.8, 0],
    },
    weathered: {
      fa: `چوب کهنه`,
      in: `wood`,
      as: `wood`,
      color: `#928b80`,
      rough: 0.85,
      metal: 0,
      tile: [0.18, 99, 0.6, 0.3],
      more: [0.9, 1.1, 0],
      turn: !0,
    },
    slats: {
      fa: `چوب باریک`,
      in: `wood`,
      as: `slat`,
      color: `#9a6a3f`,
      rough: 0.55,
      metal: 0,
      tile: [0.07, 99, 0.75, 0.16],
      more: [0.5, 1, 0],
    },
    alu: {
      fa: `المونیم`,
      in: `metal`,
      as: `metal`,
      color: `#c3c7cb`,
      rough: 0.38,
      metal: 0.85,
      tile: [1.5, 99, 0.35, 0.02],
      more: [0.16, 0.4, 0],
    },
    steel: { fa: `استیل`, in: `metal`, as: `metal`, color: `#d5d8da`, rough: 0.14, metal: 1 },
    iron: { fa: `آهن سیاه`, in: `metal`, as: `metal`, color: `#1b1c1f`, rough: 0.5, metal: 0.6 },
    gold: { fa: `طلایی`, in: `metal`, as: `metal`, color: `#d3a350`, rough: 0.24, metal: 0.9 },
    copper: {
      fa: `مس`,
      in: `metal`,
      as: `metal`,
      color: `#b8714a`,
      rough: 0.3,
      metal: 0.9,
      tile: [0.6, 1.8, 0.4, 0.09],
      more: [0.12, 0.5, 0],
    },
    rust: {
      fa: `آهن زنگ‌دار`,
      in: `metal`,
      as: `metal`,
      color: `#8b4a29`,
      rough: 0.9,
      metal: 0.1,
      tile: [1.2, 2.4, 0.4, 0.3],
      more: [0, 1.15, 0],
    },
    wavy: {
      fa: `آهن موج‌دار`,
      in: `metal`,
      as: `metal`,
      color: `#aab0b5`,
      rough: 0.4,
      metal: 0.6,
      tile: [0.15, 99, 0, 0.02],
      more: [0, 0, 0.75],
    },
    panel: {
      fa: `کمپوزیت پنل`,
      in: `metal`,
      as: `metal`,
      color: `#b9bec4`,
      rough: 0.3,
      metal: 0.35,
      tile: [1.2, 2.4, 0.6, 0.03],
      more: [0, 0.7, 0],
    },
    glass_smoke: { fa: `شیشهٔ دودی`, in: `glass`, as: `glass`, color: `#15171a`, see: [0.4, 0] },
    glass_blue: {
      fa: `شیشهٔ آبی`,
      in: `glass`,
      as: `glass`,
      color: `#123f66`,
      metal: 0.35,
      see: [0.7, 0.85],
    },
    glass_green: {
      fa: `شیشهٔ سبز`,
      in: `glass`,
      as: `glass`,
      color: `#1d4a3c`,
      metal: 0.3,
      see: [0.75, 0.8],
    },
    glass_bronze: {
      fa: `شیشهٔ برنزی`,
      in: `glass`,
      as: `glass`,
      color: `#5a3a1e`,
      metal: 0.45,
      see: [0.65, 0.85],
    },
    glass_mirror: {
      fa: `شیشهٔ آیینه‌یی`,
      in: `glass`,
      as: `glass`,
      color: `#c3d0d8`,
      rough: 0.03,
      metal: 0.95,
      see: [0.08, 0],
    },
    glass_frost: { fa: `شیشهٔ مات`, in: `glass`, as: `glass`, color: `#b5c5c9`, rough: 0.65, see: [0.22, 0] },
    rail_smoke: { fa: `کتارهٔ دودی`, in: `glass`, as: `rail_smoke`, color: `#20262c` },
    rail_frost: {
      fa: `کتارهٔ مات`,
      in: `glass`,
      as: `rail_glass`,
      color: `#d3dfe2`,
      rough: 0.55,
      opacity: 0.8,
    },
  },
  T = { gloss: [1, 10], size: [1, 9], clear: [1, 10], turn: [1, 1] },
  E = (e) => Math.max(0.03, 1.02 - e * 0.1),
  D = (e) => 2 ** ((e - 5) / 2),
  O = (e, t) => Math.min(T[t][1], Math.max(T[t][0], Math.round(e)));
function k(e, t) {
  let n = w[e],
    r = n?.as ?? t?.name ?? ``,
    i = /^glass/.test(r),
    a = /^rail/.test(r);
  return e === `hide` || r === `led`
    ? {}
    : {
        gloss: O((1.02 - (n?.rough ?? (i || a ? 0.07 : (t?.rough ?? 0.8)))) * 10, `gloss`),
        ...((n?.tile || (n ? /^(beige|marble|wood)$/.test(r) : t?.tile)) && { size: 5, turn: 0 }),
        ...(i && { clear: O((n?.see?.[0] ?? 1) * 10, `clear`) }),
        ...(a && { clear: O((1 - (n?.opacity ?? (r === `rail_smoke` ? 0.55 : 0.34))) * 10, `clear`) }),
      };
}
export {
  t as _,
  D as a,
  g as c,
  y as d,
  S as f,
  v as g,
  b as h,
  E as i,
  h as l,
  _ as m,
  k as n,
  a as o,
  s as p,
  w as r,
  x as s,
  C as t,
  o as u,
  r as v,
  n as y,
};
