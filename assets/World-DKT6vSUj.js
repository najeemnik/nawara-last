import {
  B as e,
  C as t,
  F as n,
  I as r,
  L as i,
  P as a,
  S as o,
  _ as s,
  b as c,
  g as l,
  gt as u,
  ht as d,
  l as f,
  m as p,
  mt as m,
  n as h,
  pt as g,
  r as _,
  t as v,
  ut as y,
  v as b,
  w as x,
  x as ee,
  y as te,
} from "./src-DiA8kKUS.js";
import {
  $ as ne,
  A as re,
  B as ie,
  C as ae,
  D as oe,
  E as S,
  F as se,
  G as ce,
  H as C,
  I as le,
  K as ue,
  L as de,
  M as w,
  N as fe,
  O as pe,
  P as me,
  Q as he,
  R as ge,
  S as T,
  T as _e,
  U as ve,
  V as ye,
  W as be,
  Y as xe,
  Z as Se,
  _ as Ce,
  a as we,
  at as Te,
  b as Ee,
  c as et,
  ct as tt,
  d as nt,
  dt as rt,
  et as it,
  f as at,
  ft as E,
  g as ot,
  h as st,
  i as ct,
  it as lt,
  j as ut,
  k as dt,
  l as ft,
  lt as pt,
  m as mt,
  mt as ht,
  n as gt,
  o as _t,
  ot as vt,
  p as D,
  pt as yt,
  q as bt,
  r as xt,
  rt as St,
  s as Ct,
  st as wt,
  t as Tt,
  tt as Et,
  u as en,
  v as tn,
  w as nn,
  x as rn,
  y as O,
  z as an,
} from "./three.module-CCLKIUXw.js";
import { n as on, r as sn, t as cn } from "./prep-Dcd9Zats.js";
import { t as ln } from "./glide-BsPISDPa.js";
import {
  a as k,
  c as un,
  i as A,
  l as dn,
  m as fn,
  p as pn,
  r as mn,
  u as hn,
  v as gn,
  y as _n,
} from "./stuff-DfcyN_ng.js";
var j = d((e) => {
    var t = g(),
      n =
        typeof Object.is == `function`
          ? Object.is
          : function (e, t) {
              return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
            },
      r = t.useState,
      i = t.useEffect,
      a = t.useLayoutEffect,
      o = t.useDebugValue;
    function s(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var r = t();
        return !n(e, r);
      } catch {
        return !0;
      }
    }
    var c =
      typeof window > `u` || window.document === void 0 || window.document.createElement === void 0
        ? function (e, t) {
            return t();
          }
        : function (e, t) {
            var n = t(),
              c = r({ inst: { value: n, getSnapshot: t } }),
              l = c[0].inst,
              u = c[1];
            return (
              a(
                function () {
                  (l.value = n), (l.getSnapshot = t), s(l) && u({ inst: l });
                },
                [e, n, t],
              ),
              i(
                function () {
                  return (
                    s(l) && u({ inst: l }),
                    e(function () {
                      s(l) && u({ inst: l });
                    })
                  );
                },
                [e],
              ),
              o(n),
              n
            );
          };
    e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? c : t.useSyncExternalStore;
  }),
  vn = d((e, t) => {
    t.exports = j();
  }),
  yn = d((e) => {
    var t = g(),
      n = vn(),
      r =
        typeof Object.is == `function`
          ? Object.is
          : function (e, t) {
              return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
            },
      i = n.useSyncExternalStore,
      a = t.useRef,
      o = t.useEffect,
      s = t.useMemo,
      c = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, l, u) {
      var d = a(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = s(
        function () {
          function e(e) {
            if (!i) {
              if (((i = !0), (a = e), (e = l(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (o = t);
              }
              return (o = e);
            }
            if (((t = o), r(a, e))) return t;
            var n = l(e);
            return u !== void 0 && u(t, n) ? ((a = e), t) : ((a = e), (o = n));
          }
          var i = !1,
            a,
            o,
            s = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            s === null
              ? void 0
              : function () {
                  return e(s());
                },
          ];
        },
        [t, n, l, u],
      );
      var p = i(e, d[0], d[1]);
      return (
        o(
          function () {
            (f.hasValue = !0), (f.value = p);
          },
          [p],
        ),
        c(p),
        p
      );
    };
  }),
  bn = d((e, t) => {
    t.exports = yn();
  }),
  xn = (e) => {
    let t,
      n = new Set(),
      r = (e, r) => {
        let i = typeof e == `function` ? e(t) : e;
        if (!Object.is(i, t)) {
          let e = t;
          (t = (r ?? (typeof i != `object` || !i)) ? i : Object.assign({}, t, i)), n.forEach((n) => n(t, e));
        }
      },
      i = () => t,
      a = {
        setState: r,
        getState: i,
        getInitialState: () => o,
        subscribe: (e) => (n.add(e), () => n.delete(e)),
      },
      o = (t = e(r, i, a));
    return a;
  },
  Sn = (e) => (e ? xn(e) : xn),
  Cn = u(g(), 1),
  wn = u(g()),
  { useSyncExternalStoreWithSelector: Tn } = u(bn(), 1).default,
  En = (e) => e;
function er(e, t = En, n) {
  let r = Tn(e.subscribe, e.getState, e.getInitialState, t, n);
  return Cn.useDebugValue(r), r;
}
var tr = (e, t) => {
    let n = Sn(e),
      r = (e, r = t) => er(n, e, r);
    return Object.assign(r, n), r;
  },
  nr = (e, t) => (e ? tr(e, t) : tr);
typeof window < `u` && (window.document?.createElement || window.navigator?.product === `ReactNative`)
  ? Cn.useLayoutEffect
  : Cn.useEffect,
  Cn.Component;
var rr = y(),
  ir = u(m()),
  ar =
    typeof window < `u` && (window.document?.createElement || window.navigator?.product === `ReactNative`)
      ? wn.useLayoutEffect
      : wn.useEffect;
wn.Activity;
function or(e) {
  let t = e.root;
  for (; t.getState().previousRoot; ) t = t.getState().previousRoot;
  return t;
}
var sr = (e) => e && e.isOrthographicCamera,
  M = (e) => e != null && (typeof e == `string` || typeof e == `number` || e.isColor),
  cr = () => {};
function lr(e) {
  let t = typeof window < `u` ? (window.devicePixelRatio ?? 2) : 1;
  return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function ur(e) {
  if (typeof window > `u` || typeof window.matchMedia != `function` || !window.devicePixelRatio)
    return () => {};
  let t,
    n = () => {
      try {
        var e;
        (t = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)),
          typeof t?.addEventListener == `function`
            ? t.addEventListener(`change`, i)
            : (e = t) == null || e.addListener == null || e.addListener(i);
      } catch {
        t = void 0;
      }
    },
    r = () => {
      var e;
      typeof t?.removeEventListener == `function`
        ? t.removeEventListener(`change`, i)
        : (e = t) == null || e.removeListener == null || e.removeListener(i),
        (t = void 0);
    },
    i = () => {
      r(), n(), e();
    };
  return n(), r;
}
var dr = {
  obj: (e) => e === Object(e) && !dr.arr(e) && typeof e != `function`,
  fun: (e) => typeof e == `function`,
  str: (e) => typeof e == `string`,
  num: (e) => typeof e == `number`,
  boo: (e) => typeof e == `boolean`,
  und: (e) => e === void 0,
  nul: (e) => e === null,
  arr: (e) => Array.isArray(e),
  equ(e, t, { arrays: n = `shallow`, objects: r = `reference`, strict: i = !0 } = {}) {
    if (typeof e != typeof t || !!e != !!t) return !1;
    if (dr.str(e) || dr.num(e) || dr.boo(e)) return e === t;
    let a = dr.obj(e);
    if (a && r === `reference`) return e === t;
    let o = dr.arr(e),
      s;
    if (o && n === `reference`) return e === t;
    if ((o || a) && e === t) return !0;
    for (s in e) if (!(s in t)) return !1;
    if (a && n === `shallow` && r === `shallow`) {
      for (s in i ? t : e) if (!dr.equ(e[s], t[s], { strict: i, objects: `reference` })) return !1;
    } else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
    if (dr.und(s)) {
      if (
        (o && e.length === 0 && t.length === 0) ||
        (a && Object.keys(e).length === 0 && Object.keys(t).length === 0)
      )
        return !0;
      if (e !== t) return !1;
    }
    return !0;
  },
};
function fr(e) {
  e.type !== `Scene` && (e.dispose == null || e.dispose());
  for (let t in e) {
    let n = e[t];
    n?.type !== `Scene` && (n == null || n.dispose == null || n.dispose());
  }
}
var pr = [`children`, `key`, `ref`];
function mr(e) {
  let t = {};
  for (let n in e) pr.includes(n) || (t[n] = e[n]);
  return t;
}
function hr(e, t, n, r) {
  let i = e,
    a = i?.__r3f;
  return (
    a ||
      ((a = {
        root: t,
        type: n,
        parent: null,
        children: [],
        props: mr(r),
        object: i,
        eventCount: 0,
        handlers: {},
        previousVisible: void 0,
        isHidden: !1,
      }),
      i && (i.__r3f = a)),
    a
  );
}
function gr(e, t) {
  if (!t.includes(`-`) || t in e) return { root: e, key: t, target: e[t] };
  let n = e,
    r = t.split(`-`);
  for (let i of r) {
    if (typeof n != `object` || !n) {
      if (n !== void 0) {
        let e = r.slice(r.indexOf(i)).join(`-`);
        return { root: n, key: e, target: void 0 };
      }
      return { root: e, key: t, target: void 0 };
    }
    (t = i), (e = n), (n = n[t]);
  }
  return { root: e, key: t, target: n };
}
var _r = /-\d+$/;
function vr(e, t) {
  if (dr.str(t.props.attach)) {
    if (_r.test(t.props.attach)) {
      let n = t.props.attach.replace(_r, ``),
        { root: r, key: i } = gr(e.object, n);
      Array.isArray(r[i]) || (r[i] = []);
    }
    let { root: n, key: r } = gr(e.object, t.props.attach);
    (t.previousAttach = n[r]), (n[r] = t.object);
  } else dr.fun(t.props.attach) && (t.previousAttach = t.props.attach(e.object, t.object));
}
function yr(e, t) {
  if (dr.str(t.props.attach)) {
    let { root: n, key: r } = gr(e.object, t.props.attach),
      i = t.previousAttach;
    i === void 0 ? delete n[r] : (n[r] = i);
  } else t.previousAttach == null || t.previousAttach(e.object, t.object);
  delete t.previousAttach;
}
var br = [...pr, `args`, `dispose`, `attach`, `object`, `onUpdate`, `dispose`],
  xr = new Map();
function Sr(e) {
  let t = xr.get(e.constructor);
  try {
    t || ((t = new e.constructor()), xr.set(e.constructor, t));
  } catch {}
  return t;
}
function Cr(e, t) {
  let n = {};
  for (let r in t)
    if (!br.includes(r) && !dr.equ(t[r], e.props[r])) {
      n[r] = t[r];
      for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
    }
  for (let r in e.props) {
    if (br.includes(r) || t.hasOwnProperty(r)) continue;
    let { root: i, key: a } = gr(e.object, r);
    if (i.constructor && i.constructor.length === 0) {
      let e = Sr(i);
      dr.und(e) || (n[r] = e[a]);
    } else n[r] = 0;
  }
  return n;
}
var wr = [`map`, `emissiveMap`, `sheenColorMap`, `specularColorMap`, `envMap`],
  Tr = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Er(e, t) {
  var n;
  let r = e.__r3f,
    i = r && or(r).getState(),
    a = r?.eventCount;
  for (let n in t) {
    let a = t[n];
    if (br.includes(n)) continue;
    if (r && Tr.test(n)) {
      typeof a == `function` ? (r.handlers[n] = a) : delete r.handlers[n],
        (r.eventCount = Object.keys(r.handlers).length);
      continue;
    }
    if (a === void 0) continue;
    if (n === `visible` && r != null && r.isHidden && r.previousVisible !== void 0) {
      r.previousVisible = a;
      continue;
    }
    let { root: s, key: c, target: l } = gr(e, n);
    if (l === void 0 && (typeof s != `object` || !s))
      throw Error(`R3F: Cannot set "${n}". Ensure it is an object before setting "${c}".`);
    if (l instanceof w && a instanceof w) l.mask = a.mask;
    else if (l instanceof D && M(a)) l.set(a);
    else if (
      typeof l == `object` &&
      l &&
      typeof l.set == `function` &&
      typeof l.copy == `function` &&
      a != null &&
      a.constructor &&
      l.constructor === a.constructor
    )
      l.copy(a);
    else if (typeof l == `object` && l && typeof l.set == `function` && Array.isArray(a))
      typeof l.fromArray == `function` ? l.fromArray(a) : l.set(...a);
    else if (typeof l == `object` && l && typeof l.set == `function` && typeof a == `number`)
      typeof l.setScalar == `function` ? l.setScalar(a) : l.set(a);
    else if (s instanceof lt && c === `uniforms` && dr.obj(a)) {
      dr.obj(s.uniforms) || (s.uniforms = {});
      let e = s.uniforms,
        t = a;
      for (let n in t) {
        let r = t[n],
          i = e[n];
        i ? Object.assign(i, r) : (e[n] = { ...r });
      }
    } else {
      var o;
      (s[c] = a),
        i &&
          !i.linear &&
          wr.includes(c) &&
          (o = s[c]) != null &&
          o.isTexture &&
          s[c].format === 1023 &&
          s[c].type === 1009 &&
          (s[c].colorSpace = Et);
    }
  }
  if (
    r != null &&
    r.parent &&
    i != null &&
    i.internal &&
    (n = r.object) != null &&
    n.isObject3D &&
    a !== r.eventCount
  ) {
    let e = r.object,
      t = i.internal.interaction.indexOf(e);
    t > -1 && i.internal.interaction.splice(t, 1),
      r.eventCount && e.raycast !== null && i.internal.interaction.push(e);
  }
  return (
    r &&
      r.props.attach === void 0 &&
      (r.object.isBufferGeometry
        ? (r.props.attach = `geometry`)
        : r.object.isMaterial && (r.props.attach = `material`)),
    r && ei(r),
    e
  );
}
function ei(e) {
  var t;
  if (!e.parent) return;
  e.props.onUpdate == null || e.props.onUpdate(e.object);
  let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
  n && n.internal.frames === 0 && n.invalidate();
}
function ti(e, t) {
  e.manual ||
    (sr(e)
      ? ((e.left = t.width / -2), (e.right = t.width / 2), (e.top = t.height / 2), (e.bottom = t.height / -2))
      : (e.aspect = t.width / t.height),
    e.updateProjectionMatrix());
}
var ni = (e) => e?.isObject3D;
function ri(e, t, n) {
  let { internal: r } = e.getState();
  for (let e = 0; e < r.interaction.length; e++) r.interaction[e] === t && (r.interaction[e] = n);
  for (let e = 0; e < r.initialHits.length; e++) r.initialHits[e] === t && (r.initialHits[e] = n);
  r.hovered.forEach((e, i) => {
    if (e.eventObject === t || e.object === t) {
      r.hovered.delete(i);
      let a = {
        ...e,
        eventObject: e.eventObject === t ? n : e.eventObject,
        object: e.object === t ? n : e.object,
      };
      r.hovered.set(
        (function (e) {
          return (e.eventObject || e.object).uuid + `/` + e.index + e.instanceId;
        })(a),
        a,
      );
    }
  }),
    r.capturedMap.forEach((e) => {
      for (let [r, i] of Array.from(e)) {
        let { intersection: a } = i;
        (r === t || a.object === t || a.eventObject === t) &&
          (r === t && e.delete(r),
          e.set(r === t ? n : r, {
            ...i,
            intersection: {
              ...a,
              object: a.object === t ? n : a.object,
              eventObject: a.eventObject === t ? n : a.eventObject,
            },
          }));
      }
    });
}
function ii(e, t) {
  let { internal: n } = e.getState();
  (n.interaction = n.interaction.filter((e) => e !== t)),
    (n.initialHits = n.initialHits.filter((e) => e !== t)),
    n.hovered.forEach((e, r) => {
      (e.eventObject === t || e.object === t) && n.hovered.delete(r);
    }),
    n.capturedMap.forEach((e, r) => {
      (function (e, t, n, r) {
        let i = n.get(t);
        i && (n.delete(t), n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
      })(n.capturedMap, t, e, r);
    });
}
var ai = (e) => typeof e?.then == `function`,
  oi = (e) => Object.assign(Promise.resolve(e), { status: `fulfilled`, value: e }),
  si = (e) => {
    let t = Promise.reject(e);
    return t.catch(() => {}), Object.assign(t, { status: `rejected`, reason: e });
  },
  ci = () => {
    let e,
      t,
      n = new Promise((r, i) => {
        (e = (e) => {
          Object.assign(n, { status: `fulfilled`, value: e }), r(e);
        }),
          (t = (e) => {
            Object.assign(n, { status: `rejected`, reason: e }), i(e);
          });
      });
    return (n.status = `pending`), n.catch(() => {}), { promise: n, resolve: e, reject: t };
  },
  li = (e) => !!(e != null && e.render);
function ui(e, t) {
  let n = { canvas: e, powerPreference: `high-performance`, antialias: !0, alpha: !0 };
  return typeof t == `function` ? t(n) : li(t) ? t : new ct({ ...n, ...t });
}
function di(e) {
  if ((e.hasInitialized == null ? void 0 : e.hasInitialized()) === !1) return;
  let t = pi(() => {
    var t;
    return e.dispose ? e.dispose() : (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
  });
  if (ai(t))
    return Promise.resolve(t)
      .catch((e) => console.warn(`[R3F] Error disposing renderer`, e))
      .then(() => pi(() => (e.forceContextLoss == null ? void 0 : e.forceContextLoss())));
  pi(() => (e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
}
function fi(e, t) {
  if (e) {
    if (t) return di(e);
    pi(() => {
      var t;
      return (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
    }),
      pi(() => (e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
  }
}
function pi(e) {
  try {
    return e();
  } catch (e) {
    console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`, e);
  }
}
var mi = wn.createContext(null),
  hi = (e, t) => {
    let n = nr((n, r) => {
        let i = new E(),
          a = new E(),
          o = new E();
        function s(e = r().camera, t = a, n = r().size) {
          let { width: s, height: c, top: l, left: u } = n,
            d = s / c;
          t.isVector3 ? o.copy(t) : o.set(...t);
          let f = e.getWorldPosition(i).distanceTo(o);
          if (sr(e))
            return {
              width: s / e.zoom,
              height: c / e.zoom,
              top: l,
              left: u,
              factor: 1,
              distance: f,
              aspect: d,
            };
          {
            let t = (e.fov * Math.PI) / 180,
              n = 2 * Math.tan(t / 2) * f,
              r = (s / c) * n;
            return { width: r, height: n, top: l, left: u, factor: s / r, distance: f, aspect: d };
          }
        }
        let c,
          l = (e) => n((t) => ({ performance: { ...t.performance, current: e } })),
          u = new rt();
        return {
          set: n,
          get: r,
          gl: null,
          camera: null,
          raycaster: null,
          events: { priority: 1, enabled: !0, connected: !1 },
          scene: null,
          xr: null,
          invalidate: (t = 1) => e(r(), t),
          advance: (e, n) => t(e, n, r()),
          legacy: !1,
          linear: !1,
          flat: !1,
          controls: null,
          clock: new at(),
          pointer: u,
          mouse: u,
          frameloop: `always`,
          onPointerMissed: void 0,
          performance: {
            current: 1,
            min: 0.5,
            max: 1,
            debounce: 200,
            regress: () => {
              let e = r();
              c && clearTimeout(c),
                e.performance.current !== e.performance.min && l(e.performance.min),
                (c = setTimeout(() => l(r().performance.max), e.performance.debounce));
            },
          },
          size: { width: 0, height: 0, top: 0, left: 0 },
          viewport: {
            initialDpr: 0,
            dpr: 0,
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            aspect: 0,
            distance: 0,
            factor: 0,
            getCurrentViewport: s,
          },
          setEvents: (e) => n((t) => ({ ...t, events: { ...t.events, ...e } })),
          setSize: (e, t, i = 0, o = 0) => {
            let c = r().camera,
              l = { width: e, height: t, top: i, left: o };
            n((e) => ({ size: l, viewport: { ...e.viewport, ...s(c, a, l) } }));
          },
          setDpr: (e) =>
            n((t) => {
              let n = lr(e);
              return { viewport: { ...t.viewport, dpr: n, initialDpr: t.viewport.initialDpr || n } };
            }),
          setFrameloop: (e = `always`) => {
            let t = r().clock;
            t.stop(),
              (t.elapsedTime = 0),
              e !== `never` && (t.start(), (t.elapsedTime = 0)),
              n(() => ({ frameloop: e }));
          },
          previousRoot: void 0,
          internal: {
            interaction: [],
            hovered: new Map(),
            subscribers: [],
            initialClick: [0, 0],
            initialHits: [],
            capturedMap: new Map(),
            lastEvent: wn.createRef(),
            active: !1,
            frames: 0,
            priority: 0,
            subscribe: (e, t, n) => {
              let i = r().internal;
              return (
                (i.priority += +(t > 0)),
                i.subscribers.push({ ref: e, priority: t, store: n }),
                (i.subscribers = i.subscribers.sort((e, t) => e.priority - t.priority)),
                () => {
                  let n = r().internal;
                  n != null &&
                    n.subscribers &&
                    ((n.priority -= +(t > 0)), (n.subscribers = n.subscribers.filter((t) => t.ref !== e)));
                }
              );
            },
          },
        };
      }),
      r = n.getState(),
      i = r.size,
      a = r.viewport.dpr,
      o = r.camera;
    return (
      n.subscribe(() => {
        let { camera: e, size: t, viewport: r, gl: s, set: c } = n.getState();
        if (t.width !== i.width || t.height !== i.height || r.dpr !== a) {
          (i = t), (a = r.dpr), ti(e, t), r.dpr > 0 && s.setPixelRatio(r.dpr);
          let n = typeof HTMLCanvasElement < `u` && s.domElement instanceof HTMLCanvasElement;
          s.setSize(t.width, t.height, n);
        }
        e !== o &&
          ((o = e), c((t) => ({ viewport: { ...t.viewport, ...t.viewport.getCurrentViewport(e) } })));
      }),
      n.subscribe((t) => e(t)),
      n
    );
  };
function gi() {
  let e = wn.useContext(mi);
  if (!e) throw Error(`R3F: Hooks can only be used within the Canvas component!`);
  return e;
}
function _i(e = (e) => e, t) {
  return gi()(e, t);
}
function vi(e, t = 0) {
  let n = gi(),
    r = n.getState().internal.subscribe,
    i = (function (e) {
      let t = wn.useRef(e);
      return ar(() => void (t.current = e), [e]), t;
    })(e);
  return ar(() => r(i, t, n), [t, r, n]), null;
}
var N = 1,
  yi = 8,
  bi = 32,
  xi = 2,
  Si = 268435456,
  Ci = { objects: `shallow` };
function wi(e, t) {
  if (!t && typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement && e.parentElement) {
    let { width: t, height: n, top: r, left: i } = e.parentElement.getBoundingClientRect();
    return { width: t, height: n, top: r, left: i };
  }
  return !t && typeof OffscreenCanvas < `u` && e instanceof OffscreenCanvas
    ? { width: e.width, height: e.height, top: 0, left: 0 }
    : { width: 0, height: 0, top: 0, left: 0, ...t };
}
function Ti({ store: e, configuration: t }, n, r) {
  let {
      gl: i,
      scene: a,
      camera: o,
      shadows: s = !1,
      linear: c = !1,
      flat: l = !1,
      legacy: u = !1,
      frameloop: d = `always`,
      dpr: f = [1, 2],
      performance: p,
      onPointerMissed: m,
    } = r,
    h = wi(n, r.size),
    g = { ...r, shadows: s, linear: c, flat: l, legacy: u, frameloop: d, size: h },
    _ = e.getState(),
    v = _.gl,
    y = t.previous,
    b = (e) => !y || !dr.equ(g[e], y[e], Ci);
  t.previous = void 0;
  let x = _.raycaster;
  if ((x || _.set({ raycaster: (x = new ne()) }), b(`raycaster`))) {
    let { params: e, ...t } = r.raycaster ?? {};
    Er(x, { ...t, params: { ...x.params, ...e } });
  }
  if (!_.camera || (_.camera === t.camera && b(`camera`))) {
    t.camera = o;
    let e = o?.isCamera,
      n = e ? o : r.orthographic ? new be(0, 0, 0, 0, 0.1, 1e3) : new ce(75, 0, 0.1, 1e3);
    e ||
      ((n.position.z = 5),
      o &&
        (Er(n, o),
        n.manual ||
          ((`aspect` in o || `left` in o || `right` in o || `bottom` in o || `top` in o) &&
            ((n.manual = !0), n.updateProjectionMatrix()))),
      !_.camera && !(o != null && o.rotation) && n.lookAt(0, 0, 0)),
      _.set({ camera: n }),
      (x.camera = n);
  }
  if (!_.scene) {
    let t;
    a != null && a.isScene ? ((t = a), hr(t, e, ``, {})) : ((t = new St()), hr(t, e, ``, {}), a && Er(t, a)),
      _.set({ scene: t });
  }
  if (
    (r.events && !_.events.handlers && _.set({ events: r.events(e) }),
    b(`size`) && _.setSize(h.width, h.height, h.top, h.left),
    _.viewport.dpr !== lr(f) && _.setDpr(f),
    b(`frameloop`) && _.setFrameloop(d),
    b(`onPointerMissed`) && _.set({ onPointerMissed: m }),
    p && b(`performance`) && _.set((e) => ({ performance: { ...e.performance, ...p } })),
    !_.xr)
  ) {
    let t = (t, n) => {
        let r = e.getState();
        r.frameloop !== `never` && xo(t, !0, r, n);
      },
      n = () => {
        let n = e.getState();
        (n.gl.xr.enabled = n.gl.xr.isPresenting),
          n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting ? t : null),
          n.gl.xr.isPresenting || bo(n);
      },
      r = {
        connect() {
          let t = e.getState().gl;
          t.xr.addEventListener(`sessionstart`, n), t.xr.addEventListener(`sessionend`, n);
        },
        disconnect() {
          let t = e.getState().gl;
          t.xr.removeEventListener(`sessionstart`, n), t.xr.removeEventListener(`sessionend`, n);
        },
      };
    typeof v.xr?.addEventListener == `function` && r.connect(), _.set({ xr: r });
  }
  if (v.shadowMap && b(`shadows`)) {
    let e = v.shadowMap.enabled,
      t = v.shadowMap.type;
    if (((v.shadowMap.enabled = !!s), dr.boo(s))) v.shadowMap.type = 2;
    else if (dr.str(s)) {
      let e = { basic: 0, percentage: 1, soft: 2, variance: 3 };
      v.shadowMap.type = e[s] ?? 2;
    } else dr.obj(s) && Object.assign(v.shadowMap, s);
    (e !== v.shadowMap.enabled || t !== v.shadowMap.type) && (v.shadowMap.needsUpdate = !0);
  }
  let ee = i && !dr.fun(i) && !li(i) ? i : void 0;
  b(`legacy`) && ((mt.enabled = !u), _.set({ legacy: u })),
    b(`linear`) &&
      (ee?.outputColorSpace === void 0 && (v.outputColorSpace = c ? le : Et), _.set({ linear: c })),
    b(`flat`) && (ee?.toneMapping === void 0 && (v.toneMapping = l ? 0 : 4), _.set({ flat: l })),
    ee && b(`gl`) && Er(v, ee),
    (t.previous = g);
}
function Ei(e) {
  let t = () => e.store.getState().gl?.xr,
    n = () => {
      var r, i, a;
      let o = e.store.getState();
      if (
        ((r = t()) != null && r.isPresenting) ||
        ((i = t()) != null && i.getSession != null && i.getSession())
      ) {
        t().addEventListener(`sessionend`, n);
        return;
      }
      (a = t()) == null || a.removeEventListener == null || a.removeEventListener(`sessionend`, n);
      let s = e.configuration.previous;
      if (!s) return;
      let c = s.dpr ?? [1, 2];
      o.viewport.dpr !== lr(c) && o.setDpr(c);
    },
    r = ur(n);
  return () => {
    var e;
    r(), (e = t()) == null || e.removeEventListener == null || e.removeEventListener(`sessionend`, n);
  };
}
var ea = {
    name: `@react-three/fiber`,
    version: `9.8.2`,
    description: `A React renderer for Threejs`,
    keywords: [`react`, `renderer`, `fiber`, `three`, `threejs`],
    author: `Paul Henschel (https://github.com/drcmda)`,
    license: `MIT`,
    maintainers: [
      `Josh Ellis (https://github.com/joshuaellis)`,
      `Cody Bennett (https://github.com/codyjasonbennett)`,
      `Kris Baumgarter (https://github.com/krispya)`,
    ],
    bugs: { url: `https://github.com/pmndrs/react-three-fiber/issues` },
    homepage: `https://github.com/pmndrs/react-three-fiber#readme`,
    repository: { type: `git`, url: `git+https://github.com/pmndrs/react-three-fiber.git` },
    collective: { type: `opencollective`, url: `https://opencollective.com/react-three-fiber` },
    main: `dist/react-three-fiber.cjs.js`,
    module: `dist/react-three-fiber.esm.js`,
    types: `dist/react-three-fiber.cjs.d.ts`,
    "react-native": `native/dist/react-three-fiber-native.cjs.js`,
    files: [`dist`, `native`, `react-reconciler`, `CHANGELOG.md`],
    sideEffects: !1,
    preconstruct: { entrypoints: [`index.tsx`, `native.tsx`] },
    scripts: { prebuild: `cp ../../readme.md readme.md` },
    devDependencies: { "@types/react-reconciler": `^0.33.0`, "react-reconciler": `^0.34.0` },
    dependencies: {
      "@babel/runtime": `^7.17.8`,
      "@types/webxr": `*`,
      "base64-js": `^1.5.1`,
      buffer: `^6.0.3`,
      "its-fine": `^2.1.1`,
      "react-use-measure": `^2.1.7`,
      scheduler: `^0.28.0`,
      "suspend-react": `^0.1.3`,
      "use-sync-external-store": `^1.4.0`,
      zustand: `^5.0.3`,
    },
    peerDependencies: {
      expo: `>=43.0`,
      "expo-asset": `>=8.4`,
      "expo-file-system": `>=11.0`,
      "expo-gl": `>=11.0`,
      react: `>=19 <19.4`,
      "react-dom": `>=19 <19.4`,
      "react-native": `>=0.78`,
      three: `>=0.156`,
    },
    peerDependenciesMeta: {
      "react-dom": { optional: !0 },
      "react-native": { optional: !0 },
      expo: { optional: !0 },
      "expo-asset": { optional: !0 },
      "expo-file-system": { optional: !0 },
      "expo-gl": { optional: !0 },
    },
  },
  ta = { exports: {} },
  na = { exports: {} };
na.exports;
var ra;
({ exports: {} }).exports;
var ia,
  aa = (function (e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e;
  })(
    (ia ||
      ((ia = 1),
      (ta.exports =
        (ra ||
          ((ra = 1),
          (function (e) {
            (e.exports = function (e) {
              function t(e, t, n, r) {
                return new Ed(e, t, n, r);
              }
              function n() {}
              function r(e) {
                var t = `https://react.dev/errors/` + e;
                if (1 < arguments.length) {
                  t += `?args[]=` + encodeURIComponent(arguments[1]);
                  for (var n = 2; n < arguments.length; n++)
                    t += `&args[]=` + encodeURIComponent(arguments[n]);
                }
                return (
                  `Minified React error #` +
                  e +
                  `; visit ` +
                  t +
                  ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
                );
              }
              function i(e) {
                for (var t = e, n = t; n && !n.alternate; )
                  (t = n).flags & 4098 && (e = t.return), (n = t.return);
                for (; t.return; ) t = t.return;
                return t.tag === 3 ? e : null;
              }
              function a(e) {
                if (i(e) !== e) throw Error(r(188));
              }
              function o(e) {
                var t = e.alternate;
                if (!t) {
                  if ((t = i(e)) === null) throw Error(r(188));
                  return t === e ? e : null;
                }
                for (var n = e, o = t; ; ) {
                  var s = n.return;
                  if (s === null) break;
                  var c = s.alternate;
                  if (c === null) {
                    if ((o = s.return) !== null) {
                      n = o;
                      continue;
                    }
                    break;
                  }
                  if (s.child === c.child) {
                    for (c = s.child; c; ) {
                      if (c === n) return a(s), e;
                      if (c === o) return a(s), t;
                      c = c.sibling;
                    }
                    throw Error(r(188));
                  }
                  if (n.return !== o.return) (n = s), (o = c);
                  else {
                    for (var l = !1, u = s.child; u; ) {
                      if (u === n) {
                        (l = !0), (n = s), (o = c);
                        break;
                      }
                      if (u === o) {
                        (l = !0), (o = s), (n = c);
                        break;
                      }
                      u = u.sibling;
                    }
                    if (!l) {
                      for (u = c.child; u; ) {
                        if (u === n) {
                          (l = !0), (n = c), (o = s);
                          break;
                        }
                        if (u === o) {
                          (l = !0), (o = c), (n = s);
                          break;
                        }
                        u = u.sibling;
                      }
                      if (!l) throw Error(r(189));
                    }
                  }
                  if (n.alternate !== o) throw Error(r(190));
                }
                if (n.tag !== 3) throw Error(r(188));
                return n.stateNode.current === n ? e : t;
              }
              function s(e) {
                var t = e.tag;
                if (t === 5 || t === 26 || t === 27 || t === 6) return e;
                for (e = e.child; e !== null; ) {
                  if ((t = s(e)) !== null) return t;
                  e = e.sibling;
                }
                return null;
              }
              function c(e) {
                var t = e.tag;
                if (t === 5 || t === 26 || t === 27 || t === 6) return e;
                for (e = e.child; e !== null; ) {
                  if (e.tag !== 4 && (t = c(e)) !== null) return t;
                  e = e.sibling;
                }
                return null;
              }
              function l(e) {
                return typeof e != `object` || !e
                  ? null
                  : typeof (e = (up && e[up]) || e[`@@iterator`]) == `function`
                    ? e
                    : null;
              }
              function u(e) {
                if (e == null) return null;
                if (typeof e == `function`) return e.$$typeof === fp ? null : e.displayName || e.name || null;
                if (typeof e == `string`) return e;
                switch (e) {
                  case Sf:
                    return `Fragment`;
                  case wf:
                    return `Profiler`;
                  case Cf:
                    return `StrictMode`;
                  case tp:
                    return `Suspense`;
                  case np:
                    return `SuspenseList`;
                  case ap:
                    return `Activity`;
                  case cp:
                    return `ViewTransition`;
                }
                if (typeof e == `object`)
                  switch (e.$$typeof) {
                    case xf:
                      return `Portal`;
                    case Ef:
                      return e.displayName || `Context`;
                    case Tf:
                      return (e._context.displayName || `Context`) + `.Consumer`;
                    case ep:
                      var t = e.render;
                      return (
                        (e = e.displayName),
                        (e ||=
                          (e = t.displayName || t.name || ``) === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)
                      );
                    case rp:
                      return (t = e.displayName || null) === null ? u(e.type) || `Memo` : t;
                    case ip:
                      (t = e._payload), (e = e._init);
                      try {
                        return u(e(t));
                      } catch {}
                  }
                return null;
              }
              function d(e) {
                return { current: e };
              }
              function f(e) {
                0 > w1 || ((e.current = C1[w1]), (C1[w1] = null), w1--);
              }
              function p(e, t) {
                w1++, (C1[w1] = e.current), (e.current = t);
              }
              function m(e) {
                var t = e & 42;
                if (t !== 0) return t;
                switch (e & -e) {
                  case 1:
                    return 1;
                  case 2:
                    return 2;
                  case 4:
                    return 4;
                  case 8:
                    return 8;
                  case 16:
                    return 16;
                  case 32:
                    return 32;
                  case 64:
                    return 64;
                  case 128:
                    return 128;
                  case 256:
                  case 512:
                  case 1024:
                  case 2048:
                  case 4096:
                  case 8192:
                  case 16384:
                  case 32768:
                  case 65536:
                  case 131072:
                    return e & -e;
                  case 262144:
                  case 524288:
                  case 1048576:
                  case 2097152:
                    return e & 3932160;
                  case 4194304:
                  case 8388608:
                  case 16777216:
                  case 33554432:
                    return e & 62914560;
                  case 67108864:
                    return 67108864;
                  case 0x8000000:
                    return 0x8000000;
                  case 268435456:
                    return 268435456;
                  case 536870912:
                    return 536870912;
                  case 0x40000000:
                    return 0;
                  default:
                    return e;
                }
              }
              function h(e, t, n) {
                var r = e.pendingLanes;
                if (r === 0) return 0;
                var i = 0,
                  a = e.suspendedLanes,
                  o = e.pingedLanes;
                e = e.warmLanes;
                var s = r & 0x7ffffff;
                return (
                  s === 0
                    ? (s = r & ~a) === 0
                      ? o === 0
                        ? n || ((n = r & ~e) !== 0 && (i = m(n)))
                        : (i = m(o))
                      : (i = m(s))
                    : (r = s & ~a) === 0
                      ? (o &= s) === 0
                        ? n || ((n = s & ~e) !== 0 && (i = m(n)))
                        : (i = m(o))
                      : (i = m(r)),
                  i === 0
                    ? 0
                    : t !== 0 &&
                        t !== i &&
                        (t & a) === 0 &&
                        ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
                      ? t
                      : i
                );
              }
              function g(e, t) {
                return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
              }
              function _(e, t) {
                t & 8 && (t |= t & 32);
                var n = e.entangledLanes;
                if (n !== 0)
                  for (e = e.entanglements, n &= t; 0 < n; ) {
                    var r = 31 - E1(n),
                      i = 1 << r;
                    (t |= e[r]), (n &= ~i);
                  }
                return t;
              }
              function v(e, t) {
                switch (e) {
                  case 1:
                  case 2:
                  case 4:
                  case 8:
                  case 64:
                    return t + 250;
                  case 16:
                  case 32:
                  case 128:
                  case 256:
                  case 512:
                  case 1024:
                  case 2048:
                  case 4096:
                  case 8192:
                  case 16384:
                  case 32768:
                  case 65536:
                  case 131072:
                  case 262144:
                  case 524288:
                  case 1048576:
                  case 2097152:
                    return t + 5e3;
                  default:
                    return -1;
                }
              }
              function y() {
                var e = i0;
                return !((i0 <<= 1) & 62914560) && (i0 = 4194304), e;
              }
              function b(e) {
                for (var t = [], n = 0; 31 > n; n++) t.push(e);
                return t;
              }
              function x(e, t) {
                (e.pendingLanes |= t),
                  t !== 268435456 && ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
              }
              function ee(e, t, n, r, i, a) {
                var o = e.pendingLanes;
                (e.pendingLanes = n),
                  (e.suspendedLanes = 0),
                  (e.pingedLanes = 0),
                  (e.warmLanes = 0),
                  (e.expiredLanes &= n),
                  (e.entangledLanes &= n),
                  (e.errorRecoveryDisabledLanes &= n),
                  (e.shellSuspendCounter = 0);
                var s = e.entanglements,
                  c = e.expirationTimes,
                  l = e.hiddenUpdates;
                for (n = o & ~n; 0 < n; ) {
                  var u = 31 - E1(n),
                    d = 1 << u;
                  (s[u] = 0), (c[u] = -1);
                  var f = l[u];
                  if (f !== null)
                    for (l[u] = null, u = 0; u < f.length; u++) {
                      var p = f[u];
                      p !== null && (p.lane &= -536870913);
                    }
                  n &= ~d;
                }
                r !== 0 && te(e, r, 0),
                  a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
              }
              function te(e, t, n) {
                (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
                var r = 31 - E1(t);
                (e.entangledLanes |= t),
                  (e.entanglements[r] = e.entanglements[r] | 0x40000000 | (n & 261930));
              }
              function ne(e, t) {
                var n = (e.entangledLanes |= t);
                for (e = e.entanglements; n; ) {
                  var r = 31 - E1(n),
                    i = 1 << r;
                  (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
                }
              }
              function re(e, t) {
                var n = t & -t;
                return ((n = n & 42 ? 1 : ie(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
              }
              function ie(e) {
                switch (e) {
                  case 2:
                    e = 1;
                    break;
                  case 8:
                    e = 4;
                    break;
                  case 32:
                    e = 16;
                    break;
                  case 256:
                  case 512:
                  case 1024:
                  case 2048:
                  case 4096:
                  case 8192:
                  case 16384:
                  case 32768:
                  case 65536:
                  case 131072:
                  case 262144:
                  case 524288:
                  case 1048576:
                  case 2097152:
                  case 4194304:
                  case 8388608:
                  case 16777216:
                  case 33554432:
                    e = 128;
                    break;
                  case 268435456:
                    e = 0x8000000;
                    break;
                  default:
                    e = 0;
                }
                return e;
              }
              function ae(e) {
                return (e &= -e), 2 < e ? (8 < e ? (e & 0x7ffffff ? 32 : 268435456) : 8) : 2;
              }
              function oe(e) {
                if ((typeof m0 == `function` && h0(e), _0 && typeof _0.setStrictMode == `function`))
                  try {
                    _0.setStrictMode(g0, e);
                  } catch {}
              }
              function S(e, t) {
                if (e.name != null && e.name !== `auto`) return e.name;
                if (t.autoName !== null) return t.autoName;
                e = d3.identifierPrefix;
                var n = v0++;
                return (e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e);
              }
              function se(e) {
                if (e == null || typeof e == `string`) return e;
                var t = null,
                  n = y3;
                if (n !== null)
                  for (var r = 0; r < n.length; r++) {
                    var i = e[n[r]];
                    if (i != null) {
                      if (i === `none`) return `none`;
                      t = t == null ? i : t + (` ` + i);
                    }
                  }
                return t ?? e.default;
              }
              function ce(e, t) {
                return (e = se(e)), (t = se(t)) == null ? (e === `auto` ? null : e) : t === `auto` ? null : t;
              }
              function C(e) {
                if (S0 === void 0)
                  try {
                    throw Error();
                  } catch (e) {
                    var t = e.stack.trim().match(/\n( *(at )?)/);
                    (S0 = (t && t[1]) || ``),
                      (C0 =
                        -1 <
                        e.stack.indexOf(`
    at`)
                          ? ` (<anonymous>)`
                          : -1 < e.stack.indexOf(`@`)
                            ? `@unknown:0:0`
                            : ``);
                  }
                return (
                  `
` +
                  S0 +
                  e +
                  C0
                );
              }
              function le(e, t) {
                if (!e || w0) return ``;
                w0 = !0;
                var n = Error.prepareStackTrace;
                Error.prepareStackTrace = void 0;
                try {
                  var r = {
                    DetermineComponentFrameRoot: function () {
                      try {
                        if (t) {
                          var n = function () {
                            throw Error();
                          };
                          if (
                            (Object.defineProperty(n.prototype, "props", {
                              set: function () {
                                throw Error();
                              },
                            }),
                            typeof Reflect == `object` && Reflect.construct)
                          ) {
                            try {
                              Reflect.construct(n, []);
                            } catch (e) {
                              var r = e;
                            }
                            Reflect.construct(e, [], n);
                          } else {
                            try {
                              n.call();
                            } catch (e) {
                              r = e;
                            }
                            n = !1;
                            try {
                              var i = Object.getOwnPropertyDescriptor(e.prototype, `props`);
                              Object.defineProperty(e.prototype, "props", {
                                configurable: !0,
                                set: function () {
                                  throw Error();
                                },
                              }),
                                (n = !0),
                                new e();
                            } finally {
                              n &&
                                (i === void 0
                                  ? delete e.prototype.props
                                  : Object.defineProperty(e.prototype, "props", i));
                            }
                          }
                        } else {
                          try {
                            throw Error();
                          } catch (e) {
                            r = e;
                          }
                          (n = e()) && typeof n.catch == `function` && n.catch(function () {});
                        }
                      } catch (e) {
                        if (e && r && typeof e.stack == `string`) return [e.stack, r.stack];
                      }
                      return [null, null];
                    },
                  };
                  r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
                  var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
                  i &&
                    i.configurable &&
                    Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
                      value: `DetermineComponentFrameRoot`,
                    });
                  var a = r.DetermineComponentFrameRoot(),
                    o = a[0],
                    s = a[1];
                  if (o && s) {
                    var c = o.split(`
`),
                      l = s.split(`
`);
                    for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`); ) r++;
                    for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`); ) i++;
                    if (r === c.length || i === l.length)
                      for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i]; ) i--;
                    for (; 1 <= r && 0 <= i; r--, i--)
                      if (c[r] !== l[i]) {
                        if (r !== 1 || i !== 1)
                          do
                            if ((r--, i--, 0 > i || c[r] !== l[i])) {
                              var u =
                                `
` + c[r].replace(` at new `, ` at `);
                              return (
                                e.displayName &&
                                  u.includes(`<anonymous>`) &&
                                  (u = u.replace(`<anonymous>`, e.displayName)),
                                u
                              );
                            }
                          while (1 <= r && 0 <= i);
                        break;
                      }
                  }
                } finally {
                  (w0 = !1), (Error.prepareStackTrace = n);
                }
                return (n = e ? e.displayName || e.name : ``) ? C(n) : ``;
              }
              function ue(e, t) {
                switch (e.tag) {
                  case 26:
                  case 27:
                  case 5:
                    return C(e.type);
                  case 16:
                    return C(`Lazy`);
                  case 13:
                    return e.child !== t && t !== null ? C(`Suspense Fallback`) : C(`Suspense`);
                  case 19:
                    return C(`SuspenseList`);
                  case 0:
                  case 15:
                    return le(e.type, !1);
                  case 11:
                    return le(e.type.render, !1);
                  case 1:
                    return le(e.type, !0);
                  case 31:
                    return C(`Activity`);
                  case 30:
                    return C(`ViewTransition`);
                  default:
                    return ``;
                }
              }
              function de(e) {
                try {
                  var t = ``,
                    n = null;
                  do (t += ue(e, n)), (n = e), (e = e.return);
                  while (e);
                  return t;
                } catch (e) {
                  return (
                    `
Error generating stack: ` +
                    e.message +
                    `
` +
                    e.stack
                  );
                }
              }
              function w(e, t) {
                if (typeof e == `object` && e) {
                  var n = T0.get(e);
                  return n === void 0 ? ((t = { value: e, source: t, stack: de(t) }), T0.set(e, t), t) : n;
                }
                return { value: e, source: t, stack: de(t) };
              }
              function fe(e, t) {
                (E0[ev++] = nv), (E0[ev++] = tv), (tv = e), (nv = t);
              }
              function pe(e, t, n) {
                (rv[iv++] = ov), (rv[iv++] = sv), (rv[iv++] = av), (av = e);
                var r = ov;
                e = sv;
                var i = 32 - E1(r) - 1;
                (r &= ~(1 << i)), (n += 1);
                var a = 32 - E1(t) + i;
                if (30 < a) {
                  var o = i - (i % 5);
                  (a = (r & ((1 << o) - 1)).toString(32)),
                    (r >>= o),
                    (i -= o),
                    (ov = (1 << (32 - E1(t) + i)) | (n << i) | r),
                    (sv = a + e);
                } else (ov = (1 << a) | (n << i) | r), (sv = e);
              }
              function me(e) {
                e.return !== null && (fe(e, 1), pe(e, 1, 0));
              }
              function he(e) {
                for (; e === tv; ) (tv = E0[--ev]), (E0[ev] = null), (nv = E0[--ev]), (E0[ev] = null);
                for (; e === av; )
                  (av = rv[--iv]),
                    (rv[iv] = null),
                    (sv = rv[--iv]),
                    (rv[iv] = null),
                    (ov = rv[--iv]),
                    (rv[iv] = null);
              }
              function ge(e, t) {
                (rv[iv++] = ov), (rv[iv++] = sv), (rv[iv++] = av), (ov = t.id), (sv = t.overflow), (av = e);
              }
              function T(e, t) {
                p(uv, t), p(lv, e), p(cv, null), (e = vp(t)), f(cv), p(cv, e);
              }
              function _e() {
                f(cv), f(lv), f(uv);
              }
              function ve(e) {
                var t = e.memoizedState;
                t !== null &&
                  ((t = t.memoizedState), rm ? (Cm._currentValue = t) : (Cm._currentValue2 = t), p(dv, e)),
                  (t = cv.current);
                var n = yp(t, e.type);
                t !== n && (p(lv, e), p(cv, n));
              }
              function ye(e) {
                lv.current === e && (f(cv), f(lv)),
                  dv.current === e && (f(dv), rm ? (Cm._currentValue = Sm) : (Cm._currentValue2 = Sm));
              }
              function be(e) {
                throw (
                  (Ee(
                    w(
                      Error(
                        r(
                          418,
                          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`,
                          ``,
                        ),
                      ),
                      e,
                    ),
                  ),
                  gv)
                );
              }
              function xe(e, t) {
                if (!om) throw Error(r(175));
                d_(e.stateNode, e.type, e.memoizedProps, t, e) || be(e, !0);
              }
              function Se(e) {
                for (fv = e.return; fv; )
                  switch (fv.tag) {
                    case 5:
                    case 31:
                    case 13:
                      hv = !1;
                      return;
                    case 27:
                    case 3:
                      hv = !0;
                      return;
                    default:
                      fv = fv.return;
                  }
              }
              function Ce(e) {
                if (!om || e !== fv) return !1;
                if (!G) return Se(e), (G = !0), !1;
                var t = e.tag;
                if (
                  (_1
                    ? t !== 3 &&
                      t !== 27 &&
                      (t !== 5 || (e1(e.type) && !Tp(e.type, e.memoizedProps))) &&
                      pv &&
                      be(e)
                    : t !== 3 && (t !== 5 || (e1(e.type) && !Tp(e.type, e.memoizedProps))) && pv && be(e),
                  Se(e),
                  t === 13)
                ) {
                  if (!om) throw Error(r(316));
                  if (((e = e.memoizedState), !(e = e === null ? null : e.dehydrated))) throw Error(r(317));
                  pv = g_(e);
                } else if (t === 31) {
                  if (((e = e.memoizedState), !(e = e === null ? null : e.dehydrated))) throw Error(r(317));
                  pv = h_(e);
                } else pv = _1 && t === 27 ? t_(e.type, pv) : fv ? e_(e.stateNode) : null;
                return !0;
              }
              function we() {
                om && ((pv = fv = null), (G = !1));
              }
              function Te() {
                var e = mv;
                return e !== null && (r3 === null ? (r3 = e) : r3.push.apply(r3, e), (mv = null)), e;
              }
              function Ee(e) {
                mv === null ? (mv = [e]) : mv.push(e);
              }
              function et(e, t, n) {
                rm
                  ? (p(_v, t._currentValue), (t._currentValue = n))
                  : (p(_v, t._currentValue2), (t._currentValue2 = n));
              }
              function tt(e) {
                var t = _v.current;
                rm ? (e._currentValue = t) : (e._currentValue2 = t), f(_v);
              }
              function nt(e, t, n) {
                for (; e !== null; ) {
                  var r = e.alternate;
                  if (
                    ((e.childLanes & t) === t
                      ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
                      : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
                    e === n)
                  )
                    break;
                  e = e.return;
                }
              }
              function rt(e, t, n, i) {
                var a = e.child;
                for (a !== null && (a.return = e); a !== null; ) {
                  var o = a.dependencies;
                  if (o !== null) {
                    var s = a.child;
                    o = o.firstContext;
                    e: for (; o !== null; ) {
                      var c = o;
                      o = a;
                      for (var l = 0; l < t.length; l++)
                        if (c.context === t[l]) {
                          (o.lanes |= n),
                            (c = o.alternate) !== null && (c.lanes |= n),
                            nt(o.return, n, e),
                            i || (s = null);
                          break e;
                        }
                      o = c.next;
                    }
                  } else if (a.tag === 18) {
                    if ((s = a.return) === null) throw Error(r(341));
                    (s.lanes |= n), (o = s.alternate) !== null && (o.lanes |= n), nt(s, n, e), (s = null);
                  } else
                    a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null
                      ? ((a.lanes |= n),
                        (s = a.alternate) !== null && (s.lanes |= n),
                        nt(a.return, n, e),
                        (s = a.child),
                        (s = s === null ? null : s.sibling))
                      : (s = a.child);
                  if (s !== null) s.return = a;
                  else
                    for (s = a; s !== null; ) {
                      if (s === e) {
                        s = null;
                        break;
                      }
                      if ((a = s.sibling) !== null) {
                        (a.return = s.return), (s = a);
                        break;
                      }
                      s = s.return;
                    }
                  a = s;
                }
              }
              function it(e, t, n, i) {
                e = null;
                for (var a = t, o = !1; a !== null; ) {
                  if (!o) {
                    if (a.flags & 524288) o = !0;
                    else if (a.flags & 262144) break;
                  }
                  if (a.tag === 10) {
                    var s = a.alternate;
                    if (s === null) throw Error(r(387));
                    if ((s = s.memoizedProps) !== null) {
                      var c = a.type;
                      y0(a.pendingProps.value, s.value) || (e === null ? (e = [c]) : e.push(c));
                    }
                  } else if (a === dv.current) {
                    if ((s = a.alternate) === null) throw Error(r(387));
                    s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
                      (e === null ? (e = [Cm]) : e.push(Cm));
                  }
                  a = a.return;
                }
                return e !== null && rt(t, e, n, i), (t.flags |= 262144), e !== null;
              }
              function at(e) {
                for (e = e.firstContext; e !== null; ) {
                  var t = e.context;
                  if (!y0(rm ? t._currentValue : t._currentValue2, e.memoizedValue)) return !0;
                  e = e.next;
                }
                return !1;
              }
              function E(e) {
                (vv = e), (yv = null), (e = e.dependencies) !== null && (e.firstContext = null);
              }
              function ot(e) {
                return ct(vv, e);
              }
              function st(e, t) {
                return vv === null && E(e), ct(e, t);
              }
              function ct(e, t) {
                var n = rm ? t._currentValue : t._currentValue2;
                if (((t = { context: t, memoizedValue: n, next: null }), yv === null)) {
                  if (e === null) throw Error(r(308));
                  (yv = t), (e.dependencies = { lanes: 0, firstContext: t }), (e.flags |= 524288);
                } else yv = yv.next = t;
                return n;
              }
              function lt() {
                return { controller: new bv(), data: new Map(), refCount: 0 };
              }
              function ut(e) {
                e.refCount--,
                  e.refCount === 0 &&
                    xv(Sv, function () {
                      e.controller.abort();
                    });
              }
              function dt(e, t) {
                if (e.pendingLanes & 4194048) {
                  var n = e.transitionTypes;
                  for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
                    var r = t[e];
                    n.indexOf(r) === -1 && n.push(r);
                  }
                }
              }
              function ft() {}
              function pt(e) {
                e !== Ev && e.next === null && (Ev === null ? (Tv = Ev = e) : (Ev = Ev.next = e)),
                  (ty = !0),
                  ey ||
                    ((ey = !0),
                    Tm
                      ? Em(function () {
                          Y & 6 ? a0(u0, ht) : gt();
                        })
                      : a0(u0, ht));
              }
              function mt(e, t) {
                if (!ny && ty) {
                  ny = !0;
                  do
                    for (var n = !1, r = Tv; r !== null; ) {
                      if (!t) {
                        if (e !== 0) {
                          var i = r.pendingLanes;
                          if (i === 0) var a = 0;
                          else {
                            var o = r.suspendedLanes,
                              s = r.pingedLanes;
                            (a = (1 << (31 - E1(42 | e) + 1)) - 1),
                              (a &= i & ~(o & ~s)),
                              (a = a & 0xc000095 ? (a & 0xc000095) | 1 : a ? a | 2 : 0);
                          }
                          a !== 0 && ((n = !0), D(r, a));
                        } else
                          (a = Q),
                            !(
                              (a = h(
                                r,
                                r === X ? a : 0,
                                r.cancelPendingCommit !== null || r.timeoutHandle !== nm,
                              )) & 3
                            ) ||
                              g(r, a) ||
                              ((n = !0), D(r, a));
                      }
                      r = r.next;
                    }
                  while (n);
                  ny = !1;
                }
              }
              function ht() {
                gt();
              }
              function gt() {
                ty = ey = !1;
                var e = 0;
                ry !== 0 && fm() && (e = ry);
                for (var t = l0(), n = null, r = Tv; r !== null; ) {
                  var i = r.next,
                    a = _t(r, t);
                  a === 0
                    ? ((r.next = null), n === null ? (Tv = i) : (n.next = i), i === null && (Ev = n))
                    : ((n = r), (e !== 0 || a & 3) && (ty = !0)),
                    (r = i);
                }
                (u3 !== 0 && u3 !== 5) || mt(e, !1), ry !== 0 && (ry = 0);
              }
              function _t(e, t) {
                for (
                  var n = e.suspendedLanes,
                    r = e.pingedLanes,
                    i = e.expirationTimes,
                    a = e.pendingLanes & -62914561;
                  0 < a;

                ) {
                  var o = 31 - E1(a),
                    s = 1 << o,
                    c = i[o];
                  c === -1
                    ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = v(s, t))
                    : c <= t && (e.expiredLanes |= s),
                    (a &= ~s);
                }
                if (
                  ((t = X),
                  (n = Q),
                  (n = h(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== nm)),
                  (r = e.callbackNode),
                  n === 0 || (e === t && ($ === 2 || $ === 9)) || e.cancelPendingCommit !== null)
                )
                  return r !== null && r !== null && o0(r), (e.callbackNode = null), (e.callbackPriority = 0);
                if (!(n & 3) || g(e, n)) {
                  if ((t = n & -n) === e.callbackPriority) return t;
                  switch ((r !== null && o0(r), ae(n))) {
                    case 2:
                    case 8:
                      n = d0;
                      break;
                    case 32:
                      n = f0;
                      break;
                    case 268435456:
                      n = p0;
                      break;
                    default:
                      n = f0;
                  }
                  return (
                    (r = vt.bind(null, e)), (n = a0(n, r)), (e.callbackPriority = t), (e.callbackNode = n), t
                  );
                }
                return (
                  r !== null && r !== null && o0(r), (e.callbackPriority = 2), (e.callbackNode = null), 2
                );
              }
              function vt(e, t) {
                if (u3 !== 0 && u3 !== 5) return (e.callbackNode = null), (e.callbackPriority = 0), null;
                var n = e.callbackNode;
                if (vd() && e.callbackNode !== n) return null;
                var r = Q;
                return (r = h(
                  e,
                  e === X ? r : 0,
                  e.cancelPendingCommit !== null || e.timeoutHandle !== nm,
                )) === 0
                  ? null
                  : (gu(e, r, t),
                    _t(e, l0()),
                    e.callbackNode != null && e.callbackNode === n ? vt.bind(null, e) : null);
              }
              function D(e, t) {
                if (vd()) return null;
                gu(e, t, !0);
              }
              function yt() {
                if (ry === 0) {
                  var e = oy;
                  e === 0 && ((e = n0), !((n0 <<= 1) & 261888) && (n0 = 256)), (ry = e);
                }
                return ry;
              }
              function bt(e, t) {
                if (iy === null) {
                  var n = (iy = []);
                  (ay = 0),
                    (oy = yt()),
                    (sy = {
                      status: `pending`,
                      value: void 0,
                      then: function (e) {
                        n.push(e);
                      },
                    });
                }
                return ay++, t.then(xt, xt), t;
              }
              function xt() {
                if (--ay === 0 && ((wv = null), iy !== null)) {
                  sy !== null && (sy.status = `fulfilled`);
                  var e = iy;
                  (iy = null), (oy = 0), (sy = null);
                  for (var t = 0; t < e.length; t++) (0, e[t])();
                }
              }
              function St(e, t) {
                var n = [],
                  r = {
                    status: `pending`,
                    value: null,
                    reason: null,
                    then: function (e) {
                      n.push(e);
                    },
                  };
                return (
                  e.then(
                    function () {
                      (r.status = `fulfilled`), (r.value = t);
                      for (var e = 0; e < n.length; e++) (0, n[e])(t);
                    },
                    function (e) {
                      for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
                    },
                  ),
                  r
                );
              }
              function Ct() {
                var e = ly.current;
                return e === null ? X.pooledCache : e;
              }
              function wt(e, t) {
                t === null ? p(ly, ly.current) : p(ly, t.pool);
              }
              function Tt() {
                var e = Ct();
                return e === null ? null : { parent: rm ? Cv._currentValue : Cv._currentValue2, pool: e };
              }
              function Et(e, t) {
                if (y0(e, t)) return !0;
                if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
                var n = Object.keys(e),
                  r = Object.keys(t);
                if (n.length !== r.length) return !1;
                for (r = 0; r < n.length; r++) {
                  var i = n[r];
                  if (!x0.call(t, i) || !y0(e[i], t[i])) return !1;
                }
                return !0;
              }
              function en(e) {
                return (e = e.status) === `fulfilled` || e === `rejected`;
              }
              function tn(e, t, n) {
                switch (
                  ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(ft, ft), (t = n)), t.status)
                ) {
                  case `fulfilled`:
                    return t.value;
                  case `rejected`:
                    throw ((e = t.reason), O(e), e === void 0 && !(`reason` in t) ? Error(r(600)) : e);
                  default:
                    if (typeof t.status == `string`) t.then(ft, ft);
                    else {
                      if ((e = X) !== null && 100 < e.shellSuspendCounter) throw Error(r(482));
                      (e = t),
                        (e.status = `pending`),
                        e.then(
                          function (e) {
                            if (t.status === `pending`) {
                              var n = t;
                              (n.status = `fulfilled`), (n.value = e);
                            }
                          },
                          function (e) {
                            if (t.status === `pending`) {
                              var n = t;
                              (n.status = `rejected`), (n.reason = e);
                            }
                          },
                        );
                    }
                    switch (t.status) {
                      case `fulfilled`:
                        return t.value;
                      case `rejected`:
                        throw ((e = t.reason), O(e), e);
                    }
                    throw ((my = t), uy);
                }
              }
              function nn(e) {
                try {
                  return (0, e._init)(e._payload);
                } catch (e) {
                  throw typeof e == `object` && e && typeof e.then == `function` ? ((my = e), uy) : e;
                }
              }
              function rn() {
                if (my === null) throw Error(r(459));
                var e = my;
                return (my = null), e;
              }
              function O(e) {
                if (e === uy || e === fy) throw Error(r(483));
              }
              function an(e) {
                var t = gy;
                return (gy += 1), hy === null && (hy = []), tn(hy, e, t);
              }
              function on(e, t) {
                (t = t.props.ref), (e.ref = t === void 0 ? null : t);
              }
              function sn(e, t) {
                throw t.$$typeof === yf
                  ? Error(r(525))
                  : ((e = Object.prototype.toString.call(t)),
                    Error(
                      r(
                        31,
                        e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e,
                      ),
                    ));
              }
              function cn(e) {
                function n(t, n) {
                  if (e) {
                    var r = t.deletions;
                    r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
                  }
                }
                function i(t, r) {
                  if (!e) return null;
                  for (; r !== null; ) n(t, r), (r = r.sibling);
                  return null;
                }
                function a(e) {
                  for (var t = new Map(); e !== null; )
                    e.key === null ? t.set(e.index, e) : t.set(e.key, e), (e = e.sibling);
                  return t;
                }
                function o(e, t) {
                  return (e = tf(e, t)), (e.index = 0), (e.sibling = null), e;
                }
                function s(t, n, r) {
                  return (
                    (t.index = r),
                    e
                      ? (r = t.alternate) === null
                        ? ((t.flags |= 0x8000002), n)
                        : (r = r.index) < n
                          ? ((t.flags |= 2), n)
                          : r
                      : ((t.flags |= 1048576), n)
                  );
                }
                function c(t) {
                  return e && t.alternate === null && (t.flags |= 0x8000002), t;
                }
                function u(e, t, n, r) {
                  return t === null || t.tag !== 6
                    ? ((t = of(n, e.mode, r)), (t.return = e), t)
                    : ((t = o(t, n)), (t.return = e), t);
                }
                function d(e, t, n, r) {
                  var i = n.type;
                  return i === Sf
                    ? ((e = p(e, t, n.props.children, r, n.key)), on(e, n), e)
                    : t !== null &&
                        (t.elementType === i ||
                          (typeof i == `object` && i && i.$$typeof === ip && nn(i) === t.type))
                      ? ((t = o(t, n.props)), on(t, n), (t.return = e), t)
                      : ((t = rf(n.type, n.key, n.props, null, e.mode, r)), on(t, n), (t.return = e), t);
                }
                function f(e, t, n, r) {
                  return t === null ||
                    t.tag !== 4 ||
                    t.stateNode.containerInfo !== n.containerInfo ||
                    t.stateNode.implementation !== n.implementation
                    ? ((t = cf(n, e.mode, r)), (t.return = e), t)
                    : ((t = o(t, n.children || [])), (t.return = e), t);
                }
                function p(e, t, n, r, i) {
                  return t === null || t.tag !== 7
                    ? ((t = af(n, e.mode, r, i)), (t.return = e), t)
                    : ((t = o(t, n)), (t.return = e), t);
                }
                function m(e, t, n) {
                  if ((typeof t == `string` && t !== ``) || typeof t == `number` || typeof t == `bigint`)
                    return (t = of(`` + t, e.mode, n)), (t.return = e), t;
                  if (typeof t == `object` && t) {
                    switch (t.$$typeof) {
                      case bf:
                        return (n = rf(t.type, t.key, t.props, null, e.mode, n)), on(n, t), (n.return = e), n;
                      case xf:
                        return (t = cf(t, e.mode, n)), (t.return = e), t;
                      case ip:
                        return (t = nn(t)), m(e, t, n);
                    }
                    if (pp(t) || l(t)) return (t = af(t, e.mode, n, null)), (t.return = e), t;
                    if (typeof t.then == `function`) return m(e, an(t), n);
                    if (t.$$typeof === Ef) return m(e, st(e, t), n);
                    sn(e, t);
                  }
                  return null;
                }
                function h(e, t, n, r) {
                  var i = t === null ? null : t.key;
                  if ((typeof n == `string` && n !== ``) || typeof n == `number` || typeof n == `bigint`)
                    return i === null ? u(e, t, `` + n, r) : null;
                  if (typeof n == `object` && n) {
                    switch (n.$$typeof) {
                      case bf:
                        return n.key === i ? d(e, t, n, r) : null;
                      case xf:
                        return n.key === i ? f(e, t, n, r) : null;
                      case ip:
                        return (n = nn(n)), h(e, t, n, r);
                    }
                    if (pp(n) || l(n)) return i === null ? p(e, t, n, r, null) : null;
                    if (typeof n.then == `function`) return h(e, t, an(n), r);
                    if (n.$$typeof === Ef) return h(e, t, st(e, n), r);
                    sn(e, n);
                  }
                  return null;
                }
                function g(e, t, n, r, i) {
                  if ((typeof r == `string` && r !== ``) || typeof r == `number` || typeof r == `bigint`)
                    return (e = e.get(n) || null), u(t, e, `` + r, i);
                  if (typeof r == `object` && r) {
                    switch (r.$$typeof) {
                      case bf:
                        return (e = e.get(r.key === null ? n : r.key) || null), d(t, e, r, i);
                      case xf:
                        return (e = e.get(r.key === null ? n : r.key) || null), f(t, e, r, i);
                      case ip:
                        return (r = nn(r)), g(e, t, n, r, i);
                    }
                    if (pp(r) || l(r)) return (e = e.get(n) || null), p(t, e, r, i, null);
                    if (typeof r.then == `function`) return g(e, t, n, an(r), i);
                    if (r.$$typeof === Ef) return g(e, t, n, st(t, r), i);
                    sn(t, r);
                  }
                  return null;
                }
                function _(t, r, o, c) {
                  for (
                    var l = null, u = null, d = r, f = (r = 0), p = null;
                    d !== null && f < o.length;
                    f++
                  ) {
                    d.index > f ? ((p = d), (d = null)) : (p = d.sibling);
                    var _ = h(t, d, o[f], c);
                    if (_ === null) {
                      d === null && (d = p);
                      break;
                    }
                    e && d && _.alternate === null && n(t, d),
                      (r = s(_, r, f)),
                      u === null ? (l = _) : (u.sibling = _),
                      (u = _),
                      (d = p);
                  }
                  if (f === o.length) return i(t, d), G && fe(t, f), l;
                  if (d === null) {
                    for (; f < o.length; f++)
                      (d = m(t, o[f], c)) !== null &&
                        ((r = s(d, r, f)), u === null ? (l = d) : (u.sibling = d), (u = d));
                    return G && fe(t, f), l;
                  }
                  for (d = a(d); f < o.length; f++)
                    (p = g(d, t, f, o[f], c)) !== null &&
                      (e && (_ = p.alternate) !== null && d.delete(_.key === null ? f : _.key),
                      (r = s(p, r, f)),
                      u === null ? (l = p) : (u.sibling = p),
                      (u = p));
                  return (
                    e &&
                      d.forEach(function (e) {
                        return n(t, e);
                      }),
                    G && fe(t, f),
                    l
                  );
                }
                function v(t, o, c, l) {
                  if (c == null) throw Error(r(151));
                  for (
                    var u = null, d = null, f = o, p = (o = 0), _ = null, v = c.next();
                    f !== null && !v.done;
                    p++, v = c.next()
                  ) {
                    f.index > p ? ((_ = f), (f = null)) : (_ = f.sibling);
                    var y = h(t, f, v.value, l);
                    if (y === null) {
                      f === null && (f = _);
                      break;
                    }
                    e && f && y.alternate === null && n(t, f),
                      (o = s(y, o, p)),
                      d === null ? (u = y) : (d.sibling = y),
                      (d = y),
                      (f = _);
                  }
                  if (v.done) return i(t, f), G && fe(t, p), u;
                  if (f === null) {
                    for (; !v.done; p++, v = c.next())
                      (v = m(t, v.value, l)) !== null &&
                        ((o = s(v, o, p)), d === null ? (u = v) : (d.sibling = v), (d = v));
                    return G && fe(t, p), u;
                  }
                  for (f = a(f); !v.done; p++, v = c.next())
                    (v = g(f, t, p, v.value, l)) !== null &&
                      (e && (_ = v.alternate) !== null && f.delete(_.key === null ? p : _.key),
                      (o = s(v, o, p)),
                      d === null ? (u = v) : (d.sibling = v),
                      (d = v));
                  return (
                    e &&
                      f.forEach(function (e) {
                        return n(t, e);
                      }),
                    G && fe(t, p),
                    u
                  );
                }
                function y(e, t, a, s) {
                  if (
                    (typeof a == `object` &&
                      a &&
                      a.type === Sf &&
                      a.key === null &&
                      a.props.ref === void 0 &&
                      (a = a.props.children),
                    typeof a == `object` && a)
                  ) {
                    switch (a.$$typeof) {
                      case bf:
                        e: {
                          for (var u = a.key; t !== null; ) {
                            if (t.key === u) {
                              if ((u = a.type) === Sf) {
                                if (t.tag === 7) {
                                  i(e, t.sibling),
                                    (s = o(t, a.props.children)),
                                    on(s, a),
                                    (s.return = e),
                                    (e = s);
                                  break e;
                                }
                              } else if (
                                t.elementType === u ||
                                (typeof u == `object` && u && u.$$typeof === ip && nn(u) === t.type)
                              ) {
                                i(e, t.sibling), (s = o(t, a.props)), on(s, a), (s.return = e), (e = s);
                                break e;
                              }
                              i(e, t);
                              break;
                            }
                            n(e, t), (t = t.sibling);
                          }
                          a.type === Sf
                            ? ((s = af(a.props.children, e.mode, s, a.key)),
                              on(s, a),
                              (s.return = e),
                              (e = s))
                            : ((s = rf(a.type, a.key, a.props, null, e.mode, s)),
                              on(s, a),
                              (s.return = e),
                              (e = s));
                        }
                        return c(e);
                      case xf:
                        e: {
                          for (u = a.key; t !== null; ) {
                            if (t.key === u) {
                              if (
                                t.tag === 4 &&
                                t.stateNode.containerInfo === a.containerInfo &&
                                t.stateNode.implementation === a.implementation
                              ) {
                                i(e, t.sibling), (s = o(t, a.children || [])), (s.return = e), (e = s);
                                break e;
                              }
                              i(e, t);
                              break;
                            }
                            n(e, t), (t = t.sibling);
                          }
                          (s = cf(a, e.mode, s)), (s.return = e), (e = s);
                        }
                        return c(e);
                      case ip:
                        return (a = nn(a)), y(e, t, a, s);
                    }
                    if (pp(a)) return _(e, t, a, s);
                    if (l(a)) {
                      if (typeof (u = l(a)) != `function`) throw Error(r(150));
                      return (a = u.call(a)), v(e, t, a, s);
                    }
                    if (typeof a.then == `function`) return y(e, t, an(a), s);
                    if (a.$$typeof === Ef) return y(e, t, st(e, a), s);
                    sn(e, a);
                  }
                  return (typeof a == `string` && a !== ``) || typeof a == `number` || typeof a == `bigint`
                    ? ((a = `` + a),
                      t !== null && t.tag === 6
                        ? (i(e, t.sibling), (s = o(t, a)), (s.return = e), (e = s))
                        : (i(e, t), (s = of(a, e.mode, s)), (s.return = e), (e = s)),
                      c(e))
                    : i(e, t);
                }
                return function (e, n, r, i) {
                  try {
                    gy = 0;
                    var a = y(e, n, r, i);
                    return (hy = null), a;
                  } catch (n) {
                    if (n === uy || n === fy) throw n;
                    var o = t(29, n, null, e.mode);
                    return (o.lanes = i), (o.return = e), o;
                  }
                };
              }
              function ln() {
                for (var e = by, t = (xy = by = 0); t < e; ) {
                  var n = yy[t];
                  yy[t++] = null;
                  var r = yy[t];
                  yy[t++] = null;
                  var i = yy[t];
                  yy[t++] = null;
                  var a = yy[t];
                  if (((yy[t++] = null), r !== null && i !== null)) {
                    var o = r.pending;
                    o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)), (r.pending = i);
                  }
                  a !== 0 && dn(n, i, a);
                }
              }
              function k(e, t, n, r) {
                (yy[by++] = e),
                  (yy[by++] = t),
                  (yy[by++] = n),
                  (yy[by++] = r),
                  (xy |= r),
                  (e.lanes |= r),
                  (e = e.alternate) !== null && (e.lanes |= r);
              }
              function un(e, t, n, r) {
                return k(e, t, n, r), fn(e);
              }
              function A(e, t) {
                return k(e, null, null, t), fn(e);
              }
              function dn(e, t, n) {
                e.lanes |= n;
                var r = e.alternate;
                r !== null && (r.lanes |= n);
                for (var i = !1, a = e.return; a !== null; )
                  (a.childLanes |= n),
                    (r = a.alternate) !== null && (r.childLanes |= n),
                    a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)),
                    (e = a),
                    (a = a.return);
                return e.tag === 3
                  ? ((a = e.stateNode),
                    i &&
                      t !== null &&
                      ((i = 31 - E1(n)),
                      (e = a.hiddenUpdates),
                      (r = e[i]) === null ? (e[i] = [t]) : r.push(t),
                      (t.lane = n | 536870912)),
                    a)
                  : null;
              }
              function fn(e) {
                if (50 < b3) throw ((b3 = 0), (x3 = null), Error(r(185)));
                for (var t = e.return; t !== null; ) (e = t), (t = e.return);
                return e.tag === 3 ? e.stateNode : null;
              }
              function pn(e) {
                e.updateQueue = {
                  baseState: e.memoizedState,
                  firstBaseUpdate: null,
                  lastBaseUpdate: null,
                  shared: { pending: null, lanes: 0, hiddenCallbacks: null },
                  callbacks: null,
                };
              }
              function mn(e, t) {
                (e = e.updateQueue),
                  t.updateQueue === e &&
                    (t.updateQueue = {
                      baseState: e.baseState,
                      firstBaseUpdate: e.firstBaseUpdate,
                      lastBaseUpdate: e.lastBaseUpdate,
                      shared: e.shared,
                      callbacks: null,
                    });
              }
              function hn(e) {
                return { lane: e, tag: 0, payload: null, callback: null, next: null };
              }
              function gn(e, t, n) {
                var r = e.updateQueue;
                if (r === null) return null;
                if (((r = r.shared), Y & 2)) {
                  var i = r.pending;
                  return (
                    i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
                    (r.pending = t),
                    (t = fn(e)),
                    dn(e, null, n),
                    t
                  );
                }
                return k(e, r, t, n), fn(e);
              }
              function _n(e, t, n) {
                if ((t = t.updateQueue) !== null && ((t = t.shared), n & 4194048)) {
                  var r = t.lanes;
                  (r &= e.pendingLanes), (n |= r), (t.lanes = n), ne(e, n);
                }
              }
              function j(e, t) {
                var n = e.updateQueue,
                  r = e.alternate;
                if (r !== null && ((r = r.updateQueue), n === r)) {
                  var i = null,
                    a = null;
                  if ((n = n.firstBaseUpdate) !== null) {
                    do {
                      var o = { lane: n.lane, tag: n.tag, payload: n.payload, callback: null, next: null };
                      a === null ? (i = a = o) : (a = a.next = o), (n = n.next);
                    } while (n !== null);
                    a === null ? (i = a = t) : (a = a.next = t);
                  } else i = a = t;
                  (n = {
                    baseState: r.baseState,
                    firstBaseUpdate: i,
                    lastBaseUpdate: a,
                    shared: r.shared,
                    callbacks: r.callbacks,
                  }),
                    (e.updateQueue = n);
                } else
                  (e = n.lastBaseUpdate) === null ? (n.firstBaseUpdate = t) : (e.next = t),
                    (n.lastBaseUpdate = t);
              }
              function vn() {
                if (Cy) {
                  var e = sy;
                  if (e !== null) throw e;
                }
              }
              function yn(e, t, n, r) {
                Cy = !1;
                var i = e.updateQueue;
                Sy = !1;
                var a = i.firstBaseUpdate,
                  o = i.lastBaseUpdate,
                  s = i.shared.pending;
                if (s !== null) {
                  i.shared.pending = null;
                  var c = s,
                    l = c.next;
                  (c.next = null), o === null ? (a = l) : (o.next = l), (o = c);
                  var u = e.alternate;
                  u !== null &&
                    ((u = u.updateQueue),
                    (s = u.lastBaseUpdate) !== o &&
                      (s === null ? (u.firstBaseUpdate = l) : (s.next = l), (u.lastBaseUpdate = c)));
                }
                if (a !== null) {
                  var d = i.baseState;
                  (o = 0), (u = l = c = null), (s = a);
                  do {
                    var f = s.lane & -536870913,
                      p = f !== s.lane;
                    if (p ? (Q & f) === f : (r & f) === f) {
                      f !== 0 && f === oy && (Cy = !0),
                        u !== null &&
                          (u = u.next =
                            { lane: 0, tag: s.tag, payload: s.payload, callback: null, next: null });
                      e: {
                        var m = e,
                          h = s;
                        f = t;
                        var g = n;
                        switch (h.tag) {
                          case 1:
                            if (typeof (m = h.payload) == `function`) {
                              d = m.call(g, d, f);
                              break e;
                            }
                            d = m;
                            break e;
                          case 3:
                            m.flags = (m.flags & -65537) | 128;
                          case 0:
                            if (((m = h.payload), (f = typeof m == `function` ? m.call(g, d, f) : m) == null))
                              break e;
                            d = vf({}, d, f);
                            break e;
                          case 2:
                            Sy = !0;
                        }
                      }
                      (f = s.callback) !== null &&
                        ((e.flags |= 64),
                        p && (e.flags |= 8192),
                        (p = i.callbacks) === null ? (i.callbacks = [f]) : p.push(f));
                    } else
                      (p = { lane: f, tag: s.tag, payload: s.payload, callback: s.callback, next: null }),
                        u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
                        (o |= f);
                    if ((s = s.next) === null) {
                      if ((s = i.shared.pending) === null) break;
                      (p = s),
                        (s = p.next),
                        (p.next = null),
                        (i.lastBaseUpdate = p),
                        (i.shared.pending = null);
                    }
                  } while (1);
                  u === null && (c = d),
                    (i.baseState = c),
                    (i.firstBaseUpdate = l),
                    (i.lastBaseUpdate = u),
                    a === null && (i.shared.lanes = 0),
                    (w4 |= o),
                    (e.lanes = o),
                    (e.memoizedState = d);
                }
              }
              function bn(e, t) {
                if (typeof e != `function`) throw Error(r(191, e));
                e.call(t);
              }
              function xn(e, t) {
                var n = e.callbacks;
                if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) bn(n[e], t);
              }
              function Sn(e, t) {
                (e = S4), p(Ty, e), p(wy, t), (S4 = e | t.baseLanes);
              }
              function Cn() {
                p(Ty, S4), p(wy, wy.current);
              }
              function Tn() {
                (S4 = Ty.current), f(wy), f(Ty);
              }
              function En(e) {
                var t = e.alternate;
                p(t2, t2.current & 1),
                  p(Ey, e),
                  e2 === null && (t === null || wy.current !== null || t.memoizedState !== null) && (e2 = e);
              }
              function er(e) {
                p(t2, t2.current), p(Ey, e), e2 === null && (e2 = e);
              }
              function tr(e) {
                e.tag === 22 ? (p(t2, t2.current), p(Ey, e), e2 === null && (e2 = e)) : nr();
              }
              function nr() {
                p(t2, t2.current), p(Ey, Ey.current);
              }
              function rr(e) {
                f(Ey), e2 === e && (e2 = null), f(t2);
              }
              function ar(e, t) {
                p(Ey, Ey.current), p(t2, t);
              }
              function or(e) {
                f(t2), f(Ey), e2 === e && (e2 = null);
              }
              function sr(e) {
                for (var t = e; t !== null; ) {
                  if (t.tag === 13) {
                    var n = t.memoizedState;
                    if (n !== null && ((n = n.dehydrated) === null || xg(n) || Sg(n))) return t;
                  } else if (t.tag === 19 && t.memoizedProps.revealOrder !== `independent`) {
                    if (t.flags & 128) return t;
                  } else if (t.child !== null) {
                    (t.child.return = t), (t = t.child);
                    continue;
                  }
                  if (t === e) break;
                  for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e) return null;
                    t = t.return;
                  }
                  (t.sibling.return = t.return), (t = t.sibling);
                }
                return null;
              }
              function M() {
                throw Error(r(321));
              }
              function cr(e, t) {
                if (t === null) return !1;
                for (var n = 0; n < t.length && n < e.length; n++) if (!y0(e[n], t[n])) return !1;
                return !0;
              }
              function lr(e, t, n, r, i, a) {
                return (
                  (n2 = a),
                  (K = t),
                  (t.memoizedState = null),
                  (t.updateQueue = null),
                  (t.lanes = 0),
                  (W.H = e === null || e.memoizedState === null ? f2 : p2),
                  (o2 = !1),
                  (a = n(r, i)),
                  (o2 = !1),
                  a2 && (a = dr(t, n, r, i)),
                  ur(e),
                  a
                );
              }
              function ur(e) {
                W.H = d2;
                var t = q !== null && q.next !== null;
                if (((n2 = 0), (r2 = q = K = null), (i2 = !1), (c2 = 0), (l2 = null), t)) throw Error(r(300));
                e === null || _2 || ((e = e.dependencies) !== null && at(e) && (_2 = !0));
              }
              function dr(e, t, n, i) {
                K = e;
                var a = 0;
                do {
                  if ((a2 && (l2 = null), (c2 = 0), (a2 = !1), 25 <= a)) throw Error(r(301));
                  if (((a += 1), (r2 = q = null), e.updateQueue != null)) {
                    var o = e.updateQueue;
                    (o.lastEffect = null),
                      (o.events = null),
                      (o.stores = null),
                      o.memoCache != null && (o.memoCache.index = 0);
                  }
                  (W.H = m2), (o = t(n, i));
                } while (a2);
                return o;
              }
              function fr() {
                var e = W.H,
                  t = e.useState()[0];
                return (
                  (t = typeof t.then == `function` ? yr(t) : t),
                  (e = e.useState()[0]),
                  (q === null ? null : q.memoizedState) !== e && (K.flags |= 1024),
                  t
                );
              }
              function pr() {
                var e = s2 !== 0;
                return (s2 = 0), e;
              }
              function mr(e, t, n) {
                (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
              }
              function hr(e) {
                if (i2) {
                  for (e = e.memoizedState; e !== null; ) {
                    var t = e.queue;
                    t !== null && (t.pending = null), (e = e.next);
                  }
                  i2 = !1;
                }
                (n2 = 0), (r2 = q = K = null), (a2 = !1), (c2 = s2 = 0), (l2 = null);
              }
              function gr() {
                var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
                return r2 === null ? (K.memoizedState = r2 = e) : (r2 = r2.next = e), r2;
              }
              function _r() {
                if (q === null) {
                  var e = K.alternate;
                  e = e === null ? null : e.memoizedState;
                } else e = q.next;
                var t = r2 === null ? K.memoizedState : r2.next;
                if (t !== null) (r2 = t), (q = e);
                else {
                  if (e === null) throw K.alternate === null ? Error(r(467)) : Error(r(310));
                  (q = e),
                    (e = {
                      memoizedState: q.memoizedState,
                      baseState: q.baseState,
                      baseQueue: q.baseQueue,
                      queue: q.queue,
                      next: null,
                    }),
                    r2 === null ? (K.memoizedState = r2 = e) : (r2 = r2.next = e);
                }
                return r2;
              }
              function vr() {
                return { lastEffect: null, events: null, stores: null, memoCache: null };
              }
              function yr(e) {
                var t = c2;
                return (
                  (c2 += 1),
                  l2 === null && (l2 = []),
                  (e = tn(l2, e, t)),
                  (t = K),
                  (r2 === null ? t.memoizedState : r2.next) === null &&
                    ((t = t.alternate), (W.H = t === null || t.memoizedState === null ? f2 : p2)),
                  e
                );
              }
              function br(e) {
                if (typeof e == `object` && e) {
                  if (typeof e.then == `function`) return yr(e);
                  if (e.$$typeof === lp) return;
                  if (e.$$typeof === Ef) return ot(e);
                }
                throw Error(r(438, String(e)));
              }
              function xr(e) {
                var t = null,
                  n = K.updateQueue;
                if ((n !== null && (t = n.memoCache), t == null)) {
                  var r = K.alternate;
                  r !== null &&
                    (r = r.updateQueue) !== null &&
                    (r = r.memoCache) != null &&
                    (t = {
                      data: r.data.map(function (e) {
                        return e.slice();
                      }),
                      index: 0,
                    });
                }
                if (
                  ((t ??= { data: [], index: 0 }),
                  n === null && ((n = vr()), (K.updateQueue = n)),
                  (n.memoCache = t),
                  (n = t.data[t.index]) === void 0)
                )
                  for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = sp;
                return t.index++, n;
              }
              function Sr(e, t) {
                return typeof t == `function` ? t(e) : t;
              }
              function Cr(e) {
                return wr(_r(), q, e);
              }
              function wr(e, t, n) {
                var i = e.queue;
                if (i === null) throw Error(r(311));
                i.lastRenderedReducer = n;
                var a = e.baseQueue,
                  o = i.pending;
                if (o !== null) {
                  if (a !== null) {
                    var s = a.next;
                    (a.next = o.next), (o.next = s);
                  }
                  (t.baseQueue = a = o), (i.pending = null);
                }
                if (((o = e.baseState), a === null)) e.memoizedState = o;
                else {
                  t = a.next;
                  var c = (s = null),
                    l = null,
                    u = t,
                    d = !1;
                  do {
                    var f = u.lane & -536870913;
                    if (f === u.lane ? (n2 & f) === f : (Q & f) === f) {
                      var p = u.revertLane;
                      if (p === 0)
                        l !== null &&
                          (l = l.next =
                            {
                              lane: 0,
                              revertLane: 0,
                              gesture: null,
                              action: u.action,
                              hasEagerState: u.hasEagerState,
                              eagerState: u.eagerState,
                              next: null,
                            }),
                          f === oy && (d = !0);
                      else if ((n2 & p) === p) {
                        (u = u.next), p === oy && (d = !0);
                        continue;
                      } else
                        (f = {
                          lane: 0,
                          revertLane: u.revertLane,
                          gesture: null,
                          action: u.action,
                          hasEagerState: u.hasEagerState,
                          eagerState: u.eagerState,
                          next: null,
                        }),
                          l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                          (K.lanes |= p),
                          (w4 |= p);
                      (f = u.action), o2 && n(o, f), (o = u.hasEagerState ? u.eagerState : n(o, f));
                    } else
                      (p = {
                        lane: f,
                        revertLane: u.revertLane,
                        gesture: u.gesture,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null,
                      }),
                        l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
                        (K.lanes |= f),
                        (w4 |= f);
                    u = u.next;
                  } while (u !== null && u !== t);
                  if (
                    (l === null ? (s = o) : (l.next = c),
                    !y0(o, e.memoizedState) && ((_2 = !0), d && (n = sy) !== null))
                  )
                    throw n;
                  (e.memoizedState = o), (e.baseState = s), (e.baseQueue = l), (i.lastRenderedState = o);
                }
                return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
              }
              function Tr(e) {
                var t = _r(),
                  n = t.queue;
                if (n === null) throw Error(r(311));
                n.lastRenderedReducer = e;
                var i = n.dispatch,
                  a = n.pending,
                  o = t.memoizedState;
                if (a !== null) {
                  n.pending = null;
                  var s = (a = a.next);
                  do (o = e(o, s.action)), (s = s.next);
                  while (s !== a);
                  y0(o, t.memoizedState) || (_2 = !0),
                    (t.memoizedState = o),
                    t.baseQueue === null && (t.baseState = o),
                    (n.lastRenderedState = o);
                }
                return [o, i];
              }
              function Er(e, t, n) {
                var i = K,
                  a = _r(),
                  o = G;
                if (o) {
                  if (n === void 0) throw Error(r(407));
                  n = n();
                } else n = t();
                var s = !y0((q || a).memoizedState, n);
                if (
                  (s && ((a.memoizedState = n), (_2 = !0)),
                  (a = a.queue),
                  Ci(ni.bind(null, i, a, e), [e]),
                  (e = a.getSnapshot !== t || s || (r2 !== null && !!(r2.memoizedState.tag & 1))),
                  N(e ? 9 : 8, { destroy: void 0 }, ti.bind(null, i, a, n, t), null),
                  e)
                ) {
                  if (((i.flags |= 2048), X === null)) throw Error(r(349));
                  o || n2 & 127 || ei(i, t, n);
                }
                return n;
              }
              function ei(e, t, n) {
                (e.flags |= 16384),
                  (e = { getSnapshot: t, value: n }),
                  (t = K.updateQueue) === null
                    ? ((t = vr()), (K.updateQueue = t), (t.stores = [e]))
                    : (n = t.stores) === null
                      ? (t.stores = [e])
                      : n.push(e);
              }
              function ti(e, t, n, r) {
                (t.value = n), (t.getSnapshot = r), ri(t) && ii(e);
              }
              function ni(e, t, n) {
                return n(function () {
                  ri(t) && ii(e);
                });
              }
              function ri(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                  var n = t();
                  return !y0(e, n);
                } catch {
                  return !0;
                }
              }
              function ii(e) {
                var t = A(e, 2);
                t !== null && hu(t, e, 2);
              }
              function ai(e) {
                var t = gr();
                if (typeof e == `function`) {
                  var n = e;
                  if (((e = n()), o2)) {
                    oe(!0);
                    try {
                      n();
                    } finally {
                      oe(!1);
                    }
                  }
                }
                return (
                  (t.memoizedState = t.baseState = e),
                  (t.queue = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Sr,
                    lastRenderedState: e,
                  }),
                  t
                );
              }
              function oi(e, t, n, r) {
                return (e.baseState = n), wr(e, q, typeof r == `function` ? r : Sr);
              }
              function si(e, t, n, i, a) {
                if (va(e)) throw Error(r(485));
                if ((e = t.action) !== null) {
                  var o = {
                    payload: a,
                    action: e,
                    next: null,
                    isTransition: !0,
                    status: `pending`,
                    value: null,
                    reason: null,
                    listeners: [],
                    then: function (e) {
                      o.listeners.push(e);
                    },
                  };
                  W.T === null ? (o.isTransition = !1) : n(!0),
                    i(o),
                    (n = t.pending) === null
                      ? ((o.next = t.pending = o), ci(t, o))
                      : ((o.next = n.next), (t.pending = n.next = o));
                }
              }
              function ci(e, t) {
                var n = t.action,
                  r = t.payload,
                  i = e.state;
                if (t.isTransition) {
                  var a = W.T,
                    o = {};
                  (o.types = a === null ? null : a.types), (W.T = o);
                  try {
                    var s = n(i, r),
                      c = W.S;
                    c !== null && c(o, s), li(e, t, s);
                  } catch (n) {
                    di(e, t, n);
                  } finally {
                    a !== null && o.types !== null && (a.types = o.types), (W.T = a);
                  }
                } else
                  try {
                    (a = n(i, r)), li(e, t, a);
                  } catch (n) {
                    di(e, t, n);
                  }
              }
              function li(e, t, n) {
                typeof n == `object` && n && typeof n.then == `function`
                  ? n.then(
                      function (n) {
                        ui(e, t, n);
                      },
                      function (n) {
                        return di(e, t, n);
                      },
                    )
                  : ui(e, t, n);
              }
              function ui(e, t, n) {
                (t.status = `fulfilled`),
                  (t.value = n),
                  fi(t),
                  (e.state = n),
                  (t = e.pending) !== null &&
                    ((n = t.next) === t ? (e.pending = null) : ((n = n.next), (t.next = n), ci(e, n)));
              }
              function di(e, t, n) {
                var r = e.pending;
                if (((e.pending = null), r !== null)) {
                  r = r.next;
                  do (t.status = `rejected`), (t.reason = n), fi(t), (t = t.next);
                  while (t !== r);
                }
                e.action = null;
              }
              function fi(e) {
                e = e.listeners;
                for (var t = 0; t < e.length; t++) (0, e[t])();
              }
              function pi(e, t) {
                return t;
              }
              function mi(e, t) {
                if (G) {
                  var n = X.formState;
                  if (n !== null) {
                    e: {
                      var r = K;
                      if (G) {
                        if (pv) {
                          var i = Tg(pv, hv);
                          if (i) {
                            (pv = e_(i)), (r = Eg(i));
                            break e;
                          }
                        }
                        be(r);
                      }
                      r = !1;
                    }
                    r && (t = n[0]);
                  }
                }
                (n = gr()),
                  (n.memoizedState = n.baseState = t),
                  (r = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: pi,
                    lastRenderedState: t,
                  }),
                  (n.queue = r),
                  (n = ha.bind(null, K, r)),
                  (r.dispatch = n),
                  (r = ai(!1));
                var a = _a.bind(null, K, !1, r.queue);
                return (
                  (r = gr()),
                  (i = { state: t, dispatch: null, action: e, pending: null }),
                  (r.queue = i),
                  (n = si.bind(null, K, i, a, n)),
                  (i.dispatch = n),
                  (r.memoizedState = e),
                  [t, n, !1]
                );
              }
              function hi(e) {
                return gi(_r(), q, e);
              }
              function gi(e, t, n) {
                if (
                  ((t = wr(e, t, pi)[0]),
                  (e = Cr(Sr)[0]),
                  typeof t == `object` && t && typeof t.then == `function`)
                )
                  try {
                    var r = yr(t);
                  } catch (e) {
                    throw e === uy ? fy : e;
                  }
                else r = t;
                t = _r();
                var i = t.queue,
                  a = i.dispatch;
                return (
                  n !== t.memoizedState &&
                    ((K.flags |= 2048), N(9, { destroy: void 0 }, _i.bind(null, i, n), null)),
                  [r, a, e]
                );
              }
              function _i(e, t) {
                e.action = t;
              }
              function vi(e) {
                var t = _r(),
                  n = q;
                if (n !== null) return gi(t, n, e);
                _r(), (t = t.memoizedState), (n = _r());
                var r = n.queue.dispatch;
                return (n.memoizedState = e), [t, r, !1];
              }
              function N(e, t, n, r) {
                return (
                  (e = { tag: e, create: n, deps: r, inst: t, next: null }),
                  (t = K.updateQueue) === null && ((t = vr()), (K.updateQueue = t)),
                  (n = t.lastEffect) === null
                    ? (t.lastEffect = e.next = e)
                    : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
                  e
                );
              }
              function yi() {
                return _r().memoizedState;
              }
              function bi(e, t, n, r) {
                var i = gr();
                (K.flags |= e), (i.memoizedState = N(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r));
              }
              function xi(e, t, n, r) {
                var i = _r();
                r = r === void 0 ? null : r;
                var a = i.memoizedState.inst;
                q !== null && r !== null && cr(r, q.memoizedState.deps)
                  ? (i.memoizedState = N(t, a, n, r))
                  : ((K.flags |= e), (i.memoizedState = N(1 | t, a, n, r)));
              }
              function Si(e, t) {
                bi(8390656, 8, e, t);
              }
              function Ci(e, t) {
                xi(2048, 8, e, t);
              }
              function wi(e) {
                K.flags |= 4;
                var t = K.updateQueue;
                if (t === null) (t = vr()), (K.updateQueue = t), (t.events = [e]);
                else {
                  var n = t.events;
                  n === null ? (t.events = [e]) : n.push(e);
                }
              }
              function Ti(e) {
                var t = _r().memoizedState;
                return (
                  wi({ ref: t, nextImpl: e }),
                  function () {
                    if (Y & 2) throw Error(r(440));
                    return t.impl.apply(void 0, arguments);
                  }
                );
              }
              function Ei(e, t) {
                return xi(4, 2, e, t);
              }
              function ea(e, t) {
                return xi(4, 4, e, t);
              }
              function ta(e, t) {
                if (typeof t == `function`) {
                  e = e();
                  var n = t(e);
                  return function () {
                    typeof n == `function` ? n() : t(null);
                  };
                }
                if (t != null)
                  return (
                    (e = e()),
                    (t.current = e),
                    function () {
                      t.current = null;
                    }
                  );
              }
              function na(e, t, n) {
                (n = n == null ? null : n.concat([e])), xi(4, 4, ta.bind(null, t, e), n);
              }
              function ra() {}
              function ia(e, t) {
                var n = _r();
                t = t === void 0 ? null : t;
                var r = n.memoizedState;
                return t !== null && cr(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
              }
              function aa(e, t) {
                var n = _r();
                t = t === void 0 ? null : t;
                var r = n.memoizedState;
                if (t !== null && cr(t, r[1])) return r[0];
                if (((r = e()), o2)) {
                  oe(!0);
                  try {
                    e();
                  } finally {
                    oe(!1);
                  }
                }
                return (n.memoizedState = [r, t]), r;
              }
              function oa(e, t, n) {
                return n === void 0 || (n2 & 0x40000000 && !(Q & 261930))
                  ? (e.memoizedState = t)
                  : ((e.memoizedState = n), (e = pu()), (K.lanes |= e), (w4 |= e), n);
              }
              function sa(e, t, n, r) {
                return y0(n, t)
                  ? n
                  : wy.current === null
                    ? !(n2 & 106) || (n2 & 0x40000000 && !(Q & 261930))
                      ? ((_2 = !0), (e.memoizedState = n))
                      : ((e = pu()), (K.lanes |= e), (w4 |= e), t)
                    : ((e = oa(e, n, r)), y0(e, t) || (_2 = !0), e);
              }
              function ca(e, t, n, r, i) {
                var a = um();
                lm(a !== 0 && 8 > a ? a : 8);
                var o = W.T,
                  s = {};
                (s.types = o === null ? null : o.types), (W.T = s), _a(e, !1, t, n);
                try {
                  var c = i(),
                    l = W.S;
                  l !== null && l(s, c),
                    typeof c == `object` && c && typeof c.then == `function`
                      ? ga(e, t, St(c, r), V(e))
                      : ga(e, t, r, V(e));
                } catch (n) {
                  ga(e, t, { then: function () {}, status: `rejected`, reason: n }, V());
                } finally {
                  lm(a), o !== null && s.types !== null && (o.types = s.types), (W.T = o);
                }
              }
              function la(e) {
                var t = e.memoizedState;
                if (t !== null) return t;
                t = {
                  memoizedState: Sm,
                  baseState: Sm,
                  baseQueue: null,
                  queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Sr,
                    lastRenderedState: Sm,
                  },
                  next: null,
                };
                var n = {};
                return (
                  (t.next = {
                    memoizedState: n,
                    baseState: n,
                    baseQueue: null,
                    queue: {
                      pending: null,
                      lanes: 0,
                      dispatch: null,
                      lastRenderedReducer: Sr,
                      lastRenderedState: n,
                    },
                    next: null,
                  }),
                  (e.memoizedState = t),
                  (e = e.alternate) !== null && (e.memoizedState = t),
                  t
                );
              }
              function ua() {
                return ot(Cm);
              }
              function da() {
                return _r().memoizedState;
              }
              function fa() {
                return _r().memoizedState;
              }
              function pa(e) {
                for (var t = e.return; t !== null; ) {
                  switch (t.tag) {
                    case 24:
                    case 3:
                      var n = V();
                      e = hn(n);
                      var r = gn(t, e, n);
                      r !== null && (hu(r, t, n), _n(r, t, n)), (t = { cache: lt() }), (e.payload = t);
                      return;
                  }
                  t = t.return;
                }
              }
              function ma(e, t, n) {
                var r = V();
                (n = {
                  lane: r,
                  revertLane: 0,
                  gesture: null,
                  action: n,
                  hasEagerState: !1,
                  eagerState: null,
                  next: null,
                }),
                  va(e) ? ya(t, n) : (n = un(e, t, n, r)) !== null && (hu(n, e, r), ba(n, t, r));
              }
              function ha(e, t, n) {
                ga(e, t, n, V());
              }
              function ga(e, t, n, r) {
                var i = {
                  lane: r,
                  revertLane: 0,
                  gesture: null,
                  action: n,
                  hasEagerState: !1,
                  eagerState: null,
                  next: null,
                };
                if (va(e)) ya(t, i);
                else {
                  var a = e.alternate;
                  if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null)
                    try {
                      var o = t.lastRenderedState,
                        s = a(o, n);
                      if (((i.hasEagerState = !0), (i.eagerState = s), y0(s, o)))
                        return k(e, t, i, 0), X === null && ln(), !1;
                    } catch {}
                  if ((n = un(e, t, i, r)) !== null) return hu(n, e, r), ba(n, t, r), !0;
                }
                return !1;
              }
              function _a(e, t, n, i) {
                if (
                  ((i = {
                    lane: 2,
                    revertLane: yt(),
                    gesture: null,
                    action: i,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null,
                  }),
                  va(e))
                ) {
                  if (t) throw Error(r(479));
                } else (t = un(e, n, i, 2)) !== null && hu(t, e, 2);
              }
              function va(e) {
                var t = e.alternate;
                return e === K || (t !== null && t === K);
              }
              function ya(e, t) {
                a2 = i2 = !0;
                var n = e.pending;
                n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t);
              }
              function ba(e, t, n) {
                if (n & 4194048) {
                  var r = t.lanes;
                  (r &= e.pendingLanes), (n |= r), (t.lanes = n), ne(e, n);
                }
              }
              function xa(e, t, n, r) {
                (t = e.memoizedState),
                  (n = n(r, t)),
                  (n = n == null ? t : vf({}, t, n)),
                  (e.memoizedState = n),
                  e.lanes === 0 && (e.updateQueue.baseState = n);
              }
              function Sa(e, t, n, r, i, a, o) {
                return typeof (e = e.stateNode).shouldComponentUpdate == `function`
                  ? e.shouldComponentUpdate(r, a, o)
                  : t.prototype && t.prototype.isPureReactComponent
                    ? !Et(n, r) || !Et(i, a)
                    : !0;
              }
              function Ca(e, t, n, r) {
                (e = t.state),
                  typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r),
                  typeof t.UNSAFE_componentWillReceiveProps == `function` &&
                    t.UNSAFE_componentWillReceiveProps(n, r),
                  t.state !== e && h2.enqueueReplaceState(t, t.state, null);
              }
              function wa(e, t) {
                var n = t;
                if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
                if ((e = e.defaultProps))
                  for (var i in (n === t && (n = vf({}, n)), e)) n[i] === void 0 && (n[i] = e[i]);
                return n;
              }
              function Ta(e, t) {
                try {
                  (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
                } catch (e) {
                  setTimeout(function () {
                    throw e;
                  });
                }
              }
              function Ea(e, t, n) {
                try {
                  (0, e.onCaughtError)(n.value, {
                    componentStack: n.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null,
                  });
                } catch (e) {
                  setTimeout(function () {
                    throw e;
                  });
                }
              }
              function eo(e, t, n) {
                return (
                  (n = hn(n)),
                  (n.tag = 3),
                  (n.payload = { element: null }),
                  (n.callback = function () {
                    Ta(e, t);
                  }),
                  n
                );
              }
              function to(e) {
                return (e = hn(e)), (e.tag = 3), e;
              }
              function no(e, t, n, r) {
                var i = n.type.getDerivedStateFromError;
                if (typeof i == `function`) {
                  var a = r.value;
                  (e.payload = function () {
                    return i(a);
                  }),
                    (e.callback = function () {
                      Ea(t, n, r);
                    });
                }
                var o = n.stateNode;
                o !== null &&
                  typeof o.componentDidCatch == `function` &&
                  (e.callback = function () {
                    Ea(t, n, r),
                      typeof i != `function` && (l3 === null ? (l3 = new Set([this])) : l3.add(this));
                    var e = r.stack;
                    this.componentDidCatch(r.value, { componentStack: e === null ? `` : e });
                  });
              }
              function ro(e, t, n, i, a) {
                if (((n.flags |= 32768), typeof i == `object` && i && typeof i.then == `function`)) {
                  if (((t = n.alternate) !== null && it(t, n, a, !0), (n = Ey.current) !== null)) {
                    switch (n.tag) {
                      case 31:
                      case 13:
                      case 19:
                        return (
                          e2 === null ? ed() : n.alternate === null && C4 === 0 && (C4 = 3),
                          (n.flags &= -257),
                          (n.flags |= 65536),
                          (n.lanes = a),
                          i === py
                            ? (n.flags |= 16384)
                            : ((t = n.updateQueue) === null ? (n.updateQueue = new Set([i])) : t.add(i),
                              xd(e, i, a)),
                          !1
                        );
                      case 22:
                        return (
                          (n.flags |= 65536),
                          i === py
                            ? (n.flags |= 16384)
                            : ((t = n.updateQueue) === null
                                ? ((t = {
                                    transitions: null,
                                    markerInstances: null,
                                    retryQueue: new Set([i]),
                                  }),
                                  (n.updateQueue = t))
                                : (n = t.retryQueue) === null
                                  ? (t.retryQueue = new Set([i]))
                                  : n.add(i),
                              xd(e, i, a)),
                          !1
                        );
                    }
                    throw Error(r(435, n.tag));
                  }
                  return xd(e, i, a), ed(), !1;
                }
                if (G)
                  return (
                    (t = Ey.current) === null
                      ? (i !== gv && ((t = Error(r(423), { cause: i })), Ee(w(t, n))),
                        (e = e.current.alternate),
                        (e.flags |= 65536),
                        (a &= -a),
                        (e.lanes |= a),
                        (i = w(i, n)),
                        (a = eo(e.stateNode, i, a)),
                        j(e, a),
                        C4 !== 4 && (C4 = 2))
                      : (!(t.flags & 65536) && (t.flags |= 256),
                        (t.flags |= 65536),
                        (t.lanes = a),
                        i !== gv && ((e = Error(r(422), { cause: i })), Ee(w(e, n)))),
                    !1
                  );
                var o = Error(r(520), { cause: i });
                if (((o = w(o, n)), n3 === null ? (n3 = [o]) : n3.push(o), C4 !== 4 && (C4 = 2), t === null))
                  return !0;
                (i = w(i, n)), (n = t);
                do {
                  switch (n.tag) {
                    case 3:
                      return (
                        (n.flags |= 65536),
                        (e = a & -a),
                        (n.lanes |= e),
                        (e = eo(n.stateNode, i, e)),
                        j(n, e),
                        !1
                      );
                    case 1:
                      if (
                        ((t = n.type),
                        (o = n.stateNode),
                        !(n.flags & 128) &&
                          (typeof t.getDerivedStateFromError == `function` ||
                            (o !== null &&
                              typeof o.componentDidCatch == `function` &&
                              (l3 === null || !l3.has(o)))))
                      )
                        return (
                          (n.flags |= 65536),
                          (a &= -a),
                          (n.lanes |= a),
                          (a = to(a)),
                          no(a, e, n, i),
                          j(n, a),
                          !1
                        );
                      break;
                    case 22:
                      if (n.memoizedState !== null) return (n.flags |= 65536), !1;
                  }
                  n = n.return;
                } while (n !== null);
                return !1;
              }
              function io(e, t, n, r) {
                t.child = e === null ? vy(t, null, n, r) : _y(t, e.child, n, r);
              }
              function ao(e, t, n, r, i) {
                n = n.render;
                var a = t.ref;
                if (`ref` in r) {
                  var o = {};
                  for (var s in r) s !== `ref` && (o[s] = r[s]);
                } else o = r;
                return (
                  E(t),
                  (r = lr(e, t, n, o, a, i)),
                  (s = pr()),
                  e !== null && !_2
                    ? (mr(e, t, i), L(e, t, i))
                    : (G && s && me(t), (t.flags |= 1), io(e, t, r, i), t.child)
                );
              }
              function oo(e, t, n, r, i) {
                if (e === null) {
                  var a = n.type;
                  return typeof a == `function` && !ef(a) && a.defaultProps === void 0 && n.compare === null
                    ? ((t.tag = 15), (t.type = a), so(e, t, a, r, i))
                    : ((e = rf(n.type, null, r, t, t.mode, i)),
                      (e.ref = t.ref),
                      (e.return = t),
                      (t.child = e));
                }
                if (((a = e.child), !R(e, i))) {
                  var o = a.memoizedProps;
                  if (((n = n.compare), (n = n === null ? Et : n), n(o, r) && e.ref === t.ref))
                    return L(e, t, i);
                }
                return (t.flags |= 1), (e = tf(a, r)), (e.ref = t.ref), (e.return = t), (t.child = e);
              }
              function so(e, t, n, r, i) {
                if (e !== null) {
                  var a = e.memoizedProps;
                  if (Et(a, r) && e.ref === t.ref) {
                    if (((_2 = !1), (t.pendingProps = r = a), R(e, i))) e.flags & 131072 && (_2 = !0);
                    else return (t.lanes = e.lanes), L(e, t, i);
                  }
                }
                return go(e, t, n, r, i);
              }
              function co(e, t, n, r) {
                var i = r.children,
                  a = e === null ? null : e.memoizedState;
                if (
                  (e === null &&
                    t.stateNode === null &&
                    (t.stateNode = {
                      _visibility: 1,
                      _pendingMarkers: null,
                      _retryCache: null,
                      _transitions: null,
                    }),
                  r.mode === `hidden`)
                ) {
                  if (t.flags & 128) {
                    if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
                      for (r = t.child = e.child, i = 0; r !== null; )
                        (i = i | r.lanes | r.childLanes), (r = r.sibling);
                      r = i & ~a;
                    } else (r = 0), (t.child = null);
                    return uo(e, t, a, n, r);
                  }
                  if (n & 536870912)
                    (t.memoizedState = { baseLanes: 0, cachePool: null }),
                      e !== null && wt(t, a === null ? null : a.cachePool),
                      a === null ? Cn() : Sn(t, a),
                      tr(t);
                  else return (r = t.lanes = 536870912), uo(e, t, a === null ? n : a.baseLanes | n, n, r);
                } else
                  a === null
                    ? (e !== null && wt(t, null), Cn(), nr())
                    : (wt(t, a.cachePool), Sn(t, a), nr(), (t.memoizedState = null));
                return io(e, t, i, n), t.child;
              }
              function lo(e, t) {
                return (
                  (e !== null && e.tag === 22) ||
                    t.stateNode !== null ||
                    (t.stateNode = {
                      _visibility: 1,
                      _pendingMarkers: null,
                      _retryCache: null,
                      _transitions: null,
                    }),
                  t.sibling
                );
              }
              function uo(e, t, n, r, i) {
                var a = Ct();
                return (
                  (a = a === null ? null : { parent: rm ? Cv._currentValue : Cv._currentValue2, pool: a }),
                  (t.memoizedState = { baseLanes: n, cachePool: a }),
                  e !== null && wt(t, null),
                  Cn(),
                  tr(t),
                  e !== null && it(e, t, r, !0),
                  (t.childLanes = i),
                  null
                );
              }
              function fo(e, t) {
                return (
                  (t = wo({ mode: t.mode, children: t.children }, e.mode)),
                  (t.ref = e.ref),
                  (e.child = t),
                  (t.return = e),
                  t
                );
              }
              function po(e, t, n) {
                return (
                  _y(t, e.child, null, n),
                  (e = fo(t, t.pendingProps)),
                  (e.flags |= 2),
                  rr(t),
                  (t.memoizedState = null),
                  e
                );
              }
              function mo(e, t, n) {
                var i = t.pendingProps,
                  a = !!(t.flags & 128);
                if (((t.flags &= -129), e === null)) {
                  if (G) {
                    if (i.mode === `hidden`)
                      return (
                        (e = fo(t, i)),
                        (t.lanes = 536870912),
                        (e.memoizedState = { baseLanes: 0, cachePool: null }),
                        lo(null, e)
                      );
                    if (
                      (er(t),
                      (e = pv)
                        ? (e = l_(e, hv)) !== null &&
                          ((t.memoizedState = {
                            dehydrated: e,
                            treeContext: av === null ? null : { id: ov, overflow: sv },
                            retryLane: 536870912,
                            hydrationErrors: null,
                          }),
                          (n = sf(e)),
                          (n.return = t),
                          (t.child = n),
                          (fv = t),
                          (pv = null))
                        : (e = null),
                      e === null)
                    )
                      throw be(t);
                    return (t.lanes = 536870912), null;
                  }
                  return fo(t, i);
                }
                var o = e.memoizedState;
                if (o !== null) {
                  var s = o.dehydrated;
                  if ((er(t), a)) {
                    if (t.flags & 256) (t.flags &= -257), (t = po(e, t, n));
                    else if (t.memoizedState !== null) (t.child = e.child), (t.flags |= 128), (t = null);
                    else throw Error(r(558));
                  } else if ((_2 || it(e, t, n, !1), (a = (n & e.childLanes) !== 0), _2 || a)) {
                    if (wy.current === null) {
                      if ((i = X) !== null && (s = re(i, n)) !== 0 && s !== o.retryLane)
                        throw ((o.retryLane = s), A(e, s), hu(i, e, s), g2);
                      ed();
                    }
                    t = po(e, t, n);
                  } else
                    (e = o.treeContext),
                      om &&
                        ((pv = i_(s)), (fv = t), (G = !0), (mv = null), (hv = !1), e !== null && ge(t, e)),
                      (t = fo(t, i)),
                      (t.flags |= 0x8001000);
                  return t;
                }
                return (
                  (e = tf(e.child, { mode: i.mode, children: i.children })),
                  (e.ref = t.ref),
                  (t.child = e),
                  (e.return = t),
                  e
                );
              }
              function ho(e, t) {
                var n = t.ref;
                if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
                else {
                  if (typeof n != `function` && typeof n != `object`) throw Error(r(284));
                  (e === null || e.ref !== n) && (t.flags |= 4194816);
                }
              }
              function go(e, t, n, r, i) {
                return (
                  E(t),
                  (n = lr(e, t, n, r, void 0, i)),
                  (r = pr()),
                  e !== null && !_2
                    ? (mr(e, t, i), L(e, t, i))
                    : (G && r && me(t), (t.flags |= 1), io(e, t, n, i), t.child)
                );
              }
              function _o(e, t, n, r, i, a) {
                return (
                  E(t),
                  (t.updateQueue = null),
                  (n = dr(t, r, n, i)),
                  ur(e),
                  (r = pr()),
                  e !== null && !_2
                    ? (mr(e, t, a), L(e, t, a))
                    : (G && r && me(t), (t.flags |= 1), io(e, t, n, a), t.child)
                );
              }
              function vo(e, t, n, r, i) {
                if ((E(t), t.stateNode === null)) {
                  var a = T1,
                    o = n.contextType;
                  typeof o == `object` && o && (a = ot(o)),
                    (a = new n(r, a)),
                    (t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null),
                    (a.updater = h2),
                    (t.stateNode = a),
                    (a._reactInternals = t),
                    (a = t.stateNode),
                    (a.props = r),
                    (a.state = t.memoizedState),
                    (a.refs = {}),
                    pn(t),
                    (o = n.contextType),
                    (a.context = typeof o == `object` && o ? ot(o) : T1),
                    (a.state = t.memoizedState),
                    typeof (o = n.getDerivedStateFromProps) == `function` &&
                      (xa(t, n, o, r), (a.state = t.memoizedState)),
                    typeof n.getDerivedStateFromProps == `function` ||
                      typeof a.getSnapshotBeforeUpdate == `function` ||
                      (typeof a.UNSAFE_componentWillMount != `function` &&
                        typeof a.componentWillMount != `function`) ||
                      ((o = a.state),
                      typeof a.componentWillMount == `function` && a.componentWillMount(),
                      typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(),
                      o !== a.state && h2.enqueueReplaceState(a, a.state, null),
                      yn(t, r, a, i),
                      vn(),
                      (a.state = t.memoizedState)),
                    typeof a.componentDidMount == `function` && (t.flags |= 4194308),
                    (r = !0);
                } else if (e === null) {
                  a = t.stateNode;
                  var s = t.memoizedProps,
                    c = wa(n, s);
                  a.props = c;
                  var l = a.context,
                    u = n.contextType;
                  (o = T1), typeof u == `object` && u && (o = ot(u));
                  var d = n.getDerivedStateFromProps;
                  (u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`),
                    (s = t.pendingProps !== s),
                    u ||
                      (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                        typeof a.componentWillReceiveProps != `function`) ||
                      ((s || l !== o) && Ca(t, a, r, o)),
                    (Sy = !1);
                  var f = t.memoizedState;
                  (a.state = f),
                    yn(t, r, a, i),
                    vn(),
                    (l = t.memoizedState),
                    s || f !== l || Sy
                      ? (typeof d == `function` && (xa(t, n, d, r), (l = t.memoizedState)),
                        (c = Sy || Sa(t, n, c, r, f, l, o))
                          ? (u ||
                              (typeof a.UNSAFE_componentWillMount != `function` &&
                                typeof a.componentWillMount != `function`) ||
                              (typeof a.componentWillMount == `function` && a.componentWillMount(),
                              typeof a.UNSAFE_componentWillMount == `function` &&
                                a.UNSAFE_componentWillMount()),
                            typeof a.componentDidMount == `function` && (t.flags |= 4194308))
                          : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
                            (t.memoizedProps = r),
                            (t.memoizedState = l)),
                        (a.props = r),
                        (a.state = l),
                        (a.context = o),
                        (r = c))
                      : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), (r = !1));
                } else {
                  (a = t.stateNode),
                    mn(e, t),
                    (o = t.memoizedProps),
                    (u = wa(n, o)),
                    (a.props = u),
                    (d = t.pendingProps),
                    (f = a.context),
                    (l = n.contextType),
                    (c = T1),
                    typeof l == `object` && l && (c = ot(l)),
                    (s = n.getDerivedStateFromProps),
                    (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) ||
                      (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                        typeof a.componentWillReceiveProps != `function`) ||
                      ((o !== d || f !== c) && Ca(t, a, r, c)),
                    (Sy = !1),
                    (f = t.memoizedState),
                    (a.state = f),
                    yn(t, r, a, i),
                    vn();
                  var p = t.memoizedState;
                  o !== d || f !== p || Sy || (e !== null && e.dependencies !== null && at(e.dependencies))
                    ? (typeof s == `function` && (xa(t, n, s, r), (p = t.memoizedState)),
                      (u =
                        Sy ||
                        Sa(t, n, u, r, f, p, c) ||
                        (e !== null && e.dependencies !== null && at(e.dependencies)))
                        ? (l ||
                            (typeof a.UNSAFE_componentWillUpdate != `function` &&
                              typeof a.componentWillUpdate != `function`) ||
                            (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c),
                            typeof a.UNSAFE_componentWillUpdate == `function` &&
                              a.UNSAFE_componentWillUpdate(r, p, c)),
                          typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                          typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024))
                        : (typeof a.componentDidUpdate != `function` ||
                            (o === e.memoizedProps && f === e.memoizedState) ||
                            (t.flags |= 4),
                          typeof a.getSnapshotBeforeUpdate != `function` ||
                            (o === e.memoizedProps && f === e.memoizedState) ||
                            (t.flags |= 1024),
                          (t.memoizedProps = r),
                          (t.memoizedState = p)),
                      (a.props = r),
                      (a.state = p),
                      (a.context = c),
                      (r = u))
                    : (typeof a.componentDidUpdate != `function` ||
                        (o === e.memoizedProps && f === e.memoizedState) ||
                        (t.flags |= 4),
                      typeof a.getSnapshotBeforeUpdate != `function` ||
                        (o === e.memoizedProps && f === e.memoizedState) ||
                        (t.flags |= 1024),
                      (r = !1));
                }
                return (
                  (a = r),
                  ho(e, t),
                  (r = !!(t.flags & 128)),
                  a || r
                    ? ((a = t.stateNode),
                      (n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render()),
                      (t.flags |= 1),
                      e !== null && r
                        ? ((t.child = _y(t, e.child, null, i)), (t.child = _y(t, null, n, i)))
                        : io(e, t, n, i),
                      (t.memoizedState = a.state),
                      (e = t.child))
                    : (e = L(e, t, i)),
                  e
                );
              }
              function yo(e, t, n, r) {
                return we(), (t.flags |= 256), io(e, t, n, r), t.child;
              }
              function bo(e) {
                return { baseLanes: e, cachePool: Tt() };
              }
              function xo(e, t, n) {
                return (e = e === null ? 0 : e.childLanes & ~n), t && (e |= e3), e;
              }
              function So(e, t, n) {
                var r = t.pendingProps,
                  i = !1,
                  a = !!(t.flags & 128),
                  o;
                if (
                  ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(t2.current & 2)),
                  o && ((i = !0), (t.flags &= -129)),
                  (o = !!(t.flags & 32)),
                  (t.flags &= -33),
                  e === null)
                ) {
                  if (G) {
                    if (
                      (i ? En(t) : nr(),
                      (e = pv)
                        ? (e = u_(e, hv)) !== null &&
                          ((t.memoizedState = {
                            dehydrated: e,
                            treeContext: av === null ? null : { id: ov, overflow: sv },
                            retryLane: 536870912,
                            hydrationErrors: null,
                          }),
                          (n = sf(e)),
                          (n.return = t),
                          (t.child = n),
                          (fv = t),
                          (pv = null))
                        : (e = null),
                      e === null)
                    )
                      throw be(t);
                    return (t.lanes = Sg(e) ? 32 : 536870912), null;
                  }
                  return (
                    (a = r.children),
                    (r = r.fallback),
                    i
                      ? (nr(),
                        (i = t.mode),
                        (a = wo({ mode: `hidden`, children: a }, i)),
                        (r = af(r, i, n, null)),
                        (a.return = t),
                        (r.return = t),
                        (a.sibling = r),
                        (t.child = a),
                        (r = t.child),
                        (r.memoizedState = bo(n)),
                        (r.childLanes = xo(e, o, n)),
                        (t.memoizedState = v2),
                        lo(null, r))
                      : (En(t), Co(t, a))
                  );
                }
                var s = e.memoizedState;
                if (s !== null) {
                  var c = s.dehydrated;
                  if (c !== null) return P(e, t, a, o, r, c, s, n);
                }
                return i
                  ? (nr(),
                    (i = r.fallback),
                    (a = t.mode),
                    (s = e.child),
                    (c = s.sibling),
                    (r = tf(s, { mode: `hidden`, children: r.children })),
                    (r.subtreeFlags = s.subtreeFlags & 0x47f00000),
                    c === null ? ((i = af(i, a, n, null)), (i.flags |= 2)) : (i = tf(c, i)),
                    (i.return = t),
                    (r.return = t),
                    (r.sibling = i),
                    (t.child = r),
                    lo(null, r),
                    (r = t.child),
                    (i = e.child.memoizedState) === null
                      ? (i = bo(n))
                      : ((a = i.cachePool) === null
                          ? (a = Tt())
                          : ((s = rm ? Cv._currentValue : Cv._currentValue2),
                            (a = a.parent === s ? a : { parent: s, pool: s })),
                        (i = { baseLanes: i.baseLanes | n, cachePool: a })),
                    (r.memoizedState = i),
                    (r.childLanes = xo(e, o, n)),
                    (t.memoizedState = v2),
                    lo(e.child, r))
                  : (En(t),
                    (n = e.child),
                    (e = n.sibling),
                    (n = tf(n, { mode: `visible`, children: r.children })),
                    (n.return = t),
                    (n.sibling = null),
                    e !== null &&
                      ((o = t.deletions) === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
                    (t.child = n),
                    (t.memoizedState = null),
                    n);
              }
              function Co(e, t) {
                return (t = wo({ mode: `visible`, children: t }, e.mode)), (t.return = e), (e.child = t);
              }
              function wo(e, n) {
                return (e = t(22, e, null, n)), (e.lanes = 0), e;
              }
              function To(e, t, n) {
                return (
                  _y(t, e.child, null, n),
                  (e = Co(t, t.pendingProps.children)),
                  (e.flags |= 2),
                  (t.memoizedState = null),
                  e
                );
              }
              function P(e, t, n, i, a, o, s, c) {
                if (n)
                  return t.flags & 256
                    ? (En(t), (t.flags &= -257), To(e, t, c))
                    : t.memoizedState === null
                      ? (nr(),
                        (o = a.fallback),
                        (s = t.mode),
                        (a = wo({ mode: `visible`, children: a.children }, s)),
                        (o = af(o, s, c, null)),
                        (o.flags |= 2),
                        (a.return = t),
                        (o.return = t),
                        (a.sibling = o),
                        (t.child = a),
                        _y(t, e.child, null, c),
                        (a = t.child),
                        (a.memoizedState = bo(c)),
                        (a.childLanes = xo(e, i, c)),
                        (t.memoizedState = v2),
                        lo(null, a))
                      : (nr(), (t.child = e.child), (t.flags |= 128), null);
                if ((En(t), Sg(o)))
                  return (
                    (i = Cg(o).digest) !== `` &&
                      ((a = Error(r(419))),
                      (a.stack = ``),
                      (a.digest = i),
                      Ee({ value: a, source: null, stack: null })),
                    To(e, t, c)
                  );
                if ((_2 || it(e, t, c, !1), (i = (c & e.childLanes) !== 0), _2 || i)) {
                  if (wy.current !== null) return To(e, t, c);
                  if ((i = X) !== null && (a = re(i, c)) !== 0 && a !== s.retryLane)
                    throw ((s.retryLane = a), A(e, a), hu(i, e, a), g2);
                  return xg(o) || ed(), To(e, t, c);
                }
                return xg(o)
                  ? ((t.flags |= 192), (t.child = e.child), null)
                  : ((e = s.treeContext),
                    om && ((pv = a_(o)), (fv = t), (G = !0), (mv = null), (hv = !1), e !== null && ge(t, e)),
                    (t = Co(t, a.children)),
                    (t.flags |= 0x8001000),
                    t);
              }
              function Eo(e, t, n) {
                e.lanes |= t;
                var r = e.alternate;
                r !== null && (r.lanes |= t), nt(e.return, t, n);
              }
              function es(e) {
                for (var t = null; e !== null; ) {
                  var n = e.alternate;
                  n !== null && sr(n) === null && (t = e), (e = e.sibling);
                }
                return t;
              }
              function ts(e, t, n, r, i, a) {
                var o = e.memoizedState;
                o === null
                  ? (e.memoizedState = {
                      isBackwards: t,
                      rendering: null,
                      renderingStartTime: 0,
                      last: r,
                      tail: n,
                      tailMode: i,
                      treeForkCount: a,
                    })
                  : ((o.isBackwards = t),
                    (o.rendering = null),
                    (o.renderingStartTime = 0),
                    (o.last = r),
                    (o.tail = n),
                    (o.tailMode = i),
                    (o.treeForkCount = a));
              }
              function ns(e) {
                var t = e.child;
                for (e.child = null; t !== null; ) {
                  var n = t.sibling;
                  (t.sibling = e.child), (e.child = t), (t = n);
                }
              }
              function F(e, t, n) {
                var r = t.pendingProps,
                  i = r.revealOrder,
                  a = r.tail;
                r = r.children;
                var o = t2.current;
                if (t.flags & 128) return ar(t, o), null;
                var s = !!(o & 2);
                if (
                  (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
                  ar(t, o),
                  i === `backwards` && e !== null ? (ns(e), io(e, t, r, n), ns(e)) : io(e, t, r, n),
                  (r = G ? nv : 0),
                  !s && e !== null && e.flags & 128)
                )
                  e: for (e = t.child; e !== null; ) {
                    if (e.tag === 13) e.memoizedState !== null && Eo(e, n, t);
                    else if (e.tag === 19) Eo(e, n, t);
                    else if (e.child !== null) {
                      (e.child.return = e), (e = e.child);
                      continue;
                    }
                    if (e === t) break;
                    for (; e.sibling === null; ) {
                      if (e.return === null || e.return === t) break e;
                      e = e.return;
                    }
                    (e.sibling.return = e.return), (e = e.sibling);
                  }
                switch (i) {
                  case `backwards`:
                    (n = es(t.child)) === null
                      ? ((i = t.child), (t.child = null))
                      : ((i = n.sibling), (n.sibling = null), ns(t)),
                      ts(t, !0, i, null, a, r);
                    break;
                  case `unstable_legacy-backwards`:
                    for (n = null, i = t.child, t.child = null; i !== null; ) {
                      if ((e = i.alternate) !== null && sr(e) === null) {
                        t.child = i;
                        break;
                      }
                      (e = i.sibling), (i.sibling = n), (n = i), (i = e);
                    }
                    ts(t, !0, n, null, a, r);
                    break;
                  case `together`:
                    ts(t, !1, null, null, void 0, r);
                    break;
                  case `independent`:
                    t.memoizedState = null;
                    break;
                  default:
                    (n = es(t.child)) === null
                      ? ((i = t.child), (t.child = null))
                      : ((i = n.sibling), (n.sibling = null)),
                      ts(t, !1, i, n, a, r);
                }
                return t.child;
              }
              function I(e, t, n) {
                var r = t.pendingProps;
                return et(t, t.type, r.value), io(e, t, r.children, n), t.child;
              }
              function L(e, t, n) {
                if (
                  (e !== null && (t.dependencies = e.dependencies), (w4 |= t.lanes), (n & t.childLanes) === 0)
                ) {
                  if (e !== null) {
                    if ((it(e, t, n, !1), (n & t.childLanes) === 0)) return null;
                  } else return null;
                }
                if (e !== null && t.child !== e.child) throw Error(r(153));
                if (t.child !== null) {
                  for (
                    e = t.child, n = tf(e, e.pendingProps), t.child = n, n.return = t;
                    e.sibling !== null;

                  )
                    (e = e.sibling), (n = n.sibling = tf(e, e.pendingProps)), (n.return = t);
                  n.sibling = null;
                }
                return t.child;
              }
              function R(e, t) {
                return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && at(e));
              }
              function rs(e, t, n) {
                switch (t.tag) {
                  case 3:
                    T(t, t.stateNode.containerInfo), et(t, Cv, e.memoizedState.cache), we();
                    break;
                  case 27:
                  case 5:
                    ve(t);
                    break;
                  case 4:
                    T(t, t.stateNode.containerInfo);
                    break;
                  case 10:
                    et(t, t.type, t.memoizedProps.value);
                    break;
                  case 31:
                    if (t.memoizedState !== null) return (t.flags |= 128), er(t), null;
                    break;
                  case 13:
                    var r = t.memoizedState;
                    if (r !== null) {
                      if (r.dehydrated !== null) return En(t), (t.flags |= 128), null;
                      r = it(e, t, n, !1);
                      var i = t.child.childLanes;
                      return r || (n & i) !== 0
                        ? So(e, t, n)
                        : (En(t), (e = L(e, t, n)) === null ? null : e.sibling);
                    }
                    En(t);
                    break;
                  case 19:
                    if (t.flags & 128) return F(e, t, n);
                    if (
                      ((i = !!(e.flags & 128)),
                      (r = (n & t.childLanes) !== 0),
                      (r ||= (it(e, t, n, !1), (n & t.childLanes) !== 0)),
                      i)
                    ) {
                      if (r) return F(e, t, n);
                      t.flags |= 128;
                    }
                    if (
                      ((i = t.memoizedState) !== null &&
                        ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
                      ar(t, t2.current),
                      r)
                    )
                      break;
                    return null;
                  case 22:
                    return (t.lanes = 0), co(e, t, n, t.pendingProps);
                  case 24:
                    et(t, Cv, e.memoizedState.cache);
                }
                return L(e, t, n);
              }
              function is(e, t, n) {
                if (e !== null) {
                  if (e.memoizedProps !== t.pendingProps) _2 = !0;
                  else {
                    if (!R(e, n) && !(t.flags & 128)) return (_2 = !1), rs(e, t, n);
                    _2 = !!(e.flags & 131072);
                  }
                } else (_2 = !1), G && t.flags & 1048576 && pe(t, nv, t.index);
                switch (((t.lanes = 0), t.tag)) {
                  case 16:
                    e: {
                      var i = t.pendingProps;
                      if (((e = nn(t.elementType)), (t.type = e), typeof e == `function`))
                        ef(e)
                          ? ((i = wa(e, i)), (t.tag = 1), (t = vo(null, t, e, i, n)))
                          : ((t.tag = 0), (t = go(null, t, e, i, n)));
                      else {
                        if (e != null) {
                          var a = e.$$typeof;
                          if (a === ep) {
                            (t.tag = 11), (t = ao(null, t, e, i, n));
                            break e;
                          }
                          if (a === rp) {
                            (t.tag = 14), (t = oo(null, t, e, i, n));
                            break e;
                          }
                          if (a === Ef) {
                            (t.tag = 10), (t.type = e), (t = I(null, t, n));
                            break e;
                          }
                        }
                        throw ((t = u(e) || e), Error(r(306, t, ``)));
                      }
                    }
                    return t;
                  case 0:
                    return go(e, t, t.type, t.pendingProps, n);
                  case 1:
                    return (i = t.type), (a = wa(i, t.pendingProps)), vo(e, t, i, a, n);
                  case 3:
                    e: {
                      if ((T(t, t.stateNode.containerInfo), e === null)) throw Error(r(387));
                      var o = t.pendingProps;
                      (a = t.memoizedState), (i = a.element), mn(e, t), yn(t, o, null, n);
                      var s = t.memoizedState;
                      if (
                        ((o = s.cache),
                        et(t, Cv, o),
                        o !== a.cache && rt(t, [Cv], n, !0),
                        vn(),
                        (o = s.element),
                        om && a.isDehydrated)
                      ) {
                        if (
                          ((a = { element: o, isDehydrated: !1, cache: s.cache }),
                          (t.updateQueue.baseState = a),
                          (t.memoizedState = a),
                          t.flags & 256)
                        ) {
                          t = yo(e, t, o, n);
                          break e;
                        }
                        if (o !== i) {
                          (i = w(Error(r(424)), t)), Ee(i), (t = yo(e, t, o, n));
                          break e;
                        }
                        for (
                          om &&
                            ((pv = r_(t.stateNode.containerInfo)),
                            (fv = t),
                            (G = !0),
                            (mv = null),
                            (hv = !0)),
                            n = vy(t, null, o, n),
                            t.child = n;
                          n;

                        )
                          (n.flags = (n.flags & -3) | 0x8001000), (n = n.sibling);
                      } else {
                        if ((we(), o === i)) {
                          t = L(e, t, n);
                          break e;
                        }
                        io(e, t, o, n);
                      }
                      t = t.child;
                    }
                    return t;
                  case 26:
                    if (r1)
                      return (
                        ho(e, t),
                        e === null
                          ? (n = o1(t.type, null, t.pendingProps, null))
                            ? (t.memoizedState = n)
                            : G || (t.stateNode = f1(t.type, t.pendingProps, uv.current, t))
                          : (t.memoizedState = o1(t.type, e.memoizedProps, t.pendingProps, e.memoizedState)),
                        null
                      );
                  case 27:
                    if (_1)
                      return (
                        ve(t),
                        e === null &&
                          _1 &&
                          G &&
                          ((i = t.stateNode = v1(t.type, t.pendingProps, uv.current, cv.current, !1)),
                          (fv = t),
                          (hv = !0),
                          (pv = o_(t.type, i, pv))),
                        io(e, t, t.pendingProps.children, n),
                        ho(e, t),
                        e === null && (t.flags |= 4194304),
                        t.child
                      );
                  case 5:
                    return (
                      e === null &&
                        G &&
                        (t1(t.type, t.pendingProps, cv.current),
                        (a = i = pv) &&
                          ((i = s_(i, t.type, t.pendingProps, hv)) === null
                            ? (a = !1)
                            : ((t.stateNode = i), (fv = t), (pv = n_(i)), (hv = !1), (a = !0))),
                        a || be(t)),
                      ve(t),
                      (a = t.type),
                      (o = t.pendingProps),
                      (s = e === null ? null : e.memoizedProps),
                      (i = o.children),
                      Tp(a, o) ? (i = null) : s !== null && Tp(a, s) && (t.flags |= 32),
                      t.memoizedState !== null &&
                        ((a = lr(e, t, fr, null, null, n)),
                        rm ? (Cm._currentValue = a) : (Cm._currentValue2 = a)),
                      ho(e, t),
                      io(e, t, i, n),
                      t.child
                    );
                  case 6:
                    return (
                      e === null &&
                        G &&
                        (n1(t.pendingProps, cv.current),
                        (e = n = pv) &&
                          ((n = c_(n, t.pendingProps, hv)) === null
                            ? (e = !1)
                            : ((t.stateNode = n), (fv = t), (pv = null), (e = !0))),
                        e || be(t)),
                      null
                    );
                  case 13:
                    return So(e, t, n);
                  case 4:
                    return (
                      T(t, t.stateNode.containerInfo),
                      (i = t.pendingProps),
                      e === null ? (t.child = _y(t, null, i, n)) : io(e, t, i, n),
                      t.child
                    );
                  case 11:
                    return ao(e, t, t.type, t.pendingProps, n);
                  case 7:
                    return (i = t.pendingProps), ho(e, t), io(e, t, i, n), t.child;
                  case 8:
                  case 12:
                    return io(e, t, t.pendingProps.children, n), t.child;
                  case 10:
                    return I(e, t, n);
                  case 9:
                    return (
                      (a = t.type._context),
                      (i = t.pendingProps.children),
                      E(t),
                      (a = ot(a)),
                      (i = i(a)),
                      (t.flags |= 1),
                      io(e, t, i, n),
                      t.child
                    );
                  case 14:
                    return oo(e, t, t.type, t.pendingProps, n);
                  case 15:
                    return so(e, t, t.type, t.pendingProps, n);
                  case 19:
                    return F(e, t, n);
                  case 31:
                    return mo(e, t, n);
                  case 22:
                    return co(e, t, n, t.pendingProps);
                  case 24:
                    return (
                      E(t),
                      (i = ot(Cv)),
                      e === null
                        ? ((a = Ct()) === null &&
                            ((a = X),
                            (o = lt()),
                            (a.pooledCache = o),
                            o.refCount++,
                            o !== null && (a.pooledCacheLanes |= n),
                            (a = o)),
                          (t.memoizedState = { parent: i, cache: a }),
                          pn(t),
                          et(t, Cv, a))
                        : ((e.lanes & n) !== 0 && (mn(e, t), yn(t, null, null, n), vn()),
                          (a = e.memoizedState),
                          (o = t.memoizedState),
                          a.parent === i
                            ? ((i = o.cache), et(t, Cv, i), i !== a.cache && rt(t, [Cv], n, !0))
                            : ((a = { parent: i, cache: i }),
                              (t.memoizedState = a),
                              t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a),
                              et(t, Cv, i))),
                      io(e, t, t.pendingProps.children, n),
                      t.child
                    );
                  case 30:
                    return (
                      t.stateNode === null &&
                        (t.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
                      (i = t.pendingProps).name != null && i.name !== `auto`
                        ? (t.flags |= e === null ? 18882560 : 18874368)
                        : G && me(t),
                      e !== null && e.memoizedProps.name !== i.name ? (t.flags |= 4194816) : ho(e, t),
                      io(e, t, i.children, n),
                      t.child
                    );
                  case 29:
                    throw t.pendingProps;
                }
                throw Error(r(156, t.tag));
              }
              function as(e) {
                e.flags |= 4;
              }
              function os(e) {
                am && (e.flags |= 8);
              }
              function ss(e, t) {
                if (e !== null && e.child === t.child) return !1;
                if (t.flags & 16) return !0;
                for (e = t.child; e !== null; ) {
                  if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
                  e = e.sibling;
                }
                return !1;
              }
              function cs(e, t, n, r) {
                if (im)
                  for (n = t.child; n !== null; ) {
                    if (n.tag === 5 || n.tag === 6) Cp(e, n.stateNode);
                    else if (!(n.tag === 4 || (_1 && n.tag === 27)) && n.child !== null) {
                      (n.child.return = n), (n = n.child);
                      continue;
                    }
                    if (n === t) break;
                    for (; n.sibling === null; ) {
                      if (n.return === null || n.return === t) return;
                      n = n.return;
                    }
                    (n.sibling.return = n.return), (n = n.sibling);
                  }
                else if (am)
                  for (var i = t.child; i !== null; ) {
                    if (i.tag === 5) {
                      var a = i.stateNode;
                      n && r && (a = yg(a, i.type, i.memoizedProps)), Cp(e, a);
                    } else if (i.tag === 6)
                      (a = i.stateNode), n && r && (a = bg(a, i.memoizedProps)), Cp(e, a);
                    else if (i.tag !== 4) {
                      if (i.tag === 22 && i.memoizedState !== null)
                        (a = i.child) !== null && (a.return = i), cs(e, i, !0, !0);
                      else if (i.child !== null) {
                        (i.child.return = i), (i = i.child);
                        continue;
                      }
                    }
                    if (i === t) break;
                    for (; i.sibling === null; ) {
                      if (i.return === null || i.return === t) return;
                      i = i.return;
                    }
                    (i.sibling.return = i.return), (i = i.sibling);
                  }
              }
              function ls(e, t, n, r) {
                var i = !1;
                if (am)
                  for (var a = t.child; a !== null; ) {
                    if (a.tag === 5) {
                      var o = a.stateNode;
                      n && r && (o = yg(o, a.type, a.memoizedProps)), gg(e, o);
                    } else if (a.tag === 6)
                      (o = a.stateNode), n && r && (o = bg(o, a.memoizedProps)), gg(e, o);
                    else if (a.tag !== 4) {
                      if (a.tag === 22 && a.memoizedState !== null)
                        (i = a.child) !== null && (i.return = a), ls(e, a, !0, !0), (i = !0);
                      else if (a.child !== null) {
                        (a.child.return = a), (a = a.child);
                        continue;
                      }
                    }
                    if (a === t) break;
                    for (; a.sibling === null; ) {
                      if (a.return === null || a.return === t) return i;
                      a = a.return;
                    }
                    (a.sibling.return = a.return), (a = a.sibling);
                  }
                return i;
              }
              function us(e, t) {
                if (am && ss(e, t)) {
                  e = t.stateNode;
                  var n = e.containerInfo,
                    r = hg();
                  ls(r, t, !1, !1), (e.pendingChildren = r), as(t), _g(n, r);
                }
              }
              function ds(e, t, n, r) {
                if (im) e.memoizedProps !== r && as(t);
                else if (am) {
                  var i = e.stateNode,
                    a = e.memoizedProps;
                  if ((e = ss(e, t)) || a !== r) {
                    var o = cv.current;
                    (a = mg(i, n, a, r, !e, null)) === i
                      ? (t.stateNode = i)
                      : (os(t), wp(a, n, r, o) && as(t), (t.stateNode = a), e && cs(a, t, !1, !1));
                  } else t.stateNode = i;
                }
              }
              function fs(e, t, n, r, i) {
                if (e.mode & 32 && (n === null ? mm(t, r) : hm(t, n, r))) {
                  if (((e.flags |= 16777216), (i & 335544128) === i || gm(t, r))) {
                    if (_m(e.stateNode, t, r)) e.flags |= 8192;
                    else if (wu()) e.flags |= 8192;
                    else throw ((my = py), dy);
                  }
                } else e.flags &= -16777217;
              }
              function ps(e, t) {
                if (m1(t)) {
                  if (((e.flags |= 16777216), !h1(t))) {
                    if (wu()) e.flags |= 8192;
                    else throw ((my = py), dy);
                  }
                } else e.flags &= -16777217;
              }
              function ms(e, t) {
                t !== null && (e.flags |= 4),
                  e.flags & 16384 && ((t = e.tag === 22 ? 536870912 : y()), (e.lanes |= t), (t3 |= t));
              }
              function hs(e, t) {
                if (!G)
                  switch (e.tailMode) {
                    case `visible`:
                      break;
                    case `collapsed`:
                      for (var n = e.tail, r = null; n !== null; )
                        n.alternate !== null && (r = n), (n = n.sibling);
                      r === null
                        ? t || e.tail === null
                          ? (e.tail = null)
                          : (e.tail.sibling = null)
                        : (r.sibling = null);
                      break;
                    default:
                      for (t = e.tail, n = null; t !== null; )
                        t.alternate !== null && (n = t), (t = t.sibling);
                      n === null ? (e.tail = null) : (n.sibling = null);
                  }
              }
              function z(e) {
                var t = e.alternate !== null && e.alternate.child === e.child,
                  n = 0,
                  r = 0;
                if (t)
                  for (var i = e.child; i !== null; )
                    (n |= i.lanes | i.childLanes),
                      (r |= i.subtreeFlags & 0x47f00000),
                      (r |= i.flags & 0x47f00000),
                      (i.return = e),
                      (i = i.sibling);
                else
                  for (i = e.child; i !== null; )
                    (n |= i.lanes | i.childLanes),
                      (r |= i.subtreeFlags),
                      (r |= i.flags),
                      (i.return = e),
                      (i = i.sibling);
                return (e.subtreeFlags |= r), (e.childLanes = n), t;
              }
              function gs(e, t, n) {
                var i = t.pendingProps;
                switch ((he(t), t.tag)) {
                  case 16:
                  case 15:
                  case 0:
                  case 11:
                  case 7:
                  case 8:
                  case 12:
                  case 9:
                  case 14:
                  case 1:
                    return z(t), null;
                  case 3:
                    return (
                      (n = t.stateNode),
                      (i = null),
                      e !== null && (i = e.memoizedState.cache),
                      t.memoizedState.cache !== i && (t.flags |= 2048),
                      tt(Cv),
                      _e(),
                      n.pendingContext && ((n.context = n.pendingContext), (n.pendingContext = null)),
                      (e === null || e.child === null) &&
                        (Ce(t)
                          ? as(t)
                          : e === null ||
                            (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                            ((t.flags |= 1024), Te())),
                      us(e, t),
                      z(t),
                      null
                    );
                  case 26:
                    if (r1) {
                      var a = t.type,
                        o = t.memoizedState;
                      return (
                        e === null
                          ? (as(t), o === null ? (z(t), fs(t, a, null, i, n)) : (z(t), ps(t, o)))
                          : o
                            ? o === e.memoizedState
                              ? (z(t), (t.flags &= -16777217))
                              : (as(t), z(t), ps(t, o))
                            : ((o = e.memoizedProps),
                              im ? o !== i && as(t) : ds(e, t, a, i),
                              z(t),
                              fs(t, a, o, i, n)),
                        null
                      );
                    }
                  case 27:
                    if (_1) {
                      if ((ye(t), (n = uv.current), (a = t.type), e !== null && t.stateNode != null))
                        im ? e.memoizedProps !== i && as(t) : ds(e, t, a, i);
                      else {
                        if (!i) {
                          if (t.stateNode === null) throw Error(r(166));
                          return z(t), (t.subtreeFlags &= -33554433), null;
                        }
                        (e = cv.current),
                          Ce(t) ? xe(t, e) : ((e = v1(a, i, n, e, !0)), (t.stateNode = e), as(t));
                      }
                      return z(t), (t.subtreeFlags &= -33554433), null;
                    }
                  case 5:
                    if ((ye(t), (a = t.type), e !== null && t.stateNode != null)) ds(e, t, a, i);
                    else {
                      if (!i) {
                        if (t.stateNode === null) throw Error(r(166));
                        return z(t), (t.subtreeFlags &= -33554433), null;
                      }
                      if (((o = cv.current), Ce(t))) xe(t, o), x_(t.stateNode, a, i, o) && (t.flags |= 64);
                      else {
                        var s = Sp(a, i, uv.current, o, t);
                        os(t), cs(s, t, !1, !1), (t.stateNode = s), wp(s, a, i, o) && as(t);
                      }
                    }
                    return (
                      z(t),
                      (t.subtreeFlags &= -33554433),
                      fs(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
                      null
                    );
                  case 6:
                    if (e && t.stateNode != null)
                      (n = e.memoizedProps),
                        im
                          ? n !== i && as(t)
                          : am &&
                            (n === i
                              ? (t.stateNode = e.stateNode)
                              : ((e = uv.current), (n = cv.current), os(t), (t.stateNode = Ep(i, e, n, t))));
                    else {
                      if (typeof i != `string` && t.stateNode === null) throw Error(r(166));
                      if (((e = uv.current), (n = cv.current), Ce(t))) {
                        if (!om) throw Error(r(176));
                        if (((e = t.stateNode), (n = t.memoizedProps), (i = null), (a = fv) !== null))
                          switch (a.tag) {
                            case 27:
                            case 5:
                              i = a.memoizedProps;
                          }
                        f_(e, n, t, i) || be(t, !0);
                      } else os(t), (t.stateNode = Ep(i, e, n, t));
                    }
                    return z(t), null;
                  case 31:
                    if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
                      if (((i = Ce(t)), n !== null)) {
                        if (e === null) {
                          if (!i) throw Error(r(318));
                          if (!om) throw Error(r(556));
                          if (((e = t.memoizedState), !(e = e === null ? null : e.dehydrated)))
                            throw Error(r(557));
                          p_(e, t);
                        } else we(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
                        z(t), (e = !1);
                      } else
                        (n = Te()),
                          e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                          (e = !0);
                      if (!e) return t.flags & 256 ? (rr(t), t) : (rr(t), null);
                      if (t.flags & 128) throw Error(r(558));
                    }
                    return z(t), null;
                  case 13:
                    if (
                      ((i = t.memoizedState),
                      e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
                    ) {
                      if (((a = Ce(t)), i !== null && i.dehydrated !== null)) {
                        if (e === null) {
                          if (!a) throw Error(r(318));
                          if (!om) throw Error(r(344));
                          if (((a = t.memoizedState), !(a = a === null ? null : a.dehydrated)))
                            throw Error(r(317));
                          m_(a, t);
                        } else we(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
                        z(t), (a = !1);
                      } else
                        (a = Te()),
                          e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a),
                          (a = !0);
                      if (!a) return t.flags & 256 ? (rr(t), t) : (rr(t), null);
                    }
                    return (
                      rr(t),
                      t.flags & 128
                        ? ((t.lanes = n), t)
                        : ((n = i !== null),
                          (e = e !== null && e.memoizedState !== null),
                          n &&
                            ((i = t.child),
                            (a = null),
                            i.alternate !== null &&
                              i.alternate.memoizedState !== null &&
                              i.alternate.memoizedState.cachePool !== null &&
                              (a = i.alternate.memoizedState.cachePool.pool),
                            (o = null),
                            i.memoizedState !== null &&
                              i.memoizedState.cachePool !== null &&
                              (o = i.memoizedState.cachePool.pool),
                            o !== a && (i.flags |= 2048)),
                          n !== e && n && (t.child.flags |= 8192),
                          ms(t, t.updateQueue),
                          z(t),
                          null)
                    );
                  case 4:
                    return (
                      _e(),
                      us(e, t),
                      e === null && cm(t.stateNode.containerInfo),
                      (t.flags |= 67108864),
                      z(t),
                      null
                    );
                  case 10:
                    return tt(t.type), z(t), null;
                  case 19:
                    if ((or(t), (i = t.memoizedState) === null)) return z(t), null;
                    if (((a = !!(t.flags & 128)), (o = i.rendering) === null)) {
                      if (a) hs(i, !1);
                      else {
                        if (C4 !== 0 || (e !== null && e.flags & 128))
                          for (e = t.child; e !== null; ) {
                            if ((o = sr(e)) !== null) {
                              for (
                                t.flags |= 128,
                                  hs(i, !1),
                                  e = o.updateQueue,
                                  t.updateQueue = e,
                                  ms(t, e),
                                  t.subtreeFlags = 0,
                                  e = n,
                                  n = t.child;
                                n !== null;

                              )
                                nf(n, e), (n = n.sibling);
                              return ar(t, (t2.current & 1) | 2), G && fe(t, i.treeForkCount), t.child;
                            }
                            e = e.sibling;
                          }
                        i.tail !== null &&
                          l0() > s3 &&
                          ((t.flags |= 128), (a = !0), hs(i, !1), (t.lanes = 4194304));
                      }
                    } else {
                      if (!a) {
                        if ((e = sr(o)) !== null) {
                          if (
                            ((t.flags |= 128),
                            (a = !0),
                            (e = e.updateQueue),
                            (t.updateQueue = e),
                            ms(t, e),
                            hs(i, !0),
                            i.tail === null &&
                              i.tailMode !== `collapsed` &&
                              i.tailMode !== `visible` &&
                              !o.alternate &&
                              !G)
                          )
                            return z(t), null;
                        } else
                          2 * l0() - i.renderingStartTime > s3 &&
                            n !== 536870912 &&
                            ((t.flags |= 128), (a = !0), hs(i, !1), (t.lanes = 4194304));
                      }
                      i.isBackwards
                        ? ((o.sibling = t.child), (t.child = o))
                        : ((e = i.last) === null ? (t.child = o) : (e.sibling = o), (i.last = o));
                    }
                    if (i.tail !== null) {
                      e = i.tail;
                      e: {
                        for (n = e; n !== null; ) {
                          if (n.alternate !== null) {
                            n = !1;
                            break e;
                          }
                          n = n.sibling;
                        }
                        n = !0;
                      }
                      return (
                        (i.rendering = e),
                        (i.tail = e.sibling),
                        (i.renderingStartTime = l0()),
                        (e.sibling = null),
                        (o = t2.current),
                        (o = a ? (o & 1) | 2 : o & 1),
                        i.tailMode === `visible` || i.tailMode === `collapsed` || !n || G
                          ? ar(t, o)
                          : ((n = o), p(Ey, t), p(t2, n), e2 === null && (e2 = t)),
                        G && fe(t, i.treeForkCount),
                        e
                      );
                    }
                    return z(t), null;
                  case 22:
                  case 23:
                    return (
                      rr(t),
                      Tn(),
                      (i = t.memoizedState !== null),
                      e === null
                        ? i && (t.flags |= 8192)
                        : (e.memoizedState !== null) !== i && (t.flags |= 8192),
                      i
                        ? n & 536870912 && !(t.flags & 128) && (z(t), t.subtreeFlags & 6 && (t.flags |= 8192))
                        : z(t),
                      (n = t.updateQueue) !== null && ms(t, n.retryQueue),
                      (n = null),
                      e !== null &&
                        e.memoizedState !== null &&
                        e.memoizedState.cachePool !== null &&
                        (n = e.memoizedState.cachePool.pool),
                      (i = null),
                      t.memoizedState !== null &&
                        t.memoizedState.cachePool !== null &&
                        (i = t.memoizedState.cachePool.pool),
                      i !== n && (t.flags |= 2048),
                      e !== null && f(ly),
                      null
                    );
                  case 24:
                    return (
                      (n = null),
                      e !== null && (n = e.memoizedState.cache),
                      t.memoizedState.cache !== n && (t.flags |= 2048),
                      tt(Cv),
                      z(t),
                      null
                    );
                  case 25:
                    return null;
                  case 30:
                    return (t.flags |= 33554432), z(t), null;
                }
                throw Error(r(156, t.tag));
              }
              function _s(e, t) {
                switch ((he(t), t.tag)) {
                  case 1:
                    return (e = t.flags) & 65536 ? ((t.flags = (e & -65537) | 128), t) : null;
                  case 3:
                    return (
                      tt(Cv),
                      _e(),
                      (e = t.flags) & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
                    );
                  case 26:
                  case 27:
                  case 5:
                    return ye(t), null;
                  case 31:
                    if (t.memoizedState !== null) {
                      if ((rr(t), t.alternate === null)) throw Error(r(340));
                      we();
                    }
                    return (e = t.flags) & 65536 ? ((t.flags = (e & -65537) | 128), t) : null;
                  case 13:
                    if ((rr(t), (e = t.memoizedState) !== null && e.dehydrated !== null)) {
                      if (t.alternate === null) throw Error(r(340));
                      we();
                    }
                    return (e = t.flags) & 65536 ? ((t.flags = (e & -65537) | 128), t) : null;
                  case 19:
                    return (
                      or(t),
                      (e = t.flags) & 65536
                        ? ((t.flags = (e & -65537) | 128),
                          (e = t.memoizedState) !== null && ((e.rendering = null), (e.tail = null)),
                          (t.flags |= 4),
                          t)
                        : null
                    );
                  case 4:
                    return _e(), null;
                  case 10:
                    return tt(t.type), null;
                  case 22:
                  case 23:
                    return (
                      rr(t),
                      Tn(),
                      e !== null && f(ly),
                      (e = t.flags) & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
                    );
                  case 24:
                    return tt(Cv), null;
                  default:
                    return null;
                }
              }
              function vs(e, t) {
                switch ((he(t), t.tag)) {
                  case 3:
                    tt(Cv), _e();
                    break;
                  case 26:
                  case 27:
                  case 5:
                    ye(t);
                    break;
                  case 4:
                    _e();
                    break;
                  case 31:
                    t.memoizedState !== null && rr(t);
                    break;
                  case 13:
                    rr(t);
                    break;
                  case 19:
                    or(t);
                    break;
                  case 10:
                    tt(t.type);
                    break;
                  case 22:
                  case 23:
                    rr(t), Tn(), e !== null && f(ly);
                    break;
                  case 24:
                    tt(Cv);
                }
              }
              function ys(e, t) {
                try {
                  var n = t.updateQueue,
                    r = n === null ? null : n.lastEffect;
                  if (r !== null) {
                    var i = r.next;
                    n = i;
                    do {
                      if ((n.tag & e) === e) {
                        r = void 0;
                        var a = n.create,
                          o = n.inst;
                        (r = a()), (o.destroy = r);
                      }
                      n = n.next;
                    } while (n !== i);
                  }
                } catch (e) {
                  H(t, t.return, e);
                }
              }
              function bs(e, t, n) {
                try {
                  var r = t.updateQueue,
                    i = r === null ? null : r.lastEffect;
                  if (i !== null) {
                    var a = i.next;
                    r = a;
                    do {
                      if ((r.tag & e) === e) {
                        var o = r.inst,
                          s = o.destroy;
                        if (s !== void 0) {
                          (o.destroy = void 0), (i = t);
                          var c = n,
                            l = s;
                          try {
                            l();
                          } catch (e) {
                            H(i, c, e);
                          }
                        }
                      }
                      r = r.next;
                    } while (r !== a);
                  }
                } catch (e) {
                  H(t, t.return, e);
                }
              }
              function xs(e) {
                var t = e.updateQueue;
                if (t !== null) {
                  var n = e.stateNode;
                  try {
                    xn(t, n);
                  } catch (t) {
                    H(e, e.return, t);
                  }
                }
              }
              function Ss(e, t, n) {
                (n.props = wa(e.type, e.memoizedProps)), (n.state = e.memoizedState);
                try {
                  n.componentWillUnmount();
                } catch (n) {
                  H(e, t, n);
                }
              }
              function Cs(e, t) {
                try {
                  var n = e.ref;
                  if (n !== null) {
                    switch (e.tag) {
                      case 26:
                      case 27:
                      case 5:
                        var r = _p(e.stateNode);
                        break;
                      case 30:
                        var i = e.stateNode,
                          a = S(e.memoizedProps, i);
                        (i.ref === null || i.ref.name !== a) && (i.ref = cg(a)), (r = i.ref);
                        break;
                      case 7:
                        e.stateNode === null && (e.stateNode = ug(e)), (r = e.stateNode);
                        break;
                      default:
                        r = e.stateNode;
                    }
                    typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
                  }
                } catch (n) {
                  H(e, t, n);
                }
              }
              function ws(e, t) {
                var n = e.ref,
                  r = e.refCleanup;
                if (n !== null) {
                  if (typeof r == `function`)
                    try {
                      r();
                    } catch (n) {
                      H(e, t, n);
                    } finally {
                      (e.refCleanup = null), (e = e.alternate) != null && (e.refCleanup = null);
                    }
                  else if (typeof n == `function`)
                    try {
                      n(null);
                    } catch (n) {
                      H(e, t, n);
                    }
                  else n.current = null;
                }
              }
              function Ts() {
                var e = y2;
                return (y2 = !1), e;
              }
              function Es(e, t) {
                if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
                  for (var n = 0; n < t.length; n++) fg(e.stateNode, t[n]);
              }
              function ec(e) {
                for (var t = e.return; t !== null && (rc(t) && fg(e.stateNode, t.stateNode), !nc(t)); )
                  t = t.return;
              }
              function tc(e) {
                for (var t = e.return; t !== null && (rc(t) && pg(e.stateNode, t.stateNode), !nc(t)); )
                  t = t.return;
              }
              function nc(e) {
                return e.tag === 5 || e.tag === 3 || (_1 ? e.tag === 27 : !1);
              }
              function rc(e) {
                return e && e.tag === 7 && e.stateNode !== null;
              }
              function ic(e) {
                var t = e.type,
                  n = e.memoizedProps,
                  r = e.stateNode;
                try {
                  dh(r, t, n, e);
                } catch (t) {
                  H(e, e.return, t);
                }
              }
              function ac(e, t, n) {
                try {
                  fh(e.stateNode, e.type, n, t, e);
                } catch (t) {
                  H(e, e.return, t);
                }
              }
              function oc(e) {
                return (
                  e.tag === 5 ||
                  e.tag === 3 ||
                  (r1 ? e.tag === 26 : !1) ||
                  (_1 ? e.tag === 27 && S1(e.type) : !1) ||
                  e.tag === 4
                );
              }
              function sc(e) {
                e: for (;;) {
                  for (; e.sibling === null; ) {
                    if (e.return === null || oc(e.return)) return null;
                    e = e.return;
                  }
                  for (
                    e.sibling.return = e.return, e = e.sibling;
                    e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

                  ) {
                    if ((_1 && e.tag === 27 && S1(e.type)) || e.flags & 2 || e.child === null || e.tag === 4)
                      continue e;
                    (e.child.return = e), (e = e.child);
                  }
                  if (!(e.flags & 2)) return e.stateNode;
                }
              }
              function cc(e, t, n, r) {
                var i = e.tag;
                if (i === 5 || i === 6) (i = e.stateNode), t ? mh(n, i, t) : lh(n, i), Es(e, r), (y2 = !0);
                else if (
                  i !== 4 &&
                  (_1 && i === 27 && (Es(e, r), (r = null), S1(e.type) && ((n = e.stateNode), (t = null))),
                  (e = e.child) !== null)
                )
                  for (cc(e, t, n, r), e = e.sibling; e !== null; ) cc(e, t, n, r), (e = e.sibling);
              }
              function lc(e, t, n, r) {
                var i = e.tag;
                if (i === 5 || i === 6) (i = e.stateNode), t ? ph(n, i, t) : ch(n, i), Es(e, r), (y2 = !0);
                else if (
                  i !== 4 &&
                  (_1 && i === 27 && (Es(e, r), (r = null), S1(e.type) && (n = e.stateNode)),
                  (e = e.child) !== null)
                )
                  for (lc(e, t, n, r), e = e.sibling; e !== null; ) lc(e, t, n, r), (e = e.sibling);
              }
              function uc(e, t) {
                if (e.tag === 5 || (_1 && e.tag === 27)) Es(e, t);
                else if (e.tag !== 4 && (e = e.child) !== null)
                  for (uc(e, t), e = e.sibling; e !== null; ) uc(e, t), (e = e.sibling);
              }
              function dc(e, t, n) {
                e = e.containerInfo;
                try {
                  vg(e, n);
                } catch (e) {
                  H(t, t.return, e);
                }
              }
              function fc(e) {
                var t = e.stateNode,
                  n = e.memoizedProps;
                try {
                  y1(e.type, n, t, e);
                } catch (t) {
                  H(e, e.return, t);
                }
              }
              function pc(e) {
                (e.tag === 30 || e.subtreeFlags & 33554432) && (b2 = !0);
              }
              function mc() {
                var e = S2;
                return (S2 = null), e;
              }
              function hc(e, t, n, r, i) {
                return (C2 = 0), gc(e.child, t, n, r, i);
              }
              function gc(e, t, n, r, i) {
                if (!im) return !1;
                for (var a = !1; e !== null; ) {
                  if (e.tag === 5) {
                    var o = e.stateNode;
                    if (r !== null) {
                      var s = eg(o);
                      r.push(s), ng(s) && (a = !0);
                    } else a || (ng(eg(o)) && (a = !0));
                    (b2 = !0), Sh(o, C2 === 0 ? t : t + `_` + C2, n), C2++;
                  } else
                    (e.tag === 22 && e.memoizedState !== null) ||
                      (e.tag === 30 && i) ||
                      (gc(e.child, t, n, r, i) && (a = !0));
                  e = e.sibling;
                }
                return a;
              }
              function _c(e, t) {
                if (im)
                  for (; e !== null; )
                    e.tag === 5
                      ? Ch(e.stateNode, e.memoizedProps)
                      : (e.tag === 22 && e.memoizedState !== null) || (e.tag === 30 && t) || _c(e.child, t),
                      (e = e.sibling);
              }
              function vc(e) {
                if (e.subtreeFlags & 18874368)
                  for (e = e.child; e !== null; ) {
                    if (
                      (e.tag !== 22 || e.memoizedState === null) &&
                      (vc(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
                    ) {
                      var t = e.memoizedProps;
                      if (t.name == null || t.name === `auto`) throw Error(r(544));
                      var n = t.name;
                      (t = ce(t.default, t.share)) !== `none` && (hc(e, n, t, null, !1) || _c(e.child, !1));
                    }
                    e = e.sibling;
                  }
              }
              function yc(e, t) {
                if (e.tag === 30) {
                  var n = e.stateNode,
                    r = e.memoizedProps,
                    i = S(r, n),
                    a = ce(r.default, n.paired ? r.share : r.enter);
                  a === `none`
                    ? vc(e)
                    : hc(e, i, a, null, !1)
                      ? (vc(e), n.paired || t || mu(e, r.onEnter))
                      : _c(e.child, !1);
                } else if (e.subtreeFlags & 33554432)
                  for (e = e.child; e !== null; ) yc(e, t), (e = e.sibling);
                else vc(e);
              }
              function bc(e) {
                if (x2 !== null && x2.size !== 0) {
                  var t = x2;
                  if (e.subtreeFlags & 18874368)
                    for (e = e.child; e !== null; ) {
                      if (e.tag !== 22 || e.memoizedState === null) {
                        if (e.tag === 30 && e.flags & 18874368) {
                          var n = e.memoizedProps,
                            r = n.name;
                          if (r != null && r !== `auto`) {
                            var i = t.get(r);
                            if (i !== void 0) {
                              var a = ce(n.default, n.share);
                              if (
                                (a !== `none` &&
                                  (hc(e, r, a, null, !1)
                                    ? ((a = e.stateNode), (i.paired = a), (a.paired = i), mu(e, n.onShare))
                                    : _c(e.child, !1)),
                                t.delete(r),
                                t.size === 0)
                              )
                                break;
                            }
                          }
                        }
                        bc(e);
                      }
                      e = e.sibling;
                    }
                }
              }
              function xc(e) {
                if (e.tag === 30) {
                  var t = e.memoizedProps,
                    n = S(t, e.stateNode),
                    r = x2 === null ? void 0 : x2.get(n),
                    i = ce(t.default, r === void 0 ? t.exit : t.share);
                  i !== `none` &&
                    (hc(e, n, i, null, !1)
                      ? r === void 0
                        ? mu(e, t.onExit)
                        : ((i = e.stateNode), (r.paired = i), (i.paired = r), x2.delete(n), mu(e, t.onShare))
                      : _c(e.child, !1)),
                    x2 !== null && bc(e);
                } else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null; ) xc(e), (e = e.sibling);
                else x2 !== null && bc(e);
              }
              function Sc(e) {
                for (e = e.child; e !== null; ) {
                  if (e.tag === 30) {
                    var t = e.memoizedProps,
                      n = S(t, e.stateNode);
                    (t = ce(t.default, t.update)),
                      (e.flags &= -5),
                      t !== `none` && hc(e, n, t, (e.memoizedState = []), !1);
                  } else e.subtreeFlags & 33554432 && Sc(e);
                  e = e.sibling;
                }
              }
              function Cc(e) {
                if (e.subtreeFlags & 18874368)
                  for (e = e.child; e !== null; ) {
                    if (e.tag !== 22 || e.memoizedState === null) {
                      if (e.tag === 30 && e.flags & 18874368) {
                        var t = e.stateNode;
                        t.paired !== null && ((t.paired = null), _c(e.child, !1));
                      }
                      Cc(e);
                    }
                    e = e.sibling;
                  }
              }
              function wc(e) {
                if (e.tag === 30) (e.stateNode.paired = null), _c(e.child, !1), Cc(e);
                else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null; ) wc(e), (e = e.sibling);
                else Cc(e);
              }
              function Tc(e) {
                for (e = e.child; e !== null; )
                  e.tag === 30 ? _c(e.child, !1) : e.subtreeFlags & 33554432 && Tc(e), (e = e.sibling);
              }
              function Ec(e, t, n, r, i, a, o) {
                if (!im) return !1;
                for (var s = !1; t !== null; ) {
                  if (t.tag === 5) {
                    var c = t.stateNode;
                    if (a !== null && C2 < a.length) {
                      var l = a[C2],
                        u = eg(c);
                      (ng(l) || ng(u)) && (s = !0),
                        !(e.flags & 4) && rg(l, u) && (e.flags |= 4),
                        ig(l, u) && (e.flags |= 32);
                    } else e.flags |= 32;
                    e.flags & 4 && Sh(c, C2 === 0 ? n : n + `_` + C2, i),
                      (s && e.flags & 4) ||
                        (S2 === null && (S2 = []), S2.push(c, C2 === 0 ? r : r + `_` + C2, t.memoizedProps)),
                      C2++;
                  } else
                    (t.tag !== 22 || t.memoizedState === null) &&
                      (t.tag === 30 && o
                        ? (e.flags |= t.flags & 32)
                        : Ec(e, t.child, n, r, i, a, o) && (s = !0));
                  t = t.sibling;
                }
                return s;
              }
              function el(e, t) {
                for (e = e.child; e !== null; ) {
                  if (e.tag === 30) {
                    var n = e.memoizedProps,
                      r = e.stateNode,
                      i = S(n, r),
                      a = ce(n.default, n.update);
                    if (t) {
                      r = r.clones;
                      var o = r === null ? null : r.map(tg);
                    } else (o = e.memoizedState), (e.memoizedState = null);
                    r = e;
                    var s = e.child;
                    (C2 = 0), (i = Ec(r, s, i, i, a, o, !1)), e.flags & 4 && i && (t || mu(e, n.onUpdate));
                  } else e.subtreeFlags & 33554432 && el(e, t);
                  e = e.sibling;
                }
              }
              function tl(e, t, n) {
                for (
                  bp(e.containerInfo), e = (n & 335544064) === n, t4 = t, t = e ? 9270 : 1024;
                  t4 !== null;

                ) {
                  if (((n = t4), e)) {
                    var r = n.deletions;
                    if (r !== null) for (var i = 0; i < r.length; i++) e && xc(r[i]);
                  }
                  if (n.alternate === null && n.flags & 2) e && pc(n), nl(e);
                  else {
                    if (n.tag === 22) {
                      if (((r = n.alternate), n.memoizedState !== null)) {
                        r !== null && r.memoizedState === null && e && xc(r), nl(e);
                        continue;
                      }
                      if (r !== null && r.memoizedState !== null) {
                        e && pc(n), nl(e);
                        continue;
                      }
                    }
                    (r = n.child),
                      (n.subtreeFlags & t) !== 0 && r !== null
                        ? ((r.return = n), (t4 = r))
                        : (e && Sc(n), nl(e));
                  }
                }
                x2 = null;
              }
              function nl(e) {
                for (; t4 !== null; ) {
                  var t = t4,
                    n = e,
                    i = t.alternate,
                    a = t.flags;
                  switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                      break;
                    case 1:
                      if (a & 1024 && i !== null) {
                        (n = void 0), (a = i.memoizedProps), (i = i.memoizedState);
                        var o = t.stateNode;
                        try {
                          var s = wa(t.type, a);
                          (n = o.getSnapshotBeforeUpdate(s, i)), (o.__reactInternalSnapshotBeforeUpdate = n);
                        } catch (e) {
                          H(t, t.return, e);
                        }
                      }
                      break;
                    case 3:
                      a & 1024 && im && lg(t.stateNode.containerInfo);
                      break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                      break;
                    case 30:
                      n &&
                        i !== null &&
                        ((n = S(i.memoizedProps, i.stateNode)),
                        (a = t.memoizedProps),
                        (a = ce(a.default, a.update)) !== `none` && hc(i, n, a, (i.memoizedState = []), !0));
                      break;
                    default:
                      if (a & 1024) throw Error(r(163));
                  }
                  if ((i = t.sibling) !== null) {
                    (i.return = t.return), (t4 = i);
                    break;
                  }
                  t4 = t.return;
                }
              }
              function rl(e, t, n) {
                var r = n.flags;
                switch (n.tag) {
                  case 0:
                  case 11:
                  case 15:
                    yl(e, n), r & 4 && ys(5, n);
                    break;
                  case 1:
                    if ((yl(e, n), r & 4)) {
                      if (((e = n.stateNode), t === null))
                        try {
                          e.componentDidMount();
                        } catch (e) {
                          H(n, n.return, e);
                        }
                      else {
                        var i = wa(n.type, t.memoizedProps);
                        t = t.memoizedState;
                        try {
                          e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
                        } catch (e) {
                          H(n, n.return, e);
                        }
                      }
                    }
                    r & 64 && xs(n), r & 512 && Cs(n, n.return);
                    break;
                  case 3:
                    if ((yl(e, n), r & 64 && (r = n.updateQueue) !== null)) {
                      if (((e = null), n.child !== null))
                        switch (n.child.tag) {
                          case 27:
                          case 5:
                            e = _p(n.child.stateNode);
                            break;
                          case 1:
                            e = n.child.stateNode;
                        }
                      try {
                        xn(r, e);
                      } catch (e) {
                        H(n, n.return, e);
                      }
                    }
                    break;
                  case 27:
                    _1 && t === null && r & 4 && fc(n);
                  case 26:
                  case 5:
                    if ((yl(e, n), t === null)) {
                      if (r & 4) ic(n);
                      else if (r & 64) {
                        (e = n.type), (t = n.memoizedProps), (i = n.stateNode);
                        try {
                          __(i, e, t, n);
                        } catch (e) {
                          H(n, n.return, e);
                        }
                      }
                    }
                    r & 512 && Cs(n, n.return);
                    break;
                  case 12:
                    yl(e, n);
                    break;
                  case 31:
                    yl(e, n), r & 4 && ul(e, n);
                    break;
                  case 13:
                    yl(e, n),
                      r & 4 && dl(e, n),
                      r & 64 &&
                        (r = n.memoizedState) !== null &&
                        (r = r.dehydrated) !== null &&
                        ((n = wd.bind(null, n)), wg(r, n));
                    break;
                  case 22:
                    if (!(r = n.memoizedState !== null || w2)) {
                      var a = (t !== null && t.memoizedState !== null) || J;
                      (t = w2),
                        (i = J),
                        (w2 = r),
                        (J = a) && !i
                          ? ((r = _1 ? 2 : 0), n.subtreeFlags & 8772 && (r |= 1), xl(e, n, r))
                          : yl(e, n),
                        (w2 = t),
                        (J = i);
                    }
                    break;
                  case 30:
                    yl(e, n), r & 512 && Cs(n, n.return);
                    break;
                  case 7:
                    r & 512 && Cs(n, n.return);
                  default:
                    yl(e, n);
                }
              }
              function il(e, t) {
                if (im) for (e = e.child; e !== null; ) al(e, t), (e = e.sibling);
              }
              function al(e, t) {
                if (im)
                  switch (e.tag) {
                    case 5:
                    case 26:
                      try {
                        var n = e.stateNode;
                        t ? vh(n) : bh(e.stateNode, e.memoizedProps);
                      } catch (t) {
                        H(e, e.return, t);
                      }
                      ol(e, t);
                      break;
                    case 6:
                      try {
                        var r = e.stateNode;
                        t ? yh(r) : xh(r, e.memoizedProps), (y2 = !0);
                      } catch (t) {
                        H(e, e.return, t);
                      }
                      break;
                    case 18:
                      try {
                        var i = e.stateNode;
                        t ? T_(i) : E_(e.stateNode);
                      } catch (t) {
                        H(e, e.return, t);
                      }
                      break;
                    case 22:
                    case 23:
                      e.memoizedState === null && il(e, t);
                      break;
                    default:
                      il(e, t);
                  }
              }
              function ol(e, t) {
                if (im && e.subtreeFlags & 67108864)
                  for (e = e.child; e !== null; ) {
                    var n = e,
                      r = t;
                    if (im)
                      switch (n.tag) {
                        case 4:
                          al(n, r);
                          break;
                        case 22:
                          n.memoizedState === null && ol(n, r);
                          break;
                        default:
                          ol(n, r);
                      }
                    e = e.sibling;
                  }
              }
              function sl(e) {
                var t = e.alternate;
                t !== null && ((e.alternate = null), sl(t)),
                  (e.child = null),
                  (e.deletions = null),
                  (e.sibling = null),
                  e.tag === 5 && (t = e.stateNode) !== null && pm(t),
                  (e.stateNode = null),
                  (e.return = null),
                  (e.dependencies = null),
                  (e.memoizedProps = null),
                  (e.memoizedState = null),
                  (e.pendingProps = null),
                  (e.stateNode = null),
                  (e.updateQueue = null);
              }
              function cl(e, t, n) {
                for (n = n.child; n !== null; ) ll(e, t, n), (n = n.sibling);
              }
              function ll(e, t, n) {
                if (_0 && typeof _0.onCommitFiberUnmount == `function`)
                  try {
                    _0.onCommitFiberUnmount(g0, n);
                  } catch {}
                switch (n.tag) {
                  case 26:
                    if (r1) {
                      J || ws(n, t),
                        cl(e, t, n),
                        n.memoizedState ? c1(n.memoizedState) : n.stateNode && (J || d1(n.stateNode));
                      break;
                    }
                  case 27:
                    if (_1) {
                      J || ws(n, t), tc(n);
                      var r = o4,
                        i = s4;
                      S1(n.type) && ((o4 = n.stateNode), (s4 = !1)),
                        cl(e, t, n),
                        b1(n.stateNode, n.type, n.memoizedProps),
                        (o4 = r),
                        (s4 = i);
                      break;
                    }
                  case 5:
                    J || ws(n, t), tc(n);
                  case 6:
                    if ((n.tag === 6 && tc(n), im)) {
                      if (((r = o4), (i = s4), (o4 = null), cl(e, t, n), (o4 = r), (s4 = i), o4 !== null)) {
                        if (s4)
                          try {
                            gh(o4, n.stateNode), (y2 = !0);
                          } catch (e) {
                            H(n, t, e);
                          }
                        else
                          try {
                            hh(o4, n.stateNode), (y2 = !0);
                          } catch (e) {
                            H(n, t, e);
                          }
                      }
                    } else cl(e, t, n);
                    break;
                  case 18:
                    im && o4 !== null && (s4 ? w_(o4, n.stateNode) : C_(o4, n.stateNode));
                    break;
                  case 4:
                    im
                      ? ((r = o4),
                        (i = s4),
                        (o4 = n.stateNode.containerInfo),
                        (s4 = !0),
                        cl(e, t, n),
                        (o4 = r),
                        (s4 = i))
                      : (am && dc(n.stateNode, n, hg()), cl(e, t, n));
                    break;
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    bs(2, n, t), J || bs(4, n, t), cl(e, t, n);
                    break;
                  case 1:
                    J ||
                      (ws(n, t), typeof (r = n.stateNode).componentWillUnmount == `function` && Ss(n, t, r)),
                      cl(e, t, n);
                    break;
                  case 21:
                    cl(e, t, n);
                    break;
                  case 22:
                    (J = (r = J) || n.memoizedState !== null), cl(e, t, n), (J = r);
                    break;
                  case 30:
                    ws(n, t), cl(e, t, n);
                    break;
                  case 7:
                    J || ws(n, t), cl(e, t, n);
                    break;
                  default:
                    cl(e, t, n);
                }
              }
              function ul(e, t) {
                if (
                  om &&
                  t.memoizedState === null &&
                  (e = t.alternate) !== null &&
                  (e = e.memoizedState) !== null
                ) {
                  e = e.dehydrated;
                  try {
                    y_(e);
                  } catch (e) {
                    H(t, t.return, e);
                  }
                }
              }
              function dl(e, t) {
                if (
                  om &&
                  t.memoizedState === null &&
                  (e = t.alternate) !== null &&
                  (e = e.memoizedState) !== null &&
                  (e = e.dehydrated) !== null
                )
                  try {
                    b_(e);
                  } catch (e) {
                    H(t, t.return, e);
                  }
              }
              function fl(e) {
                switch (e.tag) {
                  case 31:
                  case 13:
                  case 19:
                    var t = e.stateNode;
                    return t === null && (t = e.stateNode = new e4()), t;
                  case 22:
                    return (
                      (e = e.stateNode), (t = e._retryCache) === null && (t = e._retryCache = new e4()), t
                    );
                  default:
                    throw Error(r(435, e.tag));
                }
              }
              function pl(e, t) {
                var n = fl(e);
                t.forEach(function (t) {
                  if (!n.has(t)) {
                    n.add(t);
                    var r = Td.bind(null, e, t);
                    t.then(r, r);
                  }
                });
              }
              function ml(e, t, n) {
                var i = t.deletions;
                if (i !== null)
                  for (var a = 0; a < i.length; a++) {
                    var o = i[a],
                      s = e,
                      c = t;
                    if (im) {
                      var l = c;
                      e: for (; l !== null; ) {
                        switch (l.tag) {
                          case 27:
                            if (_1) {
                              if (S1(l.type)) {
                                (o4 = l.stateNode), (s4 = !1);
                                break e;
                              }
                              break;
                            }
                          case 5:
                            (o4 = l.stateNode), (s4 = !1);
                            break e;
                          case 3:
                          case 4:
                            (o4 = l.stateNode.containerInfo), (s4 = !0);
                            break e;
                        }
                        l = l.return;
                      }
                      if (o4 === null) throw Error(r(160));
                      ll(s, c, o), (o4 = null), (s4 = !1);
                    } else ll(s, c, o);
                    (s = o.alternate) !== null && (s.return = null), (o.return = null);
                  }
                if (t.subtreeFlags & 13886) for (t = t.child; t !== null; ) hl(t, e, n), (t = t.sibling);
              }
              function hl(e, t, n) {
                var i = e.alternate,
                  a = e.flags;
                switch (e.tag) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    if (a & 4 && ((i = e.updateQueue), (i = i === null ? null : i.events) !== null))
                      for (var o = 0; o < i.length; o++) {
                        var s = i[o];
                        s.ref.impl = s.nextImpl;
                      }
                    ml(t, e, n), B(e), a & 4 && (bs(3, e, e.return), ys(3, e), bs(5, e, e.return));
                    break;
                  case 1:
                    ml(t, e, n),
                      B(e),
                      a & 512 && (J || i === null || ws(i, i.return)),
                      a & 64 &&
                        w2 &&
                        (e = e.updateQueue) !== null &&
                        (t = e.callbacks) !== null &&
                        ((a = e.shared.hiddenCallbacks),
                        (e.shared.hiddenCallbacks = a === null ? t : a.concat(t)));
                    break;
                  case 26:
                    if (r1) {
                      (o = c4),
                        ml(t, e, n),
                        B(e),
                        a & 512 && (J || i === null || ws(i, i.return)),
                        a & 4 &&
                          ((n = i === null ? null : i.memoizedState),
                          (a = e.memoizedState),
                          i === null
                            ? a === null
                              ? e.stateNode === null
                                ? (e.stateNode = w2
                                    ? f1(e.type, e.memoizedProps, t.containerInfo, e)
                                    : l1(o, e.type, e.memoizedProps, e))
                                : w2 || u1(o, e.type, e.stateNode)
                              : (e.stateNode = s1(o, a, e.memoizedProps))
                            : n === a
                              ? a === null && e.stateNode !== null && ac(e, e.memoizedProps, i.memoizedProps)
                              : (n === null ? (t = i.stateNode) === null || J || d1(t) : c1(n),
                                a === null ? w2 || u1(o, e.type, e.stateNode) : s1(o, a, e.memoizedProps)));
                      break;
                    }
                  case 27:
                    if (_1) {
                      ml(t, e, n),
                        B(e),
                        a & 512 && (J || i === null || ws(i, i.return)),
                        i !== null && a & 4 && ac(e, e.memoizedProps, i.memoizedProps);
                      break;
                    }
                  case 5:
                    if (
                      ((o = T2),
                      (T2 = !1),
                      ml(t, e, n),
                      (T2 = o),
                      B(e),
                      a & 512 && (J || i === null || ws(i, i.return)),
                      im)
                    ) {
                      if (e.flags & 32) {
                        t = e.stateNode;
                        try {
                          _h(t), (y2 = !0);
                        } catch (t) {
                          H(e, e.return, t);
                        }
                      }
                      a & 4 &&
                        e.stateNode != null &&
                        ((t = e.memoizedProps), ac(e, t, i === null ? t : i.memoizedProps)),
                        a & 1024 && (E2 = !0);
                    } else am && e.alternate !== null && (e.alternate.stateNode = e.stateNode);
                    break;
                  case 6:
                    if ((ml(t, e, n), B(e), a & 4 && im)) {
                      if (e.stateNode === null) throw Error(r(162));
                      (t = e.memoizedProps), (a = i === null ? t : i.memoizedProps), (n = e.stateNode);
                      try {
                        uh(n, a, t), (y2 = !0);
                      } catch (t) {
                        H(e, e.return, t);
                      }
                    }
                    break;
                  case 3:
                    if (
                      ((y2 = !1),
                      r1 ? (p1(), (o = c4), (c4 = a1(t.containerInfo)), ml(t, e, n), (c4 = o)) : ml(t, e, n),
                      B(e),
                      a & 4)
                    ) {
                      if (im && om && i !== null && i.memoizedState.isDehydrated)
                        try {
                          v_(t.containerInfo);
                        } catch (t) {
                          H(e, e.return, t);
                        }
                      if (am) {
                        (a = t.containerInfo), (t = t.pendingChildren);
                        try {
                          vg(a, t), (y2 = !0);
                        } catch (t) {
                          H(e, e.return, t);
                        }
                      }
                    }
                    E2 && ((E2 = !1), gl(e)), (y2 = !1);
                    break;
                  case 4:
                    (i = T2),
                      (T2 = w2),
                      (o = Ts()),
                      r1
                        ? ((s = c4), (c4 = a1(e.stateNode.containerInfo)), ml(t, e, n), B(e), (c4 = s))
                        : (ml(t, e, n), B(e)),
                      y2 && r4 && (i4 = !0),
                      (y2 = o),
                      (T2 = i),
                      a & 4 && am && dc(e.stateNode, e, e.stateNode.pendingChildren);
                    break;
                  case 12:
                    ml(t, e, n), B(e);
                    break;
                  case 31:
                    ml(t, e, n),
                      B(e),
                      a & 4 && (t = e.updateQueue) !== null && ((e.updateQueue = null), pl(e, t));
                    break;
                  case 13:
                    ml(t, e, n),
                      B(e),
                      e.child.flags & 8192 &&
                        (e.memoizedState !== null) != (i !== null && i.memoizedState !== null) &&
                        (a3 = l0()),
                      a & 4 && (t = e.updateQueue) !== null && ((e.updateQueue = null), pl(e, t));
                    break;
                  case 22:
                    (o = e.memoizedState !== null), (s = i !== null && i.memoizedState !== null);
                    var c = w2,
                      l = J,
                      u = T2;
                    (w2 = c || o),
                      (T2 = u || o),
                      (J = l || s),
                      ml(t, e, n),
                      (J = l),
                      (T2 = u),
                      (w2 = c),
                      B(e),
                      a & 8192 &&
                        ((t = e.stateNode),
                        (t._visibility = o ? t._visibility & -2 : t._visibility | 1),
                        !o ||
                          i === null ||
                          s ||
                          w2 ||
                          J ||
                          ((t = _1 ? 2 : 0),
                          (n = s || J),
                          (i = w2),
                          (s = J),
                          (w2 = o || w2),
                          (J = n),
                          bl(e, t),
                          (w2 = i),
                          (J = s)),
                        im && (o || !T2) && il(e, o)),
                      a & 4 &&
                        (t = e.updateQueue) !== null &&
                        (a = t.retryQueue) !== null &&
                        ((t.retryQueue = null), pl(e, a));
                    break;
                  case 19:
                    ml(t, e, n),
                      B(e),
                      a & 4 && (t = e.updateQueue) !== null && ((e.updateQueue = null), pl(e, t));
                    break;
                  case 30:
                    a & 512 && (J || i === null || ws(i, i.return)),
                      (a = Ts()),
                      (o = r4),
                      (s = (n & 335544064) === n),
                      (c = e.memoizedProps),
                      (r4 = s && ce(c.default, c.update) !== `none`),
                      ml(t, e, n),
                      B(e),
                      s && i !== null && y2 && (e.flags |= 4),
                      (r4 = o),
                      (y2 = a);
                    break;
                  case 21:
                    break;
                  case 7:
                    a & 512 && (J || i === null || ws(i, i.return)),
                      i && i.stateNode !== null && dg(e, i.stateNode);
                  default:
                    ml(t, e, n), B(e);
                }
              }
              function B(e) {
                var t = e.flags;
                if (t & 2) {
                  try {
                    for (var n, i = e.return; i !== null; ) {
                      if (oc(i)) {
                        n = i;
                        break;
                      }
                      i = i.return;
                    }
                    i = null;
                    for (var a = e.return; a !== null; ) {
                      if (rc(a)) {
                        var o = a.stateNode;
                        i === null ? (i = [o]) : i.push(o);
                      }
                      if (nc(a)) break;
                      a = a.return;
                    }
                    var s = i;
                    if (im) {
                      if (n == null) throw Error(r(160));
                      switch (n.tag) {
                        case 27:
                          if (_1) {
                            var c = n.stateNode;
                            lc(e, sc(e), c, s);
                            break;
                          }
                        case 5:
                          var l = n.stateNode;
                          n.flags & 32 && (_h(l), (n.flags &= -33)), lc(e, sc(e), l, s);
                          break;
                        case 3:
                        case 4:
                          var u = n.stateNode.containerInfo;
                          cc(e, sc(e), u, s);
                          break;
                        default:
                          throw Error(r(161));
                      }
                    } else uc(e, s);
                  } catch (t) {
                    H(e, e.return, t);
                  }
                  e.flags &= -3;
                }
                t & 4096 && (e.flags &= -4097);
              }
              function gl(e) {
                if (e.subtreeFlags & 1024)
                  for (e = e.child; e !== null; ) {
                    var t = e;
                    gl(t), t.tag === 5 && t.flags & 1024 && wm(t.stateNode), (e = e.sibling);
                  }
              }
              function _l(e, t) {
                if (t.subtreeFlags & 9270) for (t = t.child; t !== null; ) vl(t, e), (t = t.sibling);
                else el(t, !1);
              }
              function vl(e, t) {
                var n = e.alternate;
                if (n === null) yc(e, !1);
                else
                  switch (e.tag) {
                    case 3:
                      if (((a4 = n4 = !1), mc(), _l(t, e), !n4 && !i4)) {
                        if ((e = S2) !== null)
                          for (var r = 0; r < e.length; r += 3) wh(e[r], e[r + 1], e[r + 2]);
                        Th(t.containerInfo), (a4 = !0);
                      }
                      S2 = null;
                      break;
                    case 5:
                      _l(t, e);
                      break;
                    case 4:
                      (r = n4), (n4 = !1), _l(t, e), n4 && (i4 = !0), (n4 = r);
                      break;
                    case 22:
                      e.memoizedState === null && (n.memoizedState === null ? _l(t, e) : yc(e, !1));
                      break;
                    case 30:
                      r = n4;
                      var i = mc();
                      (n4 = !1), _l(t, e), n4 && (e.flags |= 4);
                      var a = e.memoizedProps,
                        o = e.stateNode;
                      (t = S(a, o)), (o = S(n.memoizedProps, o));
                      var s = ce(a.default, a.update);
                      s === `none`
                        ? (n = !1)
                        : ((a = n.memoizedState),
                          (n.memoizedState = null),
                          (n = e.child),
                          (C2 = 0),
                          (n = Ec(e, n, t, o, s, a, !0)),
                          C2 !== (a === null ? 0 : a.length) && (e.flags |= 32)),
                        e.flags & 4 && n
                          ? (mu(e, e.memoizedProps.onUpdate), (S2 = i))
                          : i !== null && (i.push.apply(i, S2), (S2 = i)),
                        (n4 = e.flags & 32 ? !0 : r);
                      break;
                    default:
                      _l(t, e);
                  }
              }
              function yl(e, t) {
                if (t.subtreeFlags & 8772)
                  for (t = t.child; t !== null; ) rl(e, t.alternate, t), (t = t.sibling);
              }
              function bl(e, t) {
                for (e = e.child; e !== null; ) {
                  var n = e,
                    r = t;
                  switch (n.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      bs(4, n, n.return), bl(n, r);
                      break;
                    case 1:
                      ws(n, n.return);
                      var i = n.stateNode;
                      typeof i.componentWillUnmount == `function` && Ss(n, n.return, i), bl(n, r);
                      break;
                    case 27:
                      _1 && r & 2 && b1(n.stateNode, n.type, n.memoizedProps);
                    case 5:
                      ws(n, n.return), (n.tag !== 5 && n.tag !== 27) || tc(n), bl(n, r);
                      break;
                    case 6:
                      tc(n);
                      break;
                    case 26:
                      ws(n, n.return),
                        r1 && ((i = n.stateNode), n.memoizedState !== null || i === null || J || d1(i)),
                        bl(n, r);
                      break;
                    case 22:
                      n.memoizedState === null && bl(n, r);
                      break;
                    case 30:
                      ws(n, n.return), bl(n, r);
                      break;
                    case 7:
                      ws(n, n.return);
                    default:
                      bl(n, r);
                  }
                  e = e.sibling;
                }
              }
              function xl(e, t, n) {
                for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null; ) {
                  var r = t.alternate,
                    i = e,
                    a = t,
                    o = a.flags,
                    s = !!(n & 1);
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      xl(i, a, n), ys(4, a);
                      break;
                    case 1:
                      if ((xl(i, a, n), (r = a), typeof (i = r.stateNode).componentDidMount == `function`))
                        try {
                          i.componentDidMount();
                        } catch (e) {
                          H(r, r.return, e);
                        }
                      if (((r = a), (i = r.updateQueue) !== null)) {
                        var c = r.stateNode;
                        try {
                          var l = i.shared.hiddenCallbacks;
                          if (l !== null)
                            for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) bn(l[i], c);
                        } catch (e) {
                          H(r, r.return, e);
                        }
                      }
                      s && o & 64 && xs(a), Cs(a, a.return);
                      break;
                    case 27:
                      _1 && n & 2 && fc(a);
                    case 5:
                      (a.tag !== 5 && a.tag !== 27) || ec(a),
                        xl(i, a, n),
                        s && r === null && o & 4 && ic(a),
                        Cs(a, a.return);
                      break;
                    case 6:
                      ec(a);
                      break;
                    case 26:
                      r1 &&
                        ((c = a.stateNode),
                        a.memoizedState !== null || c === null || w2 || u1(a1(c.ownerDocument), a.type, c)),
                        xl(i, a, n),
                        s && r === null && o & 4 && ic(a),
                        Cs(a, a.return);
                      break;
                    case 12:
                      xl(i, a, n);
                      break;
                    case 31:
                      xl(i, a, n), s && o & 4 && ul(i, a);
                      break;
                    case 13:
                      xl(i, a, n), s && o & 4 && dl(i, a);
                      break;
                    case 22:
                      a.memoizedState === null && xl(i, a, n), Cs(a, a.return);
                      break;
                    case 30:
                      xl(i, a, n), Cs(a, a.return);
                      break;
                    case 7:
                      Cs(a, a.return);
                    default:
                      xl(i, a, n);
                  }
                  t = t.sibling;
                }
              }
              function Sl(e, t) {
                var n = null;
                e !== null &&
                  e.memoizedState !== null &&
                  e.memoizedState.cachePool !== null &&
                  (n = e.memoizedState.cachePool.pool),
                  (e = null),
                  t.memoizedState !== null &&
                    t.memoizedState.cachePool !== null &&
                    (e = t.memoizedState.cachePool.pool),
                  e !== n && (e != null && e.refCount++, n != null && ut(n));
              }
              function Cl(e, t) {
                (e = null),
                  t.alternate !== null && (e = t.alternate.memoizedState.cache),
                  (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && ut(e));
              }
              function wl(e, t, n, r) {
                var i = (n & 335544064) === n;
                if (t.subtreeFlags & (i ? 10262 : 10256))
                  for (t = t.child; t !== null; ) Tl(e, t, n, r), (t = t.sibling);
                else i && Tc(t);
              }
              function Tl(e, t, n, r) {
                var i = (n & 335544064) === n;
                i && t.alternate === null && t.return !== null && t.return.alternate !== null && wc(t);
                var a = t.flags;
                switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wl(e, t, n, r), a & 2048 && ys(9, t);
                    break;
                  case 1:
                    wl(e, t, n, r);
                    break;
                  case 3:
                    wl(e, t, n, r),
                      i && im && a4 && Eh(e.containerInfo),
                      a & 2048 &&
                        ((e = null),
                        t.alternate !== null && (e = t.alternate.memoizedState.cache),
                        (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && ut(e)));
                    break;
                  case 12:
                    if (a & 2048) {
                      wl(e, t, n, r), (e = t.stateNode);
                      try {
                        var o = t.memoizedProps,
                          s = o.id,
                          c = o.onPostCommit;
                        typeof c == `function` &&
                          c(s, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0);
                      } catch (e) {
                        H(t, t.return, e);
                      }
                    } else wl(e, t, n, r);
                    break;
                  case 31:
                  case 13:
                    wl(e, t, n, r);
                    break;
                  case 23:
                    break;
                  case 22:
                    (o = t.stateNode),
                      (s = t.alternate),
                      t.memoizedState === null
                        ? (i && s !== null && s.memoizedState !== null && wc(t),
                          o._visibility & 2
                            ? wl(e, t, n, r)
                            : ((o._visibility |= 2), El(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
                        : (i && s !== null && s.memoizedState === null && wc(s),
                          o._visibility & 2 ? wl(e, t, n, r) : eu(e, t)),
                      a & 2048 && Sl(s, t);
                    break;
                  case 24:
                    wl(e, t, n, r), a & 2048 && Cl(t.alternate, t);
                    break;
                  case 30:
                    i && (i = t.alternate) !== null && (_c(i.child, !0), _c(t.child, !0)), wl(e, t, n, r);
                    break;
                  default:
                    wl(e, t, n, r);
                }
              }
              function El(e, t, n, r, i) {
                for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null; ) {
                  var a = e,
                    o = t,
                    s = n,
                    c = r,
                    l = o.flags;
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      El(a, o, s, c, i), ys(8, o);
                      break;
                    case 23:
                      break;
                    case 22:
                      var u = o.stateNode;
                      o.memoizedState === null
                        ? ((u._visibility |= 2), El(a, o, s, c, i))
                        : u._visibility & 2
                          ? El(a, o, s, c, i)
                          : eu(a, o),
                        i && l & 2048 && Sl(o.alternate, o);
                      break;
                    case 24:
                      El(a, o, s, c, i), i && l & 2048 && Cl(o.alternate, o);
                      break;
                    default:
                      El(a, o, s, c, i);
                  }
                  t = t.sibling;
                }
              }
              function eu(e, t) {
                if (t.subtreeFlags & 10256)
                  for (t = t.child; t !== null; ) {
                    var n = e,
                      r = t,
                      i = r.flags;
                    switch (r.tag) {
                      case 22:
                        eu(n, r), i & 2048 && Sl(r.alternate, r);
                        break;
                      case 24:
                        eu(n, r), i & 2048 && Cl(r.alternate, r);
                        break;
                      default:
                        eu(n, r);
                    }
                    t = t.sibling;
                  }
              }
              function tu(e, t, n) {
                if (e.subtreeFlags & l4) for (e = e.child; e !== null; ) nu(e, t, n), (e = e.sibling);
              }
              function nu(e, t, n) {
                switch (e.tag) {
                  case 26:
                    if ((tu(e, t, n), e.flags & l4)) {
                      if (e.memoizedState !== null) g1(n, c4, e.memoizedState, e.memoizedProps);
                      else {
                        var r = e.stateNode,
                          i = e.type;
                        (e = e.memoizedProps), ((t & 335544128) === t || gm(i, e)) && ym(n, r, i, e);
                      }
                    }
                    break;
                  case 5:
                    tu(e, t, n),
                      e.flags & l4 &&
                        ((r = e.stateNode),
                        (i = e.type),
                        (e = e.memoizedProps),
                        ((t & 335544128) === t || gm(i, e)) && ym(n, r, i, e));
                    break;
                  case 3:
                  case 4:
                    r1
                      ? ((r = c4), (c4 = a1(e.stateNode.containerInfo)), tu(e, t, n), (c4 = r))
                      : tu(e, t, n);
                    break;
                  case 22:
                    e.memoizedState === null &&
                      ((r = e.alternate) !== null && r.memoizedState !== null
                        ? ((r = l4), (l4 = 16777216), tu(e, t, n), (l4 = r))
                        : tu(e, t, n));
                    break;
                  case 30:
                    (e.flags & l4) !== 0 &&
                      (r = e.memoizedProps.name) != null &&
                      r !== `auto` &&
                      ((i = e.stateNode), (i.paired = null), x2 === null && (x2 = new Map()), x2.set(r, i)),
                      tu(e, t, n);
                    break;
                  default:
                    tu(e, t, n);
                }
              }
              function ru(e) {
                var t = e.alternate;
                if (t !== null && (e = t.child) !== null) {
                  t.child = null;
                  do (t = e.sibling), (e.sibling = null), (e = t);
                  while (e !== null);
                }
              }
              function iu(e) {
                var t = e.deletions;
                if (e.flags & 16) {
                  if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                      var r = t[n];
                      (t4 = r), su(r, e);
                    }
                  ru(e);
                }
                if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) au(e), (e = e.sibling);
              }
              function au(e) {
                switch (e.tag) {
                  case 0:
                  case 11:
                  case 15:
                    iu(e), e.flags & 2048 && bs(9, e, e.return);
                    break;
                  case 3:
                  case 12:
                    iu(e);
                    break;
                  case 22:
                    var t = e.stateNode;
                    e.memoizedState !== null &&
                    t._visibility & 2 &&
                    (e.return === null || e.return.tag !== 13)
                      ? ((t._visibility &= -3), ou(e))
                      : iu(e);
                    break;
                  default:
                    iu(e);
                }
              }
              function ou(e) {
                var t = e.deletions;
                if (e.flags & 16) {
                  if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                      var r = t[n];
                      (t4 = r), su(r, e);
                    }
                  ru(e);
                }
                for (e = e.child; e !== null; ) {
                  switch ((t = e).tag) {
                    case 0:
                    case 11:
                    case 15:
                      bs(8, t, t.return), ou(t);
                      break;
                    case 22:
                      (n = t.stateNode)._visibility & 2 && ((n._visibility &= -3), ou(t));
                      break;
                    default:
                      ou(t);
                  }
                  e = e.sibling;
                }
              }
              function su(e, t) {
                for (; t4 !== null; ) {
                  var n = t4;
                  switch (n.tag) {
                    case 0:
                    case 11:
                    case 15:
                      bs(8, n, t);
                      break;
                    case 23:
                    case 22:
                      if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                        var r = n.memoizedState.cachePool.pool;
                        r != null && r.refCount++;
                      }
                      break;
                    case 24:
                      ut(n.memoizedState.cache);
                  }
                  if ((r = n.child) !== null) (r.return = n), (t4 = r);
                  else
                    for (n = e; t4 !== null; ) {
                      r = t4;
                      var i = r.sibling,
                        a = r.return;
                      if ((sl(r), r === n)) {
                        t4 = null;
                        break;
                      }
                      if (i !== null) {
                        (i.return = a), (t4 = i);
                        break;
                      }
                      t4 = a;
                    }
                }
              }
              function cu(e) {
                var t = sm(e);
                if (t != null) {
                  if (typeof t.memoizedProps[`data-testname`] != `string`) throw Error(r(364));
                  return t;
                }
                if ((e = th(e)) === null) throw Error(r(362));
                return e.stateNode.current;
              }
              function lu(e, t) {
                var n = e.tag;
                switch (t.$$typeof) {
                  case d4:
                    if (e.type === t.value) return !0;
                    break;
                  case f4:
                    e: {
                      for (t = t.value, e = [e, 0], n = 0; n < e.length; ) {
                        var i = e[n++],
                          a = i.tag,
                          o = e[n++],
                          s = t[o];
                        if ((a !== 5 && a !== 26 && a !== 27) || !ih(i)) {
                          for (; s != null && lu(i, s); ) o++, (s = t[o]);
                          if (o === t.length) {
                            t = !0;
                            break e;
                          }
                          for (i = i.child; i !== null; ) e.push(i, o), (i = i.sibling);
                        }
                      }
                      t = !1;
                    }
                    return t;
                  case p4:
                    if ((n === 5 || n === 26 || n === 27) && ah(e.stateNode, t.value)) return !0;
                    break;
                  case h4:
                    if (
                      (n === 5 || n === 6 || n === 26 || n === 27) &&
                      (e = rh(e)) !== null &&
                      0 <= e.indexOf(t.value)
                    )
                      return !0;
                    break;
                  case m4:
                    if (
                      (n === 5 || n === 26 || n === 27) &&
                      typeof (e = e.memoizedProps[`data-testname`]) == `string` &&
                      e.toLowerCase() === t.value.toLowerCase()
                    )
                      return !0;
                    break;
                  default:
                    throw Error(r(365));
                }
                return !1;
              }
              function uu(e) {
                switch (e.$$typeof) {
                  case d4:
                    return `<` + (u(e.value) || `Unknown`) + `>`;
                  case f4:
                    return `:has(` + (uu(e) || ``) + `)`;
                  case p4:
                    return `[role="` + e.value + `"]`;
                  case h4:
                    return `"` + e.value + `"`;
                  case m4:
                    return `[data-testname="` + e.value + `"]`;
                  default:
                    throw Error(r(365));
                }
              }
              function du(e, t) {
                var n = [];
                e = [e, 0];
                for (var r = 0; r < e.length; ) {
                  var i = e[r++],
                    a = i.tag,
                    o = e[r++],
                    s = t[o];
                  if ((a !== 5 && a !== 26 && a !== 27) || !ih(i)) {
                    for (; s != null && lu(i, s); ) o++, (s = t[o]);
                    if (o === t.length) n.push(i);
                    else for (i = i.child; i !== null; ) e.push(i, o), (i = i.sibling);
                  }
                }
                return n;
              }
              function fu(e, t) {
                if (!eh) throw Error(r(363));
                (e = cu(e)), (e = du(e, t)), (t = []), (e = Array.from(e));
                for (var n = 0; n < e.length; ) {
                  var i = e[n++],
                    a = i.tag;
                  if (a === 5 || a === 26 || a === 27) ih(i) || t.push(i.stateNode);
                  else for (i = i.child; i !== null; ) e.push(i), (i = i.sibling);
                }
                return t;
              }
              function V() {
                return Y & 2 && Q !== 0 ? Q & -Q : W.T === null ? dm() : yt();
              }
              function pu() {
                if (e3 === 0) {
                  if (!(Q & 536870912) || G) {
                    var e = r0;
                    !((r0 <<= 1) & 3932160) && (r0 = 262144), (e3 = e);
                  } else e3 = 536870912;
                }
                return (e = Ey.current) !== null && (e.flags |= 32), e3;
              }
              function mu(e, t) {
                if (t != null) {
                  var n = e.stateNode,
                    r = n.ref;
                  r === null && (r = n.ref = cg(S(e.memoizedProps, n))),
                    v3 === null && (v3 = []),
                    v3.push(t.bind(null, r));
                }
              }
              function hu(e, t, n) {
                ((e === X && ($ === 2 || $ === 9)) || e.cancelPendingCommit !== null) &&
                  (Su(e, 0), yu(e, Q, e3, !1)),
                  x(e, n),
                  (Y & 2 && e === X) ||
                    (e === X && (!(Y & 2) && (T4 |= n), C4 === 4 && yu(e, Q, e3, !1)), pt(e));
              }
              function gu(e, t, n) {
                if (Y & 6) throw Error(r(327));
                var i = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || g(e, t),
                  a = i ? rd(e, t) : td(e, t, !0),
                  o = i;
                do {
                  if (a === 0) {
                    b4 && !i && yu(e, t, 0, !1);
                    break;
                  }
                  if (((n = e.current.alternate), o && !vu(n))) (a = td(e, t, !1)), (o = !1);
                  else {
                    if (a === 2) {
                      if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
                      else
                        (s = e.pendingLanes & -536870913),
                          (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s);
                      if (s !== 0) {
                        t = s;
                        e: {
                          var c = e;
                          a = n3;
                          var l = om && c.current.memoizedState.isDehydrated;
                          if ((l && (Su(c, s).flags |= 256), (s = td(c, s, !1)) !== 2 && s !== 6)) {
                            if (x4 && !l) {
                              (c.errorRecoveryDisabledLanes |= o), (T4 |= o), (a = 4);
                              break e;
                            }
                            (o = r3), (r3 = a), o !== null && (r3 === null ? (r3 = o) : r3.push.apply(r3, o));
                          }
                          a = s;
                        }
                        if (((o = !1), a !== 2)) continue;
                      }
                    }
                    if (a === 1) {
                      Su(e, 0), yu(e, t, 0, !0);
                      break;
                    }
                    e: {
                      switch (((i = e), (o = a))) {
                        case 0:
                        case 1:
                          throw Error(r(345));
                        case 4:
                          if ((t & 4194048) !== t && (t & 62914560) !== t) break;
                        case 6:
                          yu(i, t, e3, !y4);
                          break e;
                        case 2:
                          r3 = null;
                          break;
                        case 3:
                        case 5:
                          break;
                        default:
                          throw Error(r(329));
                      }
                      if ((t & 62914560) === t && ((a = a3 + 300 - l0()), 10 < a)) {
                        if ((yu(i, t, e3, !y4), h(i, 0, !0) !== 0)) break e;
                        (p3 = t),
                          (i.timeoutHandle = em(
                            _u.bind(null, i, n, r3, c3, i3, t, e3, T4, t3, y4, o, `Throttled`, -0, 0),
                            a,
                          ));
                        break e;
                      }
                      _u(i, n, r3, c3, i3, t, e3, T4, t3, y4, o, null, -0, 0);
                    }
                    break;
                  }
                } while (1);
                pt(e);
              }
              function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
                e.timeoutHandle = nm;
                var m = t.subtreeFlags,
                  h = (a & 335544064) === a;
                (d = null),
                  (h || m & 8192 || (m & 16785408) == 16785408) &&
                  ((d = vm()),
                  (x2 = null),
                  nu(t, a, d),
                  h && bm(d, e.containerInfo),
                  (m = (a & 62914560) === a ? a3 - l0() : (a & 4194048) === a ? o3 - l0() : 0),
                  (m = xm(d, m)) !== null)
                    ? ((p3 = a),
                      (e.cancelPendingCommit = m(
                        ud.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
                      )),
                      yu(e, a, o, !l))
                    : ud(e, t, a, n, r, i, o, s, c, l, u, d);
              }
              function vu(e) {
                for (var t = e; ; ) {
                  var n = t.tag;
                  if (
                    (n === 0 || n === 11 || n === 15) &&
                    t.flags & 16384 &&
                    (n = t.updateQueue) !== null &&
                    (n = n.stores) !== null
                  )
                    for (var r = 0; r < n.length; r++) {
                      var i = n[r],
                        a = i.getSnapshot;
                      i = i.value;
                      try {
                        if (!y0(a(), i)) return !1;
                      } catch {
                        return !1;
                      }
                    }
                  if (((n = t.child), t.subtreeFlags & 16384 && n !== null)) (n.return = t), (t = n);
                  else {
                    if (t === e) break;
                    for (; t.sibling === null; ) {
                      if (t.return === null || t.return === e) return !0;
                      t = t.return;
                    }
                    (t.sibling.return = t.return), (t = t.sibling);
                  }
                }
                return !0;
              }
              function yu(e, t, n, r) {
                (t = _(e, t)),
                  (t &= ~E4),
                  (t &= ~T4),
                  (e.suspendedLanes |= t),
                  (e.pingedLanes &= ~t),
                  r && (e.warmLanes |= t),
                  (r = e.expirationTimes);
                for (var i = t; 0 < i; ) {
                  var a = 31 - E1(i),
                    o = 1 << a;
                  (r[a] = -1), (i &= ~o);
                }
                n !== 0 && te(e, n, t);
              }
              function bu() {
                return Y & 6 ? !0 : (mt(0, !1), !1);
              }
              function xu() {
                if (Z !== null) {
                  if ($ === 0) var e = Z.return;
                  else (e = Z), (yv = vv = null), hr(e), (hy = null), (gy = 0), (e = Z);
                  for (; e !== null; ) vs(e.alternate, e), (e = e.return);
                  Z = null;
                }
              }
              function Su(e, t) {
                var n = e.timeoutHandle;
                return (
                  n !== nm && ((e.timeoutHandle = nm), tm(n)),
                  (n = e.cancelPendingCommit) !== null && ((e.cancelPendingCommit = null), n()),
                  (p3 = 0),
                  xu(),
                  (X = e),
                  (Z = n = tf(e.current, null)),
                  (Q = t),
                  ($ = 0),
                  (v4 = null),
                  (y4 = !1),
                  (b4 = g(e, t)),
                  (x4 = !1),
                  (t3 = e3 = E4 = T4 = w4 = C4 = 0),
                  (r3 = n3 = null),
                  (i3 = !1),
                  (S4 = _(e, t)),
                  ln(),
                  n
                );
              }
              function Cu(e, t) {
                (K = null),
                  (W.H = d2),
                  t === uy || t === fy
                    ? ((t = rn()), ($ = 3))
                    : t === dy
                      ? ((t = rn()), ($ = 4))
                      : ($ = t === g2 ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1),
                  (v4 = t),
                  Z === null && ((C4 = 1), Ta(e, w(t, e.current)));
              }
              function wu() {
                var e = Ey.current;
                return e === null
                  ? !0
                  : (Q & 4194048) === Q
                    ? e2 === null
                    : (Q & 62914560) === Q || Q & 536870912
                      ? e === e2
                      : !1;
              }
              function Tu() {
                var e = W.H;
                return (W.H = d2), e === null ? d2 : e;
              }
              function Eu() {
                var e = W.A;
                return (W.A = u4), e;
              }
              function ed() {
                (C4 = 4),
                  y4 || ((Q & 4194048) !== Q && Ey.current !== null) || (b4 = !0),
                  (!(w4 & 0x7ffffff) && !(T4 & 0x7ffffff)) || X === null || yu(X, Q, e3, !1);
              }
              function td(e, t, n) {
                var r = Y;
                Y |= 2;
                var i = Tu(),
                  a = Eu();
                (X !== e || Q !== t) && ((c3 = null), Su(e, t)), (t = !1);
                var o = C4;
                e: do
                  try {
                    if ($ !== 0 && Z !== null) {
                      var s = Z,
                        c = v4;
                      switch ($) {
                        case 8:
                          xu(), (o = 6);
                          break e;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                          Ey.current === null && (t = !0);
                          var l = $;
                          if ((($ = 0), (v4 = null), sd(e, s, c, l), n && b4)) {
                            o = 0;
                            break e;
                          }
                          break;
                        default:
                          (l = $), ($ = 0), (v4 = null), sd(e, s, c, l);
                      }
                    }
                    nd(), (o = C4);
                    break;
                  } catch (t) {
                    Cu(e, t);
                  }
                while (1);
                return (
                  t && e.shellSuspendCounter++,
                  (yv = vv = null),
                  (Y = r),
                  (W.H = i),
                  (W.A = a),
                  Z === null && ((X = null), (Q = 0), ln()),
                  o
                );
              }
              function nd() {
                for (; Z !== null; ) ad(Z);
              }
              function rd(e, t) {
                var n = Y;
                Y |= 2;
                var i = Tu(),
                  a = Eu();
                X !== e || Q !== t ? ((c3 = null), (s3 = l0() + 500), Su(e, t)) : (b4 = g(e, t));
                e: do
                  try {
                    if ($ !== 0 && Z !== null) {
                      t = Z;
                      var o = v4;
                      t: switch ($) {
                        case 1:
                          ($ = 0), (v4 = null), sd(e, t, o, 1);
                          break;
                        case 2:
                        case 9:
                          if (en(o)) {
                            ($ = 0), (v4 = null), od(t);
                            break;
                          }
                          (t = function () {
                            ($ !== 2 && $ !== 9) || X !== e || ($ = 7), pt(e);
                          }),
                            o.then(t, t);
                          break e;
                        case 3:
                          $ = 7;
                          break e;
                        case 4:
                          $ = 5;
                          break e;
                        case 7:
                          en(o) ? (($ = 0), (v4 = null), od(t)) : (($ = 0), (v4 = null), sd(e, t, o, 7));
                          break;
                        case 5:
                          var s = null;
                          switch (Z.tag) {
                            case 26:
                              s = Z.memoizedState;
                            case 5:
                            case 27:
                              var c = Z,
                                l = c.type,
                                u = c.pendingProps;
                              if (s ? h1(s) : _m(c.stateNode, l, u)) {
                                ($ = 0), (v4 = null);
                                var d = c.sibling;
                                if (d !== null) Z = d;
                                else {
                                  var f = c.return;
                                  f === null ? (Z = null) : ((Z = f), cd(f));
                                }
                                break t;
                              }
                          }
                          ($ = 0), (v4 = null), sd(e, t, o, 5);
                          break;
                        case 6:
                          ($ = 0), (v4 = null), sd(e, t, o, 6);
                          break;
                        case 8:
                          xu(), (C4 = 6);
                          break e;
                        default:
                          throw Error(r(462));
                      }
                    }
                    id();
                    break;
                  } catch (t) {
                    Cu(e, t);
                  }
                while (1);
                return (
                  (yv = vv = null),
                  (W.H = i),
                  (W.A = a),
                  (Y = n),
                  Z === null ? ((X = null), (Q = 0), ln(), C4) : 0
                );
              }
              function id() {
                for (; Z !== null && !s0(); ) ad(Z);
              }
              function ad(e) {
                var t = is(e.alternate, e, S4);
                (e.memoizedProps = e.pendingProps), t === null ? cd(e) : (Z = t);
              }
              function od(e) {
                var t = e,
                  n = t.alternate;
                switch (t.tag) {
                  case 15:
                  case 0:
                    t = _o(n, t, t.pendingProps, t.type, void 0, Q);
                    break;
                  case 11:
                    t = _o(n, t, t.pendingProps, t.type.render, t.ref, Q);
                    break;
                  case 5:
                    hr(t);
                    var r = t;
                    om &&
                      r === fv &&
                      (G
                        ? (Se(r), r.tag === 5 && r.stateNode != null && (pv = r.stateNode))
                        : (Se(r), (G = !0)));
                  default:
                    vs(n, t), (t = Z = nf(t, S4)), (t = is(n, t, S4));
                }
                (e.memoizedProps = e.pendingProps), t === null ? cd(e) : (Z = t);
              }
              function sd(e, t, n, r) {
                (yv = vv = null), hr(t), (hy = null), (gy = 0);
                var i = t.return;
                try {
                  if (ro(e, i, t, n, Q)) {
                    (C4 = 1), Ta(e, w(n, e.current)), (Z = null);
                    return;
                  }
                } catch (t) {
                  if (i !== null) throw ((Z = i), t);
                  (C4 = 1), Ta(e, w(n, e.current)), (Z = null);
                  return;
                }
                t.flags & 32768
                  ? (G || r === 1
                      ? (e = !0)
                      : b4 || Q & 536870912
                        ? (e = !1)
                        : ((y4 = e = !0),
                          (r === 2 || r === 9 || r === 3 || r === 6) &&
                            (r = Ey.current) !== null &&
                            r.tag === 13 &&
                            (r.flags |= 16384)),
                    ld(t, e))
                  : cd(t);
              }
              function cd(e) {
                var t = e;
                do {
                  if (t.flags & 32768) {
                    ld(t, y4);
                    return;
                  }
                  e = t.return;
                  var n = gs(t.alternate, t, S4);
                  if (n !== null) {
                    Z = n;
                    return;
                  }
                  if ((t = t.sibling) !== null) {
                    Z = t;
                    return;
                  }
                  Z = t = e;
                } while (t !== null);
                C4 === 0 && (C4 = 5);
              }
              function ld(e, t) {
                do {
                  var n = _s(e.alternate, e);
                  if (n !== null) {
                    (n.flags &= 32767), (Z = n);
                    return;
                  }
                  if (
                    ((n = e.return) !== null &&
                      ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
                    !t && (e = e.sibling) !== null)
                  ) {
                    Z = e;
                    return;
                  }
                  Z = e = n;
                } while (e !== null);
                (C4 = 6), (Z = null);
              }
              function ud(e, t, n, i, a, o, s, c, l, u, d, f) {
                e.cancelPendingCommit = null;
                do vd();
                while (u3 !== 0);
                if (Y & 6) throw Error(r(327));
                if (t !== null) {
                  if (t === e.current) throw Error(r(177));
                  e === X && ((Z = X = null), (Q = 0)),
                    (f3 = t),
                    (d3 = e),
                    (p3 = n),
                    (h3 = a),
                    (g3 = i),
                    dd(e, t, n, s, c, l, f);
                }
              }
              function dd(e, t, n, r, i, a, o) {
                var s = t.lanes | t.childLanes;
                if (
                  ((m3 = s),
                  (s |= xy),
                  ee(e, n, s, r, i, a),
                  (v3 = null),
                  (n & 335544064) === n
                    ? ((y3 = (function (e) {
                        var t = e.transitionTypes;
                        return (e.transitionTypes = null), t;
                      })(e)),
                      (r = 10262))
                    : ((y3 = null), (r = 10256)),
                  (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
                    ? ((e.callbackNode = null),
                      (e.callbackPriority = 0),
                      (function (e, t) {
                        return a0(e, t);
                      })(f0, function () {
                        return yd(), null;
                      }))
                    : ((e.callbackNode = null), (e.callbackPriority = 0)),
                  (b2 = !1),
                  (r = !!(t.flags & 13878)),
                  t.subtreeFlags & 13878 || r)
                ) {
                  (r = W.T), (W.T = null), (i = um()), lm(2), (a = Y), (Y |= 4);
                  try {
                    tl(e, t, n);
                  } finally {
                    (Y = a), lm(i), (W.T = r);
                  }
                }
                (u3 = 1),
                  b2
                    ? (_3 = ag(o, e.containerInfo, y3, md, hd, pd, gd, yd, fd, null, null))
                    : (md(), hd(), gd());
              }
              function fd(e) {
                u3 !== 0 && (0, d3.onRecoverableError)(e, { componentStack: null });
              }
              function pd() {
                u3 === 3 && ((u3 = 0), vl(f3, d3), (u3 = 4));
              }
              function md() {
                if (u3 === 1) {
                  u3 = 0;
                  var e = d3,
                    t = f3,
                    n = p3,
                    r = !!(t.flags & 13878);
                  if (t.subtreeFlags & 13878 || r) {
                    (r = W.T), (W.T = null);
                    var i = um();
                    lm(2);
                    var a = Y;
                    Y |= 4;
                    try {
                      (r4 = i4 = !1), hl(t, e, n), xp(e.containerInfo);
                    } finally {
                      (Y = a), lm(i), (W.T = r);
                    }
                  }
                  (e.current = t), (u3 = 2);
                }
              }
              function hd() {
                if (u3 === 2) {
                  u3 = 0;
                  var e = d3,
                    t = f3,
                    n = !!(t.flags & 8772);
                  if (t.subtreeFlags & 8772 || n) {
                    (n = W.T), (W.T = null);
                    var r = um();
                    lm(2);
                    var i = Y;
                    Y |= 4;
                    try {
                      rl(e, t.alternate, t);
                    } finally {
                      (Y = i), lm(r), (W.T = n);
                    }
                  }
                  u3 = 3;
                }
              }
              function gd() {
                if (u3 === 4 || u3 === 3) {
                  u3 = 0;
                  var e = _3;
                  (_3 = null), c0();
                  var t = d3,
                    n = f3,
                    r = p3,
                    i = g3,
                    a = (r & 335544064) === r ? 10262 : 10256;
                  if (
                    ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
                      ? (u3 = 5)
                      : ((u3 = 0), (f3 = d3 = null), _d(t, t.pendingLanes)),
                    (a = t.pendingLanes) === 0 && (l3 = null),
                    ae(r),
                    (n = n.stateNode),
                    _0 && typeof _0.onCommitFiberRoot == `function`)
                  )
                    try {
                      _0.onCommitFiberRoot(g0, n, void 0, (n.current.flags & 128) == 128);
                    } catch {}
                  if (i !== null) {
                    (n = W.T), (a = um()), lm(2), (W.T = null);
                    try {
                      for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
                        var c = i[s];
                        o(c.value, { componentStack: c.stack });
                      }
                    } finally {
                      (W.T = n), lm(a);
                    }
                  }
                  if (
                    ((i = v3),
                    (o = y3),
                    (y3 = null),
                    i !== null && ((v3 = null), o === null && (o = []), e !== null))
                  )
                    for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && sg(e, n);
                  p3 & 3 && vd(),
                    pt(t),
                    (a = t.pendingLanes),
                    r & 261930 && a & 42 ? (t === x3 ? b3++ : ((b3 = 0), (x3 = t))) : ((b3 = 0), (x3 = null)),
                    om && S_(),
                    mt(0, !1);
                }
              }
              function _d(e, t) {
                (e.pooledCacheLanes &= t) === 0 &&
                  (t = e.pooledCache) != null &&
                  ((e.pooledCache = null), ut(t));
              }
              function vd() {
                return _3 !== null && (og(_3), (_3 = null)), md(), hd(), gd(), yd();
              }
              function yd() {
                if (u3 !== 5) return !1;
                var e = d3,
                  t = m3;
                m3 = 0;
                var n = ae(p3),
                  i = 32 > n ? 32 : n;
                n = W.T;
                var a = um();
                try {
                  lm(i), (W.T = null), (i = h3), (h3 = null);
                  var o = d3,
                    s = p3;
                  if (((u3 = 0), (f3 = d3 = null), (p3 = 0), Y & 6)) throw Error(r(331));
                  var c = Y;
                  if (
                    ((Y |= 4),
                    au(o.current),
                    Tl(o, o.current, s, i),
                    (Y = c),
                    mt(0, !1),
                    _0 && typeof _0.onPostCommitFiberRoot == `function`)
                  )
                    try {
                      _0.onPostCommitFiberRoot(g0, o);
                    } catch {}
                  return !0;
                } finally {
                  lm(a), (W.T = n), _d(e, t);
                }
              }
              function bd(e, t, n) {
                (t = w(n, t)), (t = eo(e.stateNode, t, 2)), (e = gn(e, t, 2)) !== null && (x(e, 2), pt(e));
              }
              function H(e, t, n) {
                if (e.tag === 3) bd(e, e, n);
                else
                  for (; t !== null; ) {
                    if (t.tag === 3) {
                      bd(t, e, n);
                      break;
                    }
                    if (t.tag === 1) {
                      var r = t.stateNode;
                      if (
                        typeof t.type.getDerivedStateFromError == `function` ||
                        (typeof r.componentDidCatch == `function` && (l3 === null || !l3.has(r)))
                      ) {
                        (e = w(n, e)),
                          (n = to(2)),
                          (r = gn(t, n, 2)) !== null && (no(n, r, t, e), x(r, 2), pt(r));
                        break;
                      }
                    }
                    t = t.return;
                  }
              }
              function xd(e, t, n) {
                var r = e.pingCache;
                if (r === null) {
                  r = e.pingCache = new _4();
                  var i = new Set();
                  r.set(t, i);
                } else (i = r.get(t)) === void 0 && ((i = new Set()), r.set(t, i));
                i.has(n) || ((x4 = !0), i.add(n), (e = Sd.bind(null, e, t, n)), t.then(e, e));
              }
              function Sd(e, t, n) {
                var r = e.pingCache;
                r !== null && r.delete(t),
                  (e.pingedLanes |= e.suspendedLanes & n),
                  (e.warmLanes &= ~n),
                  X === e &&
                    (Q & n) === n &&
                    ((C4 === 4 || (C4 === 3 && (Q & 62914560) === Q && 300 > l0() - a3)) && !(Y & 2)
                      ? Su(e, 0)
                      : (E4 |= n),
                    t3 === Q && (t3 = 0)),
                  pt(e);
              }
              function Cd(e, t) {
                t === 0 && (t = y()), (e = A(e, t)) !== null && (x(e, t), pt(e));
              }
              function wd(e) {
                var t = e.memoizedState,
                  n = 0;
                t !== null && (n = t.retryLane), Cd(e, n);
              }
              function Td(e, t) {
                var n = 0;
                switch (e.tag) {
                  case 31:
                  case 13:
                    var i = e.stateNode,
                      a = e.memoizedState;
                    a !== null && (n = a.retryLane);
                    break;
                  case 19:
                    i = e.stateNode;
                    break;
                  case 22:
                    i = e.stateNode._retryCache;
                    break;
                  default:
                    throw Error(r(314));
                }
                i !== null && i.delete(t), Cd(e, n);
              }
              function Ed(e, t, n, r) {
                (this.tag = e),
                  (this.key = n),
                  (this.sibling =
                    this.child =
                    this.return =
                    this.stateNode =
                    this.type =
                    this.elementType =
                      null),
                  (this.index = 0),
                  (this.refCleanup = this.ref = null),
                  (this.pendingProps = t),
                  (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
                  (this.mode = r),
                  (this.subtreeFlags = this.flags = 0),
                  (this.deletions = null),
                  (this.childLanes = this.lanes = 0),
                  (this.alternate = null);
              }
              function ef(e) {
                return !(!(e = e.prototype) || !e.isReactComponent);
              }
              function tf(e, n) {
                var r = e.alternate;
                return (
                  r === null
                    ? ((r = t(e.tag, n, e.key, e.mode)),
                      (r.elementType = e.elementType),
                      (r.type = e.type),
                      (r.stateNode = e.stateNode),
                      (r.alternate = e),
                      (e.alternate = r))
                    : ((r.pendingProps = n),
                      (r.type = e.type),
                      (r.flags = 0),
                      (r.subtreeFlags = 0),
                      (r.deletions = null)),
                  (r.flags = e.flags & 0x47f00000),
                  (r.childLanes = e.childLanes),
                  (r.lanes = e.lanes),
                  (r.child = e.child),
                  (r.memoizedProps = e.memoizedProps),
                  (r.memoizedState = e.memoizedState),
                  (r.updateQueue = e.updateQueue),
                  (n = e.dependencies),
                  (r.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
                  (r.sibling = e.sibling),
                  (r.index = e.index),
                  (r.ref = e.ref),
                  (r.refCleanup = e.refCleanup),
                  r
                );
              }
              function nf(e, t) {
                e.flags &= 0x47f00002;
                var n = e.alternate;
                return (
                  n === null
                    ? ((e.childLanes = 0),
                      (e.lanes = t),
                      (e.child = null),
                      (e.subtreeFlags = 0),
                      (e.memoizedProps = null),
                      (e.memoizedState = null),
                      (e.updateQueue = null),
                      (e.dependencies = null),
                      (e.stateNode = null))
                    : ((e.childLanes = n.childLanes),
                      (e.lanes = n.lanes),
                      (e.child = n.child),
                      (e.subtreeFlags = 0),
                      (e.deletions = null),
                      (e.memoizedProps = n.memoizedProps),
                      (e.memoizedState = n.memoizedState),
                      (e.updateQueue = n.updateQueue),
                      (e.type = n.type),
                      (t = n.dependencies),
                      (e.dependencies =
                        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext })),
                  e
                );
              }
              function rf(e, n, i, a, o, s) {
                var c = 0;
                if (typeof (a = e) == `function`) ef(a) && (c = 1);
                else if (typeof a == `string`)
                  c =
                    r1 && _1
                      ? i1(e, i, cv.current)
                        ? 26
                        : x1(e)
                          ? 27
                          : 5
                      : r1
                        ? i1(e, i, cv.current)
                          ? 26
                          : 5
                        : _1 && x1(e)
                          ? 27
                          : 5;
                else
                  e: switch (a) {
                    case ap:
                      return (e = t(31, i, n, o)), (e.elementType = ap), (e.lanes = s), e;
                    case Sf:
                      return af(i.children, o, s, n);
                    case Cf:
                      (c = 8), (o |= 24);
                      break;
                    case wf:
                      return (e = t(12, i, n, o | 2)), (e.elementType = wf), (e.lanes = s), e;
                    case tp:
                      return (e = t(13, i, n, o)), (e.elementType = tp), (e.lanes = s), e;
                    case np:
                      return (e = t(19, i, n, o)), (e.elementType = np), (e.lanes = s), e;
                    case op:
                    case cp:
                      return (
                        (e = o | 32),
                        (e = t(30, i, n, e)),
                        (e.elementType = cp),
                        (e.lanes = s),
                        (e.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
                        e
                      );
                    default:
                      if (typeof a == `object` && a)
                        switch (a.$$typeof) {
                          case Ef:
                            c = 10;
                            break e;
                          case Tf:
                            c = 9;
                            break e;
                          case ep:
                            c = 11;
                            break e;
                          case rp:
                            c = 14;
                            break e;
                          case ip:
                            (c = 16), (a = null);
                            break e;
                        }
                      (c = 29), (i = Error(r(130, e === null ? `null` : typeof e, ``))), (a = null);
                  }
                return (n = t(c, i, n, o)), (n.elementType = e), (n.type = a), (n.lanes = s), n;
              }
              function af(e, n, r, i) {
                return (e = t(7, e, i, n)), (e.lanes = r), e;
              }
              function of(e, n, r) {
                return (e = t(6, e, null, n)), (e.lanes = r), e;
              }
              function sf(e) {
                var n = t(18, null, null, 0);
                return (n.stateNode = e), n;
              }
              function cf(e, n, r) {
                return (
                  (n = t(4, e.children === null ? [] : e.children, e.key, n)),
                  (n.lanes = r),
                  (n.stateNode = {
                    containerInfo: e.containerInfo,
                    pendingChildren: null,
                    implementation: e.implementation,
                  }),
                  n
                );
              }
              function lf(e, t, n, r, i, a, o, s, c) {
                (this.tag = 1),
                  (this.containerInfo = e),
                  (this.pingCache = this.current = this.pendingChildren = null),
                  (this.timeoutHandle = nm),
                  (this.callbackNode =
                    this.next =
                    this.pendingContext =
                    this.context =
                    this.cancelPendingCommit =
                      null),
                  (this.callbackPriority = 0),
                  (this.expirationTimes = b(-1)),
                  (this.entangledLanes =
                    this.shellSuspendCounter =
                    this.errorRecoveryDisabledLanes =
                    this.expiredLanes =
                    this.warmLanes =
                    this.pingedLanes =
                    this.suspendedLanes =
                    this.pendingLanes =
                      0),
                  (this.entanglements = b(0)),
                  (this.hiddenUpdates = b(null)),
                  (this.identifierPrefix = r),
                  (this.onUncaughtError = i),
                  (this.onCaughtError = a),
                  (this.onRecoverableError = o),
                  (this.pooledCache = null),
                  (this.pooledCacheLanes = 0),
                  (this.formState = c),
                  (this.transitionTypes = null),
                  (this.incompleteTransitions = new Map());
              }
              function uf(e, n, r, i, a, o, s, c, l, u, d, f) {
                return (
                  (e = new lf(e, n, r, s, l, u, d, f, c)),
                  (n = 1),
                  o === !0 && (n |= 24),
                  (o = t(3, null, null, n)),
                  (e.current = o),
                  (o.stateNode = e),
                  (n = lt()),
                  n.refCount++,
                  (e.pooledCache = n),
                  n.refCount++,
                  (o.memoizedState = { element: i, isDehydrated: r, cache: n }),
                  pn(o),
                  e
                );
              }
              function df(e) {
                return e ? (e = T1) : T1;
              }
              function ff(e) {
                var t = e._reactInternals;
                if (t === void 0)
                  throw typeof e.render == `function`
                    ? Error(r(188))
                    : ((e = Object.keys(e).join(`,`)), Error(r(268, e)));
                return (e = o(t)), (e = e === null ? null : s(e)) === null ? null : _p(e.stateNode);
              }
              function pf(e, t, n, r, i, a) {
                (i = df(i)),
                  r.context === null ? (r.context = i) : (r.pendingContext = i),
                  (r = hn(t)),
                  (r.payload = { element: n }),
                  (a = a === void 0 ? null : a) !== null && (r.callback = a),
                  (n = gn(e, r, t)) !== null && (hu(n, e, t), _n(n, e, t));
              }
              function mf(e, t) {
                if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
                  var n = e.retryLane;
                  e.retryLane = n !== 0 && n < t ? n : t;
                }
              }
              function hf(e, t) {
                mf(e, t), (e = e.alternate) && mf(e, t);
              }
              var U = {},
                gf = wn.default,
                _f = ir.default,
                vf = Object.assign,
                yf = Symbol.for(`react.element`),
                bf = Symbol.for(`react.transitional.element`),
                xf = Symbol.for(`react.portal`),
                Sf = Symbol.for(`react.fragment`),
                Cf = Symbol.for(`react.strict_mode`),
                wf = Symbol.for(`react.profiler`),
                Tf = Symbol.for(`react.consumer`),
                Ef = Symbol.for(`react.context`),
                ep = Symbol.for(`react.forward_ref`),
                tp = Symbol.for(`react.suspense`),
                np = Symbol.for(`react.suspense_list`),
                rp = Symbol.for(`react.memo`),
                ip = Symbol.for(`react.lazy`),
                ap = Symbol.for(`react.activity`),
                op = Symbol.for(`react.legacy_hidden`),
                sp = Symbol.for(`react.memo_cache_sentinel`),
                cp = Symbol.for(`react.view_transition`),
                lp = Symbol.for(`react.recoverable`),
                up = Symbol.iterator,
                dp = Symbol.for(`react.optimistic_key`),
                fp = Symbol.for(`react.client.reference`),
                pp = Array.isArray,
                W = gf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
                mp = e.rendererVersion,
                hp = e.rendererPackageName,
                gp = e.extraDevToolsConfig,
                _p = e.getPublicInstance,
                vp = e.getRootHostContext,
                yp = e.getChildHostContext,
                bp = e.prepareForCommit,
                xp = e.resetAfterCommit,
                Sp = e.createInstance;
              e.cloneMutableInstance;
              var Cp = e.appendInitialChild,
                wp = e.finalizeInitialChildren,
                Tp = e.shouldSetTextContent,
                Ep = e.createTextInstance;
              e.cloneMutableTextInstance;
              var em = e.scheduleTimeout,
                tm = e.cancelTimeout,
                nm = e.noTimeout,
                rm = e.isPrimaryRenderer;
              e.warnsIfNotActing;
              var im = e.supportsMutation,
                am = e.supportsPersistence,
                om = e.supportsHydration,
                sm = e.getInstanceFromNode;
              e.beforeActiveInstanceBlur;
              var cm = e.preparePortalMount;
              e.prepareScopeUpdate, e.getInstanceFromScope;
              var lm = e.setCurrentUpdatePriority,
                um = e.getCurrentUpdatePriority,
                dm = e.resolveUpdatePriority;
              e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
              var fm = e.shouldAttemptEagerTransition,
                pm = e.detachDeletedInstance;
              e.requestPostPaintCallback;
              var mm = e.maySuspendCommit,
                hm = e.maySuspendCommitOnUpdate,
                gm = e.maySuspendCommitInSyncRender,
                _m = e.preloadInstance,
                vm = e.startSuspendingCommit,
                ym = e.suspendInstance,
                bm = e.suspendOnActiveViewTransition,
                xm = e.waitForCommitToBeReady;
              e.getSuspendedCommitReason;
              var Sm = e.NotPendingTransition,
                Cm = e.HostTransitionContext,
                wm = e.resetFormInstance;
              e.bindToConsole;
              var Tm = e.supportsMicrotasks,
                Em = e.scheduleMicrotask,
                eh = e.supportsTestSelectors,
                th = e.findFiberRoot,
                nh = e.getBoundingRect,
                rh = e.getTextContent,
                ih = e.isHiddenSubtree,
                ah = e.matchAccessibilityRole,
                oh = e.setFocusIfFocusable,
                sh = e.setupIntersectionObserver,
                ch = e.appendChild,
                lh = e.appendChildToContainer,
                uh = e.commitTextUpdate,
                dh = e.commitMount,
                fh = e.commitUpdate,
                ph = e.insertBefore,
                mh = e.insertInContainerBefore,
                hh = e.removeChild,
                gh = e.removeChildFromContainer,
                _h = e.resetTextContent,
                vh = e.hideInstance,
                yh = e.hideTextInstance,
                bh = e.unhideInstance,
                xh = e.unhideTextInstance,
                Sh = e.applyViewTransitionName,
                Ch = e.restoreViewTransitionName,
                wh = e.cancelViewTransitionName,
                Th = e.cancelRootViewTransitionName,
                Eh = e.restoreRootViewTransitionName;
              e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
              var eg = e.measureInstance,
                tg = e.measureClonedInstance,
                ng = e.wasInstanceInViewport,
                rg = e.hasInstanceChanged,
                ig = e.hasInstanceAffectedParent,
                ag = e.startViewTransition;
              e.startGestureTransition;
              var og = e.stopViewTransition,
                sg = e.addViewTransitionFinishedListener;
              e.getCurrentGestureOffset;
              var cg = e.createViewTransitionInstance,
                lg = e.clearContainer,
                ug = e.createFragmentInstance,
                dg = e.updateFragmentInstanceFiber,
                fg = e.commitNewChildToFragmentInstance,
                pg = e.deleteChildFromFragmentInstance,
                mg = e.cloneInstance,
                hg = e.createContainerChildSet,
                gg = e.appendChildToContainerChildSet,
                _g = e.finalizeContainerChildren,
                vg = e.replaceContainerChildren,
                yg = e.cloneHiddenInstance,
                bg = e.cloneHiddenTextInstance,
                xg = e.isSuspenseInstancePending,
                Sg = e.isSuspenseInstanceFallback,
                Cg = e.getSuspenseInstanceFallbackErrorDetails,
                wg = e.registerSuspenseInstanceRetry,
                Tg = e.canHydrateFormStateMarker,
                Eg = e.isFormStateMarkerMatching,
                e_ = e.getNextHydratableSibling,
                t_ = e.getNextHydratableSiblingAfterSingleton,
                n_ = e.getFirstHydratableChild,
                r_ = e.getFirstHydratableChildWithinContainer,
                i_ = e.getFirstHydratableChildWithinActivityInstance,
                a_ = e.getFirstHydratableChildWithinSuspenseInstance,
                o_ = e.getFirstHydratableChildWithinSingleton,
                s_ = e.canHydrateInstance,
                c_ = e.canHydrateTextInstance,
                l_ = e.canHydrateActivityInstance,
                u_ = e.canHydrateSuspenseInstance,
                d_ = e.hydrateInstance,
                f_ = e.hydrateTextInstance,
                p_ = e.hydrateActivityInstance,
                m_ = e.hydrateSuspenseInstance,
                h_ = e.getNextHydratableInstanceAfterActivityInstance,
                g_ = e.getNextHydratableInstanceAfterSuspenseInstance,
                __ = e.commitHydratedInstance,
                v_ = e.commitHydratedContainer,
                y_ = e.commitHydratedActivityInstance,
                b_ = e.commitHydratedSuspenseInstance,
                x_ = e.finalizeHydratedChildren,
                S_ = e.flushHydrationEvents;
              e.clearActivityBoundary;
              var C_ = e.clearSuspenseBoundary;
              e.clearActivityBoundaryFromContainer;
              var w_ = e.clearSuspenseBoundaryFromContainer,
                T_ = e.hideDehydratedBoundary,
                E_ = e.unhideDehydratedBoundary,
                e1 = e.shouldDeleteUnhydratedTailInstances;
              e.diffHydratedPropsForDevWarnings,
                e.diffHydratedTextForDevWarnings,
                e.describeHydratableInstanceForDevWarnings;
              var t1 = e.validateHydratableInstance,
                n1 = e.validateHydratableTextInstance,
                r1 = e.supportsResources,
                i1 = e.isHostHoistableType,
                a1 = e.getHoistableRoot,
                o1 = e.getResource,
                s1 = e.acquireResource,
                c1 = e.releaseResource,
                l1 = e.hydrateHoistable,
                u1 = e.mountHoistable,
                d1 = e.unmountHoistable,
                f1 = e.createHoistableInstance,
                p1 = e.prepareToCommitHoistables,
                m1 = e.mayResourceSuspendCommit,
                h1 = e.preloadResource,
                g1 = e.suspendResource,
                _1 = e.supportsSingletons,
                v1 = e.resolveSingletonInstance,
                y1 = e.acquireSingletonInstance,
                b1 = e.releaseSingletonInstance,
                x1 = e.isHostSingletonType,
                S1 = e.isSingletonScope,
                C1 = [],
                w1 = -1,
                T1 = {},
                E1 = Math.clz32
                  ? Math.clz32
                  : function (e) {
                      return (e >>>= 0) == 0 ? 32 : (31 - ((e0(e) / t0) | 0)) | 0;
                    },
                e0 = Math.log,
                t0 = Math.LN2,
                n0 = 256,
                r0 = 262144,
                i0 = 4194304,
                a0 = _f.unstable_scheduleCallback,
                o0 = _f.unstable_cancelCallback,
                s0 = _f.unstable_shouldYield,
                c0 = _f.unstable_requestPaint,
                l0 = _f.unstable_now,
                u0 = _f.unstable_ImmediatePriority,
                d0 = _f.unstable_UserBlockingPriority,
                f0 = _f.unstable_NormalPriority,
                p0 = _f.unstable_IdlePriority,
                m0 = _f.log,
                h0 = _f.unstable_setDisableYieldValue,
                g0 = null,
                _0 = null,
                v0 = 0,
                y0 =
                  typeof Object.is == `function`
                    ? Object.is
                    : function (e, t) {
                        return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
                      },
                b0 =
                  typeof reportError == `function`
                    ? reportError
                    : function (e) {
                        if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                          var t = new window.ErrorEvent(`error`, {
                            bubbles: !0,
                            cancelable: !0,
                            message:
                              typeof e == `object` && e && typeof e.message == `string`
                                ? String(e.message)
                                : String(e),
                            error: e,
                          });
                          if (!window.dispatchEvent(t)) return;
                        } else if (typeof process == `object` && typeof process.emit == `function`) {
                          process.emit(`uncaughtException`, e);
                          return;
                        }
                        console.error(e);
                      },
                x0 = Object.prototype.hasOwnProperty,
                S0,
                C0,
                w0 = !1,
                T0 = new WeakMap(),
                E0 = [],
                ev = 0,
                tv = null,
                nv = 0,
                rv = [],
                iv = 0,
                av = null,
                ov = 1,
                sv = ``,
                cv = d(null),
                lv = d(null),
                uv = d(null),
                dv = d(null),
                fv = null,
                pv = null,
                G = !1,
                mv = null,
                hv = !1,
                gv = Error(r(519)),
                _v = d(null),
                vv = null,
                yv = null,
                bv =
                  typeof AbortController < `u`
                    ? AbortController
                    : function () {
                        var e = [],
                          t = (this.signal = {
                            aborted: !1,
                            addEventListener: function (t, n) {
                              e.push(n);
                            },
                          });
                        this.abort = function () {
                          (t.aborted = !0),
                            e.forEach(function (e) {
                              return e();
                            });
                        };
                      },
                xv = _f.unstable_scheduleCallback,
                Sv = _f.unstable_NormalPriority,
                Cv = {
                  $$typeof: Ef,
                  Consumer: null,
                  Provider: null,
                  _currentValue: null,
                  _currentValue2: null,
                  _threadCount: 0,
                },
                wv = null,
                Tv = null,
                Ev = null,
                ey = !1,
                ty = !1,
                ny = !1,
                ry = 0,
                iy = null,
                ay = 0,
                oy = 0,
                sy = null,
                cy = W.S;
              W.S = function (e, t) {
                if (
                  ((o3 = l0()),
                  typeof t == `object` && t && typeof t.then == `function` && bt(e, t),
                  wv !== null)
                )
                  for (var n = Tv; n !== null; ) dt(n, wv), (n = n.next);
                if ((n = e.types) != null) {
                  for (var r = Tv; r !== null; ) dt(r, n), (r = r.next);
                  if (oy !== 0) {
                    (r = wv) === null && (r = wv = []);
                    for (var i = 0; i < n.length; i++) {
                      var a = n[i];
                      r.indexOf(a) === -1 && r.push(a);
                    }
                  }
                }
                cy !== null && cy(e, t);
              };
              var ly = d(null),
                uy = Error(r(460)),
                dy = Error(r(474)),
                fy = Error(r(542)),
                py = { then: function () {} },
                my = null,
                hy = null,
                gy = 0,
                _y = cn(!0),
                vy = cn(!1),
                yy = [],
                by = 0,
                xy = 0,
                Sy = !1,
                Cy = !1,
                wy = d(null),
                Ty = d(0),
                Ey = d(null),
                e2 = null,
                t2 = d(0),
                n2 = 0,
                K = null,
                q = null,
                r2 = null,
                i2 = !1,
                a2 = !1,
                o2 = !1,
                s2 = 0,
                c2 = 0,
                l2 = null,
                u2 = 0,
                d2 = {
                  readContext: ot,
                  use: br,
                  useCallback: M,
                  useContext: M,
                  useEffect: M,
                  useImperativeHandle: M,
                  useLayoutEffect: M,
                  useInsertionEffect: M,
                  useMemo: M,
                  useReducer: M,
                  useRef: M,
                  useState: M,
                  useDebugValue: M,
                  useDeferredValue: M,
                  useTransition: M,
                  useSyncExternalStore: M,
                  useId: M,
                  useHostTransitionStatus: M,
                  useFormState: M,
                  useActionState: M,
                  useOptimistic: M,
                  useMemoCache: M,
                  useCacheRefresh: M,
                  useEffectEvent: M,
                },
                f2 = {
                  readContext: ot,
                  use: br,
                  useCallback: function (e, t) {
                    return (gr().memoizedState = [e, t === void 0 ? null : t]), e;
                  },
                  useContext: ot,
                  useEffect: Si,
                  useImperativeHandle: function (e, t, n) {
                    (n = n == null ? null : n.concat([e])), bi(4194308, 4, ta.bind(null, t, e), n);
                  },
                  useLayoutEffect: function (e, t) {
                    return bi(4194308, 4, e, t);
                  },
                  useInsertionEffect: function (e, t) {
                    bi(4, 2, e, t);
                  },
                  useMemo: function (e, t) {
                    var n = gr();
                    t = t === void 0 ? null : t;
                    var r = e();
                    if (o2) {
                      oe(!0);
                      try {
                        e();
                      } finally {
                        oe(!1);
                      }
                    }
                    return (n.memoizedState = [r, t]), r;
                  },
                  useReducer: function (e, t, n) {
                    var r = gr();
                    if (n !== void 0) {
                      var i = n(t);
                      if (o2) {
                        oe(!0);
                        try {
                          n(t);
                        } finally {
                          oe(!1);
                        }
                      }
                    } else i = t;
                    return (
                      (r.memoizedState = r.baseState = i),
                      (e = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: e,
                        lastRenderedState: i,
                      }),
                      (r.queue = e),
                      (e = e.dispatch = ma.bind(null, K, e)),
                      [r.memoizedState, e]
                    );
                  },
                  useRef: function (e) {
                    var t = gr();
                    return (e = { current: e }), (t.memoizedState = e);
                  },
                  useState: function (e) {
                    e = ai(e);
                    var t = e.queue,
                      n = ha.bind(null, K, t);
                    return (t.dispatch = n), [e.memoizedState, n];
                  },
                  useDebugValue: ra,
                  useDeferredValue: function (e, t) {
                    return oa(gr(), e, t);
                  },
                  useTransition: function () {
                    var e = ai(!1);
                    return (e = ca.bind(null, K, e.queue, !0, !1)), (gr().memoizedState = e), [!1, e];
                  },
                  useSyncExternalStore: function (e, t, n) {
                    var i = K,
                      a = gr();
                    if (G) {
                      if (n === void 0) throw Error(r(407));
                      n = n();
                    } else {
                      if (((n = t()), X === null)) throw Error(r(349));
                      Q & 127 || ei(i, t, n);
                    }
                    a.memoizedState = n;
                    var o = { value: n, getSnapshot: t };
                    return (
                      (a.queue = o),
                      Si(ni.bind(null, i, o, e), [e]),
                      (i.flags |= 2048),
                      N(9, { destroy: void 0 }, ti.bind(null, i, o, n, t), null),
                      n
                    );
                  },
                  useId: function () {
                    var e = gr(),
                      t = X.identifierPrefix;
                    if (G) {
                      var n = sv,
                        r = ov;
                      (n = (r & ~(1 << (32 - E1(r) - 1))).toString(32) + n),
                        (t = `_` + t + `R_` + n),
                        (n = s2++),
                        0 < n && (t += `H` + n.toString(32)),
                        (t += `_`);
                    } else (n = u2++), (t = `_` + t + `r_` + n.toString(32) + `_`);
                    return (e.memoizedState = t);
                  },
                  useHostTransitionStatus: ua,
                  useFormState: mi,
                  useActionState: mi,
                  useOptimistic: function (e) {
                    var t = gr();
                    t.memoizedState = t.baseState = e;
                    var n = {
                      pending: null,
                      lanes: 0,
                      dispatch: null,
                      lastRenderedReducer: null,
                      lastRenderedState: null,
                    };
                    return (t.queue = n), (t = _a.bind(null, K, !0, n)), (n.dispatch = t), [e, t];
                  },
                  useMemoCache: xr,
                  useCacheRefresh: function () {
                    return (gr().memoizedState = pa.bind(null, K));
                  },
                  useEffectEvent: function (e) {
                    var t = gr(),
                      n = { impl: e };
                    return (
                      (t.memoizedState = n),
                      function () {
                        if (Y & 2) throw Error(r(440));
                        return n.impl.apply(void 0, arguments);
                      }
                    );
                  },
                },
                p2 = {
                  readContext: ot,
                  use: br,
                  useCallback: ia,
                  useContext: ot,
                  useEffect: Ci,
                  useImperativeHandle: na,
                  useInsertionEffect: Ei,
                  useLayoutEffect: ea,
                  useMemo: aa,
                  useReducer: Cr,
                  useRef: yi,
                  useState: function () {
                    return Cr(Sr);
                  },
                  useDebugValue: ra,
                  useDeferredValue: function (e, t) {
                    return sa(_r(), q.memoizedState, e, t);
                  },
                  useTransition: function () {
                    var e = Cr(Sr)[0],
                      t = _r().memoizedState;
                    return [typeof e == `boolean` ? e : yr(e), t];
                  },
                  useSyncExternalStore: Er,
                  useId: da,
                  useHostTransitionStatus: ua,
                  useFormState: hi,
                  useActionState: hi,
                  useOptimistic: function (e, t) {
                    return oi(_r(), q, e, t);
                  },
                  useMemoCache: xr,
                  useCacheRefresh: fa,
                  useEffectEvent: Ti,
                },
                m2 = {
                  readContext: ot,
                  use: br,
                  useCallback: ia,
                  useContext: ot,
                  useEffect: Ci,
                  useImperativeHandle: na,
                  useInsertionEffect: Ei,
                  useLayoutEffect: ea,
                  useMemo: aa,
                  useReducer: Tr,
                  useRef: yi,
                  useState: function () {
                    return Tr(Sr);
                  },
                  useDebugValue: ra,
                  useDeferredValue: function (e, t) {
                    var n = _r();
                    return q === null ? oa(n, e, t) : sa(n, q.memoizedState, e, t);
                  },
                  useTransition: function () {
                    var e = Tr(Sr)[0],
                      t = _r().memoizedState;
                    return [typeof e == `boolean` ? e : yr(e), t];
                  },
                  useSyncExternalStore: Er,
                  useId: da,
                  useHostTransitionStatus: ua,
                  useFormState: vi,
                  useActionState: vi,
                  useOptimistic: function (e, t) {
                    var n = _r();
                    return q === null ? ((n.baseState = e), [e, n.queue.dispatch]) : oi(n, q, e, t);
                  },
                  useMemoCache: xr,
                  useCacheRefresh: fa,
                  useEffectEvent: Ti,
                },
                h2 = {
                  enqueueSetState: function (e, t, n) {
                    e = e._reactInternals;
                    var r = V(),
                      i = hn(r);
                    (i.payload = t),
                      n != null && (i.callback = n),
                      (t = gn(e, i, r)) !== null && (hu(t, e, r), _n(t, e, r));
                  },
                  enqueueReplaceState: function (e, t, n) {
                    e = e._reactInternals;
                    var r = V(),
                      i = hn(r);
                    (i.tag = 1),
                      (i.payload = t),
                      n != null && (i.callback = n),
                      (t = gn(e, i, r)) !== null && (hu(t, e, r), _n(t, e, r));
                  },
                  enqueueForceUpdate: function (e, t) {
                    e = e._reactInternals;
                    var n = V(),
                      r = hn(n);
                    (r.tag = 2),
                      t != null && (r.callback = t),
                      (t = gn(e, r, n)) !== null && (hu(t, e, n), _n(t, e, n));
                  },
                },
                g2 = Error(r(461)),
                _2 = !1,
                v2 = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null },
                y2 = !1,
                b2 = !1,
                x2 = null,
                S2 = null,
                C2 = 0,
                w2 = !1,
                J = !1,
                T2 = !1,
                E2 = !1,
                e4 = typeof WeakSet == `function` ? WeakSet : Set,
                t4 = null,
                n4 = !1,
                r4 = !1,
                i4 = !1,
                a4 = !1,
                o4 = null,
                s4 = !1,
                c4 = null,
                l4 = 8192,
                u4 = {
                  getCacheForType: function (e) {
                    var t = ot(Cv),
                      n = t.data.get(e);
                    return n === void 0 && ((n = e()), t.data.set(e, n)), n;
                  },
                  cacheSignal: function () {
                    return ot(Cv).controller.signal;
                  },
                },
                d4 = 0,
                f4 = 1,
                p4 = 2,
                m4 = 3,
                h4 = 4;
              if (typeof Symbol == `function` && Symbol.for) {
                var g4 = Symbol.for;
                (d4 = g4(`selector.component`)),
                  (f4 = g4(`selector.has_pseudo_class`)),
                  (p4 = g4(`selector.role`)),
                  (m4 = g4(`selector.test_id`)),
                  (h4 = g4(`selector.text`));
              }
              var _4 = typeof WeakMap == `function` ? WeakMap : Map,
                Y = 0,
                X = null,
                Z = null,
                Q = 0,
                $ = 0,
                v4 = null,
                y4 = !1,
                b4 = !1,
                x4 = !1,
                S4 = 0,
                C4 = 0,
                w4 = 0,
                T4 = 0,
                E4 = 0,
                e3 = 0,
                t3 = 0,
                n3 = null,
                r3 = null,
                i3 = !1,
                a3 = 0,
                o3 = 0,
                s3 = 1 / 0,
                c3 = null,
                l3 = null,
                u3 = 0,
                d3 = null,
                f3 = null,
                p3 = 0,
                m3 = 0,
                h3 = null,
                g3 = null,
                _3 = null,
                v3 = null,
                y3 = null,
                b3 = 0,
                x3 = null;
              return (
                (U.attemptContinuousHydration = function (e) {
                  if (e.tag === 13 || e.tag === 31) {
                    var t = A(e, 67108864);
                    t !== null && hu(t, e, 67108864), hf(e, 67108864);
                  }
                }),
                (U.attemptHydrationAtCurrentPriority = function (e) {
                  if (e.tag === 13 || e.tag === 31) {
                    var t = V();
                    t = ie(t);
                    var n = A(e, t);
                    n !== null && hu(n, e, t), hf(e, t);
                  }
                }),
                (U.attemptSynchronousHydration = function (e) {
                  switch (e.tag) {
                    case 3:
                      if ((e = e.stateNode).current.memoizedState.isDehydrated) {
                        var t = m(e.pendingLanes);
                        if (t !== 0) {
                          for (e.pendingLanes |= 2, e.entangledLanes |= 2; t; ) {
                            var n = 1 << (31 - E1(t));
                            (e.entanglements[1] |= n), (t &= ~n);
                          }
                          pt(e), !(Y & 6) && ((s3 = l0() + 500), mt(0, !1));
                        }
                      }
                      break;
                    case 31:
                    case 13:
                      (t = A(e, 2)) !== null && hu(t, e, 2), bu(), hf(e, 2);
                  }
                }),
                (U.batchedUpdates = function (e, t) {
                  return e(t);
                }),
                (U.createComponentSelector = function (e) {
                  return { $$typeof: d4, value: e };
                }),
                (U.createContainer = function (e, t, n, r, i, a, o, s, c, l) {
                  return uf(e, t, !1, null, n, r, a, null, o, s, c, l);
                }),
                (U.createHasPseudoClassSelector = function (e) {
                  return { $$typeof: f4, value: e };
                }),
                (U.createHydrationContainer = function (e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
                  return (
                    (e = uf(n, r, !0, e, i, a, s, p, c, l, u, d)),
                    (e.context = df(null)),
                    (n = e.current),
                    (r = V()),
                    (r = ie(r)),
                    (i = hn(r)),
                    (i.callback = t ?? null),
                    gn(n, i, r),
                    (t = r),
                    (e.current.lanes = t),
                    x(e, t),
                    pt(e),
                    e
                  );
                }),
                (U.createPortal = function (e, t, n) {
                  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
                  return {
                    $$typeof: xf,
                    key: r == null ? null : r === dp ? dp : `` + r,
                    children: e,
                    containerInfo: t,
                    implementation: n,
                  };
                }),
                (U.createRoleSelector = function (e) {
                  return { $$typeof: p4, value: e };
                }),
                (U.createTestNameSelector = function (e) {
                  return { $$typeof: m4, value: e };
                }),
                (U.createTextSelector = function (e) {
                  return { $$typeof: h4, value: e };
                }),
                (U.defaultOnCaughtError = function (e) {
                  console.error(e);
                }),
                (U.defaultOnRecoverableError = function (e) {
                  b0(e);
                }),
                (U.defaultOnUncaughtError = function (e) {
                  b0(e);
                }),
                (U.deferredUpdates = function (e) {
                  var t = W.T,
                    n = um();
                  try {
                    return lm(32), (W.T = null), e();
                  } finally {
                    lm(n), (W.T = t);
                  }
                }),
                (U.discreteUpdates = function (e, t, n, r, i) {
                  var a = W.T,
                    o = um();
                  try {
                    return lm(2), (W.T = null), e(t, n, r, i);
                  } finally {
                    lm(o), (W.T = a), Y === 0 && (s3 = l0() + 500);
                  }
                }),
                (U.findAllNodes = fu),
                (U.findBoundingRects = function (e, t) {
                  if (!eh) throw Error(r(363));
                  (t = fu(e, t)), (e = []);
                  for (var n = 0; n < t.length; n++) e.push(nh(t[n]));
                  for (t = e.length - 1; 0 < t; t--) {
                    n = e[t];
                    for (var i = n.x, a = i + n.width, o = n.y, s = o + n.height, c = t - 1; 0 <= c; c--)
                      if (t !== c) {
                        var l = e[c],
                          u = l.x,
                          d = u + l.width,
                          f = l.y,
                          p = f + l.height;
                        if (i >= u && o >= f && a <= d && s <= p) {
                          e.splice(t, 1);
                          break;
                        }
                        if (i !== u || n.width !== l.width || p < o || f > s) {
                          if (!(o !== f || n.height !== l.height || d < i || u > a)) {
                            u > i && ((l.width += u - i), (l.x = i)),
                              d < a && (l.width = a - u),
                              e.splice(t, 1);
                            break;
                          }
                        } else {
                          f > o && ((l.height += f - o), (l.y = o)),
                            p < s && (l.height = s - f),
                            e.splice(t, 1);
                          break;
                        }
                      }
                  }
                  return e;
                }),
                (U.findHostInstance = ff),
                (U.findHostInstanceWithNoPortals = function (e) {
                  return (e = o(e)), (e = e === null ? null : c(e)) === null ? null : _p(e.stateNode);
                }),
                (U.findHostInstanceWithWarning = function (e) {
                  return ff(e);
                }),
                (U.flushPassiveEffects = vd),
                (U.flushSyncFromReconciler = function (e) {
                  var t = Y;
                  Y |= 1;
                  var n = W.T,
                    r = um();
                  try {
                    if ((lm(2), (W.T = null), e)) return e();
                  } finally {
                    lm(r), (W.T = n), !((Y = t) & 6) && mt(0, !1);
                  }
                }),
                (U.flushSyncWork = bu),
                (U.focusWithin = function (e, t) {
                  if (!eh) throw Error(r(363));
                  for (e = cu(e), t = du(e, t), t = Array.from(t), e = 0; e < t.length; ) {
                    var n = t[e++],
                      i = n.tag;
                    if (!ih(n)) {
                      if ((i === 5 || i === 26 || i === 27) && oh(n.stateNode)) return !0;
                      for (n = n.child; n !== null; ) t.push(n), (n = n.sibling);
                    }
                  }
                  return !1;
                }),
                (U.getFindAllNodesFailureDescription = function (e, t) {
                  if (!eh) throw Error(r(363));
                  var n = 0,
                    i = [];
                  e = [cu(e), 0];
                  for (var a = 0; a < e.length; ) {
                    var o = e[a++],
                      s = o.tag,
                      c = e[a++],
                      l = t[c];
                    if (
                      ((s !== 5 && s !== 26 && s !== 27) || !ih(o)) &&
                      (lu(o, l) && (i.push(uu(l)), ++c > n && (n = c)), c < t.length)
                    )
                      for (o = o.child; o !== null; ) e.push(o, c), (o = o.sibling);
                  }
                  if (n < t.length) {
                    for (e = []; n < t.length; n++) e.push(uu(t[n]));
                    return (
                      `findAllNodes was able to match part of the selector:
  ` +
                      (i.join(` > `) +
                        `

No matching component was found for:
  `) +
                      e.join(` > `)
                    );
                  }
                  return null;
                }),
                (U.getPublicRootInstance = function (e) {
                  if (!(e = e.current).child) return null;
                  switch (e.child.tag) {
                    case 27:
                    case 5:
                      return _p(e.child.stateNode);
                    default:
                      return e.child.stateNode;
                  }
                }),
                (U.injectIntoDevTools = function () {
                  var e = {
                    bundleType: 0,
                    version: mp,
                    rendererPackageName: hp,
                    currentDispatcherRef: W,
                    reconcilerVersion: `19.3.0`,
                  };
                  if ((gp !== null && (e.rendererConfig = gp), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u`))
                    e = !1;
                  else {
                    var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
                    if (t.isDisabled || !t.supportsFiber) e = !0;
                    else {
                      try {
                        (g0 = t.inject(e)), (_0 = t);
                      } catch {}
                      e = !!t.checkDCE;
                    }
                  }
                  return e;
                }),
                (U.isAlreadyRendering = function () {
                  return !!(Y & 6);
                }),
                (U.observeVisibleRects = function (e, t, n, i) {
                  if (!eh) throw Error(r(363));
                  e = fu(e, t);
                  var a = sh(e, n, i).disconnect;
                  return {
                    disconnect: function () {
                      a();
                    },
                  };
                }),
                (U.shouldError = function () {
                  return null;
                }),
                (U.shouldSuspend = function () {
                  return !1;
                }),
                (U.startHostTransition = function (e, t, i, a) {
                  if (e.tag !== 5) throw Error(r(476));
                  ca(
                    e,
                    la(e).queue,
                    t,
                    Sm,
                    i === null
                      ? n
                      : function () {
                          var t = la(e);
                          return (
                            t.next === null && (t = e.alternate.memoizedState),
                            ga(e, t.next.queue, {}, V()),
                            i(a)
                          );
                        },
                  );
                }),
                (U.updateContainer = function (e, t, n, r) {
                  var i = t.current,
                    a = V();
                  return pf(i, a, e, t, n, r), a;
                }),
                (U.updateContainerSync = function (e, t, n, r) {
                  return pf(t.current, 2, e, t, n, r), 2;
                }),
                U
              );
            }),
              (e.exports.default = e.exports),
              Object.defineProperty(e.exports, "__esModule", { value: !0 });
          })(na)),
        na.exports))),
    ta.exports),
  ),
  oa = {},
  sa = (e) => `${e[0].toUpperCase()}${e.slice(1)}`;
function ca(e) {
  return oa[e];
}
var la = 0,
  ua = /^three(?=[A-Z])/;
function da(e, t) {
  let n = sa(e),
    r = ca(n);
  if (e !== `primitive` && !r)
    throw Error(
      `R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`,
    );
  if (e === `primitive` && !t.object) throw Error(`R3F: Primitives without 'object' are invalid!`);
  if (t.args !== void 0 && !Array.isArray(t.args)) throw Error(`R3F: The args prop must be an array!`);
}
function fa(e) {
  if (e.isHidden) {
    var t;
    e.props.attach && (t = e.parent) != null && t.object
      ? vr(e.parent, e)
      : ni(e.object) && (e.object.visible = e.previousVisible ?? !0),
      (e.previousVisible = void 0),
      (e.isHidden = !1),
      ei(e);
  }
}
function pa(e, t, n) {
  let r = t.root.getState();
  if (e.parent || e.object === r.scene) {
    if (!t.object) {
      let e = ca(sa(t.type));
      (t.object = t.props.object ?? new e(...(t.props.args ?? []))), (t.object.__r3f = t);
    }
    if ((Er(t.object, t.props), t.props.attach)) vr(e, t);
    else if (ni(t.object) && ni(e.object)) {
      let r = e.object.children.indexOf(n?.object);
      if (n && r !== -1) {
        let n = e.object.children.indexOf(t.object);
        if (n !== -1) {
          e.object.children.splice(n, 1);
          let i = n < r ? r - 1 : r;
          e.object.children.splice(i, 0, t.object);
        } else
          (t.object.parent = e.object),
            e.object.children.splice(r, 0, t.object),
            t.object.dispatchEvent({ type: `added` }),
            e.object.dispatchEvent({ type: `childadded`, child: t.object });
      } else e.object.add(t.object);
    }
    for (let e of t.children) pa(t, e);
    ei(t);
  }
}
function ma(e, t) {
  if (t) {
    if (t.parent === e) {
      let n = e.children.indexOf(t);
      n !== -1 && e.children.splice(n, 1);
    }
    (t.parent = e), e.children.push(t), pa(e, t);
  }
}
function ha(e, t, n) {
  if (!t || !n) return;
  if (t.parent === e) {
    let n = e.children.indexOf(t);
    n !== -1 && e.children.splice(n, 1);
  }
  t.parent = e;
  let r = e.children.indexOf(n);
  r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), pa(e, t, n);
}
function ga(e) {
  if (typeof e.dispose == `function`) {
    let t = () => {
      try {
        e.dispose();
      } catch {}
    };
    typeof IS_REACT_ACT_ENVIRONMENT < `u`
      ? t()
      : (0, ir.unstable_scheduleCallback)(ir.unstable_IdlePriority, t);
  }
}
function _a(e, t, n) {
  if (!t) return;
  let r = !!t.parent;
  t.parent = null;
  let i = e.children.indexOf(t);
  i !== -1 && e.children.splice(i, 1),
    t.props.attach
      ? yr(e, t)
      : ni(t.object) && ni(e.object) && (e.object.remove(t.object), ii(or(t), t.object));
  let a = t.props.dispose !== null && n !== !1;
  for (let e = t.children.length - 1; e >= 0; e--) _a(t, t.children[e], a);
  if (
    ((t.children.length = 0),
    delete t.object.__r3f,
    a && t.type !== `primitive` && t.object.type !== `Scene` && ga(t.object),
    n === void 0 && r)
  ) {
    var o;
    let e = (o = t.root) == null || o.getState == null ? void 0 : o.getState();
    e && e.internal.frames === 0 && e.invalidate();
  }
}
function va(e, t) {
  for (let n of [e, e.alternate])
    if (n !== null) {
      if (typeof n.ref == `function`) {
        n.refCleanup == null || n.refCleanup();
        let e = n.ref(t);
        typeof e == `function` && (n.refCleanup = e);
      } else n.ref && (n.ref.current = t);
    }
}
var ya = [];
function ba() {
  for (let [e] of ya) {
    let t = e.parent;
    if (t) {
      e.props.attach ? yr(t, e) : ni(e.object) && ni(t.object) && t.object.remove(e.object);
      for (let t of e.children)
        t.props.attach ? yr(e, t) : ni(t.object) && ni(e.object) && e.object.remove(t.object);
    }
    e.isHidden && fa(e), e.object.__r3f && delete e.object.__r3f, e.type !== `primitive` && ga(e.object);
  }
  for (let [e, t, n] of ya) {
    e.props = t;
    let r = e.parent;
    if (r) {
      let t = ca(sa(e.type)),
        i = e.object;
      (e.object = e.props.object ?? new t(...(e.props.args ?? []))),
        (e.object.__r3f = e),
        va(n, e.object),
        ri(or(e), i, e.object),
        Er(e.object, e.props),
        e.props.attach ? vr(r, e) : ni(e.object) && ni(r.object) && r.object.add(e.object);
      for (let t of e.children)
        t.props.attach ? vr(e, t) : ni(t.object) && ni(e.object) && e.object.add(t.object);
      ei(e);
    }
  }
}
var xa = () => {},
  Sa = {},
  Ca = la;
function wa(e) {
  switch (e) {
    case `beforetoggle`:
    case `cancel`:
    case `click`:
    case `close`:
    case `contextmenu`:
    case `copy`:
    case `cut`:
    case `auxclick`:
    case `dblclick`:
    case `dragend`:
    case `dragstart`:
    case `drop`:
    case `focusin`:
    case `focusout`:
    case `input`:
    case `invalid`:
    case `keydown`:
    case `keypress`:
    case `keyup`:
    case `mousedown`:
    case `mouseup`:
    case `paste`:
    case `pause`:
    case `play`:
    case `pointercancel`:
    case `pointerdown`:
    case `pointerup`:
    case `ratechange`:
    case `reset`:
    case `resize`:
    case `seeked`:
    case `submit`:
    case `touchcancel`:
    case `touchend`:
    case `touchstart`:
    case `volumechange`:
    case `change`:
    case `selectionchange`:
    case `compositionstart`:
    case `compositionend`:
    case `compositionupdate`:
    case `beforeinput`:
    case `blur`:
    case `fullscreenchange`:
    case `focus`:
    case `hashchange`:
    case `popstate`:
    case `select`:
    case `selectstart`:
      return xi;
    case `drag`:
    case `dragenter`:
    case `dragexit`:
    case `dragleave`:
    case `dragover`:
    case `mousemove`:
    case `mouseout`:
    case `mouseover`:
    case `pointermove`:
    case `pointerout`:
    case `pointerover`:
    case `scroll`:
    case `touchmove`:
    case `wheel`:
    case `mouseenter`:
    case `mouseleave`:
    case `pointerenter`:
    case `pointerleave`:
      return yi;
    case `message`:
      switch ((0, ir.unstable_getCurrentPriorityLevel)()) {
        case ir.unstable_ImmediatePriority:
          return xi;
        case ir.unstable_UserBlockingPriority:
          return yi;
        case ir.unstable_NormalPriority:
        case ir.unstable_LowPriority:
          return bi;
        case ir.unstable_IdlePriority:
          return Si;
        default:
          return bi;
      }
    default:
      return bi;
  }
}
var Ta = (function (e) {
    let t = aa(e);
    return t.injectIntoDevTools(), t;
  })({
    isPrimaryRenderer: !1,
    warnsIfNotActing: !1,
    supportsMutation: !0,
    supportsPersistence: !1,
    supportsHydration: !1,
    createInstance: function (e, t, n) {
      var r;
      return (
        (e = sa(e) in oa ? e : e.replace(ua, ``)),
        da(e, t),
        e === `primitive` && (r = t.object) != null && r.__r3f && delete t.object.__r3f,
        hr(t.object, n, e, t)
      );
    },
    removeChild: _a,
    appendChild: ma,
    appendInitialChild: ma,
    insertBefore: ha,
    appendChildToContainer(e, t) {
      let n = e.getState().scene.__r3f;
      t && n && ma(n, t);
    },
    removeChildFromContainer(e, t) {
      let n = e.getState().scene.__r3f;
      t && n && _a(n, t);
    },
    insertInContainerBefore(e, t, n) {
      let r = e.getState().scene.__r3f;
      t && n && r && ha(r, t, n);
    },
    getRootHostContext: () => Sa,
    getChildHostContext: () => Sa,
    commitUpdate(e, t, n, r, i) {
      var a;
      da(t, r);
      let o = !1;
      if (
        (e.type === `primitive` && n.object !== r.object
          ? (o = !0)
          : r.args?.length === n.args?.length
            ? (a = r.args) != null && a.some((e, t) => e !== n.args?.[t]) && (o = !0)
            : (o = !0),
        o)
      )
        ya.push([e, mr(r), i]);
      else {
        let t = Cr(e, r),
          n = e.props.attach;
        (e.props = mr(r)),
          n === void 0 ? delete e.props.attach : (e.props.attach = n),
          Object.keys(t).length && Er(e.object, t);
      }
    },
    finalizeInitialChildren: () => !1,
    commitMount() {},
    getPublicInstance: (e) => e?.object,
    prepareForCommit: () => null,
    preparePortalMount: (e) => hr(e.getState().scene, e, ``, {}),
    resetAfterCommit: function () {
      if (ya.length !== 0)
        try {
          ba();
        } finally {
          ya.length = 0;
        }
    },
    shouldSetTextContent: () => !1,
    clearContainer: () => !1,
    hideInstance: function (e) {
      if (!e.isHidden) {
        var t;
        e.props.attach && (t = e.parent) != null && t.object
          ? yr(e.parent, e)
          : ni(e.object) && ((e.previousVisible = e.object.visible), (e.object.visible = !1)),
          (e.isHidden = !0),
          ei(e);
      }
    },
    unhideInstance: fa,
    createTextInstance: xa,
    hideTextInstance: xa,
    unhideTextInstance: xa,
    supportsMicrotasks: !0,
    scheduleMicrotask: function (e) {
      typeof queueMicrotask == `function`
        ? queueMicrotask(e)
        : typeof Promise < `u`
          ? Promise.resolve()
              .then(e)
              .catch((e) => {
                setTimeout(() => {
                  throw e;
                });
              })
          : setTimeout(e);
    },
    scheduleTimeout: typeof setTimeout == `function` ? setTimeout : void 0,
    cancelTimeout: typeof clearTimeout == `function` ? clearTimeout : void 0,
    noTimeout: -1,
    getInstanceFromNode: () => null,
    beforeActiveInstanceBlur() {},
    afterActiveInstanceBlur() {},
    detachDeletedInstance() {},
    prepareScopeUpdate() {},
    getInstanceFromScope: () => null,
    shouldAttemptEagerTransition: () => !1,
    trackSchedulerEvent: () => {},
    resolveEventType: () => null,
    resolveEventTimeStamp: () => -1.1,
    requestPostPaintCallback() {},
    maySuspendCommit: () => !1,
    preloadInstance: () => !0,
    suspendInstance() {},
    waitForCommitToBeReady: () => null,
    NotPendingTransition: null,
    HostTransitionContext: wn.createContext(null),
    setCurrentUpdatePriority(e) {
      Ca = e;
    },
    getCurrentUpdatePriority() {
      return Ca;
    },
    resolveUpdatePriority() {
      if (Ca !== la) return Ca;
      let e = typeof window < `u` ? window.event?.type : void 0;
      return e === void 0 ? bi : wa(e);
    },
    resetFormInstance() {},
    rendererPackageName: `@react-three/fiber`,
    rendererVersion: ea.version,
    applyViewTransitionName(e, t, n) {},
    restoreViewTransitionName(e, t) {},
    cancelViewTransitionName(e, t, n) {},
    cancelRootViewTransitionName(e) {},
    restoreRootViewTransitionName(e) {},
    InstanceMeasurement: null,
    measureInstance: (e) => null,
    wasInstanceInViewport: (e) => !0,
    hasInstanceChanged: (e, t) => !1,
    hasInstanceAffectedParent: (e, t) => !1,
    suspendOnActiveViewTransition(e, t) {},
    startViewTransition(e, t, n, r, i, a, o, s, c, l, u) {
      return r(), i(), u?.(), o(), null;
    },
    startGestureTransition(e, t, n, r, i, a, o, s, c, l) {
      return o(), s(), l?.(), null;
    },
    stopViewTransition(e) {},
    addViewTransitionFinishedListener(e, t) {
      t();
    },
    createViewTransitionInstance: (e) => null,
    getCurrentGestureOffset(e) {
      throw Error(`startGestureTransition is not yet supported in react-three-fiber.`);
    },
    cloneMutableInstance(e, t) {
      return e;
    },
    cloneMutableTextInstance(e) {
      return e;
    },
    cloneRootViewTransitionContainer(e) {
      throw Error(`Not implemented.`);
    },
    removeRootViewTransitionClone(e, t) {
      throw Error(`Not implemented.`);
    },
    createFragmentInstance: (e) => null,
    updateFragmentInstanceFiber(e, t) {},
    commitNewChildToFragmentInstance(e, t) {},
    deleteChildFromFragmentInstance(e, t) {},
    measureClonedInstance: (e) => null,
    maySuspendCommitOnUpdate: (e, t, n) => !1,
    maySuspendCommitInSyncRender: (e, t) => !1,
    startSuspendingCommit: () => null,
    getSuspendedCommitReason: (e, t) => null,
  }),
  Ea = new Map();
function eo(e, t) {
  let n = e.state;
  switch (t.type) {
    case `use`:
      return n.status !== `disposed` && ((e.state = { status: `open` }), !0);
    case `unmount`:
      return n.status !== `disposed` && ((e.state = { status: `closing`, token: t.token }), !0);
    case `dispose`:
      return n.status !== `closing` || n.token !== t.token ? !1 : ((e.state = { status: `disposed` }), !0);
  }
}
function to(e) {
  let t = Ea.get(e),
    n = t?.fiber,
    r = t?.store;
  t && console.warn(`R3F.createRoot should only be called once!`);
  let i = typeof reportError == `function` ? reportError : console.error,
    a = r || hi(bo, xo),
    o = n || Ta.createContainer(a, N, null, !1, null, ``, i, i, i, null),
    s = t || {
      fiber: o,
      store: a,
      state: { status: `open` },
      ready: oi(void 0),
      configuration: {},
      ownsRenderer: !1,
    };
  t || Ea.set(e, s);
  let c = !1;
  return {
    get ready() {
      return s.ready;
    },
    configure(t = {}) {
      if (!eo(s, { type: `use` }))
        return si(Error(`R3F: Cannot configure a root after disposal has started.`));
      let n = s.ready,
        { promise: r, resolve: i, reject: o } = ci();
      s.ready = r;
      let c = (n) => {
          let r = a.getState();
          r.gl || ((s.ownsRenderer = !li(t.gl)), r.set({ gl: n })),
            Ti(s, e, t),
            !s.unwatchDpr && (t.dpr === void 0 || Array.isArray(t.dpr)) && (s.unwatchDpr = Ei(s)),
            i(this);
        },
        l = () => {
          try {
            let n = a.getState().gl ?? ui(e, t.gl);
            ai(n) ? Promise.resolve(n).then(c).catch(o) : c(n);
          } catch (e) {
            o(e);
          }
        };
      return n.status === `pending` ? n.then(l, o) : l(), r;
    },
    render(t) {
      if (!eo(s, { type: `use` })) return a;
      if (
        (!a.getState().gl && s.ready.status === `fulfilled` && this.configure(),
        s.ready.status === `rejected`)
      )
        throw s.ready.reason;
      let n = () => {
        if (s.state.status !== `open` || s.ready.status === `rejected`) return;
        if (s.ready.status === `pending`) {
          s.ready.then(n, i);
          return;
        }
        let r = s.configuration.previous?.onCreated,
          l = rr.jsx(no, { store: a, children: t, onCreated: r, rootElement: e });
        c
          ? Ta.updateContainer(l, o, null, cr)
          : ((c = !0), Ta.updateContainerSync(l, o, null, cr), Ta.flushSyncWork());
      };
      return n(), a;
    },
    unmount() {
      Ea.get(e) === s && io(e);
    },
  };
}
function no({ store: e, children: t, onCreated: n, rootElement: r }) {
  return (
    ar(() => {
      let t = e.getState();
      t.set((e) => ({ internal: { ...e.internal, active: !0 } })),
        n && n(t),
        e.getState().events.connected || t.events.connect == null || t.events.connect(r);
    }, []),
    rr.jsx(mi.Provider, { value: e, children: t })
  );
}
function ro(e) {
  try {
    return e();
  } catch (e) {
    console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`, e);
  }
}
function io(e, t) {
  let n = Ea.get(e),
    r = Symbol(`unmount`);
  if (!n || !eo(n, { type: `unmount`, token: r })) return;
  let i = () => {
    var a;
    if (n.ready.status === `pending`) {
      n.ready.then(i, i);
      return;
    }
    if (!eo(n, { type: `dispose`, token: r })) return;
    Ea.delete(e);
    let o = n.store.getState();
    (o.internal.active = !1),
      ro(() => (n.unwatchDpr == null ? void 0 : n.unwatchDpr())),
      ro(() => (o.events.disconnect == null ? void 0 : o.events.disconnect())),
      (a = o.gl) != null && a.xr && ro(() => o.xr.disconnect()),
      o.scene && ro(() => fr(o.scene));
    let s = ro(() => fi(o.gl, n.ownsRenderer));
    ai(s) ? s.then(() => t?.(e)) : t?.(e);
  };
  Ta.updateContainer(null, n.fiber, null, () => {
    n.state.status === `closing` && n.state.token === r && Ta.updateContainer(null, n.fiber, null, i);
  });
}
var ao = new Set(),
  oo = new Set(),
  so = new Set();
function co(e, t) {
  if (e.size) for (let { callback: n } of e.values()) n(t);
}
function lo(e, t) {
  switch (e) {
    case `before`:
      return co(ao, t);
    case `after`:
      return co(oo, t);
    case `tail`:
      return co(so, t);
  }
}
var uo, fo;
function po(e, t, n) {
  let r = t.clock.getDelta();
  t.frameloop === `never` &&
    typeof e == `number` &&
    ((r = e - t.clock.elapsedTime), (t.clock.oldTime = t.clock.elapsedTime), (t.clock.elapsedTime = e)),
    (uo = t.internal.subscribers);
  for (let e = 0; e < uo.length; e++) (fo = uo[e]).ref.current(fo.store.getState(), r, n);
  return (
    !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera),
    (t.internal.frames = Math.max(0, t.internal.frames - 1)),
    t.frameloop === `always` ? 1 : t.internal.frames
  );
}
var mo = !1,
  ho = !1,
  go,
  _o,
  vo;
function yo(e) {
  (_o = requestAnimationFrame(yo)), (mo = !0), (go = 0), lo(`before`, e), (ho = !0);
  for (let n of Ea.values()) {
    var t;
    (vo = n.store.getState()).internal.active &&
      (vo.frameloop === `always` || vo.internal.frames > 0) &&
      !((t = vo.gl.xr) != null && t.isPresenting) &&
      (go += po(e, vo));
  }
  if (((ho = !1), lo(`after`, e), go === 0)) return lo(`tail`, e), (mo = !1), cancelAnimationFrame(_o);
}
function bo(e, t = 1) {
  var n;
  if (!e) return Ea.forEach((e) => bo(e.store.getState(), t));
  ((n = e.gl.xr) != null && n.isPresenting) ||
    !e.internal.active ||
    e.frameloop === `never` ||
    (t > 1
      ? (e.internal.frames = Math.min(60, e.internal.frames + t))
      : ho
        ? (e.internal.frames = 2)
        : (e.internal.frames = 1),
    mo || ((mo = !0), requestAnimationFrame(yo)));
}
function xo(e, t = !0, n, r) {
  if ((t && lo(`before`, e), n)) po(e, n, r);
  else for (let t of Ea.values()) po(e, t.store.getState());
  t && lo(`after`, e);
}
var So = wn.createContext(null);
function Co({
  iterations: e = 10,
  ms: t = 250,
  threshold: n = 0.75,
  step: r = 0.1,
  factor: i = 0.5,
  flipflops: a = 1 / 0,
  bounds: o = (e) => (e > 100 ? [60, 100] : [40, 60]),
  onIncline: s,
  onDecline: c,
  onChange: l,
  onFallback: u,
  children: d,
}) {
  let [f, p] = wn.useState(() => ({
      fps: 0,
      index: 0,
      factor: i,
      flipped: 0,
      refreshrate: 0,
      fallback: !1,
      frames: [],
      averages: [],
      subscriptions: new Map(),
      subscribe: (e) => {
        let t = Symbol();
        return f.subscriptions.set(t, e.current), () => void f.subscriptions.delete(t);
      },
    })),
    m = 0;
  return (
    vi(() => {
      let { frames: i, averages: d } = f;
      if (!f.fallback && d.length < e) {
        i.push(performance.now());
        let p = i[i.length - 1] - i[0];
        if (p >= t) {
          if (
            ((f.fps = +Math.round((i.length / p) * 1e3)),
            (f.refreshrate = Math.max(f.refreshrate, f.fps)),
            (d[f.index++ % e] = f.fps),
            d.length === e)
          ) {
            let [t, i] = o(f.refreshrate),
              p = d.filter((e) => e >= i),
              h = d.filter((e) => e < t);
            p.length > e * n &&
              ((f.factor = Math.min(1, f.factor + r)),
              f.flipped++,
              s && s(f),
              f.subscriptions.forEach((e) => e.onIncline && e.onIncline(f))),
              h.length > e * n &&
                ((f.factor = Math.max(0, f.factor - r)),
                f.flipped++,
                c && c(f),
                f.subscriptions.forEach((e) => e.onDecline && e.onDecline(f))),
              m !== f.factor &&
                ((m = f.factor), l && l(f), f.subscriptions.forEach((e) => e.onChange && e.onChange(f))),
              f.flipped > a &&
                !f.fallback &&
                ((f.fallback = !0),
                u && u(f),
                f.subscriptions.forEach((e) => e.onFallback && e.onFallback(f))),
              (f.averages = []);
          }
          f.frames = [];
        }
      }
    }),
    wn.createElement(So.Provider, { value: f }, d)
  );
}
var wo = (e, t, n = {}, r = {}) => {
    e.onBeforeCompile = (e) => {
      Object.assign(e.uniforms, t);
      for (let [t, r] of Object.entries(n))
        e.vertexShader = e.vertexShader.replace(
          `#include <${t}>`,
          `#include <${t}>
${r}`,
        );
      for (let [t, n] of Object.entries(r))
        e.fragmentShader = e.fragmentShader.replace(
          `#include <${t}>`,
          `#include <${t}>
${n}`,
        );
    };
    let i = JSON.stringify([n, r]);
    return (e.customProgramCacheKey = () => i), e;
  },
  To = `
float hash1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }`,
  P = {
    uTime: { value: 0 },
    uLamp: { value: 0 },
    uGrow: { value: 0 },
    uEye: { value: [0, 0, 0] },
    uSwing: { value: Array.from({ length: 6 }, () => new yt()) },
  },
  Eo = new Float32Array(18);
gt.physical.uniforms.uSky = { value: Eo };
var es = Tt;
es.lights_pars_begin.includes(`uSky`) ||
  ((es.lights_pars_begin += `
#ifdef STANDARD
uniform vec3 uSky[6];
float lobe(float s, float n, float m) { float k = n * m / (n + m); return pow(s, k) * (k + 1.) / (n + 1.); }
// رنگ آسمان به طرف d، همان‌قدر محو که سطحی به درشتی r می‌بیند
vec3 skyAt(vec3 d, float r) {
  float h = max(d.y, 0.), up = smoothstep(-1.35 * r - .01, 1.35 * r + .01, d.y), f = .9 - .9 * exp(-4.2 * (h * (1. - .85 * r) + .3 * r)), s = max(dot(d, uSky[4]), 0.), m = max(1., .5 / (r * r * r * r + .001));
  return mix(uSky[3], mix(uSky[1], uSky[0], f) + uSky[2] * (.28 * lobe(s, 7., m) * (1. - h) + .45 * lobe(s, 90., m)), up);
}
float grit(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 q = vec4(i, i + 1.), h = fract(vec4(dot(q.xy, vec2(.1031, .1367)), dot(q.zy, vec2(.1031, .1367)), dot(q.xw, vec2(.1031, .1367)), dot(q.zw, vec2(.1031, .1367))) * 7.919); h = fract(h * (h + 33.33) * 17.17); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
vec3 skyMirror(vec3 v, vec3 n, float r) { return skyAt(transformDirectionByInverseViewMatrix(normalize(mix(reflect(-v, n), n, pow4(r))), viewMatrix), r); }
#endif`),
  (es.emissivemap_fragment += `
#if defined(STANDARD) && !defined(INDOOR)
if (uSky[5].x + uSky[5].y > 0.) {
  #ifndef WEATHER
  #define WEATHER 1.
  #endif
  float upward = dot(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec3 spot = cameraPosition - (vec4(vViewPosition, 0.) * viewMatrix).xyz;
  float lump = grit(spot.xz * .4) * .6 + grit(spot.xz * 2.3) * .4, lie = uSky[5].x;
  lie = smoothstep(1. - lie, 1.3 - lie, .3 + .7 * lump) * smoothstep(.2, .62, upward) * WEATHER; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .85, .92) * (.93 + .1 * lump), lie * .96); roughnessFactor = mix(roughnessFactor, .92, lie); metalnessFactor *= 1. - lie;
  float wet = uSky[5].y * smoothstep(.3, .8, upward); diffuseColor.rgb *= 1. - .14 * uSky[5].y - .3 * wet; roughnessFactor = mix(roughnessFactor, mix(.5, .07, smoothstep(.5, .66, lump)), wet);
}
#endif`),
  (es.lights_fragment_maps += `
#if defined(STANDARD) && defined(RE_IndirectSpecular)
  irradiance += PI * skyAt(transformNormalByInverseViewMatrix(geometryNormal, viewMatrix), 1.);
  radiance += skyMirror(geometryViewDir, geometryNormal, material.roughness);
#endif`));
var ts = ({ index: e, ...t }) => {
    let n = new et();
    for (let e in t)
      n.setAttribute(e, new Ct(t[e], e === `aT` ? 4 : e === `aD` ? 1 : e === `aL` || e === `uv` ? 2 : 3));
    return e && n.setIndex(new Ct(e, 1)), n;
  },
  ns = (e, t, n) => {
    let r = new re(e, t, n);
    return (r.instanceColor = new dt(new Float32Array(n * 3).fill(1), 3)), r;
  },
  F = (e, t, n) => {
    (e = e.index ? e.toNonIndexed() : e).deleteAttribute(`uv`);
    let r = e.attributes.position.count,
      i = new D(t),
      a = new Float32Array(r * 3);
    for (let e = 0; e < r; e++) i.toArray(a, e * 3);
    return (
      e.setAttribute(`color`, new Ct(a, 3)),
      n !== void 0 && e.setAttribute(`aPart`, new Ct(new Float32Array(r).fill(n), 1)),
      e
    );
  },
  I = (e, t, n, r, i, a, o, s) => F(new _t(e, t, n).translate(r, i + t / 2, a), o, s),
  L = (e, t, n, r, i, a, o, s = 16, c) => F(new Ce(t, e, n, s).translate(r, i + n / 2, a), o, c),
  R = (e, t, n, r, i, a = 5) => {
    let o = new E(...e),
      s = new E(...t).sub(o),
      c = new Ce(n, n, s.length(), a);
    return (
      c.applyQuaternion(new xe().setFromUnitVectors(new E(0, 1, 0), s.clone().normalize())),
      c.translate(...o.addScaledVector(s, 0.5).toArray()),
      F(c, r, i)
    );
  },
  rs = 0.07,
  is = {
    beige: [1.2, 0.6, 0.3, 0.07],
    goldstone: [1.93, 1.1, 0.12, 0.16],
    white: [1.5, 3.3, 0.16, 0.02],
    navy: [1.1, 1.65, 0.3, 0.05],
    darkstone: [1.2, 0.8, 0.35, 0.12],
    stone_light: [0.9, 0.45, 0.32, 0.12],
    peach: [1.2, 0.6, 0.26, 0.06],
    peach_light: [1.2, 0.6, 0.2, 0.05],
    terracotta: [0.6, 0.3, 0.3, 0.1],
    grey: [1.2, 0.6, 0.25, 0.06],
    concrete: [2.4, 1.2, 0.14, 0.05],
    wood: [0.14, 99, 0.45, 0.16],
    paving: [0.8, 0.8, 0.25, 0.08],
    cream: [2.4, 3.3, 0.1, 0.03],
    graystone: [2.5, 3.3, 0.08, 0.16],
    marble: [1.6, 1.1, 0.22, 0.1],
    brown: [2.4, 3.3, 0.1, 0.03],
    blue: [2.4, 3.3, 0.12, 0.03],
    deck: [0.14, 99, 0.45, 0.16],
    slat: [0.15, 99, 0.2, 0.2],
  },
  as = `uniform vec2 uGap; void cut(float y) { if (y > uGap.x && y < uGap.y) discard; }`,
  os = {
    common: `uniform float uIn; uniform sampler3D uDay; uniform vec4 uDayAt; uniform vec3 uDaySize; uniform mat2 uDayTurn;
#define WEATHER (1. - uIn)`,
    lights_fragment_maps: `if (uIn > 0.) {
    vec3 n = gl_FrontFacing ? vNb : -vNb, q = vP + n * uDayAt.w; q.xz = uDayTurn * q.xz; vec2 l = texture(uDay, (q - uDayAt.xyz) / uDayAt.w / uDaySize).rg;
    vec3 sky = mix(uSky[1], uSky[0], .4); sky = mix(vec3(dot(sky, vec3(.3, .6, .1))), sky, .15) * vec3(1.12, 1.03, .91);
    irradiance = mix(irradiance, PI * (sky * (pow(l.r, .4) * 1.5 + .88) + vec3(1., .8, .56) * .42 * uLamp) * mix(.62, 1., smoothstep(.2, .72, l.g)) * (1. + .08 * n.x + .05 * n.z - .06 * n.y), uIn); radiance *= mix(1., .12 + l.r * .6, uIn); }`,
  },
  ss = `
attribute vec3 aC; attribute vec4 aT; uniform float uB, uOpen, uLift, uFlat, uAway; uniform vec3 uCam; uniform float uY[18];
vec3 rotAbout(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1. - c); }
vec3 flyN(vec3 n) { return n; }
vec3 fly(vec3 p, inout vec3 n) {
  float k = clamp((uB - aT.x) / ${rs}, 0., 1.), m = pow(1. - k, 3.);
  if (aT.z < .5) p.y += 6. * m;
  else if (aT.z < 1.5) p.y = aC.y + (p.y - aC.y) * (1. - m);
  else {
    vec2 a = abs(aC.xz); vec3 d = a.x * 1.08 > a.y ? vec3(sign(aC.x), 0., 0.) : vec3(0., 0., sign(aC.z)), ax = vec3(-d.z, 0., d.x);
    float r = m * (.9 + aT.w); p = aC + rotAbout(p - aC, ax, r); n = rotAbout(n, ax, r);
    p += d * m * (9. + 5. * aT.w) + vec3(0., (2. - 5. * aT.w) * m, 0.);
  }
  p = mix(aC, p, smoothstep(0., .25, k));
  if (uOpen > -.5) {
    float up = aT.y - uOpen;
    if (up > .5) { p.y += .05 + uLift * uLift * (36. + up * 6.); // چند سانتی، تا سقف خود خانه از زیر سلب پنهان نشود
      if (uLift > .995) p = aC; }
    else if (up > -.5) {
      bool within = abs(uCam.x) < 7. && abs(uCam.z) < 12.3 && abs(uCam.y - uY[int(uOpen + .5)] - 1.9) < 1.6;
      if (abs(aT.z - 1.) < .1 || aT.z > 2.5 || (uAway > .5 && within)) p = aC; // uAway: دیواری که کلکین‌هایش در همه منزل‌ها یک رقم نیست؛ از داخل، دیوار خود خانه بس است
      else if (aT.z > 1.5) { if (dot(n.xz, aC.xz) < -.5) p.xz -= n.xz * .07; p.xz *= 1.003; } // روی داخل دیوار، پشت دیوار خود خانه پنهان شود؛ لبه‌هایش هم، که ۱۵ میلی‌متر داخل اتاق می‌زند
      float y0 = uY[int(uOpen + .5)] + .3; if (p.y > y0) p.y = y0 + (p.y - y0) * (1. - uFlat);
    }
  }
  return p;
}`,
  cs = `
attribute float aD; uniform vec4 uSwing[6];
void swing(inout vec3 p, inout vec3 n) {
  if (aD > .5) for (int i = 0; i < 6; i++) if (abs(aD - uSwing[i].x) < .5) { float c = cos(uSwing[i].w), s = sin(uSwing[i].w); mat2 r = mat2(c, -s, s, c); p.xz = uSwing[i].yz + r * (p.xz - uSwing[i].yz); n.xz = r * n.xz; }
}`,
  ls = {
    beginnormal_vertex: `vec3 flown = fly(position, objectNormal);`,
    begin_vertex: `transformed = flown; vP = position; vNb = normal; vK = aT.w; vF = vec2(uY[int(aT.y + .5)], uY[int(aT.y + 1.5)]);`,
  },
  us = `varying vec3 vP; flat varying vec3 vNb; flat varying float vK; flat varying vec2 vF;`,
  ds = {
    common: `${us} ${To} uniform float uLamp, uGraze, uGlow, uVein, uEven, uBond, uSize; uniform vec4 uTile, uMore; vec2 gTilt = vec2(0.);`,
    color_fragment: `if (uTile.x > 0.) {
    vec2 q = abs(vNb.y) > .5 ? vP.xz : abs(vNb.x) > .5 ? vP.zy : vP.xy; if (uMore.w > .5) q = q.yx + vec2(0., 33.); q = (q + vec2(50., .02)) / uSize;
    float row = floor(q.y / uTile.y); q.x += .5 * uTile.x * mod(row, 2.) * uBond; vec2 id = vec2(floor(q.x / uTile.x), row), f = q - id * uTile.xy; vec2 e = fwidth(q);
    float gap = 1. - smoothstep(.006, .006 + e.x * 1.5, min(f.x, uTile.x - f.x)) * smoothstep(.006, .006 + e.y * 1.5, min(f.y, uTile.y - f.y)); gap *= 1. - smoothstep(.06, .3, max(e.x, e.y));
    float tone = (hash1(id + floor(vK * 9.)) - .5) * uTile.w * 2. + (fbm(q * 1.7) - .5) * (uTile.w * 1.6 + .04);
    diffuseColor.rgb *= (1. + tone) * (1. - gap * max(uTile.z, 0.)); if (uTile.z < 0.) gap = mix(gap, .012 / uTile.x + .012 / uTile.y, smoothstep(.1, .35, max(e.x / uTile.x, e.y / uTile.y))), diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .47, .42), gap * -uTile.z);
    float far = max(e.x, e.y);
    if (uMore.x > 0.) { // رگ چوب: موج‌های دراز در طول تخته؛ از دور کم می‌شود تا نلرزد
      vec2 g = vec2(q.x * 30. + hash1(id) * 60., q.y * .9 + hash1(id.yx + 3.) * 20.); g.x += fbm(vec2(q.x * 6., q.y * .7) + hash1(id) * 9.) * 7.;
      diffuseColor.rgb *= 1. + ((fbm(g) - .47) * 1.5 * (1. - smoothstep(.015, .08, far)) + (vnoise(g * vec2(.22, 1.)) - .5) * .5) * uMore.x; }
    if (uMore.y > 0.) { // لبهٔ هر تخته کمی خم است و نور را می‌گیرد؛ بالاتر از ۱، روی سنگ هم ناهموار
      float w = min(.03, uTile.x * .16), near = 1. - smoothstep(w * .5, w * 2.5, far); vec2 b = uTile.xy - f;
      gTilt = (smoothstep(vec2(0.), vec2(w), f) - smoothstep(vec2(0.), vec2(w), b)) * .7 * min(uMore.y, 1.) * near + (vec2(hash1(id + 5.), hash1(id + 9.)) - .5) * .05 * uMore.y;
      float lump = uMore.y - 1.; if (lump > 0.) { vec2 h = q * 7. / max(uTile.x, .4); gTilt += (vec2(fbm(h + 3.), fbm(h + 40.)) - .47) * lump * 1.6 * (1. - smoothstep(.05, .3, far)); } }
    if (uMore.z > 0.) { float a = q.x * 6.2832 / uTile.x, k = 1. - smoothstep(.2, .6, far / uTile.x); gTilt.x += cos(a) * uMore.z * k; diffuseColor.rgb *= 1. + (sin(a) * .18 - .06) * k; }
    if (uVein < 0.) diffuseColor.rgb *= 1. + ((vnoise(q * 95.) - .5) * (1. - smoothstep(.004, .02, far)) + (vnoise(q * 34.) - .5) * .6 * (1. - smoothstep(.012, .06, far))) * -uVein;
    if (uVein > 0.) { // رگ‌های دراز و کج: خط‌های موازی که موج خورده‌اند؛ تقسیم بر تندی، تا همه‌جا یک‌سان باریک باشد
      float w = max(e.x, e.y) + 1e-5, g = fbm(q * .7), t = dot(q, vec2(.42, .3)) + g * 1.5, s = dot(q, vec2(-.5, .75)) + fbm(q * 1.1 + 7.) * 1.7;
      float n = abs(fract(t) - .5) / max(fwidth(t) / w, .2), m = abs(fract(s) - .5) / max(fwidth(s) / w, .3);
      diffuseColor.rgb += (uVein > 1.5 ? -1.6 * diffuseColor.rgb : vec3(1.)) * (smoothstep(.016 + w, 0., n) * .2 * smoothstep(.3, .6, fbm(q * .9 + 3.)) + smoothstep(.006 + w * .5, 0., m) * .09 * smoothstep(.4, .6, g)); } }`,
    normal_fragment_maps: `if (gTilt != vec2(0.)) {
    vec3 a = abs(vNb.y) < .5 && abs(vNb.x) > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.), b = abs(vNb.y) > .5 ? vec3(0., 0., 1.) : vec3(0., 1., 0.); if (uMore.w > .5) { vec3 c = a; a = b; b = c; }
    normal = normalize(normal + (viewMatrix * vec4(a * gTilt.x + b * gTilt.y, 0.)).xyz); }`,
    emissivemap_fragment: `
    vec2 F = uEven > 0. ? (floor(vP.y / uEven) + vec2(0., 1.)) * uEven : vF; float gy = vP.y - F.x, graze = exp(-gy * .85) * .42 + exp(-(F.y - gy - F.x) * 2.2) * .12 + exp(-vP.y * .11) * .55; // چراغ پای هر منزل و پای ساختمان
    totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .72, .42) * graze * uLamp * step(abs(vNb.y), .5) * uGraze + diffuseColor.rgb * uGlow * (.38 + uLamp * .8);`,
  },
  fs = {
    common: `${us} ${To} 
uniform float uLamp; float gK;
vec3 room(vec3 P, vec3 N, vec3 D, vec2 fy, float always) {
  bool sx = abs(N.x) > abs(N.z); float s = sx ? sign(N.x) : sign(N.z);
  vec3 q = sx ? vec3(P.z, P.y, -P.x * s) : vec3(P.x, P.y, -P.z * s), d = sx ? vec3(D.z, D.y, -D.x * s) : vec3(D.x, D.y, -D.z * s);
  d = mix(d, vec3(1e-4), lessThan(abs(d), vec3(1e-4)));
  float tall = fy.y - fy.x, id = floor((q.x + 20.) / 4.4) + floor(fy.x) * 7. + (sx ? 50. : 0.) + s * 31.;
  vec3 lo = vec3(floor((q.x + 20.) / 4.4) * 4.4 - 20., fy.x + .3, q.z), sz = vec3(4.4, tall - .36, 4.4);
  vec3 t = (lo + sz * step(0., d) - q) / d; float m = min(t.x, min(t.y, t.z)); vec3 h = (q + d * m - lo), u = h / sz;
  float a = hash1(vec2(id, 1.7)), b = hash1(vec2(id, 5.3)), lit = max(step(.36, a), always);
  vec3 wall = mix(vec3(.80, .72, .60), b > .7 ? vec3(.34, .42, .50) : vec3(.72, .62, .50), b), c;
  if (m == t.y) c = d.y > 0. ? vec3(.86, .82, .75) : mix(vec3(.36, .22, .13), vec3(.58, .51, .42), step(.25, u.x) * step(u.x, .8) * step(.2, u.z));
  else if (m == t.x) c = wall * .9;
  else { // دیوار روبه‌رو: تابلو، چوکی، الماری
    c = wall; vec2 w = h.xy;
    vec2 f = abs(w - vec2(2.2 + (a - .5), 1.75)) - vec2(.62, .4); if (max(f.x, f.y) < 0.) c = mix(vec3(.78, .55, .28), vec3(.12, .2, .33) + .3 * hash1(floor(w * 5.)), step(max(f.x, f.y), -.05));
    if (w.y < .82 && abs(w.x - 2.2) < 1.25) c = b > .5 ? vec3(.62, .57, .5) : vec3(.10, .17, .28);
    if (a > .62 && w.x > 3.45) c = mix(vec3(.26, .15, .08), vec3(.6, .4, .25), step(.8, fract(w.y * 2.6)));
  }
  vec3 L = vec3(2.2, sz.y - .25, 2.2) - h; float lamp = 1. / (.55 + dot(L, L) * .32);
  float cove = m == t.y && d.y > 0. ? .5 : 0.;
  vec3 warm = mix(vec3(1., .66, .34), vec3(1., .80, .58), b);
  vec3 col = c * (warm * (lamp * 2.4 + cove) * uLamp * mix(.05, 1.15, lit) + vec3(.66, .74, .84) * (.12 + .8 * exp(-h.z * .6)) * (1. - uLamp));
  // پرده
  vec3 cu = q + d * ((lo.z + .12 - q.z) / d.z) - lo; float side = min(cu.x, 4.4 - cu.x), open = mix(.35, 1.1, a);
  float fold = .72 + .28 * sin(cu.x * 34.); float cur = smoothstep(open + .02, open - .02, side) * .86;
  col = mix(col, vec3(.86, .80, .70) * fold * (warm * uLamp * mix(.06, .62, lit) + vec3(.4, .46, .54) * (1. - uLamp)), cur);
  return col;
} uniform vec3 uCam; uniform float uAlways, uEven; uniform vec2 uSee;`,
    emissivemap_fragment: `
    vec3 I = normalize(vP - uCam); float face = abs(dot(I, vNb));
    totalEmissiveRadiance += room(vP, gl_FrontFacing ? vNb : -vNb, I, uEven > 0. ? (floor(vP.y / uEven) + vec2(0., 1.)) * uEven : vF, uAlways) * (1. - pow(1. - face, 4.)) * uSee.x * mix(vec3(1.), sqrt(diffuseColor.rgb / (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) + .001)), uSee.y);`,
  },
  ps = /^(marble|blue)$/,
  ms = {
    metal: [`#22252b`, 0.42, 0.5],
    navy: [`#1d3d62`, 0.35],
    gold: [`#c9984f`, 0.28],
    rail_glass: [`#9fc0cf`, 0.05, 0],
    rail_smoke: [`#20262c`, 0.08, 0],
  };
function hs(e) {
  let { name: t, clear: n } = e,
    r = /^glass/.test(t),
    i = /^rail/.test(t),
    [a, o = e.roughness, s = e.metalness] = r ? [`#0a121b`, 0.07, 0] : (ms[t] ?? [e.color]),
    c = e.tile ?? is[t] ?? [0, 1, 0, 0],
    [l, u] = e.see ?? [1, e.own ? 0.7 : 0],
    [d, f, p] = e.waves ?? [0, 0, 0];
  return [
    {
      color: e.own ?? a,
      roughness: e.rough ?? o,
      metalness: e.metal ?? s,
      ...(i && { opacity: n ? 1 - n * 0.095 : (e.opacity ?? (t === `rail_smoke` ? 0.55 : 0.34)) }),
    },
    r
      ? { uAlways: +(t === `glass_lit`), uEven: e.even ?? 0, uSee: new rt(n ? n / 10 : l, u) }
      : {
          uEven: e.even ?? 0,
          uTile: new yt(...c.slice(0, 4)),
          uBond: c[4] ?? +(c[1] <= 0.99),
          uSize: e.size ?? 1,
          uMore: new yt(d, f, p, +!!e.turn),
          uGraze: /^rail|led/.test(t) ? 0 : /concrete|metal/.test(t) ? 0.25 : 1,
          uGlow: t === `led` ? 2.6 : 0,
          uVein: e.vein ?? +(t === `marble`),
          uAway: +(e.away ?? ps.test(t)),
        },
  ];
}
function z(e, t, n) {
  let r = /^glass/.test(e.name),
    [i, a] = hs(e),
    o = new C({ ...i, ...e.more, ...(/^rail/.test(e.name) && { transparent: !0, depthWrite: !1 }) }),
    s = (o.userData.mine = Object.fromEntries(Object.entries(a).map(([e, t]) => [e, { value: t }]))),
    c = r ? fs : ds;
  return wo(
    o,
    { ...t, ...s, ...n?.u, uLamp: P.uLamp, uSwing: P.uSwing },
    {
      common: `${ss} ${us} ${n ? cs : ``}`,
      ...ls,
      ...(n && { beginnormal_vertex: `${ls.beginnormal_vertex} swing(flown, objectNormal);` }),
    },
    n
      ? {
          ...c,
          ...os,
          common: `${c.common} ${as} ${os.common}`,
          color_fragment: `cut(vP.y); ${c.color_fragment ?? ``}`,
        }
      : c,
  );
}
var gs = (e, t) =>
    wo(
      new ie({ color: e, transparent: !0, blending: 2, depthWrite: !1, fog: !1 }),
      { ...t, uLamp: P.uLamp },
      {
        common: `${ss} varying vec2 vL;`,
        begin_vertex: `vec3 dn = vec3(0., 1., 0.); transformed = fly(position, dn); vL = position.zy - aC.zy;`,
      },
      {
        common: `uniform float uLamp; varying vec2 vL;`,
        color_fragment: `
    vec2 a = abs(vL); float d = max(a.y - .3, 0.), w = .03 + d * .3, fan = exp(-a.x * a.x / (w * w)) * exp(-d * 2.6) * smoothstep(.28, .42, a.y), halo = exp(-(a.x * a.x + d * d) * 22.) * .09;
    diffuseColor.rgb *= (fan * 1.5 + halo) * smoothstep(.6, .4, a.x) * smoothstep(1., .7, a.y) * uLamp;`,
      },
    ),
  _s = (e, { color: t, kind: n, ink: r, gloss: i, size: a, clear: o, turn: s }) => {
    let c = n !== `hide` && mn[n],
      l = { ...(i && { rough: A(i) }), ...(a && { size: k(a) }), clear: o, turn: !!s != !!c?.turn };
    if ((r && (t = `#ffffff`), !t && !c)) return { ...e, ...l };
    let u = { side: e.more?.side ?? 0, vertexColors: !!r };
    return {
      ...e,
      away: e.away ?? ps.test(e.name),
      ...(c && {
        name: c.as,
        rough: c.rough,
        metal: c.metal,
        tile: c.tile,
        vein: c.vein,
        waves: c.more,
        see: c.see,
        opacity: c.opacity,
      }),
      ...l,
      more: u,
      worn: !0,
      color: t ?? (e.more?.map ? `#d8cfbf` : e.color),
      own: t ?? c?.color,
    };
  },
  vs = (e, t) =>
    [`glass`, `rail`].every((n) => e.name.startsWith(n) === t.name.startsWith(n)) && !e.worn == !t.worn;
function ys(
  { y: e, last: t, meshes: n, lines: r, own: i, look: a = i?.look ?? {} },
  o = {
    uB: { value: 1 },
    uOpen: { value: -1 },
    uLift: { value: 0 },
    uFlat: { value: 0 },
    uCam: { value: new E() },
    uY: { value: Array.from({ length: 18 }, (t, n) => e[Math.min(n, e.length - 1)]) },
  },
) {
  let s = new S();
  i &&
    (i.u = {
      uGap: { value: new rt() },
      uIn: { value: 0 },
      uDay: { value: null },
      uDayAt: { value: new yt() },
      uDaySize: { value: new E() },
      uDayTurn: { value: new ge() },
    });
  let c = wo(
      new ye(),
      { ...o, ...i?.u, uSwing: P.uSwing },
      {
        common: ss + (i ? `varying float vY; ${cs}` : ``),
        begin_vertex:
          `vec3 dn = vec3(0., 1., 0.); transformed = fly(position, dn);` +
          (i ? `vY = position.y; swing(transformed, dn);` : ``),
      },
      i ? { common: `varying float vY; ${as}`, map_fragment: `cut(vY);` } : {},
    ),
    l = (e, t, n) => {
      let r = new an(e, t.name === `wash` ? gs(t.color, o) : z(t, o, i)),
        a = /^rail|wash/.test(t.name);
      return (
        (r.name = t.name),
        (r.frustumCulled = !1),
        (r.userData = { part: n, more: {} }),
        (r.castShadow = !a),
        (r.receiveShadow = !0),
        (r.customDepthMaterial = c),
        a && (r.renderOrder = 3),
        s.add(r),
        r
      );
    },
    u = n.map(({ src: e, piece: t, ...n }, r) => l(ts(n), e, r)),
    d = {},
    f = (e) => (d[e] ??= new D(e).toArray()),
    p = (e, t, n) => {
      let r = e.userData.worn ?? t,
        a = (e.userData.worn = _s(t, n)),
        s = /^rail/.test(a.name);
      if (((e.visible = n.kind !== `hide`), t.name !== `wash`)) {
        if (vs(r, a)) {
          let [t, n] = hs(a);
          e.material.setValues(t);
          for (let t in n) e.material.userData.mine[t].value = n[t];
        } else
          e.material.dispose(), (e.material = z(a, o, i)), (e.castShadow = !s), (e.renderOrder = s ? 3 : 0);
      }
    },
    m = (e) => {
      let t = {};
      for (let n in e) (t[pn(n)] ??= {})[n] = e[n];
      n.forEach(({ src: e, piece: n }, r) => {
        let i = u[r],
          {
            userData: a,
            geometry: { index: o, attributes: s },
          } = i,
          c = t[r] ?? {},
          d = JSON.stringify(c);
        if (a.key === d || ((a.key = d), p(i, e, c[r] ?? {}), !n)) return;
        let m = 0;
        for (let e of Object.values(a.more)) e.visible = !1;
        for (let { id: t, look: u, tris: d, ink: p } of dn(c, r, n)) {
          p && (a.ink ??= new Ct(new Float32Array(s.position.array.length), 3));
          let n =
            t === void 0
              ? i
              : (a.more[t] ??= l(
                  Object.assign(new et(), { index: o, attributes: { ...s, ...(p && { color: a.ink }) } }),
                  _s(e, { ...u, ink: p }),
                  r,
                ));
          n !== i && (n.visible = !0),
            n.geometry.setDrawRange(m, d.length * 3),
            d.forEach((e, t) => {
              for (let n = e * 3; n < e * 3 + 3; n++)
                (o.array[m++] = n), p && a.ink.array.set(f(p[t]), n * 3);
            });
        }
        (o.needsUpdate = !0), a.ink && (a.ink.needsUpdate = !0);
      });
    };
  return (
    m(a),
    {
      group: s,
      u: o,
      own: i,
      dress: m,
      parts: n.map(({ src: e }) => ({
        name: e.name.replace(/^up /, ``),
        pic: !!e.more?.map,
        color: /^glass/.test(e.name) ? `#31475a` : e.more?.map ? `#d8cfbf` : (ms[e.name]?.[0] ?? e.color),
        rough: ms[e.name]?.[1] ?? e.roughness,
        tile: e.name in is,
      })),
      pieces: n.map((e) => e.piece),
      floors: e.length - 2,
      y: e,
      lines: r,
      level: (e) => (e / (1 - rs)) * t,
    }
  );
}
function bs(e, t = !1) {
  let n = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    i = new Set(Object.keys(e[0].morphAttributes)),
    a = {},
    o = {},
    s = e[0].morphTargetsRelative,
    c = new et();
  c.morphTargetsRelative = s;
  let l = 0;
  for (let u = 0; u < e.length; ++u) {
    let d = e[u],
      f = 0,
      p = 0;
    if (n !== (d.index !== null))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`,
        ),
        null
      );
    for (let e in d.attributes) {
      if (!r.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have compatible attributes; make sure "` +
              e +
              `" attribute exists among all geometries, or in none of them.`,
          ),
          null
        );
      a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++;
    }
    if (f !== r.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. Make sure all geometries have the same number of attributes.`,
        ),
        null
      );
    if (s !== d.morphTargetsRelative)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. .morphTargetsRelative must be consistent throughout all geometries.`,
        ),
        null
      );
    for (let t in d.morphAttributes) {
      if (!i.has(t))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `.  .morphAttributes must be consistent throughout all geometries.`,
          ),
          null
        );
      if (d.morphAttributes[t].length !== e[0].morphAttributes[t].length)
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have the same number of morph targets for the "` +
              t +
              `" morph attribute.`,
          ),
          null
        );
      o[t] === void 0 && (o[t] = []), o[t].push(d.morphAttributes[t]), p++;
    }
    if (p !== i.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. Make sure all geometries have the same number of morph attributes.`,
        ),
        null
      );
    if (t) {
      let e;
      if (n) e = d.index.count;
      else if (d.attributes.position !== void 0) e = d.attributes.position.count;
      else
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. The geometry must have either an index or a position attribute`,
          ),
          null
        );
      c.addGroup(l, e, u), (l += e);
    }
  }
  if (n) {
    let t = 0,
      n = [];
    for (let r = 0; r < e.length; ++r) {
      let i = e[r].index;
      for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
      t += e[r].attributes.position.count;
    }
    c.setIndex(n);
  }
  for (let e in a) {
    let t = xs(a[e]);
    if (!t)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
            e +
            ` attribute.`,
        ),
        null
      );
    c.setAttribute(e, t);
  }
  for (let e in o) {
    let t = o[e][0].length;
    if (t !== 0) {
      (c.morphAttributes = c.morphAttributes || {}), (c.morphAttributes[e] = []);
      for (let n = 0; n < t; ++n) {
        let t = [];
        for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
        let r = xs(t);
        if (!r)
          return (
            console.error(
              `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
                e +
                ` morphAttribute.`,
            ),
            null
          );
        c.morphAttributes[e].push(r);
      }
    }
  }
  return c;
}
function xs(e) {
  let t,
    n,
    r,
    i = -1,
    a = 0;
  for (let o = 0; o < e.length; ++o) {
    let s = e[o];
    if ((t === void 0 && (t = s.array.constructor), t !== s.array.constructor))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`,
        ),
        null
      );
    if ((n === void 0 && (n = s.itemSize), n !== s.itemSize))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`,
        ),
        null
      );
    if ((r === void 0 && (r = s.normalized), r !== s.normalized))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`,
        ),
        null
      );
    let c = s.isInterleavedBufferAttribute ? ae : s.gpuType;
    if ((i === -1 && (i = c), i !== c))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`,
        ),
        null
      );
    a += s.count * n;
  }
  let o = new t(a),
    s = new Ct(o, n, r),
    c = 0;
  for (let t = 0; t < e.length; ++t) {
    let r = e[t];
    if (r.isInterleavedBufferAttribute) {
      let e = c / n;
      for (let t = 0, i = r.count; t < i; t++)
        for (let i = 0; i < n; i++) {
          let n = r.getComponent(t, i);
          s.setComponent(t + e, i, n);
        }
    } else o.set(r.array, c);
    c += r.count * n;
  }
  return i !== void 0 && (s.gpuType = i), s;
}
new Int32Array(new Float64Array(1).buffer);
var Ss = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  Cs = 1024,
  ws = new Float64Array(Cs * Cs),
  Ts = (e, t) => {
    let n = (e & 1023) * Cs + (t & 1023);
    if (ws[n]) return ws[n];
    let r = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
    return (ws[n] = r - Math.floor(r));
  },
  Es = (e, t) => {
    let n = Math.floor(e),
      r = Math.floor(t),
      i = e - n,
      a = t - r,
      o = i * i * (3 - 2 * i),
      s = a * a * (3 - 2 * a);
    return (
      (Ts(n, r) * (1 - o) + Ts(n + 1, r) * o) * (1 - s) + (Ts(n, r + 1) * (1 - o) + Ts(n + 1, r + 1) * o) * s
    );
  },
  ec = (e, t) => {
    let n = 0,
      r = 0.5;
    for (let i = 0; i < 5; i++)
      (n += r * (1 - Math.abs(2 * Es(e, t) - 1))), (e = e * 2.07 + 13.7), (t = t * 2.07 + 5.1), (r *= 0.5);
    return n;
  },
  tc = [
    [-390, -330, 260, 170, 150],
    [-150, -560, 300, 150, 105],
    [470, 330, 300, 190, 135],
    [120, 640, 340, 160, 120],
    [620, -260, 260, 230, 120],
    [-560, 260, 220, 260, 110],
  ];
function nc(e, t) {
  let n = 0,
    r = -1;
  for (let i = 0; i < tc.length; i++) {
    let a = tc[i],
      o = (e - a[0]) / a[2],
      s = (t - a[1]) / a[3],
      c = o * o + s * s;
    c < 1 &&
      (n = Math.max(
        n,
        a[4] *
          Ss(0, 1, 1 - Math.sqrt(c)) ** 0.82 *
          (0.42 + 0.86 * (r < 0 ? (r = ec(e * 0.0085 + 3, t * 0.0085)) : r)),
      ));
  }
  let i = Math.sqrt(e * e + t * t),
    a = Ss(820, 1700, i);
  return (
    a > 0 &&
      (n +=
        a *
        (250 +
          190 * Math.sin(Math.atan2(t, e) * 3 + 1.2) * 0.4 +
          330 * ec(e * 0.0021, t * 0.0021) -
          120 * Ss(1700, 2500, i))),
    n
  );
}
[
  `#d8ccb4`,
  `#c9b796`,
  `#e4dccb`,
  `#b99f7c`,
  `#cfc4ae`,
  `#a98d6d`,
  `#dcd6c8`,
  `#bfa98a`,
  `#c7cbc9`,
  `#9c8468`,
].map(a),
  [`#a58c6e`, `#b59a7a`, `#94795c`, `#c2ab8c`, `#9d8468`, `#8fa3a0`, `#b7a48c`, `#a9b7b3`].map(a);
var rc = [0, 0, 30, 30];
function ic() {
  let e = new en(560, 64);
  e.rotateX(-Math.PI / 2);
  let t = { uLamp: P.uLamp, uGrow: P.uGrow, uLand: { value: new yt(...rc) }, uFoot: { value: new yt() } },
    n = wo(
      new C({ roughness: 1 }),
      t,
      { common: `varying vec3 vW;`, begin_vertex: `vW = position;` },
      {
        common: `varying vec3 vW; uniform float uLamp, uGrow; uniform vec4 uLand, uFoot; ${To}
        float road, grown; float line(float x, float w) { float a = fwidth(x); return 1. - smoothstep(w - a, w + a, abs(x)); }`,
        color_fragment: `
        vec2 w = vW.xz, m = abs(mod(w + 38. , 76.) - 38.); vec2 toRoad = 38. - m; // فاصله تا محور سرک
        float n = fbm(w * .35), fine = vnoise(w * 5.);
        float d = min(toRoad.x, toRoad.y); road = 1. - smoothstep(5.4, 5.5, d);
        vec3 dirt = mix(vec3(.40, .32, .235), vec3(.30, .235, .17), n) * (.9 + .2 * fine);
        vec3 walk = vec3(.44, .42, .38) * (.92 + .1 * fine) * (1. - .16 * max(line(fract(w.x / 1.2) - .5, .012), line(fract(w.y / 1.2) - .5, .012)) * step(fwidth(w.x), .25));
        vec3 tar = vec3(.052, .054, .058) * (.8 + .5 * n + .15 * fine);
        float along = toRoad.x < toRoad.y ? w.y : w.x, cross = max(toRoad.x, toRoad.y);
        float open = smoothstep(6.5, 7.5, cross);
        float mark = open * max(line(d, .07) * step(.45, fract(along / 6.)), line(d - 5., .06));
        float zebra = step(5.9, cross) * step(cross, 8.6) * step(d, 4.7) * step(.5, fract(d / 1.1));
        tar = mix(tar, vec3(.62, .6, .55), max(mark, zebra) * .8);
        float park = step(abs(w.x), 106.) * step(46., w.y) * step(w.y, 106.);
        vec3 lawn = mix(vec3(.085, .16, .045), vec3(.13, .215, .06), vnoise(w * 1.7)) * (.8 + .4 * vnoise(w * 11.));
        float yard = smoothstep(.56, .62, vnoise(w * .09 + 4.)) * step(60., length(w)); // حویلی‌های سبز بین خانه‌ها
        dirt = mix(dirt, lawn * vec3(1.15, 1., .8), max(yard * .75, park * (1. - .85 * step(abs(length(fract(w / 76. + .5) * 76. - 38.) - 17.), 1.3))));
        vec3 base = mix(dirt, walk, 1. - smoothstep(7.9, 8., d));
        // زمین پروژه
        vec2 rim = uLand.zw - abs(w - uLand.xy); float edge = min(rim.x, rim.y), lot = step(0., edge), front = w.y, r = length(w * vec2(1., .92));
        grown = smoothstep(0., 4., uGrow * 48. - r - n * 5.) * lot;
        vec2 tile = w / vec2(1.2, .6); tile.x += .5 * mod(floor(tile.y), 2.);
        float gap = max(line(fract(tile.x) - .5, .008), line(fract(tile.y) - .5, .016)) * step(fwidth(w.x), .2);
        vec3 stone = mix(vec3(.50, .46, .39), vec3(.60, .56, .49), hash1(floor(tile))) * (1. - gap * .35);
        float path = max(step(max(abs(w.x) - 11.6, abs(w.y) - 12.8), 0.), step(abs(w.x - .8), 3.6) * step(0., w.y));
        path = max(path, step(abs(r - 23.), 1.1)); path = max(path, step(abs(w.x), 2.4) * step(w.y, 0.));
        if (uFoot.z > .5) { path = max(uFoot.w, max(step(max(abs(w.x) - uFoot.x, abs(w.y) - uFoot.y), 1.4), step(abs(w.x), 2.2) * step(0., w.y))); stone = mix(vec3(.72, .69, .62), stone, smoothstep(.3, .34, edge)); path = max(path, step(edge, .32)); } // دور ساختمان، راه پیش رو، و لبهٔ زمین
        base = mix(base, mix(lawn, stone, path), grown);
        diffuseColor.rgb = mix(base, tar, road);
        // حلقهٔ نور زیر چراغ‌های سرک
        vec2 lp = vec2(d - 6.6, mod(along, 17.) - 8.5); float pool = exp(-dot(lp, lp) * .035) * open * step(d, 30.);`,
        roughnessmap_fragment: `roughnessFactor = mix(1., .78, road);`,
        emissivemap_fragment: `totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .74, .44) * pool * uLamp * mix(1.9, .9, grown) * (1. - .62 * uSky[5].x);`,
      },
    );
  n.defines.WEATHER = `(1. - road * (.42 + .4 * (1. - smoothstep(.2, .6, min(abs(d - 1.7), abs(d - 3.3))))))`;
  let r = new an(e, n);
  return (r.receiveShadow = !0), (r.position.y = -0.02), (r.userData = t), r;
}
function ac({ matrix: e, color: t }) {
  let n = new _t(1, 1, 1).translate(0, 0.5, 0),
    r = wo(
      new C({ roughness: 0.95 }),
      { uLamp: P.uLamp },
      {
        common: `varying vec3 vL, vO; flat varying float vSeed, vShop; varying float vH;`,
        begin_vertex: `vec3 sz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * sz + vec3(sz.x * .5, 0., sz.z * .5); vO = normal; vSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.98, 78.23))) * 43758.5); vH = sz.y; vShop = step(instanceMatrix[3].y, .5) * step(5., sz.x) * step(fract(vSeed * 5.7), .75);`,
      },
      {
        common: `varying vec3 vL, vO; flat varying float vSeed, vShop; varying float vH; uniform float uLamp; float win, lit; vec3 sign = vec3(0.); ${To}
        float slot(float x, float a, float b, float e) { return smoothstep(a - e, a + e, x) * (1. - smoothstep(b - e, b + e, x)); }`,
        color_fragment: `
        vec2 q = abs(vO.x) > .5 ? vL.zy : vL.xy; vec2 cell = vec2(2.7 + vSeed * 1.2, 3.2); vec2 id = floor(q / cell), f = q - id * cell; vec2 e = fwidth(q) * .75;
        float wide = mix(.55, .95, fract(vSeed * 7.3));
        win = slot(f.x, .5 * wide, cell.x - .5 * wide, e.x) * slot(f.y, .95, 2.55, e.y) * step(abs(vO.y), .5);
        float glassy = step(18., vH) * step(.5, fract(vSeed * 3.1)), side = step(abs(vO.y), .5); // چند بلند منزل شیشه‌یی
        win = mix(win, slot(f.x, .07, cell.x - .07, e.x) * slot(f.y, .42, 3.1, e.y) * side, glassy);
        float far = smoothstep(.5, 1.6, max(e.x, e.y)); win = mix(win, mix(.3, .72, glassy) * side, far);
        lit = mix(step(.62, hash1(id + vSeed * 91.)), .42 * step(.5, hash1(vec2(floor(id.x / 3.), id.y) + vSeed * 91.)), glassy) * (1. - far) + far * mix(.3, .2, glassy); // شیشه‌یی: چراغ چند خانه یکجا و نرم، نه شطرنجی
        // دکان‌های منزل زمین: لوحهٔ رنگی، بعضی باز و روشن، بعضی دروازهٔ آهنی بسته
        float shop = vShop * side * step(vL.y, 3.05), n = floor(q.x / 3.4), sx = q.x - n * 3.4, own = hash1(vec2(n, vSeed * 53.)), opened = step(.38, hash1(vec2(n + 7., vSeed * 31.)));
        float gate = slot(sx, .22, 3.18, e.x) * slot(vL.y, .1, 2.25, e.y), board = slot(sx, .1, 3.3, e.x) * slot(vL.y, 2.38, 2.95, e.y); vec3 hue = .5 + .5 * cos(6.283 * (own + vec3(0., .33, .67))); hue = mix(vec3(dot(hue, vec3(.333))), hue, .6) * .5;
        win = mix(win, gate * opened, shop); lit = mix(lit, 1., shop);
        float dirt = fbm(q * .35 + vSeed * 40.);
        diffuseColor.rgb *= .78 + .34 * dirt; diffuseColor.rgb *= 1. - .22 * slot(f.y, 0., .22, e.y) * (1. - far) * step(abs(vO.y), .5);
        float top = vH - vL.y; diffuseColor.rgb *= 1. - .35 * smoothstep(1.4, 0., vL.y) * step(abs(vO.y), .5); // نم پایین دیوار
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.18, step(top, .7) * step(abs(vO.y), .5)); diffuseColor.rgb *= 1. - .45 * slot(top, .7, .82, e.y) * (1. - far) * step(abs(vO.y), .5);
        win *= step(.8, top); diffuseColor.rgb = mix(diffuseColor.rgb, hue * (.8 + .2 * step(.5, fract(vL.y / .18))), shop * gate * (1. - opened) * .8); diffuseColor.rgb = mix(diffuseColor.rgb, hue * 1.25, shop * board * .9); sign = hue * shop * board;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.05, .07, .09), vec3(.07, .15, .2), glassy), win * .88);
        if (vO.y > .5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .32, .26), .7) * (.8 + .4 * dirt);`,
        roughnessmap_fragment: `roughnessFactor = mix(.95, .2, win);`,
        emissivemap_fragment: `float warm = hash1(id * 1.7 + vSeed * 13.); totalEmissiveRadiance += mix(vec3(1., .62, .28), vec3(1., .82, .6), warm) * win * lit * uLamp * (.35 + .75 * hash1(id + 3.1)); totalEmissiveRadiance += sign * uLamp * .9;`,
      },
    ),
    i = new re(n, r, 0);
  return (
    (i.count = t.length / 3),
    (i.instanceMatrix = new dt(e, 16)),
    (i.instanceColor = new dt(t, 3)),
    (i.frustumCulled = !1),
    i
  );
}
function oc({ matrix: e }, t) {
  let n = r(19),
    i = [],
    a = [],
    o = (e) => e.rotateX(0.5),
    s = (e) => [
      F(o(new _t(3.3, 0.07, 1.25)).translate(0, 0.62, e), `#16283f`),
      ...[-1.08, 0, 1.08].map((t) => F(o(new _t(0.05, 0.09, 1.25)).translate(t, 0.62, e), `#b9c3cc`)),
      I(0.07, 0.9, 0.07, -1.4, 0, e - 0.5, `#8d949b`),
      I(0.07, 0.9, 0.07, 1.4, 0, e - 0.5, `#8d949b`),
    ],
    c = [
      F(new Ce(0.62, 0.62, 1.7, 14).rotateZ(Math.PI / 2).translate(0, 1.15, 0), `#ffffff`),
      I(1.2, 0.55, 0.09, 0, 0, -0.4, `#6f6a62`),
      I(1.2, 0.55, 0.09, 0, 0, 0.4, `#6f6a62`),
      R([1.25, 0, 0.9], [1.25, 1, 0.9], 0.04, `#6f6a62`),
      F(new wt(0.62, 12, 5, 0, 6.3, 0, 0.85).rotateX(2.2).translate(1.25, 1.25, 1.15), `#dcdfe2`),
    ];
  for (let r = 0; r < e.length; r += 16) {
    let [o, s, c, l, u, d] = [e[r], e[r + 5], e[r + 10], e[r + 12], e[r + 13], e[r + 14]];
    u !== 0 ||
      o < 6 ||
      Math.hypot(l, d) > (t ? 170 : 300) ||
      (n() < 0.55 && i.push([l - o * 0.24, s, d - c * 0.2]),
      n() < 0.75 && a.push([l + o * 0.2, s + 2.6, d - c * 0.15]));
  }
  let l = new C({ vertexColors: !0, roughness: 0.4 }),
    u = new ve(),
    d = [`#2f6fa8`, `#b9bec4`, `#2b2f33`, `#d9dcdf`].map((e) => new D(e));
  return [
    [[...s(-0.8), ...s(0.9)], i],
    [c, a],
  ].map(([e, t], r) => {
    let i = ns(bs(e), l, t.length);
    return (
      t.forEach((e, t) => {
        u.position.set(...e),
          (u.rotation.y = r ? n() * 6.28 : 0),
          u.updateMatrix(),
          i.setMatrixAt(t, u.matrix),
          r && i.setColorAt(t, d[Math.floor(n() * 4)]);
      }),
      (i.frustumCulled = !1),
      i
    );
  });
}
function sc() {
  let e = -152,
    t = `#1f8f9a`,
    n = `#e9e3d5`,
    r = [I(34, 9, 26, e, 0, -76, n), I(36, 1, 28, e, 9, -76, t), L(9.5, 9.5, 3.4, e, 10, -76, n, 32)],
    i = (e, n, i, a) => {
      r.push(
        F(
          new ut(
            [
              [1, 0],
              [1.06, 0.25],
              [1.02, 0.55],
              [0.85, 0.85],
              [0.5, 1.12],
              [0.16, 1.28],
              [0, 1.42],
            ].map(([t, n]) => new rt(t * e, n * e)),
            32,
          ).translate(n, i, a),
          t,
        ),
        L(0.08, 0.08, e * 0.35, n, i + e * 1.38, a, `#c9985a`, 6),
      );
    };
  i(9.6, e, 13.4, -76);
  for (let a of [-1, 1])
    for (let o of [-1, 1]) {
      let s = e + a * 20,
        c = -76 + o * 16;
      r.push(L(1.6, 1.25, 27, s, 0, c, n), L(2.2, 2.2, 0.8, s, 19, c, t), L(2.1, 2.1, 0.8, s, 26.6, c, t)),
        i(1.5, s, 27.3, c);
    }
  for (let [e, t, i] of [
    [-392, -334, 62],
    [-372, -320, 38],
    [-410, -346, 44],
  ]) {
    let a = nc(e, t) - 3;
    r.push(L(1.7, 0.35, i, e, a, t, `#c8433a`, 5), I(9, 5, 7, e + 6, a, t + 5, n));
    for (let n = 1; n < 5; n++)
      r.push(L(1.6 - n * 0.27, 1.55 - n * 0.27, i / 10, e, a + (i * n) / 5, t, `#f1ede6`, 5));
  }
  return new an(bs(r), new C({ vertexColors: !0, roughness: 0.45 }));
}
function cc({ land: e, town: t }, n) {
  let r = new S(),
    i = ic();
  return (
    r.add(
      (function (e) {
        let t = wo(
          new C({ vertexColors: !0, roughness: 1 }),
          {},
          { common: `varying vec3 vW;`, begin_vertex: `vW = position;` },
          {
            common: `varying vec3 vW; ${To}`,
            color_fragment: `float s1 = fbm(vW.xz * .045 + vW.y * .02), s2 = fbm(vec2(vW.x + vW.z, vW.y * 2.2) * .02); float away = smoothstep(620., 1150., length(vW.xz)); diffuseColor.rgb *= mix(.62 + .5 * s1 + .38 * s2, .82 + .36 * s2, away); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .60, .58), smoothstep(.52, .68, s1) * (1. - away)); float cap = smoothstep(210., 330., vW.y + 90. * s1) * away; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .95), cap * .8);`,
          },
        );
        return new an(ts(e), t);
      })(e),
      i,
      ac(t),
      sc(),
      ...oc(t, n),
    ),
    (r.userData.lot = (e, t, n) => {
      let { uLand: r, uFoot: a } = i.userData;
      r.value.set(...(e ? [e.x, e.z, e.w / 2, e.d / 2] : rc)),
        a.value.set(...(e ? [...t, 1, +!!n] : [0, 0, 0, 0]));
    }),
    r
  );
}
var lc = `uniform float uB, uDraw; attribute vec2 aL; varying vec2 vL; varying float vA; void main() { vL = vec2(aL.y, position.y); vA = 1. - smoothstep(aL.x, aL.x + .07, uB); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  uc = `uniform float uDraw, uTop; uniform vec3 uC; varying vec2 vL; varying float vA; void main() { float k = clamp((uDraw * 1.35 - vL.y / uTop) / .35, 0., 1.); if (k <= 0. || vL.x > k) discard; gl_FragColor = vec4(uC, vA * .8); }`;
function dc(e, t = `#17314f`, n = 0.8) {
  let r = new S(),
    i = new ie({ colorWrite: !1, polygonOffset: !0, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 });
  e.group.children.forEach((e) => {
    if (/^(rail|wash)/.test(e.name) || !e.visible) return;
    let t = new et();
    t.setAttribute(`position`, e.geometry.attributes.position),
      t.setIndex(e.geometry.index),
      (t.drawRange = e.geometry.drawRange);
    let n = new an(t, i);
    (n.renderOrder = 5),
      (n.frustumCulled = !1),
      r.children.length || ((n.renderOrder = 4.9), (n.onBeforeRender = (e) => e.clearDepth())),
      r.add(n);
  });
  let a = { uB: e.u.uB, uDraw: { value: 0 }, uTop: { value: e.y.at(-1) - 1 }, uC: { value: new D(t) } },
    o = new lt({
      uniforms: a,
      vertexShader: lc,
      fragmentShader: uc.replace(
        `vA * .8); }`,
        `vA * ${n}); 
#include <colorspace_fragment>
 }`,
      ),
      blending: 5,
      depthWrite: !1,
    }),
    s = new fe(ts(e.lines), o);
  return (s.renderOrder = 6), (s.frustumCulled = !1), r.add(s), { group: r, u: a };
}
function fc({ cell: e, w: t, h: n, x0: r, z0: i, at: a, f: o, home: s, big: c }, l, u, d, f = 0.36, p) {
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
var pc = new be(-1, 1, 1, -1, 0, 1),
  mc = new (class extends et {
    constructor() {
      super(),
        this.setAttribute(`position`, new T([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
        this.setAttribute(`uv`, new T([0, 2, 0, 0, 2, 0], 2));
    }
  })(),
  hc = class {
    constructor(e) {
      this._mesh = new an(mc, e);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(e) {
      e.render(this._mesh, pc);
    }
    get material() {
      return this._mesh.material;
    }
    set material(e) {
      this._mesh.material = e;
    }
  },
  gc = 0.08;
function _c({ x0: e, z0: t, w: n, h: r, cells: i }, a, o, s) {
  if (
    a.links.some(({ p: e, n: t }) => {
      let n = (o - e[0]) * t[0] + (s - e[1]) * t[1],
        r = (o - e[0]) * t[1] - (s - e[1]) * t[0];
      return Math.abs(n) < 0.62 && Math.abs(r) < 0.24;
    })
  )
    return !0;
  let c = a.roomAt(o, s),
    l = Math.floor((o - e) / gc),
    u = Math.floor((s - t) / gc);
  return !c || l < 0 || u < 0 || l >= n || u >= r || i[u * n + l]
    ? !1
    : !c.open || c.rects.some(([e, t, n, r]) => o > e + 0.3 && o < n - 0.3 && s > t + 0.3 && s < r - 0.3);
}
function vc(e) {
  return new Worker(`/nawara-last/assets/interior.worker-BgmV9hCX.js`, { name: e?.name });
}
var yc = Object.assign({
    "../assets/home/darulaman-day.avif": `/nawara-last/assets/darulaman-day-2ZZcw34L.avif`,
    "../assets/home/darulaman-day.webp": `/nawara-last/assets/darulaman-day-DF2jSOc3.webp`,
    "../assets/home/darulaman-night.avif": `/nawara-last/assets/darulaman-night-B3w7M3-_.avif`,
    "../assets/home/darulaman-night.webp": `/nawara-last/assets/darulaman-night-C4a7RRn_.webp`,
    "../assets/home/marble.avif": `/nawara-last/assets/marble-BKeQjZ2f.avif`,
    "../assets/home/marble.webp": `/nawara-last/assets/marble-CloETiVZ.webp`,
    "../assets/home/parquet.avif": `/nawara-last/assets/parquet-CPmXi3eN.avif`,
    "../assets/home/parquet.webp": `/nawara-last/assets/parquet-DaLeuqsr.webp`,
    "../assets/home/plaza-day.avif": `/nawara-last/assets/plaza-day-DvEwNzot.avif`,
    "../assets/home/plaza-day.webp": `/nawara-last/assets/plaza-day-CsPLxSR6.webp`,
    "../assets/home/plaza-night.avif": `/nawara-last/assets/plaza-night-Do2A_1jB.avif`,
    "../assets/home/plaza-night.webp": `/nawara-last/assets/plaza-night-By0xJbq6.webp`,
    "../assets/home/prints.avif": `/nawara-last/assets/prints-BrfbabZR.avif`,
    "../assets/home/prints.webp": `/nawara-last/assets/prints-BNdybd7L.webp`,
    "../assets/home/villa0-day.avif": `/nawara-last/assets/villa0-day-DqWcTl29.avif`,
    "../assets/home/villa0-day.webp": `/nawara-last/assets/villa0-day-5gY2K3Aa.webp`,
    "../assets/home/villa0-night.avif": `/nawara-last/assets/villa0-night-CY_LA761.avif`,
    "../assets/home/villa0-night.webp": `/nawara-last/assets/villa0-night-DduE7VaC.webp`,
    "../assets/home/villa1-day.avif": `/nawara-last/assets/villa1-day-C9LOQduP.avif`,
    "../assets/home/villa1-day.webp": `/nawara-last/assets/villa1-day-BVaUKZeI.webp`,
    "../assets/home/villa1-night.avif": `/nawara-last/assets/villa1-night-CkcVcJ_N.avif`,
    "../assets/home/villa1-night.webp": `/nawara-last/assets/villa1-night-D2lF7vm9.webp`,
    "../assets/home/villa2-day.avif": `/nawara-last/assets/villa2-day-DYIIEKj7.avif`,
    "../assets/home/villa2-day.webp": `/nawara-last/assets/villa2-day-CkAaAxX2.webp`,
    "../assets/home/villa2-night.avif": `/nawara-last/assets/villa2-night-DfRGtWO_.avif`,
    "../assets/home/villa2-night.webp": `/nawara-last/assets/villa2-night-CvKy2VaY.webp`,
    "../assets/home/wood.avif": `data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAALAbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAALoAAAHpAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAAI/aXBycAAAAh9pcGNvAAAAFGlzcGUAAAAAAAABAAAAAgAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBIAAAAAAB1GNvbHJwcm9mAAAByAAAAAAEMAAAbW50clJHQiBYWVogB+AAAQABAAAAAAAAYWNzcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAPbWAAEAAAAA0y0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJZGVzYwAAAPAAAAAkclhZWgAAARQAAAAUZ1hZWgAAASgAAAAUYlhZWgAAATwAAAAUd3RwdAAAAVAAAAAUclRSQwAAAWQAAAAoZ1RSQwAAAWQAAAAoYlRSQwAAAWQAAAAoY3BydAAAAYwAAAA8bWx1YwAAAAAAAAABAAAADGVuVVMAAAAIAAAAHABzAFIARwBCWFlaIAAAAAAAAG+iAAA49QAAA5BYWVogAAAAAAAAYpkAALeFAAAY2lhZWiAAAAAAAAAkoAAAD4QAALbPWFlaIAAAAAAAAPbWAAEAAAAA0y1wYXJhAAAAAAAEAAAAAmZmAADypwAADVkAABPQAAAKWwAAAAAAAAAAbWx1YwAAAAAAAAABAAAADGVuVVMAAAAgAAAAHABHAG8AbwBnAGwAZQAgAEkAbgBjAC4AIAAyADAAMQA2AAAAE2NvbHJuY2x4AAIAAgAGgAAAABhpcG1hAAAAAAAAAAEAAQUBAoMEBQAAB6xtZGF0EgAKCTgeP//toEBA0jKUDxHQmMEoAQQIygAKAQcA4O+CI1gklmpobOf+kTEc66zUV1Lirj8Vf3PTpl3esexk2zQUrOWFi6B9ngI/RbaoVknmUpadcBJ2qpcJnuUKURf1rIDKaclRVbdE+pdaNPvCAKJq0V4mN2/iECuNMN55NKA1DKeVthCm9GCxnjxAPj5C887QeFLYZ9O8vEHXfi53Y4RNo70b05g6zrVIpdPiYCvmcqYZMPkunxT1CwnqXTvdhpWzytXucUVditRYjqIZv0+5kMM0+eCkduC+hBQGTANs2Ox6ZBD7ZIha6tWfX/HysQM48OnimWkHonHGEEtJNAEmk9WabgLknCXDnj/G45UdQ15f3jBqyZr+MKn5zmSrDpmS9dTTSm9Pf+8u7tu1eDwfXa6BGH2EAfxaq+l0jn0GHsD+TK3Ytd8PlyrgSdR5eUmpmAblJXsX9h4pWhNq9TSiAM3UZKrXVIMtLaidoWMUiYAThOg0xFr7CC83AvNfq82Tl+F1m6lsRmpsK/G94yd2q+iZmQATVEFOjIwtlgZC7fWno+s5shX9b69CUgI4XcB+DSvFC5PVdUFPypdKKv3tu3dcJP2eO39O5sg3gvetER3Jyf7wCA3ni5Q+omfOVglnOCE9h5XnIWGpAzxQNQSlo9aQ7KAOxswg70gAHSj+uXpfEwiT5+KNlIpNVNW21lcxFvPIyHjTLAIQoufD3IK2/xj2zgR4pFmQqIiC5fgeDr0ZO/pY3Rl8tbx67AP0RoVuryU7JGqvGXRgI3L647c0Pi9BFZDPiRo1jsjDf9lCg3NKLSdsrOEK6gw0VelfRlJN9J9jLmD3t2MOPfPTqMjqLsiqk2RIP8ShPY0zYC+vpQ+FclN7YOMdohdhe1sbhbCs0Xw44WH1avKrehR+v9GkH0VH+haiH0m+R/1gbj8tdVCo6A/aeyZGnyzx2QHfbZrU3tZw5zdN6ig5PMthw2yicES73+7btlG3fiTWqnQUBaXoBUYLU/AtSF/4vP+tPCmvXz1bhXRcojWxzeSq5u5Vc7KCkcRwDrdoOKL8IEwJCT9AJILgZL0CTB0rIO3eAnIYskwqRJUZvo+eGlon7asoZEgqyK5zwFJSglVBhm6XCsPPRJzZ+DzWLLfWBEktaYsZ3qmcBB/z1S9iB+vz5vI94I+gYJrO5w9aSOAKPSbPpP4lS18MTz84cChJzNLIVT+7/HksnW5rnBKb1sRe+n/boUKr+EH6UpW5a/JVhXc3+eeEKGNW6HT2+TM4qqV7G2JSpcQC6/PUwUuTJqbmLfHkRgOlACnwD6jCAmLEIFiWbXzUV0V0CzZPIDho0EP1M60BZuJPa9gh6C71QerNSK4L2TYI1Yl8UBoeq9tdNkWOjDXjDFb1K96SiuOO4jNJJU0FdDHqY9xf8KDvYvSNKNMTblINXk+3rPMjfU0SKvuVD97q5YmRTErZtNmOsXO1CdwCwdRjqYuNvPpnUB5U+p2Xkay+tN7r2Q/ypjKyIIcyDf8fJtnrH1+Dgkjf86qD7R4KOsAmjDean1LnhcfgPYZN2XwFYxw7u5kMj9zocj33VggTIbFtnaTWYKK4LuIip69AcKslz7Ju2blhUcgmpmmg1DlvlaZxHen83GmdKmVJCoqP6PgBiwWYePGUNWvu7qa4lbk8kOelTiS0gqmDYFnmV1S0wlB4+0sjg4uSa0KwNc2HnyZJJU9iq0v4183NTQEFPc40sd0cFA0/PQuJ0Rxv55YazGZ0nJ+iqmQuSSi03GYhUEjUhVrJWz8Ou/MoSb5AiMTrH8LSZkSNZB9O3MfGhXhYhH8ybZtN4g37/nZOcif6/C8GjTv4am1JBT+1zV5svN4tzBq/hUApUcWfHqDEy3cnaUthn/Vc/CT7/skxrpklQNhqp6r0o8zVhkatgtm8dec4CykKy4Y1F1V9o64tZf7lTFscrGNjETwrxH+nZu2OVPG56o40bHqtzQdkMqZEv2oPH7AQ8BfpFGjrsK3dI3r1t+A5odNrGDGbkQqSKYMzrsz+Bo5VHxJROqEptpVAA6UuRHRlMGj6IYez5UzhCZpO+DJJrHK+KYpZmsJ5PTNRKGZYHwgsXE28OByzkdZ7x7532MBmbe7Wx/6F4uWHf+lG/GV9LVi2NzjqwT8ZoQLD/OVhZq4J1jo9jLp2ZRDEgq4acFRBteriRjVK3JfnX1F8BqJQG9v0k0Jhj+NmMdvhTK1sJDHGG02YWeKT2eGAPxZJ+a+xzfGxWrTjvOEDPTTuTZFEi/G1n4p4bMgOpAudqXYcAoje4/7vhdwKgG1N5WZ4ZI/VL93vQGmfIAwgWy3vZz3xeSNNtbQJS0lbN4Df27TLndu4MVOjUgry8v3rUmgtE5ILZACJZ/Xj+yuGtMYEvu93iIkAQojxcKfrV/OvrrbWqluX6TInjtOBzoyNM2BXuMPndM3Mf2ksXiEF77SoAoAUgD21lxKYY+g/dimcgmXeroBE/wvf0mue8jcW7qx7YnGPy/YwIctu7qjUOULTH1CT87B6ttZorMD/T0+g16NcF8aDiOvedn0Spd0SHCG0dISGTGFc7PdovG9z/utVLyxR6ATlDAJZTcltXkB8`,
    "../assets/home/wood.webp": `/nawara-last/assets/wood-B0NVAnLp.webp`,
  }),
  bc = new Promise((e) => {
    let t = new Image();
    (t.onload = () => e(`avif`)),
      (t.onerror = () => e(`webp`)),
      (t.src = `data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKG1kYXQSAAoIGAAGiAhoNCAyEh/3h4UV3///4s/AAJA1jjx9ZA==`);
  }),
  xc = async (e, t) => {
    t ??= await bc;
    let n = await fetch(yc[`../assets/home/${e}.${t}`] || yc[`../assets/home/${e}.webp`]);
    if (!n.ok) throw Error(`${e} ${n.status}`);
    let r = await createImageBitmap(await n.blob()).catch((e) => {
      if (t === `webp`) throw e;
    });
    if (!r) return xc(e, `webp`);
    let i = new tt(r);
    return (i.flipY = !1), (i.needsUpdate = !0), i;
  },
  Sc = { wood: [0.9, 1.8, 0], parquet: [1.14, 1.14, Math.PI / 4], marble: [2.4, 2.4, 0], prints: [1, 1, 0] },
  Cc = {},
  wc = (e) =>
    n(Cc, e, () =>
      xc(e).then((t) => {
        let [n, r, i] = Sc[e];
        return (
          (t.colorSpace = Et),
          (t.wrapS = t.wrapT = e === `prints` ? nt : it),
          (t.anisotropy = 8),
          t.repeat.set(1 / n, -1 / r),
          (t.offset.y = 1),
          (t.rotation = i),
          t
        );
      }),
    ),
  Tc = (e) => xc(e).then((e) => ((e.generateMipmaps = !1), (e.minFilter = me), e)),
  Ec = new hc(
    new he({
      glslVersion: _e,
      depthTest: !1,
      depthWrite: !1,
      uniforms: { map: { value: null }, s: { value: 1 } },
      vertexShader: `in vec3 position; void main() { gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `precision highp float; precision highp sampler2D; uniform sampler2D map; uniform int s; out vec4 o;
    void main() {
      ivec2 p = ivec2(gl_FragCoord.xy), last = textureSize(map, 0) - 1; vec3 c = texelFetch(map, p, 0).rgb, sum = c; float w = 1.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; vec3 q = texelFetch(map, clamp(p + ivec2(x, y) * s, ivec2(0), last), 0).rgb, d = q - c; float k = exp(-dot(d, d) * 2200.); sum += q * k; w += k; }
      o = vec4(sum / w, 1.);
    }`,
    }),
  );
async function el(e, t) {
  let { width: n, height: r } = t.image,
    i = () =>
      new ht(n, r, { type: `UNSIGNED_INT_2_10_10_10_REV`, internalFormat: `RGB10_A2`, depthBuffer: !1 }),
    a = null,
    o = i(),
    s = i();
  for (let n of [1, 2, 5, 11, 4])
    (Ec.material.uniforms.map.value = a?.texture ?? t),
      (Ec.material.uniforms.s.value = n),
      e.setRenderTarget(o),
      Ec.render(e),
      e.setRenderTarget(null),
      ([a, o] = [o, a ?? s]),
      await new Promise((e) => setTimeout(e, 16));
  return o.dispose(), t.dispose(), t.image.close(), a;
}
var tl,
  nl = 0,
  rl = new Map();
function il(e, t) {
  return (
    tl ||
      ((tl = new vc()),
      (tl.onmessage = ({ data: e }) => {
        rl.get(e.n)?.done(e.home), rl.delete(e.n);
      }),
      (tl.onerror = () => {
        (tl = null), rl.forEach((e) => e.fail(Error(`home worker`))), rl.clear();
      })),
    new Promise((n, r) => {
      rl.set(++nl, { done: n, fail: r }), tl.postMessage({ n: nl, id: e, inside: t });
    })
  );
}
var al = {
    matte: [0.9, 0],
    satin: [0.38, 0],
    wood: [0.42, 0],
    metal: [0.32, 0.9],
    marble: [0.13, 0],
    parquet: [0.27, 0],
    print: [0.95, 0],
    accent: [0.82, 0],
    glass: [0.03, 0],
    sheer: [0.95, 0],
    mirror: [0.03, 1],
  },
  ol = `
  vec3 la = texture2D(lmDay, vLm).rgb, lb = texture2D(lmNight, vLm).rgb * uTone, li = la * la * lmK.x + lb * lb * lmK.y; irradiance += li;
  radiance = roomMirror(geometryViewDir, geometryNormal, material.roughness, li) * min(1., .15 + dot(li, vec3(.33)) * uOcc);`,
  sl = `uniform sampler2D lmDay, lmNight; uniform samplerCube uRoom; uniform vec3 uTone; uniform vec2 lmK; uniform float uOcc, uBoxPx; uniform vec3 uBoxA, uBoxB, uBoxC; varying vec2 vLm; varying vec3 vHomeP;
vec3 roomMirror(vec3 v, vec3 n, float r, vec3 li) {
  vec3 c;
  if (uBoxPx < 0.) c = li * .22;
  else if (uBoxPx < 1.) c = skyMirror(v, n, r);
  else {
    vec3 d = transformDirectionByInverseViewMatrix(normalize(mix(reflect(-v, n), n, pow4(r))), viewMatrix), q = max((uBoxB - vHomeP) / d, (uBoxA - vHomeP) / d);
    c = textureLod(uRoom, vHomeP + d * max(min(q.x, min(q.y, q.z)), 0.) - uBoxC, log2(1. + uBoxPx * r * r * 1.6)).rgb;
  }
  return c;
}`,
  cl = { "": [1, 1, 1], neutral: [0.843, 1.04, 1.475], white: [0.74, 1.06, 1.8] },
  ll = { "": 1, soft: 0.55, bright: 1.5 };
async function ul(e, { lights: n = !0, inside: r } = {}) {
  let i = x[e],
    a = new S(),
    o = {},
    [{ groups: s, grid: c }, l, u, d, f, p, m] = await Promise.all([
      il(e, r),
      n ? Tc(`${e}-day`) : null,
      n ? Tc(`${e}-night`) : null,
      wc(`wood`),
      wc(`parquet`),
      wc(`marble`),
      wc(`prints`),
    ]),
    h = { wood: d, parquet: f, marble: p, print: m },
    g = {
      lmDay: { value: l },
      lmNight: { value: u },
      lmK: { value: new rt() },
      uTone: { value: new E(1, 1, 1) },
      uOcc: { value: 0.4 },
      uFlat: { value: 0 },
      uGold: { value: 0 },
      uCeil: { value: 0 },
      uRoom: { value: null },
      uBoxA: { value: new E() },
      uBoxB: { value: new E() },
      uBoxC: { value: new E() },
      uBoxPx: { value: 0 },
    },
    _ = `transformed.y = transformed.y * (1. - uFlat) + uCeil; vLm = vec2(uv1.x, 1. - uv1.y); vHomeP = transformed;`,
    v = { value: 0 },
    y = (e) => (e ? g : { ...g, uCeil: v }),
    b = [!1, !0].map((e) =>
      wo(new ye(), y(e), {
        common: `uniform float uFlat, uCeil;`,
        begin_vertex: `transformed.y = transformed.y * (1. - uFlat) + uCeil;`,
      }),
    ),
    ee = (e) => {
      let t = new et();
      for (let [n, r] of [
        [`position`, 3],
        [`normal`, 3],
        [`uv`, 2],
        [`uv1`, 2],
        [`color`, 3],
      ])
        t.setAttribute(n, new Ct(e[n], r));
      return t.setIndex(new Ct(e.index, 1)), (t.userData.tag = e.tag), t;
    },
    te = (e, t) => {
      let [r, i] = e.split(`/`),
        s = i === `ceiling`,
        c = ee(t),
        l;
      if (r === `glow`)
        l = wo(
          new ie({ vertexColors: !0 }),
          { ...y(s), uLamp: P.uLamp, uTone: g.uTone },
          {
            common: `uniform float uFlat, uCeil; attribute vec2 uv1; varying vec2 vLm; varying vec3 vHomeP;`,
            begin_vertex: _,
          },
          {
            common: `uniform float uLamp; uniform vec3 uTone;`,
            color_fragment: `diffuseColor.rgb = diffuseColor.rgb * uTone * uTone * mix(.8, 1.9, uLamp);`,
          },
        );
      else {
        let [e, t] = al[r];
        (l = new C({
          vertexColors: !0,
          map: h[r] ?? null,
          roughness: e,
          metalness: t,
          side: r === `sheer` ? 2 : 0,
        })),
          (l.defines.INDOOR = ``),
          r === `glass` && Object.assign(l, { transparent: !0, opacity: 0.1, depthWrite: !1 }),
          r === `sheer` && Object.assign(l, { transparent: !0, opacity: 0.62, depthWrite: !1 }),
          r === `mirror` && l.color.set(`#dfe6ea`),
          wo(
            l,
            { ...y(s), uTime: P.uTime },
            {
              common: `attribute vec2 uv1; varying vec2 vLm; varying vec3 vHomeP; uniform float uFlat, uCeil, uTime;`,
              begin_vertex:
                (r === `sheer`
                  ? `transformed.z += sin(uTime * .7 + position.x * 1.7 + position.z) * .018 * smoothstep(2.9, .4, position.y);`
                  : ``) + _,
            },
            {},
          );
        let i = l.onBeforeCompile;
        (l.onBeforeCompile = (e) => {
          i(e),
            (e.fragmentShader = e.fragmentShader
              .replace(
                `#include <lights_pars_begin>`,
                `#include <lights_pars_begin>
${sl}`,
              )
              .replace(`#include <lights_fragment_maps>`, n ? ol : `#include <lights_fragment_maps>`)),
            r === `sheer` &&
              (e.fragmentShader = e.fragmentShader.replace(
                `#include <emissivemap_fragment>`,
                `totalEmissiveRadiance += diffuseColor.rgb * texture2D(lmDay, vLm).rgb * lmK.x * .12;`,
              ));
        }),
          (l.customProgramCacheKey = () => `home-${r === `sheer`}-${n}`);
      }
      let u = new an(c, l),
        d = r === `glass` || r === `sheer` || r === `glow`;
      return (
        (u.name = e),
        (u.castShadow = !d),
        (u.receiveShadow = r !== `glass` && r !== `glow`),
        (u.customDepthMaterial = b[+s]),
        (u.renderOrder = r === `sheer` ? 1 : r === `glass` ? 2 : 0),
        (u.userData.ceiling = s),
        (o[e] = u),
        a.add(u),
        u
      );
    };
  for (let [e, t] of Object.entries(s)) te(e, t);
  let ne = ({ tone: e = ``, power: t = `` } = {}) =>
    g.uTone.value
      .fromArray(cl[e])
      .multiplyScalar(ll[t])
      .set(...g.uTone.value.toArray().map(Math.sqrt));
  ne(r);
  let re = [],
    ae = [],
    oe = ([e, t, n, r]) => {
      let i = re.length / 3;
      re.push(e, 0, t, e, 0, r, n, 0, r, n, 0, t), ae.push(i, i + 1, i + 2, i, i + 2, i + 3);
    };
  i.shell.forEach(oe),
    i.walls.forEach((e) =>
      oe(
        e.dir === `z`
          ? [e.at - e.t / 2, e.a, e.at + e.t / 2, e.b]
          : [e.a, e.at - e.t / 2, e.b, e.at + e.t / 2],
      ),
    );
  for (let [e, t] of i.columns)
    oe([e - i.columnSize / 2, t - i.columnSize / 2, e + i.columnSize / 2, t + i.columnSize / 2]);
  let se = new et();
  se.setAttribute(`position`, new T(re, 3)), se.setIndex(ae), se.computeVertexNormals();
  let ce = new an(se, new C({ color: `#ece5d8`, roughness: 0.9 }));
  return (
    (ce.material.defines.INDOOR = ``),
    (ce.position.y = i.H + 0.02),
    (ce.visible = !1),
    a.add(ce),
    {
      id: e,
      meshes: o,
      plan: i,
      group: a,
      u: g,
      textures: Object.values(h),
      stand: (e, t) => _c(c, i, e, t),
      light(e, n) {
        g.lmK.value.set(t.day * 3.1 * e, t.night * 0.72 * n), (g.uOcc.value = 0.5);
      },
      lift(e) {
        (g.uCeil.value = e), (ce.visible = e > 0);
      },
      open(e) {
        ce.visible = e;
        for (let t of Object.values(o))
          t.userData.ceiling && ((t.material.colorWrite = !e), (t.material.depthWrite = !e));
      },
      flat(e) {
        (g.uFlat.value = e * 0.999), (ce.position.y = (i.H + 0.02) * (1 - e * 0.999) + 0.02);
      },
      style(e) {
        this.worn = e;
        for (let t of Object.values(o)) {
          let n = t.name.split(`/`)[0];
          n === `wood` && t.material.color.set(e.wood).multiplyScalar(e.lift ?? 1),
            n === `parquet` && t.material.color.set(e.floor).multiplyScalar(e.lift ? 1.12 : 1),
            n === `accent` && t.material.color.set(e.accent);
        }
      },
      async repaint(t) {
        let { groups: n } = await il(e, t);
        ne(t);
        for (let [e, t] of Object.entries(o))
          (t.visible = !!n[e]), n[e] && (t.geometry.dispose(), (t.geometry = ee(n[e])), delete n[e]);
        for (let [e, t] of Object.entries(n)) te(e, t);
        this.worn && this.style(this.worn);
      },
      reflect(e, t) {
        (g.uRoom.value = e?.texture ?? null),
          (g.uBoxPx.value = e?.width ?? -1),
          t && (g.uBoxA.value.fromArray(t[0]), g.uBoxB.value.fromArray(t[1]), g.uBoxC.value.fromArray(t[2]));
      },
      async polish(e) {
        (this.baked = [await el(e, l), await el(e, u)]),
          (g.lmDay.value = this.baked[0].texture),
          (g.lmNight.value = this.baked[1].texture);
      },
      dispose() {
        a.traverse((e) => {
          e.geometry?.dispose(), e.material?.dispose?.();
        }),
          this.baked?.forEach((e) => e.dispose());
      },
    }
  );
}
var dl = `#b98a68`,
  fl = (e, t, n, r, i, a = `#ffffff`) =>
    F(new Ce(t, e, n, 14).scale(1, 1, 0.62).translate(0, r + n / 2, 0), a, i),
  pl = (e, t) =>
    F(new wt(0.215, 14, 5, 0, 6.3, 0, 1.571).scale(1, 0.42, 0.62).translate(0, e, 0), `#ffffff`, t),
  ml = () =>
    bs([
      L(0.065, 0.095, 0.82, -0.095, 0.07, 0, `#3a4250`, 9, 1),
      L(0.065, 0.095, 0.82, 0.095, 0.07, 0, `#3a4250`, 9, 2),
      I(0.16, 0.12, 0.29, -0.1, 0, 0.05, `#2a211b`, 1),
      I(0.16, 0.12, 0.29, 0.1, 0, 0.05, `#2a211b`, 2),
      fl(0.235, 0.19, 0.62, 0.56, 8),
      fl(0.19, 0.215, 0.26, 1.18, 8),
      pl(1.44, 8),
      fl(0.215, 0.228, 0.46, 0.98, 7, `#e8622a`),
      fl(0.228, 0.23, 0.05, 1.1, 7, `#f4f0c8`),
      fl(0.231, 0.234, 0.05, 1.24, 7, `#f4f0c8`),
      L(0.05, 0.066, 0.6, -0.255, 0.85, 0, `#ffffff`, 8, 3),
      L(0.05, 0.066, 0.6, 0.255, 0.85, 0, `#ffffff`, 8, 4),
      L(0.035, 0.045, 0.12, -0.255, 0.74, 0, dl, 7, 3),
      L(0.035, 0.045, 0.12, 0.255, 0.74, 0, dl, 7, 4),
      L(0.055, 0.055, 0.1, 0, 1.42, 0, dl, 8, 0),
      F(new wt(0.115, 10, 8).scale(0.92, 1.12, 1).translate(0, 1.6, 0), dl, 0),
      F(new wt(0.12, 10, 6, 0, 6.3, 0, 1.5).translate(0, 1.625, -0.012), `#2b211c`, 0),
      F(new wt(0.15, 12, 7, 0, 6.3, 0, 1.55).translate(0, 1.625, 0), `#f3efe2`, 7),
      L(0.18, 0.17, 0.02, 0, 1.62, 0.03, `#f3efe2`, 12, 7),
      I(2.4, 0.05, 0.22, 0, 1.52, 0, `#c79a62`, 5),
      I(2.4, 0.05, 0.2, 0, 1.58, 0.02, `#b98b56`, 5),
      L(0.018, 0.018, 0.34, 0.28, 0.6, 0.14, `#8a6238`, 5, 6),
      I(0.06, 0.06, 0.17, 0.28, 0.58, 0.16, `#33363b`, 6),
    ]),
  hl = `attribute float aPart; attribute vec4 aAct; uniform float uTime;
vec3 limb(vec3 p, vec3 o, float a) { float c = cos(a), s = sin(a); p -= o; return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c) + o; }
vec3 pose(vec3 p, inout vec3 n) {
  float t = uTime * aAct.z + aAct.y, act = aAct.x, w = sin(t * 5.6), hat = aAct.w, a = 0.; vec3 o = vec3(0.);
  float walk = act < .5 || act > 2.5 ? 1. : 0.;
  if (aPart > 4.5 && aPart < 5.5 && act < 2.5) return vec3(0.);
  if (aPart > 5.5 && aPart < 6.5 && abs(act - 1.) > .5) return vec3(0.);
  if (aPart > 6.5 && aPart < 7.5 && hat > .5) return vec3(0.);
  float id = aPart > 5.5 && aPart < 6.5 ? 4. : aPart;
  if (id == 1. || id == 2.) { o = vec3(0., .86, 0.); a = walk * w * .55 * (id == 1. ? 1. : -1.); }
  if (id == 3. || id == 4.) {
    o = vec3(0., 1.38, 0.); a = walk * w * .45 * (id == 3. ? -1. : 1.);
    if (act > .5 && act < 1.5) a = id == 4. ? -1.25 + .75 * pow(abs(sin(t * 2.6)), .6) : -.85;
    if (act > 1.5 && act < 2.5) a = id == 4. ? -2.7 + .28 * sin(t * 1.7) : -.12;
    if (act > 2.5) a = -2.75;
  }
  if (a != 0.) { p = limb(p, o, a); n = limb(n, vec3(0.), a); }
  if (act > .5 && act < 1.5 && id != 1. && id != 2.) { p = limb(p, vec3(0., .9, 0.), .42 + .06 * sin(t * 5.2)); }
  p.y += walk * abs(cos(t * 5.6)) * .035;
  return p;
}`,
  B = { walk: 0, work: 1, signal: 2, carry: 3 };
function gl(e) {
  let t = ml(),
    n = e.length,
    r = new ve(),
    i = new Float32Array(n * 4),
    a = { uTime: P.uTime };
  e.forEach((e, t) => i.set([e.act, t * 1.37, e.speed ?? 1, +!!e.plain], t * 4)),
    t.setAttribute(`aAct`, new dt(i, 4));
  let o = wo(new C({ vertexColors: !0, roughness: 0.85 }), a, {
      common: hl,
      beginnormal_vertex: `vec3 posed = pose(position, objectNormal);`,
      begin_vertex: `transformed = posed;`,
      color_vertex: `#ifdef USE_INSTANCING_COLOR
 if (abs(aPart - 8.) > .5 && abs(aPart - 3.) > .5 && abs(aPart - 4.) > .5) vColor.rgb = color; else if (color.r < .9) vColor.rgb = color;
#endif`,
    }),
    s = new re(t, o, n);
  return (
    (s.castShadow = !0),
    (s.frustumCulled = !1),
    (s.customDepthMaterial = wo(new ye(), a, {
      common: hl,
      begin_vertex: `vec3 pn = vec3(0.); transformed = pose(position, pn);`,
    })),
    e.forEach((e, t) => s.setColorAt(t, new D(e.color ?? `#c9bda6`))),
    (s.userData.set = (e, t, n, i, a, o = 1) => {
      r.position.set(t, n, i),
        r.rotation.set(0, a, 0),
        r.scale.setScalar(Math.max(1e-4, o)),
        r.updateMatrix(),
        s.setMatrixAt(e, r.matrix),
        (s.instanceMatrix.needsUpdate = !0);
    }),
    s
  );
}
var _l = {
  plane: { h: 7.5, trunk: 2.6, r: [2.3, 2.5, 2.3], n: 560, leaf: 0.44, c: [`#3f6a2c`, `#5c8a38`, `#7ca24a`] },
  poplar: {
    h: 11,
    trunk: 1.6,
    r: [0.95, 4.8, 0.95],
    n: 460,
    leaf: 0.36,
    c: [`#4a7434`, `#6b9440`, `#8aa957`],
  },
  blossom: {
    h: 4.4,
    trunk: 1.5,
    r: [1.7, 1.45, 1.7],
    n: 460,
    leaf: 0.3,
    c: [`#d9a3ab`, `#f0cdd0`, `#f7e6e2`],
  },
};
function vl({ h: e, trunk: t, r: n, n: i, leaf: a, c: o }, s) {
  let c = r(s),
    l = [R([0, 0, 0], [0.05, t + 0.4, 0], e * 0.022, `#5f4a38`, 0, 7)],
    u = t + n[1] * 0.92;
  for (let r = 0; r < 5; r++) {
    let i = r * 1.26 + c(),
      a = 0.45 + c() * 0.3;
    l.push(
      R(
        [0.03, t * (0.75 + c() * 0.3), 0],
        [Math.cos(i) * n[0] * a, u + (c() - 0.3) * n[1] * 0.6, Math.sin(i) * n[2] * a],
        e * 0.009,
        `#5f4a38`,
        0,
        4,
      ),
    );
  }
  let d = bs(l),
    f = [],
    p = [],
    m = [],
    h = [],
    g = new xe(),
    _ = new Ee(),
    v = new E(),
    y = new E(),
    b = new D(),
    x = o.map((e) => new D(e));
  for (let t = 0; t < i; t++) {
    let t = c() * 2 - 1,
      r = c() * Math.PI * 2,
      i = Math.sqrt(1 - t * t),
      o = 0.55 + 0.45 * Math.cbrt(c()),
      l = 0.84 + 0.2 * Math.sin(r * 3 + t * 4 + s);
    y.set(Math.cos(r) * i, t, Math.sin(r) * i),
      v
        .set(y.x * n[0], y.y * n[1], y.z * n[2])
        .multiplyScalar(o * l)
        .add(new E(0, u, 0)),
      g.setFromEuler(_.set(c() * 6, c() * 6, c() * 6));
    let d = a * (0.7 + c() * 0.6),
      ee = [
        [-d, 0, 0],
        [0, -d * 0.62, 0],
        [d, 0, 0],
        [0, d * 0.62, 0],
      ].map((e) => new E(...e).applyQuaternion(g).add(v));
    b.copy(x[Math.floor(c() * 3)]).multiplyScalar(0.5 + 0.5 * o * (0.72 + 0.28 * t));
    for (let t of [0, 1, 2, 0, 2, 3])
      f.push(...ee[t].toArray()),
        p.push(y.x, y.y * 0.8 + 0.35, y.z),
        m.push(b.r, b.g, b.b),
        h.push(0.4 + 0.6 * (v.y / e));
  }
  let ee = new et();
  for (let [e, t, n] of [
    [`position`, f, 3],
    [`normal`, p, 3],
    [`color`, m, 3],
    [`aPart`, h, 1],
  ])
    ee.setAttribute(e, new T(t, n));
  return bs([d, ee]);
}
var yl = `attribute float aPart, aAt; uniform float uTime, uGrow; uniform vec3 uEye;
float grown() { float k = clamp((uGrow * 1.7 - aAt) / .7, 0., 1.), j = k - 1.; return aAt < 0. ? 1. : k <= 0. ? 0. : 1. + 2.2 * j * j * j + 1.2 * j * j; }`,
  bl = `vec3 o = instanceMatrix[3].xyz; float w1 = sin(uTime * 1.1 + o.x * .13 + o.z * .11), w2 = sin(uTime * 3.7 + position.x * 2.1 + position.y * 1.7 + o.x);
  transformed = (position + vec3(.10 * w1 + .035 * w2, .02 * w2, .06 * w1 - .03 * w2) * aPart) * grown() * clamp((distance(o.xz, uEye.xy) - uEye.z * .7) / (uEye.z * .3 + .001), 0., 1.);`;
function xl(e, t, n = 3, i = !0) {
  let a = _l[e],
    o = vl(i ? a : { ...a, n: a.n * 0.3, leaf: a.leaf * 1.7 }, n),
    s = { uTime: P.uTime, uGrow: P.uGrow, uEye: P.uEye },
    c = new ve();
  o.setAttribute(`aAt`, new dt(new Float32Array(t.map((e) => e[3] ?? -1)), 1));
  let l = wo(
      new C({ vertexColors: !0, roughness: 0.9, side: 2 }),
      s,
      { common: yl, begin_vertex: bl },
      {
        normal_fragment_begin: `normal = normalize(vNormal);`,
        emissivemap_fragment: `totalEmissiveRadiance += diffuseColor.rgb * .05;`,
      },
    ),
    u = new re(o, l, t.length),
    d = r(n + 9);
  return (
    t.forEach(([e, t, n = 1], r) => {
      c.position.set(e, 0, t),
        c.rotation.set(0, d() * 6.28, 0),
        c.scale.set(n, n * (0.88 + d() * 0.28), n),
        c.updateMatrix(),
        u.setMatrixAt(r, c.matrix);
    }),
    (u.castShadow = i),
    (u.receiveShadow = !1),
    (u.frustumCulled = !1),
    (u.customDepthMaterial = wo(new ye({ side: 2 }), s, { common: yl, begin_vertex: bl })),
    u
  );
}
var Sl = 76,
  Cl = 38;
function wl(e) {
  let t = e === `taxi`,
    n = e === `van`,
    r = (e, t, n) => {
      let r = new vt(e.map(([e, t]) => new rt(e, t)));
      return new rn(r, {
        depth: t - n * 2,
        bevelEnabled: !0,
        bevelSize: n,
        bevelThickness: n,
        bevelSegments: 2,
        steps: 1,
      })
        .translate(0, 0, -(t - n * 2) / 2)
        .rotateY(-Math.PI / 2);
    },
    i = n
      ? [
          F(
            r(
              [
                [-2.2, 0.42],
                [2.15, 0.4],
                [2.24, 0.95],
                [1.92, 1.25],
                [1.38, 1.92],
                [-2.12, 1.96],
                [-2.24, 1],
              ],
              1.74,
              0.07,
            ),
            `#ffffff`,
          ),
          F(
            r(
              [
                [1.76, 1.3],
                [1.36, 1.78],
                [-1.98, 1.78],
                [-2.02, 1.28],
              ],
              1.8,
              0.03,
            ),
            `#141c24`,
          ),
          F(new ue(1.44, 0.72).rotateX(-0.68).translate(0, 1.65, 1.74), `#141c24`),
          I(1.79, 0.13, 4, 0, 0.92, 0, `#2f6f8f`),
          I(1.5, 0.1, 0.05, 0, 0.7, 2.24, `#f6efdc`),
          I(1.5, 0.1, 0.05, 0, 0.8, -2.25, `#8f1f1c`),
          I(1.68, 0.16, 4.2, 0, 0.3, 0, `#1b1c1f`),
          I(1.2, 0.18, 1.9, 0, 1.97, -0.4, `#8a6a48`),
        ]
      : [
          F(
            r(
              [
                [-2.1, 0.42],
                [2.05, 0.4],
                [2.12, 0.66],
                [1.95, 0.8],
                [0.95, 0.92],
                [-1.35, 0.96],
                [-2.05, 0.9],
                [-2.14, 0.7],
              ],
              1.72,
              0.07,
            ),
            `#ffffff`,
          ),
          F(
            r(
              [
                [0.95, 0.9],
                [0.25, 1.36],
                [-0.85, 1.38],
                [-1.5, 0.94],
              ],
              1.5,
              0.05,
            ),
            `#141c24`,
          ),
          F(
            r(
              [
                [0.3, 1.36],
                [0.2, 1.43],
                [-0.8, 1.45],
                [-0.95, 1.36],
              ],
              1.42,
              0.05,
            ),
            `#ffffff`,
          ),
          I(1.5, 0.09, 0.05, 0, 0.66, 2.16, `#f6efdc`),
          I(1.5, 0.09, 0.05, 0, 0.72, -2.18, `#8f1f1c`),
          I(1.66, 0.16, 4.1, 0, 0.3, 0, `#1b1c1f`),
        ];
  for (let e of [1.32, -1.32])
    for (let t of [-1, 1])
      i.push(
        F(new Ce(0.32, 0.32, 0.22, 14).rotateZ(Math.PI / 2).translate(t * 0.78, 0.32, e), `#17181a`),
        F(new Ce(0.17, 0.17, 0.24, 10).rotateZ(Math.PI / 2).translate(t * 0.78, 0.32, e), `#a9adb2`),
      );
  if (t) for (let e of [1.52, -1.6]) i.push(I(1.76, 0.4, 0.95, 0, 0.45, e, `#e6a817`));
  return bs(i.map((e) => (e.deleteAttribute(`uv`), e)));
}
function Tl() {
  let e = (e) => [
      F(new pt(0.27, 0.055, 6, 16).rotateY(Math.PI / 2).translate(0, 0.32, e), `#17181a`),
      F(new Ce(0.07, 0.07, 0.14, 8).rotateZ(Math.PI / 2).translate(0, 0.32, e), `#a9adb2`),
    ],
    t = (e, t, n, r, i, a = 1) => F(new wt(e, 10, 8).scale(1, a, 1).translate(t, n, r), i),
    n = (e) => [-1, 1].flatMap(e);
  return bs([
    ...e(0.66),
    ...e(-0.62),
    I(0.24, 0.3, 0.44, 0, 0.36, 0, `#2a2d31`),
    t(0.2, 0, 0.8, 0.22, `#ffffff`, 0.72),
    I(0.24, 0.09, 0.78, 0, 0.74, -0.36, `#1d1a18`),
    R([0, 0.42, -0.3], [0, 0.72, 0.4], 0.04, `#3a3e44`),
    R([0.17, 0.34, -0.1], [0.17, 0.42, -0.86], 0.045, `#a9adb2`),
    ...n((e) => [
      R([e * 0.08, 0.32, 0.66], [e * 0.07, 0.98, 0.42], 0.028, `#a9adb2`),
      R([0, 0.98, 0.42], [e * 0.34, 1.04, 0.3], 0.02, `#17181a`),
    ]),
    t(0.09, 0, 0.88, 0.54, `#f6efdc`),
    I(0.14, 0.07, 0.04, 0, 0.72, -0.78, `#8f1f1c`),
    I(0.16, 0.03, 0.4, 0, 0.62, 0.7, `#ffffff`),
    F(new Ce(0.2, 0.17, 0.62, 10).scale(1, 1, 0.68).rotateX(0.16).translate(0, 1.1, -0.2), `#ffffff`),
    L(0.05, 0.05, 0.1, 0, 1.4, -0.14, `#b98a68`, 7),
    t(0.115, 0, 1.57, -0.12, `#b98a68`, 1.12),
    F(new wt(0.15, 12, 7, 0, 6.3, 0, 1.75).translate(0, 1.6, -0.13), `#22364f`),
    ...n((e) => [
      R([e * 0.22, 1.34, -0.14], [e * 0.3, 1.1, 0.06], 0.05, `#ffffff`, void 0, 6),
      R([e * 0.3, 1.1, 0.06], [e * 0.31, 1.06, 0.3], 0.042, `#ffffff`, void 0, 6),
      R([e * 0.1, 0.85, -0.26], [e * 0.2, 0.76, 0.16], 0.075, `#3a4250`, void 0, 7),
      R([e * 0.2, 0.76, 0.16], [e * 0.19, 0.36, 0.02], 0.06, `#3a4250`, void 0, 7),
      I(0.09, 0.08, 0.24, e * 0.19, 0.29, 0.07, `#2a211b`),
    ]),
  ]);
}
var El = () =>
    bs([
      I(2, 0.1, 1.05, 0, 0.78, 0, `#8a6238`),
      ...[-1, 1].flatMap((e) => [
        I(2, 0.13, 0.05, 0, 0.86, e * 0.5, `#6f4c2a`),
        I(0.06, 0.8, 0.06, 0.85, 0, e * 0.42, `#6f4c2a`),
        F(new pt(0.34, 0.035, 5, 16).translate(-0.4, 0.36, e * 0.55), `#2a211b`),
        R([1, 0.86, e * 0.4], [1.55, 0.95, e * 0.4], 0.025, `#6f4c2a`),
      ]),
      ...[
        [`#d9772b`, -0.7],
        [`#b3302a`, -0.24],
        [`#d9b32b`, 0.24],
        [`#5f8a34`, 0.7],
      ].map(([e, t]) =>
        F(new wt(0.25, 8, 5, 0, 6.3, 0, 1.6).scale(0.86, 0.85, 1.7).translate(t, 0.88, 0), e),
      ),
      L(0.03, 0.03, 1.7, 0, 0.8, 0, `#a9adb2`, 6),
      F(new st(1.35, 0.5, 8, 1, !0).translate(0, 2.55, 0), `#ffffff`),
      F(new st(1.34, 0.46, 8, 1, !0).scale(1, -1, 1).rotateX(Math.PI).translate(0, 2.52, 0), `#cfc8ba`),
    ]),
  eu = () =>
    bs([
      L(0.09, 0.055, 6.6, 0, 0, 0, `#2a2f36`, 8),
      L(0.16, 0.14, 0.5, 0, 0, 0, `#2a2f36`, 8),
      R([0, 6.5, 0], [0, 6.95, 1.5], 0.045, `#2a2f36`),
      I(0.26, 0.09, 0.8, 0, 6.88, 1.75, `#2a2f36`),
    ]);
function tu(e) {
  let t = new et(),
    n = new Float32Array(e * 3).fill(-999),
    r = new Float32Array(e * 4);
  t.setAttribute(`position`, new Ct(n, 3)), t.setAttribute(`aC`, new Ct(r, 4));
  let i = { uPx: { value: 700 } },
    a = new bt(
      t,
      new lt({
        transparent: !0,
        depthWrite: !1,
        blending: 2,
        uniforms: i,
        vertexShader: `attribute vec4 aC; uniform float uPx; varying vec3 vC; void main() { vec4 q = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * q; gl_PointSize = min(uPx * aC.w * length(modelViewMatrix[0].xyz) / -q.z, uPx * .4); vC = aC.rgb; }`,
        fragmentShader: `varying vec3 vC; void main() { float d = max(0., 1. - length(gl_PointCoord - .5) * 2.); gl_FragColor = vec4(vC * (pow(d, 3.) * .55 + pow(d, 14.) * 1.6), 1.); }`,
      }),
    );
  return (
    (a.frustumCulled = !1),
    (a.renderOrder = 5),
    (a.userData = {
      set: (e, t, i, a, o, s) => {
        n.set([t, i, a], e * 3), r.set([o[0], o[1], o[2], s], e * 4);
      },
      done: () => {
        t.attributes.position.needsUpdate = t.attributes.aC.needsUpdate = !0;
      },
      px: i.uPx,
    }),
    a
  );
}
async function nu({ low: e }) {
  let t = new S(),
    n = r(33),
    i = [
      [-19, 19, 1.05, 0.05],
      [20, 19.5, 1, 0.12],
      [21.5, -9, 1.1, 0.3],
      [-20.5, -6, 1.05, 0.4],
      [-13, -21, 1, 0.55],
      [12, -21, 1.08, 0.62],
      [21, 5, 0.9, 0.2],
    ],
    a = [
      [-15.5, 13.5],
      [-15.5, 9],
      [16, 13.5],
      [16, 9],
      [16, 4.5],
      [-15.5, 4.5],
      [-23.5, 13],
      [23.8, 13.6],
    ].map(([e, t], n) => [e, t, 0.72, 0.1 + n * 0.08]),
    o = [
      [-8.5, 19.5, 1, 0.1],
      [9.5, 19.5, 1, 0.18],
      [-10, 23.6, 0.9, 0.25],
      [11, 23.8, 0.95, 0.3],
      [-21.5, 24, 1, 0.2],
    ],
    s = [],
    c = [],
    l = (e, t, r, i, a, o, s = 1) => {
      for (let c = 0; c < e; c++) o.push([t + n() * (r - t), i + n() * (a - i), s * (0.8 + n() * 0.45)]);
    };
  for (let e = -5; e <= 5; e++)
    for (let t of [-1, 1])
      if (n() > 0.12) {
        let r = e * 17 + 0;
        for (let e of [-38, Cl])
          Math.abs(Math.abs(((((r + Cl) % Sl) + Sl) % Sl) - 0)) < 9 ||
            (Math.abs(r) < 28 && t * Math.sign(e) < 0) ||
            (s.push([r, e + t * 9.4, 0.78 + n() * 0.2]), s.push([e + t * 9.4, r, 0.78 + n() * 0.2]));
      }
  l(e ? 26 : 60, -104, -47, 50, 102, s),
    l(e ? 16 : 34, -28, 28, 52, 102, s),
    l(e ? 26 : 60, 47, 104, 50, 102, s),
    l(e ? 12 : 26, -28, 28, 50, 102, c);
  for (let t = 0; t < (e ? 60 : 190); t++) {
    let e = n() * 6.28,
      t = 95 + n() * 280,
      r = Math.cos(e) * t,
      i = Math.sin(e) * t;
    nc(r, i) > 2 ||
      Math.min(Math.abs((((r + Cl) % Sl) + Sl) % Sl), Math.abs((((i + Cl) % Sl) + Sl) % Sl)) < 10 ||
      (n() > 0.45 ? c : s).push([r, i, 0.8 + n() * 0.4]);
  }
  let u = (e) =>
    e.filter(([e, t]) => Math.hypot(Math.max(0, 20 - e, e - 44), Math.max(0, 44 - t, t - 66)) > 9);
  for (let [e, n, r] of [
    [`plane`, i],
    [`poplar`, a],
    [`blossom`, o],
    [`plane`, u(s), !1],
    [`poplar`, u(c), !1],
  ])
    t.add(xl(e, n, t.children.length + 4, r)), await new Promise((e) => setTimeout(e));
  let d = t.children.slice(0, 3),
    f = null,
    p = [];
  for (let e = -9; e < 9; e++)
    for (let t of [-38, Cl]) {
      let n = e * 17 + 8.5;
      if (Math.abs(Math.abs(n) - Cl) < 6.6 || Math.abs(Math.abs(n) - Cl - Sl) < 6.6) continue;
      let r = e % 2 ? 1 : -1;
      p.push([n, t + r * 6.6, r > 0 ? Math.PI : 0], [t + r * 6.6, n, r > 0 ? -Math.PI / 2 : Math.PI / 2]);
    }
  let m = ns(eu(), new C({ vertexColors: !0, roughness: 0.6 }), p.length),
    h = new ve();
  p.forEach(([e, t, n], r) => {
    h.position.set(e, 0, t), h.rotation.set(0, n, 0), h.updateMatrix(), m.setMatrixAt(r, h.matrix);
  }),
    t.add(m);
  let g = (e) => e[Math.floor(n() * e.length)],
    _ = [`#e9e6df`, `#c9ccd0`, `#6d7780`, `#31425a`, `#7c2a26`, `#dfd8c6`],
    v = [`#e6dfd0`, `#a9b8c4`, `#c7b594`, `#8fa088`, `#c08a78`],
    y = [],
    b = [];
  for (let e of [Cl, -38, 114])
    for (let t of [0, 1])
      for (let r of [-1, 1]) b.push({ axis: t, dir: r, line: e, v: 7.5 + n() * 3, from: n() * 540 });
  let x = (e, t, r, i, a = 1, o = b.length, s = 540) => {
    for (let c = 0; c < t; c++) {
      let t = b[(o < b.length ? c : y.length) % o],
        l = Math.floor(y.length / b.length);
      y.push({
        kind: e,
        wrap: s,
        axis: t.axis,
        dir: t.dir,
        line: t.line + t.dir * i * (t.axis ? 1 : -1),
        v: t.v * a,
        at: t.from + l * 97 + n() * 60,
        c: r(),
      });
    }
  };
  x(`taxi`, e ? 6 : 13, () => `#efece4`, 2.6),
    x(`car`, e ? 6 : 13, () => g(_), 2.6),
    x(`van`, e ? 2 : 5, () => `#ece7da`, 2.6),
    x(`bike`, e ? 5 : 8, () => g(v), 4.15, 1.12, 8, 320);
  for (let t = 0; t < (e ? 6 : 18); t++) {
    let e = t % 2,
      r = n() < 0.5 ? -1 : 1,
      i = (Math.floor(t / 2) - 4) * 9.2 + n() * 2;
    Math.abs(Math.abs(i) - Cl) > 13 &&
      y.push({
        kind: n() < 0.3 ? `taxi` : `car`,
        wrap: 540,
        axis: e,
        dir: r,
        line: g([Cl, -38]) + r * 4.55 * (e ? 1 : -1),
        v: 0,
        at: i * r + 270,
        c: g(_),
      });
  }
  let ee = (e) =>
      wo(
        new C({ vertexColors: !0, ...e }),
        {},
        {
          color_vertex: `#ifdef USE_INSTANCING_COLOR
 if (min(color.r, min(color.g, color.b)) < .99) vColor.rgb = color;
#endif`,
        },
      ),
    te = ee({ roughness: 0.32, metalness: 0.15 }),
    ne = [`taxi`, `car`, `van`, `bike`].map((e) => {
      let n = y.filter((t) => t.kind === e),
        r = ns(e === `bike` ? Tl() : wl(e), te, n.length);
      return (
        n.forEach((e, t) => {
          r.setColorAt(t, new D(e.c)), (e.mesh = r), (e.i = t);
        }),
        (r.castShadow = !0),
        (r.frustumCulled = !1),
        t.add(r),
        r
      );
    }),
    ae = [
      [-24, 45.4],
      [-14.5, 45.2],
      [15, 45.4],
      [24.5, 45.1],
      [45.3, 20],
      [45.2, -12],
      [-45.3, 8],
      [-45.2, -21],
      [12, -45.3],
      [-18, -45.2],
    ].slice(0, e ? 6 : 10),
    oe = [`#c8433a`, `#2f7fb5`, `#e9b13c`, `#3b9a6a`, `#d9713a`],
    se = ns(El(), ee({ roughness: 0.8, side: 2 }), ae.length);
  (se.castShadow = !0),
    (se.frustumCulled = !1),
    t.add(se),
    ae.forEach(([e, t], r) => {
      h.position.set(e, 0, t),
        h.rotation.set(0, (Math.abs(t) > Math.abs(e) ? 0 : Math.PI / 2) + (n() - 0.5) * 0.3, 0),
        h.updateMatrix(),
        se.setMatrixAt(r, h.matrix),
        se.setColorAt(r, new D(oe[r % 5]));
    });
  let ce = tu(p.length + y.length * 2);
  t.add(ce);
  let le = [
      [
        [-22, 22.5],
        [18, 22.5],
      ],
      [
        [1.6, 26],
        [1.2, 13.5],
      ],
      [
        [0.2, 14],
        [0.4, 27],
      ],
      [
        [-22.7, 3],
        [-17, 15.4],
      ],
      [
        [29, 24],
        [29, -26],
      ],
      [
        [-26, 30.6],
        [30, 30.6],
      ],
      [
        [30, 32],
        [-30, 31.6],
      ],
      [
        [-31, -20],
        [-30.6, 30],
      ],
      [
        [17.4, 15],
        [22.7, 3.6],
      ],
      [
        [-29, 47],
        [28, 46.6],
      ],
      [
        [28, 45.4],
        [-20, 46],
      ],
      [
        [2.6, 25],
        [2.4, 14],
      ],
    ],
    ue = [`#e6dfd0`, `#7d8b95`, `#c7b594`, `#3f556e`, `#a9a08e`, `#6a2f33`, `#d9d2c2`, `#57664f`],
    de = gl(le.map((e, t) => ({ act: B.walk, plain: 1, speed: 0.8 + (t % 4) * 0.08, color: ue[t % 8] })));
  t.add(de);
  let w = new et();
  w.setAttribute(
    `position`,
    new T(
      [
        0, 0, 0.34, -0.62, 0, -0.05, 0, 0, -0.2, 0, 0, 0.34, 0, 0, -0.2, 0.62, 0, -0.05, 0, 0.02, 0.4, -0.07,
        0, -0.42, 0.07, 0, -0.42,
      ],
      3,
    ),
  );
  let fe = e ? 26 : 60,
    pe = new Float32Array(fe * 4);
  for (let e = 0; e < pe.length; e++) pe[e] = n();
  w.setAttribute(`aS`, new dt(pe, 4));
  let me = new re(
    w,
    new lt({
      side: 2,
      uniforms: { uTime: P.uTime, uC: { value: new D() } },
      vertexShader: `attribute vec4 aS; uniform float uTime; varying float vS; void main() { float a = uTime * .21 + aS.x * 1.1, r = 58. + aS.y * 20. + 14. * sin(uTime * .13), f = sin(uTime * (13. + aS.z * 4.) + aS.w * 6.) * step(.25, fract(uTime * .11 + aS.x));
      vec3 p = position * 1.15; p.y += abs(p.x) * f * .9; float c = cos(a), s = sin(a); vec3 dir = vec3(-s, 0., c), side = vec3(c, 0., s); vec3 o = vec3(c * r - 24., 46. + aS.w * 13. + 6. * sin(uTime * .3 + aS.y * 3.), s * r - 10.);
      vec3 q = o + side * p.x + vec3(0., 1., 0.) * (p.y - p.x * .35) + dir * p.z; vS = .75 + .25 * f; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
      fragmentShader: `uniform vec3 uC; varying float vS; void main() { gl_FragColor = vec4(uC * vS, 1.); 
#include <colorspace_fragment>
 }`,
    }),
    fe,
  );
  (me.frustumCulled = !1), t.add(me);
  let he = new et();
  he.setAttribute(
    `position`,
    new T(
      [
        0, 1.3, 0, -1.1, 0, 0, 0, -1.2, 0, 0, 1.3, 0, 0, -1.2, 0, 1.1, 0, 0, -0.12, -1.2, 0, 0.12, -1.2, 0,
        0.3, -4.2, 0,
      ],
      3,
    ),
  );
  let ge = [
      [-120, 62, 96],
      [-150, 78, 60],
      [-96, 70, 140],
      [110, 66, 120],
      [142, 82, 84],
      [86, 58, -120],
      [-210, 88, -80],
      [190, 92, 10],
      [-60, 74, 190],
    ],
    _e = [`#d8463a`, `#e9b13c`, `#2f7fb5`, `#e8e2d2`, `#3b9a6a`, `#d9713a`, `#c33d6a`, `#e9b13c`, `#2f7fb5`],
    ye = new re(he, new ie({ side: 2 }), ge.length);
  ge.forEach((e, t) => ye.setColorAt(t, new D(_e[t]))), (ye.frustumCulled = !1), t.add(ye);
  let be = [1, 0.74, 0.42];
  return {
    group: t,
    garden(e) {
      return (
        f?.forEach((e) => {
          t.remove(e), e.geometry.dispose(), e.material.dispose(), e.customDepthMaterial.dispose();
        }),
        d.forEach((t) => {
          t.visible = !e;
        }),
        (f =
          e &&
          [`plane`, `poplar`, `blossom`]
            .map((t, n) => [
              t,
              e
                .filter((e) => e[2] === t)
                .map(([e, r], i) => [e, r, t === `poplar` ? 0.72 : 1, 0.05 + ((i * 7 + n * 3) % 10) * 0.06]),
              n + 4,
            ])
            .filter(([, e]) => e.length)
            .map((e) => xl(...e))),
        f?.forEach((e) => t.add(e)),
        f ?? d
      );
    },
    update({ t: e, lamp: t, day: n, fair: r, done: i }) {
      y.forEach((n, r) => {
        let i = ((n.at + e * n.v) % n.wrap) - n.wrap / 2,
          a = i * n.dir,
          o = n.kind === `bike` ? 0.6 : 2.2,
          s = n.v ? t : 0;
        h.position.set(n.axis ? n.line : a, 0, n.axis ? a : n.line),
          h.rotation.set(0, n.axis ? (n.dir > 0 ? 0 : Math.PI) : n.dir > 0 ? Math.PI / 2 : -Math.PI / 2, 0),
          h.scale.setScalar(Math.max(0.001, Math.min(1, (n.wrap / 2 - Math.abs(i)) / 6))),
          h.updateMatrix(),
          n.mesh.setMatrixAt(n.i, h.matrix);
        let c = n.axis ? 0 : n.dir * o,
          l = n.axis ? n.dir * o : 0,
          u = s * 0.9;
        ce.userData.set(
          p.length + r * 2,
          h.position.x + c,
          o > 1 ? 0.66 : 0.88,
          h.position.z + l,
          [u, u * 0.92, u * 0.75],
          (o > 1 ? 3.2 : 2.1) * s + 0.01,
        ),
          ce.userData.set(
            p.length + r * 2 + 1,
            h.position.x - c,
            0.72,
            h.position.z - l,
            [u * 0.8, u * 0.06, u * 0.04],
            (o > 1 ? 1.7 : 1) * s + 0.01,
          );
      }),
        ne.forEach((e) => {
          e.instanceMatrix.needsUpdate = !0;
        }),
        p.forEach(([e, n, r], i) =>
          ce.userData.set(
            i,
            e + Math.sin(r) * 1.75,
            6.8,
            n + Math.cos(r) * 1.75,
            be.map((e) => e * t),
            4.6 * t + 0.01,
          ),
        ),
        (ce.visible = t > 0.02),
        ce.userData.done(),
        le.forEach(([t, n], r) => {
          let a = Math.max(Math.abs(t[0]), Math.abs(t[1])) < 28,
            o = (e / (Math.hypot(n[0] - t[0], n[1] - t[1]) / 1.05) + r * 0.31) % 2,
            s = o < 1 ? o : 2 - o;
          de.userData.set(
            r,
            t[0] + (n[0] - t[0]) * s,
            0.02,
            t[1] + (n[1] - t[1]) * s,
            Math.atan2(n[0] - t[0], n[1] - t[1]) + (o < 1 ? 0 : Math.PI),
            a ? (f ? 0 : i) : 1,
          );
        }),
        (me.visible = r && n > 0.35),
        me.material.uniforms.uC.value.setScalar(0.35 + 0.5 * n),
        (ye.visible = r && n > 0.3),
        ge.forEach(([t, n, r], i) => {
          h.position.set(
            t + Math.sin(e * 0.4 + i) * 5,
            n + Math.sin(e * 0.63 + i * 2) * 3,
            r + Math.cos(e * 0.3 + i) * 4,
          ),
            h.rotation.set(-0.5, i * 1.1 + Math.sin(e * 0.5 + i) * 0.4, Math.sin(e * 1.3 + i) * 0.35),
            h.scale.setScalar(1.7),
            h.updateMatrix(),
            ye.setMatrixAt(i, h.matrix);
        }),
        (ye.instanceMatrix.needsUpdate = !0);
    },
    setPixels: (e) => {
      ce.userData.px.value = e;
    },
  };
}
function ru(t) {
  let n = [],
    r = (e, t, r, i, a, o) => n.push([e, t, r, i, a, o]);
  ((e) =>
    t.shell.forEach(([t, n, i, a]) => {
      i - t > a - n
        ? r(t, (n + a) / 2, i, (n + a) / 2, a - n, e)
        : r((t + i) / 2, n, (t + i) / 2, a, i - t, e);
    }))(0),
    t.walls.forEach((n, i) => {
      let a = n.a,
        o = 0.3 + (i / t.walls.length) * 0.5;
      for (let [t, i, s] of [...n.gaps, [n.b, n.b]].sort((e, t) => e[0] - t[0]))
        t - a > 0.05 && (n.dir === `z` ? r(n.at, a, n.at, t, n.t, o) : r(a, n.at, t, n.at, n.t, o)),
          s === `door` &&
            e.door &&
            (n.dir === `z` ? r(n.at, t, n.at, i, 0.03, o) : r(t, n.at, i, n.at, 0.03, o)),
          (a = i);
    });
  let i = n.length * 6,
    a = t.grid ?? t.columns;
  for (let [e, t] of a) r(e - 0.25, t, e + 0.25, t, 0.5, 0.2);
  let o = (e) => new Set(a.map((t) => t[e]));
  for (let e of o(0)) r(e, 13.5, e, -13, 0.05, 0.12);
  for (let e of o(1)) r(-12.4, e, 12.4, e, 0.05, 0.16);
  let s = [],
    c = [],
    l = [];
  for (let [e, t, r, i, a, o] of n) {
    let n = Math.hypot(r - e, i - t),
      u = ((-(i - t) / n) * a) / 2,
      d = (((r - e) / n) * a) / 2,
      f = s.length / 3;
    s.push(e - u, 0, t - d, e + u, 0, t + d, r + u, 0, i + d, r - u, 0, i - d);
    for (let e of [0, 0, 1, 1]) c.push(o, e);
    l.push(f, f + 1, f + 2, f, f + 2, f + 3);
  }
  let u = new et();
  u.setAttribute(`position`, new T(s, 3)), u.setAttribute(`aL`, new T(c, 2)), u.setIndex(l);
  let d = { uDraw: { value: 0 }, uA: { value: 1 }, uC: { value: new D(`#ffcf7d`) } },
    f = new an(
      u,
      new lt({
        uniforms: d,
        transparent: !0,
        side: 2,
        depthWrite: !1,
        vertexShader: `attribute vec2 aL; varying vec2 vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `uniform float uDraw, uA; uniform vec3 uC; varying vec2 vL; void main() { float k = clamp((uDraw * 1.25 - vL.x) / .25, 0., 1.); if (vL.y > k) discard; float tip = smoothstep(.12, 0., k - vL.y) * step(k, .999); gl_FragColor = vec4(uC * (1.05 + tip * 2.), uA); 
#include <colorspace_fragment>
 }`,
      }),
    );
  return (f.frustumCulled = !1), (f.renderOrder = 4), { mesh: f, u: d, walls: i };
}
function iu(e) {
  return new Worker(`/nawara-last/assets/parcel.worker-DJ-aooFn.js`, { name: e?.name });
}
var au,
  ou = 0,
  su = new Map(),
  cu = new WeakMap();
function lu() {
  (au = new iu()),
    (au.onmessage = ({ data: { n: e, out: t, error: n } }) => {
      let r = su.get(e);
      su.delete(e), n ? r.fail(Error(n)) : r.done(t);
    }),
    (au.onerror = () => {
      au.terminate(), (au = null), su.forEach((e) => e.fail(Error(`parcel worker`))), su.clear();
    });
}
async function uu({ project: e, file: t }, r) {
  let i = typeof t != `string`,
    { doors: a } = e;
  i && !cu.has(t) && cu.set(t, `file ${++ou}`);
  let o = i
      ? t
      : new Uint8Array(
          await fetch(t).then((e) => {
            if (!e.ok) throw Error(`block ${e.status}`);
            return e.arrayBuffer();
          }),
        ),
    s = (n, s, c = e.enter) =>
      new Promise((l, u) => {
        au || lu(),
          su.set(++ou, { done: l, fail: u }),
          au.postMessage({
            n: ou,
            key: i ? cu.get(t) : t,
            bytes: o,
            walk: n,
            at: s,
            project: {
              height: e.height,
              turn: e.turn,
              floors: e.floors,
              enter: c,
              doors: a,
              cut: r || [...new Set(Object.keys(e.look).filter(hn).map(pn))],
            },
          });
      }),
    c = await s(),
    l = {},
    u = await Promise.all(
      c.images.map(async ({ type: e, bytes: t }) => {
        let n = new tt(await createImageBitmap(new Blob([t], { type: e })));
        return (
          (n.flipY = !1),
          (n.colorSpace = Et),
          (n.wrapS = n.wrapT = it),
          (n.anisotropy = 4),
          (n.needsUpdate = !0),
          n
        );
      }),
    );
  for (let e of c.meshes) e.img !== void 0 && (e.src.more.map = u[e.img]), delete e.img;
  let d = () => n(l, `walk`, () => s(r ? `find` : `walk`));
  return {
    ...c,
    own: {
      tall: c.tall,
      weight: o.length,
      doors: c.doors,
      look: c.look ?? e.look,
      wall: c.wall,
      half: c.half,
      maps: u,
      ground: d,
      plan: (e, t) => n(l, `${t[e]}`, async () => (await d()) && s(`plan`, e, t)),
      redoor: (e) => {
        a = e;
        for (let e in l) e !== `walk` && delete l[e];
        return s(`doors`);
      },
      leaf: (...e) => s(`leaf`, e),
    },
  };
}
var du = (e) => Math.min(1, Math.max(0, e)),
  fu = (e) => e * e * (3 - 2 * e),
  V = (e, t, n) => fu(du((e - t) / (n - t))),
  pu = (e) => new C({ vertexColors: !0, roughness: 0.78, metalness: 0.05, ...e }),
  mu = (e, t) => {
    let n = new an(bs(e), pu(t));
    return (n.castShadow = n.receiveShadow = !0), n;
  },
  hu = `#17314f`,
  gu = `#ece7db`,
  _u = `#5b6068`,
  vu = `#e2a322`,
  yu = `#b98d5a`,
  bu = `#26282c`;
function xu() {
  let e = [],
    t = r(5);
  for (let n = 0; n < 12; n++)
    e.push(
      R(
        [-19 + (n % 6) * 0.12, 0.25 + Math.floor(n / 6) * 0.13, 8 + t() * 0.3],
        [-19 + (n % 6) * 0.12, 0.25 + Math.floor(n / 6) * 0.13, 17 + t() * 0.8],
        0.045,
        `#6d4a38`,
      ),
    );
  e.push(I(1.1, 0.2, 0.2, -18.7, 0, 10, yu), I(1.1, 0.2, 0.2, -18.7, 0, 15, yu));
  for (let n = 0; n < 4; n++)
    for (let r = 0; r < 5; r++)
      for (let i = 0; i < 4; i++)
        e.push(
          I(
            0.56,
            0.24,
            0.62,
            15.6 + i * 0.6,
            0.15 + r * 0.26,
            -16 + n * 1.5 + (r % 2) * 0.05,
            [`#a4553a`, `#b0614a`, `#9a4b33`][Math.floor(t() * 3)],
          ),
        );
  for (let t = 0; t < 4; t++) e.push(I(2.6, 0.14, 0.9, 16.5, 0, -16 + t * 1.5, yu));
  for (let n = 0; n < 9; n++)
    e.push(
      I(
        4.2,
        0.07,
        0.24,
        -14.5 + (t() - 0.5) * 0.3,
        0.1 + Math.floor(n / 3) * 0.09,
        17.6 + (n % 3) * 0.28,
        n % 2 ? yu : `#c9a06c`,
      ),
    );
  for (let t = 0; t < 14; t++)
    e.push(
      I(
        0.72,
        0.17,
        0.46,
        11.6 + (t % 2) * 0.76,
        0.12 + Math.floor(t / 4) * 0.18,
        18.2 + (Math.floor(t / 2) % 2) * 0.5,
        `#c6bfae`,
      ),
    );
  e.push(
    F(new st(2.6, 1.7, 14, 3).translate(23.6, 0.8, 9.5), `#b59a70`),
    F(new st(2, 1.2, 12, 2).translate(24, 0.55, 13.4), `#8d8b88`),
  ),
    e.push(
      I(2.4, 2.5, 6, -23.4, 0.15, 3, gu),
      I(2.42, 0.5, 6.02, -23.4, 1.9, 3, hu),
      I(0.05, 2, 0.9, -22.18, 0.25, 1.4, hu),
      I(0.05, 0.8, 1.3, -22.18, 1, 4, `#8fb0c4`),
    );
  for (let t = 0; t < 10; t++)
    e.push(
      R(
        [-20.6, 0.12 + t * 0.02, -2 + t * 0.32],
        [-14.5 - t * 0.05, 0.12 + t * 0.02, -2 + t * 0.32],
        0.03,
        _u,
      ),
    );
  return mu(e);
}
function Su() {
  let e = [
    I(2.92, 1.9, 0.05, 0, 0.2, 0, hu),
    I(2.92, 0.14, 0.06, 0, 1.96, 0, gu),
    I(0.07, 2.25, 0.07, -1.47, 0, 0, _u),
    I(0.5, 0.16, 0.7, -1.47, 0, 0, `#9c9b97`),
  ];
  for (let t = -6; t < 7; t++) e.push(I(0.04, 1.86, 0.075, t * 0.22, 0.22, 0, `#1d3b5e`));
  let t = [];
  for (let e = -25.5; e < 27; e += 3) t.push([e, 27, 0], [e, -27, 0], [27, e, 1.5708], [-27, e, 1.5708]);
  let n = t.filter(([e, t]) => !(t === 27 && Math.abs(e - 18) < 4)),
    r = ns(bs(e), pu(), n.length),
    i = new ve();
  return (
    n.forEach(([e, t, n], a) => {
      i.position.set(e, 0, t), (i.rotation.y = n), i.updateMatrix(), r.setMatrixAt(a, i.matrix);
    }),
    (r.castShadow = !0),
    r
  );
}
function Cu() {
  let e = new S(),
    t = [
      I(2.3, 0.35, 7.6, 0, 0.75, 0, bu),
      I(2.4, 1.9, 1.9, 0, 0.95, 2.8, gu),
      I(2.42, 0.75, 0.5, 0, 1.95, 3.55, `#1b2733`),
      I(2.44, 0.7, 1.2, 0, 1.95, 2.75, `#1b2733`),
      I(2.45, 0.22, 1.95, 0, 1.2, 2.8, hu),
      I(1.6, 1.7, 0.3, 0, 1, -3.3, _u),
      R([0, 1.9, -3.4], [0, 0.9, -4.6], 0.2, _u, void 0, 8),
    ];
  for (let e of [2.8, -1.2, -2.5])
    for (let n of [-1, 1])
      t.push(F(new Ce(0.52, 0.52, 0.42, 14).rotateZ(Math.PI / 2).translate(n * 1.02, 0.52, e), `#1c1c1e`));
  let n = mu([
    F(
      new ut(
        [
          [0.5, -2.4],
          [0.95, -1.9],
          [1.28, -0.4],
          [1.25, 0.7],
          [0.75, 1.9],
          [0.62, 2.3],
          [0, 2.3],
        ].map(([e, t]) => new rt(e, t)),
        20,
      ),
      `#dcd6c8`,
    ),
    ...Array.from({ length: 26 }, (e, t) => {
      let n = t * 0.62,
        r = -1.7 + t * 0.13,
        i = 1.27 - Math.abs(r + 0.1) * 0.17;
      return I(0.16, 0.12, 0.34, Math.cos(n) * i, r, Math.sin(n) * i, vu);
    }),
  ]);
  return n.position.set(0, 2.15, -0.9), (n.rotation.x = -1.32), e.add(mu(t), n), (e.userData.drum = n), e;
}
function wu() {
  let e = new S(),
    t = mu([
      I(0.6, 0.85, 3.9, -1.15, 0, 0, bu),
      I(0.6, 0.85, 3.9, 1.15, 0, 0, bu),
      I(1.8, 0.4, 2, 0, 0.55, 0, _u),
    ]),
    n = mu([
      I(2.6, 0.95, 3.1, 0, 1.05, -0.5, vu),
      I(1.1, 1.35, 1.5, -0.7, 1.9, 0.35, `#22303c`),
      I(1.16, 0.1, 1.56, -0.7, 3.2, 0.35, vu),
      I(2.5, 0.8, 0.7, 0, 1.15, -2.2, bu),
    ]),
    r = mu([
      R([0, 0, 0], [0, 2.5, 2.3], 0.24, vu, void 0, 6),
      R([0, 2.5, 2.3], [0, 1.9, 4.6], 0.2, vu, void 0, 6),
      R([0, 0.4, 0.4], [0, 2.2, 1.7], 0.09, gu, void 0, 6),
    ]),
    i = mu([R([0, 0, 0], [0, -2.5, 0.5], 0.16, vu, void 0, 6), I(0.95, 0.75, 0.8, 0, -3.1, 0.45, bu)]);
  return (
    r.position.set(0.45, 1.6, 0.9),
    i.position.set(0, 1.9, 4.6),
    r.add(i),
    n.add(r),
    e.add(t, n),
    (e.userData = { top: n, boom: r, arm: i }),
    e
  );
}
function Tu(e) {
  let t = new S(),
    n = {};
  for (let { name: t, up: r, at: i, ...a } of e) {
    let e = (n[t] = new an(ts(a), pu({ roughness: 0.5, metalness: 0.2 })));
    (e.castShadow = e.receiveShadow = !0), e.position.fromArray(i);
  }
  for (let { name: r, up: i } of e) (n[i] ?? t).add(n[r]);
  return { group: t, slew: n.crane_slew, trolley: n.crane_trolley, cable: n.crane_cable, hook: n.crane_hook };
}
function Eu(e) {
  let t = 2.6,
    n = 3.3,
    r = [];
  for (let e of [0, t]) for (let t of [0, 1]) r.push(R([e, 0, t], [e, n, t], 0.035, `#8d9299`));
  for (let e of [0, 1])
    r.push(R([0, 1.1, e], [t, 1.1, e], 0.024, `#8d9299`), R([0, n, e], [t, n, e], 0.028, `#8d9299`));
  r.push(
    R([0, 0, 1], [t, n, 1], 0.022, `#8d9299`),
    I(t, 0.06, 0.92, t / 2, 0.02, 0.5, yu),
    R([0, 0, 0], [0, n, 1], 0.022, `#8d9299`),
  );
  let i = [],
    a = -11.5;
  for (let e = -10.9; e + t <= 11.5; e += t) i.push([e, 12.2, 0], [e + t, a, Math.PI]);
  for (let e = a; e + t <= 12.799999999999999; e += t)
    i.push([10.9, e + t, Math.PI / 2], [-10.9, e, -Math.PI / 2]);
  let o = ns(bs(r), pu({ metalness: 0.3, roughness: 0.5 }), i.length * 3),
    s = new ve();
  (o.castShadow = !0), (o.frustumCulled = !1);
  let c;
  return (
    (o.userData.update = (t) => {
      let n = Math.round(t * 60);
      if (n !== c) {
        c = n;
        for (let n = 0; n < 3; n++) {
          let r = Math.floor(t),
            a = r - ((((r - n) % 3) + 3) % 3),
            c = t - a,
            l = a >= 1 && a < e.length - 2;
          i.forEach(([t, r, u], d) => {
            let f = d / i.length,
              p = l ? V(c, 0.35 + f * 0.5, 0.6 + f * 0.5) * (1 - V(c, 2.35 + f * 0.35, 2.6 + f * 0.35)) : 0;
            s.position.set(t, l ? e[a] + 0.3 : 0, r),
              (s.rotation.y = u),
              s.scale.set(1, Math.max(1e-4, p), p > 0 ? 1 : 1e-4),
              s.updateMatrix(),
              o.setMatrixAt(n * i.length + d, s.matrix);
          });
        }
        o.instanceMatrix.needsUpdate = !0;
      }
    }),
    o
  );
}
function ed(e) {
  let t = r(11),
    n = new et(),
    i = new Float32Array(e * 4);
  for (let e = 0; e < i.length; e++) i[e] = t();
  n.setAttribute(`position`, new Ct(new Float32Array(e * 3), 3)), n.setAttribute(`aR`, new Ct(i, 4));
  let a = { uTime: P.uTime, uE: { value: [0, 1, 2].map(() => new E(0, -99, 0)) }, uPx: { value: 700 } },
    o = new bt(
      n,
      new lt({
        transparent: !0,
        depthWrite: !1,
        blending: 2,
        uniforms: a,
        vertexShader: `attribute vec4 aR; uniform float uTime, uPx; uniform vec3 uE[3]; varying float vA;
      void main() { int e = int(aR.w * 2.99); float on = step(.35, fract(uTime * .23 + float(e) * .37)), life = fract(uTime * (1.1 + aR.x) + aR.y), t = life * .9;
        float a = aR.z * 6.283; vec3 v = vec3(cos(a) * (1. + aR.x * 1.8), 1.2 + aR.y * 2.2, sin(a) * (1. + aR.x * 1.8));
        vec3 p = uE[e] + v * t + vec3(0., -4.9 * t * t, 0.); bool core = aR.x < .04; if (core) p = uE[e];
        vA = on * (core ? .9 * step(.3, fract(uTime * 17. + aR.y)) : 1. - life); vec4 q = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = uPx * (core ? 1.1 : .075) / -q.z; }`,
        fragmentShader: `varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(mix(vec3(1., .62, .25), vec3(1., .95, .85), smoothstep(.5, 0., d)) * 2.5, vA * pow(max(0., 1. - d), 2.));
#include <colorspace_fragment>
}`,
      }),
    );
  return (o.frustumCulled = !1), (o.userData = { at: a.uE.value, px: a.uPx }), o;
}
function td({ y: e, low: t, nodes: n }) {
  let i = new S(),
    { group: a, slew: o, trolley: s, cable: c, hook: l } = Tu(n);
  a.position.set(-17, 0, -9);
  let u = [
    mu([
      ...Array.from({ length: 9 }, (e, t) =>
        R(
          [-2.6, -2.5 + Math.floor(t / 3) * 0.1, -0.12 + (t % 3) * 0.12],
          [2.6, -2.5 + Math.floor(t / 3) * 0.1, -0.12 + (t % 3) * 0.12],
          0.045,
          `#6d4a38`,
        ),
      ),
      R([0, 0, 0], [-1.5, -2.2, 0], 0.02, bu),
      R([0, 0, 0], [1.5, -2.2, 0], 0.02, bu),
    ]),
    mu([
      I(2.8, 2.6, 0.22, 0, -4.4, 0, `#cdbfa6`),
      I(1.2, 1.4, 0.24, 0, -3.8, 0, `#22303c`),
      R([0, 0, 0], [-1.2, -1.8, 0], 0.02, bu),
      R([0, 0, 0], [1.2, -1.8, 0], 0.02, bu),
    ]),
  ];
  u.forEach((e) => s.add(e));
  let d = new S(),
    f = Cu(),
    p = wu(),
    m = Eu(e),
    h = ed(t ? 120 : 260);
  p.position.set(-20, 0, 21), (p.rotation.y = 2.3), d.add(xu(), Su()), i.add(a, d, f, p, m, h);
  let g = r(21),
    _ = [],
    v = [`#c9bda6`, `#8c8577`, `#5f6f7c`, `#a89a84`, `#d6cfc0`, `#6d5a48`],
    y = () => {
      for (;;) {
        let e = (g() - 0.5) * 15,
          t = -8 + g() * 15;
        if (Math.abs(e) > 3.6 || t > 1 || t < -6) return [e, t];
      }
    },
    b = (e, t) => {
      for (let n = 0; n < e; n++) {
        let e = [B.walk, B.work, B.work, B.carry, B.walk, B.signal][n % 6],
          r = t > 1 ? null : y(),
          i = r && y();
        r && Math.abs(r[0] - i[0]) > 7 && (i = [r[0] + 2, r[1]]),
          _.push({
            on: t,
            act: e,
            a: r,
            b: i,
            speed: 0.85 + g() * 0.35,
            color: v[Math.floor(g() * 6)],
            r: g() * 6.28,
          });
      }
    };
  b(t ? 8 : 13, 0),
    b(t ? 4 : 8, 1),
    [
      [
        [-18, 6],
        [-12, 13],
      ],
      [
        [13.6, 13],
        [12.6, -13],
      ],
      [
        [-13, 16],
        [-16.5, 17],
      ],
      [
        [10, 15],
        [4, 14],
      ],
      [
        [-3, 14],
        [-12, 14],
      ],
      [
        [21, 18],
        [20.6, 2],
      ],
      [
        [14, -13],
        [13.4, -10],
      ],
      [
        [12, 24],
        [3, 16],
      ],
      [
        [-14, -14],
        [2, -14],
      ],
      [
        [21.5, -10],
        [21.5, 6],
      ],
      [
        [-22, 12],
        [-22, 0],
      ],
      [
        [6, 22],
        [-8, 21],
      ],
    ]
      .slice(0, t ? 7 : 12)
      .forEach(([e, t], n) =>
        _.push({
          on: 2,
          act: [B.walk, B.carry, B.work, B.walk, B.carry, B.signal, B.work][n % 7],
          a: e,
          b: t,
          speed: 1,
          color: v[n % 6],
          r: n,
        }),
      );
  let x = gl(_);
  i.add(x);
  let ee = [-14.5, 14],
    te = [
      [5.5, 4],
      [-5.5, 3.5],
      [5, -7],
    ],
    ne = ([e, t]) => [Math.atan2(-(t + 9), e + 17), Math.hypot(e + 17, t + 9)],
    re = -1;
  return {
    group: i,
    update({ level: t, out: n, t: r }) {
      let g = n < 1;
      if (((i.visible = g), !g)) return;
      let v = Math.max(0, Math.min(e.length - 3, Math.floor(t - 0.75))),
        y = t < 0.75 ? 0.1 : e[v] + 0.3,
        b = t - 0.75 - v,
        ie = (r / 15) % 1,
        ae = Math.floor(r / 15),
        [oe, S] = ne(ee),
        [se, ce] = ne(te[ae % 3]),
        C = V(ie, 0.16, 0.44) - V(ie, 0.62, 0.94),
        le = 1 - V(n, 0.05, 0.3);
      (o.rotation.y = oe + (se - oe) * C + (1 - le) * 0.6), (s.position.x = S + (ce - S) * C);
      let ue = y + 11,
        de = 5.2,
        w =
          ue -
          (ue - de) * (1 - V(ie, 0.02, 0.14)) * le -
          (ue - de) * V(ie, 0.95, 1) * le -
          (ue - y - 5.4) * (V(ie, 0.45, 0.53) - V(ie, 0.56, 0.62)) * le,
        fe = Math.max(4, 48.6 - w);
      (c.scale.y = fe / 8),
        (c.position.y = -0.1 - fe / 2),
        (l.position.y = -0.1 - fe - 0.75),
        u.forEach((e, t) => {
          (e.visible = ae % 2 === t && ie > 0.02 && ie < 0.55),
            (e.position.y = -fe - 1.5),
            (e.rotation.y = Math.sin(r * 0.5) * 0.35 - o.rotation.y);
        }),
        (a.position.y = -62 * V(n, 0.35, 1)),
        (d.position.y = -4 * V(n, 0.15, 0.6)),
        (d.visible = n < 0.6);
      let pe = V(n, 0.02, 0.55),
        me = pe > 0.45 ? (pe - 0.45) / 0.55 : 0;
      f.position.set(17.6 + me * me * 70, 0, 2 + Math.min(1, pe / 0.45) * 38.4),
        (f.rotation.y = me > 0 ? Math.min(1, me * 5) * 1.5708 : 0),
        (f.visible = pe < 1),
        (f.userData.drum.rotation.y = r * 1.4);
      let { top: he, boom: ge, arm: T } = p.userData;
      (he.rotation.y = Math.sin(r * 0.35) * 0.9),
        (ge.rotation.x = Math.sin(r * 0.7) * 0.16 + 0.1),
        (T.rotation.x = Math.sin(r * 0.7 + 1.2) * 0.45),
        (p.position.y = -5 * V(n, 0.1, 0.55)),
        (p.visible = n < 0.55),
        (m.visible = t > 0.4 && t < e.length + 1),
        m.visible && m.userData.update(t),
        _.forEach((i, a) => {
          let o = v - +(i.on === 1),
            s =
              i.on === 2
                ? 1 - V(n, 0.1, 0.4)
                : t < 0.9 || o < 0 || t > e.length - 1.6
                  ? 0
                  : i.on === 1
                    ? 1 - V(n, 0, 0.1)
                    : V(b, 0.02 + (a % 5) * 0.03, 0.2 + (a % 5) * 0.03) *
                      (v >= e.length - 3 ? 1 : 1 - V(b, 0.86, 0.98)),
            [c, l] = i.a,
            u = i.r;
          if (i.act === B.walk || i.act === B.carry) {
            let e = (r / (Math.hypot(i.b[0] - c, i.b[1] - l) / (1.15 * i.speed)) + a * 0.37) % 2,
              t = e < 1 ? e : 2 - e;
            (u = Math.atan2(i.b[0] - c, i.b[1] - l) + (e < 1 ? 0 : Math.PI)),
              (c += (i.b[0] - c) * t),
              (l += (i.b[1] - l) * t);
          }
          x.userData.set(a, c, i.on === 2 ? 0 : e[Math.max(0, o)] + 0.3, l, u, s);
        }),
        (h.visible = t > 1 && t < e.length - 1.4 && n < 0.02),
        h.visible &&
          re !== v &&
          ((re = v),
          [
            [8.2, 7.4],
            [-2.7, -8.6],
            [-8, 1.5],
          ].forEach(([t, n], r) =>
            h.userData.at[r].set(t, e[Math.max(0, v - +(r > 1))] + (r ? 0.6 : 1.5), n),
          ));
    },
    setPixels: (e) => {
      h.userData.px.value = e;
    },
  };
}
var nd = (55 * Math.PI) / 180;
function rd(e, t = []) {
  let n = ((e - 6) / 12) * Math.PI;
  return (t[0] = Math.cos(n)), (t[1] = Math.sin(n) * Math.sin(nd)), (t[2] = Math.sin(n) * Math.cos(nd)), t;
}
var id = [`#071126`, `#1a2f52`, `#a9c2f2`, 1.15, 0.75, 1, 1],
  ad = [
    [0, ...id],
    [4.7, ...id],
    [5.5, `#122a55`, `#62719a`, `#ff9a5c`, 0, 0.95, 0.5, 0.95],
    [6.4, `#4a7cb4`, `#ecc9a8`, `#ffbc80`, 3.4, 0.7, 0, 0.12],
    [7.8, `#3f7cc4`, `#cfe0e8`, `#ffe0b4`, 5, 0.66, 0, 0],
    [12, `#2a69ba`, `#bad5ea`, `#fff3df`, 5.6, 0.7, 0, 0],
    [15.5, `#3574bd`, `#cbdbe2`, `#ffe9c4`, 5.4, 0.68, 0, 0],
    [17.2, `#4f86c0`, `#f2d2aa`, `#ffb568`, 5.4, 0.74, 0, 0.06],
    [18.2, `#2c5288`, `#d3a088`, `#ff8f52`, 1.4, 0.62, 0.03, 0.7],
    [18.6, `#1b3764`, `#83729a`, `#ff7a42`, 0, 0.7, 0.2, 0.95],
    [19.6, `#0b1833`, `#2a3f69`, `#a9c2f2`, 0.8, 0.7, 0.8, 1],
    [20.5, ...id],
    [24, ...id],
  ].map(([e, t, n, r, ...i]) => ({ at: e, z: new D(t), h: new D(n), s: new D(r), n: i })),
  od = new E(-0.42, 0.7, 0.58).normalize();
function sd(e) {
  let t = {
      uZ: { value: new D() },
      uH: { value: new D() },
      uS: { value: new D() },
      uSun: { value: new E() },
      uDisc: { value: 0 },
      uStar: { value: 0 },
      uGround: { value: new D() },
      uCloud: { value: 0 },
      uTime: P.uTime,
    },
    n = new lt({
      side: 1,
      depthWrite: !1,
      depthTest: !1,
      fog: !1,
      uniforms: t,
      vertexShader: `varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }`,
      fragmentShader: `uniform vec3 uZ, uH, uS, uSun, uGround; uniform float uDisc, uStar, uCloud, uTime; varying vec3 vD; ${To}
      void main() {
        vec3 d = normalize(vD); float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
        vec3 c = mix(uH, uZ, 1. - exp(-h * 4.2));
        c += uS * (pow(s, 7.) * .28 * (1. - h) + pow(s, 90.) * .45) * uDisc;
        if (d.y > .015) {
          vec2 q = d.xz / (d.y + .16); // ابر نازک
          float n = fbm(q * vec2(1.1, 2.3) + uTime * .004) * .65 + fbm(q * vec2(3.1, 7.) - uTime * .006) * .35;
          float cl = smoothstep(.5, .86, n) * smoothstep(.015, .22, d.y);
          c = mix(c, mix(uH * 1.12, uS, .35 * uDisc) + pow(s, 12.) * uS * uDisc * .5, cl * .62 * (1. - uStar * .8));
          vec2 sp = vec2(atan(d.z, d.x) * 95., d.y * 170.), g = floor(sp); float r = hash1(g + 3.7); vec2 o = fract(sp) - .5 - (vec2(hash1(g + 9.1), hash1(g + 4.3)) - .5) * .7;
          c += step(.93, r) * smoothstep(.13 * r, 0., length(o * vec2(1. / max(.25, sqrt(1. - d.y * d.y)), 1.))) * uStar * (1. - cl) * smoothstep(.03, .3, d.y) * (.35 + .65 * fract(r * 911.)) * vec3(.85, .92, 1.1);
        }
        c += uS * smoothstep(.99965, .99985, s) * 14. * uDisc;
        if (uCloud > 0.) c = mix(c, uH * (.74 + .5 * fbm(d.xz / (h + .2) * .9 + uTime * .012)), uCloud * .95); // ابر یک‌دست برف و باران
        c = mix(uGround, c, smoothstep(-.02, .004, d.y));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
    r = new an(new wt(1, 48, 32), n);
  (r.frustumCulled = !1), (r.renderOrder = -10), e.add(r), (e.fog = new nn(`#fff`, 95e-5));
  let i = new O(`#fff`, 1);
  (i.castShadow = !0), e.add(i, i.target);
  let a = new pe(`#fff`, `#6b5a48`, 0.3);
  e.add(a);
  let o = new D(),
    s = { sun: i, dome: r, dir: new E(), power: 0, day: 0, wet: [0, 0] };
  return (
    (s.set = (n, r = 0) => {
      let c = 0;
      for (; c < ad.length - 2 && n > ad[c + 1].at; ) c++;
      let l = ad[c],
        u = ad[c + 1],
        d = Math.min(1, Math.max(0, (n - l.at) / (u.at - l.at))),
        f = l.n.map((e, t) => e + (u.n[t] - e) * d);
      if (
        (t.uZ.value.lerpColors(l.z, u.z, d),
        t.uH.value.lerpColors(l.h, u.h, d),
        t.uS.value.lerpColors(l.s, u.s, d),
        r > 0)
      ) {
        let e = 0.24 * t.uH.value.r + 0.68 * t.uH.value.g + 0.08 * t.uH.value.b;
        for (let [n, i] of [
          [t.uZ, 0.7],
          [t.uH, 0.92],
          [t.uS, 1],
        ])
          n.value.lerp(o.setRGB(e * i * 0.95, e * i, e * i * 1.08), r * 0.92);
        (f[0] *= 1 - 0.93 * r), (f[1] *= 1 + 0.12 * r);
      }
      let p = n > 5.5 && n < 18.6;
      p ? s.dir.fromArray(rd(n)) : s.dir.copy(od),
        s.dir.y < 0.05 && ((s.dir.y = 0.05), s.dir.normalize()),
        t.uSun.value.copy(s.dir),
        (t.uDisc.value = (p ? Math.min(1, 0.3 + f[0] / 2) : 0.12) * (1 - r)),
        (t.uCloud.value = r),
        (t.uStar.value = f[2]),
        (P.uLamp.value = Math.max(f[3], 0.2 * r)),
        i.color.copy(t.uS.value),
        (i.intensity = s.power = f[0]),
        a.color.copy(t.uZ.value).lerp(t.uH.value, 0.4),
        (a.intensity = 0.34 + 0.2 * f[3]),
        t.uGround.value.copy(t.uH.value).multiplyScalar(0.42),
        e.fog.color.copy(t.uH.value).lerp(t.uZ.value, 0.36),
        (s.day = 1 - f[3]),
        Eo.set(s.wet, 15),
        o.copy(t.uZ.value).lerp(t.uH.value, 0.5).multiplyScalar(f[1]).toArray(Eo, 0),
        o.copy(t.uH.value).multiplyScalar(f[1]).toArray(Eo, 3),
        o
          .copy(t.uS.value)
          .multiplyScalar(f[1] * t.uDisc.value)
          .toArray(Eo, 6),
        o.copy(t.uGround.value).multiplyScalar(f[1]).toArray(Eo, 9),
        s.dir.toArray(Eo, 12);
    }),
    s
  );
}
var cd = (e, t, n, r, i, a) =>
    r - e > 0.001 && i - t > 0.001 && a - n > 0.001
      ? new _t(r - e, i - t, a - n).translate((e + r) / 2, (t + i) / 2, (n + a) / 2)
      : null,
  ld = 0.32,
  ud = 0.3;
function dd(e, t, n) {
  let r = new S(),
    i = e.H,
    a = 0.012,
    o = {
      wall: new C({ color: n, roughness: 0.85 }),
      slab: new C({ color: `#b5b0a6`, roughness: 0.9 }),
      floor: new C({ color: `#b9b0a0`, roughness: 0.7 }),
      metal: new C({ color: `#22252b`, roughness: 0.4, metalness: 0.6 }),
      glass: new C({ color: `#9fc0cf`, roughness: 0.05, transparent: !0, opacity: 0.3, depthWrite: !1 }),
    },
    s = { wall: [], slab: [], floor: [] },
    c = (e, t) => t && s[e].push(t);
  for (let [t, n, r, o] of e.shell) {
    let s = r - t > o - n,
      [l, u, d, f] = s ? [t, r, n, o] : [n, o, t, r],
      p = e.skins.filter(
        (e) =>
          (e.dir === `x`) === s &&
          e.a < u - 0.05 &&
          e.b > l + 0.05 &&
          Math.abs((e.side < 0 ? d : f) - e.at) < 0.03,
      ),
      m = p[0]?.side,
      h = d + (m < 0 ? a : 0),
      g = f - (m > 0 ? a : 0),
      _ = (e, t, n, r) => c(`wall`, s ? cd(e, n, h, t, r, g) : cd(h, n, e, g, r, t)),
      v = l;
    for (let [e, t, n, r] of p
      .flatMap((e) => e.windows)
      .filter((e) => e[0] < u && e[1] > l)
      .sort((e, t) => e[0] - t[0])) {
      let a = Math.max(l, e),
        o = Math.min(u, t);
      _(v, a, -0.01, i + 0.01), _(a, o, -0.01, n), _(a, o, r, i + 0.01), (v = o);
    }
    _(v, u, -0.01, i + 0.01);
  }
  let l = [...e.shell, ...e.rooms.flatMap((e) => e.rects)],
    u = Math.max(...l.flatMap((e) => [-e[0], e[2]])) + 0.12,
    d = Math.max(...l.flatMap((e) => [-e[1], e[3]])) + 0.12,
    f = Math.max(t[0] + 0.12, u),
    p = Math.max(t[1] + 0.12, d);
  c(`slab`, cd(-f, -0.3, -p, f, -0.02, p));
  let m = new an(cd(-u, i + 0.03, -d, u, i + ld, d), o.slab);
  m.castShadow = m.receiveShadow = !0;
  let h = (e, t) => l.some((n) => e > n[0] - 0.12 && e < n[2] + 0.12 && t > n[1] - 0.12 && t < n[3] + 0.12),
    g = [];
  for (let t of e.rooms.filter((e) => e.open))
    for (let [e, n, r, i] of t.rects) {
      c(`floor`, cd(e, -0.02, n, r, -0.004, i));
      for (let [t, a, o, s, c, l] of [
        [e, n, r, n, 0, -1],
        [e, i, r, i, 0, 1],
        [e, n, e, i, -1, 0],
        [r, n, r, i, 1, 0],
      ]) {
        let e = Math.hypot(o - t, s - a),
          n = Math.ceil(e / 0.2),
          r = null;
        for (let i = 0; i <= n; i++) {
          let u = (i + 0.5) / n,
            d = i < n && !h(t + (o - t) * u + c * 0.35, a + (s - a) * u + l * 0.35);
          if ((d && r === null && (r = i / n), !d && r !== null)) {
            let u = i / n;
            (u - r) * e > 0.35 &&
              g.push({
                x: t + ((o - t) * (r + u)) / 2 - c * 0.05,
                z: a + ((s - a) * (r + u)) / 2 - l * 0.05,
                len: (u - r) * e,
                side: c !== 0,
              }),
              (r = null);
          }
        }
      }
    }
  let _ = (e, t) => {
    let n = new an(t.length ? bs(t) : new et(), o[e]);
    return (n.castShadow = e !== `glass`), (n.receiveShadow = !0), t.forEach((e) => e.dispose()), n;
  };
  for (let e in s) r.add(Object.assign(_(e, s[e]), { name: e }));
  r.add(m);
  let v = new S(),
    y = null;
  return (
    (v.name = `rail`),
    r.add(v),
    {
      group: r,
      roof: m,
      floor: r.children.find((e) => e.name === `floor`),
      rails: v,
      dress({ rail: e = ``, balconyFloor: t } = {}, r = n) {
        if (
          (o.floor.color.set(t ?? `#b9b0a0`),
          o.wall.color.set(r),
          y === e || ((y = e), v.children.forEach((e) => e.geometry.dispose()), v.clear(), e === `none`))
        )
          return;
        let i = [],
          a = [],
          s = [];
        for (let { x: t, z: n, len: r, side: o } of g) {
          let c = (e, r, i, a, s, c) =>
            e.push(
              (o
                ? cd(-c / 2, i, r - s / 2, c / 2, a, r + s / 2)
                : cd(r - s / 2, i, -c / 2, r + s / 2, a, c / 2)
              ).translate(t, 0, n),
            );
          if (e === `wall`) c(s, 0, -0.02, 0.98, r, 0.14);
          else if ((c(i, 0, 1.02, 1.06, r, 0.05), e === `bars`)) {
            c(i, 0, 0.06, 0.09, r, 0.03);
            for (let e = 0, t = Math.round(r / 0.12); e <= t; e++)
              c(i, -r / 2 + 0.01 + ((r - 0.02) * e) / t, 0, 1.03, 0.016, 0.016);
          } else {
            c(a, 0, 0.03, 1.02, r - 0.04, 0.014);
            for (let e of [-1, 1]) c(i, e * (r / 2 - 0.02), 0, 1.03, 0.04, 0.04);
          }
        }
        for (let [e, t] of [
          [`metal`, i],
          [`glass`, a],
          [`wall`, s],
        ])
          t.length && v.add(_(e, t));
      },
      dispose() {
        r.traverse((e) => e.geometry?.dispose()), Object.values(o).forEach((e) => e.dispose());
      },
    }
  );
}
var fd = { clear: [0, 0], snow: [1, 0], rain: [0, 1] },
  pd = 46,
  md = `uniform float uTime, uA, uPx; uniform vec3 uKeep; attribute vec3 aR; varying float vA;
vec3 around(vec3 p) { return mod(p - cameraPosition + ${pd / 2}., ${pd}.) + cameraPosition - ${pd / 2}.; }
// نه زیر زمین، نه داخل ساختمان، نه چسپیده به لنز
float seen(vec3 p) { float d = distance(p, cameraPosition); return uA * step(0., p.y) * (1. - step(max(abs(p.x) - uKeep.x, abs(p.z) - uKeep.z), 0.) * step(p.y, uKeep.y)) * smoothstep(.8, 2.5, d) * (1. - smoothstep(15., ${pd / 2}., d)); }`,
  hd = `${md} void main() {
  float a = uTime * (.5 + aR.x * .5) + aR.y * 6.283;
  vec3 p = around(position + vec3(uTime * .55 + sin(a) * .5, -uTime * (1.2 + aR.z * 1.1), cos(a * .8) * .5));
  vA = seen(p); vec4 q = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = vA > 0. ? clamp(uPx * (.035 + .045 * aR.y) / -q.z, 1.5, 22.) : 0.;
}`,
  gd = `${md} void main() {
  vec3 v = vec3(1.4, -17. - aR.y * 4., .5), p = around(position + v * uTime);
  vA = seen(p) * aR.z; gl_Position = projectionMatrix * viewMatrix * vec4(p + v * aR.x, 1.);
}`;
function _d({ low: e }) {
  let t = new S(),
    n = r(5),
    i = { value: new E() },
    a = { value: 700 },
    o = { value: new D() },
    s = (e, r, s, c, l) => {
      let u = e === fe ? 2 : 1,
        d = [],
        f = [];
      for (let e = 0; e < r; e++) {
        let e = [n() * pd, n() * pd, n() * pd],
          t = [n(), n(), n()];
        for (let n = 0; n < u; n++)
          d.push(...e),
            f.push(...(u > 1 ? [n * (0.02 + 0.022 * t[0]), t[1], n ? 0 : 0.35 + 0.65 * t[2]] : t));
      }
      let p = new et();
      p.setAttribute(`position`, new T(d, 3)), p.setAttribute(`aR`, new T(f, 3));
      let m = { value: 0 },
        h = new e(
          p,
          new lt({
            transparent: !0,
            depthWrite: !1,
            uniforms: { uTime: P.uTime, uA: m, uKeep: i, uPx: a, uC: o },
            vertexShader: s,
            fragmentShader: `uniform vec3 uC; varying float vA; void main() { gl_FragColor = vec4(uC, vA * ${c}${l ? ` * (1. - smoothstep(.15, .5, length(gl_PointCoord - .5)))` : ``}); 
#include <colorspace_fragment>
 }`,
          }),
        );
      return (
        (h.frustumCulled = !1),
        (h.renderOrder = 4),
        (h.visible = !1),
        t.add(h),
        (e) => {
          (m.value = e), (h.visible = e > 0.004);
        }
      );
    },
    c = s(bt, e ? 1700 : 4200, hd, 0.9, !0),
    l = s(fe, e ? 1500 : 3400, gd, 0.5);
  return {
    group: t,
    update([e, t], n, [r, a], s) {
      c(Math.min(1, e * 2)),
        l(Math.min(1, t * 1.6)),
        i.value.set(r + 0.3, s, a + 0.3),
        o.value.set(`#e8eef6`).multiplyScalar(0.3 + 0.7 * n);
    },
    setPixels(e) {
      a.value = e;
    },
  };
}
var vd = {
    "darulaman-tower": () => v(() => import(`./darulaman-tower-5KXNqaF5.js`), []),
    villa: () => v(() => import(`./villa-oTqeWzQv.js`), []),
  },
  yd = `kabul-plaza-12`,
  bd = -0.6,
  H = 0.69,
  xd = (e) => (1 - Math.cos(Math.PI * e)) / 2,
  Sd = () => new Promise((e) => setTimeout(e)),
  Cd = (e, t, n, r) => t + (e - t) * Math.exp(-n * r),
  wd = (e, t) => {
    let n = (t - e) % (Math.PI * 2);
    return n > Math.PI && (n -= Math.PI * 2), n < -Math.PI && (n += Math.PI * 2), e + n;
  },
  Td = (e, t, n, r, i, a) => ({
    x: e,
    y: t,
    z: n,
    yaw: Math.atan2(e - r, n - a),
    pitch: Math.atan2(i - t, Math.hypot(r - e, a - n)),
  }),
  Ed = (e, t) => {
    let n = e.length - 1,
      r = c(t) * n,
      i = Math.min(n - 1, Math.floor(r)),
      a = r - i,
      o = (t) => e[c(t, 0, n)],
      s = {};
    for (let e of [`x`, `y`, `z`, `yaw`, `pitch`, `fov`]) {
      let [t, n, r, c] = [-1, 0, 1, 2].map((t) => o(i + t)[e]);
      s[e] =
        0.5 *
        (2 * n + (r - t) * a + (2 * t - 5 * n + 4 * r - c) * a * a + (3 * n - t - 3 * r + c) * a * a * a);
    }
    return s;
  };
async function ef({ gl: e, scene: t, camera: r, low: a, reduced: u, side: d, notify: m, edit: g }) {
  (e.debug.checkShaderErrors = !1),
    (e.toneMapping = 4),
    (e.shadowMap.autoUpdate = !1),
    (r.near = 0.12),
    (r.far = 4200),
    (r.rotation.order = `YXZ`);
  let v = sd(t),
    y = v.sun;
  y.shadow.mapSize.setScalar(a ? 1536 : 3072);
  let [re, ae, ce] = await cn(),
    le = cc(re, a);
  t.add(le), await Sd();
  let w = await nu({ low: a });
  t.add(w.group), await Sd();
  let fe = _d({ low: a });
  t.add(fe.group);
  let pe = {},
    he = (e, n) => {
      let r = ys(e, n);
      return (r.group.visible = !1), t.add(r.group), r;
    },
    ge = null,
    T = null,
    _e = (e) =>
      g || [
        ...new Set(
          Object.keys(s[e].edits?.look ?? {})
            .filter(hn)
            .map(pn),
        ),
      ],
    ve = async (e) => {
      let t = he(e);
      return (t.half = t.own.half), await ar(ir(t.group)), t;
    },
    xe = (e, t) =>
      n(pe, e, async () => {
        if (s[e].project) return ve(await uu(s[e], g));
        let n = ge ? _e(e) : [],
          r = s[e].edits?.look,
          i = ge
            ? await sn(`building`, {
                model: e === yd ? void 0 : (await vd[e]()).default,
                lines: e === `villa`,
                cut: n,
              })
            : ae;
        return Object.assign(he({ ...i, look: r }, t), { cut: n });
      });
  async function Ce(e) {
    let n = xe(e),
      r = await n,
      i = _e(e);
    if (s[e].project) return r;
    if (pe[e] !== n) return Ce(e);
    if (r.cut === !0 || (i !== !0 && i.every((e) => r.cut.includes(e))))
      return r.dress(s[e].edits?.look ?? {}), r;
    delete pe[e];
    let a = await xe(e, r.u).catch((t) => {
      throw ((pe[e] = n), t);
    });
    return (
      await ar(ir(a.group)),
      (a.half = r.half),
      (a.sheet = r.sheet),
      bn?.b === r && (bn.b = a),
      ge === r && (ge = a),
      T === r && ((a.group.visible = r.group.visible), (T = a)),
      t.remove(r.group),
      r.group.traverse((e) => {
        e.geometry?.dispose(), e.material?.dispose();
      }),
      a
    );
  }
  let Ee = (e) => {
      e.sheet?.then(
        (e) => {
          t.remove(e.group),
            e.group.traverse((e) => {
              e.geometry?.dispose(), e.material?.dispose();
            });
        },
        () => {},
      ),
        t.remove(e.group),
        e.group.traverse((e) => {
          e.geometry?.dispose(), e.material?.dispose();
        }),
        e.own.maps.forEach((e) => e.dispose());
    },
    et = (e, t) => uu({ project: { ...e, look: {}, doors: [] }, file: t });
  async function tt(e) {
    let { project: t, quick: n } = s[e];
    if (g || !n || (await Promise.race([pe[e], Sd()]))) return Ce(e);
    let r = fetch(n).then((e) => {
        if (!e.ok) throw Error(`quick ${e.status}`);
        return e.arrayBuffer();
      }),
      i = r.then(async (n) => Object.assign(await ve(await et(t, new Uint8Array(n))), { quick: e })),
      a = Promise.race([r, new Promise((e) => setTimeout(e, 1200))])
        .catch(() => {})
        .then(() => Ce(e)),
      o = await Promise.any([i, a]).catch(() => a);
    return (
      i.then((e) => {
        e !== o && Ee(e);
      }, console.warn),
      o
    );
  }
  async function nt() {
    let e = T.quick;
    if (!e) return T;
    let t = await Ce(e),
      n = T;
    return (
      n.quick === e &&
        ((n.group.visible = !1),
        (T = t),
        (t.group.visible = !0),
        Ee(n),
        m({ quick: !1 }),
        s[e].enter && t.own.ground().catch(() => {})),
      T
    );
  }
  let it = null,
    at = (e) => {
      let t = e.own && s[it?.slug]?.home(0),
        n = t ? [...x[t].shell, ...x[t].rooms.flatMap((e) => e.rects)] : [];
      return [
        Math.max(e.half[0], ...n.flatMap((e) => [-e[0], e[2]])) * st,
        Math.max(e.half[1], ...n.flatMap((e) => [-e[1], e[3]])) * st,
      ];
    },
    st = 1,
    ct = (e) => (e.project ? 1 : (e.edits?.size ?? 100) / 100),
    ut = (e, t) => {
      if (t && O.mode === `out`) for (let t of [`r`, `rTo`, `up`, `upTo`]) O.orbit[t] *= st / e;
      (st = e), le.scale.setScalar(1 / e), w.group.scale.setScalar(1 / e), (r.far = 4200 / Math.min(1, e));
    },
    dt = (e) => {
      let t = e.project ?? e.edits;
      (e.far ??= e.view[2]),
        (e.view[2] = e.project
          ? Math.max(
              25 + br() + Math.max(...T.half),
              (Math.hypot(...T.half) * 1.08) /
                (Math.tan(Math.PI / 9) * (innerWidth / innerHeight)) /
                (Tn() ? 1.12 : br() > 25 ? 1.5 : 2),
            )
          : e.far + 25 * (1 / st - 1)),
        pt(t?.land ? t : st === 1 ? null : { land: f({ w: _.max, d: _.max }) });
    },
    pt = (e) => {
      if (!e && !it) return;
      it = e ?? null;
      let t = e && at(T);
      le.userData.lot(e?.land, t, e?.paved), w.garden(e ? p(e, t) : null);
    };
  ge = await xe(yd);
  let mt = td({ y: ge.y, low: a, nodes: ce });
  t.add(mt.group), await Sd(), (T = ge), (ge.group.visible = !0);
  let gt = ru(x.plaza);
  t.add(gt.mesh);
  let [vt, yt] = [0, 1].map(() => {
      let e = new an(
        new ue(260, 260).rotateX(-Math.PI / 2),
        new ie({ color: `#0b1a2e`, transparent: !0, depthWrite: !1, toneMapped: !1, fog: !1 }),
      );
      return (e.renderOrder = 3), t.add(e), e;
    }),
    bt = (e, t, n) => {
      (e.visible = t > 0), (e.material.opacity = t), (e.position.y = n);
    },
    St = (function (e) {
      let t = new an(
        new ue(420, 420).rotateX(-Math.PI / 2),
        new lt({
          transparent: !0,
          depthWrite: !1,
          uniforms: { uC: { value: new D(e) } },
          vertexShader: `varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
          fragmentShader: `uniform vec3 uC; varying vec2 vP; float net(float s) { vec2 e = fwidth(vP / s), a = abs(fract(vP / s - .5) - .5) / e; return (1. - min(1., min(a.x, a.y))) * (1. - smoothstep(.15, .5, max(e.x, e.y))); }
      void main() { gl_FragColor = vec4(uC, max(net(1.) * .12, net(5.) * .34) * (1. - smoothstep(20., 120., length(vP)))); 
#include <colorspace_fragment>
 }`,
        }),
      );
      return (t.visible = !1), t;
    })(`#d8b06a`),
    wt = new D(`#10243d`);
  t.add(St);
  let Tt = ({
      geometry: {
        attributes: { position: e, aT: t },
        index: n,
        drawRange: { start: r, count: i },
      },
    }) => {
      if (i === 1 / 0) {
        if (n.count === e.count) return { position: e.array, aT: t.array };
        i = n.count;
      }
      let a = (e, t) => {
        let a = new Float32Array(i * t);
        for (let o = 0; o < i; o++) for (let i = 0; i < t; i++) a[o * t + i] = e[n.array[r + o] * t + i];
        return a;
      };
      return { position: a(e.array, 3), aT: a(t.array, 4) };
    },
    Et = (e, n) =>
      (e.sheet ??= (async () => {
        let r =
            e.lines ||
            (e.own || e.group.children.some((e) => !e.visible)
              ? await sn(`outline`, e.group.children.filter((e) => e.visible).map(Tt))
              : await sn(`lines`, n === yd ? {} : { model: (await vd[n]()).default })),
          i = dc({ ...e, lines: r }, `#f0d199`, 0.5);
        return (i.group.visible = !1), t.add(i.group), await ar(ir(i.group)), i;
      })().catch((t) => {
        throw ((e.sheet = null), t);
      })),
    en = (e) => {
      (St.visible = e),
        (le.visible = w.group.visible = mt.group.visible = fe.group.visible = v.dome.visible = !e),
        (t.background = e ? wt : null);
    },
    nn = new S();
  (nn.visible = !1), t.add(nn);
  for (let e = 0; e < 4; e++)
    nn.add(new an(new _t(1, 0.13, 0.13), new ie({ color: `#d8b06a`, toneMapped: !1, fog: !1 })));
  let rn = (e) => {
      let t = [
          ...e.shell,
          ...e.rooms.flatMap((e) => e.rects),
          ...(T.own ? [[-T.half[0], -T.half[1], ...T.half]] : []),
        ],
        n = Math.min(...t.map((e) => e[0])) - 0.35,
        r = Math.min(...t.map((e) => e[1])) - 0.35,
        i = Math.max(...t.map((e) => e[2])) + 0.35,
        a = Math.max(...t.map((e) => e[3])) + 0.35;
      nn.children.forEach((e, t) => {
        let o = t > 1,
          s = t % 2;
        (e.rotation.y = o ? Math.PI / 2 : 0),
          (e.scale.x = (o ? a - r : i - n) + 0.13),
          e.position.set(o ? (s ? i : n) : (n + i) / 2, 0, o ? (r + a) / 2 : s ? a : r);
      });
    },
    O = {
      view: `journey`,
      back: `journey`,
      away: 0,
      p: 0,
      target: 0,
      intro: +!!u,
      sp: 0,
      spTo: 0,
      mode: `out`,
      slug: yd,
      floor: 6,
      room: null,
      at: null,
      hour: 9.2,
      hourTo: 9.2,
      style: s[yd].style,
      sky: `clear`,
      wet: [0, 0],
      build: 1,
      lift: 0,
      liftTo: 0,
      liftWait: 0,
      flat: 0,
      homeY: 0,
      homeYTo: 0,
      gap: 0,
      inside: 0,
      inset: [0, 0],
      insetTo: [0, 0],
      roomy: 0,
      roomyTo: 0,
      orbit: { yaw: 0, pitch: 0, r: 60, yawTo: 0, pitchTo: 0, rTo: 60, up: null, upTo: null, idle: 0 },
      look: { yaw: 0, pitch: 0, yawTo: 0, pitchTo: 0 },
      walk: null,
      fly: null,
      arrive: null,
      glide: null,
      held: !1,
      drawn: !1,
      sheet: null,
      flying: !1,
      step: [0, 0],
      turn: 0,
      pace: [0, 0],
    },
    on = null,
    k = null,
    A = null,
    dn = null,
    mn = 0,
    j = { x: 0, y: 20, z: 50, yaw: 0, pitch: 0, fov: 45 },
    vn = ``,
    yn = 0,
    bn = null,
    xn = [0, 0, null],
    Sn = new Set(),
    Cn = new E(),
    wn = matchMedia(`(orientation: landscape)`),
    Tn = () => wn.matches,
    En = new ht(1, 1),
    er = new ye(),
    tr = { 0: 1, 1: 0, 2: 2 };
  async function nr(n, i) {
    let a = (n, a) => {
        let { fog: o } = t;
        i === En && (t.fog = null), e.setRenderTarget(i);
        try {
          return n.call(e, { traverse: (e) => a.forEach(e), traverseVisible() {} }, r, t);
        } finally {
          e.setRenderTarget(null), (t.fog = o);
        }
      },
      o = performance.now();
    for (let t of n) a(e.compile, [t]), performance.now() - o > 8 && (await Sd(), (o = performance.now()));
    n.length && (await a(e.compileAsync, n));
  }
  let rr = (e) => {
      let t = e.customDepthMaterial ?? er;
      return (t.side = tr[e.material.side]), Object.create(e, { material: { value: t } });
    },
    ir = (e) => {
      let t = [];
      return (
        e.traverse((e) => {
          e.material && t.push(e);
        }),
        t
      );
    },
    ar = (e) => Promise.all([nr(e, null), nr(e.filter((e) => e.castShadow).map(rr), En)]),
    or = [0, 1].map(() => new xt(a ? 128 : 256, { type: oe, generateMipmaps: !0, minFilter: se })),
    sr = new ot(0.1, 900, or[0]),
    M = {},
    cr = [],
    lr = (e) => (e && s[O.slug].project ? `${e}#${O.slug}` : e),
    ur = (e) =>
      e.split(`#`)[1] ??
      Object.keys(s).find((t) => !s[t].project && [0, 1, 2].some((n) => s[t].home(n) === e)),
    dr = async (e, t) => {
      for (let [n, r] of Object.entries(M))
        if (ur(n) === e) {
          let e = await r.catch(() => null);
          e && M[n] === r && (await e.repaint(t));
        }
      vn = ``;
    },
    fr = (r) => {
      let [i, o] = r.split(`#`),
        c = n(M, r, () =>
          ul(i, { inside: s[ur(r)][o ? `project` : `edits`]?.inside }).then(async (n) => {
            (n.group.visible = !1), n.style(b[O.style]), t.add(n.group);
            let r = ir(n.group);
            for (let t of n.textures) e.initTexture(t), await Sd();
            return await n.polish(e), await ar(r), await nr([...r, v.dome], or[0]), n;
          }),
        ),
        l = cr.indexOf(r);
      if ((l >= 0 && cr.splice(l, 1), cr.push(r), cr.length > (a ? 2 : 3))) {
        let e = cr.shift();
        M[e]?.then((e) => {
          t.remove(e.group), e.dispose();
        }),
          delete M[e];
      }
      return c;
    };
  function pr(e) {
    dn !== e &&
      ((dn = e),
      A && (A.group.visible = !1),
      (A = null),
      e &&
        fr(e)
          .then((t) => {
            dn === e && ((A = t), T.own && mr(), (t.group.visible = !0), (vn = ``), t.style(b[O.style]));
          })
          .catch((t) => {
            dn === e && (dn = null), m({ error: t });
          }));
  }
  function mr() {
    let e = T.half.join(),
      { inside: t } = s[O.slug].project;
    A.stage?.size !== e &&
      (A.stage && (A.group.remove(A.stage.group), A.stage.dispose()),
      (A.stage = Object.assign(dd(A.plan, T.half, T.own.wall), { size: e })),
      A.group.add(A.stage.group)),
      A.stage.dress(t, T.own.wall);
  }
  function hr(n, r) {
    let i = [dn, n.id, Math.round(r / 2), O.floor, O.style, O.sky].join();
    if (i === vn) return;
    vn = i;
    let [a, o, s, c] = n.rects[0],
      l = [(a + s) / 2, 1.35, (o + c) / 2];
    A.reflect(),
      or.reverse(),
      (sr.renderTarget = or[0]),
      sr.position.set(l[0], A.group.position.y + 1.35, l[2]);
    let u = [le, w.group, mt.group, T.group, nn, gt.mesh, vt, yt].filter((e) => e.visible);
    u.forEach((e) => {
      e.visible = !1;
    }),
      sr.update(e, t),
      u.forEach((e) => {
        e.visible = !0;
      }),
      A.reflect(or[0], [[a, 0, o], [s, A.plan.H, c], l]);
  }
  function gr({
    hour: n,
    build: i,
    open: o = null,
    lift: s = 0,
    homeY: l = 0,
    inside: u = 0,
    out: d = 1,
    grow: f = 1,
    flat: p = 0,
    ink: m = 0,
    wet: h = [0, 0],
    t: _,
  }) {
    let b = Math.max(...h);
    (v.wet = h),
      v.set(n, b),
      O.view !== `studio` && (t.fog.density = 95e-5 * st * (1 + 1.9 * b)),
      fe.update(h, v.day, T.half ?? [0, 0], T.y.at(-1));
    let x = P.uLamp.value,
      ee = T.y.at(-1) > 25,
      te = T.own,
      ne = A && te ? A.plan.H + ud + ld : 0,
      re = A && o !== null && !(g && O.mode === `out` && !O.fly) && (te ? O.gap > 0.05 : T.level(i) > o + 3);
    (P.uGrow.value = f),
      (T.group.visible = i > 0),
      (T.u.uB.value = i),
      T.u.uCam.value.copy(r.position),
      (T.u.uOpen.value = re && !te ? o : -1),
      (T.u.uLift.value = s),
      (T.u.uFlat.value = p),
      te && te.u.uGap.value.set(l - ud + 0.01, l - ud + 0.01 + O.gap),
      A &&
        ((A.group.scale.y = te ? c(O.gap / ne, 0.001, 1) : 1),
        A.stage && (A.stage.roof.visible = s < 0.01),
        (A.group.visible = re),
        (A.group.position.y = l),
        A.lift(s > 0.995 ? 0 : s * s * 42),
        A.open(s > 0.995),
        A.flat(p),
        A.light(Math.max(0.012, v.day * (1 - 0.3 * b)), Math.max(0.2, x)));
    let ie = u > 0.5 ? 17 : ee ? 52 : 30,
      ae = y.shadow.camera,
      oe = ae.right !== ie;
    oe &&
      ((ae.left = ae.bottom = -ie),
      (ae.right = ae.top = ie),
      ([ae.near, ae.far] = u > 0.5 ? [118, 182] : [1, 330]),
      ae.updateProjectionMatrix(),
      (y.shadow.normalBias = u > 0.5 ? 0.02 : 0.05),
      (y.shadow.bias = u > 0.5 ? -1e-4 : -3e-4)),
      y.target.position.set(0, u > 0.5 ? l + 2 : ee ? 15 : 6, 0),
      y.position.copy(v.dir).multiplyScalar(150).add(y.target.position),
      k &&
        u > 0.5 &&
        ((y.target.position.x = Math.round(O.at[0] / 4) * 4),
        (y.target.position.z = Math.round(O.at[1] / 4) * 4),
        y.position.add(Cn.set(y.target.position.x, 0, y.target.position.z))),
      k && (y.intensity *= 1 - x);
    let S = k ? y.target.position.x * 1e3 + y.target.position.z : A,
      se = u > 0.99 && Math.abs(n - xn[0]) < 0.001 && Math.abs(l - xn[1]) < 0.001 && S === xn[2];
    (xn = [n, l, S]),
      (oe || yn % (se ? 40 : a ? 3 : 2) == 0) && (e.shadowMap.needsUpdate = !0),
      (e.toneMappingExposure = 0.92 + u * 0.12),
      O.view !== `studio` &&
        (mt.update({ level: T.level(i), out: d, t: _ }),
        w.update({ t: _, lamp: x, day: v.day, fair: v.wet[0] + v.wet[1] < 0.3, done: +(f > 0.9) })),
      bt(vt, m, l - 0.02),
      bt(yt, A ? c((p - 0.985) / 0.015) : m, A ? l + 0.06 : T.y.at(-1) + 9);
  }
  let _r = {
    journey(t, n) {
      let r = A || O.p > H ? O.target : Math.min(O.target, H);
      (O.p = u || Math.abs(r - O.p) < 1e-5 ? r : Cd(O.p, r, 6.5, n)),
        (O.intro = Math.min(1, O.intro + n / 3.6));
      let i = te(O.p);
      return (
        pr(i.home ? `plaza` : null),
        Object.assign(j, i),
        Tn() || (j.fov = Math.min(74, i.fov * (i.inside > 0.5 ? 1.16 : 1.42 + 0.3 * o(O.p, 0.885, 0.93)))),
        (gt.mesh.visible = i.line > 0 || i.flat > 0.01),
        (gt.u.uDraw.value = i.flat > 0 ? 1 : Math.max(i.draw, ee(c(O.intro)))),
        (gt.u.uA.value = i.flat > 0 ? i.flat * (1 - o(O.p, 0.985, 0.998)) : i.line),
        (gt.mesh.position.y = i.flat > 0 ? ge.y[6] + 0.4 : 0.05),
        gt.mesh.geometry.setDrawRange(0, i.flat > 0 ? gt.walls : 1 / 0),
        A && i.inside > 0.6 && (O.room = `a-salon`),
        {
          ...i,
          open: i.home ? 6 : null,
          homeY: ge.y[6] + 0.312,
          off: [
            Tn() ? -0.16 * i.side * d : 0,
            (Tn() ? 0 : -0.13 * i.side) - O.away / e.domElement.clientHeight,
          ],
          t,
        }
      );
    },
    studio(e, t) {
      O.sp = u ? O.spTo : Cd(O.sp, O.spTo, 6.5, t);
      let n = O.sp,
        r = -0.9 + n * 0.72,
        i = Tn() ? 61 * Math.max(1, (1.7 * innerHeight) / innerWidth) : 106,
        a = 0.2 + 0.62 * (1 - ee(o(n, 0.06, 0.34)));
      return (
        (bn.plan.u.uDraw.value = o(n, 0, 0.14)),
        (bn.plan.u.uA.value = 1 - o(n, 0.2, 0.36)),
        (bn.draw.u.uDraw.value = ee(o(n, 0.08, 0.32))),
        Object.assign(j, {
          x: Math.sin(r) * Math.cos(a) * i,
          y: 4.4 + Math.sin(a) * i,
          z: Math.cos(r) * Math.cos(a) * i,
          yaw: r,
          pitch: -a,
          fov: 32,
        }),
        {
          hour: 9.4,
          build: o(n, 0.37, 0.6) * 0.5 + o(n, 0.7, 0.94) * 0.5,
          off: Tn() ? [-0.215 * d, 0] : [0, -0.155],
          t: e,
        }
      );
    },
    viewer(e, t) {
      let n = O.orbit,
        r = O.look,
        i = O.sheet,
        a = i && St.visible;
      (O.build = a ? 0 : Math.min(1, O.build + t / 2.1)),
        i &&
          ((i.u.uDraw.value = u ? 1 : Math.min(1, i.u.uDraw.value + t / 2.4)),
          !a && O.build === 1 && ((i.group.visible = !1), (O.sheet = null))),
        (O.hour = Cd(O.hour, O.hourTo, 5, t)),
        (O.wet = O.wet.map((e, n) => {
          let r = fd[O.sky][n];
          return u || Math.abs(r - e) < 0.01 ? r : Cd(e, r, 1.1, t);
        })),
        (O.homeY = Cd(O.homeY, O.homeYTo, k ? 10 : 4.5, t)),
        (O.flat = Math.max(0, O.flat - t / 0.7)),
        O.liftWait > 0
          ? (O.liftWait -= t)
          : (O.lift =
              O.liftTo > O.lift ? Math.min(O.liftTo, O.lift + t / 1.5) : Math.max(O.liftTo, O.lift - t)),
        (n.idle += t),
        n.idle > 0 && !O.fly && !u && !g && (n.yawTo += t * 0.05);
      for (let [e, r] of [
        [`yaw`, `yawTo`],
        [`pitch`, `pitchTo`],
        [`r`, `rTo`],
        [`up`, `upTo`],
      ])
        n[e] = Cd(n[e], n[r], 7, t);
      (O.pace = O.pace.map((e, n) => Cd(e, O.step[n], 8, t))), Math.hypot(...O.pace) > 0.02 && vi(t);
      let o = O.held ? 0 : t;
      if (O.walk && o) {
        let e = O.walk;
        e.s = Math.min(
          e.L,
          e.s + o * e.v * c(e.s / 0.8 + 0.25, 0.25, 1) * c((e.L - e.s) / 0.9 + 0.12, 0.12, 1),
        );
        let t = e.s / e.L,
          n = e.curve.getPointAt(t),
          i = e.curve.getTangentAt(Math.min(1, t + 0.02)),
          a = ri(e.end),
          s = t > 0.76;
        (O.at = [n.x, n.z]),
          (r.yawTo = wd(r.yaw, s ? a.yaw : Math.atan2(-i.x, -i.z))),
          (r.pitchTo = s ? a.pitch : -0.05),
          t >= 0.999 && ((O.walk = null), (O.arrive = e.end));
      }
      if (O.arrive && O.mode === `in` && A && O.at && !O.fly && !O.walk) {
        let e = O.arrive,
          t = ln(e, (t, n) => A.stand(t, n) && A.plan.roomAt(t, n) === e);
        (O.arrive = null), u || (O.glide = { ...ri(e), go: t, t: 0, d: t.still ? 5 : 7 });
      }
      if (O.glide) {
        let e = O.glide;
        e.t = Math.min(1, e.t + o / e.d);
        let [t, n, i] = e.go(ee(e.t));
        (O.at = [t, n]),
          o && ((r.yawTo = wd(r.yaw, e.yaw + i)), (r.pitchTo = e.pitch)),
          e.t >= 1 && (O.glide = null);
      }
      let s = O.walk || O.glide ? 3.6 : 11;
      (r.yaw = Cd(r.yaw, r.yawTo, s, t)), (r.pitch = Cd(r.pitch, r.pitchTo, s, t));
      let l = O.mode === `in` && O.at ? ti() : Er();
      if (O.fly) {
        let e = O.fly,
          n = e.list.length - 1;
        (e.t += t / e.d),
          (e.list[n] = { ...l, yaw: wd(e.list[n - 1].yaw, l.yaw) }),
          Object.assign(j, Ed(e.list, (e.round ? xd : ee)(c(e.t)))),
          e.round && (P.uEye.value = [j.x, j.z, 15 * c((16 - j.y) / 4)]),
          e.t >= 1 && (O.fly = null);
      } else Object.assign(j, l);
      ui(t),
        !!O.fly?.round !== O.flying && m({ flying: (O.flying = !!O.fly?.round) }),
        !Tn() && O.mode === `in` && (j.fov = Math.min(80, j.fov * 1.22)),
        (O.inside = k
          ? 1
          : Cd(
              O.inside,
              A && Math.abs(j.y - O.homeY - 1.6) < 1.8 && Math.abs(j.x) < 11 && Math.abs(j.z) < 11 ? 1 : 0,
              5,
              t,
            )),
        (nn.visible = !g && O.floor !== null && O.mode === `out` && wr() < 0.35 && O.build > 0.98 && !O.fly),
        (nn.position.y = O.homeY - 0.3),
        (O.inset = O.inset.map((e, n) => Cd(e, O.insetTo[n], 6, t)));
      {
        let e = O.mode === `in` ? O.roomyTo : 0;
        O.roomy = u ? e : Cd(O.roomy, e, 3, t);
      }
      if (T.own) {
        let e = A && A.plan.H + 0.3 + 0.32,
          n = br() + 3 - O.homeY,
          r = A
            ? O.mode === `out`
              ? !O.fly?.round && O.fly?.t < 0.55
                ? e
                : 0
              : O.mode === `in` && O.fly
                ? Math.max(O.gap, e)
                : n
            : 0;
        O.gap = u || Math.abs(r - O.gap) < 0.01 ? r : Cd(O.gap, r, 3.4, t);
      }
      return {
        hour: O.hour,
        build: ee(O.build),
        open: O.floor,
        lift: ee(O.lift),
        homeY: O.homeY,
        inside: O.inside,
        flat: O.flat,
        off: O.inset,
        wet: O.wet,
        t: e,
      };
    },
  };
  function vr(e) {
    if (O.view === e || (e === `studio` && !bn)) return;
    (O.view = e), (O.roomy = 0);
    let n = e === `studio`;
    O.sheet && (O.sheet.group.visible = !1),
      (O.drawn = !1),
      (O.sheet = null),
      (St.visible = !1),
      (le.visible = w.group.visible = mt.group.visible = fe.group.visible = v.dome.visible = !n),
      (t.background = n ? bn.color : null),
      (t.fog.density = n ? 0 : 95e-5),
      bn && (bn.group.visible = n),
      (gt.mesh.visible = nn.visible = !1),
      (O.liftWait = O.lift = O.flat = 0),
      e !== `viewer` &&
        ((T.group.visible = !1),
        T.quick && Ee(T),
        (T = n ? bn.b : ge),
        (T.group.visible = !0),
        pr(null),
        ut(1),
        pt(null));
  }
  let yr = (e, t) => {
      if (u) {
        (O.fly = null), (O.liftWait = 0), (O.lift = O.liftTo);
        return;
      }
      let n = j.yaw;
      for (let t of e) (t.yaw = wd(n, t.yaw)), (n = t.yaw);
      O.fly = { list: [{ ...j }, ...e], t: 0, d: t };
    },
    br = () => T.y.at(-1),
    xr = () => br() * (br() > 25 ? 0.46 : 0.36),
    Sr = () => (Tn() ? 1.12 : br() > 25 ? 1.5 : 2),
    Cr = ({ yaw: e, pitch: t }, [n, r] = T.half ?? [0, 0]) =>
      Math.min((n + 3) / Math.abs(Math.sin(e)), (r + 3) / Math.abs(Math.cos(e))) / Math.cos(t),
    wr = () => {
      let e = O.orbit,
        t = s[O.slug].view[2],
        n = Cr({ yaw: e.yawTo, pitch: e.pitchTo }) / Sr();
      return c(((t - e.rTo) / (t - n)) * 1.5);
    },
    Tr = (e) => {
      let t = wr(),
        n = xr();
      return c(e, n + (1.8 - n) * t, n + (br() - n) * t);
    },
    Er = () => {
      let e = O.orbit,
        t = O.mode === `above`;
      if (!t && e.pitch < 0) {
        let t = ee(c(e.pitch / bd)),
          n = (e, n) => e + (n - e) * t,
          r = Cr({ yaw: e.yaw, pitch: 0 }),
          i = Math.max(...T.half),
          a = Math.max(r, (i + br() * 0.62) * (Tn() ? 1 : 1.7) * (e.r / s[O.slug].view[2])),
          o = Math.atan2(br(), Math.max(3, a - i * 0.7)),
          l = n(Math.max(e.r * Sr(), r), a);
        return (
          (P.uEye.value = [Math.sin(e.yaw) * l, Math.cos(e.yaw) * l, (Tn() ? 11 : 21) * t]),
          {
            x: Math.sin(e.yaw) * l,
            y: n(e.up, 1.7),
            z: Math.cos(e.yaw) * l,
            yaw: e.yaw,
            pitch: o * 0.5 * t,
            fov: n(40, c(de.radToDeg(o) + 14, 40, 72)),
          }
        );
      }
      let n = t ? e.r * (Tn() ? 1 : 1.75) : Math.max(e.r * Sr(), Cr(e)),
        r = Math.sin(e.yaw) * Math.cos(e.pitch) * n,
        i = Math.max(1.6, (t ? O.homeY + 0.5 : e.up) + Math.sin(e.pitch) * n),
        a = Math.cos(e.yaw) * Math.cos(e.pitch) * n;
      return (
        (P.uEye.value = [r, a, 10 * c((16 - i) / 4)]),
        { x: r, y: i, z: a, yaw: e.yaw, pitch: -e.pitch, fov: 40 }
      );
    },
    ei = () => {
      let e = s[O.slug];
      return ((e?.project ?? e?.edits)?.eye ?? h.usual) / 100;
    },
    ti = () => ({ x: O.at[0], y: O.homeY + ei(), z: O.at[1], yaw: O.look.yaw, pitch: O.look.pitch, fov: 62 }),
    ni = (e) => {
      let t = Math.tan(de.degToRad(e / 2));
      return 2 * de.radToDeg(Math.atan(t * (1 + O.roomy * c(1.45 / (t * r.aspect) - 1, 0, 0.22))));
    },
    ri = (e) => Td(e.eye[0], ei(), e.eye[1], e.look[0], 1.2, e.look[1]),
    ii = (e) => A.plan.rooms.find((t) => t.id === e),
    ai = (e) => {
      let { yaw: t, pitch: n } = ri(e);
      (O.at = [...e.eye]),
        (O.look = { yaw: t, pitch: n, yawTo: t, pitchTo: n }),
        (O.glide = null),
        (O.arrive = e.id ? e : null);
    },
    oi = () =>
      A.plan.skins
        .filter((e) => e.dir === `x` && e.side < 0)
        .flatMap((e) => e.windows.map(([t, n]) => ({ x: (t + n) / 2, z: e.at, w: n - t })))
        .filter((e) => A.plan.roomAt(e.x, e.z - 0.4)?.id === A.plan.start)
        .sort((e, t) => t.w - e.w)[0] ?? { x: 0, z: 8 },
    si = wo(
      new C({ color: `#c3d6dc`, roughness: 0.06, transparent: !0, opacity: 0.16, side: 2, depthWrite: !1 }),
      { uSwing: P.uSwing },
      {
        common: cs,
        beginnormal_vertex: `vec3 swung = position; swing(swung, objectNormal);`,
        begin_vertex: `transformed = swung;`,
      },
    ),
    ci = (e, t) => {
      (e.own.u.uIn.value = +t),
        e.group.children.forEach((e) => {
          let n = e.userData,
            { uGraze: r } = e.material.userData.mine ?? {};
          r && (r.value = t ? 0 : +!/^rail|led/.test(n.worn?.name ?? e.name)),
            t && !n.solid && /^glass/.test(n.worn?.name ?? e.name)
              ? ((n.solid = e.material), (e.material = si), (e.castShadow = !1))
              : !t && n.solid && ((e.material = n.solid), (e.castShadow = !0), (n.solid = null));
        });
    },
    li = new Map();
  function ui(e) {
    let { doors: t = [], chosen: n } = k?.b.own ?? {},
      { x: r, z: i, yaw: a } = j,
      o = (e, t) => {
        let n = r - e.at[0],
          o = i - e.at[1],
          s = Math.abs(n * e.along[0] + o * e.along[1]),
          c = Math.hypot(Math.max(0, s - Math.max(0, e.wide / 2 - 0.5)), n * e.along[1] - o * e.along[0]),
          l = (O.fly ? 1.9 : 1) * t;
        return (
          O.homeY < e.top &&
          O.homeY + 1 > e.y &&
          s < e.wide / 2 + 0.4 * t &&
          c < l &&
          (c < 0.7 || t > 1 || n * Math.sin(a) + o * Math.cos(a) > 0.3 * c)
        );
      };
    t.forEach((e, t) => {
      li.size < 6 &&
        !li.has(t) &&
        (t === n || o(e, 1)) &&
        li.set(t, {
          d: e,
          a: 0,
          to: (r - e.at[0]) * e.along[1] - (i - e.at[1]) * e.along[0] > 0 ? -1.5 : 1.5,
        });
    });
    let s = 0;
    for (let [r, i] of li) {
      let a = t[r] === i.d && (r === n || o(i.d, 1.35)) ? i.to : 0;
      (i.a = u || Math.abs(a - i.a) < 0.004 ? a : Cd(i.a, a, a ? 9 : 5, e)),
        !k || (!a && !i.a) ? li.delete(r) : P.uSwing.value[s++].set(r + 1, ...i.d.hinge, i.a);
    }
    for (; s < 6; ) P.uSwing.value[s++].x = 0;
  }
  let di = (t, n) => {
      let { clientWidth: i, clientHeight: a } = e.domElement,
        o = new ne();
      o.setFromCamera(new rt((t / i) * 2 - 1, 1 - (n / a) * 2), r);
      let s = (e) => e.object.geometry.attributes.aD?.array[e.face.a] ?? 0,
        c = o.intersectObjects(T.group.children.filter((e) => e.visible));
      return { ray: o, door: s, hits: c, hit: c.find((e) => !(Math.abs(li.get(s(e) - 1)?.a ?? 0) > 0.7)) };
    },
    fi = () => {
      k && ci(k.b, !1), (k = null), (O.at = null), (O.inside = 0);
    };
  async function pi(e) {
    let t = await e.own.ground(),
      { turn: n, height: r } = s[O.slug].project;
    if (!t) return null;
    if (((t.hung &&= (mi(e, t.hung), null)), !t.lit)) {
      let { data: r, size: i, cell: a, at: o } = t.day,
        s = new tn(r, ...i);
      Object.assign(s, { format: Se, magFilter: me, minFilter: me, unpackAlignment: 1, needsUpdate: !0 }),
        e.own.maps.push(s),
        (t.lit = !0),
        (t.day = null);
      let { u: c } = e.own,
        [l, u] = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ][n];
      (c.uDay.value = s),
        c.uDaySize.value.set(...i),
        c.uDayAt.value.set(...o, a),
        c.uDayTurn.value.set(l, -u, u, l);
    }
    let a = (e, r, a, o, s) => fc(t, ...i(e, r, 4 - n), a, o, s);
    return {
      b: e,
      foot: a,
      close: (e, t, n, r) => {
        for (let i = 0; i <= 1; i += 0.1)
          for (let o = 0; o < 16; o++) {
            let s = [e + i * Math.cos((o * Math.PI) / 8), t + i * Math.sin((o * Math.PI) / 8)],
              c = a(...s, n, 0.5, r);
            if (c) return { p: s, ...c };
          }
        return null;
      },
      height: r,
      turn: n,
      levels: t.levels,
      faces: t.faces,
      spots: () => s[O.slug].enter ?? [],
    };
  }
  let mi = (e, { doors: t, tags: n }) => {
    e.own.doors = t;
    let r = {};
    for (let {
      geometry: t,
      userData: { part: i },
    } of e.group.children) {
      let e = n[i],
        { aD: a } = t.attributes;
      a
        ? (e ? a.array.set(e) : a.array.fill(0), (a.needsUpdate = !0))
        : e && t.setAttribute(`aD`, (r[i] ??= new Ct(e, 1)));
    }
  };
  async function hi(e, t) {
    let n = await e.own.redoor(t),
      r = n && (await e.own.ground());
    if (!r) return;
    mi(e, n.hung), Object.assign(r, n);
    let i = k?.b === e && k.close(...O.at, O.homeYTo);
    i && ((O.at = i.p), (O.homeYTo = i.y), (k.home = i.home));
  }
  let gi = (e, { y: t, home: n }) => {
    (O.at = e), (O.homeYTo = t), (k.home = n);
    let r = k.spots(),
      i = r.reduce(
        (e, n, i) => (Math.abs(n[1] * k.height - t) < Math.abs(r[e][1] * k.height - t) ? i : e),
        0,
      );
    i !== O.spot && m({ spot: (O.spot = i) });
  };
  async function _i(e, t) {
    let n = T,
      r = Promise.all([pi(n), new Promise((e) => setTimeout(e, 240))]);
    m({ veil: !0 });
    try {
      let [a] = await r,
        o = a?.spots()[e],
        s =
          o &&
          ((t && a.close(...t.eye, o[1] * a.height)) ||
            a.close(...i(o[2] * a.height, o[3] * a.height, a.turn), o[1] * a.height));
      if (O.mode !== `in` || T !== n || O.view !== `viewer`) return;
      if (!s) {
        (O.mode = `out`), m({ mode: `out` });
        return;
      }
      let c = t?.yaw ?? (a.faces[o] ?? o[4]) + (a.turn * Math.PI) / 2;
      (k = a),
        (O.spot = e),
        (O.fly = null),
        (O.at = s.p),
        (O.homeY = O.homeYTo = s.y),
        (k.home = s.home),
        (O.look = { yaw: c, pitch: -0.05, yawTo: c, pitchTo: -0.05 }),
        ci(n, !0),
        m({ spot: e });
    } finally {
      m({ veil: !1 });
    }
  }
  function vi(e) {
    let [t, n] = O.pace;
    if (O.mode !== `in`) {
      if (O.fly) return;
      Math.abs(t) > 0.02 && N.zoom(Math.exp(-t * e * 0.9)),
        (O.orbit.yawTo += n * e * 0.7),
        (O.orbit.idle = Math.min(O.orbit.idle, -5));
      return;
    }
    if (!(A || k) || !O.at || O.fly) return;
    (O.walk = O.glide = O.arrive = null), (O.look.yawTo -= n * O.turn * e * 0.8);
    let r = O.look.yaw,
      i = (1.9 * e) / Math.max(1, Math.hypot(t, n)),
      a = (Math.cos(r) * n - Math.sin(r) * t) * i,
      o = (-Math.sin(r) * n - Math.cos(r) * t) * i,
      [s, c] = O.at;
    if (k) {
      for (let e of [
        [s + a, c + o],
        [s + a, c],
        [s, c + o],
      ]) {
        let t = k.foot(...e, O.homeYTo);
        if (t) {
          gi(e, t);
          return;
        }
      }
      return;
    }
    let l = A.stand(s, c) ? A.stand : (e, t) => !!A.plan.roomAt(e, t),
      u = [
        [s + a, c + o],
        [s + a, c],
        [s, c + o],
      ].find((e) => l(...e));
    if (!u) return;
    O.at = u;
    let d = A.plan.roomAt(...u);
    d && d.id !== O.room && ((O.room = d.id), m({ room: d.id }));
  }
  let N = {
      step(e, t, n = 0) {
        (O.step = [e, t]), (e || t) && (O.turn = n);
      },
      hold(e) {
        O.held = e;
      },
      get arrived() {
        return O.walk
          ? (0.35 * O.walk.s) / O.walk.L
          : O.fly
            ? 0
            : O.arrive
              ? 0.35
              : O.glide
                ? 0.35 + 0.65 * O.glide.t
                : 1;
      },
      journey(e) {
        (O.target = e), O.view !== `viewer` && vr(`journey`), e > 0.2 && fr(`plaza`).catch(() => {});
      },
      async studio(e) {
        if (((O.spTo = e), !bn)) {
          bn = { loading: !0 };
          let e = await xe(`villa`),
            n = new D(`#efe9de`),
            r = new S(),
            i = dc(e),
            a = ru(x.villa0),
            o = new an(new ue(400, 400).rotateX(-Math.PI / 2), new Te({ color: `#17314f`, opacity: 0.26 }));
          (o.receiveShadow = !0),
            (o.position.y = 0.01),
            a.u.uC.value.set(`#9a6a1f`),
            (a.mesh.position.y = 0.04),
            (a.mesh.material.depthTest = !1),
            r.add(o, a.mesh, i.group),
            (r.visible = !1),
            t.add(r),
            await ar([...ir(r), ...ir(e.group)]),
            (bn = { b: await xe(`villa`), color: n, group: r, draw: i, plan: a });
        }
        !bn.loading && O.view !== `viewer` && vr(`studio`);
      },
      level: (e) => c(Math.floor(ge.level(te(e).build) + 0.65), 0, ge.floors),
      async open(e, { seamless: t, room: n, floor: r, hour: i = 9.2, sky: a = `clear` } = {}) {
        let o = !!n && !t,
          c = ++mn,
          l = await tt(e),
          d = s[e],
          f = te(O.p);
        if (c !== mn) {
          l.quick && Ee(l);
          return;
        }
        if (!l.half) {
          let e = new we().setFromObject(l.group);
          l.half = [Math.max(-e.min.x, e.max.x), Math.max(-e.min.z, e.max.z)];
        }
        O.view !== `viewer` && (O.back = O.view),
          fi(),
          vr(`viewer`),
          N.style(d.style ?? 0),
          (T.group.visible = !1),
          T.quick && Ee(T),
          (T = l),
          (l.group.visible = !0),
          (O.slug = e),
          ut(ct(d)),
          dt(d);
        let [p, h, g] = d.view;
        for (let [t, n] of Object.entries(pe))
          t !== e && s[t].project && (delete pe[t], n.then(Ee, () => {}));
        Object.assign(O, {
          slug: e,
          sky: a,
          wet: [...fd[a]],
          room: o ? n : null,
          at: null,
          walk: null,
          fly: null,
          arrive: null,
          glide: null,
          held: !1,
          inside: +!!o,
          hour: i,
          hourTo: i,
          inset: [...O.insetTo],
          mode: t ? `above` : o ? `in` : `out`,
          gap: 0,
          build: t || o || u ? 1 : 0,
          lift: +!!t,
          liftTo: +!!t,
          flat: t ? f.flat : 0,
        }),
          Object.assign(
            O.orbit,
            t
              ? { yaw: 0, pitch: 1.5, r: 36, yawTo: 0.42, pitchTo: 0.98, rTo: 36, idle: -6 }
              : { yaw: p - 0.5, pitch: h + 0.12, r: g * 1.12, yawTo: p, pitchTo: h, rTo: g, idle: 0 },
          ),
          (O.orbit.up = O.orbit.upTo = xr()),
          (O.spot = Math.max(0, d.enter?.findIndex((e) => e[0] === r) ?? 0)),
          m({ slug: e, mode: O.mode, room: null, spot: O.spot, hour: i, sky: a, quick: !!l.quick }),
          l.quick
            ? nt().catch((e) => {
                console.warn(e), m({ quick: !1 });
              })
            : d.enter && l.own.ground().catch(() => {}),
          await N.floor(r ?? d.start, !0);
      },
      close() {
        mn++, on?.(), fi(), (O.step = [0, 0]), (O.glide = O.arrive = null), vr(O.back), N.style(s[yd].style);
      },
      async adopt() {
        for (let e of Object.keys(s)) {
          let { edits: t } = s[e];
          t &&
            (O.view === `viewer` && O.slug === e
              ? (N.style(t.style), ut(ct(s[e]), !0), dt(s[e]))
              : O.view !== `viewer` && e === yd && N.style(t.style),
            pe[e] && Object.keys(t.look).length && (await Ce(e)),
            Object.keys(t.inside).length && (await dr(e, t.inside)));
        }
      },
      edit(e, t) {
        return (
          t && (N.file = t),
          (N.next = e),
          (N.busy ??= (async () => {
            for (; N.next; ) {
              let e = N.next,
                t = N.file,
                n = !s[e.slug].project,
                { view: r } = s[e.slug],
                i = s[e.slug].project ?? s[e.slug].edits ?? {},
                a = (...t) => t.some((t) => JSON.stringify(e[t]) !== JSON.stringify(i[t]));
              N.next = N.file = null;
              let o = !n && (t || a(`height`, `turn`, `floors`));
              if ((l(e, t ?? s[e.slug].file), O.slug !== e.slug || O.view !== `viewer`)) continue;
              let u = s[e.slug];
              if (((u.view = r), o)) {
                on?.(), fi();
                let t = T;
                delete pe[e.slug];
                let n = await xe(e.slug);
                if (T !== t) {
                  Ee(n);
                  continue;
                }
                (t.group.visible = !1),
                  (T = n),
                  (n.group.visible = !0),
                  (O.build = 1),
                  (O.orbit.upTo = xr()),
                  Ee(t);
              } else
                a(`doors`) && T.own && (await hi(T, e.doors)),
                  a(`look`) && (k && ci(T, !1), T.dress(e.look), k && ci(T, !0));
              n && a(`size`) && (ut(ct(u), !0), (O.orbit.upTo = xr())),
                (o || a(`land`, `paved`, `trees`, `size`)) && dt(u),
                (t || a(`height`, `size`)) &&
                  (O.orbit.rTo = Math.max(t ? 0 : O.orbit.rTo, u.view[2] * (Tn() || br() < 25 ? 1 : 1.45))),
                a(`style`) && N.style(e.style),
                o &&
                  (O.mode !== `out` && (await N.mode(`out`)),
                  await N.floor(c(O.floor ?? u.start, 0, e.floors - 1))),
                a(`inside`) && (await dr(e.slug, e.inside)),
                A && T.own && mr();
            }
          })().finally(() => {
            N.busy = null;
          }))
        );
      },
      parts: () => T.parts,
      pieces: () => T.pieces,
      foot: () => at(T),
      pick(t, n) {
        let { clientWidth: i, clientHeight: a } = e.domElement,
          o = new ne();
        if ((o.setFromCamera(new rt((t / i) * 2 - 1, 1 - (n / a) * 2), r), O.mode === `out`)) {
          let e = o.intersectObjects(T.group.children.filter((e) => e.visible && e.name !== `wash`))[0];
          if (!e) return;
          let t = e.object.userData.part;
          return { out: fn(t, e.face.a / 3, T.pieces[t]) };
        }
        if (!A) return;
        let s = [
          ...Object.values(A.meshes),
          ...(A.stage ? [A.stage.floor, ...A.stage.rails.children] : []),
        ].filter((e) => e.visible && !/^glass/.test(e.name) && !(O.mode === `above` && e.userData.ceiling));
        for (let { object: e, face: t } of o.intersectObjects(s, !1)) {
          let n = e.geometry.userData.tag,
            r = n ? _n[gn[n[t.a] - 1]] : `balcony`;
          if (r) return { inside: r };
          if (n) return;
        }
      },
      mark(e, n, r) {
        if ((on?.(), !e.length)) return;
        let i = [];
        if (
          (T.pieces.forEach((t, r) => {
            if (!t || !e.some((e) => pn(e) === r)) return;
            let a = T.group.children[r].geometry.attributes.position.array;
            for (let o of un(e, n, r, t)) for (let e = o * 9; e < o * 9 + 9; e++) i.push(a[e]);
          }),
          !i.length)
        )
          return;
        let a = performance.now(),
          o = new an(
            ts({ position: Float32Array.from(i) }),
            new ie({
              color: `#f0c46a`,
              transparent: !0,
              depthWrite: !1,
              side: 2,
              polygonOffset: !0,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -4,
              toneMapped: !1,
              fog: !1,
            }),
          );
        (o.renderOrder = 4), (o.frustumCulled = !1), t.add(o);
        let s = N.watch(() => {
          let e = (performance.now() - a) / 1500;
          (o.material.opacity = Math.max(r ? 0.62 : 0, 0.9 * (1 - c((e - 0.35) / 0.65)))),
            e >= 1 && !r && on();
        });
        on = () => {
          s(), t.remove(o), o.geometry.dispose(), o.material.dispose(), (on = null);
        };
      },
      swatches: (n, r = 8, i = 144) =>
        (N.shots ??= (async () => {
          let a = 0.46,
            o = { position: [], normal: [], aC: [], aT: [], index: [] };
          for (let e = 0; e <= 24; e++)
            for (let t = 0; t <= 24; t++) {
              let [n, r] = [e, t].map((e) => ((e / 24) * 2 - 1) * Math.sin(a)),
                i = Math.sqrt(1 - n * n - r * r),
                s = 0.85 / Math.sin(a);
              if (
                (o.position.push(n * s, 1.25 + r * s, (i - 1) * s),
                o.normal.push(n, r, i),
                o.aC.push(0, 1.25, 0),
                o.aT.push(0, 0, 2, 0),
                e < 24 && t < 24)
              ) {
                let n = e * 25 + t,
                  r = n + 24 + 1;
                o.index.push(n, r, n + 1, n + 1, r, r + 1);
              }
            }
          let s = ys({
            y: [0, 3.3, 3.31],
            last: 1,
            look: Object.fromEntries(n.map((e, t) => [t, { kind: e }])),
            meshes: n.map(() => ({
              src: { name: `up`, color: `#cfc7b8`, roughness: 0.8, metalness: 0 },
              ...Object.fromEntries(
                Object.entries(o).map(([e, t]) => [e, new (e === `index` ? Uint16Array : Float32Array)(t)]),
              ),
            })),
          });
          t.add(s.group), (s.group.visible = !1), await ar(ir(s.group));
          let c = new be(-0.8, 0.8, 0.8, -0.8, 0.1, 20),
            l = e.getSize(new rt()),
            u = e.getPixelRatio(),
            d = Math.ceil(n.length / r),
            f = t.children.map((e) => [e, e.visible]),
            p = O.gap;
          c.position.set(0, 1.25, 5),
            c.updateMatrixWorld(),
            s.u.uCam.value.set(-1.2, 1.5, 5),
            (O.gap = 0),
            gr({ hour: 9.6, build: 1, t: 0 }),
            y.position.set(-62, 66, 120).add(y.target.position),
            (e.toneMappingExposure = 0.78),
            t.updateMatrixWorld();
          for (let e of t.children) !e.isLight && e !== y.target && (e.visible = e === s.group);
          (s.group.visible = !0),
            e.setPixelRatio(1),
            e.setSize(r * i, d * i, !1),
            e.setScissorTest(!0),
            (e.shadowMap.needsUpdate = !1),
            s.group.children.forEach((n, a) => {
              s.group.children.forEach((e) => {
                e.visible = e === n;
              }),
                (n.receiveShadow = !1);
              let o = [(a % r) * i, (d - 1 - Math.floor(a / r)) * i, i, i];
              e.setViewport(...o), e.setScissor(...o), e.render(t, c);
            });
          let m = e.domElement.toDataURL(`image/jpeg`, 0.86);
          e.setScissorTest(!1), e.setPixelRatio(u), e.setSize(l.x, l.y, !1);
          for (let [e, t] of f) e.visible = t;
          return (
            (O.gap = p),
            (e.shadowMap.needsUpdate = !0),
            t.remove(s.group),
            s.group.traverse((e) => {
              e.geometry?.dispose(), e.material?.dispose();
            }),
            { url: m, cols: r, rows: d }
          );
        })().catch((e) => {
          throw ((N.shots = null), e);
        })),
      grow(e) {
        T.own ? T.group.scale.setScalar(e) : ut(ct(s[O.slug]) * e, !0);
      },
      async photo(n = 960, i = 1200) {
        let a = e.getSize(new rt()),
          o = e.getPixelRatio(),
          s = 0.6,
          c = br(),
          l = Math.hypot(...T.half),
          u = Math.tan(de.degToRad(16)),
          d = Math.max((c * 0.74) / u, (l * 1.12) / ((n / i) * u)) + l * 0.6,
          f = le.children.filter((e) => e.isInstancedMesh),
          p = new ne(),
          m = new E(),
          h = Math.max(c < 14 ? d * 0.32 : d > 45 ? 16 : 6, c * 0.55),
          g = [-1, 1].flatMap((e) =>
            [-1, 1].flatMap((t) => [0.2, 0.9].map((n) => new E(e * T.half[0], n * c, t * T.half[1]))),
          ),
          _ =
            [0, 8, 16, 26, 38, 52]
              .map((e) => h + e)
              .find((e) =>
                g.every(
                  (t) => (
                    m.set(Math.sin(s) * d, e, Math.cos(s) * d),
                    p.set(m, t.clone().sub(m).normalize()),
                    (p.far = m.distanceTo(t)),
                    !p.intersectObjects(f, !1).length
                  ),
                ),
              ) ?? h;
        e.setPixelRatio(1),
          e.setSize(n, i, !1),
          r.clearViewOffset(),
          (r.aspect = n / i),
          (r.fov = 32),
          r.position.set(Math.sin(s) * d, _, Math.cos(s) * d),
          r.rotation.set(Math.atan2(c * 0.36 - _, d), s, 0),
          r.updateProjectionMatrix(),
          r.updateMatrixWorld();
        let v = O.gap;
        (O.gap = 0),
          gr({ hour: 8.4, build: 1, t: 0 }),
          (e.shadowMap.needsUpdate = !0),
          (nn.visible = !1),
          e.render(t, r),
          (O.gap = v);
        let y = new Promise((t) => e.domElement.toBlob(t, `image/jpeg`, 0.84));
        return (
          e.setPixelRatio(o), e.setSize(a.x, a.y, !1), (r.aspect = a.x / a.y), r.updateProjectionMatrix(), y
        );
      },
      async floor(e, t) {
        if (!s[O.slug].home(e)) {
          (O.floor = null), pr(null), m({ floor: null, plan: null, error: null });
          return;
        }
        let n = s[O.slug].home(e),
          r = lr(n),
          i = T.own
            ? (e * T.y.at(-1)) / s[O.slug].project.floors + ud + 0.012
            : T.y[e] + (x[n].slab ?? 0.3) + 0.012,
          a = dn !== r;
        (O.floor = e),
          (O.homeYTo = i),
          rn(x[n]),
          O.mode === `out` && !t && (O.orbit.upTo = Tr(i + 1.4)),
          (t || (a && O.mode !== `out`)) && (O.homeY = i),
          a &&
            O.mode === `in` &&
            !t &&
            (m({ veil: !0 }),
            await Promise.all([fr(r).catch(() => {}), new Promise((e) => setTimeout(e, 240))])),
          pr(r),
          m({ floor: e, plan: n, error: null });
        let o = await M[r]?.catch(() => null);
        if (O.floor === e && O.view === `viewer`) {
          if (!o) return m({ veil: !1 });
          if (O.mode === `in` && (t || a || !ii(O.room))) {
            let e = (t && ii(O.room)) || ii(A.plan.start);
            (O.room = e.id), (O.walk = O.fly = null), ai(e);
          }
          m({ veil: !1, ready: n, room: O.room });
        }
      },
      async mode(e, t) {
        if (((O.want = e), e === O.mode)) return;
        if (e === `in` && T.quick) {
          let e = mn;
          m({ waits: !0 });
          try {
            await nt();
          } catch (t) {
            e === mn && m({ error: t });
            return;
          } finally {
            m({ waits: !1 });
          }
          if (e !== mn || O.want !== `in` || O.mode === `in`) return;
        }
        (O.drawn || St.visible) &&
          ((O.drawn = !1),
          en(!1),
          O.sheet && (O.sheet.group.visible = !1),
          (O.sheet = null),
          (O.build = 1),
          m({ drawn: !1 }));
        let n = O.mode,
          r = O.orbit;
        if (((O.mode = e), (O.walk = O.glide = O.arrive = null), e === `in` && T.own))
          return m({ mode: e }), (O.fly = null), _i(O.spot, t);
        if (e === `in`) {
          if ((m({ mode: e }), await M[dn]?.catch(() => {}), O.mode !== `in` || !A)) return;
          let t = ii(O.room ?? A.plan.start);
          (O.room = t.id), ai(t), (O.liftTo = 0);
          let r = ti(),
            i = oi(),
            a = O.homeY + ei();
          n === `above`
            ? ((O.liftWait = 1.45),
              yr(
                [
                  { ...r, x: (j.x + r.x) / 2, z: (j.z + r.z) / 2 + 2, y: a + 9, pitch: -0.9 },
                  { ...r, y: a + 0.5 },
                  r,
                ],
                2.6,
              ))
            : yr(
                [
                  { x: i.x, y: a + 0.6, z: i.z + 16, yaw: 0, pitch: -0.03, fov: 46 },
                  { x: i.x, y: a, z: i.z + 1.2, yaw: 0, pitch: -0.03, fov: 58 },
                  { ...r, x: i.x + (r.x - i.x) * 0.35, z: i.z - 1.6, yaw: wd(0, r.yaw) * 0.3 },
                  r,
                ],
                4.2,
              );
        } else {
          if (e === `above`)
            (O.liftTo = 1),
              Object.assign(r, { yaw: 0, yawTo: 0.42, pitch: 0.98, pitchTo: 0.98, r: 36, rTo: 36, idle: -6 });
          else {
            let [e, t, i] = s[O.slug].view;
            (O.liftTo = 0),
              (O.liftWait = n === `in` ? 1.5 : 0),
              Object.assign(r, { yaw: e, yawTo: e, pitch: t, pitchTo: t, r: i, rTo: i, idle: 0 }),
              (r.up = r.upTo = xr());
          }
          if (((O.room = null), k || (n === `in` && T.own))) {
            m({ mode: e, veil: !0 }),
              await new Promise((e) => setTimeout(e, 240)),
              O.mode === e && fi(),
              m({ veil: !1 });
            return;
          }
          if (n === `in`) {
            O.lift = Math.max(O.lift, e === `above` ? 0.5 : 0);
            let t = oi();
            yr(
              e === `above`
                ? [{ ...j, y: O.homeY + 10, pitch: -1, yaw: 0, z: j.z + 4 }, Er()]
                : [
                    { x: t.x, y: j.y, z: t.z + 1.5, yaw: 0, pitch: 0, fov: 58 },
                    { x: t.x, y: j.y + 1, z: t.z + 18, yaw: 0, pitch: 0, fov: 44 },
                    Er(),
                  ],
              e === `above` ? 2.4 : 3.4,
            );
          } else yr([Er()], 1.7);
        }
        m({ mode: e, room: O.room });
      },
      async spot(e, t) {
        (O.spot = e), O.mode === `in` ? await _i(e, t) : await N.mode(`in`, t);
      },
      plan: async (e) => (await nt()).own.plan(e, s[O.slug].enter),
      tap(e, t) {
        if (!k || O.fly) return;
        let { ray: n, hit: r } = di(e, t);
        r &&
          Math.abs(r.face.normal.y) < 0.5 &&
          r.point.addScaledVector(n.ray.direction, -Math.min(1.2, r.distance / 2));
        let i =
          r &&
          (k.close(r.point.x, r.point.z, r.point.y, k.home) ??
            k.close(r.point.x, r.point.z, O.homeYTo, k.home));
        if (!i) return;
        gi(i.p, i);
        let a = Math.hypot(i.p[0] - j.x, i.p[1] - j.z);
        (O.homeY = i.y), yr([ti()], c(a / 3, 0.5, 1.8));
      },
      async door(e, t) {
        if (!k || O.fly) return null;
        let { hits: n, hit: r, door: i } = di(e, t),
          a = n.find((e) => i(e) && i(e) - 1 === k.b.own.chosen) ?? r;
        if (!a) return {};
        if (i(a)) return { index: i(a) - 1 };
        if (Math.abs(a.face.normal.y) > 0.5) return N.tap(e, t), null;
        let o = a.object.userData.part,
          s = await k.b.own.leaf(o, T.pieces[o].from[a.face.a / 3]);
        return s ? { door: s } : {};
      },
      choose(e) {
        T.own && (T.own.chosen = e);
      },
      async found() {
        let { levels: e = [], doors: t = [], leaf: n } = (await T.own.ground()) ?? {},
          { tall: r, weight: i } = T.own,
          { floors: a, height: o } = s[O.slug].project,
          c = e.some((e) => e.sure),
          l = e
            .filter((e) => e.sure || !c)
            .map(({ spot: [e, t, n, r] }) => [
              Math.min(a - 1, Math.round((e / o) * a)),
              e / o,
              t / o,
              n / o,
              r,
            ]);
        return {
          sure: c,
          doors: t,
          leaf: n,
          tall: r,
          weight: i,
          enter: l.every((e, t) => !t || e[0] > l[t - 1][0]) ? l : l.map((e, t) => [t, ...e.slice(1)]),
        };
      },
      here() {
        let [e, t] = i(...O.at, 4 - k.turn);
        return [O.homeYTo / k.height, e / k.height, t / k.height, O.look.yawTo - (k.turn * Math.PI) / 2];
      },
      async room(e, t) {
        await M[dn]?.catch(() => {});
        let n = A && ii(e),
          r = t ?? n;
        if (!n) return;
        if (O.mode !== `in`) {
          (O.room = e), await N.mode(`in`);
          return;
        }
        let i = A.plan.roomAt(...O.at) ?? ii(O.room),
          a = i === n || u ? null : A.plan.route(i, n);
        if (((O.room = e), (O.fly = O.glide = O.arrive = null), m({ room: e }), !a)) {
          ai(r), yr([ti()], t ? 1.7 : 0.9);
          return;
        }
        let o = new ft(
            [[j.x, j.z], ...a, r.eye].map(([e, t]) => new E(e, 0, t)),
            !1,
            `centripetal`,
          ),
          s = o.getLength();
        O.walk = { curve: o, L: s, s: 0, v: c(s / 3.4, 1.9, 5.5), end: r };
      },
      outside() {
        let { plan: e } = A,
          t = ii(O.room),
          n = e.rooms.filter((e) => !t.apt || e.apt === t.apt),
          r = n.find((e) => e.open),
          i = (t) =>
            e.skins
              .flatMap((e) =>
                e.windows.map(([t, n]) => {
                  let r = t + (n - t) * (n - t > 1.6 ? 0.26 : 0.5),
                    i = (t) => (e.dir === `z` ? [e.at + e.side * t, r] : [r, e.at + e.side * t]);
                  return { w: n - t, eye: i(0.8), look: i(-14) };
                }),
              )
              .filter((n) => e.roomAt(...n.eye) === t)
              .sort((e, t) => t.w - e.w);
        if (r && (t.id === e.start || !i(t).length)) return N.room(r.id);
        let a = [t, ...n].find((e) => i(e).length),
          o = a ? i(a) : [],
          s = o.findIndex((e) => Math.hypot(e.eye[0] - O.at[0], e.eye[1] - O.at[1]) < 0.1);
        if (a) return N.room(a.id, o[(s + 1) % o.length]);
      },
      around() {
        if (O.mode !== `out` || u) return;
        let e = br(),
          t = Math.max(...T.half),
          n = j.yaw,
          r = Tn() ? 1 : 1.2,
          i = Math.min(37, t + (Tn() ? 21 : 26)),
          a = Math.max(t * 2.1 + e * 0.8, 40) * r;
        yr(
          Array.from({ length: 13 }, (t, r) => {
            let o = (r + 1) / 14,
              s = ee(c((o - 0.12) / 0.5)) * (1 - 0.35 * ee(c((o - 0.72) / 0.28))),
              l = n + o * Math.PI * 2,
              u = i + (a - i) * s,
              d = 2.4 + (e * 1.35 + 6) * s;
            return {
              ...Td(Math.sin(l) * u, d, Math.cos(l) * u, 0, e * (0.52 - 0.12 * s), 0),
              fov: (Tn() ? 58 : 70) - (Tn() ? 12 : 10) * s,
            };
          }).concat({ ...Er() }),
          26,
        ),
          O.fly && (O.fly.round = !0),
          Object.assign(O.orbit, { yaw: n, yawTo: n, idle: -4 });
      },
      land() {
        O.fly?.round && (Object.assign(O.orbit, { yaw: j.yaw, yawTo: j.yaw, idle: -5 }), yr([Er()], 1.6));
      },
      async draw(e) {
        if (e === O.drawn || O.mode !== `out` || O.view !== `viewer`) return;
        O.drawn = e;
        let t = mn;
        m({ drawn: e });
        try {
          let n = await nt(),
            r = () => O.drawn === e && T === n && t === mn && O.mode === `out` && O.view === `viewer`;
          if (!r()) return;
          let i = await Et(n, O.slug);
          if (
            !r() ||
            e === St.visible ||
            (m({ veil: !0 }), await new Promise((e) => setTimeout(e, 240)), !r())
          )
            return;
          en(e), (O.sheet = i), (O.build = e || !u ? 0 : 1), (i.group.visible = !0), (i.u.uDraw.value = +!e);
        } catch (e) {
          (O.drawn = !1), m({ drawn: !1 }), console.error(e);
        } finally {
          m({ veil: !1 });
        }
      },
      hour(e) {
        O.hourTo = e;
      },
      weather(e) {
        (O.sky = e), m({ sky: e });
      },
      style(e) {
        (O.style = e), A?.style(b[e]);
      },
      inset(e, t) {
        O.insetTo = [e, t];
      },
      roomy(e) {
        O.roomyTo = +!!e;
      },
      drag(e, t) {
        O.fly?.round && N.land();
        let n = O.orbit,
          r = O.look,
          i = O.mode === `above`;
        if (O.mode === `in`) {
          (O.glide = O.arrive = null),
            (r.yawTo += e * 0.0042),
            (r.pitchTo = c(r.pitchTo + t * 0.0036, -1.1, 0.95));
          return;
        }
        let a = i ? 0 : wr(),
          o = n.upTo;
        a &&
          ((n.upTo = Tr(o + t * 9e-4 * Math.max(4, n.rTo * Sr() - 9))),
          (t = Math.abs(n.upTo - o) > 1e-4 ? 0 : t)),
          (n.yawTo -= e * 0.006 * (1 - 0.65 * a)),
          (n.pitchTo = c(n.pitchTo + t * 0.0045, i ? 0.35 : bd, i ? 1.5 : 1.1)),
          (n.idle = a > 0.2 || n.pitchTo < 0 ? -1 / 0 : -5);
      },
      below() {
        let e = O.orbit,
          t = e.pitchTo > bd / 2,
          [, n, r] = s[O.slug].view;
        (e.pitchTo = t ? bd : n), (e.rTo = r), (e.upTo = xr()), (e.idle = t ? -1 / 0 : -5);
      },
      zoom(t, n, r) {
        let i = O.orbit;
        if (O.mode === `in`) return;
        if ((O.fly?.round && N.land(), O.mode === `above`)) {
          (i.idle = -5), (i.rTo = c(i.rTo * t, 16, 46));
          return;
        }
        let a = Cr({ yaw: i.yawTo, pitch: i.pitchTo }),
          o = Math.max(i.rTo * Sr(), a),
          l = c(
            o * t,
            a,
            Math.max(br() > 25 ? 110 : 80, T.own || st !== 1 ? s[O.slug].view[2] * 1.5 : 0) * Sr(),
          ),
          { clientWidth: u, clientHeight: d } = e.domElement;
        if (((i.rTo = l / Sr()), n !== void 0)) {
          let e = (2 * Math.tan(Math.PI / 9) * (o - l)) / d;
          (i.upTo += (d * (0.5 + O.insetTo[1]) - r) * e),
            (i.yawTo += c(((n - u * (0.5 + O.insetTo[0])) * e) / 22, -0.25, 0.25));
        }
        (i.upTo = Tr(i.upTo)), (i.idle = wr() > 0.2 || i.pitchTo < 0 ? -1 / 0 : -5);
      },
      project(t, n, i) {
        return (
          Cn.set(t, O.view === `viewer` ? O.homeY + n : ge.y[6] + 0.4 + n, i).project(r),
          [
            (Cn.x * 0.5 + 0.5) * e.domElement.clientWidth,
            (0.5 - Cn.y * 0.5) * e.domElement.clientHeight,
            Cn.z < 1 && Math.abs(Cn.x) < 1.1 && Math.abs(Cn.y) < 1.1,
          ]
        );
      },
      you: () => [j.x, j.z, j.yaw],
      async bare() {
        let { project: e, quick: t } = s[O.slug];
        return {
          size: ct(s[O.slug]),
          meshes: (t && !T.quick ? ys(await et(e, t)) : T).group.children.filter(
            (e) => e.visible && e.name !== `wash`,
          ),
        };
      },
      sleep(e) {
        O.asleep = e;
      },
      get away() {
        return O.away;
      },
      set away(e) {
        O.away = e;
      },
      get calm() {
        return !O.fly && !O.walk && O.lift === O.liftTo && !O.sheet;
      },
      get flat() {
        return te(O.p).flat;
      },
      watch(e) {
        return Sn.add(e), () => Sn.delete(e);
      },
      frame(n, i) {
        if (O.asleep) return;
        (i = Math.min(i, 0.1)), (P.uTime.value = n), (P.uEye.value = [0, 0, 0]), yn++;
        let a = _r[O.view](n, i),
          o = e.domElement.clientWidth,
          s = e.domElement.clientHeight;
        if (
          (r.position.set(j.x, j.y, j.z),
          r.rotation.set(j.pitch, j.yaw, 0),
          (r.fov = ni(j.fov)),
          (r.near = 0.12 - 0.025 * O.roomy),
          st !== 1 && (P.uEye.value = P.uEye.value.map((e) => e * st)),
          r.setViewOffset(o, s, -a.off[0] * o, -a.off[1] * s, o, s),
          r.updateMatrixWorld(),
          gr(a),
          A &&
            a.inside > 0.55 &&
            !O.walk &&
            !O.step.some(Boolean) &&
            Math.abs(O.hour - O.hourTo) < 0.05 &&
            O.wet.every((e, t) => e === fd[O.sky][t]))
        ) {
          let e = ii(O.room);
          e && !e.open && hr(e, a.hour);
        }
        e.render(t, r);
        for (let e of Sn) e();
      },
      resize(e) {
        mt.setPixels(e), w.setPixels(e), fe.setPixels(e);
      },
      dispose() {
        or.forEach((e) => e.dispose()), En.dispose();
      },
    },
    yi = new Set();
  return (
    gr(_r.journey(0, 0)),
    t.traverseVisible((e) => {
      e.material && yi.add(e);
    }),
    await ar([...yi]),
    setTimeout(() => ar(ir(t).filter((e) => !yi.has(e))).catch((e) => m({ error: e })), 400),
    N
  );
}
function tf({ active: e, reduced: t, side: n, onReady: r, notify: i, edit: a }) {
  let [o, s] = Cn.useState(on ? 1.35 : 1.5),
    [c, l] = Cn.useState(null),
    u = Cn.useRef(),
    d = Cn.useRef();
  return (
    Cn.useEffect(() => {
      let e = new ResizeObserver(
        ([
          {
            contentRect: { width: e, height: t },
          },
        ]) => {
          e && t && l({ width: e, height: t, top: 0, left: 0 });
        },
      );
      return e.observe(u.current.parentElement), () => e.disconnect();
    }, []),
    Cn.useEffect(() => {
      if (!c) return;
      let l = (d.current ??= to(u.current));
      l.configure({
        size: c,
        shadows: `percentage`,
        dpr: [1, o],
        frameloop: e ? `always` : `never`,
        gl: { antialias: !0, powerPreference: `high-performance` },
      })
        .then(() =>
          l.render(
            rr.jsx(Co, {
              flipflops: 2,
              onDecline: () => s((e) => Math.max(0.8, e - 0.3)),
              children: rr.jsx(nf, { reduced: t, side: n, onReady: r, notify: i, edit: a }),
            }),
          ),
        )
        .catch((e) => i({ error: e }));
    }, [c, o, e]),
    Cn.useEffect(() => () => d.current?.unmount(), []),
    rr.jsx(`canvas`, { ref: u, className: `block size-full` })
  );
}
function nf({ reduced: e, side: t, onReady: n, notify: r, edit: i }) {
  let { gl: a, scene: o, camera: s, size: c } = _i(),
    l = Cn.useRef(null);
  Cn.useEffect(() => {
    let n = !1;
    ef({ gl: a, scene: o, camera: s, low: on, reduced: e, side: t, notify: r, edit: i })
      .then((e) => {
        if (n) return e.dispose();
        (l.current = e), e.resize(a.domElement.height);
      })
      .catch((e) => r({ error: e }));
    let c = a.domElement,
      u = (e) => r({ context: e.type === `webglcontextrestored` }),
      d = [`webglcontextlost`, `webglcontextrestored`];
    return (
      d.forEach((e) => c.addEventListener(e, u)),
      () => {
        (n = !0), d.forEach((e) => c.removeEventListener(e, u)), l.current?.dispose();
      }
    );
  }, []),
    Cn.useEffect(() => {
      l.current?.resize(a.domElement.height);
    }, [c, a]);
  let u = Cn.useRef(!1);
  return (
    vi(({ clock: e }, t) => {
      l.current && (l.current.frame(e.elapsedTime, t), u.current || ((u.current = !0), n(l.current)));
    }, 1),
    null
  );
}
export { tf as default };
