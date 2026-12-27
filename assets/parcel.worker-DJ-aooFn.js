(function () {
  [`color`, `kind`, `gloss`, `size`, `clear`, `turn`].slice(2);
  let e = (e) => {
    let t = new Uint32Array(e).map((e, t) => t),
      n = (e) => {
        for (; t[e] !== e; ) e = t[e] = t[t[e]];
        return e;
      };
    return {
      join(e, r) {
        (e = n(e)), (r = n(r)), e < r ? (t[r] = e) : (t[e] = r);
      },
      all: () => t.map((e, t) => n(t)),
    };
  };
  function t({ pos: t, idx: n, uv: r, col: i }) {
    let a = n.length / 3,
      o = e(a),
      s = e(a),
      c = new Float32Array(a * 3),
      l = t.length / 3,
      u = /* @__PURE__ */ new Map(),
      d = new Int32Array(a * 3).fill(-1),
      f = n;
    if (r || i) {
      let e = /* @__PURE__ */ new Map();
      f = n.map((n) => {
        let r = (t[n * 3] * 65536 + t[n * 3 + 1]) * 65536 + t[n * 3 + 2];
        return e.has(r) || e.set(r, n), e.get(r);
      });
    }
    for (let e = 0; e < a; e++) {
      let [r, i, a] = [n[e * 3] * 3, n[e * 3 + 1] * 3, n[e * 3 + 2] * 3],
        o = [0, 1, 2].map((e) => t[i + e] - t[r + e]),
        s = [0, 1, 2].map((e) => t[a + e] - t[r + e]),
        l = [o[1] * s[2] - o[2] * s[1], o[2] * s[0] - o[0] * s[2], o[0] * s[1] - o[1] * s[0]],
        u = Math.hypot(...l) || 1;
      c.set(
        l.map((e) => e / u),
        e * 3,
      );
    }
    for (let e = 0; e < a * 3; e++) {
      let t = Math.floor(e / 3),
        n = f[e],
        r = f[e % 3 == 2 ? e - 2 : e + 1],
        i = n < r ? n * l + r : r * l + n;
      (d[e] = u.get(i) ?? -1), u.set(i, e);
      for (let n = d[e], r = 0; n >= 0 && r < 8; n = d[n], r++) {
        let e = Math.floor(n / 3);
        o.join(e, t),
          Math.abs(c[e * 3] * c[t * 3] + c[e * 3 + 1] * c[t * 3 + 1] + c[e * 3 + 2] * c[t * 3 + 2]) > 0.94 &&
            s.join(e, t);
      }
    }
    return { p: o.all(), f: s.all() };
  }
  let n = (e, t) => {
    let n = 0;
    for (; e[n] < t; ) n++;
    return n;
  };
  function r({ parts: e, step: t, size: n, height: r }, i, a) {
    let o = /* @__PURE__ */ new Map(),
      s = r / t,
      c = s / i,
      l = [0],
      u = [];
    for (let { pos: t, idx: n } of e)
      for (let e = 0; e < n.length; e += 3) {
        let [r, i, s] = [n[e] * 3, n[e + 1] * 3, n[e + 2] * 3],
          c = t[r + 1];
        if (Math.abs(t[i + 1] - c) > 2 || Math.abs(t[s + 1] - c) > 2) continue;
        let l = Math.round(c / (0.05 * a));
        o.set(
          l,
          (o.get(l) ?? 0) +
            Math.abs((t[i] - t[r]) * (t[s + 2] - t[r + 2]) - (t[s] - t[r]) * (t[i + 2] - t[r + 2])) / 2,
        );
      }
    for (let [e, r] of [...o].sort((e, t) => t[1] - e[1])) {
      let i = e * 0.05 * a;
      r > (0.08 * n[0] * n[2]) / t ** 2 &&
        i > 1.5 * a &&
        i < s - 1.5 * a &&
        u.every((e) => Math.abs(e - i) > 2.2 * a) &&
        u.push(i);
    }
    for (let e of [...u.sort((e, t) => e - t), s]) {
      let t = l.at(-1),
        n = Math.max(1, Math.round((e - t) / c));
      for (let r = 1; r <= n; r++) l.push(t + ((e - t) * r) / n);
    }
    return l.slice(1, -1);
  }
  function i(e, r, i) {
    let { p: a, f: o } = (e.sorted ??= t(e)),
      { pos: s, idx: c } = e,
      l = [],
      u = [],
      d = [],
      f = /* @__PURE__ */ new Map(),
      p = /* @__PURE__ */ new Map(),
      m = (e) => [0, 1, 2].map((t) => s[c[e * 3 + t] * 3 + 1]),
      h = (e, t, i) => {
        i && f.set(l.length, i), l.push(e), d.push(t), u.push(n(r, t));
      };
    for (let e = 0; e < a.length; e++) {
      let t = p.get(a[e]) ?? { lo: 1 / 0, hi: -1 / 0 },
        n = m(e);
      (t.lo = Math.min(t.lo, ...n)), (t.hi = Math.max(t.hi, ...n)), p.set(a[e], t);
    }
    for (let e of p.values()) {
      e.cuts = r.filter((t) => t > e.lo + 0.8 * i && t < e.hi - 0.8 * i);
      let t = [e.lo, ...e.cuts, e.hi];
      e.mids = t.slice(1).map((e, n) => Math.round((t[n] + e) / 2));
    }
    for (let e = 0; e < a.length; e++) {
      let t = p.get(a[e]),
        r = m(e),
        o = Math.min(...r),
        s = Math.max(...r),
        c = t.cuts.filter((e) => e > o + 0.05 * i && e < s - 0.05 * i);
      if (!c.length) {
        h(e, t.mids[n(t.cuts, (o + s) / 2)]);
        continue;
      }
      let l = (e) => e[0] * r[0] + e[1] * r[1] + e[2] * r[2],
        u = (t, n) => {
          for (let r = 2; r < t.length; r++) h(e, n, [t[0], t[r - 1], t[r]]);
        },
        d = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ];
      for (let e of c) {
        let n = [],
          r = [];
        d.forEach((t, i) => {
          let a = d[(i + 1) % d.length],
            o = l(t) - e,
            s = l(a) - e;
          if (((o < 0 ? n : r).push(t), o < 0 != s < 0)) {
            let e = t.map((e, t) => e + ((a[t] - e) * o) / (o - s));
            n.push(e), r.push(e);
          }
        }),
          u(n, t.mids[t.cuts.indexOf(e)]),
          (d = r);
      }
      u(d, t.mids[t.cuts.indexOf(c.at(-1)) + 1]);
    }
    return {
      p: a,
      f: o,
      lines: r,
      from: Uint32Array.from(l),
      floor: Uint8Array.from(u),
      mid: Uint16Array.from(d),
      share: f,
    };
  }
  let a = { w: [0.55, 1.35], h: [1.8, 2.6], thick: 0.1 },
    o = { w: [0.45, 1.6], h: [1.6, 3.2], thick: 0.16 },
    s = 0.6,
    c = 0.35,
    l = 0.1,
    u = { w: [0.55, 2.2], h: [1.8, 3.5], thick: 0.16, ring: c, gap: l },
    d = (e) => (e.hi[0] - e.lo[0] < e.hi[2] - e.lo[2] ? 0 : 2),
    f = (e, t) => e.hi[t] - e.lo[t],
    p = (e, t) => ({
      lo: e.lo.map((e, n) => Math.min(e, t.lo[n])),
      hi: e.hi.map((e, n) => Math.max(e, t.hi[n])),
      area: e.area.map((e, n) => e + t.area[n]),
      n: e.n + t.n,
    }),
    m = (e) =>
      (e.boxes ??= (() => {
        let { pos: n, idx: r } = e,
          { p: i } = (e.sorted ??= t(e)),
          a = /* @__PURE__ */ new Map();
        for (let t = 0; t < i.length; t++) {
          let o = a.get(i[t]);
          o ||
            a.set(
              i[t],
              (o = { part: e, id: i[t], lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9], area: [0, 0, 0], n: 0 }),
            ),
            o.n++;
          let [s, c, l] = [r[t * 3] * 3, r[t * 3 + 1] * 3, r[t * 3 + 2] * 3];
          for (let e = 0; e < 3; e++) {
            (o.lo[e] = Math.min(o.lo[e], n[s + e], n[c + e], n[l + e])),
              (o.hi[e] = Math.max(o.hi[e], n[s + e], n[c + e], n[l + e]));
            let t = (e + 1) % 3,
              r = (e + 2) % 3;
            o.area[e] +=
              Math.abs(
                (n[c + t] - n[s + t]) * (n[l + r] - n[s + r]) - (n[l + t] - n[s + t]) * (n[c + r] - n[s + r]),
              ) / 2;
          }
        }
        return a;
      })()),
    h = (e, t, { w: n, h: r, thick: i, face: a = s }) => {
      let o = d(e),
        c = f(e, 2 - o) * t,
        l = f(e, 1) * t;
      return (
        f(e, o) * t <= i &&
        c >= n[0] &&
        c <= n[1] &&
        l >= r[0] &&
        l <= r[1] &&
        e.area[o] >= a * f(e, 2 - o) * f(e, 1)
      );
    };
  function g(e, t, n) {
    if (
      !e.part ||
      Math.max(f(e, 0), f(e, 2)) * t > n.w[1] + 0.6 ||
      Math.min(f(e, 0), f(e, 2)) * t > 0.4 ||
      f(e, 1) * t > n.h[1] + 0.4 ||
      f(e, 1) * t < n.h[0]
    )
      return null;
    let {
        pos: r,
        idx: i,
        sorted: { p: a },
      } = e.part,
      o = d(e),
      s = [];
    for (let t = 0; t < a.length; t++) a[t] === e.id && s.push([i[t * 3], i[t * 3 + 1], i[t * 3 + 2]]);
    let u = s.filter((e) => e.every((t) => Math.abs(r[t * 3 + o] - r[e[0] * 3 + o]) <= 1));
    if (!u.length) return null;
    let p = null;
    for (let e of m({ pos: r, idx: Uint32Array.from(u.flat()) }).values())
      f(e, o) <= 2 && h(e, t, { ...n, thick: 1, face: c }) && (!p || e.area[o] > p.area[o]) && (p = e);
    if (!p) return null;
    let g = { lo: [...p.lo], hi: [...p.hi], area: p.area },
      _ = l / t;
    for (let e of s)
      if (
        e.every((e) =>
          [0, 1, 2].every((t) => {
            let n = t === o ? _ : 1;
            return r[e * 3 + t] >= p.lo[t] - n && r[e * 3 + t] <= p.hi[t] + n;
          }),
        )
      )
        for (let t of e)
          (g.lo[o] = Math.min(g.lo[o], r[t * 3 + o])), (g.hi[o] = Math.max(g.hi[o], r[t * 3 + o]));
    return g;
  }
  function _(e, t, n, r = o) {
    let i = null;
    for (let a of [0, 2]) {
      let c = e,
        u = !0,
        m = (e.lo[a] + e.hi[a]) / 2,
        g = /* @__PURE__ */ new Set([e]),
        _ = Math.min(o.thick, f(e, a) * n + 0.05);
      for (; u; ) {
        u = !1;
        for (let e of t) {
          if (
            g.has(e) ||
            [0, 1, 2].some((t) => {
              let i = ((t === a && r.gap) || 0.02) / n;
              return e.lo[t] > c.hi[t] + i || e.hi[t] < c.lo[t] - i;
            }) ||
            Math.abs((e.lo[a] + e.hi[a]) / 2 - m) * n > l
          )
            continue;
          let t = f(e, 1) * n > 1.6,
            i = f(e, 2 - a) * n;
          if (
            t &&
            ((i > 0.5 &&
              (e.area[a] < (r.ring ?? s) * f(e, 2 - a) * f(e, 1) ||
                Math.min(e.hi[2 - a], c.hi[2 - a]) - Math.max(e.lo[2 - a], c.lo[2 - a]) <
                  0.5 * Math.min(f(e, 2 - a), f(c, 2 - a)))) ||
              f(e, a) * n > _)
          )
            continue;
          let d = p(c, e);
          f(d, 2 - a) * n > r.w[1] ||
            f(d, 1) * n > r.h[1] ||
            f(d, a) * n > o.thick * 1.5 ||
            (g.add(e), (t || f(e, a) * n <= _) && ((c = d), (u = !0)));
        }
      }
      d(c) === a && h(c, n, r) && (!i || f(c, 1) * f(c, 2 - a) > f(i, 1) * f(i, 2 - d(i))) && (i = c);
    }
    return i;
  }
  function v(e, t, n, r) {
    let i = d(e),
      a = 2 - i,
      o = (e.lo[a] + e.hi[a]) / 2,
      s = 0,
      c = 0;
    for (let n of t)
      n.lo[i] < e.hi[i] + l / r &&
        n.hi[i] > e.lo[i] - l / r &&
        n.lo[a] > e.lo[a] &&
        n.hi[a] < e.hi[a] &&
        (n.lo[i] < e.lo[i] || n.hi[i] > e.hi[i]) &&
        n.lo[1] > e.lo[1] + 0.5 / r &&
        n.hi[1] < e.lo[1] + 1.7 / r &&
        ((s += (n.lo[a] + n.hi[a]) / 2 - o), c++);
    if (c && Math.abs(s / c) > 0.12 * f(e, a)) return +(s < 0);
    let u = n.find(
      (t) =>
        t !== e &&
        d(t) === i &&
        Math.abs(t.lo[i] - e.lo[i]) * r < 0.15 &&
        Math.abs(t.lo[1] - e.lo[1]) * r < 0.3 &&
        Math.min(Math.abs(t.lo[a] - e.hi[a]), Math.abs(t.hi[a] - e.lo[a])) * r < 0.06,
    );
    return +(!!u && u.lo[a] < e.lo[a]);
  }
  let y = (e, t) => [...e.lo, ...e.hi, t],
    b = (e, t, n) =>
      e.flatMap((e) =>
        [...m(e).values()].filter((e) =>
          [0, 1, 2].every(
            (r) => e.lo[r] < t.hi[r] + 3.25 / n && e.hi[r] > t.lo[r] - 3.25 / n && f(e, r) < 3.5 / n,
          ),
        ),
      ),
    x = (e, t) =>
      [...m(e.part).values()].some(
        (n) =>
          [0, 1, 2].every((r) => n.lo[r] < e.hi[r] + 0.05 / t && n.hi[r] > e.lo[r] - 0.05 / t) &&
          [1, 2 - d(e)].some((r) => n.hi[r] > e.hi[r] + 0.02 / t || n.lo[r] < e.lo[r] - 0.02 / t),
      ),
    S = (e, t) =>
      e.flatMap((e) =>
        [...m(e).values()].filter((e) => f(e, 1) * t < 0.5 && f(e, 0) * t < 0.4 && f(e, 2) * t < 0.4),
      );
  function C({ parts: e }, t, n) {
    let r = e.filter((e) => e.src.door).flatMap((e) => [...m(e).values()]),
      i = [],
      { cell: C, w, h: T, x0: E, z0: D, full: O } = n,
      k = [-E - C, 0, -D - C],
      A = (e, n, r, i) => {
        let a = [];
        return (a[n] = ((e.lo[n] + e.hi[n]) / 2) * t - k[n] + i), (a[2 - n] = r * t - k[2 - n]), a;
      },
      M = (e, r, i) =>
        j(
          n,
          ...(([e, , t]) => [e, t])(A(e, r, (e.lo[2 - r] + e.hi[2 - r]) / 2, i * ((f(e, r) * t) / 2 + 0.45))),
          e.lo[1] * t,
          0.45,
        ),
      N = (e, t, n, r, i) =>
        [-0.1, 0, 0.1].some((a) => {
          let [o, , s] = A(e, t, n, a),
            c = Math.floor((o - E) / C),
            l = Math.floor((s - D) / C);
          return c >= 0 && l >= 0 && c < w && l < T && O(l * w + c, Math.floor(r / C), Math.ceil(i / C) + 1);
        }),
      P = (e, n) =>
        M(e, n, -1) &&
        M(e, n, 1) &&
        [-1, 1].some((r) => Math.abs(M(e, n, r).y - e.lo[1] * t) < 0.1 + C / 2) &&
        [e.lo[2 - n] - 0.12 / t, e.hi[2 - n] + 0.12 / t].every((r) =>
          N(e, n, r, e.lo[1] * t + 0.8, e.lo[1] * t + 1.2),
        ) &&
        N(e, n, (e.lo[2 - n] + e.hi[2 - n]) / 2, e.hi[1] * t + 0.05, e.hi[1] * t + 0.4),
      F = (e) => {
        let n = d(e),
          r = i.findIndex(
            (r) =>
              d(r) === n &&
              Math.abs(r.lo[n] + r.hi[n] - e.lo[n] - e.hi[n]) * t < 0.3 &&
              [1, 2 - n].every(
                (t) =>
                  Math.min(r.hi[t], e.hi[t]) - Math.max(r.lo[t], e.lo[t]) > 0.7 * Math.min(f(r, t), f(e, t)),
              ),
          );
        if (r < 0) i.push(e);
        else {
          let a = p(i[r], e);
          f(a, n) * t <= o.thick && (i[r] = a);
        }
      },
      I = r.filter((e) => f(e, 1) * t > 1.2);
    for (let e of I) {
      let n =
        (f(e, d(e)) * t > 0.06 && g(e, t, o)) ||
        (h(e, t, o)
          ? e
          : (f(e, 0) * t > 0.5 || f(e, 2) * t > 0.5) && e.area[d(e)] < s * f(e, 1) * f(e, 2 - d(e))
            ? null
            : _(e, r, t));
      n && [-1, 1].some((e) => M(n, d(n), e)) && F(n);
    }
    for (let n of e)
      if (!n.src.door && !/^(glass|rail|led)/.test(n.src.name))
        for (let e of m(n).values()) (h(e, t, a) || (e = g(e, t, a))) && P(e, d(e)) && F(e);
    for (let n of e)
      if (!/^(glass|rail|led)/.test(n.src.name))
        for (let e of m(n).values()) {
          if (
            !h(e, t, { ...u, face: c }) ||
            i.some((n) => [0, 1, 2].every((r) => n.lo[r] < e.hi[r] + l / t && n.hi[r] > e.lo[r] - l / t))
          )
            continue;
          let r = _(e, b([n], e, t), t, u),
            a = r && d(r);
          r &&
            f(r, 1) > 1.1 * f(r, 2 - a) &&
            (n.src.door ? M(r, a, -1) || M(r, a, 1) : r.n > 24 && P(r, a) && !x(e, t)) &&
            F(r);
        }
    let L = i.length ? S(e, t) : [];
    return i.slice(0, 600).map((e) => y(e, v(e, L, i, t)));
  }
  function w({ parts: e }, t, n, r) {
    let i = m(e[n]).get(e[n].sorted.p[r]),
      a = b(e, i, t),
      s = _(i, a, t) ?? g(i, t, o) ?? _(i, a, t, u);
    return s && y(s, v(s, S(e, t), [], t));
  }
  function T({ pos: e, idx: t }, n, r) {
    if (!n?.length) return null;
    let i = 2 / r,
      a = /* @__PURE__ */ new Map(),
      o = new Uint16Array(t.length / 3),
      s = l / r,
      c = 0.03 / r,
      u = !1;
    n.forEach((e, t) => {
      for (let n = Math.floor((e[0] - s) / i); n <= (e[3] + s) / i; n++)
        for (let r = Math.floor((e[2] - s) / i); r <= (e[5] + s) / i; r++) {
          let e = n * 1e5 + r;
          (a.get(e) ?? a.set(e, []).get(e)).push(t);
        }
    });
    for (let r = 0; r < o.length; r++) {
      let l = [t[r * 3] * 3, t[r * 3 + 1] * 3, t[r * 3 + 2] * 3],
        d = a.get(Math.floor(e[l[0]] / i) * 1e5 + Math.floor(e[l[0] + 2] / i));
      if (d)
        for (let t of d) {
          let i = n[t],
            a = i[3] - i[0] < i[5] - i[2] ? 0 : 2,
            d = (t) =>
              l.every((n) => [0, 1, 2].every((r) => e[n + r] >= i[r] - t(r) && e[n + r] <= i[r + 3] + t(r)));
          if (d(() => 1) || d((e) => (e === a ? s : -c))) {
            (o[r] = t + 1), (u = !0);
            break;
          }
        }
    }
    return u ? o : null;
  }
  let E = (e, t) =>
      (e ?? []).map((e) => {
        let n = e[3] - e[0] < e[5] - e[2] ? 0 : 2,
          r = 2 - n,
          i = (e[n] + e[n + 3]) / 2,
          a = [],
          o = [];
        (a[1] = e[1]),
          (o[1] = e[4]),
          (a[n] = o[n] = i),
          (a[r] = e[e[6] ? r + 3 : r]),
          (o[r] = e[e[6] ? r : r + 3]);
        let [s, c, l] = t(a),
          [u, d, f] = t(o),
          p = Math.hypot(u - s, f - l);
        return {
          at: [(s + u) / 2, (l + f) / 2],
          y: c,
          top: d,
          hinge: [s, l],
          along: [(u - s) / p, (f - l) / p],
          wide: p,
        };
      }),
    D = 0.2,
    O = 0.3;
  function k({ parts: e, step: t, size: n, height: r }, i, a, o) {
    let s = i / r,
      [c, l, u] = n.map((e) => e * s),
      d = Math.max(0.1, Math.cbrt((c * l * u) / 24e7));
    if (d > 0.25) return null;
    let f = Math.ceil(c / d) + 3,
      p = Math.ceil(u / d) + 3,
      m = Math.ceil(l / d) + 2,
      h = Math.ceil(m / 32),
      g = new Uint32Array(f * p * h),
      _ = new Uint32Array(f * p * h),
      v = o && new Uint32Array(f * p * h),
      y = (t * s) / d,
      b = 0.7;
    for (let n of e) {
      let { pos: e, idx: r, src: i } = n;
      if (i.door && !v) continue;
      let o = i.door ? null : T(n, a, t * s),
        c = /^(glass|rail)/.test(i.name);
      for (let t = 0; t < r.length; t += 3) {
        let n = i.door || o?.[t / 3];
        if (n && !v) continue;
        let a = r[t] * 3,
          s = r[t + 1] * 3,
          l = r[t + 2] * 3,
          u = (t, n) => Math.hypot(e[t] - e[n], e[t + 1] - e[n + 1], e[t + 2] - e[n + 2]) * y,
          d = u(a, s),
          p = u(s, l),
          m = u(l, a);
        p > d && p >= m ? ([a, s, l, d] = [s, l, a, p]) : m > d && ([a, s, l, d] = [l, a, s, m]);
        let [x, S, C, w, T, E, D, O, k] = [a, s, l].flatMap((t) => [
            e[t] * y + 1,
            e[t + 1] * y,
            e[t + 2] * y + 1,
          ]),
          A = Math.ceil(Math.min(p, m) / b) || 1;
        for (let e = 0; e <= A; e++) {
          let t = e / A,
            r = Math.ceil((d * (1 - t)) / b) || 1,
            i = x + (D - x) * t,
            a = S + (O - S) * t,
            o = C + (k - C) * t,
            s = w + (D - w) * t - i,
            l = T + (O - T) * t - a,
            u = E + (k - E) * t - o;
          for (let e = 0; e <= r; e++) {
            let t = e / r,
              d = (a + l * t) | 0,
              p = (((o + u * t) | 0) * f + ((i + s * t) | 0)) * h + (d >> 5),
              m = 1 << (d & 31);
            n ? (v[p] |= m) : ((g[p] |= m), c || (_[p] |= m));
          }
        }
      }
    }
    let x = (e) => (t, n, r) => {
        for (let i = n; i < r; i++) if (e[t * h + (i >> 5)] & (1 << (i & 31))) return !0;
        return !1;
      },
      S = x(g),
      C = Math.round(1.8 / d),
      w = Math.max(1, Math.round(D / d)),
      E = Math.ceil(0.35 / d),
      k = Math.round(1.5 / d),
      A = new Uint32Array(f * p + 1),
      j = [],
      M = [],
      N = [];
    for (let e = -w; e <= w; e++)
      for (let t = -w; t <= w; t++) Math.hypot(e, t) * d <= Math.max(D, d) && N.push(e * f + t);
    for (let e = 0; e < f * p; e++) {
      A[e] = j.length;
      let t = e % f,
        n = (e / f) | 0;
      if (t < w || n < w || t >= f - w || n >= p - w) continue;
      let r = -1,
        i = (t) => {
          for (let t of N) if (S(e + t, r + E, r + k)) return !1;
          return j.push(r), M.push(t - r), !0;
        };
      for (let t = 0; t < m; t++)
        g[e * h + (t >> 5)] & (1 << (t & 31)) && (r >= 0 && t - r > C && i(t), (r = t));
      r >= 0 && i(r) && (M[M.length - 1] = 0);
    }
    A[f * p] = j.length;
    let P = j.length,
      F = new Uint32Array(P),
      I = new Int32Array(P).fill(-1),
      L = new Uint8Array(P),
      R = Math.round(O / d);
    for (let e = 0; e < f * p; e++) for (let t = A[e]; t < A[e + 1]; t++) F[t] = e;
    for (let e = 0; e < P; e++)
      if (I[e] < 0) {
        let t = [e];
        I[e] = e;
        for (let n of t)
          for (let r of [1, -1, f, -f])
            for (let i = A[F[n] + r]; i < A[F[n] + r + 1]; i++)
              I[i] < 0 && Math.abs(j[i] - j[n]) <= R && ((I[i] = e), t.push(i));
        if (t.length * d * d > 8) for (let e of t) L[e] = 1;
      }
    return {
      cell: d,
      w: f,
      h: p,
      x0: -c / 2 - d,
      z0: -u / 2 - d,
      at: A,
      f: Uint16Array.from(j),
      up: Uint16Array.from(M),
      col: F,
      home: I,
      big: L,
      full: S,
      shut: v ? (...e) => S(...e) || x(v)(...e) : S,
      dark: x(_),
      dull: _,
      words: h,
      L: m,
    };
  }
  function A({ cell: e, w: t, h: n, x0: r, z0: i, dull: a, words: o, L: s }) {
    let c = Math.max(3, Math.ceil(Math.cbrt((t * n * s) / 6e5))),
      l = Math.ceil(t / c),
      u = Math.ceil(s / c),
      d = Math.ceil(n / c),
      f = l * u * d,
      p = new Uint16Array(f),
      m = (e, t, n) => e + l * (t + u * n);
    for (let e = 0; e < n; e++)
      for (let n = 0; n < t; n++)
        for (let r = 0; r < o; r++)
          for (let i = a[(e * t + n) * o + r]; i; i &= i - 1)
            p[m((n / c) | 0, ((r * 32 + 31 - Math.clz32(i & -i)) / c) | 0, (e / c) | 0)]++;
    let h = p.map((e) => +(e >= c * c * c * 0.25)),
      g = new Float32Array(f),
      _ = new Uint8Array(f),
      v = [1, -1, l, -l, l * u, -l * u],
      y = (e, t, n) => !e || !t || !n || e === l - 1 || t === u - 1 || n === d - 1;
    for (let e = 0; e < d; e++)
      for (let t = 0; t < l; t++) {
        let n = !0;
        for (let r = u - 1; r >= 0; r--) {
          let i = m(t, r, e);
          h[i] && (n = !1), (n || (y(t, r, e) && !h[i])) && (g[i] = _[i] = 1);
        }
      }
    for (let e = 0; e < 24; e++)
      for (let t = 0; t < f; t++) {
        let n = e % 2 ? f - 1 - t : t;
        if (h[n] || _[n]) continue;
        let r = 0,
          i = 0;
        for (let e of v) h[n + e] ? i++ : (r += g[n + e]);
        g[n] = r / (6 - 0.94 * i);
      }
    let b = new Uint8Array(f * 2);
    for (let e = 0; e < d; e++)
      for (let t = 0; t < u; t++)
        for (let n = 0; n < l; n++) {
          let r = m(n, t, e),
            i = y(n, t, e),
            a = g[r],
            o = 0;
          if (
            (h[r] &&
              ((a = i ? 0 : Math.min(...v.map((e) => (h[r + e] ? 1 : g[r + e])))),
              v.every((e) => i || h[r + e]) && (a = 0)),
            i)
          )
            o = 27;
          else
            for (let e = -1; e < 2; e++)
              for (let t = -1; t < 2; t++) for (let n = -1; n < 2; n++) o += 1 - h[r + e + t * l + n * l * u];
          (b[r * 2] = Math.min(1, a) * 255), (b[r * 2 + 1] = (o / 27) * 255);
        }
    return { data: b, size: [l, u, d], cell: c * e, at: [r, 0, i] };
  }
  function j({ cell: e, w: t, h: n, x0: r, z0: i, at: a, f: o, home: s, big: c }, l, u, d, f = 0.36, p) {
    let m = Math.floor((l - r) / e),
      h = Math.floor((u - i) / e);
    if (m < 0 || h < 0 || m >= t || h >= n) return null;
    let g = null;
    for (let n = a[h * t + m]; n < a[h * t + m + 1]; n++) {
      let t = (o[n] + 0.5) * e;
      Math.abs(t - d) <= f &&
        (p === void 0 || s[n] === p || c[n]) &&
        (!g || Math.abs(t - d) < Math.abs(g.y - d)) &&
        (g = { y: t, home: s[n] });
    }
    return g;
  }
  let M = ({ cell: e, w: t, h: n }, r, i, a, o, s) => {
    let c = (i % t) + 0.5,
      l = Math.floor(i / t) + 0.5,
      u = -Math.sin(a),
      d = -Math.cos(a);
    for (let i = 1; ; i++) {
      let a = Math.floor(c + u * i),
        f = Math.floor(l + d * i);
      if (a < 0 || f < 0 || a >= t || f >= n) return -i * e;
      if (r(f * t + a, o, s)) return i * e;
    }
  };
  function N(e, t, n) {
    let r = (t) => Math.round(t / e.cell),
      i = Array.from(
        { length: 36 },
        (i, a) => Math.min(7, Math.abs(M(e, e.shut, t, (a * Math.PI) / 18, n + r(0.9), n + r(1.7)))) ** 2,
      ),
      a = null;
    for (let e = 0; e < 36; e++) {
      let t = 0;
      for (let n = -4; n <= 4; n++) t += i[(e + n + 36) % 36];
      (!a || t > a.s) && (a = { s: t, a: (e * Math.PI) / 18 });
    }
    return a;
  }
  function P(e, [, t, n, r, i], a) {
    let o = Math.floor((r * a - e.z0) / e.cell) * e.w + Math.floor((n * a - e.x0) / e.cell),
      s = (n) => Math.floor((t * a + n) / e.cell),
      c = N(e, o, s(0)),
      l = 0;
    for (let t = -4; t <= 4; t++)
      l +=
        Math.max(
          ...[1.2, 1.4, 1.6].map((n) => {
            let r = M(e, e.dark, o, i + (t * Math.PI) / 18, s(n), s(n) + 1);
            return r < 0 ? 7 : Math.min(7, r);
          }),
        ) ** 2;
    return l < 0.06 * c.s ? c.a : i;
  }
  let F = { area: 15, shut: 0.75, cut: 0.28, hall: 0.42, stuff: 0.05 };
  function I(e) {
    let { cell: t, w: n, x0: r, z0: i, at: a, f: o, up: s, col: c, home: l, full: u } = e,
      d = o.length,
      f = Math.round(O / t),
      p = (e) => Math.round(e / t),
      m = p(0.4),
      h = (e) => s[e] && s[e] * t < 7,
      g = (e, t) => {
        let n = Math.max(1, Math.floor(e.length / t));
        return e.filter((e, t) => t % n === 0);
      },
      _ = /* @__PURE__ */ new Uint32Array(65536),
      v = [];
    for (let e = 0; e < d; e++) h(e) && _[o[e]]++;
    for (let e of [..._.keys()].filter((e) => _[e] * t * t > 4).sort((e, t) => _[t] - _[e]))
      v.every((t) => Math.abs(t - e) > p(2.2)) && v.push(e);
    let y = [];
    for (let s of v.sort((e, t) => e - t)) {
      let _ = /* @__PURE__ */ new Map();
      for (let e = 0; e < d; e++)
        h(e) && Math.abs(o[e] - s) <= f && (_.get(l[e]) ?? _.set(l[e], []).get(l[e])).push(e);
      let v = 0,
        b = 0,
        x = null;
      for (let n of _.values()) {
        let r = n.length * t * t;
        if (r < 2) continue;
        let i = g(n, 120).flatMap((t) =>
          Array.from({ length: 16 }, (n, r) => M(e, u, c[t], (r * Math.PI) / 8, o[t] + p(1.2), o[t] + p(2))),
        );
        i.filter((e) => e > 0).length < i.length * F.shut ||
          ((v += r),
          (b += (r * i.reduce((e, t) => e + Math.min(12, Math.abs(t)), 0)) / i.length),
          (!x || n.length > x.length) && (x = n));
      }
      if (v < 4) continue;
      let S = 0;
      {
        let e = /* @__PURE__ */ new Set();
        for (let t of x)
          for (let r of [1, -1, n, -n])
            for (let n = 1; n < p(1); n++) {
              let i = c[t] + r * n;
              if (u(i, o[t] + p(1.2), o[t] + p(2))) break;
              u(i, o[t] + p(0.4), o[t] + p(1.1)) && e.add(i);
            }
        S = (e.size * t * t) / v;
      }
      let C = b / v / Math.sqrt(v),
        w = v >= F.area && (C <= F.cut || (C <= F.hall && S >= F.stuff)),
        T = null;
      for (let t of g(
        x.filter((e) =>
          [
            [m, 0],
            [-m, 0],
            [0, m],
            [0, -m],
          ].every(([t, r]) => {
            let i = c[e] + t + r * n;
            for (let t = a[i]; t < a[i + 1]; t++) if (o[t] === o[e]) return !0;
            return !1;
          }),
        ),
        500,
      )) {
        let n = N(e, c[t], o[t]);
        (!T || n.s > T.s) && (T = { ...n, n: t });
      }
      (T ??= { n: x[x.length >> 1], a: 0 }),
        y.push({
          sure: w,
          area: v,
          cut: C,
          stuff: S,
          spot: [
            (o[T.n] + 0.5) * t,
            r + ((c[T.n] % n) + 0.5) * t,
            i + (Math.floor(c[T.n] / n) + 0.5) * t,
            T.a,
          ],
        });
    }
    return y;
  }
  let L = (e, t, n) =>
      [
        [e, t],
        [t, -e],
        [-e, -t],
        [-t, e],
      ][n % 4],
    R = [0.5, 1.5];
  function z(e, t, n) {
    let r = new Float32Array(e * t),
      i = Math.SQRT2;
    for (let e = 0; e < r.length; e++) r[e] = n(e) ? 0 : 1e6;
    for (let n = 1; n < t - 1; n++)
      for (let t = n * e + 1; t < n * e + e - 1; t++)
        r[t] = Math.min(r[t], r[t - 1] + 1, r[t - e] + 1, r[t - e - 1] + i, r[t - e + 1] + i);
    for (let n = t - 2; n > 0; n--)
      for (let t = n * e + e - 2; t > n * e; t--)
        r[t] = Math.min(r[t], r[t + 1] + 1, r[t + e] + 1, r[t + e + 1] + i, r[t + e - 1] + i);
    return r;
  }
  function ee(e, t) {
    let n = e[0],
      r = e.at(-1),
      i = r[0] - n[0],
      a = r[1] - n[1],
      o = Math.hypot(i, a),
      s = 0,
      c = 0;
    for (let t = 1; t < e.length - 1; t++) {
      let r = e[t][0] - n[0],
        l = e[t][1] - n[1],
        u = o ? Math.abs(i * l - a * r) / o : Math.hypot(r, l);
      u > s && ((s = u), (c = t));
    }
    return s > t ? [...ee(e.slice(0, c + 1), t).slice(0, -1), ...ee(e.slice(c), t)] : [n, r];
  }
  function te(e, t, n) {
    let r = new Uint8Array(e * t),
      i = [],
      a = [
        [0, 0, 0, -1],
        [-1, 0, 0, 0],
        [-1, -1, -1, 0],
        [0, -1, -1, -1],
      ],
      o = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ];
    for (let s = 1; s < t - 1; s++)
      for (let t = 1; t < e - 1; t++) {
        if (!n(s * e + t) || n((s - 1) * e + t) || r[s * e + t]) continue;
        let c = [],
          l = t,
          u = s,
          d = 0;
        do {
          d === 0 && (r[u * e + l] = 1), (l += o[d][0]), (u += o[d][1]);
          let [t, i, s, f] = a[d],
            p = d;
          n((u + f) * e + l + s) ? (d = (d + 3) % 4) : n((u + i) * e + l + t) || (d = (d + 1) % 4),
            d !== p && c.push([l, u]);
        } while (l !== t || u !== s || d !== 0);
        i.push(c);
      }
    return i;
  }
  function ne(e) {
    for (let t of e)
      t.kind =
        t.steps > 5
          ? t.m2 < 40
            ? `lobby`
            : `hall`
          : t.open
            ? `balcony`
            : t.m2 < 2.2 || t.m2 > 100
              ? null
              : t.links > (t.m2 < 20 ? 3 : 5)
                ? `hall`
                : t.m2 < 3
                  ? `wc`
                  : t.m2 < 7.5
                    ? `bath`
                    : `bed`;
    let t = e.filter((e) => e.kind === `bed`),
      n = t.filter((e, t) => !t || e.m2 > 22);
    for (let e of n) e.kind = `salon`;
    for (let e of n) {
      let n = t
        .filter((e) => e.kind === `bed` && e.m2 < 17 && e.glass > 0)
        .sort((t, n) => Math.hypot(t.x - e.x, t.z - e.z) - Math.hypot(n.x - e.x, n.z - e.z))[0];
      n && (n.kind = `kitchen`);
    }
    return e;
  }
  function B({ parts: e, step: t, size: n, height: r }, i, a, o, s, c = [], l = 0, u = 1) {
    let { cell: d, w: f, h: p, x0: m, z0: h, at: g, f: _, up: v, home: y } = a,
      b = (t * i) / r,
      x = Math.round(0.3 / d),
      S = [],
      C = [],
      [w, E, D, O, k] = [0, f, p, 0, 0];
    for (let e = 0; e < _.length; e++)
      v[e] &&
        v[e] * d < 7 &&
        Math.abs((_[e] + 0.5) * d - o) < 1.3 &&
        ((C[_[e]] = (C[_[e]] ?? 0) + 1), C[_[e]] > (C[w] ?? 0) && (w = _[e]));
    for (let e = 0; e < f * p; e++)
      for (let t = g[e]; t < g[e + 1]; t++)
        if (v[t] && v[t] * d < 7 && Math.abs(_[t] - w) <= x) {
          let t = e % f,
            n = (e / f) | 0;
          S.push(t, n),
            (E = Math.min(E, t)),
            (D = Math.min(D, n)),
            (O = Math.max(O, t)),
            (k = Math.max(k, n));
          break;
        }
    if (!S.length) return null;
    let A = /* @__PURE__ */ new Set(),
      j = [];
    for (let e = 0; e < f * p; e++)
      for (let t = g[e]; t < g[e + 1]; t++) Math.abs(_[t] - w) <= x && A.add(y[t]);
    for (let e = 0; e < f * p; e++)
      for (let t = g[e]; t < g[e + 1]; t++) {
        let n = Math.abs(_[t] - w) * d;
        n > 0.5 && n < 1.7 && A.has(y[t]) && j.push(e, _[t]);
      }
    let M = (O - E + 1) * d + 3,
      N = (k - D + 1) * d + 3,
      P = Math.max(0.05, Math.sqrt((M * N) / 15e5)),
      F = m + E * d - 1.5,
      I = h + D * d - 1.5,
      B = Math.ceil(M / P) + 2,
      V = Math.ceil(N / P) + 2,
      H = B * V,
      U = new Uint8Array(H);
    for (let e = 0; e < S.length; e += 2) {
      let [t, n] = [S[e] - E, S[e + 1] - D].map((e) => Math.floor((1.5 + e * d) / P)),
        r = Math.ceil(d / P);
      for (let e = 0; e < r; e++) for (let i = 0; i < r; i++) U[(n + e) * B + t + i] |= 32;
    }
    let [re, ie] = [0.5, 1.2].map((e) => Math.floor(((w + 0.5) * d + e) / b) + 0.5),
      ae = [n[0], n[2]].map((e) => (e * i) / r / 2);
    for (let { pos: t, idx: n, src: r } of e) {
      let e = T({ pos: t, idx: n }, s, b),
        i = r.door ? 4 : /^(glass|rail)/.test(r.name) ? 2 : 1;
      for (let r = 0; r < n.length; r += 3)
        for (let a of [re, ie]) {
          let o = [n[r] * 3, n[r + 1] * 3, n[r + 2] * 3],
            s = t[o[0] + 1] > a,
            c = t[o[1] + 1] > a,
            l = t[o[2] + 1] > a;
          if (s === c && c === l) continue;
          let u = e?.[r / 3],
            d = a === ie ? (u ? 8 : i) : u || i !== 1 ? 0 : 16;
          if (!d) continue;
          let f = [];
          for (let e = 0; e < 3; e++) {
            let n = o[e],
              r = o[(e + 1) % 3],
              i = t[n + 1],
              s = t[r + 1];
            if (i > a != s > a) {
              let e = (a - i) / (s - i);
              f.push(
                ((t[n] + (t[r] - t[n]) * e) * b - ae[0] - F) / P,
                ((t[n + 2] + (t[r + 2] - t[n + 2]) * e) * b - ae[1] - I) / P,
              );
            }
          }
          let [p, m, h, g] = f,
            _ = Math.ceil(Math.max(Math.abs(h - p), Math.abs(g - m)) * 2) || 1;
          for (let e = 0; e <= _; e++) {
            let t = Math.floor(p + ((h - p) * e) / _),
              n = Math.floor(m + ((g - m) * e) / _);
            t > 0 && n > 0 && t < B - 1 && n < V - 1 && (U[n * B + t] |= d);
          }
        }
    }
    let oe = (e) => {
      let t = new Int32Array(H),
        n = [null],
        r = z(B, V, (t) => U[t] & e),
        i = [1, -1, B, -B];
      for (let e = 0; e < H; e++)
        if (!t[e] && r[e] > 1.2) {
          let a = [e];
          t[e] = n.length;
          for (let n of a) for (let o of i) r[n + o] > 1.2 && !t[n + o] && ((t[n + o] = t[e]), a.push(n + o));
          n.push({ n: 0, side: 0, glass: 0, rail: 0, home: 0, core: 0, steps: [], r: 0, at: e, rim: !1 });
        }
      for (let n = B; n < H - B; n++) !t[n] && !(U[n] & e) && (t[n] = -Math.max(...i.map((e) => t[n + e])));
      for (let a = B; a < H - B; a++) {
        if (!t[a]) continue;
        let o = n[(t[a] = Math.abs(t[a]))];
        o.n++,
          U[a] & 32 && o.home++,
          r[a] * P > 0.3 && o.core++,
          r[a] > o.r && ((o.r = r[a]), (o.at = a)),
          (a % B < 2 || a < 2 * B) && (o.rim = !0);
        for (let t of i) U[a + t] & e && (o.side++, U[a + t] & 2 && o.glass++, U[a + t] & 79 || o.rail++);
      }
      return { id: t, all: n };
    };
    for (let e of [1, B])
      for (let t = 2 * e; t < H - 2 * e; t++)
        !(U[t] & 15) &&
          ((U[t - e] & 1 && (U[t + e] | U[t + 2 * e]) & 1) || U[t + e] & U[t - 2 * e] & 1) &&
          (U[t] |= 1);
    {
      let { id: e, all: t } = oe(15);
      for (let n = 0; n < H; n++) {
        let r = t[e[n]];
        r && !r.home && !r.rim && r.r * P * 2 <= 0.5 && (U[n] |= r.glass * 2 > r.side ? 2 : 1);
      }
    }
    for (let [e, t, n, r] of [
      [1, B, B, V],
      [B, 1, V, B],
    ]) {
      let i = new Uint16Array(H).fill(65535),
        a = [],
        o = (e) => !(U[e] & 15);
      for (let s = 1; s < r - 1; s++)
        for (let r = 1; r < n - 1; r++) {
          let c = s * t;
          if (!o(c + r * e)) continue;
          let l = r;
          for (; l < n - 1 && o(c + l * e); ) l++;
          if (r > 1 && l < n - 1) {
            for (let t = r; t < l; t++) i[c + t * e] = l - r;
            a.push([c + r * e, l - r]);
          }
          r = l;
        }
      for (let [n, r] of a) {
        if (r * P < R[0] || r * P > 6) continue;
        let a = n + (r >> 1) * e,
          s = (e) => {
            for (let t = 1; t * P < 0.7; t++) {
              if (!o(a + e * t)) return 0;
              if (i[a + e * t] > r + 0.2 / P) return t;
            }
            return 0;
          },
          c = s(t),
          l = c && s(-t);
        if (!l || (c + l) * P > 0.7 || (c !== l && c !== l + 1)) continue;
        let u = 0;
        for (let i = 0; i < r; i++)
          for (let r = -l; r <= c; r++)
            if (U[n + i * e + r * t] & 16) {
              u++;
              break;
            }
        if (!(u < 0.9 * r && r * P > R[1]))
          for (let t = 0; t < r; t++) U[n + t * e] |= u < 0.9 * r ? 64 : 128;
      }
    }
    let { id: W, all: G } = oe(207),
      se = oe(223),
      ce = (e) => e && !e.rim && e.n * P * P >= 1.2 && e.home > 0.3 * e.core,
      K = G.filter(ce),
      le = se.all.filter((e) => ce(e) && G[W[e.at]]?.rim),
      q = new Uint8Array(H);
    for (let e of K) e.open = e.rail > 0.25 * e.side;
    for (let e of le) e.open = !0;
    for (let e = 0; e < H; e++) (K.includes(G[W[e]]) || le.includes(se.all[se.id[e]])) && (q[e] = 1);
    K.push(...le);
    for (let e of K) e.links = /* @__PURE__ */ new Set();
    for (let e = 0; e < j.length; e += 2) {
      let t = j[e],
        [n, r] = [(t % f) - E, Math.floor(t / f) - D].map((e) => Math.floor((1.5 + (e + 0.5) * d) / P)),
        i = n > 0 && r > 0 && n < B && r < V && G[W[r * B + n]];
      i && (i.steps[j[e + 1]] = (i.steps[j[e + 1]] ?? 0) + 1);
    }
    for (let e = 4 * B; e < H - 4 * B; e++)
      if (U[e] & 76)
        for (let t of [1, B]) {
          let [n, r] = [-t, t].map((t) => {
            for (let n = 1; n < 5; n++) if (W[e + t * n]) return G[W[e + t * n]];
          });
          n && r && n !== r && (n.links?.add(r), r.links?.add(n));
        }
    if (!K.length) return null;
    let J = (e) => {
        let t = Array.from({ length: 36 }, (t, n) => {
            let r = (n * Math.PI) / 18,
              i = (e.at % B) + 0.5,
              a = Math.floor(e.at / B) + 0.5,
              o = 0,
              s;
            do o++, (s = Math.floor(a - Math.cos(r) * o) * B + Math.floor(i - Math.sin(r) * o));
            while (o * P < 7 && !(U[s] & 79));
            return (o * P) ** 2 * (U[s] & 2 ? 2 : U[s] & 12 ? 0.4 : 1);
          }),
          n = t.map((e, n) => {
            let r = 0;
            for (let e = -4; e <= 4; e++) r += t[(n + e + 36) % 36];
            return r;
          });
        return (n.indexOf(Math.max(...n)) * Math.PI) / 18;
      },
      Y = z(B, V, (e) => q[e]),
      ue = z(B, V, (e) => q[e] || (U[e] & 32 && Y[e] * P < 3)),
      X = [1e9, 1e9, -1e9, -1e9],
      de = (e) =>
        te(B, V, (t) => U[t] & e && ue[t] * P < 0.7)
          .filter((e) => {
            let t =
              Math.max(
                ...[0, 1].map((t) => Math.max(...e.map((e) => e[t])) - Math.min(...e.map((e) => e[t]))),
              ) * P;
            return t >= 1 || (t >= 0.25 && Y[e[0][1] * B + e[0][0]] * P < 0.7);
          })
          .map((e) => {
            let t = ee([...e, e[0]], 0.9)
              .slice(0, -1)
              .map(([e, t]) => L((F + e * P) * u, (I + t * P) * u, l));
            for (let [e, n] of t)
              X = [Math.min(X[0], e), Math.min(X[1], n), Math.max(X[2], e), Math.max(X[3], n)];
            return `M${t.map((e) => e.map((e) => +e.toFixed(2)).join(` `)).join(`L`)}Z`;
          })
          .join(``),
      et = { wall: de(1), glass: de(2), leaf: de(4) },
      tt = (e, t) => {
        let [n, r] = L(e / u, t / u, 4 - l),
          i = Math.floor((n - F) / P),
          a = Math.floor((r - I) / P);
        return i > 0 && a > 0 && i < B && a < V && !(U[a * B + i] & 15);
      },
      Z = c
        .filter((e) => Math.abs(e.y / u - w * d) < 0.6)
        .map(({ hinge: [e, t], along: [n, r], wide: i }) => {
          let a = (a) => {
              let o = 0;
              for (let s of [0.25, 0.5, 0.75, 1])
                for (let c of [0.25, 0.5, 0.75, 1])
                  o += tt(e + (n * s - r * a * c) * i, t + (r * s + n * a * c) * i);
              return o;
            },
            o = a(1) >= a(-1) ? 1 : -1,
            s = (...e) => e.map((e) => +e.toFixed(2)).join(` `);
          return `M${s(e, t)}L${s(e - r * o * i, t + n * o * i)}A${s(i, i)} 0 0 ${o > 0 ? 0 : 1} ${s(e + n * i, t + r * i)}`;
        })
        .join(``);
    return {
      box: [X[0] - 0.3, X[1] - 0.3, X[2] - X[0] + 0.6, X[3] - X[1] + 0.6],
      ...et,
      arc: Z,
      rooms: ne(
        K.map((e) => ({
          m2: (e.n + e.side / 2) * P * P,
          open: e.open,
          links: [...e.links].filter((e) => e.n * P * P > 2).length,
          steps: e.steps.filter((e) => e * d * d > 0.05).length,
          glass: e.glass * P,
          x: F + ((e.at % B) + 0.5) * P,
          z: I + (Math.floor(e.at / B) + 0.5) * P,
          r: e.r * P,
          yaw: J(e),
        })).sort((e, t) => t.m2 - e.m2),
      ).map((e) => [e.kind, e.m2, e.x / i, e.z / i, e.r / i, e.yaw]),
    };
  }
  /*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.4
*/
  var V = Uint8Array,
    H = Uint16Array,
    U = Int32Array,
    re = new V([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0,
    ]),
    ie = new V([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    ae = new V([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    oe = function (e, t) {
      for (var n = new H(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
      for (var i = new U(n[30]), r = 1; r < 30; ++r)
        for (var a = n[r]; a < n[r + 1]; ++a) i[a] = ((a - n[r]) << 5) | r;
      return { b: n, r: i };
    },
    W = oe(re, 2),
    G = W.b,
    se = W.r;
  (G[28] = 258), (se[258] = 28);
  var ce = oe(ie, 0),
    K = ce.b;
  ce.r;
  for (var le = new H(32768), q = 0; q < 32768; ++q) {
    var J = ((q & 43690) >> 1) | ((q & 21845) << 1);
    (J = ((J & 52428) >> 2) | ((J & 13107) << 2)),
      (J = ((J & 61680) >> 4) | ((J & 3855) << 4)),
      (le[q] = (((J & 65280) >> 8) | ((J & 255) << 8)) >> 1);
  }
  for (
    var Y = function (e, t, n) {
        for (var r = e.length, i = 0, a = new H(t); i < r; ++i) e[i] && ++a[e[i] - 1];
        var o = new H(t);
        for (i = 1; i < t; ++i) o[i] = (o[i - 1] + a[i - 1]) << 1;
        var s;
        if (n) {
          s = new H(1 << t);
          var c = 15 - t;
          for (i = 0; i < r; ++i)
            if (e[i])
              for (
                var l = (i << 4) | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | ((1 << u) - 1);
                d <= f;
                ++d
              )
                s[le[d] >> c] = l;
        } else for (s = new H(r), i = 0; i < r; ++i) e[i] && (s[i] = le[o[e[i] - 1]++] >> (15 - e[i]));
        return s;
      },
      ue = new V(288),
      q = 0;
    q < 144;
    ++q
  )
    ue[q] = 8;
  for (var q = 144; q < 256; ++q) ue[q] = 9;
  for (var q = 256; q < 280; ++q) ue[q] = 7;
  for (var q = 280; q < 288; ++q) ue[q] = 8;
  for (var X = new V(32), q = 0; q < 32; ++q) X[q] = 5;
  var de = /*#__PURE__*/ Y(ue, 9, 1),
    et = /*#__PURE__*/ Y(X, 5, 1),
    tt = function (e) {
      for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
      return t;
    },
    Z = function (e, t, n) {
      var r = (t / 8) | 0;
      return ((e[r] | (e[r + 1] << 8)) >> (t & 7)) & n;
    },
    nt = function (e, t) {
      var n = (t / 8) | 0;
      return (e[n] | (e[n + 1] << 8) | (e[n + 2] << 16)) >> (t & 7);
    },
    rt = function (e) {
      return ((e + 7) / 8) | 0;
    },
    it = function (e, t, n) {
      return (
        (t == null || t < 0) && (t = 0),
        (n == null || n > e.length) && (n = e.length),
        new V(e.subarray(t, n))
      );
    },
    at = [
      `unexpected EOF`,
      `invalid block type`,
      `invalid length/literal`,
      `invalid distance`,
      `stream finished`,
      `no stream handler`,
      ,
      `no callback`,
      `invalid UTF-8 data`,
      `invalid extra field`,
      `date not in range 1980-2099`,
      `filename too long`,
      `stream finishing`,
      `invalid zip data`,
      `comment too long`,
    ],
    Q = function (e, t, n) {
      var r = Error(t || at[e]);
      if (((r.code = e), Error.captureStackTrace && Error.captureStackTrace(r, Q), !n)) throw r;
      return r;
    },
    ot = function (e, t, n, r) {
      var i = e.length,
        a = r ? r.length : 0,
        o = i * 8,
        s = !n,
        c = t.i,
        l = s || c != 2,
        u = t.f || 0,
        d = t.p || 0,
        f = t.b || 0,
        p = t.l,
        m = t.d,
        h = t.m,
        g = t.n;
      if (!i || (u && !p)) return s ? new V(0) : n.subarray(0, t.b || 0);
      s && (n = new V(i * 3));
      var _ = function (e) {
        var t = n.length;
        if (e > t) {
          var r = new V(Math.max(t * 2, e));
          r.set(n), (n = r);
        }
      };
      do {
        if (!p) {
          u = Z(e, d, 1);
          var v = Z(e, d + 1, 3);
          if (((d += 3), !v)) {
            var y = rt(d) + 4,
              b = e[y - 4] | (e[y - 3] << 8),
              x = y + b;
            if (x > i) {
              c && Q(0);
              break;
            }
            l && _(f + b),
              n.set(e.subarray(y, Math.min(x, y + n.length - f)), f),
              (t.b = f += b),
              (t.p = d = x * 8),
              (t.f = u);
            continue;
          }
          if (v == 1) (p = de), (m = et), (h = 9), (g = 5);
          else if (v == 2) {
            var S = Z(e, d, 31) + 257,
              C = Z(e, d + 10, 15) + 4,
              w = S + Z(e, d + 5, 31) + 1;
            d += 14;
            for (var T = new V(w), E = new V(19), D = 0; D < C; ++D) E[ae[D]] = Z(e, d + D * 3, 7);
            d += C * 3;
            for (var O = tt(E), k = (1 << O) - 1, A = Y(E, O, 1), D = 0; D < w; ) {
              var j = A[Z(e, d, k)];
              d += j & 15;
              var y = j >> 4;
              if (y < 16) T[D++] = y;
              else {
                var M = 0,
                  N = 0;
                for (
                  y == 16
                    ? ((N = 3 + Z(e, d, 3)), (d += 2), (M = T[D - 1]))
                    : y == 17
                      ? ((N = 3 + Z(e, d, 7)), (d += 3))
                      : y == 18 && ((N = 11 + Z(e, d, 127)), (d += 7));
                  N--;

                )
                  T[D++] = M;
              }
            }
            var P = T.subarray(0, S),
              F = T.subarray(S);
            (h = tt(P)), (g = tt(F)), (p = Y(P, h, 1)), (m = Y(F, g, 1));
          } else Q(1);
          if (d > o) {
            c && Q(0);
            break;
          }
        }
        l && _(f + 131072);
        for (var I = (1 << h) - 1, L = (1 << g) - 1, R = d; ; R = d) {
          var M = p[nt(e, d) & I],
            z = M >> 4;
          if ((d += M & 15) > o) {
            c && Q(0);
            break;
          }
          if ((M || Q(2), z < 256)) n[f++] = z;
          else if (z == 256) {
            (R = d), (p = null);
            break;
          } else {
            var ee = z - 254;
            if (z > 264) {
              var D = z - 257,
                te = re[D];
              (ee = Z(e, d, (1 << te) - 1) + G[D]), (d += te);
            }
            var ne = m[nt(e, d) & L],
              B = ne >> 4;
            ne || Q(3), (d += ne & 15);
            var F = K[B];
            if (B > 3) {
              var te = ie[B];
              (F += nt(e, d) & ((1 << te) - 1)), (d += te);
            }
            if (d > o) {
              c && Q(0);
              break;
            }
            l && _(f + 131072);
            var H = f + ee;
            if (f < F) {
              var U = a - F,
                oe = Math.min(F, H);
              for (U + f < 0 && Q(3); f < oe; ++f) n[f] = r[U + f];
            }
            for (; f < H; ++f) n[f] = n[f - F];
          }
        }
        (t.l = p), (t.p = R), (t.b = f), (t.f = u), p && ((u = 1), (t.m = h), (t.d = m), (t.n = g));
      } while (!u && (l || f < n.length));
      return f != n.length && s ? it(n, 0, f) : n.subarray(0, f);
    },
    st = /*#__PURE__*/ new V(0),
    ct = function (e) {
      (e[0] != 31 || e[1] != 139 || e[2] != 8) && Q(6, `invalid gzip data`);
      var t = e[3],
        n = 10;
      t & 4 && (n += (e[10] | (e[11] << 8)) + 2);
      for (var r = ((t >> 3) & 1) + ((t >> 4) & 1); r > 0; r -= !e[n++]);
      return n + (t & 2);
    },
    lt = function (e) {
      var t = e.length;
      return (e[t - 4] | (e[t - 3] << 8) | (e[t - 2] << 16) | (e[t - 1] << 24)) >>> 0;
    };
  function ut(e, t) {
    var n = ct(e),
      r = e.length - n - 8,
      i = lt(e);
    return (
      (r < 0 || i > r * 1032) && Q(6, `invalid gzip data`),
      ot(e.subarray(n, -8), { i: 2 }, (t && t.out) || new V(i), t && t.dictionary)
    );
  }
  var dt = typeof TextDecoder < `u` && /*#__PURE__*/ new TextDecoder();
  try {
    dt.decode(st, { stream: !0 });
  } catch {}
  function en(e) {
    let t = ut(e),
      n = new DataView(t.buffer, t.byteOffset).getUint32(0, !0),
      r = JSON.parse(new TextDecoder().decode(t.subarray(4, 4 + n))),
      i = 4 + n,
      a = (e, n) => {
        let r = n * e.BYTES_PER_ELEMENT,
          a = new e(t.slice(i, i + r).buffer);
        return (i += r), a;
      },
      o = (e, t) => {
        for (let n = t; n < e.length; n++) e[n] += e[n - t];
        return e;
      },
      s = r.parts.map((e) => {
        let t = o(a(Uint16Array, e.points * 3), 3),
          n = a(Int32Array, e.corners),
          r = 0;
        for (let e = 0; e < n.length; e++) (n[e] = r - n[e]), n[e] === r && r++;
        return {
          ...e,
          pos: t,
          idx: n,
          uv: e.uv && o(a(Uint16Array, e.points * 2), 2),
          col: e.col && a(Uint8Array, e.points * 3),
        };
      });
    return {
      ...r,
      parts: s,
      images: r.images.map(({ type: e, size: t }) => ({ type: e, bytes: a(Uint8Array, t) })),
    };
  }
  let tn = ({ step: e, size: t, height: n }, { height: r, turn: i }) => {
      let a = r / n;
      return (n, r, o) => {
        let s = (n * e - t[0] / 2) * a,
          c = r * e * a,
          l = (o * e - t[2] / 2) * a;
        return i === 0 ? [s, c, l] : i === 1 ? [l, c, -s] : i === 2 ? [-s, c, -l] : [-l, c, s];
      };
    },
    nn = (e, t) => {
      let n = tn(e, t);
      return E(t.doors, (e) => n(...e));
    };
  function rn(e, t, n, r) {
    let i = T(e, n, r);
    if (!i) return null;
    let a = new Float32Array(t ? t.from.length * 3 : e.idx.length);
    for (let e = 0; e < a.length; e++) {
      let n = Math.floor(e / 3);
      a[e] = i[t ? t.from[n] : n];
    }
    return a;
  }
  function an({ parts: e, step: t, size: n, height: a, images: o, look: s }, c) {
    let l = c.height / a,
      u = c.turn,
      d = c.height,
      f = Math.min(c.floors, 16),
      p = d / f,
      m = [...Array.from({ length: f + 1 }, (e, t) => t * p), d + 0.01],
      h = f + 0.5,
      g = [n[0] / 2, n[2] / 2].map((e) => e * l);
    u % 2 && g.reverse();
    let { cut: _ = [] } = c,
      v = a / t / d,
      y = (_ === !0 || _.length > 0) && r({ parts: e, step: t, size: n, height: a }, c.floors, v),
      b = tn({ step: t, size: n, height: a }, c),
      x = null;
    return {
      y: m,
      last: h,
      meshes: e.map((e, n) => {
        let { pos: r, idx: a, uv: o, col: s, uvAt: u, src: m, img: g } = e,
          S = (_ === !0 || _.includes(n)) && i(e, y, v),
          C = S ? S.from.length * 3 : a.length,
          w = {
            position: new Float32Array(C * 3),
            normal: new Float32Array(C * 3),
            aC: new Float32Array(C * 3),
            aT: new Float32Array(C * 4),
            index: new Uint32Array(C).map((e, t) => t),
            ...(o && { uv: new Float32Array(C * 2) }),
            ...(s && { color: new Float32Array(C * 3) }),
          },
          T = rn(e, S, c.doors, t * l),
          E = 0;
        for (let e = 0; e < C; e += 3) {
          let t = S ? S.from[e / 3] * 3 : e,
            n = S && S.share.get(e / 3),
            i = (e, t) => (n ? n[e][0] * t(0) + n[e][1] * t(1) + n[e][2] * t(2) : t(e)),
            c = [0, 1, 2].map((e) => {
              let n = a[t + e] * 3;
              return b(r[n], r[n + 1], r[n + 2]);
            }),
            l = c[1].map((e, t) => e - c[0][t]),
            d = c[2].map((e, t) => e - c[0][t]),
            m = [l[1] * d[2] - l[2] * d[1], l[2] * d[0] - l[0] * d[2], l[0] * d[1] - l[1] * d[0]],
            g = Math.hypot(...m) || 1,
            _ = [0, 1, 2].map((e) => [0, 1, 2].map((t) => i(e, (e) => c[e][t]))),
            v = [0, 1, 2].map((e) => (_[0][e] + _[1][e] + _[2][e]) / 3);
          (S && S.from[e / 3 - 1] === S.from[e / 3]) || (E += g * (1 - Math.abs(m[1] / g)));
          let y = Math.min(f - 1, Math.max(0, Math.floor(v[1] / p))),
            x = ((y + Math.min(1, Math.max(0, v[1] / p - y)) * 0.5) / h) * (1 - 0.07);
          for (let n = 0; n < 3; n++) {
            let r = e + n,
              c = (e) => a[t + e];
            if (
              (w.position.set(_[n], r * 3),
              w.normal.set([m[0] / g, m[1] / g, m[2] / g], r * 3),
              w.aC.set(v, r * 3),
              (w.aT[r * 4] = x),
              (w.aT[r * 4 + 1] = y),
              o)
            )
              for (let e = 0; e < 2; e++) w.uv[r * 2 + e] = u[e] + i(n, (t) => o[c(t) * 2 + e]) * u[2];
            if (s) for (let e = 0; e < 3; e++) w.color[r * 3 + e] = i(n, (t) => (s[c(t) * 3 + e] / 255) ** 2);
          }
        }
        return (
          !/^(glass|rail|led)/.test(m.name) &&
            g === void 0 &&
            E > (x?.area ?? 0) &&
            (x = { area: E, color: m.color }),
          {
            src: {
              ...m,
              even: d / c.floors,
              more: { side: m.side, vertexColors: !!s, ...(m.cut && { alphaTest: 0.5 }) },
            },
            img: g,
            ...(S && { piece: { ...S, share: null } }),
            ...w,
            ...(T && { aD: T }),
          }
        );
      }),
      half: g,
      images: o,
      look: s,
      tall: a,
      doors: nn({ step: t, size: n, height: a }, c),
      wall: x?.color ?? `#d8cfbf`,
    };
  }
  let $ = {};
  onmessage = ({ data: { n: e, key: t, bytes: n, project: r, walk: i, at: a } }) => {
    try {
      $.key !== t && ($ = { key: t, model: en(n) });
      let { model: o } = $,
        s = (o.step * r.height) / o.height;
      if (i === `leaf`) {
        postMessage({ n: e, out: w(o, o.step, ...a) ?? w(o, s, ...a) });
        return;
      }
      if (i === `plan`) {
        let t = $.g ?? k(o, r.height, r.doors);
        if (!t) {
          postMessage({ n: e, out: null });
          return;
        }
        let n = r.height / o.height,
          i = r.doors ?? $.doors,
          s = r.enter[a][1],
          c = nn(o, { ...r, doors: i }),
          l = { ...t, cell: t.cell / n, x0: t.x0 / n, z0: t.z0 / n };
        postMessage({
          n: e,
          out:
            B(o, o.height, l, s * o.height, i, c, r.turn, n) ??
            (Math.abs(n - 1) > 0.02 ? B(o, r.height, t, s * r.height, i, c, r.turn) : null),
        });
        return;
      }
      if (i) {
        let t = i === `find`,
          n = k(o, r.height, r.doors, t),
          { doors: a } = r;
        if (n && (!a || (i === `find` && !a.length))) {
          let e = Math.abs(r.height / o.height - 1) > 0.02 && k(o, o.height);
          (a = e ? C(o, o.step, e) : []),
            a.length || (a = C(o, s, n)),
            a.length && (n = k(o, r.height, a, t));
        }
        if (!n) {
          postMessage({ n: e, out: null });
          return;
        }
        let { cell: c, w: l, h: u, x0: d, z0: f, at: p, f: m, up: h, home: g, big: _ } = n,
          v = {
            cell: c,
            w: l,
            h: u,
            x0: d,
            z0: f,
            at: p,
            f: m,
            home: g,
            big: _,
            faces: Object.fromEntries((r.enter ?? []).map((e) => [e, P(n, e, r.height)])),
          };
        ($.g = { cell: c, w: l, h: u, x0: d, z0: f, at: p, f: m, up: h, home: g }),
          ($.doors = a),
          i !== `doors` && (v.day = A(n)),
          i === `find`
            ? Object.assign(v, {
                levels: I(n),
                doors: a,
                leaf: a?.length
                  ? a.map((e) => e[4] - e[1]).sort((e, t) => e - t)[a.length >> 1] * o.step
                  : null,
              })
            : (i !== `doors` && r.doors) ||
              (($.pieces ??= an(o, r).meshes.map((e) => e.piece)),
              (v.hung = {
                tags: o.parts.map((e, t) => rn(e, $.pieces[t], a, s)),
                doors: nn(o, { ...r, doors: a }),
              })),
          postMessage({ n: e, out: v });
        return;
      }
      let c = an(o, r);
      ($.pieces = c.meshes.map((e) => e.piece)),
        postMessage(
          { n: e, out: c },
          c.meshes.flatMap(({ src: e, img: t, piece: n, ...r }) => Object.values(r).map((e) => e.buffer)),
        );
    } catch (t) {
      postMessage({ n: e, error: String(t) });
    }
  };
})();
