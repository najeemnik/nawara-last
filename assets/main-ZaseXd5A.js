const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/World-DKT6vSUj.js",
      "assets/src-DiA8kKUS.js",
      "assets/src-DhjMpJjr.css",
      "assets/three.module-CCLKIUXw.js",
      "assets/prep-Dcd9Zats.js",
      "assets/glide-BsPISDPa.js",
      "assets/stuff-DfcyN_ng.js",
      "assets/Viewer-DIfeNEUi.js",
    ]),
) => i.map((i) => d[i]);
import {
  $ as e,
  D as t,
  H as n,
  J as r,
  K as i,
  O as a,
  Q as o,
  T as s,
  U as c,
  V as l,
  X as u,
  Y as d,
  _ as f,
  at as p,
  b as m,
  ct as h,
  dt as g,
  et as _,
  f as v,
  ft as y,
  g as b,
  gt as x,
  it as S,
  lt as C,
  nt as w,
  ot as T,
  pt as E,
  q as D,
  rt as O,
  s as k,
  st as A,
  t as j,
  tt as ee,
  ut as te,
  w as M,
  z as ne,
} from "./src-DiA8kKUS.js";
import { t as re } from "./prep-Dcd9Zats.js";
var N = x(E(), 1),
  ie = y(),
  ae = x(g(), 1);
function oe(e) {
  if (e === void 0) throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  return e;
}
function se(e, t) {
  (e.prototype = Object.create(t.prototype)), (e.prototype.constructor = e), (e.__proto__ = t);
}
var ce = { autoSleep: 120, force3D: `auto`, nullTargetWarn: 1, units: { lineHeight: `` } },
  P = { duration: 0.5, overwrite: !1, delay: 0 },
  le,
  F,
  I,
  L = 1e8,
  R = 1 / L,
  ue = Math.PI * 2,
  z = ue / 4,
  de = 0,
  fe = Math.sqrt,
  pe = Math.cos,
  me = Math.sin,
  B = function (e) {
    return typeof e == `string`;
  },
  he = function (e) {
    return typeof e == `function`;
  },
  ge = function (e) {
    return typeof e == `number`;
  },
  _e = function (e) {
    return e === void 0;
  },
  V = function (e) {
    return typeof e == `object`;
  },
  H = function (e) {
    return e !== !1;
  },
  et = function () {
    return typeof window < `u`;
  },
  U = function (e) {
    return he(e) || B(e);
  },
  tt = (typeof ArrayBuffer == `function` && ArrayBuffer.isView) || function () {},
  nt = Array.isArray,
  rt = /random\([^)]+\)/g,
  it = /,\s*/g,
  at = /(?:-?\.?\d|\.)+/gi,
  ot = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  st = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  ct = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  lt = /[+-]=-?[.\d]+/,
  ut = /[^,'"\[\]\s]+/gi,
  W = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  G,
  dt,
  ft,
  pt,
  mt = {},
  ht = {},
  gt,
  _t = function (e) {
    return (ht = mr(e, mt)) && hu;
  },
  en = function (e, t) {
    return console.warn(`Invalid property`, e, `set to`, t, `Missing plugin? gsap.registerPlugin()`);
  },
  tn = function (e, t) {
    return !t && console.warn(e);
  },
  nn = function (e, t) {
    return (e && (mt[e] = t) && ht && (ht[e] = t)) || mt;
  },
  rn = function () {
    return 0;
  },
  an = { suppressEvents: !0, isStart: !0, kill: !1 },
  on = { suppressEvents: !0, kill: !1 },
  sn = { suppressEvents: !0 },
  cn = {},
  ln = [],
  un = {},
  dn,
  fn = {},
  pn = {},
  mn = 30,
  hn = [],
  gn = ``,
  _n = function (e) {
    var t = e[0],
      n,
      r;
    if ((V(t) || he(t) || (e = [e]), !(n = (t._gsap || {}).harness))) {
      for (r = hn.length; r-- && !hn[r].targetTest(t); );
      n = hn[r];
    }
    for (r = e.length; r--; ) (e[r] && (e[r]._gsap || (e[r]._gsap = new sc(e[r], n)))) || e.splice(r, 1);
    return e;
  },
  er = function (e) {
    return e._gsap || _n(ha(e))[0]._gsap;
  },
  tr = function (e, t, n) {
    return (n = e[t]) && he(n) ? e[t]() : (_e(n) && e.getAttribute && e.getAttribute(t)) || n;
  },
  nr = function (e, t) {
    return (e = e.split(`,`)).forEach(t) || e;
  },
  rr = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  ir = function (e) {
    return Math.round(e * 1e7) / 1e7 || 0;
  },
  ar = function (e, t) {
    var n = t.charAt(0),
      r = parseFloat(t.substr(2));
    return (e = parseFloat(e)), n === `+` ? e + r : n === `-` ? e - r : n === `*` ? e * r : e / r;
  },
  or = function (e, t) {
    for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n; );
    return r < n;
  },
  sr = function () {
    var e = ln.length,
      t = ln.slice(0),
      n,
      r;
    for (un = {}, ln.length = 0, n = 0; n < e; n++)
      (r = t[n]) && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
  },
  cr = function (e) {
    return !!(e._initted || e._startAt || e.add);
  },
  lr = function (e, t, n, r) {
    ln.length && !F && sr(), e.render(t, n, r || !!(F && t < 0 && cr(e))), ln.length && !F && sr();
  },
  ur = function (e) {
    var t = parseFloat(e);
    return (t || t === 0) && (e + ``).match(ut).length < 2 ? t : B(e) ? e.trim() : e;
  },
  dr = function (e) {
    return e;
  },
  fr = function (e, t) {
    for (var n in t) n in e || (e[n] = t[n]);
    return e;
  },
  pr = function (e) {
    return function (t, n) {
      for (var r in n) r in t || (r === `duration` && e) || r === `ease` || (t[r] = n[r]);
    };
  },
  mr = function (e, t) {
    for (var n in t) e[n] = t[n];
    return e;
  },
  hr = function e(t, n) {
    for (var r in n)
      r !== `__proto__` &&
        r !== `constructor` &&
        r !== `prototype` &&
        (t[r] = V(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
    return t;
  },
  gr = function (e, t) {
    var n = {},
      r;
    for (r in e) r in t || (n[r] = e[r]);
    return n;
  },
  _r = function (e) {
    var t = e.parent || G,
      n = e.keyframes ? pr(nt(e.keyframes)) : fr;
    if (H(e.inherit)) for (; t; ) n(e, t.vars.defaults), (t = t.parent || t._dp);
    return e;
  },
  ei = function (e, t) {
    for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n]; );
    return n < 0;
  },
  ti = function (e, t, n, r, i) {
    n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
    var a = e[r],
      o;
    if (i) for (o = t[i]; a && a[i] > o; ) a = a._prev;
    return (
      a ? ((t._next = a._next), (a._next = t)) : ((t._next = e[n]), (e[n] = t)),
      t._next ? (t._next._prev = t) : (e[r] = t),
      (t._prev = a),
      (t.parent = t._dp = e),
      t
    );
  },
  ni = function (e, t, n, r) {
    n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
    var i = t._prev,
      a = t._next;
    i ? (i._next = a) : e[n] === t && (e[n] = a),
      a ? (a._prev = i) : e[r] === t && (e[r] = i),
      (t._next = t._prev = t.parent = null);
  },
  ri = function (e, t) {
    e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), (e._act = 0);
  },
  ii = function (e, t) {
    if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n; ) (n._dirty = 1), (n = n.parent);
    return e;
  },
  ai = function (e) {
    for (var t = e.parent; t && t.parent; ) (t._dirty = 1), t.totalDuration(), (t = t.parent);
    return e;
  },
  oi = function (e, t, n, r) {
    return (
      e._startAt &&
      (F
        ? e._startAt.revert(on)
        : (e.vars.immediateRender && !e.vars.autoRevert) || e._startAt.render(t, !0, r))
    );
  },
  si = function e(t) {
    return !t || (t._ts && e(t.parent));
  },
  ci = function (e) {
    return e._repeat ? li(e._tTime, (e = e.duration() + e._rDelay)) * e : 0;
  },
  li = function (e, t) {
    var n = Math.floor((e = ir(e / t)));
    return e && n === e ? n - 1 : n;
  },
  ui = function (e, t) {
    return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
  },
  di = function (e) {
    return (e._end = ir(e._start + (e._tDur / Math.abs(e._ts || e._rts || R) || 0)));
  },
  fi = function (e, t) {
    var n = e._dp;
    return (
      n &&
        n.smoothChildTiming &&
        e._ts &&
        ((e._start = ir(
          n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts),
        )),
        di(e),
        n._dirty || ii(n, e)),
      e
    );
  },
  pi = function (e, t) {
    var n;
    if (
      ((t._time || (!t._dur && t._initted) || (t._start < e._time && (t._dur || !t.add))) &&
        ((n = ui(e.rawTime(), t)), !t._dur || la(0, t.totalDuration(), n) - t._tTime > R) &&
        t.render(n, !0),
      ii(e, t)._dp && e._initted && e._time >= e._dur && e._ts)
    ) {
      if (e._dur < e.duration()) for (n = e; n._dp; ) n.rawTime() >= 0 && n.totalTime(n._tTime), (n = n._dp);
      e._zTime = -R;
    }
  },
  mi = function (e, t, n, r) {
    return (
      t.parent && ri(t),
      (t._start = ir(
        (ge(n)
          ? n
          : !n && ea(t) && (!e._last || e._last._start >= e._time)
            ? e._last
              ? e._last._start
              : e._time
            : n || e !== G
              ? oa(e, n, t)
              : e._time) + t._delay,
      )),
      (t._end = ir(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0))),
      ti(e, t, `_first`, `_last`, e._sort ? `_start` : 0),
      ea(t) || (e._recent = t),
      r || pi(e, t),
      e._ts < 0 && fi(e, e._tTime),
      e
    );
  },
  hi = function (e, t) {
    return (mt.ScrollTrigger || en(`scrollTrigger`, t)) && mt.ScrollTrigger.create(t, e);
  },
  gi = function (e, t, n, r, i) {
    if ((gc(e, t, i), !e._initted)) return 1;
    if (!n && e._pt && !F && ((e._dur && e.vars.lazy !== !1) || (!e._dur && e.vars.lazy)) && dn !== fs.frame)
      return ln.push(e), (e._lazy = [i, r]), 1;
  },
  _i = function e(t) {
    var n = t.parent;
    return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
  },
  ea = function (e) {
    var t = e.data;
    return t === `isFromStart` || t === `isStart`;
  },
  ta = function (e, t, n, r) {
    var i = e.ratio,
      a =
        t < 0 ||
        (!t && ((!e._start && _i(e) && (e._initted || !ea(e))) || ((e._ts < 0 || e._dp._ts < 0) && !ea(e))))
          ? 0
          : 1,
      o = e._rDelay,
      s = 0,
      c,
      l,
      u;
    if (
      (o &&
        e._repeat &&
        ((s = la(0, e._tDur, t)),
        (l = li(s, o)),
        e._yoyo && l & 1 && (a = 1 - a),
        l !== li(e._tTime, o) && ((i = 1 - a), e.vars.repeatRefresh && e._initted && e.invalidate())),
      a !== i || F || r || e._zTime === R || (!t && e._zTime))
    ) {
      if (!e._initted && gi(e, t, r, n, s)) return;
      for (
        u = e._zTime,
          e._zTime = t || (n ? R : 0),
          n ||= t && !u,
          e.ratio = a,
          e._from && (a = 1 - a),
          e._time = 0,
          e._tTime = s,
          c = e._pt;
        c;

      )
        c.r(a, c.d), (c = c._next);
      t < 0 && oi(e, t, n, !0),
        e._onUpdate && !n && ho(e, `onUpdate`),
        s && e._repeat && !n && e.parent && ho(e, `onRepeat`),
        (t >= e._tDur || t < 0) &&
          e.ratio === a &&
          (a && ri(e, 1),
          !n && !F && (ho(e, a ? `onComplete` : `onReverseComplete`, !0), e._prom && e._prom()));
    } else e._zTime ||= t;
  },
  na = function (e, t, n) {
    var r;
    if (n > t)
      for (r = e._first; r && r._start <= n; ) {
        if (r.data === `isPause` && r._start > t) return r;
        r = r._next;
      }
    else
      for (r = e._last; r && r._start >= n; ) {
        if (r.data === `isPause` && r._start < t) return r;
        r = r._prev;
      }
  },
  ra = function (e, t, n, r) {
    var i = e._repeat,
      a = ir(t) || 0,
      o = e._tTime / e._tDur;
    return (
      o && !r && (e._time *= a / e._dur),
      (e._dur = a),
      (e._tDur = i ? (i < 0 ? 1e10 : ir(a * (i + 1) + e._rDelay * i)) : a),
      o > 0 && !r && fi(e, (e._tTime = e._tDur * o)),
      e.parent && di(e),
      n || ii(e.parent, e),
      e
    );
  },
  ia = function (e) {
    return e instanceof lc ? ii(e) : ra(e, e._dur);
  },
  aa = { _start: 0, endTime: rn, totalDuration: rn },
  oa = function e(t, n, r) {
    var i = t.labels,
      a = t._recent || aa,
      o = t.duration() >= L ? a.endTime(!1) : t._dur,
      s,
      c,
      l;
    return B(n) && (isNaN(n) || n in i)
      ? ((c = n.charAt(0)),
        (l = n.substr(-1) === `%`),
        (s = n.indexOf(`=`)),
        c === `<` || c === `>`
          ? (s >= 0 && (n = n.replace(/=/, ``)),
            (c === `<` ? a._start : a.endTime(a._repeat >= 0)) +
              (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1))
          : s < 0
            ? (n in i || (i[n] = o), i[n])
            : ((c = parseFloat(n.charAt(s - 1) + n.substr(s + 1))),
              l && r && (c = (c / 100) * (nt(r) ? r[0] : r).totalDuration()),
              s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c))
      : n == null
        ? o
        : +n;
  },
  sa = function (e, t, n) {
    var r = ge(t[1]),
      i = (r ? 2 : 1) + (e < 2 ? 0 : 1),
      a = t[i],
      o,
      s;
    if ((r && (a.duration = t[1]), (a.parent = n), e)) {
      for (o = a, s = n; s && !(`immediateRender` in o); )
        (o = s.vars.defaults || {}), (s = H(s.vars.inherit) && s.parent);
      (a.immediateRender = H(o.immediateRender)), e < 2 ? (a.runBackwards = 1) : (a.startAt = t[i - 1]);
    }
    return new al(t[0], a, t[i + 1]);
  },
  ca = function (e, t) {
    return e || e === 0 ? t(e) : t;
  },
  la = function (e, t, n) {
    return n < e ? e : n > t ? t : n;
  },
  ua = function (e, t) {
    return !B(e) || !(t = W.exec(e)) ? `` : t[1];
  },
  da = function (e, t, n) {
    return ca(n, function (n) {
      return la(e, t, n);
    });
  },
  fa = [].slice,
  pa = function (e, t) {
    return (
      e &&
      V(e) &&
      `length` in e &&
      ((!t && !e.length) || (e.length - 1 in e && V(e[0]))) &&
      !e.nodeType &&
      e !== dt
    );
  },
  ma = function (e, t, n) {
    return (
      n === void 0 && (n = []),
      e.forEach(function (e) {
        var r;
        return (B(e) && !t) || pa(e, 1) ? (r = n).push.apply(r, ha(e)) : n.push(e);
      }) || n
    );
  },
  ha = function (e, t, n) {
    return I && !t && I.selector
      ? I.selector(e)
      : B(e) && !n && (ft || !ps())
        ? fa.call((t || pt).querySelectorAll(e), 0)
        : nt(e)
          ? ma(e, n)
          : pa(e)
            ? fa.call(e, 0)
            : e
              ? [e]
              : [];
  },
  ga = function (e) {
    return (
      (e = ha(e)[0] || tn(`Invalid scope`) || {}),
      function (t) {
        var n = e.current || e.nativeElement || e;
        return ha(t, n.querySelectorAll ? n : n === e ? tn(`Invalid scope`) || pt.createElement(`div`) : e);
      }
    );
  },
  _a = function (e) {
    return e.sort(function () {
      return 0.5 - Math.random();
    });
  },
  eo = function (e) {
    if (he(e)) return e;
    var t = V(e) ? e : { each: e },
      n = nc(t.ease),
      r = t.from || 0,
      i = parseFloat(t.base) || 0,
      a = {},
      o = r > 0 && r < 1,
      s = isNaN(r) || o,
      c = t.axis,
      l = r,
      u = r;
    return (
      B(r) ? (l = u = { center: 0.5, edges: 0.5, end: 1 }[r] || 0) : !o && s && ((l = r[0]), (u = r[1])),
      function (e, o, d) {
        var f = (d || t).length,
          p = a[f],
          m,
          h,
          g,
          _,
          v,
          y,
          b,
          x,
          S;
        if (!p) {
          if (!(S = t.grid === `auto` ? 0 : (t.grid || [1, L])[1])) {
            for (b = -L; b < (b = d[S++].getBoundingClientRect().left) && S < f; );
            S < f && S--;
          }
          for (
            p = a[f] = [],
              m = s ? Math.min(S, f) * l - 0.5 : r % S,
              h = S === L ? 0 : s ? (f * u) / S - 0.5 : (r / S) | 0,
              b = 0,
              x = L,
              y = 0;
            y < f;
            y++
          )
            (g = (y % S) - m),
              (_ = h - ((y / S) | 0)),
              (p[y] = v = c ? Math.abs(c === `y` ? _ : g) : fe(g * g + _ * _)),
              v > b && (b = v),
              v < x && (x = v);
          r === `random` && _a(p),
            (p.max = b - x),
            (p.min = x),
            (p.v = f =
              (parseFloat(t.amount) ||
                parseFloat(t.each) * (S > f ? f - 1 : c ? (c === `y` ? f / S : S) : Math.max(S, f / S)) ||
                0) * (r === `edges` ? -1 : 1)),
            (p.b = f < 0 ? i - f : i),
            (p.u = ua(t.amount || t.each) || 0),
            (n = n && f < 0 ? tc(n) : n);
        }
        return (f = (p[e] - p.min) / p.max || 0), ir(p.b + (n ? n(f) : f) * p.v) + p.u;
      }
    );
  },
  to = function (e) {
    var t = 10 ** ((e + ``).split(`.`)[1] || ``).length;
    return function (n) {
      var r = ir(Math.round(parseFloat(n) / e) * e * t);
      return (r - (r % 1)) / t + (ge(n) ? 0 : ua(n));
    };
  },
  no = function (e, t) {
    var n = nt(e),
      r,
      i;
    return (
      !n &&
        V(e) &&
        ((r = n = e.radius || L),
        e.values ? ((e = ha(e.values)), (i = !ge(e[0])) && (r *= r)) : (e = to(e.increment))),
      ca(
        t,
        n
          ? he(e)
            ? function (t) {
                return (i = e(t)), Math.abs(i - t) <= r ? i : t;
              }
            : function (t) {
                for (
                  var n = parseFloat(i ? t.x : t),
                    a = parseFloat(i ? t.y : 0),
                    o = L,
                    s = 0,
                    c = e.length,
                    l,
                    u;
                  c--;

                )
                  i ? ((l = e[c].x - n), (u = e[c].y - a), (l = l * l + u * u)) : (l = Math.abs(e[c] - n)),
                    l < o && ((o = l), (s = c));
                return (s = !r || o <= r ? e[s] : t), i || s === t || ge(t) ? s : s + ua(t);
              }
          : to(e),
      )
    );
  },
  ro = function (e, t, n, r) {
    return ca(nt(e) ? !t : n === !0 ? !!(n = 0) : !r, function () {
      return nt(e)
        ? e[~~(Math.random() * e.length)]
        : (n ||= 1e-5) &&
            (r = n < 1 ? 10 ** ((n + ``).length - 2) : 1) &&
            Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * 0.99)) / n) * n * r) / r;
    });
  },
  io = function () {
    var e = [...arguments];
    return function (t) {
      return e.reduce(function (e, t) {
        return t(e);
      }, t);
    };
  },
  ao = function (e, t) {
    return function (n) {
      return e(parseFloat(n)) + (t || ua(n));
    };
  },
  oo = function (e, t, n) {
    return fo(e, t, 0, 1, n);
  },
  so = function (e, t, n) {
    return ca(n, function (n) {
      return e[~~t(n)];
    });
  },
  co = function e(t, n, r) {
    var i = n - t;
    return nt(t)
      ? so(t, e(0, t.length), n)
      : ca(r, function (e) {
          return ((i + ((e - t) % i)) % i) + t;
        });
  },
  lo = function e(t, n, r) {
    var i = n - t,
      a = i * 2;
    return nt(t)
      ? so(t, e(0, t.length - 1), n)
      : ca(r, function (e) {
          return (e = (a + ((e - t) % a)) % a || 0), t + (e > i ? a - e : e);
        });
  },
  uo = function (e) {
    return e.replace(rt, function (e) {
      var t = e.indexOf(`[`) + 1,
        n = e.substring(t || 7, t ? e.indexOf(`]`) : e.length - 1).split(it);
      return ro(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
    });
  },
  fo = function (e, t, n, r, i) {
    var a = t - e,
      o = r - n;
    return ca(i, function (t) {
      return n + (((t - e) / a) * o || 0);
    });
  },
  po = function e(t, n, r, i) {
    var a = isNaN(t + n)
      ? 0
      : function (e) {
          return (1 - e) * t + e * n;
        };
    if (!a) {
      var o = B(t),
        s = {},
        c,
        l,
        u,
        d,
        f;
      if ((r === !0 && (i = 1) && (r = null), o)) (t = { p: t }), (n = { p: n });
      else if (nt(t) && !nt(n)) {
        for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
        d--,
          (a = function (e) {
            e *= d;
            var t = Math.min(f, ~~e);
            return u[t](e - t);
          }),
          (r = n);
      } else i || (t = mr(nt(t) ? [] : {}, t));
      if (!u) {
        for (c in n) dc.call(s, t, c, `get`, n[c]);
        a = function (e) {
          return ml(e, s) || (o ? t.p : t);
        };
      }
    }
    return ca(r, a);
  },
  mo = function (e, t, n) {
    var r = e.labels,
      i = L,
      a,
      o,
      s;
    for (a in r) (o = r[a] - t) < 0 == !!n && o && i > (o = Math.abs(o)) && ((s = a), (i = o));
    return s;
  },
  ho = function (e, t, n) {
    var r = e.vars,
      i = r[t],
      a = I,
      o = e._ctx,
      s,
      c,
      l;
    if (i)
      return (
        (s = r[t + `Params`]),
        (c = r.callbackScope || e),
        n && ln.length && sr(),
        o && (I = o),
        (l = s ? i.apply(c, s) : i.call(c)),
        (I = a),
        l
      );
  },
  go = function (e) {
    return ri(e), e.scrollTrigger && e.scrollTrigger.kill(!!F), e.progress() < 1 && ho(e, `onInterrupt`), e;
  },
  _o,
  es = [],
  ts = function (e) {
    if (e) {
      if (((e = (!e.name && e.default) || e), et() || e.headless)) {
        var t = e.name,
          n = he(e),
          r =
            t && !n && e.init
              ? function () {
                  this._props = [];
                }
              : e,
          i = { init: rn, render: ml, add: dc, kill: gl, modifier: hl, rawVars: 0 },
          a = { targetTest: 0, get: 0, getSetter: ul, aliases: {}, register: 0 };
        if ((ps(), e !== r)) {
          if (fn[t]) return;
          fr(r, fr(gr(e, i), a)),
            mr(r.prototype, mr(i, gr(e, a))),
            (fn[(r.prop = t)] = r),
            e.targetTest && (hn.push(r), (cn[t] = 1)),
            (t = (t === `css` ? `CSS` : t.charAt(0).toUpperCase() + t.substr(1)) + `Plugin`);
        }
        nn(t, r), e.register && e.register(hu, r, tu);
      } else es.push(e);
    }
  },
  ns = 255,
  rs = {
    aqua: [0, ns, ns],
    lime: [0, ns, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, ns],
    navy: [0, 0, 128],
    white: [ns, ns, ns],
    olive: [128, 128, 0],
    yellow: [ns, ns, 0],
    orange: [ns, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [ns, 0, 0],
    pink: [ns, 192, 203],
    cyan: [0, ns, ns],
    transparent: [ns, ns, ns, 0],
  },
  is = function (e, t, n) {
    return (
      (((e += e < 0 ? 1 : e > 1 ? -1 : 0) * 6 < 1
        ? t + (n - t) * e * 6
        : e < 0.5
          ? n
          : e * 3 < 2
            ? t + (n - t) * (2 / 3 - e) * 6
            : t) *
        ns +
        0.5) |
      0
    );
  },
  as = function (e, t, n) {
    var r = e ? (ge(e) ? [e >> 16, (e >> 8) & ns, e & ns] : 0) : rs.black,
      i,
      a,
      o,
      s,
      c,
      l,
      u,
      d,
      f,
      p;
    if (!r) {
      if ((e.substr(-1) === `,` && (e = e.substr(0, e.length - 1)), rs[e])) r = rs[e];
      else if (e.charAt(0) === `#`) {
        if (
          (e.length < 6 &&
            ((i = e.charAt(1)),
            (a = e.charAt(2)),
            (o = e.charAt(3)),
            (e = `#` + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : ``))),
          e.length === 9)
        )
          return (
            (r = parseInt(e.substr(1, 6), 16)),
            [r >> 16, (r >> 8) & ns, r & ns, parseInt(e.substr(7), 16) / 255]
          );
        (e = parseInt(e.substr(1), 16)), (r = [e >> 16, (e >> 8) & ns, e & ns]);
      } else if (e.substr(0, 3) === `hsl`) {
        if (((r = p = e.match(at)), !t))
          (s = (r[0] % 360) / 360),
            (c = r[1] / 100),
            (l = r[2] / 100),
            (a = l <= 0.5 ? l * (c + 1) : l + c - l * c),
            (i = l * 2 - a),
            r.length > 3 && (r[3] *= 1),
            (r[0] = is(s + 1 / 3, i, a)),
            (r[1] = is(s, i, a)),
            (r[2] = is(s - 1 / 3, i, a));
        else if (~e.indexOf(`=`)) return (r = e.match(ot)), n && r.length < 4 && (r[3] = 1), r;
      } else r = e.match(at) || rs.transparent;
      r = r.map(Number);
    }
    return (
      t &&
        !p &&
        ((i = r[0] / ns),
        (a = r[1] / ns),
        (o = r[2] / ns),
        (u = Math.max(i, a, o)),
        (d = Math.min(i, a, o)),
        (l = (u + d) / 2),
        u === d
          ? (s = c = 0)
          : ((f = u - d),
            (c = l > 0.5 ? f / (2 - u - d) : f / (u + d)),
            (s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4),
            (s *= 60)),
        (r[0] = ~~(s + 0.5)),
        (r[1] = ~~(c * 100 + 0.5)),
        (r[2] = ~~(l * 100 + 0.5))),
      n && r.length < 4 && (r[3] = 1),
      r
    );
  },
  os = function (e) {
    var t = [],
      n = [],
      r = -1;
    return (
      e.split(cs).forEach(function (e) {
        var i = e.match(st) || [];
        t.push.apply(t, i), n.push((r += i.length + 1));
      }),
      (t.c = n),
      t
    );
  },
  ss = function (e, t, n) {
    var r = ``,
      i = (e + r).match(cs),
      a = t ? `hsla(` : `rgba(`,
      o = 0,
      s,
      c,
      l,
      u;
    if (!i) return e;
    if (
      ((i = i.map(function (e) {
        return (
          (e = as(e, t, 1)) && a + (t ? e[0] + `,` + e[1] + `%,` + e[2] + `%,` + e[3] : e.join(`,`)) + `)`
        );
      })),
      n && ((l = os(e)), (s = n.c).join(r) !== l.c.join(r)))
    )
      for (c = e.replace(cs, `1`).split(st), u = c.length - 1; o < u; o++)
        r += c[o] + (~s.indexOf(o) ? i.shift() || a + `0,0,0,0)` : (l.length ? l : i.length ? i : n).shift());
    if (!c) for (c = e.split(cs), u = c.length - 1; o < u; o++) r += c[o] + i[o];
    return r + c[u];
  },
  cs = (function () {
    var e = `(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,
      t;
    for (t in rs) e += `|` + t + `\\b`;
    return RegExp(e + `)`, `gi`);
  })(),
  ls = /hsl[a]?\(/,
  us = function (e) {
    var t = e.join(` `),
      n;
    if (((cs.lastIndex = 0), cs.test(t)))
      return (n = ls.test(t)), (e[1] = ss(e[1], n)), (e[0] = ss(e[0], n, os(e[1]))), !0;
  },
  ds,
  fs = (function () {
    var e = Date.now,
      t = 500,
      n = 33,
      r = e(),
      i = r,
      a = 1e3 / 240,
      o = a,
      s = [],
      c,
      l,
      u,
      d,
      f,
      p,
      m = function u(m) {
        var h = e() - i,
          g = m === !0,
          _,
          v,
          y,
          b;
        if (
          ((h > t || h < 0) && (r += h - n),
          (i += h),
          (y = i - r),
          ((_ = y - o) > 0 || g) &&
            ((b = ++d.frame),
            (f = y - d.time * 1e3),
            (d.time = y /= 1e3),
            (o += _ + (_ >= a ? 0 : a - _)),
            (v = 1)),
          g || (c = l(u)),
          v)
        )
          for (p = 0; p < s.length; p++) s[p](y, f, b, m);
      };
    return (d = {
      time: 0,
      frame: 0,
      tick: function () {
        m(!0);
      },
      deltaRatio: function (e) {
        return f / (1e3 / (e || 60));
      },
      wake: function () {
        gt &&
          (!ft &&
            et() &&
            ((dt = ft = window),
            (pt = dt.document || {}),
            (mt.gsap = hu),
            (dt.gsapVersions || (dt.gsapVersions = [])).push(hu.version),
            _t(ht || dt.GreenSockGlobals || (!dt.gsap && dt) || {}),
            es.forEach(ts)),
          (u = typeof requestAnimationFrame < `u` && requestAnimationFrame),
          c && d.sleep(),
          (l =
            u ||
            function (e) {
              return setTimeout(e, (o - d.time * 1e3 + 1) | 0);
            }),
          (ds = 1),
          m(2));
      },
      sleep: function () {
        (u ? cancelAnimationFrame : clearTimeout)(c), (ds = 0), (l = rn);
      },
      lagSmoothing: function (e, r) {
        (t = e || 1 / 0), (n = Math.min(r || 33, t));
      },
      fps: function (e) {
        (a = 1e3 / (e || 240)), (o = d.time * 1e3 + a);
      },
      add: function (e, t, n) {
        var r = t
          ? function (t, n, i, a) {
              e(t, n, i, a), d.remove(r);
            }
          : e;
        return d.remove(e), s[n ? `unshift` : `push`](r), ps(), r;
      },
      remove: function (e, t) {
        ~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
      },
      _listeners: s,
    });
  })(),
  ps = function () {
    return !ds && fs.wake();
  },
  K = {},
  ms = /^[\d.\-M][\d.\-,\s]/,
  hs = /["']/g,
  gs = function (e) {
    for (
      var t = {}, n = e.substr(1, e.length - 3).split(`:`), r = n[0], i = 1, a = n.length, o, s, c;
      i < a;
      i++
    )
      (s = n[i]),
        (o = i === a - 1 ? s.length : s.lastIndexOf(`,`)),
        (c = s.substr(0, o)),
        (t[r] = isNaN(c) ? c.replace(hs, ``).trim() : +c),
        (r = s.substr(o + 1).trim());
    return t;
  },
  _s = function (e) {
    var t = e.indexOf(`(`) + 1,
      n = e.indexOf(`)`),
      r = e.indexOf(`(`, t);
    return e.substring(t, ~r && r < n ? e.indexOf(`)`, n + 1) : n);
  },
  ec = function (e) {
    var t = (e + ``).split(`(`),
      n = K[t[0]];
    return n && t.length > 1 && n.config
      ? n.config.apply(null, ~e.indexOf(`{`) ? [gs(t[1])] : _s(e).split(`,`).map(ur))
      : K._CE && ms.test(e)
        ? K._CE(``, e)
        : n;
  },
  tc = function (e) {
    return function (t) {
      return 1 - e(1 - t);
    };
  },
  nc = function (e, t) {
    return (e && (he(e) ? e : K[e] || ec(e))) || t;
  },
  rc = function (e, t, n, r) {
    n === void 0 &&
      (n = function (e) {
        return 1 - t(1 - e);
      }),
      r === void 0 &&
        (r = function (e) {
          return e < 0.5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2;
        });
    var i = { easeIn: t, easeOut: n, easeInOut: r },
      a;
    return (
      nr(e, function (e) {
        for (var t in ((K[e] = mt[e] = i), (K[(a = e.toLowerCase())] = n), i))
          K[a + (t === `easeIn` ? `.in` : t === `easeOut` ? `.out` : `.inOut`)] = K[e + `.` + t] = i[t];
      }),
      i
    );
  },
  ic = function (e) {
    return function (t) {
      return t < 0.5 ? (1 - e(1 - t * 2)) / 2 : 0.5 + e((t - 0.5) * 2) / 2;
    };
  },
  ac = function e(t, n, r) {
    var i = n >= 1 ? n : 1,
      a = (r || (t ? 0.3 : 0.45)) / (n < 1 ? n : 1),
      o = (a / ue) * (Math.asin(1 / i) || 0),
      s = function (e) {
        return e === 1 ? 1 : i * 2 ** (-10 * e) * me((e - o) * a) + 1;
      },
      c =
        t === `out`
          ? s
          : t === `in`
            ? function (e) {
                return 1 - s(1 - e);
              }
            : ic(s);
    return (
      (a = ue / a),
      (c.config = function (n, r) {
        return e(t, n, r);
      }),
      c
    );
  },
  oc = function e(t, n) {
    n === void 0 && (n = 1.70158);
    var r = function (e) {
        return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
      },
      i =
        t === `out`
          ? r
          : t === `in`
            ? function (e) {
                return 1 - r(1 - e);
              }
            : ic(r);
    return (
      (i.config = function (n) {
        return e(t, n);
      }),
      i
    );
  };
nr(`Linear,Quad,Cubic,Quart,Quint,Strong`, function (e, t) {
  var n = t < 5 ? t + 1 : t;
  rc(
    e + `,Power` + (n - 1),
    t
      ? function (e) {
          return e ** +n;
        }
      : function (e) {
          return e;
        },
    function (e) {
      return 1 - (1 - e) ** n;
    },
    function (e) {
      return e < 0.5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
    },
  );
}),
  (K.Linear.easeNone = K.none = K.Linear.easeIn),
  rc(`Elastic`, ac(`in`), ac(`out`), ac()),
  (function (e, t) {
    var n = 1 / t,
      r = 2 * n,
      i = 2.5 * n,
      a = function (a) {
        return a < n
          ? e * a * a
          : a < r
            ? e * (a - 1.5 / t) ** 2 + 0.75
            : a < i
              ? e * (a -= 2.25 / t) * a + 0.9375
              : e * (a - 2.625 / t) ** 2 + 0.984375;
      };
    rc(
      `Bounce`,
      function (e) {
        return 1 - a(1 - e);
      },
      a,
    );
  })(7.5625, 2.75),
  rc(`Expo`, function (e) {
    return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
  }),
  rc(`Circ`, function (e) {
    return -(fe(1 - e * e) - 1);
  }),
  rc(`Sine`, function (e) {
    return e === 1 ? 1 : -pe(e * z) + 1;
  }),
  rc(`Back`, oc(`in`), oc(`out`), oc()),
  (K.SteppedEase =
    K.steps =
    mt.SteppedEase =
      {
        config: function (e, t) {
          e === void 0 && (e = 1);
          var n = 1 / e,
            r = e + +!t,
            i = +!!t,
            a = 1 - R;
          return function (e) {
            return (((r * la(0, a, e)) | 0) + i) * n;
          };
        },
      }),
  (P.ease = K[`quad.out`]),
  nr(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`, function (e) {
    return (gn += e + `,` + e + `Params,`);
  });
var sc = function (e, t) {
    (this.id = de++),
      (e._gsap = this),
      (this.target = e),
      (this.harness = t),
      (this.get = t ? t.get : tr),
      (this.set = t ? t.getSetter : ul);
  },
  cc = (function () {
    function e(e) {
      (this.vars = e),
        (this._delay = +e.delay || 0),
        (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) &&
          ((this._rDelay = e.repeatDelay || 0), (this._yoyo = !!e.yoyo || !!e.yoyoEase)),
        (this._ts = 1),
        ra(this, +e.duration, 1, 1),
        (this.data = e.data),
        I && ((this._ctx = I), I.data.push(this)),
        ds || fs.wake();
    }
    var t = e.prototype;
    return (
      (t.delay = function (e) {
        return e || e === 0
          ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay),
            (this._delay = e),
            this)
          : this._delay;
      }),
      (t.duration = function (e) {
        return arguments.length
          ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e)
          : this.totalDuration() && this._dur;
      }),
      (t.totalDuration = function (e) {
        return arguments.length
          ? ((this._dirty = 0),
            ra(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1)))
          : this._tDur;
      }),
      (t.totalTime = function (e, t) {
        if ((ps(), !arguments.length)) return this._tTime;
        var n = this._dp;
        if (n && n.smoothChildTiming && this._ts) {
          for (fi(this, e), !n._dp || n.parent || pi(n, this); n && n.parent; )
            n.parent._time !==
              n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) &&
              n.totalTime(n._tTime, !0),
              (n = n.parent);
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && e < this._tDur) || (this._ts < 0 && e > 0) || (!this._tDur && !e)) &&
            mi(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== e ||
            (!this._dur && !t) ||
            (this._initted && Math.abs(this._zTime) === R) ||
            (!this._initted && this._dur && e) ||
            (!e && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = e), lr(this, e, t)),
          this
        );
      }),
      (t.time = function (e, t) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), e + ci(this)) % (this._dur + this._rDelay) ||
                (e ? this._dur : 0),
              t,
            )
          : this._time;
      }),
      (t.totalProgress = function (e, t) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * e, t)
          : this.totalDuration()
            ? Math.min(1, this._tTime / this._tDur)
            : this.rawTime() >= 0 && this._initted
              ? 1
              : 0;
      }),
      (t.progress = function (e, t) {
        return arguments.length
          ? this.totalTime(
              this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + ci(this),
              t,
            )
          : this.duration()
            ? Math.min(1, this._time / this._dur)
            : +(this.rawTime() > 0);
      }),
      (t.iteration = function (e, t) {
        var n = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (e - 1) * n, t)
          : this._repeat
            ? li(this._tTime, n) + 1
            : 1;
      }),
      (t.timeScale = function (e, t) {
        if (!arguments.length) return this._rts === -R ? 0 : this._rts;
        if (this._rts === e) return this;
        var n = this.parent && this._ts ? ui(this.parent._time, this) : this._tTime,
          r = this._rts < 0;
        (this._rts = +e || 0), (this._ts = this._ps || e === -R ? 0 : this._rts);
        var i = this.totalDuration();
        return (
          (r !== this._rts < 0 || (n > 0 && n < i)) &&
            this.totalTime(la(-Math.abs(this._delay), i, n), t !== !1),
          di(this),
          ai(this)
        );
      }),
      (t.paused = function (e) {
        if (!arguments.length) return this._ps;
        if (this._ps !== e) {
          if (((this._ps = e), e))
            (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime())), (this._ts = this._act = 0);
          else {
            ps(), (this._ts = this._rts);
            var t =
                this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime,
              n = this.progress() === 1 && Math.abs(this._zTime) !== R,
              r;
            if (n)
              for (this._tTime -= R, r = this._first; r; ) {
                if (!r._dur && r._zTime < 0 && r._ts && r._start <= t + R) {
                  n = !1;
                  break;
                }
                r = r._next;
              }
            this.totalTime(t, n);
          }
        }
        return this;
      }),
      (t.startTime = function (e) {
        if (arguments.length) {
          this._start = ir(e);
          var t = this.parent || this._dp;
          return t && (t._sort || !this.parent) && mi(t, this, this._start - this._delay), this;
        }
        return this._start;
      }),
      (t.endTime = function (e) {
        return this._start + (H(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
      }),
      (t.rawTime = function (e) {
        var t = this.parent || this._dp;
        return t
          ? e && (!this._ts || (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
              ? ui(t.rawTime(e), this)
              : this._tTime
          : this._tTime;
      }),
      (t.revert = function (e) {
        e === void 0 && (e = sn);
        var t = F;
        return (
          (F = e),
          cr(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-0.01, e.suppressEvents)),
          this.data !== `nested` && e.kill !== !1 && this.kill(),
          (F = t),
          this
        );
      }),
      (t.globalTime = function (e) {
        for (var t = this, n = arguments.length ? e : t.rawTime(); t; )
          (n = t._start + n / (Math.abs(t._ts) || 1)), (t = t._dp);
        return !this.parent && this._sat ? this._sat.globalTime(e) : n;
      }),
      (t.repeat = function (e) {
        return arguments.length
          ? ((this._repeat = e === 1 / 0 ? -2 : e), ia(this))
          : this._repeat === -2
            ? 1 / 0
            : this._repeat;
      }),
      (t.repeatDelay = function (e) {
        if (arguments.length) {
          var t = this._time;
          return (this._rDelay = e), ia(this), t ? this.time(t) : this;
        }
        return this._rDelay;
      }),
      (t.yoyo = function (e) {
        return arguments.length ? ((this._yoyo = e), this) : this._yoyo;
      }),
      (t.seek = function (e, t) {
        return this.totalTime(oa(this, e), H(t));
      }),
      (t.restart = function (e, t) {
        return this.play().totalTime(e ? -this._delay : 0, H(t)), this._dur || (this._zTime = -R), this;
      }),
      (t.play = function (e, t) {
        return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
      }),
      (t.reverse = function (e, t) {
        return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
      }),
      (t.pause = function (e, t) {
        return e != null && this.seek(e, t), this.paused(!0);
      }),
      (t.resume = function () {
        return this.paused(!1);
      }),
      (t.reversed = function (e) {
        return arguments.length
          ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -R : 0)), this)
          : this._rts < 0;
      }),
      (t.invalidate = function () {
        return (this._initted = this._act = 0), (this._zTime = -R), this;
      }),
      (t.isActive = function () {
        var e = this.parent || this._dp,
          t = this._start,
          n;
        return !!(
          !e ||
          (this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - R)
        );
      }),
      (t.eventCallback = function (e, t, n) {
        var r = this.vars;
        return arguments.length > 1
          ? (t
              ? ((r[e] = t), n && (r[e + `Params`] = n), e === `onUpdate` && (this._onUpdate = t))
              : delete r[e],
            this)
          : r[e];
      }),
      (t.then = function (e) {
        var t = this,
          n = t._prom;
        return new Promise(function (r) {
          var i = he(e) ? e : dr,
            a = function () {
              var e = t.then;
              (t.then = null),
                n && n(),
                he(i) && (i = i(t)) && (i.then || i === t) && (t.then = e),
                r(i),
                (t.then = e);
            };
          (t._initted && t.totalProgress() === 1 && t._ts >= 0) || (!t._tTime && t._ts < 0)
            ? a()
            : (t._prom = a);
        });
      }),
      (t.kill = function () {
        go(this);
      }),
      e
    );
  })();
fr(cc.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -R,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var lc = (function (e) {
  se(t, e);
  function t(t, n) {
    var r;
    return (
      t === void 0 && (t = {}),
      (r = e.call(this, t) || this),
      (r.labels = {}),
      (r.smoothChildTiming = !!t.smoothChildTiming),
      (r.autoRemoveChildren = !!t.autoRemoveChildren),
      (r._sort = H(t.sortChildren)),
      G && mi(t.parent || G, oe(r), n),
      t.reversed && r.reverse(),
      t.paused && r.paused(!0),
      t.scrollTrigger && hi(oe(r), t.scrollTrigger),
      r
    );
  }
  var n = t.prototype;
  return (
    (n.to = function (e, t, n) {
      return sa(0, arguments, this), this;
    }),
    (n.from = function (e, t, n) {
      return sa(1, arguments, this), this;
    }),
    (n.fromTo = function (e, t, n, r) {
      return sa(2, arguments, this), this;
    }),
    (n.set = function (e, t, n) {
      return (
        (t.duration = 0),
        (t.parent = this),
        _r(t).repeatDelay || (t.repeat = 0),
        (t.immediateRender = !!t.immediateRender),
        new al(e, t, oa(this, n), 1),
        this
      );
    }),
    (n.call = function (e, t, n) {
      return mi(this, al.delayedCall(0, e, t), n);
    }),
    (n.staggerTo = function (e, t, n, r, i, a, o) {
      return (
        (n.duration = t),
        (n.stagger = n.stagger || r),
        (n.onComplete = a),
        (n.onCompleteParams = o),
        (n.parent = this),
        new al(e, n, oa(this, i)),
        this
      );
    }),
    (n.staggerFrom = function (e, t, n, r, i, a, o) {
      return (
        (n.runBackwards = 1),
        (_r(n).immediateRender = H(n.immediateRender)),
        this.staggerTo(e, t, n, r, i, a, o)
      );
    }),
    (n.staggerFromTo = function (e, t, n, r, i, a, o, s) {
      return (
        (r.startAt = n), (_r(r).immediateRender = H(r.immediateRender)), this.staggerTo(e, t, r, i, a, o, s)
      );
    }),
    (n.render = function (e, t, n) {
      var r = this._time,
        i = this._dirty ? this.totalDuration() : this._tDur,
        a = this._dur,
        o = e <= 0 ? 0 : ir(e),
        s = this._zTime < 0 != e < 0 && (this._initted || !a),
        c,
        l,
        u,
        d,
        f,
        p,
        m,
        h,
        g,
        _,
        v,
        y;
      if ((this !== G && o > i && e >= 0 && (o = i), o !== this._tTime || n || s)) {
        if (
          (r !== this._time && a && ((o += this._time - r), (e += this._time - r)),
          (c = o),
          (g = this._start),
          (h = this._ts),
          (p = !h),
          s && (a || (r = this._zTime), e || !t) && (this._zTime = e),
          this._repeat)
        ) {
          if (((v = this._yoyo), (f = a + this._rDelay), this._repeat < -1 && e < 0))
            return this.totalTime(f * 100 + e, t, n);
          if (
            ((c = ir(o % f)),
            o === i
              ? ((d = this._repeat), (c = a))
              : ((_ = ir(o / f)), (d = ~~_) && d === _ && ((c = a), d--), c > a && (c = a)),
            (_ = li(this._tTime, f)),
            !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d),
            v && d & 1 && ((c = a - c), (y = 1)),
            d !== _ && !this._lock)
          ) {
            var b = v && _ & 1,
              x = b === (v && d & 1);
            if (
              (d < _ && (b = !b),
              (r = b ? 0 : o % a ? a : o),
              (this._lock = 1),
              (this.render(r || (y ? 0 : ir(d * f)), t, !a)._lock = 0),
              (this._tTime = o),
              !t && this.parent && ho(this, `onRepeat`),
              this.vars.repeatRefresh && !y && ((this.invalidate()._lock = 1), (_ = d)),
              (r && r !== this._time) ||
                p !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act) ||
                ((a = this._dur),
                (i = this._tDur),
                x &&
                  ((this._lock = 2),
                  (r = b ? a : -1e-4),
                  this.render(r, !0),
                  this.vars.repeatRefresh && !y && this.invalidate()),
                (this._lock = 0),
                !this._ts && !p))
            )
              return this;
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            (m = na(this, ir(r), ir(c))) &&
            (o -= c - (c = m._start)),
          (this._tTime = o),
          (this._time = c),
          (this._act = !!h),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate), (this._initted = 1), (this._zTime = e), (r = 0)),
          !r && o && a && !t && !_ && (ho(this, `onStart`), this._tTime !== o))
        )
          return this;
        if (c >= r && e >= 0)
          for (l = this._first; l; ) {
            if (((u = l._next), (l._act || c >= l._start) && l._ts && m !== l)) {
              if (l.parent !== this) return this.render(e, t, n);
              if (
                (l.render(
                  l._ts > 0
                    ? (c - l._start) * l._ts
                    : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts,
                  t,
                  n,
                ),
                c !== this._time || (!this._ts && !p))
              ) {
                (m = 0), u && (o += this._zTime = -R);
                break;
              }
            }
            l = u;
          }
        else {
          l = this._last;
          for (var S = e < 0 ? e : c; l; ) {
            if (((u = l._prev), (l._act || S <= l._end) && l._ts && m !== l)) {
              if (l.parent !== this) return this.render(e, t, n);
              if (
                (l.render(
                  l._ts > 0
                    ? (S - l._start) * l._ts
                    : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts,
                  t,
                  n || (F && cr(l)),
                ),
                c !== this._time || (!this._ts && !p))
              ) {
                (m = 0), u && (o += this._zTime = S ? -R : R);
                break;
              }
            }
            l = u;
          }
        }
        if (m && !t && (this.pause(), (m.render(c >= r ? 0 : -R)._zTime = c >= r ? 1 : -1), this._ts))
          return (this._start = g), di(this), this.render(e, t, n);
        this._onUpdate && !t && ho(this, `onUpdate`, !0),
          ((o === i && this._tTime >= this.totalDuration()) || (!o && r)) &&
            ((g !== this._start && Math.abs(h) === Math.abs(this._ts)) ||
              this._lock ||
              ((e || !a) && ((o === i && this._ts > 0) || (!o && this._ts < 0)) && ri(this, 1),
              t ||
                (e < 0 && !r) ||
                (!o && !r && i) ||
                (ho(this, o === i && e >= 0 ? `onComplete` : `onReverseComplete`, !0),
                this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
      }
      return this;
    }),
    (n.add = function (e, t) {
      var n = this;
      if ((ge(t) || (t = oa(this, t, e)), !(e instanceof cc))) {
        if (nt(e))
          return (
            e.forEach(function (e) {
              return n.add(e, t);
            }),
            this
          );
        if (B(e)) return this.addLabel(e, t);
        if (he(e)) e = al.delayedCall(0, e);
        else return this;
      }
      return this === e ? this : mi(this, e, t);
    }),
    (n.getChildren = function (e, t, n, r) {
      e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -L);
      for (var i = [], a = this._first; a; )
        a._start >= r &&
          (a instanceof al
            ? t && i.push(a)
            : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))),
          (a = a._next);
      return i;
    }),
    (n.getById = function (e) {
      for (var t = this.getChildren(1, 1, 1), n = t.length; n--; ) if (t[n].vars.id === e) return t[n];
    }),
    (n.remove = function (e) {
      return B(e)
        ? this.removeLabel(e)
        : he(e)
          ? this.killTweensOf(e)
          : (e.parent === this && ni(this, e), e === this._recent && (this._recent = this._last), ii(this));
    }),
    (n.totalTime = function (t, n) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = ir(
              fs.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts),
            )),
          e.prototype.totalTime.call(this, t, n),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (n.addLabel = function (e, t) {
      return (this.labels[e] = oa(this, t)), this;
    }),
    (n.removeLabel = function (e) {
      return delete this.labels[e], this;
    }),
    (n.addPause = function (e, t, n) {
      var r = al.delayedCall(0, t || rn, n);
      return (r.data = `isPause`), (this._hasPause = 1), mi(this, r, oa(this, e));
    }),
    (n.removePause = function (e) {
      var t = this._first;
      for (e = oa(this, e); t; ) t._start === e && t.data === `isPause` && ri(t), (t = t._next);
    }),
    (n.killTweensOf = function (e, t, n) {
      for (var r = this.getTweensOf(e, n), i = r.length; i--; ) mc !== r[i] && r[i].kill(e, t);
      return this;
    }),
    (n.getTweensOf = function (e, t) {
      for (var n = [], r = ha(e), i = this._first, a = ge(t), o; i; )
        i instanceof al
          ? or(i._targets, r) &&
            (a
              ? (!mc || (i._initted && i._ts)) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t
              : !t || i.isActive()) &&
            n.push(i)
          : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o),
          (i = i._next);
      return n;
    }),
    (n.tweenTo = function (e, t) {
      t ||= {};
      var n = this,
        r = oa(n, e),
        i = t,
        a = i.startAt,
        o = i.onStart,
        s = i.onStartParams,
        c = i.immediateRender,
        l,
        u = al.to(
          n,
          fr(
            {
              ease: t.ease || `none`,
              lazy: !1,
              immediateRender: !1,
              time: r,
              overwrite: `auto`,
              duration:
                t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale()) || R,
              onStart: function () {
                if ((n.pause(), !l)) {
                  var e = t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale());
                  u._dur !== e && ra(u, e, 0, 1).render(u._time, !0, !0), (l = 1);
                }
                o && o.apply(u, s || []);
              },
            },
            t,
          ),
        );
      return c ? u.render(0) : u;
    }),
    (n.tweenFromTo = function (e, t, n) {
      return this.tweenTo(t, fr({ startAt: { time: oa(this, e) } }, n));
    }),
    (n.recent = function () {
      return this._recent;
    }),
    (n.nextLabel = function (e) {
      return e === void 0 && (e = this._time), mo(this, oa(this, e));
    }),
    (n.previousLabel = function (e) {
      return e === void 0 && (e = this._time), mo(this, oa(this, e), 1);
    }),
    (n.currentLabel = function (e) {
      return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + R);
    }),
    (n.shiftChildren = function (e, t, n) {
      n === void 0 && (n = 0);
      var r = this._first,
        i = this.labels,
        a;
      for (e = ir(e); r; ) r._start >= n && ((r._start += e), (r._end += e)), (r = r._next);
      if (t) for (a in i) i[a] >= n && (i[a] += e);
      return ii(this);
    }),
    (n.invalidate = function (t) {
      var n = this._first;
      for (this._lock = 0; n; ) n.invalidate(t), (n = n._next);
      return e.prototype.invalidate.call(this, t);
    }),
    (n.clear = function (e) {
      e === void 0 && (e = !0);
      for (var t = this._first, n; t; ) (n = t._next), this.remove(t), (t = n);
      return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), ii(this);
    }),
    (n.totalDuration = function (e) {
      var t = 0,
        n = this,
        r = n._last,
        i = L,
        a,
        o,
        s;
      if (arguments.length)
        return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
      if (n._dirty) {
        for (s = n.parent; r; )
          (a = r._prev),
            r._dirty && r.totalDuration(),
            (o = r._start) > i && n._sort && r._ts && !n._lock
              ? ((n._lock = 1), (mi(n, r, o - r._delay, 1)._lock = 0))
              : (i = o),
            o < 0 &&
              r._ts &&
              ((t -= o),
              ((!s && !n._dp) || (s && s.smoothChildTiming)) &&
                ((n._start += ir(o / n._ts)), (n._time -= o), (n._tTime -= o)),
              n.shiftChildren(-o, !1, -1 / 0),
              (i = 0)),
            r._end > t && r._ts && (t = r._end),
            (r = a);
        ra(n, n === G && n._time > t ? n._time : t, 1, 1), (n._dirty = 0);
      }
      return n._tDur;
    }),
    (t.updateRoot = function (e) {
      if ((G._ts && (lr(G, ui(e, G)), (dn = fs.frame)), fs.frame >= mn)) {
        mn += ce.autoSleep || 120;
        var t = G._first;
        if ((!t || !t._ts) && ce.autoSleep && fs._listeners.length < 2) {
          for (; t && !t._ts; ) t = t._next;
          t || fs.sleep();
        }
      }
    }),
    t
  );
})(cc);
fr(lc.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var uc = function (e, t, n, r, i, a, o) {
    var s = new tu(this._pt, e, t, 0, 1, pl, null, i),
      c = 0,
      l = 0,
      u,
      d,
      f,
      p,
      m,
      h,
      g,
      _;
    for (
      s.b = n,
        s.e = r,
        n += ``,
        r += ``,
        (g = ~r.indexOf(`random(`)) && (r = uo(r)),
        a && ((_ = [n, r]), a(_, e, t), (n = _[0]), (r = _[1])),
        d = n.match(ct) || [];
      (u = ct.exec(r));

    )
      (p = u[0]),
        (m = r.substring(c, u.index)),
        f ? (f = (f + 1) % 5) : m.substr(-5) === `rgba(` && (f = 1),
        p !== d[l++] &&
          ((h = parseFloat(d[l - 1]) || 0),
          (s._pt = {
            _next: s._pt,
            p: m || l === 1 ? m : `,`,
            s: h,
            c: p.charAt(1) === `=` ? ar(h, p) - h : parseFloat(p) - h,
            m: f && f < 4 ? Math.round : 0,
          }),
          (c = ct.lastIndex));
    return (
      (s.c = c < r.length ? r.substring(c, r.length) : ``),
      (s.fp = o),
      (lt.test(r) || g) && (s.e = 0),
      (this._pt = s),
      s
    );
  },
  dc = function (e, t, n, r, i, a, o, s, c, l) {
    he(r) && (r = r(i || 0, e, a));
    var u = e[t],
      d =
        n === `get`
          ? he(u)
            ? c
              ? e[t.indexOf(`set`) || !he(e[`get` + t.substr(3)]) ? t : `get` + t.substr(3)](c)
              : e[t]()
            : u
          : n,
      f = he(u) ? (c ? cl : sl) : ol,
      p;
    if (
      (B(r) &&
        (~r.indexOf(`random(`) && (r = uo(r)),
        r.charAt(1) === `=` && ((p = ar(d, r) + (ua(d) || 0)) || p === 0) && (r = p)),
      !l || d !== r || hc)
    )
      return !isNaN(d * r) && r !== ``
        ? ((p = new tu(this._pt, e, t, +d || 0, r - (d || 0), typeof u == `boolean` ? fl : dl, 0, f)),
          c && (p.fp = c),
          o && p.modifier(o, this, e),
          (this._pt = p))
        : (!u && !(t in e) && en(t, r), uc.call(this, e, t, d, r, f, s || ce.stringFilter, c));
  },
  fc = function (e, t, n, r, i) {
    if ((he(e) && (e = nl(e, i, t, n, r)), !V(e) || (e.style && e.nodeType) || nt(e) || tt(e)))
      return B(e) ? nl(e, i, t, n, r) : e;
    var a = {},
      o;
    for (o in e) a[o] = nl(e[o], i, t, n, r);
    return a;
  },
  pc = function (e, t, n, r, i, a) {
    var o, s, c, l;
    if (
      fn[e] &&
      (o = new fn[e]()).init(i, o.rawVars ? t[e] : fc(t[e], r, i, a, n), n, r, a) !== !1 &&
      ((n._pt = s = new tu(n._pt, i, e, 0, 1, o.render, o, 0, o.priority)), n !== _o)
    )
      for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--; ) c[o._props[l]] = s;
    return o;
  },
  mc,
  hc,
  gc = function e(t, n, r) {
    var i = t.vars,
      a = i.ease,
      o = i.startAt,
      s = i.immediateRender,
      c = i.lazy,
      l = i.onUpdate,
      u = i.runBackwards,
      d = i.yoyoEase,
      f = i.keyframes,
      p = i.autoRevert,
      m = t._dur,
      h = t._startAt,
      g = t._targets,
      _ = t.parent,
      v = _ && _.data === `nested` ? _.vars.targets : g,
      y = t._overwrite === `auto` && !le,
      b = t.timeline,
      x = i.easeReverse || d,
      S,
      C,
      w,
      T,
      E,
      D,
      O,
      k,
      A,
      j,
      ee,
      te,
      M;
    if (
      (!b || (f && a) || (a = `none`),
      (t._ease = nc(a, P.ease)),
      (t._rEase = x && (nc(x) || t._ease)),
      (t._from = !b && !!i.runBackwards),
      t._from && (t.ratio = 1),
      !b || (f && !i.stagger))
    ) {
      if (
        ((k = g[0] ? er(g[0]).harness : 0),
        (te = k && i[k.prop]),
        (S = gr(i, cn)),
        h &&
          (h._zTime < 0 && h.progress(1),
          n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? on : an),
          (h._lazy = 0)),
        o)
      ) {
        if (
          (ri(
            (t._startAt = al.set(
              g,
              fr(
                {
                  data: `isStart`,
                  overwrite: !1,
                  parent: _,
                  immediateRender: !0,
                  lazy: !h && H(c),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    l &&
                    function () {
                      return ho(t, `onUpdate`);
                    },
                  stagger: 0,
                },
                o,
              ),
            )),
          ),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          n < 0 && (F || (!s && !p)) && t._startAt.revert(on),
          s && m && n <= 0 && r <= 0)
        ) {
          n && (t._zTime = n);
          return;
        }
      } else if (u && m && !h) {
        if (
          (n && (s = !1),
          (w = fr(
            {
              overwrite: !1,
              data: `isFromStart`,
              lazy: s && !h && H(c),
              immediateRender: s,
              stagger: 0,
              parent: _,
            },
            S,
          )),
          te && (w[k.prop] = te),
          ri((t._startAt = al.set(g, w))),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          n < 0 && (F ? t._startAt.revert(on) : t._startAt.render(-1, !0)),
          (t._zTime = n),
          !s)
        )
          e(t._startAt, R, R);
        else if (!n) return;
      }
      for (t._pt = t._ptCache = 0, c = (m && H(c)) || (c && !m), C = 0; C < g.length; C++) {
        if (
          ((E = g[C]),
          (O = E._gsap || _n(g)[C]._gsap),
          (t._ptLookup[C] = j = {}),
          un[O.id] && ln.length && sr(),
          (ee = v === g ? C : v.indexOf(E)),
          k &&
            (A = new k()).init(E, te || S, t, ee, v) !== !1 &&
            ((t._pt = T = new tu(t._pt, E, A.name, 0, 1, A.render, A, 0, A.priority)),
            A._props.forEach(function (e) {
              j[e] = T;
            }),
            A.priority && (D = 1)),
          !k || te)
        )
          for (w in S)
            fn[w] && (A = pc(w, S, t, ee, E, v))
              ? A.priority && (D = 1)
              : (j[w] = T = dc.call(t, E, w, `get`, S[w], ee, v, 0, i.stringFilter));
        t._op && t._op[C] && t.kill(E, t._op[C]),
          y && t._pt && ((mc = t), G.killTweensOf(E, j, t.globalTime(n)), (M = !t.parent), (mc = 0)),
          t._pt && c && (un[O.id] = 1);
      }
      D && eu(t), t._onInit && t._onInit(t);
    }
    (t._onUpdate = l), (t._initted = (!t._op || t._pt) && !M), f && n <= 0 && b.render(L, !0, !0);
  },
  _c = function (e, t, n, r, i, a, o, s) {
    var c = ((e._pt && e._ptCache) || (e._ptCache = {}))[t],
      l,
      u,
      d,
      f;
    if (!c)
      for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--; ) {
        if ((l = d[f][t]) && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t; ) l = l._next;
        if (!l)
          return (
            (hc = 1),
            (e.vars[t] = `+=0`),
            gc(e, o),
            (hc = 0),
            s ? tn(t + ` not eligible for reset. Try splitting into individual properties`) : 1
          );
        c.push(l);
      }
    for (f = c.length; f--; )
      (u = c[f]),
        (l = u._pt || u),
        (l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c),
        (l.c = n - l.s),
        u.e && (u.e = rr(n) + ua(u.e)),
        u.b && (u.b = l.s + ua(u.b));
  },
  el = function (e, t) {
    var n = e[0] ? er(e[0]).harness : 0,
      r = n && n.aliases,
      i,
      a,
      o,
      s;
    if (!r) return t;
    for (a in ((i = mr({}, t)), r)) if (a in i) for (s = r[a].split(`,`), o = s.length; o--; ) i[s[o]] = i[a];
    return i;
  },
  tl = function (e, t, n, r) {
    var i = t.ease || r || `power1.inOut`,
      a,
      o;
    if (nt(t))
      (o = n[e] || (n[e] = [])),
        t.forEach(function (e, n) {
          return o.push({ t: (n / (t.length - 1)) * 100, v: e, e: i });
        });
    else for (a in t) (o = n[a] || (n[a] = [])), a === `ease` || o.push({ t: parseFloat(e), v: t[a], e: i });
  },
  nl = function (e, t, n, r, i) {
    return he(e) ? e.call(t, n, r, i) : B(e) && ~e.indexOf(`random(`) ? uo(e) : e;
  },
  rl = gn + `repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,
  il = {};
nr(rl + `,id,stagger,delay,duration,paused,scrollTrigger`, function (e) {
  return (il[e] = 1);
}),
  (rl = rl.split(`,`));
var al = (function (e) {
  se(t, e);
  function t(t, n, r, i) {
    var a;
    typeof n == `number` && ((r.duration = n), (n = r), (r = null)),
      (a = e.call(this, i ? n : _r(n)) || this);
    var o = a.vars,
      s = o.duration,
      c = o.delay,
      l = o.immediateRender,
      u = o.stagger,
      d = o.overwrite,
      f = o.keyframes,
      p = o.defaults,
      m = o.scrollTrigger,
      h = n.parent || G,
      g = (nt(t) || tt(t) ? ge(t[0]) : `length` in n) ? [t] : ha(t),
      _,
      v,
      y,
      b,
      x,
      S,
      C,
      w;
    if (
      ((a._targets = g.length
        ? _n(g)
        : tn(`GSAP target ` + t + ` not found. https://gsap.com`, !ce.nullTargetWarn) || []),
      (a._ptLookup = []),
      (a._overwrite = d),
      f || u || U(s) || U(c))
    ) {
      n = a.vars;
      var T = n.easeReverse || n.yoyoEase;
      if (
        ((_ = a.timeline =
          new lc({
            data: `nested`,
            defaults: p || {},
            targets: h && h.data === `nested` ? h.vars.targets : g,
          })).kill(),
        (_.parent = _._dp = oe(a)),
        (_._start = 0),
        u || U(s) || U(c))
      ) {
        if (((b = g.length), (C = u && eo(u)), V(u)))
          for (x in u) ~rl.indexOf(x) && ((w ||= {}), (w[x] = u[x]));
        for (v = 0; v < b; v++)
          (y = gr(n, il)),
            (y.stagger = 0),
            T && (y.easeReverse = T),
            w && mr(y, w),
            (S = g[v]),
            (y.duration = +nl(s, oe(a), v, S, g)),
            (y.delay = (+nl(c, oe(a), v, S, g) || 0) - a._delay),
            !u && b === 1 && y.delay && ((a._delay = c = y.delay), (a._start += c), (y.delay = 0)),
            _.to(S, y, C ? C(v, S, g) : 0),
            (_._ease = K.none);
        _.duration() ? (s = c = 0) : (a.timeline = 0);
      } else if (f) {
        _r(fr(_.vars.defaults, { ease: `none` })), (_._ease = nc(f.ease || n.ease || `none`));
        var E = 0,
          D,
          O,
          k;
        if (nt(f))
          f.forEach(function (e) {
            return _.to(g, e, `>`);
          }),
            _.duration();
        else {
          for (x in ((y = {}), f)) x === `ease` || x === `easeEach` || tl(x, f[x], y, f.easeEach);
          for (x in y)
            for (
              D = y[x].sort(function (e, t) {
                return e.t - t.t;
              }),
                v = E = 0;
              v < D.length;
              v++
            )
              (O = D[v]),
                (k = { ease: O.e, duration: ((O.t - (v ? D[v - 1].t : 0)) / 100) * s }),
                (k[x] = O.v),
                _.to(g, k, E),
                (E += k.duration);
          _.duration() < s && _.to({}, { duration: s - _.duration() });
        }
      }
      s || a.duration((s = _.duration()));
    } else a.timeline = 0;
    return (
      d === !0 && !le && ((mc = oe(a)), G.killTweensOf(g), (mc = 0)),
      mi(h, oe(a), r),
      n.reversed && a.reverse(),
      n.paused && a.paused(!0),
      (l || (!s && !f && a._start === ir(h._time) && H(l) && si(oe(a)) && h.data !== `nested`)) &&
        ((a._tTime = -R), a.render(Math.max(0, -c) || 0)),
      m && hi(oe(a), m),
      a
    );
  }
  var n = t.prototype;
  return (
    (n.render = function (e, t, n) {
      var r = this._time,
        i = this._tDur,
        a = this._dur,
        o = e < 0,
        s = e > i - R && !o ? i : e < R ? 0 : e,
        c,
        l,
        u,
        d,
        f,
        p,
        m,
        h;
      if (!a) ta(this, e, t, n);
      else if (
        s !== this._tTime ||
        !e ||
        n ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== o) ||
        this._lazy
      ) {
        if (((c = s), (h = this.timeline), this._repeat)) {
          if (((d = a + this._rDelay), this._repeat < -1 && o)) return this.totalTime(d * 100 + e, t, n);
          if (
            ((c = ir(s % d)),
            s === i
              ? ((u = this._repeat), (c = a))
              : ((f = ir(s / d)), (u = ~~f) && u === f ? ((c = a), u--) : c > a && (c = a)),
            (p = this._yoyo && u & 1) && (c = a - c),
            (f = li(this._tTime, d)),
            c === r && !n && this._initted && u === f)
          )
            return (this._tTime = s), this;
          u !== f &&
            this.vars.repeatRefresh &&
            !p &&
            !this._lock &&
            c !== d &&
            this._initted &&
            ((this._lock = n = 1), (this.render(ir(d * u), !0).invalidate()._lock = 0));
        }
        if (!this._initted) {
          if (gi(this, o ? e : c, n, t, s)) return (this._tTime = 0), this;
          if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
          if (a !== this._dur) return this.render(e, t, n);
        }
        if (this._rEase) {
          var g = c < r;
          if (g !== this._inv) {
            var _ = g ? r : a - r;
            (this._inv = g),
              this._from && (this.ratio = 1 - this.ratio),
              (this._invRatio = this.ratio),
              (this._invTime = r),
              (this._invRecip = _ ? (g ? -1 : 1) / _ : 0),
              (this._invScale = g ? -this.ratio : 1 - this.ratio),
              (this._invEase = g ? this._rEase : this._ease);
          }
          this.ratio = m =
            this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip);
        } else this.ratio = m = this._ease(c / a);
        if (
          (this._from && (this.ratio = m = 1 - m),
          (this._tTime = s),
          (this._time = c),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          !r && s && !t && !f && (ho(this, `onStart`), this._tTime !== s))
        )
          return this;
        for (l = this._pt; l; ) l.r(m, l.d), (l = l._next);
        (h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n)) ||
          (this._startAt && (this._zTime = e)),
          this._onUpdate && !t && (o && oi(this, e, t, n), ho(this, `onUpdate`)),
          this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && ho(this, `onRepeat`),
          (s !== this._tDur && s) ||
            this._tTime !== s ||
            (o && !this._onUpdate && oi(this, e, !0, !0),
            (e || !a) && ((s === this._tDur && this._ts > 0) || (!s && this._ts < 0)) && ri(this, 1),
            !t &&
              (!o || r) &&
              (s || r || p) &&
              (ho(this, s === i ? `onComplete` : `onReverseComplete`, !0),
              this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
      }
      return this;
    }),
    (n.targets = function () {
      return this._targets;
    }),
    (n.invalidate = function (t) {
      return (
        (t && this.vars.runBackwards) || (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(t),
        e.prototype.invalidate.call(this, t)
      );
    }),
    (n.resetTo = function (e, t, n, r, i) {
      ds || fs.wake(), this._ts || this.play();
      var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        o;
      return (
        this._initted || gc(this, a),
        (o = this._ease(a / this._dur)),
        _c(this, e, t, n, r, o, a, i)
          ? this.resetTo(e, t, n, r, 1)
          : (fi(this, 0),
            this.parent || ti(this._dp, this, `_first`, `_last`, this._dp._sort ? `_start` : 0),
            this.render(0))
      );
    }),
    (n.kill = function (e, t) {
      if ((t === void 0 && (t = `all`), !e && (!t || t === `all`)))
        return (
          (this._lazy = this._pt = 0),
          this.parent ? go(this) : this.scrollTrigger && this.scrollTrigger.kill(!!F),
          this
        );
      if (this.timeline) {
        var n = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(e, t, mc && mc.vars.overwrite !== !0)._first || go(this),
          this.parent &&
            n !== this.timeline.totalDuration() &&
            ra(this, (this._dur * this.timeline._tDur) / n, 0, 1),
          this
        );
      }
      var r = this._targets,
        i = e ? ha(e) : r,
        a = this._ptLookup,
        o = this._pt,
        s,
        c,
        l,
        u,
        d,
        f,
        p;
      if ((!t || t === `all`) && ei(r, i)) return t === `all` && (this._pt = 0), go(this);
      for (
        s = this._op = this._op || [],
          t !== `all` &&
            (B(t) &&
              ((d = {}),
              nr(t, function (e) {
                return (d[e] = 1);
              }),
              (t = d)),
            (t = el(r, t))),
          p = r.length;
        p--;

      )
        if (~i.indexOf(r[p]))
          for (d in ((c = a[p]),
          t === `all` ? ((s[p] = t), (u = c), (l = {})) : ((l = s[p] = s[p] || {}), (u = t)),
          u))
            (f = c && c[d]) && ((`kill` in f.d && f.d.kill(d) !== !0) || ni(this, f, `_pt`), delete c[d]),
              l !== `all` && (l[d] = 1);
      return this._initted && !this._pt && o && go(this), this;
    }),
    (t.to = function (e, n) {
      return new t(e, n, arguments[2]);
    }),
    (t.from = function (e, t) {
      return sa(1, arguments);
    }),
    (t.delayedCall = function (e, n, r, i) {
      return new t(n, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: e,
        onComplete: n,
        onReverseComplete: n,
        onCompleteParams: r,
        onReverseCompleteParams: r,
        callbackScope: i,
      });
    }),
    (t.fromTo = function (e, t, n) {
      return sa(2, arguments);
    }),
    (t.set = function (e, n) {
      return (n.duration = 0), n.repeatDelay || (n.repeat = 0), new t(e, n);
    }),
    (t.killTweensOf = function (e, t, n) {
      return G.killTweensOf(e, t, n);
    }),
    t
  );
})(cc);
fr(al.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }),
  nr(`staggerTo,staggerFrom,staggerFromTo`, function (e) {
    al[e] = function () {
      var t = new lc(),
        n = fa.call(arguments, 0);
      return n.splice(e === `staggerFromTo` ? 5 : 4, 0, 0), t[e].apply(t, n);
    };
  });
var ol = function (e, t, n) {
    return (e[t] = n);
  },
  sl = function (e, t, n) {
    return e[t](n);
  },
  cl = function (e, t, n, r) {
    return e[t](r.fp, n);
  },
  ll = function (e, t, n) {
    return e.setAttribute(t, n);
  },
  ul = function (e, t) {
    return he(e[t]) ? sl : _e(e[t]) && e.setAttribute ? ll : ol;
  },
  dl = function (e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
  },
  fl = function (e, t) {
    return t.set(t.t, t.p, !!(t.s + t.c * e), t);
  },
  pl = function (e, t) {
    var n = t._pt,
      r = ``;
    if (!e && t.b) r = t.b;
    else if (e === 1 && t.e) r = t.e;
    else {
      for (; n; )
        (r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r), (n = n._next);
      r += t.c;
    }
    t.set(t.t, t.p, r, t);
  },
  ml = function (e, t) {
    for (var n = t._pt; n; ) n.r(e, n.d), (n = n._next);
  },
  hl = function (e, t, n, r) {
    for (var i = this._pt, a; i; ) (a = i._next), i.p === r && i.modifier(e, t, n), (i = a);
  },
  gl = function (e) {
    for (var t = this._pt, n, r; t; )
      (r = t._next), (t.p === e && !t.op) || t.op === e ? ni(this, t, `_pt`) : t.dep || (n = 1), (t = r);
    return !n;
  },
  _l = function (e, t, n, r) {
    r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
  },
  eu = function (e) {
    for (var t = e._pt, n, r, i, a; t; ) {
      for (n = t._next, r = i; r && r.pr > t.pr; ) r = r._next;
      (t._prev = r ? r._prev : a) ? (t._prev._next = t) : (i = t),
        (t._next = r) ? (r._prev = t) : (a = t),
        (t = n);
    }
    e._pt = i;
  },
  tu = (function () {
    function e(e, t, n, r, i, a, o, s, c) {
      (this.t = t),
        (this.s = r),
        (this.c = i),
        (this.p = n),
        (this.r = a || dl),
        (this.d = o || this),
        (this.set = s || ol),
        (this.pr = c || 0),
        (this._next = e),
        e && (e._prev = this);
    }
    var t = e.prototype;
    return (
      (t.modifier = function (e, t, n) {
        (this.mSet = this.mSet || this.set), (this.set = _l), (this.m = e), (this.mt = n), (this.tween = t);
      }),
      e
    );
  })();
nr(
  gn +
    `parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,
  function (e) {
    return (cn[e] = 1);
  },
),
  (mt.TweenMax = mt.TweenLite = al),
  (mt.TimelineLite = mt.TimelineMax = lc),
  (G = new lc({ sortChildren: !1, defaults: P, autoRemoveChildren: !0, id: `root`, smoothChildTiming: !0 })),
  (ce.stringFilter = us);
var nu = [],
  ru = {},
  iu = [],
  au = 0,
  ou = 0,
  su = function (e) {
    return (ru[e] || iu).map(function (e) {
      return e();
    });
  },
  cu = function () {
    var e = Date.now(),
      t = [];
    e - au > 2 &&
      (su(`matchMediaInit`),
      nu.forEach(function (e) {
        var n = e.queries,
          r = e.conditions,
          i,
          a,
          o,
          s;
        for (a in n) (i = dt.matchMedia(n[a]).matches) && (o = 1), i !== r[a] && ((r[a] = i), (s = 1));
        s && (e.revert(), o && t.push(e));
      }),
      su(`matchMediaRevert`),
      t.forEach(function (e) {
        return e.onMatch(e, function (t) {
          return e.add(null, t);
        });
      }),
      (au = e),
      su(`matchMedia`));
  },
  lu = (function () {
    function e(e, t) {
      (this.selector = t && ga(t)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = ou++),
        e && this.add(e);
    }
    var t = e.prototype;
    return (
      (t.add = function (e, t, n) {
        he(e) && ((n = t), (t = e), (e = he));
        var r = this,
          i = function () {
            var e = I,
              i = r.selector,
              a;
            return (
              e && e !== r && e.data.push(r),
              n && (r.selector = ga(n)),
              (I = r),
              (a = t.apply(r, arguments)),
              he(a) && r._r.push(a),
              (I = e),
              (r.selector = i),
              (r.isReverted = !1),
              a
            );
          };
        return (
          (r.last = i),
          e === he
            ? i(r, function (e) {
                return r.add(null, e);
              })
            : e
              ? (r[e] = i)
              : i
        );
      }),
      (t.ignore = function (e) {
        var t = I;
        (I = null), e(this), (I = t);
      }),
      (t.getTweens = function () {
        var t = [];
        return (
          this.data.forEach(function (n) {
            return n instanceof e
              ? t.push.apply(t, n.getTweens())
              : n instanceof al && !(n.parent && n.parent.data === `nested`) && t.push(n);
          }),
          t
        );
      }),
      (t.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (t.kill = function (e, t) {
        var n = this;
        if (
          (e
            ? (function () {
                for (var t = n.getTweens(), r = n.data.length, i; r--; )
                  (i = n.data[r]).data === `isFlip` &&
                    (i.revert(),
                    i.getChildren(!0, !0, !1).forEach(function (e) {
                      return t.splice(t.indexOf(e), 1);
                    }));
                for (
                  t
                    .map(function (e) {
                      return {
                        g:
                          e._dur || e._delay || (e._sat && !e._sat.vars.immediateRender)
                            ? e.globalTime(0)
                            : -1 / 0,
                        t: e,
                      };
                    })
                    .sort(function (e, t) {
                      return t.g - e.g || -1 / 0;
                    })
                    .forEach(function (t) {
                      return t.t.revert(e);
                    }),
                    r = n.data.length;
                  r--;

                )
                  (i = n.data[r]) instanceof lc
                    ? i.data !== `nested` && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill())
                    : !(i instanceof al) && i.revert && i.revert(e);
                n._r.forEach(function (t) {
                  return t(e, n);
                }),
                  (n.isReverted = !0);
              })()
            : this.data.forEach(function (e) {
                return e.kill && e.kill();
              }),
          this.clear(),
          t)
        ) {
          for (var r = nu.length; r--; ) nu[r].id === this.id && nu.splice(r, 1);
          this._mqs &&
            this._mqs.forEach(function (e) {
              return e.removeListener ? e.removeListener(cu) : e.removeEventListener(`change`, cu);
            }),
            (this._mqs = null);
        }
      }),
      (t.revert = function (e) {
        this.kill(e || {});
      }),
      e
    );
  })(),
  uu = (function () {
    function e(e) {
      (this.contexts = []), (this.scope = e), I && I.data.push(this);
    }
    var t = e.prototype;
    return (
      (t.add = function (e, t, n) {
        V(e) || (e = { matches: e });
        var r = new lu(0, n || this.scope),
          i = (r.conditions = {}),
          a,
          o,
          s;
        for (o in (I && !r.selector && (r.selector = I.selector),
        this.contexts.push(r),
        (t = r.add(`onMatch`, t)),
        (r.queries = e),
        e))
          o === `all`
            ? (s = 1)
            : (a = dt.matchMedia(e[o])) &&
              (nu.indexOf(r) < 0 && nu.push(r),
              (i[o] = a.matches) && (s = 1),
              a.addListener ? a.addListener(cu) : a.addEventListener(`change`, cu),
              (r._mqs ||= []).push(a));
        return (
          s &&
            t(r, function (e) {
              return r.add(null, e);
            }),
          this
        );
      }),
      (t.revert = function (e) {
        this.kill(e || {});
      }),
      (t.kill = function (e) {
        this.contexts.forEach(function (t) {
          return t.kill(e, !0);
        });
      }),
      e
    );
  })(),
  du = {
    registerPlugin: function () {
      [...arguments].forEach(function (e) {
        return ts(e);
      });
    },
    timeline: function (e) {
      return new lc(e);
    },
    getTweensOf: function (e, t) {
      return G.getTweensOf(e, t);
    },
    getProperty: function (e, t, n, r) {
      B(e) && (e = ha(e)[0]);
      var i = er(e || {}).get,
        a = n ? dr : ur;
      return (
        n === `native` && (n = ``),
        e &&
          (t
            ? a(((fn[t] && fn[t].get) || i)(e, t, n, r))
            : function (t, n, r) {
                return a(((fn[t] && fn[t].get) || i)(e, t, n, r));
              })
      );
    },
    quickSetter: function (e, t, n) {
      if ((e = ha(e)).length > 1) {
        var r = e.map(function (e) {
            return hu.quickSetter(e, t, n);
          }),
          i = r.length;
        return function (e) {
          for (var t = i; t--; ) r[t](e);
        };
      }
      e = e[0] || {};
      var a = fn[t],
        o = er(e),
        s = (o.harness && (o.harness.aliases || {})[t]) || t,
        c = a
          ? function (t) {
              var r = new a();
              (_o._pt = 0), r.init(e, n ? t + n : t, _o, 0, [e]), r.render(1, r), _o._pt && ml(1, _o);
            }
          : o.set(e, s);
      return a
        ? c
        : function (t) {
            return c(e, s, n ? t + n : t, o, 1);
          };
    },
    quickTo: function (e, t, n) {
      var r,
        i = hu.to(e, fr(((r = {}), (r[t] = `+=0.1`), (r.paused = !0), (r.stagger = 0), r), n || {})),
        a = function (e, n, r) {
          return i.resetTo(t, e, n, r);
        };
      return (a.tween = i), a;
    },
    isTweening: function (e) {
      return G.getTweensOf(e, !0).length > 0;
    },
    defaults: function (e) {
      return e && e.ease && (e.ease = nc(e.ease, P.ease)), hr(P, e || {});
    },
    config: function (e) {
      return hr(ce, e || {});
    },
    registerEffect: function (e) {
      var t = e.name,
        n = e.effect,
        r = e.plugins,
        i = e.defaults,
        a = e.extendTimeline;
      (r || ``).split(`,`).forEach(function (e) {
        return e && !fn[e] && !mt[e] && tn(t + ` effect requires ` + e + ` plugin.`);
      }),
        (pn[t] = function (e, t, r) {
          return n(ha(e), fr(t || {}, i), r);
        }),
        a &&
          (lc.prototype[t] = function (e, n, r) {
            return this.add(pn[t](e, V(n) ? n : (r = n) && {}, this), r);
          });
    },
    registerEase: function (e, t) {
      K[e] = nc(t);
    },
    parseEase: function (e, t) {
      return arguments.length ? nc(e, t) : K;
    },
    getById: function (e) {
      return G.getById(e);
    },
    exportRoot: function (e, t) {
      e === void 0 && (e = {});
      var n = new lc(e),
        r,
        i;
      for (
        n.smoothChildTiming = H(e.smoothChildTiming),
          G.remove(n),
          n._dp = 0,
          n._time = n._tTime = G._time,
          r = G._first;
        r;

      )
        (i = r._next),
          (t || !(!r._dur && r instanceof al && r.vars.onComplete === r._targets[0])) &&
            mi(n, r, r._start - r._delay),
          (r = i);
      return mi(G, n, 0), n;
    },
    context: function (e, t) {
      return e ? new lu(e, t) : I;
    },
    matchMedia: function (e) {
      return new uu(e);
    },
    matchMediaRefresh: function () {
      return (
        nu.forEach(function (e) {
          var t = e.conditions,
            n,
            r;
          for (r in t) t[r] && ((t[r] = !1), (n = 1));
          n && e.revert();
        }) || cu()
      );
    },
    addEventListener: function (e, t) {
      var n = ru[e] || (ru[e] = []);
      ~n.indexOf(t) || n.push(t);
    },
    removeEventListener: function (e, t) {
      var n = ru[e],
        r = n && n.indexOf(t);
      r >= 0 && n.splice(r, 1);
    },
    utils: {
      wrap: co,
      wrapYoyo: lo,
      distribute: eo,
      random: ro,
      snap: no,
      normalize: oo,
      getUnit: ua,
      clamp: da,
      splitColor: as,
      toArray: ha,
      selector: ga,
      mapRange: fo,
      pipe: io,
      unitize: ao,
      interpolate: po,
      shuffle: _a,
    },
    install: _t,
    effects: pn,
    ticker: fs,
    updateRoot: lc.updateRoot,
    plugins: fn,
    globalTimeline: G,
    core: {
      PropTween: tu,
      globals: nn,
      Tween: al,
      Timeline: lc,
      Animation: cc,
      getCache: er,
      _removeLinkedListItem: ni,
      reverting: function () {
        return F;
      },
      context: function (e) {
        return e && I && (I.data.push(e), (e._ctx = I)), I;
      },
      suppressOverwrites: function (e) {
        return (le = e);
      },
    },
  };
nr(`to,from,fromTo,delayedCall,set,killTweensOf`, function (e) {
  return (du[e] = al[e]);
}),
  fs.add(lc.updateRoot),
  (_o = du.to({}, { duration: 0 }));
var fu = function (e, t) {
    for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t; ) n = n._next;
    return n;
  },
  pu = function (e, t) {
    var n = e._targets,
      r,
      i,
      a;
    for (r in t)
      for (i = n.length; i--; )
        (a = e._ptLookup[i][r]),
          (a &&= a.d) && (a._pt && (a = fu(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
  },
  mu = function (e, t) {
    return {
      name: e,
      headless: 1,
      rawVars: 1,
      init: function (e, n, r) {
        r._onInit = function (e) {
          var r, i;
          if (
            (B(n) &&
              ((r = {}),
              nr(n, function (e) {
                return (r[e] = 1);
              }),
              (n = r)),
            t)
          ) {
            for (i in ((r = {}), n)) r[i] = t(n[i]);
            n = r;
          }
          pu(e, n);
        };
      },
    };
  },
  hu =
    du.registerPlugin(
      {
        name: `attr`,
        init: function (e, t, n, r, i) {
          var a, o, s;
          for (a in ((this.tween = n), t))
            (s = e.getAttribute(a) || ``),
              (o = this.add(e, `setAttribute`, (s || 0) + ``, t[a], r, i, 0, 0, a)),
              (o.op = a),
              (o.b = s),
              this._props.push(a);
        },
        render: function (e, t) {
          for (var n = t._pt; n; ) F ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), (n = n._next);
        },
      },
      {
        name: `endArray`,
        headless: 1,
        init: function (e, t) {
          for (var n = t.length; n--; ) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
        },
      },
      mu(`roundProps`, to),
      mu(`modifiers`),
      mu(`snap`, no),
    ) || du;
(al.version = lc.version = hu.version = `3.15.1`),
  (gt = 1),
  et() && ps(),
  K.Power0,
  K.Power1,
  K.Power2,
  K.Power3,
  K.Power4,
  K.Linear,
  K.Quad,
  K.Cubic,
  K.Quart,
  K.Quint,
  K.Strong,
  K.Elastic,
  K.Back,
  K.SteppedEase,
  K.Bounce,
  K.Sine,
  K.Expo,
  K.Circ;
var gu,
  _u,
  ed,
  td,
  nd,
  rd,
  id,
  ad = function () {
    return typeof window < `u`;
  },
  od = {},
  sd = 180 / Math.PI,
  cd = Math.PI / 180,
  ld = Math.atan2,
  ud = 1e8,
  dd = /([A-Z])/g,
  fd = /(left|right|width|margin|padding|x)/i,
  pd = /[\s,\(]\S/,
  md = { autoAlpha: `opacity,visibility`, scale: `scaleX,scaleY`, alpha: `opacity` },
  hd = function (e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
  },
  gd = function (e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
  },
  _d = function (e, t) {
    return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
  },
  ef = function (e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
  },
  tf = function (e, t) {
    var n = t.s + t.c * e;
    t.set(t.t, t.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + t.u, t);
  },
  nf = function (e, t) {
    return t.set(t.t, t.p, e ? t.e : t.b, t);
  },
  rf = function (e, t) {
    return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
  },
  af = function (e, t, n) {
    return (e.style[t] = n);
  },
  of = function (e, t, n) {
    return e.style.setProperty(t, n);
  },
  sf = function (e, t, n) {
    return (e._gsap[t] = n);
  },
  cf = function (e, t, n) {
    return (e._gsap.scaleX = e._gsap.scaleY = n);
  },
  lf = function (e, t, n, r, i) {
    var a = e._gsap;
    (a.scaleX = a.scaleY = n), a.renderTransform(i, a);
  },
  uf = function (e, t, n, r, i) {
    var a = e._gsap;
    (a[t] = n), a.renderTransform(i, a);
  },
  df = `transform`,
  ff = df + `Origin`,
  pf = function e(t, n) {
    var r = this,
      i = this.target,
      a = i.style,
      o = i._gsap;
    if (t in od && a) {
      if (((this.tfm = this.tfm || {}), t !== `transform`))
        ~(t = md[t] || t).indexOf(`,`)
          ? t.split(`,`).forEach(function (e) {
              return (r.tfm[e] = mp(i, e));
            })
          : (this.tfm[t] = o.x ? o[t] : mp(i, t)),
          t === ff && (this.tfm.zOrigin = o.zOrigin);
      else
        return md.transform.split(`,`).forEach(function (t) {
          return e.call(r, t, n);
        });
      if (this.props.indexOf(df) >= 0) return;
      o.svg && ((this.svgo = i.getAttribute(`data-svg-origin`)), this.props.push(ff, n, ``)), (t = df);
    }
    (a || n) && this.props.push(t, n, a[t]);
  },
  mf = function (e) {
    e.translate && (e.removeProperty(`translate`), e.removeProperty(`scale`), e.removeProperty(`rotate`));
  },
  hf = function () {
    for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3)
      e[i + 1]
        ? e[i + 1] === 2
          ? t[e[i]](e[i + 2])
          : (t[e[i]] = e[i + 2])
        : e[i + 2]
          ? (n[e[i]] = e[i + 2])
          : n.removeProperty(e[i].substr(0, 2) === `--` ? e[i] : e[i].replace(dd, `-$1`).toLowerCase());
    if (this.tfm) {
      for (a in this.tfm) r[a] = this.tfm[a];
      r.svg && (r.renderTransform(), t.setAttribute(`data-svg-origin`, this.svgo || ``)),
        ((i = id()) && i.isStart) ||
          n[df] ||
          (mf(n),
          r.zOrigin && n[ff] && ((n[ff] += ` ` + r.zOrigin + `px`), (r.zOrigin = 0), r.renderTransform()),
          (r.uncache = 1));
    }
  },
  gf = function (e, t) {
    var n = { target: e, props: [], revert: hf, save: pf };
    return (
      e._gsap || hu.core.getCache(e),
      t &&
        e.style &&
        e.nodeType &&
        t.split(`,`).forEach(function (e) {
          return n.save(e);
        }),
      n
    );
  },
  _f,
  ep = function (e, t) {
    var n = _u.createElementNS
      ? _u.createElementNS((t || `http://www.w3.org/1999/xhtml`).replace(/^https/, `http`), e)
      : _u.createElement(e);
    return n && n.style ? n : _u.createElement(e);
  },
  tp = function e(t, n, r) {
    var i = getComputedStyle(t);
    return (
      i[n] ||
      i.getPropertyValue(n.replace(dd, `-$1`).toLowerCase()) ||
      i.getPropertyValue(n) ||
      (!r && e(t, rp(n) || n, 1)) ||
      ``
    );
  },
  np = `O,Moz,ms,Ms,Webkit`.split(`,`),
  rp = function (e, t, n) {
    var r = (t || nd).style,
      i = 5;
    if (e in r && !n) return e;
    for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(np[i] + e in r); );
    return i < 0 ? null : (i === 3 ? `ms` : i >= 0 ? np[i] : ``) + e;
  },
  ip = function () {
    ad() &&
      window.document &&
      ((gu = window),
      (_u = gu.document),
      (ed = _u.documentElement),
      (nd = ep(`div`) || { style: {} }),
      ep(`div`),
      (df = rp(df)),
      (ff = df + `Origin`),
      (nd.style.cssText = `border-width:0;line-height:0;position:absolute;padding:0`),
      (_f = !!rp(`perspective`)),
      (id = hu.core.reverting),
      (td = 1));
  },
  ap = function (e) {
    var t = e.ownerSVGElement,
      n = ep(`svg`, (t && t.getAttribute(`xmlns`)) || `http://www.w3.org/2000/svg`),
      r = e.cloneNode(!0),
      i;
    (r.style.display = `block`), n.appendChild(r), ed.appendChild(n);
    try {
      i = r.getBBox();
    } catch {}
    return n.removeChild(r), ed.removeChild(n), i;
  },
  op = function (e, t) {
    for (var n = t.length; n--; ) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
  },
  sp = function (e) {
    var t, n;
    try {
      t = e.getBBox();
    } catch {
      (t = ap(e)), (n = 1);
    }
    return (
      (t && (t.width || t.height)) || n || (t = ap(e)),
      t && !t.width && !t.x && !t.y
        ? { x: +op(e, [`x`, `cx`, `x1`]) || 0, y: +op(e, [`y`, `cy`, `y1`]) || 0, width: 0, height: 0 }
        : t
    );
  },
  cp = function (e) {
    return !(!e.getCTM || (e.parentNode && !e.ownerSVGElement) || !sp(e));
  },
  lp = function (e, t) {
    if (t) {
      var n = e.style,
        r;
      t in od && t !== ff && (t = df),
        n.removeProperty
          ? (((r = t.substr(0, 2)) === `ms` || t.substr(0, 6) === `webkit`) && (t = `-` + t),
            n.removeProperty(r === `--` ? t : t.replace(dd, `-$1`).toLowerCase()))
          : n.removeAttribute(t);
    }
  },
  up = function (e, t, n, r, i, a) {
    var o = new tu(e._pt, t, n, 0, 1, a ? rf : nf);
    return (e._pt = o), (o.b = r), (o.e = i), e._props.push(n), o;
  },
  dp = { deg: 1, rad: 1, turn: 1 },
  fp = { grid: 1, flex: 1 },
  pp = function e(t, n, r, i) {
    var a = parseFloat(r) || 0,
      o = (r + ``).trim().substr((a + ``).length) || `px`,
      s = nd.style,
      c = fd.test(n),
      l = t.tagName.toLowerCase() === `svg`,
      u = (l ? `client` : `offset`) + (c ? `Width` : `Height`),
      d = i === `px`,
      f = i === `%`,
      p,
      m,
      h,
      g;
    if (i === o || !a || dp[i] || dp[o]) return a;
    if (
      (o !== `px` && !d && (a = e(t, n, r, `px`)),
      (g = t.getCTM && cp(t)),
      (f || o === `%`) && (od[n] || ~n.indexOf(`adius`)))
    )
      return (p = g ? t.getBBox()[c ? `width` : `height`] : t[u]), rr(f ? (a / p) * 100 : (a / 100) * p);
    if (
      ((s[c ? `width` : `height`] = 100 + (d ? o : i)),
      (m = (i !== `rem` && ~n.indexOf(`adius`)) || (i === `em` && t.appendChild && !l) ? t : t.parentNode),
      g && (m = (t.ownerSVGElement || {}).parentNode),
      (m && m !== _u && m.appendChild) || (m = _u.body),
      (h = m._gsap) && f && h.width && c && h.time === fs.time && !h.uncache)
    )
      return rr((a / h.width) * 100);
    if (f && (n === `height` || n === `width`)) {
      var _ = t.style[n];
      (t.style[n] = 100 + i), (p = t[u]), _ ? (t.style[n] = _) : lp(t, n);
    } else
      (f || o === `%`) && !fp[tp(m, `display`)] && (s.position = tp(t, `position`)),
        m === t && (s.position = `static`),
        m.appendChild(nd),
        (p = nd[u]),
        m.removeChild(nd),
        (s.position = `absolute`);
    return (
      c && f && ((h = er(m)), (h.time = fs.time), (h.width = m[u])),
      rr(d ? (p * a) / 100 : p && a ? (100 / p) * a : 0)
    );
  },
  mp = function (e, t, n, r) {
    var i;
    return (
      td || ip(),
      t in md && t !== `transform` && ~(t = md[t]).indexOf(`,`) && (t = t.split(`,`)[0]),
      od[t] && t !== `transform`
        ? ((i = cm(e, r)),
          (i = t === `transformOrigin` ? (i.svg ? i.origin : lm(tp(e, ff)) + ` ` + i.zOrigin + `px`) : i[t]))
        : (!(i = e.style[t]) || i === `auto` || r || ~(i + ``).indexOf(`calc(`)) &&
          (i = (tm[t] && tm[t](e, t, n)) || tp(e, t) || tr(e, t) || +(t === `opacity`)),
      n && !~(i + ``).trim().indexOf(` `) ? pp(e, t, i, n) + n : i
    );
  },
  hp = function (e, t, n, r) {
    if (!n || n === `none`) {
      var i = rp(t, e, 1),
        a = i && tp(e, i, 1);
      a && a !== n ? ((t = i), (n = a)) : t === `borderColor` && (n = tp(e, `borderTopColor`));
    }
    var o = new tu(this._pt, e.style, t, 0, 1, pl),
      s = 0,
      c = 0,
      l,
      u,
      d,
      f,
      p,
      m,
      h,
      g,
      _,
      v,
      y;
    if (
      ((o.b = n),
      (o.e = r),
      (n += ``),
      (r += ``).substring(0, 6) === `var(--` && (r = tp(e, r.substring(4, r.indexOf(`)`)))),
      r === `auto` &&
        ((m = e.style[t]), (e.style[t] = r), (r = tp(e, t) || r), m ? (e.style[t] = m) : lp(e, t)),
      (l = [n, r]),
      us(l),
      (n = l[0]),
      (r = l[1]),
      (d = n.match(st) || []),
      (r.match(st) || []).length)
    ) {
      for (; (u = st.exec(r)); )
        (h = u[0]),
          (_ = r.substring(s, u.index)),
          p ? (p = (p + 1) % 5) : (_.substr(-5) === `rgba(` || _.substr(-5) === `hsla(`) && (p = 1),
          h !== (m = d[c++] || ``) &&
            ((f = parseFloat(m) || 0),
            (y = m.substr((f + ``).length)),
            h.charAt(1) === `=` && (h = ar(f, h) + y),
            (g = parseFloat(h)),
            (v = h.substr((g + ``).length)),
            (s = st.lastIndex - v.length),
            v || ((v = v || ce.units[t] || y), s === r.length && ((r += v), (o.e += v))),
            y !== v && (f = pp(e, t, m, v) || 0),
            (o._pt = {
              _next: o._pt,
              p: _ || c === 1 ? _ : `,`,
              s: f,
              c: g - f,
              m: (p && p < 4) || t === `zIndex` ? Math.round : 0,
            }));
      o.c = s < r.length ? r.substring(s, r.length) : ``;
    } else o.r = t === `display` && r === `none` ? rf : nf;
    return lt.test(r) && (o.e = 0), (this._pt = o), o;
  },
  gp = { top: `0%`, bottom: `100%`, left: `0%`, right: `100%`, center: `50%` },
  _p = function (e) {
    var t = e.split(` `),
      n = t[0],
      r = t[1] || `50%`;
    return (
      (n === `top` || n === `bottom` || r === `left` || r === `right`) && ((e = n), (n = r), (r = e)),
      (t[0] = gp[n] || n),
      (t[1] = gp[r] || r),
      t.join(` `)
    );
  },
  em = function (e, t) {
    if (t.tween && t.tween._time === t.tween._dur) {
      var n = t.t,
        r = n.style,
        i = t.u,
        a = n._gsap,
        o,
        s,
        c;
      if (i === `all` || i === !0) (r.cssText = ``), (s = 1);
      else
        for (i = i.split(`,`), c = i.length; --c > -1; )
          (o = i[c]), od[o] && ((s = 1), (o = o === `transformOrigin` ? ff : df)), lp(n, o);
      s &&
        (lp(n, df),
        a &&
          (a.svg && n.removeAttribute(`transform`),
          (r.scale = r.rotate = r.translate = `none`),
          cm(n, 1),
          (a.uncache = 1),
          mf(r)));
    }
  },
  tm = {
    clearProps: function (e, t, n, r, i) {
      if (i.data !== `isFromStart`) {
        var a = (e._pt = new tu(e._pt, t, n, 0, 0, em));
        return (a.u = r), (a.pr = -10), (a.tween = i), e._props.push(n), 1;
      }
    },
  },
  nm = [1, 0, 0, 1, 0, 0],
  rm = {},
  im = function (e) {
    return e === `matrix(1, 0, 0, 1, 0, 0)` || e === `none` || !e;
  },
  am = function (e) {
    var t = tp(e, df);
    return im(t) ? nm : t.substr(7).match(ot).map(rr);
  },
  om = function (e, t) {
    var n = e._gsap || er(e),
      r = e.style,
      i = am(e),
      a,
      o,
      s,
      c;
    return n.svg && e.getAttribute(`transform`)
      ? ((s = e.transform.baseVal.consolidate().matrix),
        (i = [s.a, s.b, s.c, s.d, s.e, s.f]).join(`,`) === `1,0,0,1,0,0` ? nm : i)
      : (i === nm &&
          !e.offsetParent &&
          e !== ed &&
          !n.svg &&
          ((s = r.display),
          (r.display = `block`),
          ((a = e.parentNode) && (e.offsetParent || e.getBoundingClientRect().width)) ||
            ((c = 1), (o = e.nextElementSibling), ed.appendChild(e)),
          (i = am(e)),
          s ? (r.display = s) : lp(e, `display`),
          c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : ed.removeChild(e))),
        t && i.length > 6 ? [i[0], i[1], i[4], i[5], i[12], i[13]] : i);
  },
  sm = function (e, t, n, r, i, a) {
    var o = e._gsap,
      s = i || om(e, !0),
      c = o.xOrigin || 0,
      l = o.yOrigin || 0,
      u = o.xOffset || 0,
      d = o.yOffset || 0,
      f = s[0],
      p = s[1],
      m = s[2],
      h = s[3],
      g = s[4],
      _ = s[5],
      v = t.split(` `),
      y = parseFloat(v[0]) || 0,
      b = parseFloat(v[1]) || 0,
      x,
      S,
      C,
      w;
    n
      ? s !== nm &&
        (S = f * h - p * m) &&
        ((C = (h / S) * y + b * (-m / S) + (m * _ - h * g) / S),
        (w = y * (-p / S) + (f / S) * b - (f * _ - p * g) / S),
        (y = C),
        (b = w))
      : ((x = sp(e)),
        (y = x.x + (~v[0].indexOf(`%`) ? (y / 100) * x.width : y)),
        (b = x.y + (~(v[1] || v[0]).indexOf(`%`) ? (b / 100) * x.height : b))),
      r || (r !== !1 && o.smooth)
        ? ((g = y - c),
          (_ = b - l),
          (o.xOffset = u + (g * f + _ * m) - g),
          (o.yOffset = d + (g * p + _ * h) - _))
        : (o.xOffset = o.yOffset = 0),
      (o.xOrigin = y),
      (o.yOrigin = b),
      (o.smooth = !!r),
      (o.origin = t),
      (o.originIsAbsolute = !!n),
      (e.style[ff] = `0px 0px`),
      a &&
        (up(a, o, `xOrigin`, c, y),
        up(a, o, `yOrigin`, l, b),
        up(a, o, `xOffset`, u, o.xOffset),
        up(a, o, `yOffset`, d, o.yOffset)),
      e.setAttribute(`data-svg-origin`, y + ` ` + b);
  },
  cm = function (e, t) {
    var n = e._gsap || new sc(e);
    if (`x` in n && !t && !n.uncache) return n;
    var r = e.style,
      i = n.scaleX < 0,
      a = getComputedStyle(e),
      o = tp(e, ff) || `0`,
      s = (c = l = f = p = m = h = g = _ = 0),
      c,
      l,
      u = (d = 1),
      d,
      f,
      p,
      m,
      h,
      g,
      _,
      v,
      y,
      b,
      x,
      S,
      C,
      w,
      T,
      E,
      D,
      O,
      k,
      A,
      j,
      ee,
      te,
      M,
      ne,
      re,
      N,
      ie;
    return (
      (n.svg = !!(e.getCTM && cp(e))),
      a.translate &&
        ((a.translate !== `none` || a.scale !== `none` || a.rotate !== `none`) &&
          (r[df] =
            (a.translate === `none`
              ? ``
              : `translate3d(` + (a.translate + ` 0 0`).split(` `).slice(0, 3).join(`, `) + `) `) +
            (a.rotate === `none` ? `` : `rotate(` + a.rotate + `) `) +
            (a.scale === `none` ? `` : `scale(` + a.scale.split(` `).join(`,`) + `) `) +
            (a[df] === `none` ? `` : a[df])),
        (r.scale = r.rotate = r.translate = `none`)),
      (b = om(e, n.svg)),
      n.svg &&
        (n.uncache
          ? ((j = e.getBBox()), (o = n.xOrigin - j.x + `px ` + (n.yOrigin - j.y) + `px`), (A = ``))
          : (A = !t && e.getAttribute(`data-svg-origin`)),
        sm(e, A || o, !!A || n.originIsAbsolute, n.smooth !== !1, b)),
      (v = n.xOrigin || 0),
      (y = n.yOrigin || 0),
      b !== nm &&
        ((w = b[0]),
        (T = b[1]),
        (E = b[2]),
        (D = b[3]),
        (s = O = b[4]),
        (c = k = b[5]),
        b.length === 6
          ? ((u = Math.sqrt(w * w + T * T)),
            (d = Math.sqrt(D * D + E * E)),
            (f = w || T ? ld(T, w) * sd : 0),
            (h = E || D ? ld(E, D) * sd + f : 0) && (d *= Math.abs(Math.cos(h * cd))),
            n.svg && ((s -= v - (v * w + y * E)), (c -= y - (v * T + y * D))))
          : ((ie = b[6]),
            (re = b[7]),
            (te = b[8]),
            (M = b[9]),
            (ne = b[10]),
            (N = b[11]),
            (s = b[12]),
            (c = b[13]),
            (l = b[14]),
            (x = ld(ie, ne)),
            (p = x * sd),
            x &&
              ((S = Math.cos(-x)),
              (C = Math.sin(-x)),
              (A = O * S + te * C),
              (j = k * S + M * C),
              (ee = ie * S + ne * C),
              (te = O * -C + te * S),
              (M = k * -C + M * S),
              (ne = ie * -C + ne * S),
              (N = re * -C + N * S),
              (O = A),
              (k = j),
              (ie = ee)),
            (x = ld(-E, ne)),
            (m = x * sd),
            x &&
              ((S = Math.cos(-x)),
              (C = Math.sin(-x)),
              (A = w * S - te * C),
              (j = T * S - M * C),
              (ee = E * S - ne * C),
              (N = D * C + N * S),
              (w = A),
              (T = j),
              (E = ee)),
            (x = ld(T, w)),
            (f = x * sd),
            x &&
              ((S = Math.cos(x)),
              (C = Math.sin(x)),
              (A = w * S + T * C),
              (j = O * S + k * C),
              (T = T * S - w * C),
              (k = k * S - O * C),
              (w = A),
              (O = j)),
            p && Math.abs(p) + Math.abs(f) > 359.9 && ((p = f = 0), (m = 180 - m)),
            (u = rr(Math.sqrt(w * w + T * T + E * E))),
            (d = rr(Math.sqrt(k * k + ie * ie))),
            (x = ld(O, k)),
            (h = Math.abs(x) > 2e-4 ? x * sd : 0),
            (_ = N ? 1 / (N < 0 ? -N : N) : 0)),
        n.svg &&
          ((A = e.getAttribute(`transform`)),
          (n.forceCSS = e.setAttribute(`transform`, ``) || !im(tp(e, df))),
          A && e.setAttribute(`transform`, A))),
      Math.abs(h) > 90 &&
        Math.abs(h) < 270 &&
        (i
          ? ((u *= -1), (h += f <= 0 ? 180 : -180), (f += f <= 0 ? 180 : -180))
          : ((d *= -1), (h += h <= 0 ? 180 : -180))),
      (t ||= n.uncache),
      (n.x =
        s -
        ((n.xPercent =
          s && ((!t && n.xPercent) || (Math.round(e.offsetWidth / 2) === Math.round(-s) ? -50 : 0)))
          ? (e.offsetWidth * n.xPercent) / 100
          : 0) +
        `px`),
      (n.y =
        c -
        ((n.yPercent =
          c && ((!t && n.yPercent) || (Math.round(e.offsetHeight / 2) === Math.round(-c) ? -50 : 0)))
          ? (e.offsetHeight * n.yPercent) / 100
          : 0) +
        `px`),
      (n.z = l + `px`),
      (n.scaleX = rr(u)),
      (n.scaleY = rr(d)),
      (n.rotation = rr(f) + `deg`),
      (n.rotationX = rr(p) + `deg`),
      (n.rotationY = rr(m) + `deg`),
      (n.skewX = h + `deg`),
      (n.skewY = g + `deg`),
      (n.transformPerspective = _ + `px`),
      (n.zOrigin = parseFloat(o.split(` `)[2]) || (!t && n.zOrigin) || 0) && (r[ff] = lm(o)),
      (n.xOffset = n.yOffset = 0),
      (n.force3D = ce.force3D),
      (n.renderTransform = n.svg ? gm : _f ? hm : dm),
      (n.uncache = 0),
      n
    );
  },
  lm = function (e) {
    return (e = e.split(` `))[0] + ` ` + e[1];
  },
  um = function (e, t, n) {
    var r = ua(t);
    return rr(parseFloat(t) + parseFloat(pp(e, `x`, n + `px`, r))) + r;
  },
  dm = function (e, t) {
    (t.z = `0px`), (t.rotationY = t.rotationX = `0deg`), (t.force3D = 0), hm(e, t);
  },
  fm = `0deg`,
  pm = `0px`,
  mm = `) `,
  hm = function (e, t) {
    var n = t || this,
      r = n.xPercent,
      i = n.yPercent,
      a = n.x,
      o = n.y,
      s = n.z,
      c = n.rotation,
      l = n.rotationY,
      u = n.rotationX,
      d = n.skewX,
      f = n.skewY,
      p = n.scaleX,
      m = n.scaleY,
      h = n.transformPerspective,
      g = n.force3D,
      _ = n.target,
      v = n.zOrigin,
      y = ``,
      b = (g === `auto` && e && e !== 1) || g === !0;
    if (v && (u !== fm || l !== fm)) {
      var x = parseFloat(l) * cd,
        S = Math.sin(x),
        C = Math.cos(x),
        w;
      (x = parseFloat(u) * cd),
        (w = Math.cos(x)),
        (a = um(_, a, S * w * -v)),
        (o = um(_, o, -Math.sin(x) * -v)),
        (s = um(_, s, C * w * -v + v));
    }
    h !== pm && (y += `perspective(` + h + mm),
      (r || i) && (y += `translate(` + r + `%, ` + i + `%) `),
      (b || a !== pm || o !== pm || s !== pm) &&
        (y +=
          s !== pm || b ? `translate3d(` + a + `, ` + o + `, ` + s + `) ` : `translate(` + a + `, ` + o + mm),
      c !== fm && (y += `rotate(` + c + mm),
      l !== fm && (y += `rotateY(` + l + mm),
      u !== fm && (y += `rotateX(` + u + mm),
      (d !== fm || f !== fm) && (y += `skew(` + d + `, ` + f + mm),
      (p !== 1 || m !== 1) && (y += `scale(` + p + `, ` + m + mm),
      (_.style[df] = y || `translate(0, 0)`);
  },
  gm = function (e, t) {
    var n = t || this,
      r = n.xPercent,
      i = n.yPercent,
      a = n.x,
      o = n.y,
      s = n.rotation,
      c = n.skewX,
      l = n.skewY,
      u = n.scaleX,
      d = n.scaleY,
      f = n.target,
      p = n.xOrigin,
      m = n.yOrigin,
      h = n.xOffset,
      g = n.yOffset,
      _ = n.forceCSS,
      v = parseFloat(a),
      y = parseFloat(o),
      b,
      x,
      S,
      C,
      w;
    (s = parseFloat(s)),
      (c = parseFloat(c)),
      (l = parseFloat(l)) && ((l = parseFloat(l)), (c += l), (s += l)),
      s || c
        ? ((s *= cd),
          (c *= cd),
          (b = Math.cos(s) * u),
          (x = Math.sin(s) * u),
          (S = Math.sin(s - c) * -d),
          (C = Math.cos(s - c) * d),
          c &&
            ((l *= cd),
            (w = Math.tan(c - l)),
            (w = Math.sqrt(1 + w * w)),
            (S *= w),
            (C *= w),
            l && ((w = Math.tan(l)), (w = Math.sqrt(1 + w * w)), (b *= w), (x *= w))),
          (b = rr(b)),
          (x = rr(x)),
          (S = rr(S)),
          (C = rr(C)))
        : ((b = u), (C = d), (x = S = 0)),
      ((v && !~(a + ``).indexOf(`px`)) || (y && !~(o + ``).indexOf(`px`))) &&
        ((v = pp(f, `x`, a, `px`)), (y = pp(f, `y`, o, `px`))),
      (p || m || h || g) && ((v = rr(v + p - (p * b + m * S) + h)), (y = rr(y + m - (p * x + m * C) + g))),
      (r || i) && ((w = f.getBBox()), (v = rr(v + (r / 100) * w.width)), (y = rr(y + (i / 100) * w.height))),
      (w = `matrix(` + b + `,` + x + `,` + S + `,` + C + `,` + v + `,` + y + `)`),
      f.setAttribute(`transform`, w),
      _ && (f.style[df] = w);
  },
  _m = function (e, t, n, r, i) {
    var a = B(i),
      o = parseFloat(i) * (a && ~i.indexOf(`rad`) ? sd : 1) - r,
      s = r + o + `deg`,
      c,
      l;
    return (
      a &&
        ((c = i.split(`_`)[1]) === `short` && (o %= 360) != o % 180 && (o += o < 0 ? 360 : -360),
        c === `cw` && o < 0
          ? (o = ((o + 360 * ud) % 360) - ~~(o / 360) * 360)
          : c === `ccw` && o > 0 && (o = ((o - 360 * ud) % 360) - ~~(o / 360) * 360)),
      (e._pt = l = new tu(e._pt, t, n, r, o, gd)),
      (l.e = s),
      (l.u = `deg`),
      e._props.push(n),
      l
    );
  },
  eh = function (e, t) {
    for (var n in t) e[n] = t[n];
    return e;
  },
  th = function (e, t, n) {
    var r = eh({}, n._gsap),
      i = n.style,
      a,
      o,
      s,
      c,
      l,
      u,
      d,
      f;
    for (o in (r.svg
      ? ((s = n.getAttribute(`transform`)),
        n.setAttribute(`transform`, ``),
        (i[df] = t),
        (a = cm(n, 1)),
        lp(n, df),
        n.setAttribute(`transform`, s))
      : ((s = getComputedStyle(n)[df]), (i[df] = t), (a = cm(n, 1)), (i[df] = s)),
    od))
      (s = r[o]),
        (c = a[o]),
        s !== c &&
          `perspective,force3D,transformOrigin,svgOrigin`.indexOf(o) < 0 &&
          ((d = ua(s)),
          (f = ua(c)),
          (l = d === f ? parseFloat(s) : pp(n, o, s, f)),
          (u = parseFloat(c)),
          (e._pt = new tu(e._pt, a, o, l, u - l, hd)),
          (e._pt.u = f || 0),
          e._props.push(o));
    eh(a, r);
  };
nr(`padding,margin,Width,Radius`, function (e, t) {
  var n = `Right`,
    r = `Bottom`,
    i = `Left`,
    a = (t < 3 ? [`Top`, n, r, i] : [`Top` + i, `Top` + n, r + n, r + i]).map(function (n) {
      return t < 2 ? e + n : `border` + n + e;
    });
  tm[t > 1 ? `border` + e : e] = function (e, t, n, r, i) {
    var o, s;
    if (arguments.length < 4)
      return (
        (o = a.map(function (t) {
          return mp(e, t, n);
        })),
        (s = o.join(` `)).split(o[0]).length === 5 ? o[0] : s
      );
    (o = (r + ``).split(` `)),
      (s = {}),
      a.forEach(function (e, t) {
        return (s[e] = o[t] = o[t] || o[((t - 1) / 2) | 0]);
      }),
      e.init(t, s, i);
  };
});
var nh = {
  name: `css`,
  register: ip,
  targetTest: function (e) {
    return e.style && e.nodeType;
  },
  init: function (e, t, n, r, i) {
    var a = this._props,
      o = e.style,
      s = n.vars.startAt,
      c,
      l,
      u,
      d,
      f,
      p,
      m,
      h,
      g,
      _,
      v,
      y,
      b,
      x,
      S,
      C,
      w;
    for (m in (td || ip(),
    (this.styles = this.styles || gf(e)),
    (C = this.styles.props),
    (this.tween = n),
    t))
      if (m !== `autoRound` && ((l = t[m]), !(fn[m] && pc(m, t, n, r, e, i)))) {
        if (
          ((f = typeof l),
          (p = tm[m]),
          f === `function` && ((l = l.call(n, r, e, i)), (f = typeof l)),
          f === `string` && ~l.indexOf(`random(`) && (l = uo(l)),
          p)
        )
          p(this, e, m, l, n) && (S = 1);
        else if (m.substr(0, 2) === `--`)
          (c = (getComputedStyle(e).getPropertyValue(m) + ``).trim()),
            (l += ``),
            (cs.lastIndex = 0),
            cs.test(c) || ((h = ua(c)), (g = ua(l)) ? h !== g && (c = pp(e, m, c, g) + g) : h && (l += h)),
            this.add(o, `setProperty`, c, l, r, i, 0, 0, m),
            a.push(m),
            C.push(m, 0, o[m]);
        else if (f !== `undefined`) {
          if (
            (s && m in s
              ? ((c = typeof s[m] == `function` ? s[m].call(n, r, e, i) : s[m]),
                B(c) && ~c.indexOf(`random(`) && (c = uo(c)),
                ua(c + ``) || c === `auto` || (c += ce.units[m] || ua(mp(e, m)) || ``),
                (c + ``).charAt(1) === `=` && (c = mp(e, m)))
              : (c = mp(e, m)),
            (d = parseFloat(c)),
            (_ = f === `string` && l.charAt(1) === `=` && l.substr(0, 2)) && (l = l.substr(2)),
            (u = parseFloat(l)),
            m in md &&
              (m === `autoAlpha` &&
                (d === 1 && mp(e, `visibility`) === `hidden` && u && (d = 0),
                C.push(`visibility`, 0, o.visibility),
                up(this, o, `visibility`, d ? `inherit` : `hidden`, u ? `inherit` : `hidden`, !u)),
              m !== `scale` && m !== `transform` && ~(m = md[m]).indexOf(`,`) && (m = m.split(`,`)[0])),
            (v = m in od))
          ) {
            if ((this.styles.save(m), (w = l), f === `string` && l.substring(0, 6) === `var(--`)) {
              if ((l = tp(e, l.substring(4, l.indexOf(`)`)))).substring(0, 5) === `calc(`) {
                var T = e.style.perspective;
                (e.style.perspective = l),
                  (l = tp(e, `perspective`)),
                  T ? (e.style.perspective = T) : lp(e, `perspective`);
              }
              u = parseFloat(l);
            }
            if (
              (y ||
                (((b = e._gsap).renderTransform && !t.parseTransform) || cm(e, t.parseTransform),
                (x = t.smoothOrigin !== !1 && b.smooth),
                (y = this._pt = new tu(this._pt, o, df, 0, 1, b.renderTransform, b, 0, -1)),
                (y.dep = 1)),
              m === `scale`)
            )
              (this._pt = new tu(
                this._pt,
                b,
                `scaleY`,
                b.scaleY,
                (_ ? ar(b.scaleY, _ + u) : u) - b.scaleY || 0,
                hd,
              )),
                (this._pt.u = 0),
                a.push(`scaleY`, m),
                (m += `X`);
            else if (m === `transformOrigin`) {
              C.push(ff, 0, o[ff]),
                (l = _p(l)),
                b.svg
                  ? sm(e, l, 0, x, 0, this)
                  : ((g = parseFloat(l.split(` `)[2]) || 0) !== b.zOrigin &&
                      up(this, b, `zOrigin`, b.zOrigin, g),
                    up(this, o, m, lm(c), lm(l)));
              continue;
            } else if (m === `svgOrigin`) {
              sm(e, l, 1, x, 0, this);
              continue;
            } else if (m in rm) {
              _m(this, b, m, d, _ ? ar(d, _ + l) : l);
              continue;
            } else if (m === `smoothOrigin`) {
              up(this, b, `smooth`, b.smooth, l);
              continue;
            } else if (m === `force3D`) {
              b[m] = l;
              continue;
            } else if (m === `transform`) {
              th(this, l, e);
              continue;
            }
          } else m in o || (m = rp(m) || m);
          if (v || ((u || u === 0) && (d || d === 0) && !pd.test(l) && m in o))
            (h = (c + ``).substr((d + ``).length)),
              (u ||= 0),
              (g = ua(l) || (m in ce.units ? ce.units[m] : h)),
              h !== g && (d = pp(e, m, c, g)),
              (this._pt = new tu(
                this._pt,
                v ? b : o,
                m,
                d,
                (_ ? ar(d, _ + u) : u) - d,
                !v && (g === `px` || m === `zIndex`) && t.autoRound !== !1 ? tf : hd,
              )),
              (this._pt.u = g || 0),
              v && w !== l
                ? ((this._pt.b = c), (this._pt.e = w), (this._pt.r = ef))
                : h !== g && g !== `%` && ((this._pt.b = c), (this._pt.r = _d));
          else if (m in o) hp.call(this, e, m, c, _ ? _ + l : l);
          else if (m in e) this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
          else if (m !== `parseTransform`) {
            en(m, l);
            continue;
          }
          v ||
            (m in o
              ? C.push(m, 0, o[m])
              : typeof e[m] == `function`
                ? C.push(m, 2, e[m]())
                : C.push(m, 1, c || e[m])),
            a.push(m);
        }
      }
    S && eu(this);
  },
  render: function (e, t) {
    if (t.tween._time || !id()) for (var n = t._pt; n; ) n.r(e, n.d), (n = n._next);
    else t.styles.revert();
  },
  get: mp,
  aliases: md,
  getSetter: function (e, t, n) {
    var r = md[t];
    return (
      r && r.indexOf(`,`) < 0 && (t = r),
      t in od && t !== ff && (e._gsap.x || mp(e, `x`))
        ? n && rd === n
          ? t === `scale`
            ? cf
            : sf
          : (rd = n || {}) && (t === `scale` ? lf : uf)
        : e.style && !_e(e.style[t])
          ? af
          : ~t.indexOf(`-`)
            ? of
            : ul(e, t)
    );
  },
  core: { _removeProperty: lp, _getMatrix: om },
};
(hu.utils.checkPrefix = rp),
  (hu.core.getStyleSaver = gf),
  (function (e, t, n, r) {
    var i = nr(e + `,` + t + `,` + n, function (e) {
      od[e] = 1;
    });
    nr(t, function (e) {
      (ce.units[e] = `deg`), (rm[e] = 1);
    }),
      (md[i[13]] = e + `,` + t),
      nr(r, function (e) {
        var t = e.split(`:`);
        md[t[1]] = i[t[0]];
      });
  })(
    `x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,
    `rotation,rotationX,rotationY,skewX,skewY`,
    `transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,
    `0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`,
  ),
  nr(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`, function (e) {
    ce.units[e] = `px`;
  }),
  hu.registerPlugin(nh);
var rh = hu.registerPlugin(nh) || hu;
rh.core.Tween;
function ih(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    (r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, r.key, r);
  }
}
var ah,
  oh,
  sh,
  ch,
  lh,
  uh,
  dh,
  fh,
  ph,
  mh,
  hh,
  gh,
  _h,
  eg = function () {
    return ah || (typeof window < `u` && (ah = window.gsap) && ah.registerPlugin && ah);
  },
  tg = 1,
  ng = [],
  q = [],
  rg = [],
  ig = Date.now,
  ag = function (e, t) {
    return t;
  },
  og = function () {
    var e = ph.core,
      t = e.bridge || {},
      n = e._scrollers,
      r = e._proxies;
    n.push.apply(n, q),
      r.push.apply(r, rg),
      (q = n),
      (rg = r),
      (ag = function (e, n) {
        return t[e](n);
      });
  },
  sg = function (e, t) {
    return ~rg.indexOf(e) && rg[rg.indexOf(e) + 1][t];
  },
  cg = function (e) {
    return !!~mh.indexOf(e);
  },
  lg = function (e, t, n, r, i) {
    return e.addEventListener(t, n, { passive: r !== !1, capture: !!i });
  },
  ug = function (e, t, n, r) {
    return e.removeEventListener(t, n, !!r);
  },
  dg = `scrollLeft`,
  fg = `scrollTop`,
  pg = function () {
    return (hh && hh.isPressed) || q.cache++;
  },
  mg = function (e, t) {
    var n = function n(r) {
      if (r || r === 0) {
        tg && sh.history.scrollRestoration !== `manual` && (sh.history.scrollRestoration = `manual`);
        var i = hh && hh.isPressed;
        (r = n.v = Math.round(r) || (hh && hh.iOS ? 1 : 0)), e(r), (n.cacheID = q.cache), i && ag(`ss`, r);
      } else (t || q.cache !== n.cacheID || ag(`ref`)) && ((n.cacheID = q.cache), (n.v = e()));
      return n.v + n.offset;
    };
    return (n.offset = 0), e && n;
  },
  hg = {
    s: dg,
    p: `left`,
    p2: `Left`,
    os: `right`,
    os2: `Right`,
    d: `width`,
    d2: `Width`,
    a: `x`,
    sc: mg(function (e) {
      return arguments.length ? sh.scrollTo(e, gg.sc()) : sh.pageXOffset || ch[dg] || lh[dg] || uh[dg] || 0;
    }),
  },
  gg = {
    s: fg,
    p: `top`,
    p2: `Top`,
    os: `bottom`,
    os2: `Bottom`,
    d: `height`,
    d2: `Height`,
    a: `y`,
    op: hg,
    sc: mg(function (e) {
      return arguments.length ? sh.scrollTo(hg.sc(), e) : sh.pageYOffset || ch[fg] || lh[fg] || uh[fg] || 0;
    }),
  },
  _g = function (e, t) {
    return (
      ((t && t._ctx && t._ctx.selector) || ah.utils.toArray)(e)[0] ||
      (typeof e == `string` && ah.config().nullTargetWarn !== !1
        ? console.warn(`Element not found:`, e)
        : null)
    );
  },
  e_ = function (e, t) {
    for (var n = t.length; n--; ) if (t[n] === e || t[n].contains(e)) return !0;
    return !1;
  },
  t_ = function (e, t) {
    var n = t.s,
      r = t.sc;
    cg(e) && (e = ch.scrollingElement || lh);
    var i = q.indexOf(e),
      a = r === gg.sc ? 1 : 2;
    !~i && (i = q.push(e) - 1), q[i + a] || lg(e, `scroll`, pg);
    var o = q[i + a],
      s =
        o ||
        (q[i + a] =
          mg(sg(e, n), !0) ||
          (cg(e)
            ? r
            : mg(function (t) {
                return arguments.length ? (e[n] = t) : e[n];
              })));
    return (s.target = e), o || (s.smooth = ah.getProperty(e, `scrollBehavior`) === `smooth`), s;
  },
  n_ = function (e, t, n) {
    var r = e,
      i = e,
      a = ig(),
      o = a,
      s = t || 50,
      c = Math.max(500, s * 3),
      l = function (e, t) {
        var c = ig();
        t || c - a > s
          ? ((i = r), (r = e), (o = a), (a = c))
          : n
            ? (r += e)
            : (r = i + ((e - i) / (c - o)) * (a - o));
      };
    return {
      update: l,
      reset: function () {
        (i = r = n ? 0 : r), (o = a = 0);
      },
      getVelocity: function (e) {
        var t = o,
          s = i,
          u = ig();
        return (
          (e || e === 0) && e !== r && l(e),
          a === o || u - o > c ? 0 : ((r + (n ? s : -s)) / ((n ? u : a) - t)) * 1e3
        );
      },
    };
  },
  r_ = function (e, t) {
    return (
      t && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(),
      e.changedTouches ? e.changedTouches[0] : e
    );
  },
  i_ = function (e) {
    var t = Math.max.apply(Math, e),
      n = Math.min.apply(Math, e);
    return Math.abs(t) >= Math.abs(n) ? t : n;
  },
  a_ = function () {
    (ph = ah.core.globals().ScrollTrigger) && ph.core && og();
  },
  o_ = function (e) {
    return (
      (ah = e || eg()),
      !oh &&
        ah &&
        typeof document < `u` &&
        document.body &&
        ((sh = window),
        (ch = document),
        (lh = ch.documentElement),
        (uh = ch.body),
        (mh = [sh, ch, lh, uh]),
        ah.utils.clamp,
        (_h = ah.core.context || function () {}),
        (fh = `onpointerenter` in uh ? `pointer` : `mouse`),
        (dh = s_.isTouch =
          sh.matchMedia && sh.matchMedia(`(hover: none), (pointer: coarse)`).matches
            ? 1
            : `ontouchstart` in sh || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0
              ? 2
              : 0),
        (gh = s_.eventTypes =
          (
            `ontouchstart` in lh
              ? `touchstart,touchmove,touchcancel,touchend`
              : `onpointerdown` in lh
                ? `pointerdown,pointermove,pointercancel,pointerup`
                : `mousedown,mousemove,mouseup,mouseup`
          ).split(`,`)),
        setTimeout(function () {
          return (tg = 0);
        }, 500),
        (oh = 1)),
      ph || a_(),
      oh
    );
  };
(hg.op = gg), (q.cache = 0);
var s_ = (function () {
  function e(e) {
    this.init(e);
  }
  var t = e.prototype;
  return (
    (t.init = function (e) {
      oh || o_(ah) || console.warn(`Please gsap.registerPlugin(Observer)`), ph || a_();
      var t = e.tolerance,
        n = e.dragMinimum,
        r = e.type,
        i = e.target,
        a = e.lineHeight,
        o = e.debounce,
        s = e.preventDefault,
        c = e.onStop,
        l = e.onStopDelay,
        u = e.ignore,
        d = e.wheelSpeed,
        f = e.event,
        p = e.onDragStart,
        m = e.onDragEnd,
        h = e.onDrag,
        g = e.onPress,
        _ = e.onRelease,
        v = e.onRight,
        y = e.onLeft,
        b = e.onUp,
        x = e.onDown,
        S = e.onChangeX,
        C = e.onChangeY,
        w = e.onChange,
        T = e.onToggleX,
        E = e.onToggleY,
        D = e.onHover,
        O = e.onHoverEnd,
        k = e.onMove,
        A = e.ignoreCheck,
        j = e.isNormalizer,
        ee = e.onGestureStart,
        te = e.onGestureEnd,
        M = e.onWheel,
        ne = e.onEnable,
        re = e.onDisable,
        N = e.onClick,
        ie = e.scrollSpeed,
        ae = e.capture,
        oe = e.allowClicks,
        se = e.lockAxis,
        ce = e.onLockAxis;
      (this.target = i = _g(i) || lh),
        (this.vars = e),
        (u &&= ah.utils.toArray(u)),
        (t ||= 1e-9),
        (n ||= 0),
        (d ||= 1),
        (ie ||= 1),
        (r ||= `wheel,touch,pointer`),
        (o = o !== !1),
        (a ||= parseFloat(sh.getComputedStyle(uh).lineHeight) || 22);
      var P,
        le,
        F,
        I,
        L,
        R,
        ue,
        z = this,
        de = 0,
        fe = 0,
        pe = e.passive || (!s && e.passive !== !1),
        me = t_(i, hg),
        B = t_(i, gg),
        he = me(),
        ge = B(),
        _e = ~r.indexOf(`touch`) && !~r.indexOf(`pointer`) && gh[0] === `pointerdown`,
        V = cg(i),
        H = i.ownerDocument || ch,
        et = [0, 0, 0],
        U = [0, 0, 0],
        tt = 0,
        nt = function () {
          return (tt = ig());
        },
        rt = function (e, t) {
          return (
            ((z.event = e) && u && e_(e.target, u)) ||
            (t && _e && e.pointerType !== `touch`) ||
            (A && A(e, t))
          );
        },
        it = function () {
          z._vx.reset(), z._vy.reset(), le.pause(), c && c(z);
        },
        at = function () {
          var e = (z.deltaX = i_(et)),
            n = (z.deltaY = i_(U)),
            r = Math.abs(e) >= t,
            i = Math.abs(n) >= t;
          w && (r || i) && w(z, e, n, et, U),
            r &&
              (v && z.deltaX > 0 && v(z),
              y && z.deltaX < 0 && y(z),
              S && S(z),
              T && z.deltaX < 0 != de < 0 && T(z),
              (de = z.deltaX),
              (et[0] = et[1] = et[2] = 0)),
            i &&
              (x && z.deltaY > 0 && x(z),
              b && z.deltaY < 0 && b(z),
              C && C(z),
              E && z.deltaY < 0 != fe < 0 && E(z),
              (fe = z.deltaY),
              (U[0] = U[1] = U[2] = 0)),
            (I || F) && (k && k(z), (F &&= (p && F === 1 && p(z), h && h(z), 0)), (I = !1)),
            R && !(R = !1) && ce && ce(z),
            (L &&= (M(z), !1)),
            (P = 0);
        },
        ot = function (e, t, n) {
          (et[n] += e),
            (U[n] += t),
            z._vx.update(e),
            z._vy.update(t),
            o ? (P ||= requestAnimationFrame(at)) : at();
        },
        st = function (e, t) {
          se && !ue && ((z.axis = ue = Math.abs(e) > Math.abs(t) ? `x` : `y`), (R = !0)),
            ue !== `y` && ((et[2] += e), z._vx.update(e, !0)),
            ue !== `x` && ((U[2] += t), z._vy.update(t, !0)),
            o ? (P ||= requestAnimationFrame(at)) : at();
        },
        ct = function (e) {
          if (!rt(e, 1)) {
            e = r_(e, s);
            var t = e.clientX,
              r = e.clientY,
              i = t - z.x,
              a = r - z.y,
              o = z.isDragging;
            (z.x = t),
              (z.y = r),
              (o || ((i || a) && (Math.abs(z.startX - t) >= n || Math.abs(z.startY - r) >= n))) &&
                ((F ||= o ? 2 : 1), o || (z.isDragging = !0), st(i, a));
          }
        },
        lt = (z.onPress = function (e) {
          rt(e, 1) ||
            (e && e.button) ||
            ((z.axis = ue = null),
            le.pause(),
            (z.isPressed = !0),
            (e = r_(e)),
            (de = fe = 0),
            (z.startX = z.x = e.clientX),
            (z.startY = z.y = e.clientY),
            z._vx.reset(),
            z._vy.reset(),
            lg(j ? i : H, gh[1], ct, pe, !0),
            (z.deltaX = z.deltaY = 0),
            g && g(z));
        }),
        ut = (z.onRelease = function (e) {
          if (!rt(e, 1)) {
            ug(j ? i : H, gh[1], ct, !0);
            var t = !isNaN(z.y - z.startY),
              n = z.isDragging,
              r = n && (Math.abs(z.x - z.startX) > 3 || Math.abs(z.y - z.startY) > 3),
              a = r_(e);
            !r &&
              t &&
              (z._vx.reset(),
              z._vy.reset(),
              s &&
                oe &&
                ah.delayedCall(0.08, function () {
                  if (ig() - tt > 300 && !e.defaultPrevented) {
                    if (e.target.click) e.target.click();
                    else if (H.createEvent) {
                      var t = H.createEvent(`MouseEvents`);
                      t.initMouseEvent(
                        `click`,
                        !0,
                        !0,
                        sh,
                        1,
                        a.screenX,
                        a.screenY,
                        a.clientX,
                        a.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null,
                      ),
                        e.target.dispatchEvent(t);
                    }
                  }
                })),
              (z.isDragging = z.isGesturing = z.isPressed = !1),
              c && n && !j && le.restart(!0),
              F && at(),
              m && n && m(z),
              _ && _(z, r);
          }
        }),
        W = function (e) {
          return e.touches && e.touches.length > 1 && (z.isGesturing = !0) && ee(e, z.isDragging);
        },
        G = function () {
          return (z.isGesturing = !1) || te(z);
        },
        dt = function (e) {
          if (!rt(e)) {
            var t = me(),
              n = B();
            ot((t - he) * ie, (n - ge) * ie, 1), (he = t), (ge = n), c && le.restart(!0);
          }
        },
        ft = function (e) {
          if (!rt(e)) {
            (e = r_(e, s)), M && (L = !0);
            var t = (e.deltaMode === 1 ? a : e.deltaMode === 2 ? sh.innerHeight : 1) * d;
            ot(e.deltaX * t, e.deltaY * t, 0), c && !j && le.restart(!0);
          }
        },
        pt = function (e) {
          if (!rt(e)) {
            var t = e.clientX,
              n = e.clientY,
              r = t - z.x,
              i = n - z.y;
            (z.x = t), (z.y = n), (I = !0), c && le.restart(!0), (r || i) && st(r, i);
          }
        },
        mt = function (e) {
          (z.event = e), D(z);
        },
        ht = function (e) {
          (z.event = e), O(z);
        },
        gt = function (e) {
          return rt(e) || (r_(e, s) && N(z));
        };
      (le = z._dc = ah.delayedCall(l || 0.25, it).pause()),
        (z.deltaX = z.deltaY = 0),
        (z._vx = n_(0, 50, !0)),
        (z._vy = n_(0, 50, !0)),
        (z.scrollX = me),
        (z.scrollY = B),
        (z.isDragging = z.isGesturing = z.isPressed = !1),
        _h(this),
        (z.enable = function (e) {
          return (
            z.isEnabled ||
              (lg(V ? H : i, `scroll`, pg),
              r.indexOf(`scroll`) >= 0 && lg(V ? H : i, `scroll`, dt, pe, ae),
              r.indexOf(`wheel`) >= 0 && lg(i, `wheel`, ft, pe, ae),
              ((r.indexOf(`touch`) >= 0 && dh) || r.indexOf(`pointer`) >= 0) &&
                (lg(i, gh[0], lt, pe, ae),
                lg(H, gh[2], ut),
                lg(H, gh[3], ut),
                oe && lg(i, `click`, nt, !0, !0),
                N && lg(i, `click`, gt),
                ee && lg(H, `gesturestart`, W),
                te && lg(H, `gestureend`, G),
                D && lg(i, fh + `enter`, mt),
                O && lg(i, fh + `leave`, ht),
                k && lg(i, fh + `move`, pt)),
              (z.isEnabled = !0),
              (z.isDragging = z.isGesturing = z.isPressed = I = F = !1),
              z._vx.reset(),
              z._vy.reset(),
              (he = me()),
              (ge = B()),
              e && e.type && lt(e),
              ne && ne(z)),
            z
          );
        }),
        (z.disable = function () {
          z.isEnabled &&
            (ng.filter(function (e) {
              return e !== z && cg(e.target);
            }).length || ug(V ? H : i, `scroll`, pg),
            z.isPressed && (z._vx.reset(), z._vy.reset(), ug(j ? i : H, gh[1], ct, !0)),
            ug(V ? H : i, `scroll`, dt, ae),
            ug(i, `wheel`, ft, ae),
            ug(i, gh[0], lt, ae),
            ug(H, gh[2], ut),
            ug(H, gh[3], ut),
            ug(i, `click`, nt, !0),
            ug(i, `click`, gt),
            ug(H, `gesturestart`, W),
            ug(H, `gestureend`, G),
            ug(i, fh + `enter`, mt),
            ug(i, fh + `leave`, ht),
            ug(i, fh + `move`, pt),
            (z.isEnabled = z.isPressed = z.isDragging = !1),
            re && re(z));
        }),
        (z.kill = z.revert =
          function () {
            z.disable();
            var e = ng.indexOf(z);
            e >= 0 && ng.splice(e, 1), hh === z && (hh = 0);
          }),
        ng.push(z),
        j && cg(i) && (hh = z),
        z.enable(f);
    }),
    (function (e, t, n) {
      return t && ih(e.prototype, t), e;
    })(e, [
      {
        key: `velocityX`,
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: `velocityY`,
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    e
  );
})();
(s_.version = `3.15.1`),
  (s_.create = function (e) {
    return new s_(e);
  }),
  (s_.register = o_),
  (s_.getAll = function () {
    return ng.slice();
  }),
  (s_.getById = function (e) {
    return ng.filter(function (t) {
      return t.vars.id === e;
    })[0];
  }),
  eg() && ah.registerPlugin(s_);
var J,
  c_,
  Y,
  l_,
  u_,
  X,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  e1,
  t1,
  n1,
  r1,
  i1,
  a1,
  o1,
  s1,
  c1,
  l1,
  u1,
  d1,
  f1,
  p1,
  m1,
  h1,
  g1,
  _1,
  e0,
  t0,
  n0,
  r0 = 1,
  i0 = Date.now,
  a0 = i0(),
  o0 = 0,
  s0 = 0,
  c0 = function (e, t, n) {
    var r = ov(e) && (e.substr(0, 6) === `clamp(` || e.indexOf(`max`) > -1);
    return (n[`_` + t + `Clamp`] = r), r ? e.substr(6, e.length - 7) : e;
  },
  l0 = function (e, t) {
    return t && (!ov(e) || e.substr(0, 6) !== `clamp(`) ? `clamp(` + e + `)` : e;
  },
  u0 = function e() {
    return s0 && requestAnimationFrame(e);
  },
  d0 = function () {
    return (e1 = 1);
  },
  f0 = function () {
    return (e1 = 0);
  },
  p0 = function (e) {
    return e;
  },
  m0 = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  h0 = function () {
    return typeof window < `u`;
  },
  g0 = function () {
    return J || (h0() && (J = window.gsap) && J.registerPlugin && J);
  },
  _0 = function (e) {
    return !!~d_.indexOf(e);
  },
  ev = function (e) {
    return (e === `Height` ? _1 : Y[`inner` + e]) || u_[`client` + e] || X[`client` + e];
  },
  tv = function (e) {
    return (
      sg(e, `getBoundingClientRect`) ||
      (_0(e)
        ? function () {
            return (l3.width = Y.innerWidth), (l3.height = _1), l3;
          }
        : function () {
            return py(e);
          })
    );
  },
  nv = function (e, t, n) {
    var r = n.d,
      i = n.d2,
      a = n.a;
    return (a = sg(e, `getBoundingClientRect`))
      ? function () {
          return a()[r];
        }
      : function () {
          return (t ? ev(i) : e[`client` + i]) || 0;
        };
  },
  rv = function (e, t) {
    return !t || ~rg.indexOf(e)
      ? tv(e)
      : function () {
          return l3;
        };
  },
  iv = function (e, t) {
    var n = t.s,
      r = t.d2,
      i = t.d,
      a = t.a;
    return Math.max(
      0,
      (n = `scroll` + r) && (a = sg(e, n))
        ? a() - tv(e)()[i]
        : _0(e)
          ? (u_[n] || X[n]) - ev(r)
          : e[n] - e[`offset` + r],
    );
  },
  av = function (e, t) {
    for (var n = 0; n < a1.length; n += 3) (!t || ~t.indexOf(a1[n + 1])) && e(a1[n], a1[n + 1], a1[n + 2]);
  },
  ov = function (e) {
    return typeof e == `string`;
  },
  sv = function (e) {
    return typeof e == `function`;
  },
  cv = function (e) {
    return typeof e == `number`;
  },
  lv = function (e) {
    return typeof e == `object`;
  },
  uv = function (e, t, n) {
    return e && e.progress(+!t) && n && e.pause();
  },
  dv = function (e, t, n) {
    if (e.enabled) {
      var r = e._ctx
        ? e._ctx.add(function () {
            return t(e, n);
          })
        : t(e, n);
      r && r.totalTime && (e.callbackAnimation = r);
    }
  },
  fv = Math.abs,
  pv = `left`,
  mv = `top`,
  hv = `right`,
  gv = `bottom`,
  _v = `width`,
  ey = `height`,
  ty = `Right`,
  ny = `Left`,
  ry = `Top`,
  iy = `Bottom`,
  ay = `padding`,
  oy = `margin`,
  sy = `Width`,
  cy = `Height`,
  ly = `px`,
  uy = function (e) {
    return Y.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
  },
  dy = function (e) {
    var t = uy(e).position;
    e.style.position = t === `absolute` || t === `fixed` ? t : `relative`;
  },
  fy = function (e, t) {
    for (var n in t) n in e || (e[n] = t[n]);
    return e;
  },
  py = function (e, t) {
    var n =
        t &&
        uy(e)[t1] !== `matrix(1, 0, 0, 1, 0, 0)` &&
        J.to(e, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
        }).progress(1),
      r = e.getBoundingClientRect ? e.getBoundingClientRect() : e.scrollingElement.getBoundingClientRect();
    return n && n.progress(0).kill(), r;
  },
  my = function (e, t) {
    var n = t.d2;
    return e[`offset` + n] || e[`client` + n] || 0;
  },
  hy = function (e) {
    var t = [],
      n = e.labels,
      r = e.duration(),
      i;
    for (i in n) t.push(n[i] / r);
    return t;
  },
  gy = function (e) {
    return function (t) {
      return J.utils.snap(hy(e), t);
    };
  },
  _y = function (e) {
    var t = J.utils.snap(e),
      n =
        Array.isArray(e) &&
        e.slice(0).sort(function (e, t) {
          return e - t;
        });
    return n
      ? function (e, r, i) {
          i === void 0 && (i = 0.001);
          var a;
          if (!r) return t(e);
          if (r > 0) {
            for (e -= i, a = 0; a < n.length; a++) if (n[a] >= e) return n[a];
            return n[a - 1];
          }
          for (a = n.length, e += i; a--; ) if (n[a] <= e) return n[a];
          return n[0];
        }
      : function (n, r, i) {
          i === void 0 && (i = 0.001);
          var a = t(n);
          return !r || Math.abs(a - n) < i || a - n < 0 == r < 0 ? a : t(r < 0 ? n - e : n + e);
        };
  },
  e2 = function (e) {
    return function (t, n) {
      return _y(hy(e))(t, n.direction);
    };
  },
  t2 = function (e, t, n, r) {
    return n.split(`,`).forEach(function (n) {
      return e(t, n, r);
    });
  },
  n2 = function (e, t, n, r, i) {
    return e.addEventListener(t, n, { passive: !r, capture: !!i });
  },
  r2 = function (e, t, n, r) {
    return e.removeEventListener(t, n, !!r);
  },
  i2 = function (e, t, n) {
    (n &&= n.wheelHandler) && (e(t, `wheel`, n), e(t, `touchmove`, n));
  },
  a2 = { startColor: `green`, endColor: `red`, indent: 0, fontSize: `16px`, fontWeight: `normal` },
  o2 = { toggleActions: `play`, anticipatePin: 0 },
  s2 = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  c2 = function (e, t) {
    if (ov(e)) {
      var n = e.indexOf(`=`),
        r = ~n ? +(e.charAt(n - 1) + 1) * parseFloat(e.substr(n + 1)) : 0;
      ~n && (e.indexOf(`%`) > n && (r *= t / 100), (e = e.substr(0, n - 1))),
        (e = r + (e in s2 ? s2[e] * t : ~e.indexOf(`%`) ? (parseFloat(e) * t) / 100 : parseFloat(e) || 0));
    }
    return e;
  },
  l2 = function (e, t, n, r, i, a, o, s) {
    var c = i.startColor,
      l = i.endColor,
      u = i.fontSize,
      d = i.indent,
      f = i.fontWeight,
      p = l_.createElement(`div`),
      m = _0(n) || sg(n, `pinType`) === `fixed`,
      h = e.indexOf(`scroller`) !== -1,
      g = m ? X : n.tagName === `IFRAME` ? n.contentDocument.body : n,
      _ = e.indexOf(`start`) !== -1,
      v = _ ? c : l,
      y =
        `border-color:` +
        v +
        `;font-size:` +
        u +
        `;color:` +
        v +
        `;font-weight:` +
        f +
        `;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;
    return (
      (y += `position:` + ((h || s) && m ? `fixed;` : `absolute;`)),
      (h || s || !m) && (y += (r === gg ? hv : gv) + `:` + (a + parseFloat(d)) + `px;`),
      o && (y += `box-sizing:border-box;text-align:left;width:` + o.offsetWidth + `px;`),
      (p._isStart = _),
      p.setAttribute(`class`, `gsap-marker-` + e + (t ? ` marker-` + t : ``)),
      (p.style.cssText = y),
      (p.innerText = t || t === 0 ? e + `-` + t : e),
      g.children[0] ? g.insertBefore(p, g.children[0]) : g.appendChild(p),
      (p._offset = p[`offset` + r.op.d2]),
      u2(p, 0, r, _),
      p
    );
  },
  u2 = function (e, t, n, r) {
    var i = { display: `block` },
      a = n[r ? `os2` : `p2`],
      o = n[r ? `p2` : `os2`];
    (e._isFlipped = r),
      (i[n.a + `Percent`] = r ? -100 : 0),
      (i[n.a] = r ? `1px` : 0),
      (i[`border` + a + sy] = 1),
      (i[`border` + o + sy] = 0),
      (i[n.p] = t + `px`),
      J.set(e, i);
  },
  Z = [],
  d2 = {},
  f2,
  p2 = function () {
    return i0() - o0 > 34 && (f2 ||= requestAnimationFrame(e3));
  },
  m2 = function () {
    (!l1 || !l1.isPressed || l1.startX > X.clientWidth) &&
      (q.cache++, l1 ? (f2 ||= requestAnimationFrame(e3)) : e3(), o0 || n4(`scrollStart`), (o0 = i0()));
  },
  h2 = function () {
    (f1 = Y.innerWidth), (d1 = Y.innerHeight);
  },
  g2 = function (e) {
    q.cache++,
      (e === !0 ||
        (!__ &&
          !c1 &&
          !l_.fullscreenElement &&
          !l_.webkitFullscreenElement &&
          (!u1 || f1 !== Y.innerWidth || Math.abs(Y.innerHeight - d1) > Y.innerHeight * 0.25))) &&
        f_.restart(!0);
  },
  _2 = {},
  e4 = [],
  t4 = function e() {
    return r2(Q, `scrollEnd`, e) || m4(!0);
  },
  n4 = function (e) {
    return (
      (_2[e] &&
        _2[e].map(function (e) {
          return e();
        })) ||
      e4
    );
  },
  r4 = [],
  i4 = function (e) {
    for (var t = 0; t < r4.length; t += 5)
      (!e || (r4[t + 4] && r4[t + 4].query === e)) &&
        ((r4[t].style.cssText = r4[t + 1]),
        r4[t].getBBox && r4[t].setAttribute(`transform`, r4[t + 2] || ``),
        (r4[t + 3].uncache = 1));
  },
  a4 = function () {
    q.cache++,
      q.forEach(function (e) {
        return sv(e) && (e.rec = e());
      });
  },
  o4 = function (e, t) {
    var n;
    for (n1 = 0; n1 < Z.length; n1++)
      (n = Z[n1]) && (!t || n._ctx === t) && (e ? n.kill(1) : n.revert(!0, !0));
    (e0 = !0), t && i4(t), t || n4(`revert`);
  },
  s4 = function (e, t) {
    q.cache++,
      (t || !c4) &&
        q.forEach(function (e) {
          return sv(e) && e.cacheID++ && (e.rec = 0);
        }),
      ov(e) && ((h1 = e), Y.history.scrollRestoration !== e && (Y.history.scrollRestoration = e));
  },
  c4,
  l4 = 0,
  u4,
  d4 = function () {
    if (u4 !== l4) {
      var e = (u4 = l4);
      requestAnimationFrame(function () {
        return e === l4 && m4(!0);
      });
    }
  },
  f4 = function () {
    X.appendChild(g1), (_1 = (!l1 && g1.offsetHeight) || Y.innerHeight), X.removeChild(g1);
  },
  p4 = function (e) {
    return p_(
      `.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`,
    ).forEach(function (t) {
      return (t.style.display = e ? `none` : `block`);
    });
  },
  m4 = function (e, t) {
    if (((u_ = l_.documentElement), (X = l_.body), (d_ = [Y, l_, u_, X]), o0 && !e && !e0))
      n2(Q, `scrollEnd`, t4);
    else {
      f4(), (c4 = Q.isRefreshing = !0), e0 || a4();
      var n = n4(`refreshInit`);
      o1 && Q.sort(),
        t || o4(),
        q.forEach(function (e) {
          sv(e) && (e.smooth && (e.target.style.scrollBehavior = `auto`), e(0));
        }),
        Z.slice(0).forEach(function (e) {
          return e.refresh();
        }),
        (e0 = !1),
        Z.forEach(function (e) {
          if (e._subPinOffset && e.pin) {
            var t = e.vars.horizontal ? `offsetWidth` : `offsetHeight`,
              n = e.pin[t];
            e.revert(!0, 1), e.adjustPinSpacing(e.pin[t] - n), e.refresh();
          }
        }),
        (t0 = 1),
        p4(!0),
        Z.forEach(function (e) {
          var t = iv(e.scroller, e._dir),
            n = e.vars.end === `max` || (e._endClamp && e.end > t),
            r = e._startClamp && e.start >= t;
          (n || r) && e.setPositions(r ? t - 1 : e.start, n ? Math.max(r ? t : e.start + 1, t) : e.end, !0);
        }),
        p4(!1),
        (t0 = 0),
        n.forEach(function (e) {
          return e && e.render && e.render(-1);
        }),
        q.forEach(function (e) {
          sv(e) &&
            (e.smooth &&
              requestAnimationFrame(function () {
                return (e.target.style.scrollBehavior = `smooth`);
              }),
            e.rec && e(e.rec));
        }),
        s4(h1, 1),
        f_.pause(),
        l4++,
        (c4 = 2),
        e3(2),
        Z.forEach(function (e) {
          return sv(e.vars.onRefresh) && e.vars.onRefresh(e);
        }),
        (c4 = Q.isRefreshing = !1),
        n4(`refresh`);
    }
  },
  h4 = 0,
  g4 = 1,
  _4,
  e3 = function (e) {
    if (e === 2 || (!c4 && !e0)) {
      (Q.isUpdating = !0), _4 && _4.update(0);
      var t = Z.length,
        n = i0(),
        r = n - a0 >= 50,
        i = t && Z[0].scroll();
      if (
        ((g4 = h4 > i ? -1 : 1),
        c4 || (h4 = i),
        r && (o0 && !e1 && n - o0 > 200 && ((o0 = 0), n4(`scrollEnd`)), (h_ = a0), (a0 = n)),
        g4 < 0)
      ) {
        for (n1 = t; n1-- > 0; ) Z[n1] && Z[n1].update(0, r);
        g4 = 1;
      } else for (n1 = 0; n1 < t; n1++) Z[n1] && Z[n1].update(0, r);
      Q.isUpdating = !1;
    }
    f2 = 0;
  },
  t3 = [
    pv,
    mv,
    gv,
    hv,
    oy + iy,
    oy + ty,
    oy + ry,
    oy + ny,
    `display`,
    `flexShrink`,
    `float`,
    `zIndex`,
    `gridColumnStart`,
    `gridColumnEnd`,
    `gridRowStart`,
    `gridRowEnd`,
    `gridArea`,
    `justifySelf`,
    `alignSelf`,
    `placeSelf`,
    `order`,
  ],
  n3 = t3.concat([
    _v,
    ey,
    `boxSizing`,
    `max` + sy,
    `max` + cy,
    `position`,
    oy,
    ay,
    ay + ry,
    ay + ty,
    ay + iy,
    ay + ny,
  ]),
  r3 = function (e, t, n) {
    o3(n);
    var r = e._gsap;
    if (r.spacerIsNative) o3(r.spacerState);
    else if (e._gsap.swappedIn) {
      var i = t.parentNode;
      i && (i.insertBefore(e, t), i.removeChild(t));
    }
    e._gsap.swappedIn = !1;
  },
  i3 = function (e, t, n, r) {
    if (!e._gsap.swappedIn) {
      for (var i = t3.length, a = t.style, o = e.style, s; i--; ) (s = t3[i]), (a[s] = n[s]);
      (a.position = n.position === `absolute` ? `absolute` : `relative`),
        n.display === `inline` && (a.display = `inline-block`),
        (o[gv] = o[hv] = `auto`),
        (a.flexBasis = n.flexBasis || `auto`),
        (a.overflow = `visible`),
        (a.boxSizing = `border-box`),
        (a[_v] = my(e, hg) + ly),
        (a[ey] = my(e, gg) + ly),
        (a[ay] = o[oy] = o[mv] = o[pv] = `0`),
        o3(r),
        (o[_v] = o[`max` + sy] = n[_v]),
        (o[ey] = o[`max` + cy] = n[ey]),
        (o[ay] = n[ay]),
        e.parentNode !== t && (e.parentNode.insertBefore(t, e), t.appendChild(e)),
        (e._gsap.swappedIn = !0);
    }
  },
  a3 = /([A-Z])/g,
  o3 = function (e) {
    if (e) {
      var t = e.t.style,
        n = e.length,
        r = 0,
        i,
        a;
      for ((e.t._gsap || J.core.getCache(e.t)).uncache = 1; r < n; r += 2)
        (a = e[r + 1]),
          (i = e[r]),
          a ? (t[i] = a) : t[i] && t.removeProperty(i.replace(a3, `-$1`).toLowerCase());
    }
  },
  s3 = function (e) {
    for (var t = n3.length, n = e.style, r = [], i = 0; i < t; i++) r.push(n3[i], n[n3[i]]);
    return (r.t = e), r;
  },
  c3 = function (e, t, n) {
    for (var r = [], i = e.length, a = n ? 8 : 0, o; a < i; a += 2)
      (o = e[a]), r.push(o, o in t ? t[o] : e[a + 1]);
    return (r.t = e.t), r;
  },
  l3 = { left: 0, top: 0 },
  u3 = function (e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
    sv(e) && (e = e(s)),
      ov(e) && e.substr(0, 3) === `max` && (e = d + (e.charAt(4) === `=` ? c2(`0` + e.substr(3), n) : 0));
    var m = f ? f.time() : 0,
      h,
      g,
      _;
    if ((f && f.seek(0), isNaN(e) || (e = +e), cv(e)))
      f && (e = J.utils.mapRange(f.scrollTrigger.start, f.scrollTrigger.end, 0, d, e)), o && u2(o, n, r, !0);
    else {
      sv(t) && (t = t(s));
      var v = (e || `0`).split(` `),
        y,
        b,
        x,
        S;
      (_ = _g(t, s) || X),
        ((y = py(_) || {}) && (y.left || y.top)) ||
          uy(_).display !== `none` ||
          ((S = _.style.display),
          (_.style.display = `block`),
          (y = py(_)),
          S ? (_.style.display = S) : _.style.removeProperty(`display`)),
        (b = c2(v[0], y[r.d])),
        (x = c2(v[1] || `0`, n)),
        (e = y[r.p] - c[r.p] - l + b + i - x),
        o && u2(o, x, r, n - x < 20 || (o._isStart && x > 20)),
        (n -= n - x);
    }
    if ((p && ((s[p] = e || -0.001), e < 0 && (e = 0)), a)) {
      var C = e + n,
        w = a._isStart;
      (h = `scroll` + r.d2),
        u2(a, C, r, (w && C > 20) || (!w && (u ? Math.max(X[h], u_[h]) : a.parentNode[h]) <= C + 1)),
        u && ((c = py(o)), u && (a.style[r.op.p] = c[r.op.p] - r.op.m - a._offset + ly));
    }
    return (
      f &&
        _ &&
        ((h = py(_)),
        f.seek(d),
        (g = py(_)),
        (f._caScrollDist = h[r.p] - g[r.p]),
        (e = (e / f._caScrollDist) * d)),
      f && f.seek(m),
      f ? e : Math.round(e)
    );
  },
  d3 = /(webkit|moz|length|cssText|inset)/i,
  f3 = function (e, t, n, r) {
    if (e.parentNode !== t) {
      var i = e.style,
        a,
        o;
      if (t === X) {
        for (a in ((e._stOrig = i.cssText), (o = uy(e))))
          !+a && !d3.test(a) && o[a] && typeof i[a] == `string` && a !== `0` && (i[a] = o[a]);
        (i.top = n), (i.left = r);
      } else i.cssText = e._stOrig;
      (J.core.getCache(e).uncache = 1), t.appendChild(e);
    }
  },
  p3 = function (e, t, n) {
    var r = t,
      i = r;
    return function (t) {
      var a = Math.round(e());
      return (
        a !== r && a !== i && Math.abs(a - r) > 3 && Math.abs(a - i) > 3 && ((t = a), n && n()),
        (i = r),
        (r = Math.round(t))
      );
    };
  },
  m3 = function (e, t, n) {
    var r = {};
    (r[t.p] = `+=` + n), J.set(e, r);
  },
  h3 = function (e, t) {
    var n = t_(e, t),
      r = `_scroll` + t.p2,
      i = function t(i, a, o, s, c) {
        var l = t.tween,
          u = a.onComplete,
          d = {};
        o ||= n();
        var f = p3(n, o, function () {
          l.kill(), (t.tween = 0);
        });
        return (
          (c = (s && c) || 0),
          (s ||= i - o),
          l && l.kill(),
          (a[r] = i),
          (a.inherit = !1),
          (a.modifiers = d),
          (d[r] = function () {
            return f(o + s * l.ratio + c * l.ratio * l.ratio);
          }),
          (a.onUpdate = function () {
            q.cache++, t.tween && e3();
          }),
          (a.onComplete = function () {
            (t.tween = 0), u && u.call(l);
          }),
          (l = t.tween = J.to(e, a))
        );
      };
    return (
      (e[r] = n),
      (n.wheelHandler = function () {
        return i.tween && i.tween.kill() && (i.tween = 0);
      }),
      n2(e, `wheel`, n.wheelHandler),
      Q.isTouch && n2(e, `touchmove`, n.wheelHandler),
      i
    );
  },
  Q = (function () {
    function e(t, n) {
      c_ || e.register(J) || console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),
        m1(this),
        this.init(t, n);
    }
    var t = e.prototype;
    return (
      (t.init = function (t, n) {
        if (((this.progress = this.start = 0), this.vars && this.kill(!0, !0), !s0))
          this.update = this.refresh = this.kill = p0;
        else {
          t = fy(ov(t) || cv(t) || t.nodeType ? { trigger: t } : t, o2);
          var r = t,
            i = r.onUpdate,
            a = r.toggleClass,
            o = r.id,
            s = r.onToggle,
            c = r.onRefresh,
            l = r.scrub,
            u = r.trigger,
            d = r.pin,
            f = r.pinSpacing,
            p = r.invalidateOnRefresh,
            m = r.anticipatePin,
            h = r.onScrubComplete,
            g = r.onSnapComplete,
            _ = r.once,
            v = r.snap,
            y = r.pinReparent,
            b = r.pinSpacer,
            x = r.containerAnimation,
            S = r.fastScrollEnd,
            C = r.preventOverlaps,
            w = t.horizontal || (t.containerAnimation && t.horizontal !== !1) ? hg : gg,
            T = !l && l !== 0,
            E = _g(t.scroller || Y),
            D = J.core.getCache(E),
            O = _0(E),
            k = (`pinType` in t ? t.pinType : sg(E, `pinType`) || (O && `fixed`)) === `fixed`,
            A = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack],
            j = T && t.toggleActions.split(` `),
            ee = `markers` in t ? t.markers : o2.markers,
            te = O ? 0 : parseFloat(uy(E)[`border` + w.p2 + sy]) || 0,
            M = this,
            ne =
              t.onRefreshInit &&
              function () {
                return t.onRefreshInit(M);
              },
            re = nv(E, O, w),
            N = rv(E, O),
            ie = 0,
            ae = 0,
            oe = 0,
            se = t_(E, w),
            ce,
            P,
            le,
            F,
            I,
            L,
            R,
            ue,
            z,
            de,
            fe,
            pe,
            me,
            B,
            he,
            ge,
            _e,
            V,
            H,
            et,
            U,
            tt,
            nt,
            rt,
            it,
            at,
            ot,
            st,
            ct,
            lt,
            ut,
            W,
            G,
            dt,
            ft,
            pt,
            mt,
            ht,
            gt;
          if (
            ((M._startClamp = M._endClamp = !1),
            (M._dir = w),
            (m *= 45),
            (M.scroller = E),
            (M.scroll = x ? x.time.bind(x) : se),
            (F = se()),
            e0 && se.rec == null && (se.rec = F),
            (M.vars = t),
            (n ||= t.animation),
            `refreshPriority` in t && ((o1 = 1), t.refreshPriority === -9999 && (_4 = M)),
            (D.tweenScroll = D.tweenScroll || { top: h3(E, gg), left: h3(E, hg) }),
            (M.tweenTo = ce = D.tweenScroll[w.p]),
            (M.scrubDuration = function (e) {
              (G = cv(e) && e)
                ? W
                  ? W.duration(e)
                  : (W = J.to(n, {
                      ease: `expo`,
                      totalProgress: `+=0`,
                      inherit: !1,
                      duration: G,
                      paused: !0,
                      onComplete: function () {
                        return h && h(M);
                      },
                    }))
                : (W && W.progress(1).kill(), (W = 0));
            }),
            n &&
              ((n.vars.lazy = !1),
              (n._initted && !M.isReverted) ||
                (n.vars.immediateRender !== !1 &&
                  t.immediateRender !== !1 &&
                  n.duration() &&
                  n.render(0, !0, !0)),
              (M.animation = n.pause()),
              (n.scrollTrigger = M),
              M.scrubDuration(l),
              (lt = 0),
              (o ||= n.vars.id)),
            v &&
              ((!lv(v) || v.push) && (v = { snapTo: v }),
              `scrollBehavior` in X.style && J.set(O ? [X, u_] : E, { scrollBehavior: `auto` }),
              q.forEach(function (e) {
                return sv(e) && e.target === (O ? l_.scrollingElement || u_ : E) && (e.smooth = !1);
              }),
              (le = sv(v.snapTo)
                ? v.snapTo
                : v.snapTo === `labels`
                  ? gy(n)
                  : v.snapTo === `labelsDirectional`
                    ? e2(n)
                    : v.directional === !1
                      ? J.utils.snap(v.snapTo)
                      : function (e, t) {
                          return _y(v.snapTo)(e, i0() - ae < 500 ? 0 : t.direction);
                        }),
              (dt = v.duration || { min: 0.1, max: 2 }),
              (dt = lv(dt) ? m_(dt.min, dt.max) : m_(dt, dt)),
              (ft = J.delayedCall(v.delay || G / 2 || 0.1, function () {
                var e = se(),
                  t = i0() - ae < 500,
                  r = ce.tween;
                if ((t || Math.abs(M.getVelocity()) < 10) && !r && !e1 && ie !== e) {
                  var i = (e - L) / B,
                    a = n && !T ? n.totalProgress() : i,
                    o = t ? 0 : ((a - ut) / (i0() - h_)) * 1e3 || 0,
                    s = J.utils.clamp(-i, 1 - i, (fv(o / 2) * o) / 0.185),
                    c = i + (v.inertia === !1 ? 0 : s),
                    l,
                    u,
                    d = v,
                    f = d.onStart,
                    p = d.onInterrupt,
                    m = d.onComplete;
                  if (
                    ((l = le(c, M)),
                    cv(l) || (l = c),
                    (u = Math.max(0, Math.round(L + l * B))),
                    e <= R && e >= L && u !== e)
                  ) {
                    if (r && !r._initted && r.data <= fv(u - e)) return;
                    v.inertia === !1 && (s = l - i),
                      ce(
                        u,
                        {
                          duration: dt(fv((Math.max(fv(c - a), fv(l - a)) * 0.185) / o / 0.05 || 0)),
                          ease: v.ease || `power3`,
                          data: fv(u - e),
                          onInterrupt: function () {
                            return ft.restart(!0) && p && dv(M, p);
                          },
                          onComplete: function () {
                            M.update(),
                              (ie = se()),
                              n &&
                                !T &&
                                (W ? W.resetTo(`totalProgress`, l, n._tTime / n._tDur) : n.progress(l)),
                              (lt = ut = n && !T ? n.totalProgress() : M.progress),
                              g && g(M),
                              m && dv(M, m);
                          },
                        },
                        e,
                        s * B,
                        u - e - s * B,
                      ),
                      f && dv(M, f, ce.tween);
                  }
                } else M.isActive && ie !== e && ft.restart(!0);
              }).pause())),
            o && (d2[o] = M),
            (u = M.trigger = _g(u || (d !== !0 && d))),
            (gt = u && u._gsap && u._gsap.stRevert),
            (gt &&= gt(M)),
            (d = d === !0 ? u : _g(d)),
            ov(a) && (a = { targets: u, className: a }),
            d &&
              (f === !1 ||
                f === oy ||
                (f =
                  !f && d.parentNode && d.parentNode.style && uy(d.parentNode).display === `flex` ? !1 : ay),
              (M.pin = d),
              (P = J.core.getCache(d)).spacer
                ? (he = P.pinState)
                : (b &&
                    ((b = _g(b)) && !b.nodeType && (b = b.current || b.nativeElement),
                    (P.spacerIsNative = !!b),
                    b && (P.spacerState = s3(b))),
                  (P.spacer = V = b || l_.createElement(`div`)),
                  V.classList.add(`pin-spacer`),
                  o && V.classList.add(`pin-spacer-` + o),
                  (P.pinState = he = s3(d))),
              t.force3D !== !1 && J.set(d, { force3D: !0 }),
              (M.spacer = V = P.spacer),
              (ct = uy(d)),
              (rt = ct[f + w.os2]),
              (et = J.getProperty(d)),
              (U = J.quickSetter(d, w.a, ly)),
              i3(d, V, ct),
              (_e = s3(d))),
            ee)
          ) {
            (pe = lv(ee) ? fy(ee, a2) : a2),
              (de = l2(`scroller-start`, o, E, w, pe, 0)),
              (fe = l2(`scroller-end`, o, E, w, pe, 0, de)),
              (H = de[`offset` + w.op.d2]);
            var _t = _g(sg(E, `content`) || E);
            (ue = this.markerStart = l2(`start`, o, _t, w, pe, H, 0, x)),
              (z = this.markerEnd = l2(`end`, o, _t, w, pe, H, 0, x)),
              x && (ht = J.quickSetter([ue, z], w.a, ly)),
              !k &&
                !(rg.length && sg(E, `fixedMarkers`) === !0) &&
                (dy(O ? X : E),
                J.set([de, fe], { force3D: !0 }),
                (at = J.quickSetter(de, w.a, ly)),
                (st = J.quickSetter(fe, w.a, ly)));
          }
          if (x) {
            var en = x.vars.onUpdate,
              tn = x.vars.onUpdateParams;
            x.eventCallback(`onUpdate`, function () {
              M.update(0, 0, 1), en && en.apply(x, tn || []);
            });
          }
          if (
            ((M.previous = function () {
              return Z[Z.indexOf(M) - 1];
            }),
            (M.next = function () {
              return Z[Z.indexOf(M) + 1];
            }),
            (M.revert = function (e, t) {
              if (!t) return M.kill(!0);
              var r = e !== !1 || !M.enabled,
                i = __;
              r !== M.isReverted &&
                (r && ((pt = Math.max(se(), M.scroll.rec || 0)), (oe = M.progress), (mt = n && n.progress())),
                ue &&
                  [ue, z, de, fe].forEach(function (e) {
                    return (e.style.display = r ? `none` : `block`);
                  }),
                r && ((__ = M), M.update(r)),
                !d || (y && M.isActive) || (r ? r3(d, V, he) : i3(d, V, uy(d), it)),
                r || M.update(r),
                (__ = i),
                (M.isReverted = r));
            }),
            (M.refresh = function (r, i, a, o) {
              if ((!__ && M.enabled) || i) {
                if (d && r && o0) n2(e, `scrollEnd`, t4);
                else {
                  !c4 && ne && ne(M),
                    (__ = M),
                    ce.tween && !a && (ce.tween.kill(), (ce.tween = 0)),
                    W && W.pause(),
                    p &&
                      n &&
                      (n.revert({ kill: !1 }).invalidate(),
                      n.getChildren
                        ? n.getChildren(!0, !0, !1).forEach(function (e) {
                            return e.vars.immediateRender && e.render(0, !0, !0);
                          })
                        : n.vars.immediateRender && n.render(0, !0, !0)),
                    M.isReverted || M.revert(!0, !0),
                    (M._subPinOffset = !1);
                  var s = re(),
                    l = N(),
                    m = x ? x.duration() : iv(E, w),
                    h = B <= 0.01 || !B,
                    g = 0,
                    _ = o || 0,
                    v = lv(a) ? a.end : t.end,
                    b = t.endTrigger || u,
                    S = lv(a) ? a.start : t.start || (t.start === 0 || !u ? 0 : d ? `0 0` : `0 100%`),
                    C = (M.pinnedContainer = t.pinnedContainer && _g(t.pinnedContainer, M)),
                    D = (u && Math.max(0, Z.indexOf(M))) || 0,
                    A = D,
                    j,
                    P,
                    le,
                    pe,
                    H,
                    U,
                    rt,
                    at,
                    st,
                    ct,
                    lt,
                    ut,
                    G;
                  for (
                    ee && lv(a) && ((ut = J.getProperty(de, w.p)), (G = J.getProperty(fe, w.p)));
                    A-- > 0;

                  )
                    (U = Z[A]).end || U.refresh(0, 1) || (__ = M),
                      (rt = U.pin) &&
                        (rt === u || rt === d || rt === C) &&
                        !U.isReverted &&
                        ((ct ||= []).unshift(U), U.revert(!0, !0)),
                      U !== Z[A] && (D--, A--);
                  for (
                    sv(S) && (S = S(M)),
                      S = c0(S, `start`, M),
                      L =
                        u3(S, u, s, w, se(), ue, de, M, l, te, k, m, x, M._startClamp && `_startClamp`) ||
                        (d ? -0.001 : 0),
                      sv(v) && (v = v(M)),
                      ov(v) &&
                        !v.indexOf(`+=`) &&
                        (~v.indexOf(` `)
                          ? (v = (ov(S) ? S.split(` `)[0] : ``) + v)
                          : ((g = c2(v.substr(2), s)),
                            (v = ov(S)
                              ? S
                              : (x
                                  ? J.utils.mapRange(
                                      0,
                                      x.duration(),
                                      x.scrollTrigger.start,
                                      x.scrollTrigger.end,
                                      L,
                                    )
                                  : L) + g),
                            (b = u))),
                      v = c0(v, `end`, M),
                      R =
                        Math.max(
                          L,
                          u3(
                            v || (b ? `100% 0` : m),
                            b,
                            s,
                            w,
                            se() + g,
                            z,
                            fe,
                            M,
                            l,
                            te,
                            k,
                            m,
                            x,
                            M._endClamp && `_endClamp`,
                          ),
                        ) || -0.001,
                      g = 0,
                      A = D;
                    A--;

                  )
                    (U = Z[A] || {}),
                      (rt = U.pin) &&
                        U.start - U._pinPush <= L &&
                        !x &&
                        U.end > 0 &&
                        ((j = U.end - (M._startClamp ? Math.max(0, U.start) : U.start)),
                        ((rt === u && U.start - U._pinPush < L) || rt === C) &&
                          isNaN(S) &&
                          (g += j * (1 - U.progress)),
                        rt === d && (_ += j));
                  if (
                    ((L += g),
                    (R += g),
                    M._startClamp && (M._startClamp += g),
                    M._endClamp && !c4 && ((M._endClamp = R || -0.001), (R = Math.min(R, iv(E, w)))),
                    (B = R - L || ((L -= 0.01) && 0.001)),
                    h && (oe = J.utils.clamp(0, 1, J.utils.normalize(L, R, pt))),
                    (M._pinPush = _),
                    ue &&
                      g &&
                      ((j = {}), (j[w.a] = `+=` + g), C && (j[w.p] = `-=` + se()), J.set([ue, z], j)),
                    d && !(t0 && M.end >= iv(E, w)))
                  )
                    (j = uy(d)),
                      (pe = w === gg),
                      (le = se()),
                      (tt = parseFloat(et(w.a)) + _),
                      !m &&
                        R > 1 &&
                        ((lt = (O ? l_.scrollingElement || u_ : E).style),
                        (lt = { style: lt, value: lt[`overflow` + w.a.toUpperCase()] }),
                        O &&
                          uy(X)[`overflow` + w.a.toUpperCase()] !== `scroll` &&
                          (lt.style[`overflow` + w.a.toUpperCase()] = `scroll`)),
                      i3(d, V, j),
                      (_e = s3(d)),
                      (P = py(d, !0)),
                      (at = k && t_(E, pe ? hg : gg)()),
                      f
                        ? ((it = [f + w.os2, B + _ + ly]),
                          (it.t = V),
                          (A = f === ay ? my(d, w) + B + _ : 0) &&
                            (it.push(w.d, A + ly),
                            V.style.flexBasis !== `auto` && (V.style.flexBasis = A + ly)),
                          o3(it),
                          C &&
                            Z.forEach(function (e) {
                              e.pin === C && e.vars.pinSpacing !== !1 && (e._subPinOffset = !0);
                            }),
                          k && se(pt))
                        : (A = my(d, w)) && V.style.flexBasis !== `auto` && (V.style.flexBasis = A + ly),
                      k &&
                        ((H = {
                          top: P.top + (pe ? le - L : at) + ly,
                          left: P.left + (pe ? at : le - L) + ly,
                          boxSizing: `border-box`,
                          position: `fixed`,
                        }),
                        (H[_v] = H[`max` + sy] = Math.ceil(P.width) + ly),
                        (H[ey] = H[`max` + cy] = Math.ceil(P.height) + ly),
                        (H[oy] = H[oy + ry] = H[oy + ty] = H[oy + iy] = H[oy + ny] = `0`),
                        (H[ay] = j[ay]),
                        (H[ay + ry] = j[ay + ry]),
                        (H[ay + ty] = j[ay + ty]),
                        (H[ay + iy] = j[ay + iy]),
                        (H[ay + ny] = j[ay + ny]),
                        (ge = c3(he, H, y)),
                        c4 && se(0)),
                      n
                        ? ((st = n._initted),
                          s1(1),
                          n.render(n.duration(), !0, !0),
                          (nt = et(w.a) - tt + B + _),
                          (ot = Math.abs(B - nt) > 1),
                          k && ot && ge.splice(ge.length - 2, 2),
                          n.render(0, !0, !0),
                          st || n.invalidate(!0),
                          n.parent || n.totalTime(n.totalTime()),
                          s1(0))
                        : (nt = B),
                      lt &&
                        (lt.value
                          ? (lt.style[`overflow` + w.a.toUpperCase()] = lt.value)
                          : lt.style.removeProperty(`overflow-` + w.a));
                  else if (u && se() && !x)
                    for (P = u.parentNode; P && P !== X; )
                      P._pinOffset && ((L -= P._pinOffset), (R -= P._pinOffset)), (P = P.parentNode);
                  ct &&
                    ct.forEach(function (e) {
                      return e.revert(!1, !0);
                    }),
                    (M.start = L),
                    (M.end = R),
                    (F = I = c4 ? pt : se()),
                    x || c4 || e0 || (F < pt && se(pt), (M.scroll.rec = 0)),
                    M.revert(!1, !0),
                    (ae = i0()),
                    ft && ((ie = -1), ft.restart(!0)),
                    (__ = 0),
                    n &&
                      T &&
                      (n._initted || mt) &&
                      n.progress() !== mt &&
                      n.progress(mt || 0, !0).render(n.time(), !0, !0),
                    (h || oe !== M.progress || x || p || (n && !n._initted)) &&
                      (n &&
                        !T &&
                        (n._initted || oe || n.vars.immediateRender !== !1) &&
                        n.totalProgress(x && L < -0.001 && !oe ? J.utils.normalize(L, R, 0) : oe, !0),
                      (M.progress = h || (F - L) / B === oe ? 0 : oe)),
                    d && f && (V._pinOffset = Math.round(M.progress * nt)),
                    W && W.invalidate(),
                    isNaN(ut) ||
                      ((ut -= J.getProperty(de, w.p)),
                      (G -= J.getProperty(fe, w.p)),
                      m3(de, w, ut),
                      m3(ue, w, ut - (o || 0)),
                      m3(fe, w, G),
                      m3(z, w, G - (o || 0))),
                    h && !c4 && M.update(),
                    c && !c4 && !me && ((me = !0), c(M), (me = !1));
                }
              }
            }),
            (M.getVelocity = function () {
              return ((se() - I) / (i0() - h_)) * 1e3 || 0;
            }),
            (M.endAnimation = function () {
              uv(M.callbackAnimation),
                n && (W ? W.progress(1) : n.paused() ? T || uv(n, M.direction < 0, 1) : uv(n, n.reversed()));
            }),
            (M.labelToScroll = function (e) {
              return (n && n.labels && (L || M.refresh() || L) + (n.labels[e] / n.duration()) * B) || 0;
            }),
            (M.getTrailing = function (e) {
              var t = Z.indexOf(M),
                n = M.direction > 0 ? Z.slice(0, t).reverse() : Z.slice(t + 1);
              return (
                ov(e)
                  ? n.filter(function (t) {
                      return t.vars.preventOverlaps === e;
                    })
                  : n
              ).filter(function (e) {
                return M.direction > 0 ? e.end <= L : e.start >= R;
              });
            }),
            (M.update = function (e, t, r) {
              if (!x || r || e) {
                var o = c4 === !0 ? pt : M.scroll(),
                  c = e ? 0 : (o - L) / B,
                  u = c < 0 ? 0 : c > 1 ? 1 : c || 0,
                  p = M.progress,
                  h,
                  g,
                  b,
                  D,
                  O,
                  ee,
                  te,
                  ne;
                if (
                  (t &&
                    ((I = F), (F = x ? se() : o), v && ((ut = lt), (lt = n && !T ? n.totalProgress() : u))),
                  m &&
                    d &&
                    !__ &&
                    !r0 &&
                    o0 &&
                    (!u && L < o + ((o - I) / (i0() - h_)) * m
                      ? (u = 1e-4)
                      : u === 1 && R > o + ((o - I) / (i0() - h_)) * m && (u = 0.9999)),
                  u !== p && M.enabled)
                ) {
                  if (
                    ((h = M.isActive = !!u && u < 1),
                    (g = !!p && p < 1),
                    (ee = h !== g),
                    (O = ee || !!u != !!p),
                    (M.direction = u > p ? 1 : -1),
                    (M.progress = u),
                    O &&
                      !__ &&
                      ((b = u && !p ? 0 : u === 1 ? 1 : p === 1 ? 2 : 3),
                      T &&
                        ((D = (!ee && j[b + 1] !== `none` && j[b + 1]) || j[b]),
                        (ne = n && (D === `complete` || D === `reset` || D in n)))),
                    C &&
                      (ee || ne) &&
                      (ne || l || !n) &&
                      (sv(C)
                        ? C(M)
                        : M.getTrailing(C).forEach(function (e) {
                            return e.endAnimation();
                          })),
                    T ||
                      (W && !__ && !r0
                        ? (W._dp._time - W._start !== W._time && W.render(W._dp._time - W._start),
                          W.resetTo
                            ? W.resetTo(`totalProgress`, u, n._tTime / n._tDur)
                            : ((W.vars.totalProgress = u), W.invalidate().restart()))
                        : n && n.totalProgress(u, !!(__ && (ae || e)))),
                    d)
                  ) {
                    if ((e && f && (V.style[f + w.os2] = rt), !k)) U(m0(tt + nt * u));
                    else if (O) {
                      if (((te = !e && u > p && R + 1 > o && o + 1 >= iv(E, w)), y)) {
                        if (!e && (h || te)) {
                          var re = py(d, !0),
                            N = o - L;
                          f3(d, X, re.top + (w === gg ? N : 0) + ly, re.left + (w === gg ? 0 : N) + ly);
                        } else f3(d, V);
                      }
                      o3(h || te ? ge : _e), (ot && u < 1 && h) || U(tt + (u === 1 && !te ? nt : 0));
                    }
                  }
                  v && !ce.tween && !__ && !r0 && ft.restart(!0),
                    a &&
                      (ee || (_ && u && (u < 1 || !n0))) &&
                      p_(a.targets).forEach(function (e) {
                        return e.classList[h || _ ? `add` : `remove`](a.className);
                      }),
                    i && !T && !e && i(M),
                    O && !__
                      ? (T &&
                          (ne &&
                            (D === `complete`
                              ? n.pause().totalProgress(1)
                              : D === `reset`
                                ? n.restart(!0).pause()
                                : D === `restart`
                                  ? n.restart(!0)
                                  : n[D]()),
                          i && i(M)),
                        (ee || !n0) &&
                          (s && ee && dv(M, s),
                          A[b] && dv(M, A[b]),
                          _ && (u === 1 ? M.kill(!1, 1) : (A[b] = 0)),
                          ee || ((b = u === 1 ? 1 : 3), A[b] && dv(M, A[b]))),
                        S &&
                          !h &&
                          Math.abs(M.getVelocity()) > (cv(S) ? S : 2500) &&
                          (uv(M.callbackAnimation), W ? W.progress(1) : uv(n, D === `reverse` ? 1 : !u, 1)))
                      : T && i && !__ && i(M);
                }
                if (st) {
                  var ie = x ? (o / x.duration()) * (x._caScrollDist || 0) : o;
                  at(ie + +!!de._isFlipped), st(ie);
                }
                ht && ht((-o / x.duration()) * (x._caScrollDist || 0));
              }
            }),
            (M.enable = function (t, n) {
              M.enabled ||
                ((M.enabled = !0),
                n2(E, `resize`, g2),
                O || n2(E, `scroll`, m2),
                ne && n2(e, `refreshInit`, ne),
                t !== !1 && ((M.progress = oe = 0), (F = I = ie = se())),
                n !== !1 && M.refresh());
            }),
            (M.getTween = function (e) {
              return e && ce ? ce.tween : W;
            }),
            (M.setPositions = function (e, t, n, r) {
              if (x) {
                var i = x.scrollTrigger,
                  a = x.duration(),
                  o = i.end - i.start;
                (e = i.start + (o * e) / a), (t = i.start + (o * t) / a);
              }
              M.refresh(!1, !1, { start: l0(e, n && !!M._startClamp), end: l0(t, n && !!M._endClamp) }, r),
                M.update();
            }),
            (M.adjustPinSpacing = function (e) {
              if (it && e) {
                var t = it.indexOf(w.d) + 1;
                (it[t] = parseFloat(it[t]) + e + ly), (it[1] = parseFloat(it[1]) + e + ly), o3(it);
              }
            }),
            (M.disable = function (t, n) {
              if (
                (t !== !1 && M.revert(!0, !0),
                M.enabled &&
                  ((M.enabled = M.isActive = !1),
                  n || (W && W.pause()),
                  (pt = 0),
                  P && (P.uncache = 1),
                  ne && r2(e, `refreshInit`, ne),
                  ft && (ft.pause(), ce.tween && ce.tween.kill() && (ce.tween = 0)),
                  !O))
              ) {
                for (var r = Z.length; r--; ) if (Z[r].scroller === E && Z[r] !== M) return;
                r2(E, `resize`, g2), O || r2(E, `scroll`, m2);
              }
            }),
            (M.kill = function (e, r) {
              M.disable(e, r), W && !r && W.kill(), o && delete d2[o];
              var i = Z.indexOf(M);
              i >= 0 && Z.splice(i, 1),
                i === n1 && g4 > 0 && n1--,
                (i = 0),
                Z.forEach(function (e) {
                  return e.scroller === M.scroller && (i = 1);
                }),
                i || c4 || e0 || (M.scroll.rec = 0),
                n && ((n.scrollTrigger = null), e && n.revert({ kill: !1 }), r || n.kill()),
                ue &&
                  [ue, z, de, fe].forEach(function (e) {
                    return e.parentNode && e.parentNode.removeChild(e);
                  }),
                _4 === M && (_4 = 0),
                d &&
                  (P && (P.uncache = 1),
                  (i = 0),
                  Z.forEach(function (e) {
                    return e.pin === d && i++;
                  }),
                  i || (P.spacer = 0)),
                t.onKill && t.onKill(M);
            }),
            Z.push(M),
            M.enable(!1, !1),
            gt && gt(M),
            n && n.add && !B)
          ) {
            var nn = M.update;
            (M.update = function () {
              (M.update = nn), q.cache++, L || R || M.refresh();
            }),
              J.delayedCall(0.01, M.update),
              (B = 0.01),
              (L = R = 0);
          } else M.refresh();
          d && d4();
        }
      }),
      (e.register = function (t) {
        return (c_ ||= ((J = t || g0()), h0() && window.document && e.enable(), s0));
      }),
      (e.defaults = function (e) {
        if (e) for (var t in e) o2[t] = e[t];
        return o2;
      }),
      (e.disable = function (e, t) {
        (s0 = 0),
          Z.forEach(function (n) {
            return n[t ? `kill` : `disable`](e);
          }),
          r2(Y, `wheel`, m2),
          r2(l_, `scroll`, m2),
          clearInterval(g_),
          r2(l_, `touchcancel`, p0),
          r2(X, `touchstart`, p0),
          t2(r2, l_, `pointerdown,touchstart,mousedown`, d0),
          t2(r2, l_, `pointerup,touchend,mouseup`, f0),
          f_.kill(),
          av(r2);
        for (var n = 0; n < q.length; n += 3) i2(r2, q[n], q[n + 1]), i2(r2, q[n], q[n + 2]);
      }),
      (e.enable = function () {
        if (((Y = window), (l_ = document), (u_ = l_.documentElement), (X = l_.body), J)) {
          if (
            ((p_ = J.utils.toArray),
            (m_ = J.utils.clamp),
            (m1 = J.core.context || p0),
            (s1 = J.core.suppressOverwrites || p0),
            (h1 = Y.history.scrollRestoration || `auto`),
            (h4 = Y.pageYOffset || 0),
            J.core.globals(`ScrollTrigger`, e),
            X)
          ) {
            (s0 = 1),
              (g1 = document.createElement(`div`)),
              (g1.style.height = `100vh`),
              (g1.style.position = `absolute`),
              f4(),
              u0(),
              s_.register(J),
              (e.isTouch = s_.isTouch),
              (p1 = s_.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
              (u1 = s_.isTouch === 1),
              n2(Y, `wheel`, m2),
              (d_ = [Y, l_, u_, X]),
              J.matchMedia
                ? ((e.matchMedia = function (e) {
                    var t = J.matchMedia(),
                      n;
                    for (n in e) t.add(n, e[n]);
                    return t;
                  }),
                  J.addEventListener(`matchMediaInit`, function () {
                    a4(), o4();
                  }),
                  J.addEventListener(`matchMediaRevert`, function () {
                    return i4();
                  }),
                  J.addEventListener(`matchMedia`, function () {
                    m4(0, 1), n4(`matchMedia`);
                  }),
                  J.matchMedia().add(`(orientation: portrait)`, function () {
                    return h2(), h2;
                  }))
                : console.warn(`Requires GSAP 3.11.0 or later`),
              h2(),
              n2(l_, `scroll`, m2);
            var t = X.hasAttribute(`style`),
              n = X.style,
              r = n.borderTopStyle,
              i = J.core.Animation.prototype,
              a,
              o;
            for (
              i.revert ||
                Object.defineProperty(i, "revert", {
                  value: function () {
                    return this.time(-0.01, !0);
                  },
                }),
                n.borderTopStyle = `solid`,
                a = py(X),
                gg.m = Math.round(a.top + gg.sc()) || 0,
                hg.m = Math.round(a.left + hg.sc()) || 0,
                r ? (n.borderTopStyle = r) : n.removeProperty(`border-top-style`),
                t || (X.setAttribute(`style`, ``), X.removeAttribute(`style`)),
                g_ = setInterval(p2, 250),
                J.delayedCall(0.5, function () {
                  return (r0 = 0);
                }),
                n2(l_, `touchcancel`, p0),
                n2(X, `touchstart`, p0),
                t2(n2, l_, `pointerdown,touchstart,mousedown`, d0),
                t2(n2, l_, `pointerup,touchend,mouseup`, f0),
                t1 = J.utils.checkPrefix(`transform`),
                n3.push(t1),
                c_ = i0(),
                f_ = J.delayedCall(0.2, m4).pause(),
                a1 = [
                  l_,
                  `visibilitychange`,
                  function () {
                    var e = Y.innerWidth,
                      t = Y.innerHeight;
                    l_.hidden ? ((r1 = e), (i1 = t)) : (r1 !== e || i1 !== t) && g2();
                  },
                  l_,
                  `DOMContentLoaded`,
                  m4,
                  Y,
                  `load`,
                  m4,
                  Y,
                  `resize`,
                  g2,
                ],
                av(n2),
                Z.forEach(function (e) {
                  return e.enable(0, 1);
                }),
                o = 0;
              o < q.length;
              o += 3
            )
              i2(r2, q[o], q[o + 1]), i2(r2, q[o], q[o + 2]);
          } else
            l_ &&
              l_.addEventListener(`DOMContentLoaded`, function t() {
                e.enable(), l_.removeEventListener(`DOMContentLoaded`, t);
              });
        }
      }),
      (e.config = function (t) {
        `limitCallbacks` in t && (n0 = !!t.limitCallbacks);
        var n = t.syncInterval;
        (n && clearInterval(g_)) || ((g_ = n) && setInterval(p2, n)),
          `ignoreMobileResize` in t && (u1 = e.isTouch === 1 && t.ignoreMobileResize),
          `autoRefreshEvents` in t &&
            (av(r2) || av(n2, t.autoRefreshEvents || `none`),
            (c1 = (t.autoRefreshEvents + ``).indexOf(`resize`) === -1));
      }),
      (e.scrollerProxy = function (e, t) {
        var n = _g(e),
          r = q.indexOf(n),
          i = _0(n);
        ~r && q.splice(r, i ? 6 : 2), t && (i ? rg.unshift(Y, t, X, t, u_, t) : rg.unshift(n, t));
      }),
      (e.clearMatchMedia = function (e) {
        Z.forEach(function (t) {
          return t._ctx && t._ctx.query === e && t._ctx.kill(!0, !0);
        });
      }),
      (e.isInViewport = function (e, t, n) {
        var r = (ov(e) ? _g(e) : e).getBoundingClientRect(),
          i = r[n ? _v : ey] * t || 0;
        return n
          ? r.right - i > 0 && r.left + i < Y.innerWidth
          : r.bottom - i > 0 && r.top + i < Y.innerHeight;
      }),
      (e.positionInViewport = function (e, t, n) {
        ov(e) && (e = _g(e));
        var r = e.getBoundingClientRect(),
          i = r[n ? _v : ey],
          a =
            t == null
              ? i / 2
              : t in s2
                ? s2[t] * i
                : ~t.indexOf(`%`)
                  ? (parseFloat(t) * i) / 100
                  : parseFloat(t) || 0;
        return n ? (r.left + a) / Y.innerWidth : (r.top + a) / Y.innerHeight;
      }),
      (e.killAll = function (e) {
        if (
          (Z.slice(0).forEach(function (e) {
            return e.vars.id !== `ScrollSmoother` && e.kill();
          }),
          e !== !0)
        ) {
          var t = _2.killAll || [];
          (_2 = {}),
            t.forEach(function (e) {
              return e();
            });
        }
      }),
      e
    );
  })();
(Q.version = `3.15.1`),
  (Q.saveStyles = function (e) {
    return e
      ? p_(e).forEach(function (e) {
          if (e && e.style) {
            var t = r4.indexOf(e);
            t >= 0 && r4.splice(t, 5),
              r4.push(e, e.style.cssText, e.getBBox && e.getAttribute(`transform`), J.core.getCache(e), m1());
          }
        })
      : r4;
  }),
  (Q.revert = function (e, t) {
    return o4(!e, t);
  }),
  (Q.create = function (e, t) {
    return new Q(e, t);
  }),
  (Q.refresh = function (e) {
    return e ? g2(!0) : (c_ || Q.register()) && m4(!0);
  }),
  (Q.update = function (e) {
    return ++q.cache && e3(e === !0 ? 2 : 0);
  }),
  (Q.clearScrollMemory = s4),
  (Q.maxScroll = function (e, t) {
    return iv(e, t ? hg : gg);
  }),
  (Q.getScrollFunc = function (e, t) {
    return t_(_g(e), t ? hg : gg);
  }),
  (Q.getById = function (e) {
    return d2[e];
  }),
  (Q.getAll = function () {
    return Z.filter(function (e) {
      return e.vars.id !== `ScrollSmoother`;
    });
  }),
  (Q.isScrolling = function () {
    return !!o0;
  }),
  (Q.snapDirectional = _y),
  (Q.addEventListener = function (e, t) {
    var n = _2[e] || (_2[e] = []);
    ~n.indexOf(t) || n.push(t);
  }),
  (Q.removeEventListener = function (e, t) {
    var n = _2[e],
      r = n && n.indexOf(t);
    r >= 0 && n.splice(r, 1);
  }),
  (Q.batch = function (e, t) {
    var n = [],
      r = {},
      i = t.interval || 0.016,
      a = t.batchMax || 1e9,
      o = function (e, t) {
        var n = [],
          r = [],
          o = J.delayedCall(i, function () {
            t(n, r), (n = []), (r = []);
          }).pause();
        return function (e) {
          n.length || o.restart(!0), n.push(e.trigger), r.push(e), a <= n.length && o.progress(1);
        };
      },
      s;
    for (s in t) r[s] = s.substr(0, 2) === `on` && sv(t[s]) && s !== `onRefreshInit` ? o(s, t[s]) : t[s];
    return (
      sv(a) &&
        ((a = a()),
        n2(Q, `refresh`, function () {
          return (a = t.batchMax());
        })),
      p_(e).forEach(function (e) {
        var t = {};
        for (s in r) t[s] = r[s];
        (t.trigger = e), n.push(Q.create(t));
      }),
      n
    );
  });
var g3 = function (e, t, n, r) {
    return t > r ? e(r) : t < 0 && e(0), n > r ? (r - t) / (n - t) : n < 0 ? t / (t - n) : 1;
  },
  _3 = function e(t, n) {
    n === !0
      ? t.style.removeProperty(`touch-action`)
      : (t.style.touchAction =
          n === !0 ? `auto` : n ? `pan-` + n + (s_.isTouch ? ` pinch-zoom` : ``) : `none`),
      t === u_ && e(X, n);
  },
  e6 = { auto: 1, scroll: 1 },
  t6 = function (e) {
    var t = e.event,
      n = e.target,
      r = e.axis,
      i = (t.changedTouches ? t.changedTouches[0] : t).target,
      a = i._gsap || J.core.getCache(i),
      o = i0(),
      s;
    if (!a._isScrollT || o - a._isScrollT > 2e3) {
      for (
        ;
        i &&
        i !== X &&
        ((i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth) ||
          !(e6[(s = uy(i)).overflowY] || e6[s.overflowX]));

      )
        i = i.parentNode;
      (a._isScroll = i && i !== n && !_0(i) && (e6[(s = uy(i)).overflowY] || e6[s.overflowX])),
        (a._isScrollT = o);
    }
    (a._isScroll || r === `x`) && (t.stopPropagation(), (t._gsapAllow = !0));
  },
  n6 = function (e, t, n, r) {
    return s_.create({
      target: e,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: t,
      onWheel: (r &&= t6),
      onPress: r,
      onDrag: r,
      onScroll: r,
      onEnable: function () {
        return n && n2(l_, s_.eventTypes[0], a6, !1, !0);
      },
      onDisable: function () {
        return r2(l_, s_.eventTypes[0], a6, !0);
      },
    });
  },
  r6 = /(input|label|select|textarea)/i,
  i6,
  a6 = function (e) {
    var t = r6.test(e.target.tagName);
    (t || i6) && ((e._gsapAllow = !0), (i6 = t));
  },
  o6 = function (e) {
    lv(e) || (e = {}),
      (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
      e.type || (e.type = `wheel,touch`),
      (e.debounce = !!e.debounce),
      (e.id = e.id || `normalizer`);
    var t = e,
      n = t.normalizeScrollX,
      r = t.momentum,
      i = t.allowNestedScroll,
      a = t.onRelease,
      o,
      s,
      c = _g(e.target) || u_,
      l = J.core.globals().ScrollSmoother,
      u = l && l.get(),
      d = p1 && ((e.content && _g(e.content)) || (u && e.content !== !1 && !u.smooth() && u.content())),
      f = t_(c, gg),
      p = t_(c, hg),
      m = 1,
      h =
        (s_.isTouch && Y.visualViewport ? Y.visualViewport.scale * Y.visualViewport.width : Y.outerWidth) /
        Y.innerWidth,
      g = 0,
      _ = sv(r)
        ? function () {
            return r(o);
          }
        : function () {
            return r || 2.8;
          },
      v,
      y,
      b = n6(c, e.type, !0, i),
      x = function () {
        return (y = !1);
      },
      S = p0,
      C = p0,
      w = function () {
        (s = iv(c, gg)), (C = m_(+!!p1, s)), n && (S = m_(0, iv(c, hg))), (v = l4);
      },
      T = function () {
        (d._gsap.y = m0(parseFloat(d._gsap.y) + f.offset) + `px`),
          (d.style.transform =
            `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ` + parseFloat(d._gsap.y) + `, 0, 1)`),
          (f.offset = f.cacheID = 0);
      },
      E = function () {
        if (y) {
          requestAnimationFrame(x);
          var e = m0(o.deltaY / 2),
            t = C(f.v - e);
          if (d && t !== f.v + f.offset) {
            f.offset = t - f.v;
            var n = m0((parseFloat(d && d._gsap.y) || 0) - f.offset);
            (d.style.transform = `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ` + n + `, 0, 1)`),
              (d._gsap.y = n + `px`),
              (f.cacheID = q.cache),
              e3();
          }
          return !0;
        }
        f.offset && T(), (y = !0);
      },
      D,
      O,
      k,
      A,
      j = function () {
        w(),
          D.isActive() && D.vars.scrollY > s && (f() > s ? D.progress(1) && f(s) : D.resetTo(`scrollY`, s));
      };
    return (
      d && J.set(d, { y: `+=0` }),
      (e.ignoreCheck = function (e) {
        return (
          (p1 && e.type === `touchmove` && E(e)) ||
          (m > 1.05 && e.type !== `touchstart`) ||
          o.isGesturing ||
          (e.touches && e.touches.length > 1)
        );
      }),
      (e.onPress = function () {
        y = !1;
        var e = m;
        (m = m0(((Y.visualViewport && Y.visualViewport.scale) || 1) / h)),
          D.pause(),
          e !== m && _3(c, m > 1.01 || (!n && `x`)),
          (O = p()),
          (k = f()),
          w(),
          (v = l4);
      }),
      (e.onRelease = e.onGestureStart =
        function (e, t) {
          if ((f.offset && T(), !t)) A.restart(!0);
          else {
            q.cache++;
            var r = _(),
              i,
              o;
            n &&
              ((i = p()),
              (o = i + (r * 0.05 * -e.velocityX) / 0.227),
              (r *= g3(p, i, o, iv(c, hg))),
              (D.vars.scrollX = S(o))),
              (i = f()),
              (o = i + (r * 0.05 * -e.velocityY) / 0.227),
              (r *= g3(f, i, o, iv(c, gg))),
              (D.vars.scrollY = C(o)),
              D.invalidate().duration(r).play(0.01),
              ((p1 && D.vars.scrollY >= s) || i >= s - 1) && J.to({}, { onUpdate: j, duration: r });
          }
          a && a(e);
        }),
      (e.onWheel = function () {
        D._ts && D.pause(), i0() - g > 1e3 && ((v = 0), (g = i0()));
      }),
      (e.onChange = function (e, t, r, i, a) {
        if ((l4 !== v && w(), t && n && p(S(i[2] === t ? O + (e.startX - e.x) : p() + t - i[1])), r)) {
          f.offset && T();
          var o = a[2] === r,
            s = o ? k + e.startY - e.y : f() + r - a[1],
            c = C(s);
          o && s !== c && (k += c - s), f(c);
        }
        (r || t) && e3();
      }),
      (e.onEnable = function () {
        _3(c, !n && `x`),
          Q.addEventListener(`refresh`, j),
          n2(Y, `resize`, j),
          (f.smooth &&= ((f.target.style.scrollBehavior = `auto`), (p.smooth = !1))),
          b.enable();
      }),
      (e.onDisable = function () {
        _3(c, !0), r2(Y, `resize`, j), Q.removeEventListener(`refresh`, j), b.kill();
      }),
      (e.lockAxis = e.lockAxis !== !1),
      (o = new s_(e)),
      (o.iOS = p1),
      p1 && !f() && f(1),
      p1 && J.ticker.add(p0),
      (A = o._dc),
      (D = J.to(o, {
        ease: `power4`,
        paused: !0,
        inherit: !1,
        scrollX: n ? `+=0.1` : `+=0`,
        scrollY: `+=0.1`,
        modifiers: {
          scrollY: p3(f, f(), function () {
            return D.pause();
          }),
        },
        onUpdate: e3,
        onComplete: A.vars.onComplete,
      })),
      o
    );
  };
(Q.sort = function (e) {
  if (sv(e)) return Z.sort(e);
  var t = Y.pageYOffset || 0;
  return (
    Q.getAll().forEach(function (e) {
      return (e._sortY = e.trigger ? t + e.trigger.getBoundingClientRect().top : e.start + Y.innerHeight);
    }),
    Z.sort(
      e ||
        function (e, t) {
          return (
            (e.vars.refreshPriority || 0) * -1e6 +
            (e.vars.containerAnimation ? 1e6 : e._sortY) -
            ((t.vars.containerAnimation ? 1e6 : t._sortY) + (t.vars.refreshPriority || 0) * -1e6)
          );
        },
    )
  );
}),
  (Q.observe = function (e) {
    return new s_(e);
  }),
  (Q.normalizeScroll = function (e) {
    if (e === void 0) return l1;
    if (e === !0 && l1) return l1.enable();
    if (e === !1) l1 && l1.kill(), (l1 = e);
    else {
      var t = e instanceof s_ ? e : o6(e);
      return l1 && l1.target === t.target && l1.kill(), _0(t.target) && (l1 = t), t;
    }
  }),
  (Q.core = {
    _getVelocityProp: n_,
    _inputObserver: n6,
    _scrollers: q,
    _proxies: rg,
    bridge: {
      ss: function () {
        o0 || n4(`scrollStart`), (o0 = i0());
      },
      ref: function () {
        return __;
      },
    },
  }),
  g0() && J.registerPlugin(Q);
var s6 = `1.3.32`;
function c6(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
function l6(e, t, n, r) {
  return (function (e, t, n) {
    return (1 - n) * e + n * t;
  })(e, t, 1 - Math.exp(-n * r));
}
function u6(e, t) {
  return ((e % t) + t) % t;
}
var d6 = 0.05,
  f6 = class {
    isRunning = !1;
    value = 0;
    from = 0;
    to = 0;
    currentTime = 0;
    lerp;
    duration;
    easing;
    onUpdate;
    advance(e) {
      if (!this.isRunning) return;
      let t = !1;
      if (this.duration && this.easing) {
        this.currentTime += e;
        let n = c6(0, this.currentTime / this.duration, 1);
        t = n >= 1;
        let r = t ? 1 : this.easing(n);
        this.value = this.from + (this.to - this.from) * r;
      } else
        this.lerp
          ? ((this.value = l6(this.value, this.to, this.lerp * 60, e)),
            Math.abs(this.to - this.value) < d6 && ((this.value = this.to), (t = !0)))
          : ((this.value = this.to), (t = !0));
      t && this.stop(), this.onUpdate?.(this.value, t);
    }
    stop() {
      this.isRunning = !1;
    }
    fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
      (this.from = this.value = e),
        (this.to = t),
        (this.lerp = n),
        (this.duration = r),
        (this.easing = i),
        (this.currentTime = 0),
        (this.isRunning = !0),
        a?.(),
        (this.onUpdate = o);
    }
  };
function p6(e, t) {
  let n;
  return function (...r) {
    clearTimeout(n),
      (n = setTimeout(() => {
        (n = void 0), e.apply(this, r);
      }, t));
  };
}
var m6 = class {
    wrapper;
    content;
    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;
    constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) {
      (this.wrapper = e),
        (this.content = t),
        n &&
          ((this.debouncedResize = p6(this.resize, r)),
          this.wrapper instanceof Window
            ? window.addEventListener(`resize`, this.debouncedResize)
            : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
          this.contentResizeObserver.observe(this.content)),
        this.resize();
    }
    destroy() {
      this.wrapperResizeObserver?.disconnect(),
        this.contentResizeObserver?.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener(`resize`, this.debouncedResize);
    }
    resize = () => {
      this.onWrapperResize(), this.onContentResize();
    };
    onWrapperResize = () => {
      this.wrapper instanceof Window
        ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
        : ((this.width = this.wrapper.clientWidth), (this.height = this.wrapper.clientHeight));
    };
    onContentResize = () => {
      this.wrapper instanceof Window
        ? ((this.scrollHeight = this.content.scrollHeight), (this.scrollWidth = this.content.scrollWidth))
        : ((this.scrollHeight = this.wrapper.scrollHeight), (this.scrollWidth = this.wrapper.scrollWidth));
    };
    get limit() {
      return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
    }
  },
  h6 = class {
    events = {};
    emit(e, ...t) {
      let n = this.events[e] || [];
      for (let e = 0, r = n.length; e < r; e++) n[e]?.(...t);
    }
    on(e, t) {
      return (
        this.events[e] ? this.events[e].push(t) : (this.events[e] = [t]),
        () => {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
      );
    }
    off(e, t) {
      this.events[e] = this.events[e]?.filter((e) => t !== e);
    }
    destroy() {
      this.events = {};
    }
  },
  g6 = 40,
  _6 = 0.875,
  eb = new Set([`button`, `checkbox`, `image`, `reset`, `submit`]);
function tb(e, t) {
  return e instanceof HTMLElement
    ? e.matches(`button, summary`) || (e instanceof HTMLInputElement && eb.has(e.type))
      ? t === ` `
      : e.isContentEditable ||
        e.matches(`input, textarea, select, video, audio, embed, object`) ||
        (e.localName.includes(`-`) && !e.shadowRoot)
    : !1;
}
function nb({ key: e, shiftKey: t }, n, r, i) {
  if (t && e !== ` `) return;
  let a = n * _6;
  if (e === `ArrowUp`) return { deltaX: 0, deltaY: -40 };
  if (e === `ArrowDown`) return { deltaX: 0, deltaY: g6 };
  if (e === `ArrowLeft`) return { deltaX: -40, deltaY: 0 };
  if (e === `ArrowRight`) return { deltaX: g6, deltaY: 0 };
  if (e === `PageUp`) return { deltaX: 0, deltaY: -a };
  if (e === `PageDown`) return { deltaX: 0, deltaY: a };
  if (e === ` `) return { deltaX: 0, deltaY: t ? -a : a };
  if (e === `Home`) return { deltaX: 0, deltaY: -r };
  if (e === `End`) return { deltaX: 0, deltaY: i - r };
}
var rb = 100 / 6,
  ib = { passive: !1 };
function ab(e, t) {
  return e === 1 ? rb : e === 2 ? t : 1;
}
var ob = class {
    element;
    options;
    touchStart = { x: 0, y: 0 };
    lastDelta = { x: 0, y: 0 };
    window = { width: 0, height: 0 };
    emitter = new h6();
    constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
      (this.element = e),
        (this.options = t),
        window.addEventListener(`resize`, this.onWindowResize),
        this.onWindowResize(),
        this.element.addEventListener(`wheel`, this.onWheel, ib),
        this.element.addEventListener(`touchstart`, this.onTouchStart, ib),
        this.element.addEventListener(`touchmove`, this.onTouchMove, ib),
        this.element.addEventListener(`touchend`, this.onTouchEnd, ib);
    }
    on(e, t) {
      return this.emitter.on(e, t);
    }
    destroy() {
      this.emitter.destroy(),
        window.removeEventListener(`resize`, this.onWindowResize),
        this.element.removeEventListener(`wheel`, this.onWheel, ib),
        this.element.removeEventListener(`touchstart`, this.onTouchStart, ib),
        this.element.removeEventListener(`touchmove`, this.onTouchMove, ib),
        this.element.removeEventListener(`touchend`, this.onTouchEnd, ib);
    }
    onTouchStart = (e) => {
      let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
      (this.touchStart.x = t),
        (this.touchStart.y = n),
        (this.lastDelta = { x: 0, y: 0 }),
        this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e });
    };
    onTouchMove = (e) => {
      let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e,
        r = -(t - this.touchStart.x) * this.options.touchMultiplier,
        i = -(n - this.touchStart.y) * this.options.touchMultiplier;
      (this.touchStart.x = t),
        (this.touchStart.y = n),
        (this.lastDelta = { x: r, y: i }),
        this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e });
    };
    onTouchEnd = (e) => {
      this.emitter.emit(`scroll`, { deltaX: this.lastDelta.x, deltaY: this.lastDelta.y, event: e });
    };
    onWheel = (e) => {
      let { deltaMode: t } = e,
        { deltaX: n, deltaY: r } = e,
        i = ab(t, this.window.width),
        a = ab(t, this.window.height);
      (n *= i),
        (r *= a),
        (n *= this.options.wheelMultiplier),
        (r *= this.options.wheelMultiplier),
        this.emitter.emit(`scroll`, { deltaX: n, deltaY: r, event: e });
    };
    onWindowResize = () => {
      this.window = { width: window.innerWidth, height: window.innerHeight };
    };
  },
  sb = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)),
  cb = new WeakMap(),
  lb = class e {
    _isScrolling = !1;
    _isStopped = !1;
    _isLocked = !1;
    _isManuallyLocked = !1;
    _preventNextNativeScrollEvent = !1;
    _resetVelocityTimeout = null;
    _rafId = null;
    _isDraggingSelection = !1;
    _pressedNode = null;
    nestedInstances = new Set();
    _nestedSweepFrame = 0;
    _adopter = null;
    reducedMotionMediaQuery = window.matchMedia(`(prefers-reduced-motion: reduce)`);
    isTouching;
    isIos;
    time = 0;
    userData = {};
    lastVelocity = 0;
    velocity = 0;
    direction = 0;
    options;
    targetScroll;
    animatedScroll;
    animate = new f6();
    emitter = new h6();
    dimensions;
    virtualScroll;
    static get(e) {
      return cb.get(e);
    }
    constructor({
      wrapper: e = window,
      content: t = document.documentElement,
      eventsTarget: n = e,
      smoothWheel: r = !0,
      syncTouch: i = !1,
      syncTouchLerp: a = 0.075,
      touchInertiaExponent: o = 1.7,
      duration: s,
      easing: c,
      lerp: l = 0.1,
      infinite: u = !1,
      orientation: d = `vertical`,
      gestureOrientation: f = d === `horizontal` ? `both` : `vertical`,
      touchMultiplier: p = 1,
      wheelMultiplier: m = 1,
      autoResize: h = !0,
      prevent: g,
      virtualScroll: _,
      overscroll: v = !0,
      autoRaf: y = !1,
      anchors: b = !1,
      autoToggle: x = !1,
      allowNestedScroll: S = !1,
      __experimental__naiveDimensions: C = !1,
      naiveDimensions: w = C,
      stopInertiaOnNavigate: T = !1,
      respectReducedMotion: E = !0,
      smoothKeyboard: D = !1,
    } = {}) {
      (window.lenisVersion = s6),
        window.lenis || (window.lenis = {}),
        (window.lenis.version = s6),
        d === `horizontal` && (window.lenis.horizontal = !0),
        i === !0 && (window.lenis.touch = !0),
        (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
        (e && e !== document.documentElement) || (e = window),
        typeof s == `number` && typeof c != `function`
          ? (c = sb)
          : typeof c == `function` && typeof s != `number` && (s = 1),
        (this.options = {
          wrapper: e,
          content: t,
          eventsTarget: n,
          smoothWheel: r,
          syncTouch: i,
          syncTouchLerp: a,
          touchInertiaExponent: o,
          duration: s,
          easing: c,
          lerp: l,
          infinite: u,
          gestureOrientation: f,
          orientation: d,
          touchMultiplier: p,
          wheelMultiplier: m,
          autoResize: h,
          prevent: g,
          virtualScroll: _,
          overscroll: v,
          autoRaf: y,
          anchors: b,
          autoToggle: x,
          allowNestedScroll: S,
          naiveDimensions: w,
          stopInertiaOnNavigate: T,
          respectReducedMotion: E,
          smoothKeyboard: D,
        }),
        (this.dimensions = new m6(e, t, { autoResize: h })),
        this.updateClassName(),
        (this.targetScroll = this.animatedScroll = this.actualScroll),
        this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll),
        this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.addEventListener(`click`, this.onClick),
        this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown),
        (this.virtualScroll = new ob(n, { touchMultiplier: p, wheelMultiplier: m })),
        this.virtualScroll.on(`scroll`, this.onVirtualScroll),
        this.options.smoothKeyboard &&
          (window.addEventListener(`keydown`, this.onKeyDown),
          window.addEventListener(`keydown`, this.onKeyDownCapture, { capture: !0 }),
          window.addEventListener(`pointerdown`, this.onPress, { capture: !0 })),
        this.options.autoToggle &&
          (this.checkOverflow(), this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd)),
        cb.set(this.rootElement, this);
    }
    destroy() {
      for (let e of this.nestedInstances) e.destroy();
      this.nestedInstances.clear(),
        cb.get(this.rootElement) === this && cb.delete(this.rootElement),
        this.emitter.destroy(),
        this._resetVelocityTimeout !== null &&
          (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
        this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll),
        this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }),
        this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.removeEventListener(`click`, this.onClick),
        this.options.smoothKeyboard &&
          (window.removeEventListener(`keydown`, this.onKeyDown),
          window.removeEventListener(`keydown`, this.onKeyDownCapture, { capture: !0 }),
          window.removeEventListener(`pointerdown`, this.onPress, { capture: !0 })),
        this.options.autoToggle &&
          this.rootElement.removeEventListener(`transitionend`, this.onTransitionEnd),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName(),
        this._rafId && cancelAnimationFrame(this._rafId);
    }
    on(e, t) {
      return this.emitter.on(e, t);
    }
    off(e, t) {
      return this.emitter.off(e, t);
    }
    onScrollEnd = (e) => {
      e instanceof CustomEvent ||
        ((this.isScrolling === `smooth` || this.isScrolling === !1) && e.stopPropagation());
    };
    dispatchScrollendEvent = () => {
      this.options.wrapper.dispatchEvent(
        new CustomEvent(`scrollend`, {
          bubbles: this.options.wrapper === window,
          detail: { lenisScrollEnd: !0 },
        }),
      );
    };
    get overflow() {
      let e = this.isHorizontal ? `overflow-x` : `overflow-y`;
      return getComputedStyle(this.rootElement)[e];
    }
    checkOverflow() {
      [`hidden`, `clip`].includes(this.overflow) ? this.internalStop() : this.internalStart();
    }
    onTransitionEnd = (e) => {
      e.propertyName?.includes(`overflow`) && e.target === this.rootElement && this.checkOverflow();
    };
    setScroll(e) {
      this.isHorizontal
        ? this.options.wrapper.scrollTo({ left: e, behavior: `instant` })
        : this.options.wrapper.scrollTo({ top: e, behavior: `instant` });
    }
    onClick = (e) => {
      let t = e.composedPath().flatMap((e) => {
          if (!(e instanceof HTMLAnchorElement && e.href)) return [];
          try {
            return [new URL(e.href)];
          } catch {
            return [];
          }
        }),
        n = new URL(window.location.href);
      if (this.options.anchors) {
        let e = t.find((e) => n.host === e.host && n.pathname === e.pathname && e.hash);
        if (e) {
          let t =
              typeof this.options.anchors == `object` && this.options.anchors ? this.options.anchors : void 0,
            { hash: n } = e,
            r = document.getElementById(n.slice(1))
              ? n
              : n.replace(/(?:%[\da-f]{2})+/gi, (e) => {
                  try {
                    return decodeURIComponent(e);
                  } catch {
                    return e;
                  }
                });
          this.scrollTo(r, t);
          return;
        }
      }
      this.options.stopInertiaOnNavigate &&
        t.some((e) => n.host === e.host && n.pathname !== e.pathname) &&
        this.internalReset();
    };
    onPointerDown = (e) => {
      e.button === 1 && this.internalReset();
    };
    onPress = (e) => {
      e.target instanceof Node && (this._pressedNode = new WeakRef(e.target));
    };
    onKeyDownCapture = () => {
      window.removeEventListener(`keydown`, this.onKeyDown),
        window.addEventListener(`keydown`, this.onKeyDown);
    };
    onKeyDown = (e) => {
      if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
      let t = e.composedPath();
      if (tb(t[0], e.key)) return;
      let n = this._pressedNode?.deref();
      if (t[0] === document.body && n?.isConnected) {
        t = [];
        for (let e = n; e; e = e.parentNode ?? e.host ?? null) t.push(e);
      }
      if (!t.includes(this.rootElement) || this.prefersReducedMotion) return;
      let r = nb(
        e,
        this.isHorizontal ? this.dimensions.width : this.dimensions.height,
        this.options.infinite ? u6(this.targetScroll, this.limit) : this.targetScroll,
        this.limit,
      );
      r && this.onVirtualScroll({ ...r, event: e }, t);
    };
    isTouchOnSelectionHandle(e) {
      let t = window.getSelection();
      if (!t || t.isCollapsed || t.rangeCount === 0) return !1;
      let n = e.targetTouches[0] ?? e.changedTouches[0];
      if (!n) return !1;
      let r = t.getRangeAt(0).getClientRects();
      if (r.length === 0) return !1;
      let i = r[0],
        a = r[r.length - 1],
        o = Math.hypot(n.clientX - i.left, n.clientY - i.top) <= 40,
        s = Math.hypot(n.clientX - a.right, n.clientY - a.bottom) <= 40;
      return o || s;
    }
    onVirtualScroll = (e, t = e.event.composedPath()) => {
      if (typeof this.options.virtualScroll == `function` && this.options.virtualScroll(e) === !1) return;
      let { deltaX: n, deltaY: r, event: i } = e;
      if (
        (this.emitter.emit(`virtual-scroll`, { deltaX: n, deltaY: r, event: i }),
        i.ctrlKey || i.lenisStopPropagation)
      )
        return;
      let a = i.type.includes(`touch`),
        o = i.type.includes(`wheel`),
        s = i.type === `keydown`;
      if (
        a &&
        this.isIos &&
        (i.type === `touchstart` && (this._isDraggingSelection = this.isTouchOnSelectionHandle(i)),
        this._isDraggingSelection)
      ) {
        i.type === `touchend` && (this._isDraggingSelection = !1);
        return;
      }
      this.isTouching = i.type === `touchstart` || i.type === `touchmove`;
      let c = n === 0 && r === 0;
      if (this.options.syncTouch && a && i.type === `touchstart` && c && !this.isStopped && !this.isLocked) {
        this.internalReset();
        return;
      }
      let l =
          (this.options.gestureOrientation === `vertical` && r === 0) ||
          (this.options.gestureOrientation === `horizontal` && n === 0),
        u = this.options.allowNestedScroll === `smooth`;
      if (c || (l && !u)) return;
      let d = Math.abs(n) >= Math.abs(r) ? `horizontal` : `vertical`;
      if (this._adopter && d !== (this.isHorizontal ? `horizontal` : `vertical`)) return;
      let f = t.slice(0, t.indexOf(this.rootElement)),
        p = this.options.prevent,
        m = (e) =>
          (typeof p == `function` && p?.(e)) ||
          e.hasAttribute?.(`data-lenis-prevent`) ||
          (d === `vertical` && e.hasAttribute?.(`data-lenis-prevent-vertical`)) ||
          (d === `horizontal` && e.hasAttribute?.(`data-lenis-prevent-horizontal`)) ||
          (a && e.hasAttribute?.(`data-lenis-prevent-touch`)) ||
          (o && e.hasAttribute?.(`data-lenis-prevent-wheel`)) ||
          (s && e.hasAttribute?.(`data-lenis-prevent-keyboard`)),
        h = f.find(
          (e) =>
            e instanceof HTMLElement &&
            (m(e) ||
              ((this.options.allowNestedScroll || s) && this.hasNestedScroll(e, { deltaX: n, deltaY: r }))),
        );
      if (h) {
        u &&
          ((o && this.options.smoothWheel) || (a && this.options.syncTouch)) &&
          !f.slice(f.indexOf(h)).some((e) => e instanceof HTMLElement && m(e)) &&
          this.isNestedAdoptable(h) &&
          this.adoptNestedScroller(h, e);
        return;
      }
      if (l) return;
      let g = (this.options.syncTouch && a) || (this.options.smoothWheel && o) || s,
        _ = !g && i.type === `touchmove` && !i.cancelable;
      if (this.isStopped || (this.isLocked && !_)) {
        i.cancelable && i.preventDefault();
        return;
      }
      if (!g) {
        (this.isScrolling = `native`),
          (this.isLocked = !1),
          this.animate.stop(),
          this.settleNativeScrollLater(),
          (i.lenisStopPropagation = !0);
        return;
      }
      let v = r;
      this.options.gestureOrientation === `both`
        ? (v = Math.abs(r) > Math.abs(n) ? r : n)
        : this.options.gestureOrientation === `horizontal` && (v = n),
        (!this.options.overscroll ||
          this.options.infinite ||
          (this.options.wrapper !== window &&
            this.limit > 0 &&
            ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
              (this.animatedScroll === 0 && (this._adopter ? v : r) > 0) ||
              (this.animatedScroll === this.limit && (this._adopter ? v : r) < 0)))) &&
          (i.lenisStopPropagation = !0),
        i.cancelable && i.preventDefault();
      let y = a && this.options.syncTouch,
        b = a && i.type === `touchend`;
      b && (v = Math.sign(v) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
        this.scrollTo(this.targetScroll + v, {
          programmatic: !1,
          ...(y
            ? { lerp: b ? this.options.syncTouchLerp : 1 }
            : { lerp: this.options.lerp, duration: this.options.duration, easing: this.options.easing }),
        });
    };
    resize() {
      this.sweepNestedInstances(),
        this.dimensions.resize(),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        this.emit();
    }
    emit() {
      this.emitter.emit(`scroll`, this);
    }
    onNativeScroll = () => {
      if (
        (this._resetVelocityTimeout !== null &&
          (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
        this._preventNextNativeScrollEvent)
      )
        this._preventNextNativeScrollEvent = !1;
      else if (this.isScrolling === !1 || this.isScrolling === `native`) {
        let e = this.animatedScroll;
        (this.animatedScroll = this.targetScroll = this.actualScroll),
          (this.lastVelocity = this.velocity),
          (this.velocity = this.animatedScroll - e),
          (this.direction = Math.sign(this.animatedScroll - e)),
          this.isStopped || (this.isScrolling = `native`),
          this.emit(),
          this.settleNativeScrollLater();
      }
    };
    settleNativeScrollLater() {
      this._resetVelocityTimeout !== null && clearTimeout(this._resetVelocityTimeout),
        (this._resetVelocityTimeout = setTimeout(() => {
          (this._resetVelocityTimeout = null),
            this.isScrolling !== `smooth` &&
              (this.isScrolling !== !1 || this.velocity !== 0) &&
              ((this.lastVelocity = this.velocity),
              (this.velocity = 0),
              (this.isScrolling = !1),
              this.emit());
        }, 400));
    }
    internalReset() {
      (this.isLocked = !1),
        (this.isScrolling = !1),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity = 0),
        this.animate.stop();
    }
    reset() {
      this.internalReset(), this.emit();
    }
    start() {
      this.isStopped &&
        (this.options.autoToggle ? this.rootElement.style.removeProperty(`overflow`) : this.internalStart());
    }
    internalStart() {
      this.isStopped && (this.internalReset(), (this.isStopped = !1), this.emit());
    }
    stop() {
      this.isStopped ||
        (this.options.autoToggle
          ? this.rootElement.style.setProperty(`overflow`, `clip`)
          : this.internalStop());
    }
    internalStop() {
      this.isStopped || (this.internalReset(), (this.isStopped = !0), this.emit());
    }
    lock() {
      (this._isManuallyLocked = !0), this.updateClassName();
    }
    unlock() {
      (this._isManuallyLocked = !1), (this._isLocked = !1), this.updateClassName();
    }
    raf = (e) => {
      let t = this.time || e;
      if (((this.time = e), this.animate.advance((e - t) * 0.001), this.nestedInstances.size > 0)) {
        for (let n of this.nestedInstances) (n.time = t), n.raf(e);
        ++this._nestedSweepFrame >= 60 && ((this._nestedSweepFrame = 0), this.sweepNestedInstances());
      }
      this.options.autoRaf && (this._rafId = this.isAnimating ? requestAnimationFrame(this.raf) : null);
    };
    get isAnimating() {
      if (this.animate.isRunning) return !0;
      for (let e of this.nestedInstances) if (e.isAnimating) return !0;
      return !1;
    }
    startRaf() {
      if (this._adopter) return this._adopter.startRaf();
      this.options.autoRaf &&
        this._rafId === null &&
        (this._rafId = requestAnimationFrame((e) => {
          (this.time = e - 1e3 / 60), this.raf(e);
        }));
    }
    scrollTo(
      e,
      {
        offset: t = 0,
        immediate: n = !1,
        lock: r = !1,
        programmatic: i = !0,
        lerp: a = i ? this.options.lerp : void 0,
        duration: o = i ? this.options.duration : void 0,
        easing: s = i ? this.options.easing : void 0,
        onStart: c,
        onComplete: l,
        force: u = !1,
        userData: d,
      } = {},
    ) {
      if (
        (this.prefersReducedMotion && (i ? (n = !0) : ((a = 1), (s = o = void 0))),
        (this.isStopped || this._isLocked) && !u)
      )
        return;
      let f = e,
        p = t;
      if (typeof f == `string` && [`top`, `left`, `start`, `#`].includes(f)) f = 0;
      else if (typeof f == `string` && [`bottom`, `right`, `end`].includes(f)) f = this.limit;
      else {
        let e = null;
        if (
          (typeof f == `string`
            ? (e = f.startsWith(`#`) ? document.getElementById(f.slice(1)) : document.querySelector(f)) ||
              (f === `#top` ? (f = 0) : console.warn(`Lenis: Target not found`, f))
            : f instanceof Element && (e = f),
          e)
        ) {
          if (this.options.wrapper !== window) {
            let e = this.rootElement.getBoundingClientRect();
            p -= this.isHorizontal ? e.left : e.top;
          }
          let t = e.getBoundingClientRect(),
            n = getComputedStyle(e),
            r = this.isHorizontal
              ? Number.parseFloat(n.scrollMarginLeft)
              : Number.parseFloat(n.scrollMarginTop),
            i = getComputedStyle(this.rootElement),
            a = this.isHorizontal
              ? Number.parseFloat(i.scrollPaddingLeft)
              : Number.parseFloat(i.scrollPaddingTop);
          f =
            (this.isHorizontal ? t.left : t.top) +
            this.animatedScroll -
            (Number.isNaN(r) ? 0 : r) -
            (Number.isNaN(a) ? 0 : a);
        }
      }
      if (typeof f == `number`) {
        if (((f += p), this.options.infinite)) {
          if (i) {
            this.targetScroll = this.animatedScroll = this.scroll;
            let e = f - this.animatedScroll;
            e > this.limit / 2 ? (f -= this.limit) : e < -this.limit / 2 && (f += this.limit);
          }
        } else f = c6(0, f, this.limit);
        f === this.targetScroll
          ? (c?.(this), l?.(this))
          : ((this.userData = d ?? {}),
            n
              ? ((this.animatedScroll = this.targetScroll = f),
                this.setScroll(this.scroll),
                this.internalReset(),
                this.preventNextNativeScrollEvent(),
                this.emit(),
                l?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }))
              : (i || (this.targetScroll = f),
                typeof o == `number` && typeof s != `function`
                  ? (s = sb)
                  : typeof s == `function` && typeof o != `number` && (o = 1),
                this.animate.fromTo(this.animatedScroll, f, {
                  duration: o,
                  easing: s,
                  lerp: a,
                  onStart: () => {
                    r && (this.isLocked = !0), (this.isScrolling = `smooth`), c?.(this);
                  },
                  onUpdate: (e, t) => {
                    (this.isScrolling = `smooth`),
                      (this.lastVelocity = this.velocity),
                      (this.velocity = e - this.animatedScroll),
                      (this.direction = Math.sign(this.velocity)),
                      (this.animatedScroll = e),
                      this.setScroll(this.scroll),
                      i && (this.targetScroll = e),
                      t || this.emit(),
                      t &&
                        (this.internalReset(),
                        this.emit(),
                        l?.(this),
                        (this.userData = {}),
                        requestAnimationFrame(() => {
                          this.dispatchScrollendEvent();
                        }),
                        this.preventNextNativeScrollEvent());
                  },
                }),
                this.startRaf()));
      }
    }
    preventNextNativeScrollEvent() {
      (this._preventNextNativeScrollEvent = !0),
        requestAnimationFrame(() => {
          this._preventNextNativeScrollEvent = !1;
        });
    }
    sweepNestedInstances() {
      for (let e of this.nestedInstances)
        e.rootElement.isConnected || (this.nestedInstances.delete(e), e.destroy());
    }
    isNestedAdoptable(e) {
      return !(
        cb.has(e) ||
        e instanceof HTMLInputElement ||
        e instanceof HTMLTextAreaElement ||
        e instanceof HTMLSelectElement ||
        e.isContentEditable
      );
    }
    adoptNestedScroller(t, n) {
      let r = getComputedStyle(t),
        i = [`auto`, `overlay`, `scroll`].includes(r.overflowX) && t.scrollWidth > t.clientWidth,
        a = [`auto`, `overlay`, `scroll`].includes(r.overflowY) && t.scrollHeight > t.clientHeight,
        o = i && !a ? `horizontal` : `vertical`,
        s = window.lenis?.horizontal,
        c = new e({
          wrapper: t,
          content: t.firstElementChild ?? t,
          eventsTarget: t,
          orientation: o,
          gestureOrientation: o,
          smoothWheel: this.options.smoothWheel,
          syncTouch: this.options.syncTouch,
          syncTouchLerp: this.options.syncTouchLerp,
          touchInertiaExponent: this.options.touchInertiaExponent,
          duration: this.options.duration,
          easing: this.options.easing,
          lerp: this.options.lerp,
          touchMultiplier: this.options.touchMultiplier,
          wheelMultiplier: this.options.wheelMultiplier,
          autoResize: this.options.autoResize,
          prevent: this.options.prevent,
          overscroll: this.options.overscroll,
          allowNestedScroll: this.options.allowNestedScroll,
          naiveDimensions: this.options.naiveDimensions,
          respectReducedMotion: this.options.respectReducedMotion,
          smoothKeyboard: this.options.smoothKeyboard,
          infinite: !1,
          anchors: !1,
          autoToggle: !1,
          stopInertiaOnNavigate: !1,
          autoRaf: !1,
        });
      (c._adopter = this),
        window.lenis && (window.lenis.horizontal = s),
        this.nestedInstances.add(c),
        n.event.type.includes(`touch`) &&
          ((c.virtualScroll.touchStart.x = this.virtualScroll.touchStart.x),
          (c.virtualScroll.touchStart.y = this.virtualScroll.touchStart.y),
          (c.virtualScroll.lastDelta.x = this.virtualScroll.lastDelta.x),
          (c.virtualScroll.lastDelta.y = this.virtualScroll.lastDelta.y)),
        c.onVirtualScroll(n);
    }
    hasNestedScroll(e, { deltaX: t, deltaY: n }) {
      let r = Date.now();
      e._lenis ||= {};
      let i = e._lenis,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p,
        m;
      if (r - (i.time ?? 0) > 2e3) {
        i.time = Date.now();
        let t = window.getComputedStyle(e);
        if (
          ((i.computedStyle = t),
          (a = [`auto`, `overlay`, `scroll`].includes(t.overflowX)),
          (o = [`auto`, `overlay`, `scroll`].includes(t.overflowY)),
          (l = [`auto`].includes(t.overscrollBehaviorX)),
          (u = [`auto`].includes(t.overscrollBehaviorY)),
          (i.hasOverflowX = a),
          (i.hasOverflowY = o),
          !(a || o))
        )
          return !1;
        (d = e.scrollWidth),
          (f = e.scrollHeight),
          (p = e.clientWidth),
          (m = e.clientHeight),
          (s = d > p),
          (c = f > m),
          (i.isScrollableX = s),
          (i.isScrollableY = c),
          (i.scrollWidth = d),
          (i.scrollHeight = f),
          (i.clientWidth = p),
          (i.clientHeight = m),
          (i.hasOverscrollBehaviorX = l),
          (i.hasOverscrollBehaviorY = u);
      } else
        (s = i.isScrollableX),
          (c = i.isScrollableY),
          (a = i.hasOverflowX),
          (o = i.hasOverflowY),
          (d = i.scrollWidth),
          (f = i.scrollHeight),
          (p = i.clientWidth),
          (m = i.clientHeight),
          (l = i.hasOverscrollBehaviorX),
          (u = i.hasOverscrollBehaviorY);
      if (!((a && s) || (o && c))) return !1;
      let h = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`,
        g,
        _,
        v,
        y,
        b,
        x;
      if (h === `horizontal`) (g = Math.round(e.scrollLeft)), (_ = d - p), (v = t), (y = a), (b = s), (x = l);
      else if (h === `vertical`)
        (g = Math.round(e.scrollTop)), (_ = f - m), (v = n), (y = o), (b = c), (x = u);
      else return !1;
      return (!x && (g >= _ || g <= 0)) || ((v > 0 ? g < _ : g > 0) && y && b);
    }
    get rootElement() {
      return this.options.wrapper === window ? document.documentElement : this.options.wrapper;
    }
    get limit() {
      return this.options.naiveDimensions
        ? this.isHorizontal
          ? this.rootElement.scrollWidth - this.rootElement.clientWidth
          : this.rootElement.scrollHeight - this.rootElement.clientHeight
        : this.dimensions.limit[this.isHorizontal ? `x` : `y`];
    }
    get isHorizontal() {
      return this.options.orientation === `horizontal`;
    }
    get actualScroll() {
      let e = this.options.wrapper;
      return this.isHorizontal ? (e.scrollX ?? e.scrollLeft) : (e.scrollY ?? e.scrollTop);
    }
    get scroll() {
      return this.options.infinite ? u6(this.animatedScroll, this.limit) : this.animatedScroll;
    }
    get progress() {
      return this.limit === 0 ? 1 : this.scroll / this.limit;
    }
    get isScrolling() {
      return this._isScrolling;
    }
    set isScrolling(e) {
      this._isScrolling !== e && ((this._isScrolling = e), this.updateClassName());
    }
    get isStopped() {
      return this._isStopped;
    }
    set isStopped(e) {
      this._isStopped !== e && ((this._isStopped = e), this.updateClassName());
    }
    get isLocked() {
      return this._isLocked || this._isManuallyLocked;
    }
    set isLocked(e) {
      this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
    }
    get isSmooth() {
      return this.isScrolling === `smooth`;
    }
    get prefersReducedMotion() {
      return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches;
    }
    get className() {
      let e = `lenis`;
      return (
        this.options.autoToggle && (e += ` lenis-autoToggle`),
        this.isStopped && (e += ` lenis-stopped`),
        this.isLocked && (e += ` lenis-locked`),
        this.isScrolling && (e += ` lenis-scrolling`),
        this.isScrolling === `smooth` && (e += ` lenis-smooth`),
        e
      );
    }
    updateClassName() {
      this.cleanUpClassName(),
        this.className.split(` `).forEach((e) => {
          this.rootElement.classList.add(e);
        });
    }
    cleanUpClassName() {
      for (let e of Array.from(this.rootElement.classList))
        (e === `lenis` || e.startsWith(`lenis-`)) && this.rootElement.classList.remove(e);
    }
  },
  $ = te(),
  ub = `inline-flex min-h-11 items-center gap-2 select-none [-webkit-touch-callout:none]`,
  db = `https://wa.me/${A.whatsapp}`,
  fb = ({ className: e = `` }) =>
    $.jsxs(`a`, {
      href: S.otherHref,
      lang: S.otherLang,
      hrefLang: S.otherLang,
      className: `${ub} ${e}`,
      children: [$.jsx(h, { name: `globe` }), S.otherLabel],
    });
function pb() {
  let e = N.useRef(),
    t = () => e.current.close(),
    n = $.jsx(`a`, {
      href: `#top`,
      onClick: t,
      className: `${ub} font-display text-2xl font-extrabold`,
      children: S.brand,
    }),
    r = `flex h-14 items-center justify-between gap-4 rounded-btn ps-5 pe-1.5 md:h-16 md:ps-7 md:pe-2 short:h-14`;
  return $.jsxs(`header`, {
    className: `pointer-events-none fixed inset-x-3 top-[max(.75rem,env(safe-area-inset-top))] z-20 md:inset-x-(--side) md:top-5 short:top-2`,
    children: [
      $.jsxs(`div`, {
        className: `glass pointer-events-auto [--fill:rgb(11_26_46/.8)] ${r}`,
        children: [
          n,
          $.jsx(`nav`, {
            "aria-label": S.navLabel,
            className: `hidden items-center gap-1 md:flex`,
            children: u.map((e) =>
              $.jsx(
                `a`,
                {
                  href: `#${e.id}`,
                  className: `${ub} rounded-btn px-2 font-medium whitespace-nowrap transition-colors duration-200 hover:bg-white/10 active:bg-white/15 lg:px-5`,
                  children: e[D],
                },
                e.id,
              ),
            ),
          }),
          $.jsxs(`div`, {
            className: `flex items-center gap-1.5 [--icon:var(--color-stone)] lg:gap-3`,
            children: [
              $.jsx(fb, {
                className: `rounded-btn px-3 font-medium transition-colors duration-200 hover:bg-white/10 max-md:hidden`,
              }),
              $.jsx(`a`, {
                href: `/nawara-last/panel/`,
                rel: `nofollow`,
                "aria-label": S.signIn,
                title: S.signIn,
                className: `btn size-11 min-h-0 p-0! hover:bg-white/10 md:size-12 short:size-11`,
                children: $.jsx(h, { name: `user`, className: `size-8` }),
              }),
              $.jsxs(`a`, {
                href: db,
                "aria-label": S.whatsapp,
                className: `btn btn-gold size-11 min-h-0 p-0! text-sm whitespace-nowrap md:size-12 lg:w-auto lg:px-5! short:size-11`,
                children: [
                  $.jsx(h, { name: `chat`, className: `size-8 lg:size-7` }),
                  $.jsx(`span`, { className: `max-lg:hidden`, children: S.whatsapp }),
                ],
              }),
              $.jsx(`button`, {
                type: `button`,
                "aria-haspopup": `dialog`,
                "aria-label": S.menu,
                onClick: () => e.current.showModal(),
                className: `btn size-11 min-h-0 p-0! md:hidden`,
                children: $.jsx(h, { name: `menu`, className: `size-7` }),
              }),
            ],
          }),
        ],
      }),
      $.jsxs(`dialog`, {
        ref: e,
        "aria-label": S.navLabel,
        "data-lenis-prevent": !0,
        className: `dusk pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain px-3 pt-[max(.75rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-stone transition-opacity duration-200 open:flex starting:open:opacity-0 md:hidden`,
        children: [
          $.jsxs(`div`, {
            className: `shrink-0 [--icon:var(--color-stone)] ${r}`,
            children: [
              n,
              $.jsx(`button`, {
                type: `button`,
                "aria-label": S.close,
                onClick: t,
                className: `btn size-11 min-h-0 bg-white/10 p-0!`,
                children: $.jsx(h, { name: `close`, className: `size-6` }),
              }),
            ],
          }),
          $.jsx(`nav`, {
            "aria-label": S.navLabel,
            className: `my-auto grid gap-1 py-8`,
            children: u.map((e, n) =>
              $.jsxs(
                `a`,
                {
                  href: `#${e.id}`,
                  onClick: t,
                  style: { transitionDelay: `${60 + n * 45}ms` },
                  className: `flex min-h-18 items-center gap-5 rounded-card px-5 font-display text-[2rem] leading-normal font-extrabold transition-[opacity,transform] duration-500 ease-out active:bg-white/10 starting:translate-y-5 starting:opacity-0`,
                  children: [
                    $.jsx(h, { name: e.icon, className: `size-10` }),
                    $.jsx(`span`, { className: `flex-1`, children: e[D] }),
                    $.jsx(h, { name: `go`, className: `turn size-8` }),
                  ],
                },
                e.id,
              ),
            ),
          }),
          $.jsxs(`div`, {
            className: `grid shrink-0 grid-cols-[1fr_auto] gap-3 px-2`,
            children: [
              $.jsxs(`a`, {
                href: db,
                className: `btn btn-gold min-h-14`,
                children: [$.jsx(h, { name: `chat`, className: `size-8` }), S.whatsapp],
              }),
              $.jsx(fb, { className: `btn min-h-14 bg-white/10 [--icon:var(--color-stone)]` }),
            ],
          }),
        ],
      }),
    ],
  });
}
var mb = 11,
  hb = c.length - 1;
function gb({ world: e, still: t, onEnter: n, onRise: r }) {
  let o = N.useRef(),
    l = N.useRef(),
    [u, d] = N.useState(0),
    [f, m] = N.useState(0);
  N.useEffect(() => {
    if (t) return;
    let n = Q.create({
        trigger: o.current,
        start: `top top`,
        end: `bottom bottom`,
        onUpdate: ({ progress: t }) => {
          e?.journey(t),
            d(c.findIndex((e) => t >= e.at[0] && t <= e.at[1])),
            m(t > 0.655 ? 7 : (e?.level(t) ?? 0));
        },
      }),
      r =
        e &&
        Q.create({
          trigger: o.current,
          start: `bottom bottom`,
          end: `bottom top`,
          onUpdate: (t) => {
            e.away = t.progress * (t.end - t.start);
          },
          onRefresh: (t) => {
            e.away = t.progress * (t.end - t.start);
          },
        });
    return (
      e && Q.isInViewport(o.current) && e.journey(n.progress),
      () => {
        n.kill(), r?.kill();
      }
    );
  }, [e, t]),
    N.useEffect(() => {
      if (!e) return;
      let [t, n, r, i] = a(M.plaza);
      return e.watch(() => {
        if (!l.current) return;
        let a = e.flat > 0.9;
        if (((l.current.style.display = a ? `` : `none`), !a)) return;
        let [o, s] = e.project(t, 0, n),
          [c, u] = e.project(t + r, 0, n + i);
        Object.assign(l.current.style, {
          left: `${o}px`,
          top: `${s + e.away}px`,
          width: `${c - o}px`,
          height: `${u - s}px`,
        });
      });
    }, [e]);
  let g = (e) =>
    $.jsxs(`button`, {
      type: `button`,
      onClick: r,
      inert: !!u,
      className: `${e} pointer-events-auto items-center gap-2 text-sm font-bold whitespace-nowrap transition-opacity duration-500 ${u ? `opacity-0` : ``}`,
      children: [$.jsx(h, { name: `down`, className: `bob size-6` }), S.scroll],
    });
  return $.jsx(`section`, {
    ref: o,
    "data-stage": !0,
    id: `top`,
    "aria-label": S.journey,
    className: `relative ${t ? `` : `h-[1050vh]`}`,
    children: $.jsxs(`div`, {
      className: `sticky top-0 h-svh overflow-x-clip`,
      children: [
        $.jsx(`div`, {
          className: `pointer-events-none absolute inset-x-0 top-0 h-lvh bg-linear-to-t from-ink via-ink/72 via-34% to-transparent to-66% transition-opacity duration-700 wide:from-ink/92 wide:via-ink/60 wide:via-30% wide:to-62% ${_ ? `wide:bg-linear-to-l` : `wide:bg-linear-to-r`} ${u < 0 ? `opacity-0` : u === 5 ? `opacity-80` : `opacity-100`}`,
        }),
        $.jsx(s, {
          ref: l,
          plan: M.plaza,
          onRoom: (e) => n({ room: e.id, seamless: !0 }),
          className: `absolute! transition-opacity duration-500 ${u === hb ? `opacity-100` : `invisible opacity-0`}`,
        }),
        $.jsx(`div`, {
          className: `absolute inset-x-6 bottom-[calc(3.25rem+var(--foot))] grid md:inset-x-(--side) wide:inset-x-auto wide:start-(--side) wide:top-[53%] wide:bottom-auto wide:w-[min(42rem,41vw)] wide:-translate-y-1/2 short:top-[54%] short:w-[46vw]`,
          children: c.map((e, t) => {
            let [r, i] = p(e),
              a = t ? `h2` : `h1`,
              o = t === u;
            return $.jsxs(
              `div`,
              {
                inert: !o,
                className: `col-start-1 row-start-1 self-end transition-[opacity,transform] duration-600 ease-out wide:self-center ${o ? `opacity-100 delay-150` : t < u ? `-translate-y-7 opacity-0` : `translate-y-7 opacity-0`}`,
                children: [
                  $.jsx(a, {
                    className: `font-display text-[clamp(2.45rem,7vw,4rem)] leading-[1.2] font-extrabold text-balance wide:text-[clamp(1.6rem,min(5.2vw,10.5vh),5.4rem)] short:text-[clamp(1.5rem,min(4.6vw,9.6vh),2.6rem)]`,
                    children: r,
                  }),
                  $.jsx(`p`, {
                    className: `mt-4 max-w-[36ch] text-base leading-[1.95] text-pretty text-stone/85 md:mt-5 md:text-xl md:leading-[2] wide:text-[clamp(.95rem,min(1.5vw,3.2vh),1.25rem)] short:mt-2.5 short:text-sm short:leading-[1.8] ${t === hb ? `short:max-w-[37vw]` : ``}`,
                    children: i,
                  }),
                  (t === 0 || t === hb) &&
                    $.jsxs(`div`, {
                      className: `mt-6 flex flex-wrap items-center gap-3 max-[24rem]:gap-2 max-[24rem]:*:px-3.5 max-[24rem]:*:text-sm wide:mt-[4.6vh] short:mt-3.5 short:gap-2 short:*:min-h-11 short:*:px-4 short:*:text-sm`,
                      children: [
                        $.jsxs(`button`, {
                          type: `button`,
                          onClick: () => n({ mode: `in`, seamless: t === hb }),
                          className: `btn btn-gold`,
                          children: [
                            $.jsx(h, { name: `enter`, className: `turn size-7` }),
                            t ? S.explore : S.stepIn,
                          ],
                        }),
                        !t &&
                          $.jsxs(`a`, {
                            href: `#works`,
                            className: `btn glass`,
                            children: [$.jsx(h, { name: `cube` }), S.seeWorks],
                          }),
                      ],
                    }),
                ],
              },
              r,
            );
          }),
        }),
        $.jsxs(`div`, {
          className: `absolute end-5 top-28 bottom-[max(49%,23rem)] w-10 transition-opacity duration-500 [@media(height<37rem)_and_(width<35rem)]:hidden wide:end-(--side) wide:top-[22%] wide:bottom-[18%] ${u === hb ? `opacity-0` : ``}`,
          "aria-hidden": `true`,
          children: [
            Array.from({ length: mb }, (e, t) =>
              $.jsx(
                `span`,
                {
                  style: { bottom: `${(t / 10) * 100}%` },
                  className: `absolute end-0 h-0.5 w-7 rounded-full transition-[transform,background-color] duration-500 ltr:origin-right rtl:origin-left ${t < f ? `bg-gold` : `scale-x-45 bg-stone/50`}`,
                },
                t,
              ),
            ),
            $.jsx(`span`, {
              className: `absolute inset-y-0 end-10 flex items-end transition-transform duration-500`,
              style: { transform: `translateY(calc(${(-Math.max(0, f - 1) / 10) * 100}% + 1.1rem))` },
              children: $.jsxs(`span`, {
                className: `glass flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-bold whitespace-nowrap`,
                children: [
                  e || t ? $.jsx(h, { name: `floors`, className: `size-5.5` }) : $.jsx(C, {}),
                  !e && !t ? S.wake : f ? i(f - 1) : S.ground,
                ],
              }),
            }),
          ],
        }),
        $.jsxs(`div`, {
          className: `pointer-events-none absolute inset-x-6 bottom-[calc(.25rem+var(--foot))] grid min-h-11 grid-cols-[1fr_auto] items-center gap-4 text-xs text-stone/85 [text-shadow:0_0_4px_var(--color-ink),0_0_4px_var(--color-ink)] md:inset-x-(--side) wide:bottom-7 wide:min-h-12 wide:grid-cols-[1fr_auto_1fr] short:bottom-2`,
          children: [
            $.jsx(`p`, { children: S.model }),
            g(`flex h-11 text-gold wide:hidden`),
            g(`glass hidden h-12 rounded-full ps-4 pe-5 text-stone [text-shadow:none] wide:flex short:h-11`),
          ],
        }),
      ],
    }),
  });
}
function _b({ name: e, src: t = o(e), tall: n, when: r = `(max-width: 767px)`, sizes: i, width: a, ...s }) {
  let c = (t) => o(e, t) && (i ? `${o(`${e}-s`, t)} ${a / 2}w, ${o(e, t)} ${a}w` : o(e, t));
  return $.jsxs(`picture`, {
    children: [
      n && [`avif`, `webp`].map((e) => $.jsx(`source`, { media: r, type: `image/${e}`, srcSet: o(n, e) }, e)),
      e && $.jsx(`source`, { type: `image/avif`, srcSet: c(`avif`), sizes: i }),
      $.jsx(`img`, {
        src: t,
        srcSet: i && c(`webp`),
        sizes: i,
        width: a,
        alt: ``,
        onError: (e) => {
          e.currentTarget.style.visibility = `hidden`;
        },
        ...s,
      }),
    ],
  });
}
var e8 = [
    [`salon`, ne.salon],
    [`kitchen`, ne.kitchen],
    [`bed2`, ne.bed],
    [`balcony`, ne.balcony],
  ],
  t8 = [9.2, 20.5];
function n8({ head: e, onEnter: t }) {
  let n = N.useRef(),
    r = N.useRef(null),
    i = N.useRef({ 0: 2 }),
    [a, o] = N.useState(_ ? 0 : 100),
    [s, c] = N.useState(!1),
    [l, u] = N.useState(0),
    [d, f] = N.useState(0),
    [g, v] = N.useReducer((e, t) => (e.includes(t) ? e : [...e, t]), [0]),
    y = _ ? a : 100 - a,
    b = y > 50;
  N.useEffect(() => {
    let e = new IntersectionObserver(
      ([t]) => {
        t.isIntersecting && (e.disconnect(), o(50));
      },
      { threshold: 0.55 },
    );
    return e.observe(n.current), () => e.disconnect();
  }, []);
  let x = (e) => {
      v(e), u(e), i.current[e] > 1 && f(e);
    },
    C = (e) => {
      (i.current[e] = (i.current[e] ?? 0) + 1), e === l && i.current[e] > 1 && f(e);
    },
    w = (e) => {
      e.button || (e.currentTarget.setPointerCapture(e.pointerId), (r.current = { from: e.clientX, x: a }));
    },
    T = (e) => {
      let t = r.current;
      !t ||
        (!t.moved && Math.abs(e.clientX - t.from) < 5) ||
        ((t.moved = !0), c(!0), o(m(t.x + ((e.clientX - t.from) / n.current.offsetWidth) * 100, 0, 100)));
    },
    E = (e) => {
      let t = r.current,
        i = n.current.getBoundingClientRect();
      (r.current = null),
        c(!1),
        t && !t.moved && e.type === `pointerup` && o(m(((e.clientX - i.left) / i.width) * 100, 0, 100));
    },
    D = { ArrowLeft: a - 5, ArrowRight: a + 5, Home: _ ? 0 : 100, End: _ ? 100 : 0 },
    O = (e) =>
      g.map((t) =>
        $.jsx(
          _b,
          {
            name: `${e8[t][0]}-${e}`,
            tall: `${e8[t][0]}-${e}-tall`,
            when: `(max-width: 767px) and (orientation: portrait)`,
            width: `2000`,
            height: `1000`,
            loading: `lazy`,
            decoding: `async`,
            draggable: `false`,
            onLoad: () => C(t),
            className: `absolute inset-0 size-full object-cover transition-opacity duration-700 ${t === d ? `` : `opacity-0`}`,
          },
          t,
        ),
      ),
    k = (e, t, n) =>
      $.jsxs(`span`, {
        className: `mark absolute top-4 min-h-10 px-4 text-sm md:top-6 md:text-base ${n}`,
        children: [$.jsx(h, { name: e, className: `size-7` }), t],
      });
  return $.jsxs(`section`, {
    id: `lights`,
    className: `scroll-mt-20`,
    children: [
      e,
      $.jsxs(`div`, {
        ref: n,
        "data-rise": !0,
        "data-drag": s || void 0,
        style: { "--x": `${a}%` },
        className: `lights card mt-9 aspect-[5/7] max-h-[86svh] w-full md:mt-14 md:aspect-[2/1]`,
        children: [
          $.jsxs(`div`, {
            onPointerDown: w,
            onPointerMove: T,
            onPointerUp: E,
            onPointerCancel: E,
            className: `absolute inset-0 cursor-ew-resize touch-pan-y select-none`,
            children: [
              O(`night`),
              k(`moon`, S.night, `end-4 md:end-6`),
              $.jsx(`div`, {
                className: `day absolute inset-0 overflow-hidden`,
                children: $.jsxs(`div`, {
                  className: `absolute inset-0`,
                  children: [O(`day`), k(`sun`, S.day, `start-4 md:start-6`)],
                }),
              }),
              $.jsxs(`div`, {
                className: `seam absolute inset-0`,
                children: [
                  $.jsx(`i`, { className: `absolute inset-y-0 -left-px w-0.5 bg-gold` }),
                  $.jsx(`div`, {
                    role: `slider`,
                    tabIndex: 0,
                    "aria-label": S.lightsLabel,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "aria-valuenow": Math.round(y),
                    "aria-valuetext": b ? S.night : S.day,
                    onKeyDown: (e) => {
                      e.key in D && (e.preventDefault(), o(m(D[e.key], 0, 100)));
                    },
                    className: `mark absolute! top-[42%] left-0 size-14 -translate-1/2 justify-center rounded-full md:top-1/2 md:size-16`,
                    children: $.jsx(h, { name: `move`, className: `size-8` }),
                  }),
                ],
              }),
            ],
          }),
          $.jsxs(`div`, {
            className: `glass absolute inset-x-3 bottom-3 z-2 grid gap-2 rounded-[1.6rem] p-1.5 [--fill:rgb(11_26_46/.76)] md:inset-x-5 md:bottom-5 md:p-2 row:flex row:items-center row:justify-between row:rounded-btn`,
            children: [
              $.jsx(`div`, {
                role: `group`,
                "aria-label": S.rooms,
                className: `grid grid-cols-4 gap-1 row:flex`,
                children: e8.map(([e, t], n) =>
                  $.jsxs(
                    `button`,
                    {
                      type: `button`,
                      "aria-pressed": n === l,
                      onPointerEnter: () => v(n),
                      onClick: () => x(n),
                      className: `tab max-md:h-15 max-md:flex-col max-md:gap-0.5! max-md:px-0! max-md:text-xs max-md:whitespace-nowrap max-md:short:h-13 max-md:short:px-3! md:min-h-13! md:px-4! md:whitespace-nowrap lg:px-5! ${n === l ? `on` : `text-stone!`}`,
                      children: [$.jsx(h, { name: t.icon, className: `md:max-lg:hidden` }), p(t)],
                    },
                    e,
                  ),
                ),
              }),
              $.jsxs(`button`, {
                type: `button`,
                onClick: () =>
                  t(
                    {
                      room: `a-${e8[l][0]}`,
                      hour: t8[+b],
                      cover: n.current.querySelectorAll(`img`)[g.indexOf(d) + (b ? 0 : g.length)].currentSrc,
                    },
                    n.current,
                  ),
                className: `btn btn-gold whitespace-nowrap`,
                children: [$.jsx(h, { name: `enter`, className: `turn size-7` }), S.enterRoom],
              }),
            ],
          }),
        ],
      }),
      $.jsx(`p`, { className: `mt-5 text-sm leading-7 text-mist`, children: S.sample }),
    ],
  });
}
var r8 = `font-display text-[clamp(2.3rem,5vw,5rem)] leading-[1.2] font-extrabold text-balance`,
  i8 = `max-w-[36ch] text-base leading-[2] text-mist text-pretty md:text-xl md:leading-[2]`,
  a8 = `px-6 md:px-(--side)`;
function o8(e, t, n, r = `top top`, i = `bottom bottom`) {
  let a = N.useRef();
  (a.current = t),
    N.useEffect(() => {
      if (n) return;
      let t = (e) => a.current(e.progress),
        o = Q.create({ trigger: e.current, start: r, end: i, onUpdate: t, onRefresh: t });
      return () => o.kill();
    }, [e, n, r, i]);
}
var s8 = ({ of: e, className: t = `` }) =>
  $.jsx(`ul`, {
    className: `flex flex-wrap gap-x-5 gap-y-1 ${t}`,
    children: e.map(([e, t]) =>
      $.jsxs(
        `li`,
        {
          className: `flex items-center gap-2 leading-7`,
          children: [$.jsx(h, { name: e, className: `size-6` }), t],
        },
        e,
      ),
    ),
  });
function c8({ still: e }) {
  let t = N.useRef(),
    n = S.statement.split(` `);
  return (
    o8(
      t,
      (e) =>
        t.current.querySelectorAll(`span`).forEach((t, r) => {
          t.style.opacity = 0.2 + 0.8 * m((e * (n.length + 4) - r) / 3);
        }),
      e,
      `top 55%`,
      `bottom 90%`,
    ),
    $.jsx(`section`, {
      ref: t,
      className: e ? `py-32` : `h-[210vh]`,
      children: $.jsx(`div`, {
        className: `grid items-center ${a8} ${e ? `` : `sticky top-0 h-svh`}`,
        children: $.jsx(`p`, {
          className: `max-w-[25ch] font-display text-[clamp(1.9rem,4.6vw,4.6rem)] leading-[1.55] font-extrabold`,
          children: n.map((e, t) => $.jsxs(`span`, { children: [e, ` `] }, t)),
        }),
      }),
    })
  );
}
function l8({ onOpen: i, added: o = [] }) {
  return $.jsxs(`section`, {
    id: `works`,
    className: `scroll-mt-20 py-[14vh] ${a8}`,
    children: [
      $.jsxs(`div`, {
        className: `grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6`,
        children: [
          $.jsxs(`header`, {
            "data-rise": !0,
            className: `mb-4 md:col-span-full`,
            children: [
              $.jsx(`h2`, { className: r8, children: S.works }),
              $.jsx(`p`, { className: `mt-5 ${i8}`, children: S.worksText }),
            ],
          }),
          [...e.filter((e) => n[e.slug] && !e.hidden), ...o].map((e) => {
            let [o, s, c, l = e.slug] = (!e.photo && n[e.slug]) || [960, 1200, e.tint],
              u = M[f[e.slug].home(f[e.slug].start)],
              d = u && t(u),
              [p, m, g, v] = u ? a(u) : [],
              y = w(e);
            return $.jsxs(
              `article`,
              {
                "data-rise": !0,
                style: { "--tint": c },
                className: `group card work lg:[--shape:8/9]`,
                children: [
                  $.jsx(_b, {
                    ...(e.photo ? { src: e.photo } : { name: l }),
                    tall: e.slug === `villa` && !e.photo && `villa-tall`,
                    when: `all`,
                    sizes: e.photo ? void 0 : `(min-width: 1024px) 29vw, (min-width: 768px) 43vw, 100vw`,
                    width: o,
                    height: s,
                    loading: `lazy`,
                    decoding: `async`,
                    alt: _ ? `نمای سه‌بعدی ${e.name}` : `3D view of ${e.name}`,
                    onLoad:
                      e.quick && !navigator.connection?.saveData
                        ? () => fetch(e.quick, { priority: `low` }).catch(() => {})
                        : void 0,
                    className: `absolute inset-x-0 top-0 h-[calc(100%-6rem)] w-full object-cover transition-[scale] duration-900 ease-out group-hover:scale-[1.14] ${e.photo ? `object-[50%_30%]` : `object-top`}`,
                  }),
                  (e.drawing || u) &&
                    $.jsx(`div`, {
                      className: `trace absolute inset-0 z-1 grid place-items-center bg-ink/72 pb-40`,
                      "aria-hidden": `true`,
                      children: e.drawing
                        ? $.jsx(`div`, {
                            className: `h-[62%] w-[78%] bg-contain bg-center bg-no-repeat`,
                            style: { "--drawing": `url(${e.drawing})` },
                          })
                        : $.jsx(`svg`, {
                            viewBox: `${p} ${m} ${g} ${v}`,
                            className: `h-[58%] max-w-[76%]`,
                            fill: `none`,
                            stroke: `var(--color-gold)`,
                            strokeWidth: `.07`,
                            children: $.jsx(`path`, { pathLength: `1`, d: d.walls + d.doors }),
                          }),
                    }),
                  $.jsxs(`div`, {
                    className: `melt z-2 px-6 pb-5`,
                    children: [
                      $.jsx(`h3`, {
                        className: `font-display leading-normal font-extrabold ${_ ? `text-[clamp(1.5rem,1.7vw,1.9rem)]` : `text-[clamp(1.35rem,1.6vw,1.8rem)]`}`,
                        children: e.name,
                      }),
                      (e.place || y.length > 0) &&
                        $.jsxs(`div`, {
                          className: `mt-1.5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 text-sm leading-6`,
                          children: [
                            e.place && $.jsx(`p`, { children: e.place }),
                            $.jsx(`dl`, {
                              className: `flex flex-wrap gap-y-1 divide-x divide-white/20`,
                              children: y.map(([t, n, r]) =>
                                $.jsxs(
                                  `div`,
                                  {
                                    className: `flex flex-col-reverse px-4 first:ps-0 last:pe-0 ${e.place ? `text-center` : ``}`,
                                    children: [
                                      $.jsx(`dt`, { className: `text-stone/75`, children: r }),
                                      $.jsx(`dd`, { className: `font-semibold`, children: n }),
                                    ],
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        }),
                      $.jsxs(`p`, {
                        className: `mt-4 flex items-center justify-between border-t border-white/15 pt-4 text-sm text-stone/75`,
                        children: [
                          S.design,
                          $.jsxs(`span`, {
                            className: `flex items-center gap-1.5 font-semibold text-stone`,
                            children: [S.open, $.jsx(h, { name: `go`, className: `turn size-6` })],
                          }),
                        ],
                      }),
                    ],
                  }),
                  $.jsx(`button`, {
                    type: `button`,
                    onClick: (t) => {
                      let n = t.currentTarget.parentNode;
                      i(e.slug, { cover: n.querySelector(`img`).currentSrc }, n);
                    },
                    "aria-label": r(e.name, S.openBlock),
                    className: `absolute inset-0 z-4 size-full rounded-card focus-visible:outline-offset-[-6px]`,
                  }),
                ],
              },
              e.slug,
            );
          }),
        ],
      }),
      $.jsx(`p`, { className: `mt-5 text-sm leading-7 text-mist`, children: S.model }),
      $.jsxs(`div`, {
        "data-rise": !0,
        className: `panel mt-[9vh] p-6 md:p-12`,
        children: [
          $.jsx(`h3`, {
            className: `font-display text-2xl leading-normal font-extrabold md:text-4xl md:leading-normal`,
            children: S.more,
          }),
          $.jsx(`p`, { className: `mt-1 leading-7 text-mist`, children: S.design }),
          $.jsx(`ul`, {
            className: `mt-5 grid gap-x-12 gap-y-6 md:mt-8 md:grid-cols-2 md:gap-y-9`,
            children: e
              .filter((e) => !e.model)
              .map((e) =>
                $.jsxs(
                  `li`,
                  {
                    children: [
                      $.jsx(`p`, {
                        className: `font-display text-xl leading-10 font-extrabold md:text-2xl md:leading-10`,
                        children: e.name,
                      }),
                      (e.place || e.footprintM2) &&
                        $.jsx(`p`, {
                          className: `leading-7 text-mist`,
                          children: r(e.place, e.footprintM2 && `${S.footprint} ${l(e.footprintM2)}`),
                        }),
                    ],
                  },
                  e.slug,
                ),
              ),
          }),
        ],
      }),
    ],
  });
}
var u8 = ({ onEnter: e }) =>
    $.jsx(`div`, {
      className: `pt-[4vh] pb-[14vh] ${a8}`,
      children: $.jsx(n8, {
        onEnter: e,
        head: $.jsxs(`header`, {
          "data-rise": !0,
          className: `grid items-end gap-x-[6vw] gap-y-5 md:grid-cols-[1.2fr_1fr]`,
          children: [
            $.jsx(`h2`, { className: r8, children: S.lights }),
            $.jsx(`p`, { className: i8, children: S.lightsText }),
          ],
        }),
      }),
    }),
  d8 = [
    [0, `16%`],
    [0.36, `42%`],
    [0.68, `76%`],
  ];
function f8({ world: e, still: t }) {
  let n = N.useRef(),
    r = N.useRef(),
    i = N.useRef(0),
    [a, o] = N.useState(0),
    [s, c] = N.useState(!1);
  return (
    o8(
      n,
      (t) => {
        (i.current = t),
          t > 0 && t < 1 && e?.studio(t),
          o(d8.findLastIndex(([e]) => t >= e)),
          r.current && (r.current.style.transform = `scaleX(${m(t * 1.05)})`);
      },
      t,
      `top 45%`,
    ),
    N.useEffect(() => {
      if (!e || t) return;
      let r = new IntersectionObserver(
        ([t]) => {
          t.isIntersecting && (r.disconnect(), e.studio(i.current).then(() => c(!0)));
        },
        { rootMargin: `100% 0px` },
      );
      return r.observe(n.current), () => r.disconnect();
    }, [e, t]),
    t
      ? $.jsxs(`section`, {
          id: `services`,
          className: `on-light scroll-mt-16 bg-stone py-32 text-ink [--cut:var(--color-stone)] ${a8}`,
          children: [
            $.jsx(`h2`, { className: r8, children: S.services }),
            $.jsx(`ul`, {
              className: `mt-12 grid gap-10 md:grid-cols-3`,
              children: ee.map((e) =>
                $.jsxs(
                  `li`,
                  {
                    children: [
                      $.jsx(h, { name: e.icon, className: `size-14` }),
                      $.jsx(`h3`, {
                        className: `mt-4 font-display text-3xl leading-normal font-extrabold`,
                        children: p(e)[0],
                      }),
                      $.jsx(`p`, { className: `mt-2 max-w-[34ch] text-lg leading-9`, children: p(e)[1] }),
                    ],
                  },
                  e.icon,
                ),
              ),
            }),
          ],
        })
      : $.jsxs(`section`, {
          ref: n,
          id: `services`,
          "data-stage": !0,
          className: `relative h-[430vh] scroll-mt-0 text-ink`,
          children: [
            d8.map(([, e], t) =>
              $.jsx(`span`, { id: `service-${t}`, className: `absolute`, style: { top: e } }, t),
            ),
            $.jsxs(`div`, {
              className: `${a8} sticky top-0 h-svh overflow-x-clip max-md:px-3`,
              children: [
                $.jsx(`div`, {
                  className: `pointer-events-none absolute inset-x-0 top-0 -z-10 h-lvh bg-stone transition-opacity duration-700 ${s ? `opacity-0` : ``}`,
                }),
                $.jsxs(`div`, {
                  className: `flex h-full flex-col justify-end pb-[calc(2.6rem+var(--foot))] wide:w-[min(39rem,42vw)] wide:justify-center wide:pt-20 wide:pb-0 short:pt-16`,
                  children: [
                    $.jsx(`h2`, {
                      className: `px-3 font-display text-[clamp(1.7rem,6.4vw,3.4rem)] leading-[1.3] font-extrabold text-balance wide:text-[clamp(1.5rem,min(4.2vw,9vh),4.4rem)] short:text-[clamp(1.3rem,3.4vw,1.8rem)]`,
                      children: S.services,
                    }),
                    $.jsxs(`div`, {
                      className: `glass glass-light on-light mt-4 rounded-card p-3 md:p-4 wide:mt-[4vh] short:mt-3 short:p-2`,
                      children: [
                        $.jsx(`nav`, {
                          "aria-label": S.services,
                          className: `grid grid-cols-3 gap-1`,
                          children: ee.map((e, t) =>
                            $.jsxs(
                              `a`,
                              {
                                href: `#service-${t}`,
                                "aria-current": t === a || void 0,
                                className: `tab min-h-12! max-md:h-15 max-md:flex-col max-md:gap-0.5! max-md:px-0! max-md:text-sm short:h-12 short:flex-col short:gap-0! short:px-0! short:text-xs! ${t === a ? `bg-ink! text-stone! [--icon:var(--color-gold)] [--cut:var(--color-ink)]` : `text-ink/80! hover:bg-ink/8!`}`,
                                children: [$.jsx(h, { name: e.icon }), p(e)[0]],
                              },
                              t,
                            ),
                          ),
                        }),
                        $.jsx(`div`, {
                          className: `grid px-3 pt-4 pb-3 md:px-5 md:pt-6 md:pb-5 short:px-3 short:pt-3 short:pb-2`,
                          children: ee.map((e, t) =>
                            $.jsx(
                              `p`,
                              {
                                "aria-hidden": t !== a,
                                className: `col-start-1 row-start-1 max-w-[42ch] text-base leading-[1.9] text-pretty transition-[opacity,transform] duration-500 ease-out md:text-xl md:leading-[2] wide:text-[clamp(.95rem,min(1.5vw,3.2vh),1.25rem)] short:text-sm short:leading-[1.8] ${t === a ? `delay-100` : t < a ? `-translate-y-3 opacity-0` : `translate-y-3 opacity-0`}`,
                                children: p(e)[1],
                              },
                              t,
                            ),
                          ),
                        }),
                        $.jsx(`div`, {
                          className: `mx-3 mb-2 h-0.5 overflow-hidden rounded-full bg-ink/12 md:mx-5`,
                          "aria-hidden": `true`,
                          children: $.jsx(`i`, {
                            ref: r,
                            className: `block size-full bg-[#9a6a1f] ltr:origin-left rtl:origin-right`,
                            style: { transform: `scaleX(0)` },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                $.jsx(`p`, {
                  className: `absolute start-6 bottom-[calc(.85rem+var(--foot))] text-xs text-ink/75 md:start-(--side) wide:bottom-7 short:start-auto short:end-(--side)`,
                  children: S.model,
                }),
              ],
            }),
          ],
        })
  );
}
var p8 = (e, t, n, r, i = 30) => {
  let a = (e) => t - n * (e + 1),
    o = e / r;
  return (
    `M0 ${t}V${a(0) + i}Q0 ${a(0)} ${i} ${a(0)}` +
    Array.from({ length: r - 1 }, (e, t) => {
      let n = o * (t + 1);
      return `H${n - i}Q${n} ${a(t)} ${n} ${a(t) - i}V${a(t + 1) + i}Q${n} ${a(t + 1)} ${n + i} ${a(t + 1)}`;
    }).join(``) +
    `H${e}`
  );
};
function m8({ still: e }) {
  let t = N.useRef(),
    [n, r] = N.useState(null),
    i = O.length;
  N.useEffect(() => {
    let e = new ResizeObserver(() => {
      let { offsetWidth: e, offsetHeight: n } = t.current;
      r([e, n, parseFloat(getComputedStyle(t.current.lastChild).paddingBottom) / i]);
    });
    return e.observe(t.current), () => e.disconnect();
  }, [i]),
    o8(
      t,
      (e) => {
        t.current.style.setProperty(`--p`, m(e * 1.04)),
          t.current.querySelectorAll(`li`).forEach((t, n) => {
            t.dataset.on = e * i > n + 0.35;
          });
      },
      e,
      `top 74%`,
      `bottom 84%`,
    );
  let a = n && p8(n[0], n[1], n[2], i);
  return $.jsxs(`section`, {
    id: `process`,
    className: `scroll-mt-20 pt-[16vh] pb-[12vh] ${a8}`,
    children: [
      $.jsx(`h2`, { "data-rise": !0, className: r8, children: S.process }),
      $.jsxs(`ol`, {
        ref: t,
        className: `stairs relative mt-12 grid md:-mt-4 md:grid-cols-5 md:items-end`,
        style: e ? { "--p": 1 } : void 0,
        children: [
          a &&
            $.jsxs(`svg`, {
              viewBox: `0 0 ${n[0]} ${n[1]}`,
              className: `turn absolute inset-0 size-full overflow-visible max-md:hidden`,
              fill: `none`,
              "aria-hidden": `true`,
              children: [
                $.jsxs(`linearGradient`, {
                  id: `step`,
                  x2: `0`,
                  y2: `1`,
                  children: [
                    $.jsx(`stop`, { stopColor: `#3e5c86`, stopOpacity: `.62` }),
                    $.jsx(`stop`, { offset: `1`, stopColor: `#17314f`, stopOpacity: `.06` }),
                  ],
                }),
                $.jsx(`path`, { d: `${a}V${n[1]}Z`, fill: `url(#step)` }),
                $.jsx(`path`, { className: `line`, d: a, pathLength: `1` }),
              ],
            }),
          O.map((t, n) =>
            $.jsxs(
              `li`,
              {
                "data-on": e,
                style: { "--i": n + 1 },
                className: `relative flex items-center gap-5 max-md:pb-8 max-md:last:pb-0 md:block md:pe-4`,
                children: [
                  $.jsx(`span`, {
                    className: `node`,
                    children: $.jsx(h, { name: t.icon, className: `size-8 md:size-14` }),
                  }),
                  $.jsx(`p`, {
                    className: `max-w-[17ch] font-display text-xl leading-[1.5] font-extrabold md:mt-4 md:pb-5 md:text-[clamp(1.15rem,1.9vw,2.1rem)]`,
                    children: p(t),
                  }),
                ],
              },
              n,
            ),
          ),
        ],
      }),
    ],
  });
}
function h8() {
  return $.jsxs(`section`, {
    id: `contact`,
    className: `grid scroll-mt-20 gap-x-[7vw] gap-y-12 py-[12vh] md:grid-cols-[1fr_1fr] ${a8}`,
    children: [
      $.jsxs(`div`, {
        "data-rise": !0,
        children: [
          $.jsx(`h2`, { className: r8, children: S.contact }),
          $.jsxs(`a`, {
            href: T(
              _
                ? `سلام نوآرا، در بارهٔ یک پروژه می‌خواهم گپ بزنم.`
                : `Hello NawAra, I would like to talk about a project.`,
            ),
            target: `_blank`,
            rel: `noopener`,
            className: `btn btn-gold mt-9 min-h-15 px-8 text-lg`,
            children: [
              $.jsx(h, { name: `chat`, className: `size-8` }),
              _ ? S.whatsapp : `Message on WhatsApp`,
            ],
          }),
          $.jsxs(`ul`, {
            className: `mt-10 grid gap-7 md:mt-14`,
            children: [
              $.jsxs(`li`, {
                className: `flex gap-4`,
                children: [
                  $.jsx(h, { name: `phone`, className: `mt-1 size-8` }),
                  $.jsxs(`div`, {
                    children: [
                      $.jsx(`p`, { className: `text-sm leading-7 text-mist`, children: S.phone }),
                      $.jsx(`a`, {
                        href: `tel:${A.phone}`,
                        dir: `ltr`,
                        className: `link text-xl text-stone`,
                        children: A.phoneText,
                      }),
                    ],
                  }),
                ],
              }),
              $.jsxs(`li`, {
                className: `flex gap-4`,
                children: [
                  $.jsx(h, { name: `pin`, className: `mt-1 size-8` }),
                  $.jsxs(`div`, {
                    children: [
                      $.jsx(`p`, { className: `text-sm leading-7 text-mist`, children: S.address }),
                      $.jsx(`p`, { className: `mt-1.5 text-lg leading-8`, children: A.address[D] }),
                      $.jsxs(`a`, {
                        href: d,
                        target: `_blank`,
                        rel: `noopener`,
                        className: `link`,
                        children: [S.map, $.jsx(h, { name: `go`, className: `turn size-5.5` })],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      $.jsxs(`form`, {
        "data-rise": !0,
        onSubmit: (e) => {
          e.preventDefault();
          let t = new FormData(e.currentTarget),
            n = (e, n) => t.get(n)?.trim() && `${e}: ${t.get(n).trim()}`,
            r = T(
              [
                _ ? `سلام نوآرا` : `Hello NawAra`,
                n(S.name, `name`),
                n(S.type, `type`),
                n(S.place, `place`),
                n(S.message, `message`),
              ].filter(Boolean).join(`
`),
            );
          window.open(r, `_blank`) || (location.href = r);
        },
        className: `panel grid content-start gap-5 p-6 md:p-10`,
        children: [
          $.jsxs(`label`, {
            className: `grid gap-2`,
            children: [
              S.name,
              $.jsx(`input`, { name: `name`, autoComplete: `name`, required: !0, className: `field` }),
            ],
          }),
          $.jsxs(`fieldset`, {
            children: [
              $.jsx(`legend`, { className: `mb-2`, children: S.type }),
              $.jsx(`div`, {
                className: `grid grid-cols-3 gap-1 rounded-btn bg-[rgb(6_15_28/.45)] p-1.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/.16)]`,
                children: S.types.map((e, t) =>
                  $.jsxs(
                    `label`,
                    {
                      className: `tab cursor-pointer rounded-[1.5rem]! px-1!`,
                      children: [
                        $.jsx(`input`, {
                          type: `radio`,
                          name: `type`,
                          value: e,
                          defaultChecked: !t,
                          className: `sr-only`,
                        }),
                        e,
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          $.jsxs(`label`, {
            className: `grid gap-2`,
            children: [S.place, $.jsx(`input`, { name: `place`, className: `field` })],
          }),
          $.jsxs(`label`, {
            className: `grid gap-2`,
            children: [
              S.message,
              $.jsx(`textarea`, { name: `message`, rows: `4`, className: `field resize-none` }),
            ],
          }),
          $.jsxs(`button`, {
            className: `btn mt-1 min-h-14 bg-white/10 shadow-[inset_0_0_0_1.5px_var(--color-gold)] hover:bg-white/15`,
            children: [$.jsx(h, { name: `send`, className: `turn` }), S.send],
          }),
          $.jsx(`p`, { className: `text-sm leading-7 text-mist`, children: S.formNote }),
        ],
      }),
    ],
  });
}
function g8() {
  return $.jsxs(`footer`, {
    className: `overflow-hidden pt-[4vh] pb-[max(2rem,env(safe-area-inset-bottom))] ${a8}`,
    children: [
      $.jsx(`p`, {
        className: `huge -mb-[4vw] font-display leading-[1.2] font-extrabold text-navy select-none`,
        style: { fontSize: _ ? `42vw` : `24vw` },
        "aria-hidden": `true`,
        children: S.brand,
      }),
      $.jsxs(`div`, {
        className: `flex flex-wrap items-center justify-between gap-x-10 gap-y-2 text-mist`,
        children: [
          $.jsx(`p`, { children: r(S.brand, A.address[D]) }),
          $.jsxs(`p`, {
            className: `flex gap-7`,
            children: [
              $.jsxs(`a`, {
                href: A.facebook,
                target: `_blank`,
                rel: `noopener`,
                className: `link`,
                children: [$.jsx(h, { name: `facebook` }), S.facebook],
              }),
              $.jsxs(`a`, {
                href: S.otherHref,
                lang: S.otherLang,
                hrefLang: S.otherLang,
                className: `link`,
                children: [$.jsx(h, { name: `globe` }), _ ? `English` : `دری`],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var _8 = (e) => `/nawara-last/projects/${e}`,
  ex = (e) => {
    let t = v(e);
    return {
      name: (_ ? e.nameFa : e.nameEn) ?? e.nameFa,
      place: _ ? e.locationFa : e.locationEn,
      floors: e.floors,
      landM2: e.landM2,
      drawing: e.drawing && _8(e.drawing),
      ...(t && { photo: _8(t), tint: e.tint }),
    };
  },
  tx,
  nx = () =>
    (tx ??= fetch(`/nawara-last/projects/list.json`)
      .then((e) => (e.ok ? e.json() : []))
      .catch(() => [])
      .then((t) => {
        let n = t.filter((e) => !f[e.slug]);
        for (let n of t)
          if (k.includes(n.slug)) {
            let t = e.find((e) => e.slug === n.slug);
            n.hidden ? (t.hidden = !0) : (b(n), Object.assign(t, ex(n)));
          }
        return n.map((t) => {
          let n = t.quick && _8(t.quick);
          b(t, _8(t.model), n);
          let r = { slug: t.slug, model: t.model, quick: n, ...ex(t) };
          return e.push(r), r;
        });
      })),
  rx = [`work`, `floor`, `room`, `view`, `hour`, `sky`],
  ix = [5, 22],
  ax = [`clear`, `snow`, `rain`],
  ox = (e, t, { mode: n, floor: r, room: i, hour: a, sky: o }) =>
    `${e}?${new URLSearchParams(Object.entries({ work: t, floor: r, room: n === `in` ? i : null, view: n === `above` || (n === `in` && !i) ? n : null, hour: a, sky: o === `clear` ? null : o }).filter(([, e]) => e != null))}`;
function sx(e, t) {
  let n = e.get(`floor`),
    r = Number(e.get(`hour`) ?? NaN),
    [i, a] = t.floors,
    o = /^\d{1,2}$/.test(n) && +n >= i && +n <= a ? +n : void 0,
    s = M[t.home(o ?? t.start)]?.rooms.find((t) => t.id === e.get(`room`))?.id,
    c = !!t.home(0);
  return Object.fromEntries(
    Object.entries({
      floor: o,
      room: s,
      mode: !s && e.get(`view`) === (c ? `above` : t.enter && `in`) ? e.get(`view`) : void 0,
      hour: r >= ix[0] && r <= ix[1] ? r : void 0,
      sky: ax.includes(e.get(`sky`)) ? e.get(`sky`) : void 0,
    }).filter(([, e]) => e !== void 0),
  );
}
rh.registerPlugin(Q);
var cx = N.lazy(() =>
    j(() => import(`./World-DKT6vSUj.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6])).catch((e) => ({
      default: ({ notify: t }) => (N.useEffect(() => t({ error: e }), []), null),
    })),
  ),
  lx = () => j(() => import(`./Viewer-DIfeNEUi.js`).then((e) => e.default), __vite__mapDeps([7, 1, 2, 5])),
  ux = `(prefers-reduced-motion: reduce)`,
  dx = (e) => {
    let t = matchMedia(ux);
    return t.addEventListener(`change`, e), () => t.removeEventListener(`change`, e);
  },
  fx = async () => {
    let e = new URLSearchParams(location.search),
      t = e.get(`work`);
    return t && !f[t] && (await nx()), Object.hasOwn(f, t) ? { slug: t, ...sx(e, f[t]) } : null;
  },
  px = (e) => {
    let t = new URLSearchParams(location.search);
    return rx.forEach((e) => t.delete(e)), e && t.set(`work`, e), location.pathname + (t.size ? `?${t}` : ``);
  };
function mx() {
  let e = N.useSyncExternalStore(
      dx,
      () => matchMedia(ux).matches,
      () => !1,
    ),
    [t, n] = N.useState(!1),
    [r, i] = N.useState(null),
    [a, o] = N.useState(!1),
    [s, c] = N.useState(null),
    [l, u] = N.useState([]),
    [d, f] = N.useState(!0),
    [p, m] = N.useState(!1),
    [h, g] = N.useState(0),
    v = N.useRef(() => {}),
    y = N.useRef(),
    b = N.useRef(),
    x = N.useRef(null);
  N.useEffect(() => {
    if (e) return;
    let t = (y.current = new lb({ lerp: 0.1, anchors: !0 })),
      n = (e) => t.raf(e * 1e3);
    return (
      t.on(`scroll`, Q.update),
      rh.ticker.add(n),
      rh.ticker.lagSmoothing(0),
      () => {
        rh.ticker.remove(n), t.destroy(), (y.current = null);
      }
    );
  }, [e]),
    N.useEffect(() => {
      s ? y.current?.stop() : y.current?.start();
    }, [s]),
    N.useEffect(() => {
      let e = new Set(),
        t = new IntersectionObserver(
          (t) => {
            t.forEach((t) => (t.isIntersecting ? e.add(t.target) : e.delete(t.target))), f(e.size > 0);
          },
          { rootMargin: `5% 0px` },
        );
      return document.querySelectorAll(`[data-stage]`).forEach((e) => t.observe(e)), () => t.disconnect();
    }, [a]),
    N.useEffect(() => {
      if (e) return;
      let t = new IntersectionObserver(
        (e) =>
          e
            .filter((e) => e.isIntersecting)
            .forEach(({ target: e }, n) => {
              e.style.setProperty(`--late`, `${n * 0.09}s`), (e.dataset.rise = ``), t.unobserve(e);
            }),
        { rootMargin: `0px 0px -10% 0px` },
      );
      return (
        document.querySelectorAll(`[data-rise]`).forEach((e) => {
          e.getBoundingClientRect().top > innerHeight && ((e.dataset.rise = `wait`), t.observe(e));
        }),
        () => {
          t.disconnect(),
            document.querySelectorAll(`[data-rise='wait']`).forEach((e) => {
              e.dataset.rise = ``;
            });
        }
      );
    }, [e]);
  let S = () => {
      let e = innerHeight * (a ? 1 : 2);
      y.current ? y.current.scrollTo(e, { duration: 3, easing: rh.parseEase(`sine.inOut`) }) : scrollTo(0, e);
    },
    C = (e, t) => {
      if (((x.current = null), !document.startViewTransition || matchMedia(ux).matches)) return e();
      t && (t.style.viewTransitionName = `work`), m(!0);
      let n = document.startViewTransition(() => {
        t && (t.style.viewTransitionName = ``), ie.flushSync(e);
      });
      n.ready.catch(() => {}), (x.current = n.finished.catch(() => {}).then(() => m(!1)));
    };
  N.useEffect(() => {
    let e = async () => {
        let e = await fx();
        return e && { ...e, View: await lx() };
      },
      t = () =>
        e().then(
          (e) => C(() => c(e)),
          () => location.reload(),
        );
    return (
      n(!0),
      e().then(c, () => {}),
      nx().then(u),
      addEventListener(`popstate`, t),
      () => removeEventListener(`popstate`, t)
    );
  }, []);
  let w = async (e, t, n) => {
    let r = (b.current = {}),
      i = window.event?.target.closest?.(`button`);
    i?.setAttribute(`aria-busy`, `true`);
    let a = await lx().catch(() => null);
    i?.removeAttribute(`aria-busy`),
      b.current === r &&
        (a
          ? (history.pushState({ work: e }, ``, px(e)), C(() => c({ View: a, slug: e, grow: !!n, ...t }), n))
          : (location.href = px(e)));
  };
  N.useEffect(() => {
    let { early: e } = window,
      t = e?.button,
      n = t?.getBoundingClientRect();
    removeEventListener(`click`, e, !0),
      t?.removeAttribute(`aria-busy`),
      n && n.bottom > 0 && n.top < innerHeight && t.click();
  }, []);
  let T = () => {
    if (history.state?.work) return history.back();
    history.replaceState(null, ``, px()), C(() => c(null));
  };
  N.useEffect(() => {
    r && lx().catch(() => {});
  }, [r]),
    N.useEffect(() => {
      r &&
        nx()
          .then(() => r.adopt())
          .catch(console.error);
    }, [r]);
  let E = N.useRef(),
    D = N.useRef();
  return (
    (D.current = r),
    (E.current ??= (e) => {
      e.error && (console.error(e.error), D.current || o(!0)),
        e.context === void 0 ? v.current(e) : (i(null), e.context && g((e) => e + 1));
    }),
    $.jsxs($.Fragment, {
      children: [
        $.jsx(pb, {}),
        $.jsxs(`div`, {
          "data-live": r || a ? `` : void 0,
          className: `fixed inset-x-0 top-0 h-lvh bg-ink ${s && !a ? `z-30` : `z-0`}`,
          "aria-hidden": `true`,
          children: [
            t &&
              !a &&
              $.jsx(N.Suspense, {
                fallback: null,
                children: $.jsx(
                  cx,
                  { active: !p && (d || !!s), reduced: e, side: _ ? 1 : -1, onReady: i, notify: E.current },
                  h,
                ),
              }),
            $.jsx(_b, {
              name: _ ? `first` : `first-en`,
              tall: `first-tall`,
              when: `(orientation: portrait)`,
              fetchPriority: `high`,
              className: `pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-1000 ${r ? `opacity-0` : ``}`,
            }),
          ],
        }),
        $.jsxs(`main`, {
          className: `relative z-10`,
          children: [
            $.jsx(gb, { world: r, still: a, onEnter: (e) => w(`kabul-plaza-12`, e), onRise: S }),
            $.jsxs(`div`, {
              className: `dusk`,
              children: [
                $.jsx(c8, { still: e }),
                $.jsx(l8, { onOpen: w, added: l }),
                $.jsx(u8, { onEnter: (e, t) => w(`kabul-plaza-12`, e, t) }),
              ],
            }),
            $.jsx(f8, { world: r, still: a || e }),
            $.jsxs(`div`, {
              className: `dusk`,
              children: [$.jsx(m8, { still: e }), $.jsx(h8, {}), $.jsx(g8, {})],
            }),
          ],
        }),
        s &&
          $.jsx(s.View, { world: r, broken: a, bus: v, rest: x, slug: s.slug, start: s, onClose: T }, s.slug),
      ],
    })
  );
}
if (
  (re().catch(() => {}),
  j(() => import(`./World-DKT6vSUj.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6])).catch(() => {}),
  D === `en` && Object.assign(document.documentElement, { lang: `en`, dir: `ltr` }),
  !["localhost","127.0.0.1"].includes(location.hostname) && `serviceWorker` in navigator)
) {
  let e = navigator.serviceWorker,
    t = (t) => e.controller?.postMessage([location.href, ...t.map((e) => e.name)]);
  addEventListener(`load`, () => e.register(`/nawara-last/sw.js`).catch(console.warn)),
    e.addEventListener(
      `controllerchange`,
      () => {
        t(performance.getEntriesByType(`resource`)),
          new PerformanceObserver((e) => t(e.getEntries())).observe({ entryTypes: [`resource`] });
      },
      { once: !0 },
    );
}
var hx = document.getElementById(`root`);
hx.firstChild ? ae.hydrateRoot(hx, $.jsx(mx, {})) : ae.createRoot(hx).render($.jsx(mx, {}));
export { _b as a, s8 as i, ax as n, ox as r, ix as t };
