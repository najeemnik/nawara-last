const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/ar-U3nAGLnS.js",
      "assets/three.module-CCLKIUXw.js",
      "assets/src-DiA8kKUS.js",
      "assets/src-DhjMpJjr.css",
    ]),
) => i.map((i) => d[i]);
import {
  $ as e,
  A as t,
  E as n,
  G as r,
  J as i,
  K as a,
  M as o,
  N as s,
  O as c,
  R as l,
  T as ee,
  V as te,
  W as ne,
  Z as re,
  _ as ie,
  at as ae,
  ct as u,
  et as d,
  gt as f,
  it as p,
  j as oe,
  lt as m,
  ot as se,
  pt as h,
  t as ce,
  ut as g,
  v as le,
  w as ue,
  z as _,
} from "./src-DiA8kKUS.js";
import { a as de, i as et, n as tt, r as nt, t as rt } from "./main-ZaseXd5A.js";
import { n as it } from "./glide-BsPISDPa.js";
var v = f(h(), 1),
  at = ({ navigator: { userAgent: e, mediaDevices: t }, matchMedia: n, document: r, webkit: i } = window) => {
    if (n(`(pointer: coarse)`).matches) {
      if (
        /(CriOS|EdgiOS|FxiOS)\/|iP(hone|ad).+(Ddg|DuckDuckGo)\//.test(e) ||
        (r.createElement(`a`).relList.supports(`ar`) && !i?.messageHandlers)
      )
        return `apple`;
      if (t?.getUserMedia) return `web`;
    }
  },
  y = g();
function ot({ world: f, broken: h, bus: g, rest: ot, slug: x, start: S = {}, onClose: tn }) {
  let nn = v.useRef(),
    rn = v.useRef(),
    an = v.useRef(),
    on = v.useRef(),
    sn = v.useRef(),
    cn = v.useRef(),
    ln = v.useRef(!1),
    C = v.useRef(S.mode),
    un = v.useRef(!1),
    w = ie[x],
    T = e.find((e) => e.slug === x),
    dn = r(T),
    er = S.room && !S.seamless,
    [E, D] = v.useState({
      mode: er ? `in` : `out`,
      floor: S.floor ?? w.start,
      room: null,
      hour: S.hour ?? 9.2,
      sky: S.sky ?? `clear`,
      ready: null,
      veil: !1,
    }),
    [O, tr] = v.useState(h && (!!w.home(0) || !!T.drawing)),
    [k, nr] = v.useState(!!T.drawing),
    [A, rr] = v.useState(`a`),
    [ir, ar] = v.useState(w.style ?? 0),
    [j, M] = v.useState(!1),
    [or, sr] = v.useState(!1),
    [N, cr] = v.useState(st),
    [lr, ur] = v.useState(0),
    [P, dr] = v.useState(!1),
    [F, ei] = v.useState(null),
    [ti, ni] = v.useState(!1),
    I = !w.home(0),
    L = ue[w.home(E.floor ?? 0) ?? `plaza`],
    R = L.rooms.find((e) => e.id === E.room),
    z = I ? E.slug === x : E.ready === L.id,
    B = w.enter ?? [],
    V = I && E.mode === `in`,
    H = I && w.project,
    ri = !!B.length && H.plan !== !1,
    U = E.spot ?? 0,
    [W, ii] = v.useState(null),
    ai = H ? H.rooms?.toSorted((e, t) => t.on.length - e.on.length)[0]?.on : void 0,
    G = V || O || ai?.includes(U) ? U : (ai?.[0] ?? U),
    K = v.useMemo(() => (I ? (W?.i === U && W.box ? o(W, oe(H, U)) : null) : L), [I, L, W, U]),
    q = [...new Set(L.rooms.map((e) => e.apt).filter(Boolean))],
    oi = v.useMemo(() => (I ? oe(H, G) : L.rooms.filter((e) => e.apt === A)), [I, L, A, G]),
    si = s({ rooms: oi }, I ? void 0 : A),
    ci = v.useMemo(() => it(L, A), [L, A]);
  v.useLayoutEffect(() => {
    let e = nn.current;
    return e.showModal(), e.focus(), () => e.close();
  }, []),
    v.useEffect(() => {
      if (!f) return;
      let e = !0;
      return (
        (g.current = (e) => D((t) => ({ ...t, ...e }))),
        Promise.resolve(ot.current)
          .then(() => e && f.open(x, S))
          .then(() => {
            e &&
              ((un.current = !0),
              S.seamless && S.room ? f.room(S.room) : C.current && C.current !== `out` && f.mode(C.current));
          })
          .catch((t) => e && g.current({ error: t })),
        () => {
          (e = un.current = !1), (g.current = () => {}), f.close();
        }
      );
    }, [f, x, lr]),
    v.useEffect(() => {
      R?.apt && rr(R.apt);
    }, [R]);
  let J = I && O && !k,
    li = V || J ? U : -1,
    ui = ri && z && (V || J);
  v.useEffect(() => {
    if (!ui || W?.i === U) return;
    let e = !0;
    return (
      f
        .plan(U)
        .catch((e) => console.warn(e))
        .then((t) => e && ii({ i: U, ...t })),
      () => {
        e = !1;
      }
    );
  }, [ui, U, f, W]),
    v.useEffect(() => {
      if (!an.current?.querySelector(`[aria-pressed=true]`)) return;
      let e = an.current,
        [t, n] = [e.querySelector(`[aria-pressed=true]`), e].map((e) => e.getBoundingClientRect());
      e.scrollBy({ left: t.left + t.width / 2 - n.left - n.width / 2, behavior: `smooth` });
    }, [E.floor, E.spot, N]),
    v.useEffect(() => {
      let e = () => {
        let e = st();
        cr(e),
          P
            ? f?.inset(0, 0)
            : e
              ? f?.inset(0, -ct / 2 / innerHeight)
              : f?.inset(((d ? 1 : -1) * (rn.current.offsetWidth + 16)) / 2 / innerWidth, 0);
      };
      return e(), addEventListener(`resize`, e), () => removeEventListener(`resize`, e);
    }, [f, P]),
    v.useEffect(() => f?.roomy(P || !!F || V), [f, P, F, V]),
    v.useEffect(() => {
      let e = () => {
        document.fullscreenElement || dr(!1);
      };
      return (
        document.addEventListener(`fullscreenchange`, e),
        () => {
          document.removeEventListener(`fullscreenchange`, e),
            document.fullscreenElement && document.exitFullscreen();
        }
      );
    }, []);
  let di = v.useMemo(
    () =>
      O || !z || I || F || E.drawn
        ? []
        : E.mode === `in` && R
          ? L.links
              .filter((e) => e.rooms.includes(R))
              .map((e) => ({ at: [e.p[0], 1.2, e.p[1]], to: e.rooms.find((e) => e !== R) }))
          : E.mode === `above`
            ? oi
                .filter((e) =>
                  innerWidth < 1024 ? l(e) > 9 && ![`hall`, `bath`].includes(e.kind) : l(e) > 4,
                )
                .map((e) => {
                  let [t, n, r, i] = e.rects[0];
                  return { at: [(t + r) / 2, 0.4, (n + i) / 2], to: e };
                })
            : [{ at: [-c(L)[0], 0, c(L)[1] + c(L)[3]], text: a(E.floor) }],
    [O, z, E.mode, E.floor, R, L, A, N, !F, E.drawn],
  );
  v.useEffect(() => {
    let e = [...on.current.children].map((e) => e.offsetWidth / 2 + 8),
      t = N ? 0 : rn.current.offsetWidth + 24,
      [n, r] = d ? [t, innerWidth] : [0, innerWidth - t];
    return f?.watch(() => {
      let t = on.current;
      if (
        (t &&
          ((t.style.opacity = +!!f.calm),
          (t.inert = !f.calm),
          di.forEach((i, a) => {
            let [o, s, c] = f.project(...i.at),
              l = t.children[a];
            l &&
              ((l.style.transform = `translate(${Math.min(r - e[a], Math.max(n + e[a], o))}px, ${s}px) translate(-50%, -50%)`),
              (l.style.visibility = c ? `` : `hidden`));
          })),
        F && !ln.current)
      ) {
        let e = f.arrived;
        cn.current?.style.setProperty(`--p`, e), e >= 1 && F.go && (ci[F.i + 1] ? ea(F.i + 1) : na());
      }
    });
  }, [f, di, N, F]);
  let ea = async (e) => {
      (ln.current = !0), f.hold(!1), ei({ i: e, go: !0 }), await f.room(ci[e].id), (ln.current = !1);
    },
    ta = (e) => {
      f.hold(!e), ei((t) => t && { ...t, go: e });
    },
    na = () => {
      f?.hold(!1), ei(null);
    };
  v.useEffect(na, [ci, E.mode, E.floor, O]);
  let ra = (e) => {
      na(), tr(!1), M(!1), I ? f?.spot(G, e) : f?.room(e.id);
    },
    ia = (e) => {
      M(!1),
        tr(e === `plan`),
        e !== `plan` &&
          (un.current
            ? I && e === `in` && E.mode !== `in`
              ? f.spot(U)
              : f.mode(e)
            : ((C.current = e), D((t) => ({ ...t, mode: e }))));
    },
    aa = (e) => {
      dr(e),
        e
          ? document.documentElement.requestFullscreen?.()?.catch(() => {})
          : document.fullscreenElement && document.exitFullscreen();
    },
    oa = v.useRef(new Set()),
    sa = (e, t, n) => {
      f?.step(e, t, n);
      let r = Math.max(1, Math.hypot(e, t)),
        i = sn.current?.style;
      i?.setProperty(`--x`, t / r), i?.setProperty(`--y`, -e / r);
    },
    ca = (e, t) => {
      let n = oa.current;
      n[t ? `add` : `delete`](e),
        F?.go && ta(!1),
        sa(n.has(`up`) - n.has(`down`), n.has(`right`) - n.has(`left`));
    },
    la = (e, t) => {
      let n = { KeyW: `up`, KeyS: `down`, KeyA: `left`, KeyD: `right` }[e.code];
      n && (P || V) && !e.ctrlKey && !e.metaKey ? ca(n, t) : n && !t && ca(n, !1);
    };
  v.useEffect(() => {
    let e = () => {
      oa.current.clear(), f?.step(0, 0);
    };
    return !P && !V && e(), addEventListener(`blur`, e), () => removeEventListener(`blur`, e);
  }, [P, V, f]);
  let ua = async () => {
    let e = nt(location.origin + location.pathname, x, {
      ...E,
      floor: V ? B[E.spot]?.[0] : I ? null : E.floor,
    });
    if (matchMedia(`(pointer: coarse)`).matches && navigator.share)
      try {
        return await navigator.share({ title: T.name, url: e });
      } catch (e) {
        if (e.name === `AbortError`) return;
      }
    try {
      await navigator.clipboard.writeText(e), ni(!0);
    } catch {
      prompt(p.share, e);
    }
  };
  v.useEffect(() => {
    if (!ti) return;
    let e = setTimeout(() => ni(!1), 2400);
    return () => clearTimeout(e);
  }, [ti]);
  let [Y, da] = v.useState(),
    [X, Z] = v.useState(null),
    eo = v.useRef(),
    Q = v.useRef(),
    to = v.useRef(0);
  v.useEffect(() => {
    let e = at();
    return (
      da(e),
      e && ce(() => import(`./ar-U3nAGLnS.js`), __vite__mapDeps([0, 1, 2, 3])).catch(() => {}),
      () => Q.current?.end()
    );
  }, []),
    v.useEffect(() => {
      if (!X?.fail) return;
      let e = setTimeout(() => Z(null), 6e3);
      return () => clearTimeout(e);
    }, [X]);
  let no = async (e) => {
      if (Y === `apple` && e === void 0) return Z({ pick: !0 });
      let t = !1,
        n = (e) => {
          console.warn(e), (Q.current = null), f.sleep(!1), Z({ fail: !0 });
        },
        r = Y === `web` && globalThis.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
      M(!1), Z({ busy: Y === `apple` });
      try {
        let { apple: i, web: a } = await ce(
            async () => {
              let { apple: e, web: t } = await import(`./ar-U3nAGLnS.js`);
              return { apple: e, web: t };
            },
            __vite__mapDeps([0, 1, 2, 3]),
          ),
          o = f.bare();
        if (Y === `apple`) return await i(nn.current, o, x, e), Z(null);
        f.sleep(!0),
          (Q.current = {
            end() {
              (t = !0), f.sleep(!1), Z(null);
            },
          }),
          await r;
        let s = await a(eo.current, o, (e) => {
          t ||
            (e.error
              ? n(e.error)
              : e.end
                ? ((Q.current = null), f.sleep(!1), Z((e) => (e?.fail ? e : null)))
                : Z((t) => ({ ...t, ...e })));
        });
        t ? s.end() : (Q.current = s);
      } catch (e) {
        t || n(e);
      }
    },
    ro = O ? `plan` : E.mode,
    io = Object.entries(p.modes).filter(
      ([e]) => !I || e === `out` || (e === `in` && B.length) || (e === `plan` && (T.drawing || ri)),
    ),
    ao = v.useRef(new Map()),
    oo = v.useRef(!1),
    so = (e) => {
      let t = ao.current,
        n = t.get(e.pointerId);
      if (!n) return;
      let r = () => {
          let [e, n] = [...t.values()];
          return Math.hypot(e[0] - n[0], e[1] - n[1]);
        },
        i = t.size > 1 && r();
      if (
        (Math.hypot(e.clientX - n[2], e.clientY - n[3]) > 6 && (oo.current = !1),
        t.set(e.pointerId, [e.clientX, e.clientY, n[2], n[3]]),
        i)
      ) {
        let [e, n] = [...t.values()];
        f?.zoom(i / Math.max(1, r()), (e[0] + n[0]) / 2, (e[1] + n[1]) / 2);
      } else f?.drag(e.clientX - n[0], e.clientY - n[1]);
      F?.go && ta(!1), !or && Math.hypot(e.clientX - n[0], e.clientY - n[1]) > 1 && sr(!0);
    },
    co = (e) => {
      ao.current.delete(e.pointerId) &&
        e.type === `pointerup` &&
        oo.current &&
        V &&
        (sr(!0), f?.tap(e.clientX, e.clientY));
    },
    lo = { ArrowRight: [-40, 0], ArrowLeft: [40, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] },
    $ = `btn size-11 min-h-0 shrink-0 p-0!`;
  return y.jsxs(`dialog`, {
    ref: nn,
    tabIndex: -1,
    "data-full": P || void 0,
    "data-grow": S.grow || void 0,
    onKeyDown: (e) => la(e, !0),
    onKeyUp: (e) => la(e, !1),
    onCancel: (e) => {
      e.preventDefault(), P ? aa(!1) : tn();
    },
    "aria-label": T.name,
    "data-lenis-prevent": !0,
    className: `viewer m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-stone outline-none`,
    children: [
      !S.seamless &&
        y.jsx(de, {
          ...(S.cover || T.photo ? { src: S.cover || T.photo } : { name: x }),
          style: S.grow && !E.slug ? { viewTransitionName: `work` } : void 0,
          className: `pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-700 ${(er ? z : E.slug) ? `opacity-0` : ``}`,
        }),
      !O &&
        y.jsx(`div`, {
          tabIndex: 0,
          role: `group`,
          "aria-label": i(p.view, p.drag),
          className: `stay absolute inset-0 grab touch-none focus-visible:outline-offset-[-6px]`,
          onDragStart: (e) => e.preventDefault(),
          onPointerDown: (e) => {
            e.currentTarget.setPointerCapture(e.pointerId),
              (oo.current = !ao.current.size),
              ao.current.set(e.pointerId, [e.clientX, e.clientY, e.clientX, e.clientY]);
          },
          onPointerMove: so,
          onPointerUp: co,
          onPointerCancel: co,
          onWheel: (e) => f?.zoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.008 : 0.0015)), e.clientX, e.clientY),
          onDoubleClick: (e) => f?.zoom(0.5, e.clientX, e.clientY),
          onKeyDown: (e) => {
            lo[e.key] && (e.preventDefault(), f?.drag(...lo[e.key])),
              (e.key === `+` || e.key === `-`) && f?.zoom(e.key === `+` ? 0.88 : 1.14);
          },
        }),
      y.jsx(`div`, {
        ref: on,
        className: `pointer-events-none absolute inset-0 transition-opacity duration-200`,
        children: di.map((e, n) =>
          y.jsxs(
            `button`,
            {
              type: `button`,
              onClick: () => (e.to ? ra(e.to) : ia(`in`)),
              className: `mark pointer-events-auto absolute top-0 left-0 ${E.mode === `in` ? `min-h-11 ps-3.5 pe-4.5 text-sm` : `min-h-9 ps-2.5 pe-3.5 text-xs row:text-sm`}`,
              children: [
                y.jsx(u, { name: e.to ? _[e.to.kind].icon : `enter`, className: `turn size-5.5` }),
                e.text ?? t(e.to),
              ],
            },
            `${E.floor}-${e.to?.id}-${n}`,
          ),
        ),
      }),
      y.jsx(`div`, {
        className: `stay pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgb(3_9_20/.42))] transition-opacity duration-700 ${(P || F) && !O ? `` : `opacity-0`}`,
      }),
      y.jsx(`div`, {
        className: `stay pointer-events-none absolute inset-0 bg-ink transition-opacity duration-200 ${E.veil ? `opacity-100` : `opacity-0`}`,
      }),
      O &&
        y.jsx(`div`, {
          className: `dusk absolute inset-0 overflow-y-auto col:pb-52 row:pe-(--beside)`,
          children: y.jsxs(`div`, {
            className: `grid min-h-full grid-cols-1 content-center justify-items-center gap-4 px-6 pt-24 pb-6 short:pt-18 short:pb-3`,
            children: [
              h &&
                y.jsx(`p`, { className: `max-w-[34ch] text-center leading-8 text-mist`, children: p.noGl }),
              T.drawing &&
                (!I || ri) &&
                y.jsx(b, { apts: [!0, !1], apt: k, setApt: nr, names: { true: p.drawing, false: p.layout } }),
              !I && !k && q.length > 1 && y.jsx(b, { apts: q, apt: A, setApt: rr, className: `row:hidden` }),
              k
                ? y.jsx(en, { src: T.drawing, name: i(p.drawing, T.name) })
                : K
                  ? y.jsx(ee, {
                      plan: K,
                      apt: I ? void 0 : A,
                      crop: !I && N && q.length > 1,
                      room: E.room,
                      onRoom: h ? void 0 : ra,
                      style: {
                        width: `min(100%, calc((100dvh - ${(N ? 22 : innerHeight < 480 ? 5.5 : 9) + (T.drawing ? 5 : 0)}rem) * ${(([, , e, t]) => e / t)(c(K, N && q.length > 1 && A))}))`,
                      },
                      children: V && y.jsx(n, { world: f, plan: K }),
                    })
                  : y.jsx(`p`, {
                      role: `status`,
                      className: `mark min-h-11 px-5 text-sm`,
                      children:
                        W?.i === U ? p.noPlan : y.jsxs(y.Fragment, { children: [y.jsx(m, {}), p.planning] }),
                    }),
              J && K && y.jsx(`p`, { className: `text-xs leading-6 text-mist`, children: p.model }),
            ],
          }),
        }),
      y.jsxs(`header`, {
        className: `[--icon:var(--color-stone)] pointer-events-none absolute inset-x-3 top-[max(.75rem,env(safe-area-inset-top))] z-20 grid grid-cols-1 gap-3 row:start-(--edge) row:end-(--beside) row:top-4 short:top-2 short:gap-2`,
        children: [
          y.jsxs(`div`, {
            className: `glass pointer-events-auto flex h-14 items-center justify-between gap-3 rounded-btn ps-5 pe-1.5 [--fill:rgb(11_26_46/.76)] row:h-16 row:ps-7 row:pe-2 short:h-13 short:ps-5 short:pe-1`,
            children: [
              y.jsx(`h2`, {
                className: `min-w-0 truncate font-display text-lg leading-loose font-extrabold lg:text-2xl lg:leading-loose`,
                children: T.name,
              }),
              y.jsx(`p`, {
                "aria-live": `polite`,
                className: `ms-auto flex shrink-0 items-center gap-2 text-sm font-medium text-stone/90 row:text-base short:text-sm`,
                children: ti
                  ? y.jsxs(y.Fragment, {
                      children: [y.jsx(u, { name: `tick`, className: `size-6` }), p.copied],
                    })
                  : E.quick
                    ? y.jsxs(y.Fragment, { children: [y.jsx(m, {}), p.details] })
                    : y.jsxs(y.Fragment, {
                        children: [
                          y.jsx(u, {
                            name: E.mode === `in` && !O && R ? _[R.kind].icon : `floors`,
                            className: `size-6`,
                          }),
                          I
                            ? V && B[E.spot]
                              ? a(B[E.spot][0])
                              : `${re(T.floors)} ${d ? `منزل` : `floors`}`
                            : i(
                                E.mode === `in` && !O && R ? t(R) : a(E.floor),
                                E.mode === `in` && !O && R && innerWidth >= 1024 && a(E.floor),
                              ),
                        ],
                      }),
              }),
              !O &&
                z &&
                y.jsx(`button`, {
                  type: `button`,
                  "aria-label": p.share,
                  title: p.share,
                  onClick: ua,
                  className: `${$} -me-2 bg-white/10 hover:bg-white/15 row:-me-1 row:size-12 short:size-11`,
                  children: y.jsx(u, { name: `share`, className: `size-7` }),
                }),
              y.jsx(`button`, {
                type: `button`,
                "aria-label": p.close,
                onClick: tn,
                className: `${$} bg-white/10 hover:bg-white/15 row:size-12 short:size-11`,
                children: y.jsx(u, { name: `close`, className: `size-6` }),
              }),
            ],
          }),
          !O &&
            E.mode === `in` &&
            z &&
            K &&
            y.jsx(`button`, {
              type: `button`,
              onClick: () => {
                ia(`plan`), nr(!1);
              },
              "aria-label": p.modes.plan,
              className: `mark pointer-events-auto block! w-24 justify-self-start transition-opacity duration-200 ${j ? `col:pointer-events-none col:opacity-0` : ``} rounded-[1.4rem]! p-2.5 row:w-48 row:rounded-card! row:p-5 short:w-24 short:rounded-[1.4rem]! short:p-2.5`,
              children: y.jsx(ee, {
                plan: K,
                mini: !0,
                room: E.room,
                className: `mx-auto`,
                style: I ? { width: `${Math.min(1, K.box[2] / K.box[3]) * 100}%` } : void 0,
                children: y.jsx(n, { world: f, plan: K }),
              }),
            }),
        ],
      }),
      !O &&
        !h &&
        y.jsx(`div`, {
          className: `pointer-events-none absolute inset-x-3 grid justify-items-center gap-3 row:start-(--edge) ${F ? `stay` : ``} ${P ? `bottom-[max(1rem,env(safe-area-inset-bottom))] row:end-(--edge)` : `bottom-[calc(11.25rem+env(safe-area-inset-bottom))] row:end-(--beside) row:bottom-4 short:bottom-2`} short:flex short:items-center short:gap-2 short:*:shrink-0 short:*:whitespace-nowrap`,
          children: F
            ? y.jsx(dt, { bar: cn, route: ci, tour: F, hold: ta, visit: ea, end: na })
            : y.jsxs(y.Fragment, {
                children: [
                  z &&
                    E.mode === `in` &&
                    !or &&
                    y.jsxs(`p`, {
                      className: `mark min-h-9 px-4 text-sm short:hidden`,
                      children: [y.jsx(u, { name: `move`, className: `size-5.5` }), I ? p.tap : p.drag],
                    }),
                  E.error
                    ? y.jsx(`button`, {
                        type: `button`,
                        onClick: () => {
                          D((e) => ({ ...e, error: null })), ur(lr + 1);
                        },
                        className: `btn btn-gold pointer-events-auto`,
                        children: p.lost,
                      })
                    : !z || E.waits
                      ? y.jsxs(`p`, {
                          role: `status`,
                          className: `mark min-h-11 px-5 text-sm`,
                          children: [y.jsx(m, {}), p.loading],
                        })
                      : E.flying
                        ? y.jsxs(`button`, {
                            type: `button`,
                            onClick: () => f.land(),
                            className: `btn glass pointer-events-auto`,
                            children: [y.jsx(u, { name: `close`, className: `size-7` }), p.land],
                          })
                        : E.mode === `in`
                          ? I
                            ? null
                            : y.jsxs(`div`, {
                                className: `pointer-events-auto flex max-w-full gap-2 *:whitespace-nowrap max-sm:*:px-4 short:gap-1.5`,
                                children: [
                                  y.jsxs(`button`, {
                                    type: `button`,
                                    onClick: () => (R?.open ? f.room(L.start) : f.outside()),
                                    className: `btn btn-gold`,
                                    children: [
                                      y.jsx(u, {
                                        name: R?.open ? `enter` : `window`,
                                        className: `turn size-7`,
                                      }),
                                      R?.open ? p.enter : p.outside,
                                    ],
                                  }),
                                  !lt() &&
                                    y.jsxs(`button`, {
                                      type: `button`,
                                      onClick: () => ea(0),
                                      "aria-label": p.tour,
                                      className: `btn glass`,
                                      children: [
                                        y.jsx(u, { name: `play`, className: `size-7` }),
                                        y.jsx(`span`, { className: `max-lg:short:hidden`, children: p.tour }),
                                      ],
                                    }),
                                ],
                              })
                          : y.jsxs(`div`, {
                              className: `pointer-events-auto flex max-w-full gap-2 *:whitespace-nowrap max-sm:*:px-4 short:gap-1.5`,
                              children: [
                                (!I || B.length > 0) &&
                                  y.jsxs(`button`, {
                                    type: `button`,
                                    onClick: () => ia(`in`),
                                    className: `btn btn-gold`,
                                    children: [
                                      y.jsx(u, { name: `enter`, className: `turn size-7` }),
                                      p.enter,
                                    ],
                                  }),
                                E.mode === `out` &&
                                  !lt() &&
                                  y.jsxs(`button`, {
                                    type: `button`,
                                    onClick: () => f.around(),
                                    "aria-label": p.fly,
                                    title: p.fly,
                                    className: `btn glass max-lg:w-13 max-lg:p-0!`,
                                    children: [
                                      y.jsx(u, { name: `fly`, className: `size-7` }),
                                      y.jsx(`span`, { className: `max-lg:hidden`, children: p.fly }),
                                    ],
                                  }),
                                E.mode === `out` &&
                                  y.jsxs(`button`, {
                                    type: `button`,
                                    onClick: () => f.draw(!E.drawn),
                                    "aria-pressed": !!E.drawn,
                                    "aria-label": p.drawn,
                                    title: p.drawn,
                                    className: `btn max-lg:w-13 max-lg:p-0! ${E.drawn ? `btn-gold` : `glass`}`,
                                    children: [
                                      y.jsx(u, { name: `design`, className: `size-7` }),
                                      y.jsx(`span`, { className: `max-lg:hidden`, children: p.drawn }),
                                    ],
                                  }),
                              ],
                            }),
                  y.jsxs(`div`, {
                    className: `glass pointer-events-auto flex h-14 w-full max-w-md items-center gap-3.5 rounded-btn ps-1.5 pe-5 short:h-13 short:min-w-0 short:shrink! short:ps-1 short:pe-4 max-sm:short:hidden`,
                    children: [
                      y.jsx(`button`, {
                        type: `button`,
                        onClick: () => f?.weather(tt[(tt.indexOf(E.sky) + 1) % tt.length]),
                        "aria-label": `${p.weather}: ${p.skies[E.sky]}`,
                        title: `${p.weather}: ${p.skies[E.sky]}`,
                        className: `${$} bg-white/10 hover:bg-white/15`,
                        children: y.jsx(u, {
                          name: E.sky === `clear` ? (E.hour > 6 && E.hour < 18 ? `sun` : `moon`) : E.sky,
                          className: `size-7`,
                        }),
                      }),
                      y.jsx(`input`, {
                        type: `range`,
                        min: rt[0],
                        max: rt[1],
                        step: `.25`,
                        value: E.hour,
                        "aria-label": p.hour,
                        "aria-valuetext": ne(E.hour),
                        onChange: (e) => {
                          let t = +e.target.value;
                          D((e) => ({ ...e, hour: t })), f?.hour(t);
                        },
                        className: `sun min-w-0 flex-1`,
                      }),
                      y.jsx(`output`, {
                        className: `w-26 text-end text-sm font-medium short:w-auto max-lg:short:hidden`,
                        children: ne(E.hour),
                      }),
                    ],
                  }),
                ],
              }),
        }),
      !O &&
        E.mode !== `in` &&
        z &&
        !P &&
        y.jsx(`div`, {
          className: `[--icon:var(--color-stone)] stay mark absolute! end-3 top-[calc(max(.75rem,env(safe-area-inset-top))+7.75rem)] z-10 flex-col gap-0! rounded-full row:end-(--beside) row:top-37 short:top-31`,
          children: [
            [`plus`, p.nearer, () => f.zoom(0.6)],
            [`minus`, p.farther, () => f.zoom(1 / 0.6)],
            E.mode === `out` && [`below`, p.below, () => f.below()],
          ]
            .filter(Boolean)
            .map(([e, t, n]) =>
              y.jsx(
                `button`,
                {
                  type: `button`,
                  "aria-label": t,
                  title: t,
                  onClick: n,
                  className: `grid size-12 touch-manipulation place-items-center rounded-full active:bg-white/15`,
                  children: y.jsx(u, { name: e, className: `size-6` }),
                },
                e,
              ),
            ),
        }),
      !O &&
        z &&
        y.jsx(`button`, {
          type: `button`,
          "aria-pressed": P,
          "aria-label": P ? p.unfull : p.full,
          title: P ? p.unfull : p.full,
          onClick: () => aa(!P),
          className: `[--icon:var(--color-stone)] stay mark absolute! end-3 top-[calc(max(.75rem,env(safe-area-inset-top))+4.25rem)] z-10 size-12 justify-center rounded-full row:end-(--beside) row:top-23 short:top-17 ${P ? `opacity-70 row:end-(--edge)! row:top-4!` : ``}`,
          children: y.jsx(u, { name: P ? `unfull` : `full`, className: `size-6` }),
        }),
      (P || V) &&
        !O &&
        !F?.go &&
        y.jsx(ut, {
          ref: sn,
          onMove: sa,
          onKey: ca,
          className: `stay absolute! z-10 ${P ? (F ? `bottom-[calc(8.5rem+env(safe-area-inset-bottom))] left-5` : `bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-5`) : `bottom-[calc(18.5rem+env(safe-area-inset-bottom))] left-5 max-xl:row:bottom-32 xl:bottom-4 row:left-auto row:start-(--edge) short:bottom-18`}`,
        }),
      P &&
        E.mode === `in` &&
        R &&
        !F &&
        y.jsxs(
          `p`,
          {
            className: `stay title mark pointer-events-none absolute! inset-x-0 top-[max(1rem,env(safe-area-inset-top))] mx-auto w-fit gap-3! px-6 font-display text-2xl leading-loose font-extrabold! row:text-3xl row:leading-loose`,
            children: [y.jsx(u, { name: _[R.kind].icon, className: `turn size-8` }), t(R)],
          },
          R.id,
        ),
      (X?.busy || X?.fail) &&
        y.jsx(`p`, {
          role: `status`,
          className: `mark pointer-events-none absolute! inset-x-18 top-[calc(max(.75rem,env(safe-area-inset-top))+4.5rem)] z-30 mx-auto min-h-11 w-fit px-5 py-1.5 text-center text-sm leading-7 whitespace-normal!`,
          children: X.busy ? y.jsxs(y.Fragment, { children: [y.jsx(m, {}), p.ar.wait] }) : p.ar.fail,
        }),
      Y === `web` &&
        y.jsxs(`div`, {
          ref: eo,
          hidden: !X || X.busy || X.fail,
          className: `fixed inset-0 z-50 flex touch-none flex-col justify-between px-3 pt-[max(.75rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] select-none`,
          onPointerDown: (e) => {
            to.current = e.clientX;
          },
          onPointerMove: (e) => {
            Q.current?.turn(e.clientX - to.current), (to.current = e.clientX);
          },
          children: [
            y.jsxs(`div`, {
              className: `mark min-h-14 w-full justify-between! gap-3 ps-5 pe-1.5 [--icon:var(--color-stone)]`,
              children: [
                y.jsx(`p`, {
                  role: `status`,
                  className: `flex items-center gap-2.5 text-sm leading-7`,
                  children:
                    X?.found && !X.ready
                      ? y.jsxs(y.Fragment, { children: [y.jsx(m, {}), p.ar.wait] })
                      : X?.open
                        ? X.found
                          ? X.held
                            ? p.ar.held
                            : p.ar.aim
                          : p.ar.look
                        : p.ar.ask,
                }),
                y.jsx(`button`, {
                  type: `button`,
                  "aria-label": p.close,
                  onClick: () => Q.current?.end(),
                  className: `${$} bg-white/10`,
                  children: y.jsx(u, { name: `close`, className: `size-6` }),
                }),
              ],
            }),
            X?.found &&
              X.ready &&
              y.jsxs(`div`, {
                className: `grid justify-items-center gap-3`,
                children: [
                  y.jsx(b, {
                    apts: [!1, !0],
                    apt: !!X.small,
                    setApt: (e) => {
                      Q.current.small(e), Z((t) => ({ ...t, small: e, held: !1 }));
                    },
                    names: { false: p.ar.real, true: p.ar.small },
                  }),
                  y.jsxs(`button`, {
                    type: `button`,
                    onClick: () => {
                      Q.current.hold(!X.held), Z((e) => ({ ...e, held: !e.held }));
                    },
                    className: `btn ${X.held ? `glass` : `btn-gold`}`,
                    children: [
                      y.jsx(u, { name: X.held ? `move` : `pin`, className: `size-7` }),
                      X.held ? p.ar.again : p.ar.stay,
                    ],
                  }),
                  y.jsx(`p`, { className: `mark min-h-8 px-3.5 text-xs`, children: p.model }),
                ],
              }),
          ],
        }),
      y.jsxs(`aside`, {
        ref: rn,
        "data-open": j,
        className: `sheet glass absolute bottom-0 z-10 flex w-full flex-col rounded-t-card [--fill:rgb(11_26_46/.8)] col:h-[78dvh] row:inset-y-4 row:end-(--edge) row:w-(--panel) row:rounded-card row:pt-5 short:inset-y-2 short:pt-2`,
        children: [
          y.jsx(`button`, {
            type: `button`,
            "aria-expanded": j,
            "aria-label": j ? p.less : p.more_,
            onClick: () => M(!j),
            className: `grid h-9 shrink-0 place-items-center select-none row:hidden`,
            children: y.jsx(u, { name: `up`, className: `size-6 ${j ? `rotate-180` : `rotate-0`}` }),
          }),
          X?.pick
            ? y.jsxs(`div`, {
                role: `group`,
                "aria-label": p.ar.name,
                className: `mx-3 flex h-15 shrink-0 items-center gap-2 row:mx-5 short:mx-2 short:h-13`,
                children: [
                  [!0, !1].map((e) =>
                    y.jsx(
                      `button`,
                      {
                        type: `button`,
                        autoFocus: e,
                        onClick: () => no(e),
                        className: `btn flex-1 px-2! ${e ? `btn-gold` : `bg-white/10`}`,
                        children: e ? p.ar.small : p.ar.real,
                      },
                      e,
                    ),
                  ),
                  y.jsx(`button`, {
                    type: `button`,
                    "aria-label": p.close,
                    onClick: () => Z(null),
                    className: `${$} bg-white/10`,
                    children: y.jsx(u, { name: `close`, className: `size-6` }),
                  }),
                ],
              })
            : io.length + !!Y > 1 &&
              y.jsxs(`div`, {
                className: `slide mx-3 grid shrink-0 auto-cols-fr grid-flow-col gap-1 row:mx-5 short:mx-2`,
                style: { "--n": io.length + !!Y, "--at": io.findIndex(([e]) => e === ro) },
                children: [
                  io.map(([e, t]) =>
                    y.jsxs(
                      `button`,
                      {
                        type: `button`,
                        disabled: h && e !== `plan`,
                        "aria-pressed": ro === e,
                        onClick: () => ia(e),
                        className: `tab h-15 flex-col gap-0.5! short:h-13 px-1! text-xs ${ro === e ? `on` : ``}`,
                        children: [
                          y.jsx(u, {
                            name: { out: `building`, above: `above`, in: `sofa`, plan: `plan` }[e],
                            className: `size-7`,
                          }),
                          t,
                        ],
                      },
                      e,
                    ),
                  ),
                  Y &&
                    y.jsxs(`button`, {
                      type: `button`,
                      disabled: E.slug !== x || !!X,
                      "aria-label": p.ar.name,
                      title: p.ar.name,
                      onClick: () => no(),
                      className: `tab h-15 flex-col gap-0.5! px-1! text-xs short:h-13`,
                      children: [y.jsx(u, { name: `land`, className: `size-7` }), p.ar.tab],
                    }),
                ],
              }),
          (!I || B.length > 1) &&
            y.jsxs(`div`, {
              className: `flex shrink-0 ps-5 py-2 row:pt-5 short:ps-4 short:pt-2`,
              role: `group`,
              "aria-label": p.floors,
              children: [
                y.jsxs(`span`, {
                  className: `flex h-11 items-center gap-1.5 text-sm text-mist`,
                  children: [y.jsx(u, { name: `floors`, className: `size-7` }), p.floors],
                }),
                y.jsx(`div`, {
                  ref: an,
                  className: `levels flex min-w-0 flex-1 gap-1 overflow-x-auto px-3 row:flex-wrap short:flex-nowrap ${w.floors[1] > 14 ? `row:max-h-36` : ``}`,
                  children: I
                    ? B.map(([e], t) =>
                        y.jsx(
                          `button`,
                          {
                            type: `button`,
                            disabled: !z,
                            "aria-pressed": t === li,
                            "aria-label": a(e),
                            onClick: () => {
                              J && E.mode !== `in`
                                ? D((e) => ({ ...e, spot: t }))
                                : (J || (M(!1), tr(!1)), f.spot(t));
                            },
                            className: `tab size-11 shrink-0 rounded-full! p-0! font-display text-lg ${t === li ? `on` : `text-stone!`}`,
                            children: re(e + 1),
                          },
                          t,
                        ),
                      )
                    : Array.from({ length: w.floors[1] - w.floors[0] + 1 }, (e, t) => w.floors[0] + t).map(
                        (e) =>
                          y.jsx(
                            `button`,
                            {
                              type: `button`,
                              "aria-pressed": e === E.floor,
                              "aria-label": a(e),
                              onClick: () => (f ? f.floor(e) : D((t) => ({ ...t, floor: e }))),
                              className: `tab size-11 shrink-0 rounded-full! p-0! font-display text-lg ${e === E.floor ? `on` : `text-stone!`}`,
                              children: re(e + 1),
                            },
                            e,
                          ),
                      ),
                }),
              ],
            }),
          y.jsxs(`div`, {
            inert: N && !j && !I,
            className: `grid min-h-0 gap-7 overflow-y-auto overscroll-contain px-6 pt-4 short:px-4 short:pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]`,
            children: [
              dn.length > 0 && y.jsx(et, { of: dn, className: `text-sm text-stone/90` }),
              oi.length > 0 &&
                y.jsxs(y.Fragment, {
                  children: [
                    !I && q.length > 1 && y.jsx(b, { apts: q, apt: A, setApt: rr }),
                    y.jsx(`dl`, {
                      className: `-mx-2 grid grid-cols-2 gap-2`,
                      children: si.counts.map(([e, t]) =>
                        y.jsxs(
                          `div`,
                          {
                            className: `group grid grid-cols-[auto_1fr] items-center gap-x-2 rounded-[1.4rem] bg-[linear-gradient(150deg,rgb(255_255_255/.1),rgb(255_255_255/.03))] px-3.5 py-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)] short:px-3`,
                            children: [
                              y.jsx(u, {
                                name: { bed: `bed`, living: `sofa`, kitchen: `kitchen`, bath: `bath` }[e],
                                className: `col-start-1 row-span-2 row-start-1 size-9`,
                              }),
                              y.jsxs(`dt`, {
                                className: `col-start-2 row-start-2 text-sm text-mist`,
                                children: [p.count[e], !d && t > 1 && `s`],
                              }),
                              y.jsx(`dd`, {
                                className: `col-start-2 row-start-1 font-display text-2xl leading-tight font-extrabold`,
                                children: re(t),
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                    y.jsxs(`div`, {
                      children: [
                        y.jsxs(`h3`, {
                          className: `flex items-baseline justify-between font-display text-lg font-extrabold`,
                          children: [
                            y.jsx(`span`, { children: I ? i(p.rooms, a(B[G][0])) : p.rooms }),
                            y.jsx(`span`, {
                              className: `font-body text-sm font-medium text-mist`,
                              children: te(si.area),
                            }),
                          ],
                        }),
                        y.jsx(`ul`, {
                          className: `-mx-3 mt-1`,
                          children: oi.map((e) =>
                            y.jsx(
                              `li`,
                              {
                                children: y.jsxs(`button`, {
                                  type: `button`,
                                  disabled: h,
                                  "aria-current": e.id === E.room || void 0,
                                  onClick: () => ra(e),
                                  className: `flex min-h-12 w-full items-center gap-3.5 rounded-[1.2rem] px-3 text-start transition-colors duration-200 select-none active:bg-white/10 ${e.id === E.room ? `bg-white/10 font-bold text-gold` : `[--icon:var(--color-mist)] hover:bg-white/8`}`,
                                  children: [
                                    y.jsx(u, { name: _[e.kind].icon, className: `turn size-7` }),
                                    y.jsx(`span`, { className: `flex-1`, children: t(e) }),
                                    y.jsx(`span`, {
                                      className: `text-sm text-mist`,
                                      children: te(Math.round(l(e) * 10) / 10),
                                    }),
                                  ],
                                }),
                              },
                              e.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                    !h &&
                      !I &&
                      y.jsxs(`div`, {
                        role: `group`,
                        "aria-label": p.finish,
                        children: [
                          y.jsxs(`h3`, {
                            className: `flex items-center gap-2.5 font-display text-lg font-extrabold`,
                            children: [y.jsx(u, { name: `palette`, className: `size-7` }), p.finish],
                          }),
                          y.jsx(`div`, {
                            className: `-mx-3 mt-1`,
                            children: le.map((e, t) =>
                              y.jsxs(
                                `button`,
                                {
                                  type: `button`,
                                  "aria-pressed": t === ir,
                                  onClick: () => {
                                    ar(t), M(!1), f?.style(t);
                                  },
                                  className: `flex min-h-12 w-full items-center gap-3.5 rounded-[1.2rem] px-3 text-start transition-colors duration-200 select-none active:bg-white/10 ${t === ir ? `bg-white/10 font-bold text-gold` : `[--icon:var(--color-mist)] hover:bg-white/8`}`,
                                  children: [
                                    y.jsx(`span`, {
                                      className: `flex -space-x-2 rtl:space-x-reverse`,
                                      children: e.chip.map((e) =>
                                        y.jsx(
                                          `i`,
                                          {
                                            className: `size-6 rounded-full shadow-[0_0_0_1.5px_rgb(255_255_255/.35)]`,
                                            style: { background: e },
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                    ae(e),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                  ],
                }),
              y.jsxs(`a`, {
                href: se(
                  d
                    ? `سلام نوآرا، در بارهٔ «${T.name}»${I ? `` : ` (${a(E.floor)})`} معلومات می‌خواهم.`
                    : `Hello NawAra, I would like to know more about "${T.name}"${I ? `` : ` (${a(E.floor)})`}.`,
                ),
                target: `_blank`,
                rel: `noopener`,
                className: `btn bg-white/10 shadow-[inset_0_0_0_1.5px_var(--color-gold)] hover:bg-white/15`,
                children: [y.jsx(u, { name: `chat`, className: `size-7` }), p.ask],
              }),
              y.jsx(`p`, { className: `text-xs leading-6 text-mist`, children: I ? p.model : p.sample }),
            ],
          }),
        ],
      }),
    ],
  });
}
var st = () => matchMedia(`(width < 35rem) or ((width < 48rem) and (height >= 30rem))`).matches,
  ct = 168,
  lt = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function ut({ ref: e, onMove: t, onKey: n, className: r }) {
  let i = v.useRef(null),
    a = v.useRef();
  (a.current = t), v.useEffect(() => () => a.current(0, 0), []);
  let o = (e) => {
      let n = e.currentTarget.getBoundingClientRect(),
        r = n.width * 0.26,
        i = (e.clientX - n.left - n.width / 2) / r,
        a = (e.clientY - n.top - n.height / 2) / r,
        o = Math.hypot(i, a),
        s = o < 0.14 ? 0 : 1 / Math.max(1, o);
      t(-a * s, i * s, 1);
    },
    s = (e) => {
      e.pointerId === i.current && ((i.current = null), delete e.currentTarget.dataset.on, t(0, 0));
    },
    c = (e, t) => {
      let r = { ArrowUp: `up`, ArrowDown: `down`, ArrowLeft: `left`, ArrowRight: `right` }[e.key];
      r && (e.preventDefault(), n(r, t));
    };
  return y.jsxs(`div`, {
    ref: e,
    dir: `ltr`,
    role: `group`,
    tabIndex: 0,
    "aria-label": p.stick,
    title: p.stick,
    className: `grab stick ${r}`,
    onContextMenu: (e) => e.preventDefault(),
    onPointerDown: (e) => {
      i.current === null &&
        ((i.current = e.pointerId),
        e.currentTarget.setPointerCapture(e.pointerId),
        (e.currentTarget.dataset.on = ``),
        o(e));
    },
    onPointerMove: (e) => e.pointerId === i.current && o(e),
    onPointerUp: s,
    onPointerCancel: s,
    onLostPointerCapture: s,
    onKeyDown: (e) => c(e, !0),
    onKeyUp: (e) => c(e, !1),
    onBlur: () => [`up`, `down`, `left`, `right`].forEach((e) => n(e, !1)),
    children: [
      [
        `-translate-y-13`,
        `translate-x-13 rotate-90`,
        `translate-y-13 rotate-180`,
        `-translate-x-13 -rotate-90`,
      ].map((e) => y.jsx(u, { name: `up`, className: `size-5 ${e}` }, e)),
      y.jsx(`i`, { className: `knob` }),
    ],
  });
}
function dt({ bar: e, route: n, tour: r, hold: i, visit: a, end: o }) {
  let s = n[r.i];
  return y.jsxs(`div`, {
    ref: e,
    role: `group`,
    "aria-label": p.tour,
    className: `glass pointer-events-auto w-full max-w-md rounded-[1.9rem] px-3 pt-3 pb-0.5 [--fill:rgb(11_26_46/.76)]`,
    children: [
      y.jsxs(`div`, {
        className: `flex items-center gap-3`,
        children: [
          y.jsx(`button`, {
            type: `button`,
            onClick: () => i(!r.go),
            "aria-label": r.go ? p.pause : p.play,
            className: `btn size-12 min-h-0 shrink-0 rounded-full bg-white/10 p-0!`,
            children: y.jsx(u, { name: r.go ? `pause` : `play`, className: `size-7` }),
          }),
          y.jsxs(`p`, {
            "aria-live": `polite`,
            className: `min-w-0 flex-1 truncate font-display text-lg leading-loose font-extrabold`,
            children: [
              t(s),
              y.jsx(`span`, {
                className: `ms-2.5 font-body text-sm font-medium text-mist`,
                children: te(Math.round(l(s) * 10) / 10),
              }),
            ],
          }),
          y.jsx(`button`, {
            type: `button`,
            onClick: o,
            "aria-label": p.endTour,
            className: `btn size-11 min-h-0 shrink-0 rounded-full bg-white/10 p-0!`,
            children: y.jsx(u, { name: `close`, className: `size-6` }),
          }),
        ],
      }),
      y.jsx(`div`, {
        className: `flex gap-1 px-1`,
        children: n.map((e, n) =>
          y.jsx(
            `button`,
            {
              type: `button`,
              onClick: () => a(n),
              "aria-label": t(e),
              title: t(e),
              "aria-current": n === r.i ? `step` : void 0,
              className: `chapter`,
              style: n === r.i ? void 0 : { "--p": +(n < r.i) },
              children: y.jsx(`i`, {}),
            },
            e.id,
          ),
        ),
      }),
    ],
  });
}
function en({ src: e, name: t }) {
  let [n, r] = v.useState(!1),
    i = v.useRef(),
    a = v.useRef([0.5, 0.5]),
    o = `max-h-[calc(100dvh-18rem)] row:max-h-[calc(100dvh-13rem)] short:max-h-[calc(100dvh-8rem)]`;
  return (
    v.useLayoutEffect(() => {
      let e = i.current;
      n &&
        e.scrollTo(
          a.current[0] * e.scrollWidth - e.clientWidth / 2,
          a.current[1] * e.scrollHeight - e.clientHeight / 2,
        );
    }, [n]),
    y.jsx(`div`, {
      ref: i,
      dir: `ltr`,
      className: `w-full max-w-5xl overflow-auto rounded-card bg-white ${o}`,
      children: y.jsx(`button`, {
        type: `button`,
        "aria-label": `${t}. ${n ? p.farther : p.closer}`,
        "aria-pressed": n,
        className: `block ${n ? `w-[240%] cursor-zoom-out` : `w-full cursor-zoom-in`}`,
        onClick: (e) => {
          let t = e.currentTarget.getBoundingClientRect();
          (a.current = e.detail
            ? [(e.clientX - t.left) / t.width, (e.clientY - t.top) / t.height]
            : [0.5, 0.5]),
            r(!n);
        },
        children: y.jsx(`img`, {
          src: e,
          alt: t,
          draggable: `false`,
          className: n ? `w-full max-w-none` : `mx-auto w-full object-contain ${o}`,
        }),
      }),
    })
  );
}
function b({ apts: e, apt: t, setApt: n, names: r = p.apt, className: i = `` }) {
  return y.jsx(`div`, {
    className: `slide grid w-full max-w-sm grid-cols-2 gap-1 rounded-btn bg-[rgb(6_15_28/.45)] p-1.5 ${i}`,
    style: { "--n": 2, "--at": e.indexOf(t), "--pad": `.375rem` },
    children: e.map((e) =>
      y.jsx(
        `button`,
        {
          type: `button`,
          "aria-pressed": e === t,
          onClick: () => n(e),
          className: `tab ${e === t ? `on` : ``}`,
          children: r[e],
        },
        e,
      ),
    ),
  });
}
export { ot as default };
