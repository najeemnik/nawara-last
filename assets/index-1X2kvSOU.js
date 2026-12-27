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
    ]),
) => i.map((i) => d[i]);
import {
  $ as e,
  E as t,
  H as n,
  K as r,
  M as i,
  N as a,
  Q as o,
  T as s,
  V as c,
  Z as l,
  _ as u,
  a as d,
  c as f,
  ct as p,
  d as m,
  dt as h,
  f as g,
  ft as _,
  g as v,
  gt as y,
  h as b,
  i as x,
  it as S,
  k as C,
  l as w,
  lt as T,
  m as ee,
  n as E,
  o as D,
  p as O,
  pt as k,
  r as A,
  s as te,
  t as j,
  u as ne,
  ut as re,
  v as ie,
  w as ae,
  z as oe,
} from "./src-DiA8kKUS.js";
import {
  _ as se,
  d as ce,
  f as le,
  g as ue,
  h as M,
  n as de,
  p as N,
  r as P,
  s as F,
  t as et,
  u as I,
} from "./stuff-DfcyN_ng.js";
var L = y(k(), 1),
  tt = y(h(), 1),
  nt = {
    login: `وقت ورود تمام شد. رمز را بزنید و باز ذخیره کنید؛ تغییرها سر جایش است.`,
    password: `یوزرنیم یا رمز درست نیست.`,
    badcode: `این کود درست نیست یا یک بار استفاده شده. کود بعدی اپ را بنویسید.`,
    again: `یک بار دیگر داخل شوید.`,
    user: `یوزرنیم درست نیست: از ۳ تا ۴۰ حرف انگلیسی یا عدد، بی فاصله.`,
    weak: `رمز درست نیست: ۱۲ حرف یا بیشتر، انگلیسی، بی فاصله.`,
    phone: `این کلید درست نیست. بسته کنید و باز بزنید.`,
    wait: `چند بار غلط شد. چند دقیقه بعد دوباره امتحان کنید.`,
    closed: `یوزرنیم، رمز یا کلید تلفون پنل هنوز در سرور مانده نشده.`,
    storage: `جای ذخیره در سرور هنوز ساخته نشده.`,
    size: `فایل برای سرور کلان است.`,
    slug: `این نام پیش از این استفاده شده.`,
    gone: `این پروژه در جای دیگر عوض شده. به لیست برگردید و از نو بازش کنید.`,
    full: `جای پروژه‌های پنل پر است.`,
    nameFa: `نام پروژه را بنویسید.`,
    floors: `شمار منزل‌ها را درست کنید.`,
    land: `اندازهٔ زمین را درست کنید.`,
    landM2: `متراژ زمین را درست کنید.`,
    look: `قطعه‌های رنگ‌شده بیش از اندازه زیاد است. بعضی را مثل فایل بسازید و باز ذخیره کنید.`,
  };
async function R(e, t, n) {
  let r = await fetch(`/api/panel?${new URLSearchParams(t)}`, {
      method: e,
      body: n,
      cache: e === `GET` ? `no-store` : void 0,
    }).catch(() => {
      throw Error(`انترنت قطع است. چیزی گم نشده؛ دوباره امتحان کنید.`);
    }),
    i = await r.json().catch(() => ({}));
  if (!r.ok)
    throw Object.assign(Error(nt[i.error] ?? `سرور جواب درست نداد. دوباره امتحان کنید.`), {
      status: r.status,
      id: i.error,
    });
  return i;
}
var rt = (e) => `/api/panel?do=file&name=${e}`,
  it = _(),
  at = (e) => e.toLocaleString(`fa-AF`, { useGrouping: !1 });
function ot(e) {
  let t = e
    .replace(/[۰-۹٠-٩]/g, (e) => e.charCodeAt(0) & 15)
    .replace(/\s|[٬,،](?=\d{3}(?!\d))/g, ``)
    .replace(/[٫,،]/, `.`);
  return t === `` ? null : Number(t);
}
var z = re(),
  st = navigator.maxTouchPoints > 1 && /iP|Mac/.test(navigator.userAgent) ? void 0 : `.glb,model/gltf-binary`,
  ct = ({ label: e, value: t, onChange: n, note: r, ...i }) =>
    z.jsxs(`label`, {
      className: `block text-sm text-mist`,
      children: [
        e,
        z.jsx(`input`, {
          value: t ?? ``,
          onChange: (e) => n(e.target.value),
          className: `field mt-1.5`,
          ...i,
        }),
        r && z.jsx(`span`, { className: `mt-1 block text-xs leading-5`, children: r }),
      ],
    }),
  lt = `flex min-h-13 w-full items-center gap-3 px-4 text-start`,
  ut = `transition-colors duration-200 select-none hover:bg-white/6 active:bg-white/12`,
  dt = ({ label: e, note: t }) =>
    z.jsxs(`span`, {
      className: `min-w-0 flex-1 py-2.5 leading-6`,
      children: [e, t && z.jsx(`span`, { className: `block text-xs leading-5 text-mist`, children: t })],
    }),
  B = ({ title: e, end: t, note: n, warn: r, bare: i, children: a }) =>
    z.jsxs(`section`, {
      "aria-label": e,
      className: `min-w-0`,
      children: [
        e &&
          z.jsxs(`div`, {
            className: `flex min-h-11 items-center justify-between gap-3 px-4`,
            children: [z.jsx(`h2`, { className: `text-sm font-semibold text-mist`, children: e }), t],
          }),
        i ? a : z.jsx(`div`, { className: `box`, children: a }),
        (r || n) &&
          z.jsx(`p`, {
            className: `px-4 pt-2 text-xs leading-5 ${r ? `text-gold` : `text-mist`}`,
            children: r || n,
          }),
      ],
    });
function V({
  icon: e,
  label: t,
  note: n,
  value: r,
  onClick: i,
  act: a,
  children: o,
  className: s = ``,
  ...c
}) {
  let l = z.jsxs(z.Fragment, {
    children: [
      e && z.jsx(p, { name: e, className: `size-7` }),
      z.jsx(dt, { label: t, note: n }),
      r != null && z.jsx(`span`, { className: `shrink-0 text-mist`, children: r }),
      o,
      i && !a && z.jsx(p, { name: `up`, className: `size-5.5 -rotate-90 [--icon:var(--color-mist)]` }),
    ],
  });
  return i
    ? z.jsx(`button`, {
        type: `button`,
        onClick: i,
        className: `${lt} ${ut} disabled:opacity-40 ${s}`,
        ...c,
        children: l,
      })
    : z.jsx(`div`, { className: `${lt} ${s}`, children: l });
}
var en = ({ label: e, wide: t = `w-11`, value: n, onChange: r, ...i }) =>
    z.jsxs(`label`, {
      className: `group ${lt} cursor-text transition-colors duration-200 focus-within:bg-white/8`,
      children: [
        z.jsx(`span`, {
          className: `${t} shrink-0 text-mist transition-colors duration-200 group-focus-within:text-gold`,
          children: e,
        }),
        z.jsx(`input`, {
          value: n ?? ``,
          onChange: (e) => r(e.target.value),
          className: `h-13 min-w-0 flex-1 bg-transparent outline-none placeholder:text-mist`,
          ...i,
        }),
      ],
    }),
  tn = ({ icon: e, label: t, onPick: n, ...r }) =>
    z.jsxs(`label`, {
      className: `${lt} ${ut} relative cursor-pointer has-disabled:opacity-40 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-gold`,
      children: [
        z.jsx(`input`, {
          type: `file`,
          onChange: (e) => {
            let t = e.target.files[0];
            (e.target.value = ``), t && n(t);
          },
          className: `sr-only`,
          ...r,
        }),
        z.jsx(p, { name: e, className: `size-7` }),
        z.jsx(dt, { label: t }),
      ],
    }),
  nn = ({ children: e = `مثل اول`, ...t }) =>
    z.jsxs(`button`, {
      type: `button`,
      className: `link min-h-9! gap-1.5! text-sm`,
      ...t,
      children: [z.jsx(p, { name: `turn`, className: `size-5` }), e],
    });
function H({ unit: e, value: t, min: n, max: r, whole: i, need: a, onChange: o, className: s = ``, ...c }) {
  let [u, d] = L.useState(null),
    f = (e) => Math.min(r, Math.max(n, i ? Math.round(e) : e)),
    p = u === null ? null : ot(u),
    m = p !== null && p !== f(p),
    h = (e) => {
      d(e);
      let t = ot(e);
      (t === null ? !a : t === f(t)) && o(t);
    };
  return z.jsxs(`span`, {
    className: `flex h-10 shrink-0 items-center gap-1.5 rounded-[1rem] bg-[rgb(6_15_28/.45)] px-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/.1)] focus-within:shadow-[inset_0_0_0_2px_var(--color-gold)] ${s}`,
    children: [
      z.jsx(`input`, {
        inputMode: i ? `numeric` : `decimal`,
        autoComplete: `off`,
        "aria-invalid": m,
        value: u ?? (t == null ? `` : l(t)),
        onFocus: () => d(t == null ? `` : at(t)),
        onChange: (e) => h(e.target.value),
        onBlur: () => {
          d(null), m && !Number.isNaN(p) && o(f(p));
        },
        onKeyDown: (e) => {
          e.key === `Enter` && e.target.blur();
        },
        className: `min-w-0 flex-1 bg-transparent text-end font-semibold outline-none placeholder:font-normal placeholder:text-mist aria-invalid:text-[#f0a79c]`,
        ...c,
      }),
      e && z.jsx(`span`, { className: `text-sm text-mist`, children: e }),
    ],
  });
}
var rn = ({ label: e, note: t, wide: n = `w-24`, ...r }) =>
  z.jsxs(`label`, {
    className: lt,
    children: [z.jsx(dt, { label: e, note: t }), z.jsx(H, { className: n, ...r })],
  });
function U({ label: e, say: t, value: n, min: r, max: i, onChange: a, className: o = ``, ...s }) {
  let c = (e) => (e - r) / (i - r || 1),
    [l, u] = r < 0 ? [c(0), c(n)].sort((e, t) => e - t) : [-1, c(n)];
  return z.jsx(`input`, {
    type: `range`,
    "aria-label": e,
    "aria-valuetext": t,
    min: r,
    max: i,
    value: n,
    onChange: (e) => a(+e.target.value),
    className: `range min-w-0 flex-1 ${o}`,
    style: { "--a": l, "--b": u },
    ...s,
  });
}
var an = ({
  label: e,
  unit: t = `متر`,
  show: n,
  say: r = n,
  value: i,
  min: a,
  max: o,
  disabled: s,
  onChange: c,
  ...u
}) =>
  z.jsxs(`div`, {
    className: lt,
    children: [
      z.jsx(`span`, { className: `w-21 shrink-0 leading-6 whitespace-nowrap`, children: e }),
      z.jsx(U, {
        label: e,
        say: r ?? `${l(i)} ${t}`,
        value: i,
        min: a,
        max: o,
        disabled: s,
        onChange: c,
        ...u,
      }),
      n === void 0
        ? z.jsx(H, {
            need: !0,
            unit: t,
            "aria-label": `${e}، ${t}`,
            value: i,
            min: a,
            max: o,
            disabled: s,
            onChange: c,
            className: `w-23 px-2.5!`,
          })
        : z.jsx(`output`, { className: `w-17 shrink-0 text-end text-sm font-semibold`, children: n }),
    ],
  });
function on({ label: e, note: t, value: n, onChange: r }) {
  return z.jsxs(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": n,
    onClick: () => r(!n),
    className: `${lt} ${ut}`,
    children: [
      z.jsx(dt, { label: e, note: t }),
      z.jsx(`i`, {
        className: `relative h-8 w-13 shrink-0 rounded-full transition-colors duration-200 ${n ? `bg-gold` : `bg-white/20`}`,
        children: z.jsx(`i`, {
          className: `absolute top-1 right-1 size-6 rounded-full bg-white shadow transition-transform duration-200 ${n ? `-translate-x-5` : ``}`,
        }),
      }),
    ],
  });
}
function sn({ label: e, name: t = e, cols: n = `grid-cols-3`, options: r, value: i, onChange: a }) {
  let o = r.length < 5;
  return z.jsxs(`div`, {
    role: `group`,
    "aria-label": t,
    children: [
      e && z.jsx(`p`, { className: `mb-2`, children: e }),
      z.jsx(`div`, {
        className: o ? `seg slide grid auto-cols-fr grid-flow-col gap-1` : `grid gap-1.5 ${n}`,
        style: o ? { "--n": r.length, "--at": r.findIndex(([e]) => e === i) } : void 0,
        children: r.map(([e, t]) =>
          z.jsx(
            `button`,
            {
              type: `button`,
              "aria-pressed": e === i,
              onClick: () => a(e),
              className: `tab px-0.5! text-sm leading-5 ${o ? `` : `bg-white/8 [&.on]:bg-white/18 [&.on]:text-stone [&.on]:[background-image:none] [&.on]:shadow-[inset_0_0_0_2px_var(--color-gold)]`} ${e === i ? `on` : ``}`,
              children: t,
            },
            e,
          ),
        ),
      }),
    ],
  });
}
var cn = `grid grid-cols-4 gap-x-2.5 gap-y-3.5`,
  ln = ({ name: e, on: t, dot: n, children: r, ...i }) =>
    z.jsxs(`button`, {
      type: `button`,
      "aria-pressed": t,
      className: `relative grid min-w-0 content-start gap-1.5 text-center text-xs leading-5 transition-transform duration-200 select-none active:scale-95 ${t ? `font-bold text-gold` : ``}`,
      ...i,
      children: [
        r,
        z.jsx(`span`, { dir: `auto`, className: `line-clamp-2 break-words`, children: e }),
        n &&
          z.jsx(`i`, {
            className: `absolute end-1.5 top-1.5 size-3 rounded-full bg-gold shadow-[0_0_0_2.5px_var(--color-ink)]`,
          }),
      ],
    });
function un({ title: e, note: t, end: n, onBack: r, children: i }) {
  let a = L.useRef(),
    o = L.useRef();
  return (
    (o.current = r),
    L.useEffect(() => {
      let e = (e) => {
        e.key === `Escape` && o.current();
      };
      return addEventListener(`keydown`, e), () => removeEventListener(`keydown`, e);
    }, []),
    L.useEffect(() => {
      let e = document.activeElement;
      if (e?.closest(`#panel`))
        return a.current.focus({ preventScroll: !0 }), () => e.focus({ preventScroll: !0 });
    }, []),
    it.createPortal(
      z.jsxs(`section`, {
        "data-page": !0,
        "aria-label": e,
        className: `page absolute inset-0 flex flex-col`,
        children: [
          z.jsxs(`header`, {
            className: `flex h-20 shrink-0 items-center gap-3 px-3.5`,
            children: [
              z.jsx(`button`, {
                ref: a,
                type: `button`,
                "aria-label": `برگشت`,
                title: `برگشت`,
                onClick: r,
                className: `btn size-12 min-h-0 shrink-0 bg-white/10 p-0!`,
                children: z.jsx(p, { name: `up`, className: `size-7 rotate-90` }),
              }),
              z.jsxs(`div`, {
                role: `status`,
                className: `min-w-0 flex-1`,
                children: [
                  z.jsx(`h2`, {
                    className: `truncate font-display text-lg leading-8 font-extrabold`,
                    children: e,
                  }),
                  t &&
                    z.jsx(`p`, {
                      className: `truncate text-sm leading-5 text-mist`,
                      children: z.jsx(`bdi`, { children: t }),
                    }),
                ],
              }),
              n,
            ],
          }),
          z.jsx(`div`, { className: `${dn} pt-1`, children: i }),
        ],
      }),
      document.getElementById(`panel`),
    )
  );
}
var dn = `grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start gap-3 overflow-y-auto overscroll-contain px-3.5 pb-[max(1.5rem,env(safe-area-inset-bottom))]`,
  er = ({ label: e, icon: t, options: n, value: r, onChange: i, ...a }) =>
    z.jsxs(`span`, {
      className: `mark pointer-events-auto relative h-12 min-w-0 rounded-full!`,
      children: [
        z.jsx(p, { name: t, className: `turn absolute start-3.5 size-6.5 max-sm:hidden` }),
        z.jsxs(`select`, {
          "aria-label": e,
          title: e,
          value: r ?? ``,
          onChange: (e) => i(e.target.value),
          className: `pick h-12 min-w-0 cursor-pointer truncate rounded-full ps-4 pe-8.5 sm:ps-12 sm:pe-10`,
          ...a,
          children: [
            r == null && z.jsx(`option`, { value: ``, hidden: !0, children: e }),
            n.map(([e, t]) => z.jsx(`option`, { value: e, children: t }, e)),
          ],
        }),
        z.jsx(p, {
          name: `up`,
          className: `absolute end-3 size-4.5 rotate-180 [--icon:var(--color-mist)] sm:end-3.5`,
        }),
      ],
    });
function tr({ label: e, note: t, value: n, auto: r, busy: i, onPick: a, onClear: o }) {
  let s = n instanceof Blob,
    c = L.useMemo(() => (s ? URL.createObjectURL(n) : n), [s, n]);
  L.useEffect(
    () => () => {
      s && URL.revokeObjectURL(c);
    },
    [s, c],
  );
  let [l, u] = L.useState(!1);
  return z.jsxs(`div`, {
    role: `group`,
    "aria-label": e,
    "data-drop": !0,
    onDragOver: () => u(!i),
    onDragLeave: (e) => {
      e.currentTarget.contains(e.relatedTarget) || u(!1);
    },
    onDrop: (e) => {
      u(!1);
      let t = e.dataTransfer.files[0];
      t && !i && a(t);
    },
    className: `relative min-w-0`,
    children: [
      z.jsxs(`label`, {
        className: `group block cursor-pointer select-none`,
        children: [
          z.jsx(`input`, {
            type: `file`,
            accept: `image/jpeg,image/png,image/webp`,
            disabled: i,
            "aria-label": `${e}، انتخاب عکس`,
            onChange: (e) => {
              let t = e.target.files[0];
              (e.target.value = ``), t && a(t);
            },
            className: `peer sr-only`,
          }),
          z.jsxs(`span`, {
            className: `relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[1.6rem] transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold ${l ? `bg-gold/25` : c ? `bg-white` : `bg-white/7 group-hover:bg-white/12`} ${c || r ? `` : `border-2 border-dashed border-white/20`}`,
            children: [
              c || r
                ? z.jsx(`img`, {
                    src: c || r,
                    alt: ``,
                    className: `absolute inset-0 size-full object-cover ${c ? `` : `opacity-60`}`,
                  })
                : null,
              !c &&
                z.jsx(`span`, {
                  className: `relative grid size-12 place-items-center rounded-full bg-ink/75`,
                  children: z.jsx(p, { name: `picture`, className: `size-7` }),
                }),
            ],
          }),
          z.jsxs(`span`, {
            className: `mt-2 block px-1 leading-6 font-semibold`,
            children: [
              e,
              z.jsx(`span`, {
                className: `block text-xs leading-5 font-normal text-mist`,
                children: c ? `عکس شما` : t,
              }),
            ],
          }),
        ],
      }),
      c &&
        z.jsx(`button`, {
          type: `button`,
          disabled: i,
          "aria-label": `برداشتن ${e}`,
          title: `برداشتن`,
          onClick: o,
          className: `mark absolute! end-2 top-2 size-10 justify-center rounded-full!`,
          children: z.jsx(p, { name: `trash`, className: `size-6` }),
        }),
    ],
  });
}
var W =
    `#ffffff.#f5f3ee.#ece6da.#e3dccb.#d8cebd.#c9bca4.#b3a58c.#a3957f.#e6e8ea.#cdd1d5.#b0b5ba.#8e949a.#6d7379.#4e5358.#33373b.#15171a.#e2c49a.#cfa877.#b58a58.#966a40.#7a5232.#6b4428.#4f3222.#3a2a22.#f0c9b0.#dd9d78.#c97a50.#b35c3a.#9c4f35.#7f3c2a.#8d2f2a.#5d2220.#f4e2a6.#e6c566.#d8b06a.#c0954f.#a37a35.#7f6a34.#8a8a52.#5c6340.#d5e0c4.#a9bd8e.#7d9a63.#4c6a3a.#36513a.#2b4a45.#3f7f7a.#7fb0a8.#d3e2ec.#a7c4d8.#739cba.#4a7698.#2f5a80.#22364f.#17314f.#3f3a5a`.split(
      `.`,
    ),
  nr = (e) => {
    let t = [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16));
    return [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map(
      (e) =>
        `#${t
          .map((t) =>
            Math.round(e < 0 ? t * (1 + e) : t + (255 - t) * e)
              .toString(16)
              .padStart(2, `0`),
          )
          .join(``)}`,
    );
  },
  rr = (e) =>
    e
      ? `shadow-[0_0_0_2px_var(--color-ink),0_0_0_4px_var(--color-gold)]`
      : `shadow-[0_0_0_1.5px_rgb(255_255_255/.3)]`,
  ir = ({ color: e, on: t, onChange: n }) =>
    z.jsx(`button`, {
      type: `button`,
      "aria-label": `رنگ ${e}`,
      "aria-pressed": t,
      onClick: () => n(e),
      className: `grid h-11 min-w-0 place-items-center`,
      children: z.jsx(`i`, { className: `size-7 rounded-full ${rr(t)}`, style: { background: e } }),
    }),
  ar = ({ label: e, now: t, on: n, onChange: r }) =>
    z.jsxs(`label`, {
      className: `relative grid h-11 min-w-8 cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-gold`,
      title: `هر رنگ دیگر`,
      children: [
        z.jsx(`input`, {
          type: `color`,
          value: t,
          onChange: (e) => r(e.target.value),
          "aria-label": `${e}، هر رنگ دیگر`,
          className: `absolute inset-0 size-full cursor-pointer opacity-0`,
        }),
        z.jsx(`i`, {
          className: `grid size-7 place-items-center rounded-full bg-[conic-gradient(#d2554a,#e6c566,#7d9a63,#3f7f7a,#4a7698,#80609c,#d2554a)] ${n ? rr(!0) : ``}`,
          children: z.jsx(`i`, {
            className: `size-3.5 rounded-full shadow-[0_0_0_2px_var(--color-ink)]`,
            style: { background: t },
          }),
        }),
      ],
    }),
  G = ({ label: e, colors: t, value: n, onChange: r }) =>
    z.jsx(B, {
      bare: !0,
      title: e,
      children: z.jsx(`div`, {
        role: `group`,
        "aria-label": e,
        className: `grid grid-cols-8 overflow-hidden rounded-[1.4rem]`,
        children: t.map((e, t) =>
          z.jsx(
            `button`,
            {
              type: `button`,
              "aria-label": `رنگ ${e}`,
              "aria-pressed": e === n,
              onClick: () => r(e),
              className: `h-9.5 focus-visible:-outline-offset-3 ${e === n ? `shadow-[inset_0_0_0_3px_var(--color-gold),inset_0_0_0_5.5px_var(--color-ink)]` : ``}`,
              style: { background: e },
            },
            t,
          ),
        ),
      }),
    });
function or({ value: e, first: t, used: n = [], onChange: r }) {
  let i = e ?? t,
    [a, o] = L.useState(i),
    [s, c] = L.useState(null),
    l = (e) => {
      o(e), r(e);
    },
    u = (e) => {
      c(e);
      let t = e.trim().replace(/^#?/, `#`).toLowerCase();
      /^#[0-9a-f]{6}$/.test(t) && l(t);
    };
  return z.jsxs(z.Fragment, {
    children: [
      z.jsx(G, { label: `رنگ‌ها`, colors: W, value: i, onChange: l }),
      z.jsx(G, { label: `روشن‌تر و تیره‌تر`, colors: nr(a), value: i, onChange: r }),
      n.length > 0 &&
        z.jsx(B, {
          title: `رنگ‌های همین بلاک`,
          children: z.jsx(`div`, {
            className: `grid grid-cols-8 px-2 py-1`,
            children: n.map((e) => z.jsx(ir, { color: e, on: e === i, onChange: l }, e)),
          }),
        }),
      z.jsx(B, {
        children: z.jsxs(`div`, {
          className: lt,
          children: [
            z.jsxs(`label`, {
              className: `flex min-w-0 flex-1 items-center gap-3`,
              children: [
                `کود رنگ`,
                z.jsx(`input`, {
                  dir: `ltr`,
                  maxLength: 7,
                  autoCapitalize: `none`,
                  autoCorrect: `off`,
                  spellCheck: !1,
                  value: s ?? i,
                  onChange: (e) => u(e.target.value),
                  onBlur: () => c(null),
                  className: `h-9 min-w-0 flex-1 rounded-[.9rem] bg-[rgb(6_15_28/.45)] px-3 text-center font-semibold outline-none focus:shadow-[inset_0_0_0_2px_var(--color-gold)]`,
                }),
              ],
            }),
            z.jsx(ar, { label: `رنگ`, now: i, onChange: l }),
          ],
        }),
      }),
    ],
  });
}
var sr = [`#f5f3ee`, `#d8cebd`, `#a3957f`, `#6b4428`, `#3a3330`, `#22364f`, `#4c6a3a`, `#9c4f35`],
  cr = ({ label: e, value: t, first: n, onChange: r }) =>
    z.jsxs(`div`, {
      role: `group`,
      "aria-label": e,
      className: `px-4 pt-1.5 pb-2`,
      children: [
        z.jsxs(`div`, {
          className: `flex min-h-10 items-center justify-between gap-3`,
          children: [
            e,
            t
              ? z.jsx(nn, { onClick: () => r(void 0) })
              : z.jsx(`span`, { className: `text-sm text-mist`, children: `مثل طرح` }),
          ],
        }),
        z.jsxs(`div`, {
          className: `-mx-1.5 grid grid-cols-9`,
          children: [
            sr.map((e) => z.jsx(ir, { color: e, on: e === t, onChange: r }, e)),
            z.jsx(ar, { label: e, now: t ?? n, on: t && !sr.includes(t), onChange: r }),
          ],
        }),
      ],
    }),
  lr = { plane: `#7ca24a`, poplar: `#4a7434`, blossom: `#f0cdd0` };
function ur({ land: e, foot: t, trees: n, kind: r, onChange: i }) {
  let a = L.useRef(),
    o = L.useRef(null),
    [s, c] = L.useState(null),
    u = (e) => {
      let t = new DOMPoint(e.clientX, e.clientY).matrixTransform(a.current.getScreenCTM().inverse());
      return [Math.round(t.x * 10) / 10, Math.round(t.y * 10) / 10];
    },
    d = ([n, r]) => ne(e, [n, r]) && f(n, r, t),
    p = Math.min(33, Math.ceil((Math.max(Math.abs(e.x) + e.w / 2, Math.abs(e.z) + e.d / 2) + 1.5) / 4) * 4),
    m = (e) => {
      let t = Math.max(1.6, (20 * p * 2) / Math.min(a.current.clientWidth, a.current.clientHeight)),
        r = n.map((t) => Math.hypot(t[0] - e[0], t[1] - e[1])),
        i = Math.min(...r);
      return i < t ? r.indexOf(i) : -1;
    },
    h = L.useRef();
  return (
    (h.current = (e) => {
      m(u(e.touches[0])) >= 0 && e.preventDefault();
    }),
    L.useEffect(() => {
      let e = a.current,
        t = (e) => h.current(e);
      return (
        e.addEventListener(`touchstart`, t, { passive: !1 }), () => e.removeEventListener(`touchstart`, t)
      );
    }, []),
    z.jsxs(`svg`, {
      ref: a,
      viewBox: `${-p} ${-p} ${p * 2} ${p * 2}`,
      role: `group`,
      "aria-label": `نقشهٔ زمین و درخت‌ها`,
      className: `aspect-square max-h-[36dvh] w-full cursor-crosshair touch-pan-y rounded-[1.6rem] bg-[#3a3128] select-none md:max-h-[46dvh] landscape:max-h-[46dvh]`,
      onPointerDown: (e) => {
        let t = u(e),
          n = m(t);
        (o.current = { i: n, from: t }), n >= 0 && e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e) => {
        let t = o.current;
        if (!t || t.i < 0) return;
        let r = u(e);
        (t.moved || Math.hypot(r[0] - t.from[0], r[1] - t.from[1]) > 1) &&
          ((t.moved = !0), d(r) && c([...r, n[t.i][2]]));
      },
      onPointerUp: (e) => {
        let t = o.current;
        if (((o.current = null), !t)) return;
        if (t.moved) {
          s && i(n.map((e, n) => (n === t.i ? s : e))), c(null);
          return;
        }
        if (t.i >= 0) return i(n.filter((e, n) => n !== t.i));
        let a = u(e);
        n.length < 80 && d(a) && Math.hypot(a[0] - t.from[0], a[1] - t.from[1]) < 1 && i([...n, [...a, r]]);
      },
      onPointerCancel: () => {
        (o.current = null), c(null);
      },
      children: [
        z.jsx(`rect`, {
          x: e.x - e.w / 2,
          y: e.z - e.d / 2,
          width: e.w,
          height: e.d,
          fill: `#2f4a22`,
          stroke: `#d8cebd`,
          strokeWidth: `.5`,
        }),
        z.jsx(`path`, { d: `M-2.2 ${t[1]}H2.2V${e.z + e.d / 2}H-2.2Z`, fill: `#a79f8e` }),
        z.jsx(`rect`, { x: -t[0], y: -t[1], width: t[0] * 2, height: t[1] * 2, rx: `.6`, fill: `#efe9de` }),
        z.jsx(`text`, {
          y: `1`,
          textAnchor: `middle`,
          fontSize: `2.6`,
          fill: `#0b1a2e`,
          fontWeight: `700`,
          children: `ساختمان`,
        }),
        n.map((e, t) => {
          let [r, a, c] = s && o.current?.i === t ? s : e;
          return z.jsx(
            `circle`,
            {
              cx: r,
              cy: a,
              r: `1.35`,
              fill: lr[c],
              stroke: `#fff`,
              strokeOpacity: `.7`,
              strokeWidth: `.22`,
              tabIndex: 0,
              role: `button`,
              "aria-label": `حذف ${O[c]}، شمارهٔ ${l(t + 1)}`,
              className: `cursor-pointer outline-none focus-visible:[stroke:var(--color-gold)] focus-visible:[stroke-opacity:1] focus-visible:[stroke-width:.7]`,
              onKeyDown: (e) => {
                [`Enter`, ` `, `Delete`, `Backspace`].includes(e.key) &&
                  (e.preventDefault(), i(n.filter((e, n) => n !== t)));
              },
            },
            t,
          );
        }),
      ],
    })
  );
}
var K = 41,
  q = 136,
  dr = 18,
  J = (e, t) => {
    let n = 0;
    for (; t; t >>= 1, e = (e << 1) ^ ((e >> 7) * 285)) t & 1 && (n ^= e);
    return n;
  };
function ei(e) {
  let t = [...new TextEncoder().encode(e)],
    n = t.length;
  if (n > 134) throw Error(`too long`);
  let r = [4, n >> 4, n & 15, ...t.flatMap((e) => [e >> 4, e & 15]), 0],
    i = Array.from({ length: q }, (e, t) =>
      t < n + 2 ? r[t * 2] * 16 + r[t * 2 + 1] : (t - n) % 2 ? 17 : 236,
    ),
    a = [1];
  for (let e = 0, t = 1; e < dr; e++, t = J(t, 2)) a = [...a, 0].map((e, n) => e ^ (n && J(a[n - 1], t)));
  let o = [i.slice(0, q / 2), i.slice(q / 2)],
    s = [
      o,
      o.map((e) =>
        e.reduce((e, t) => {
          let n = t ^ e[0];
          return [...e.slice(1), 0].map((e, t) => e ^ J(a[t + 1], n));
        }, Array(dr).fill(0)),
      ),
    ].flatMap((e) => e[0].flatMap((t, n) => e.map((e) => e[n]))),
    c = (e) => ((26159 >> e) & 1) == 1,
    l = (e, t) => {
      for (let [n, r] of [
        [3, 3],
        [3, 37],
        [37, 3],
      ]) {
        let i = Math.max(Math.abs(e - n), Math.abs(t - r));
        if (i <= 4) return i !== 2 && i !== 4;
      }
      let n = Math.max(Math.abs(e - K + 7), Math.abs(t - K + 7));
      if (n <= 2) return n !== 1;
      if (e === 6 || t === 6) return (e + t) % 2 == 0;
      if (t === 8 && e <= 8) return c(e < 6 ? e : e - 1);
      if (t === 8 && e >= 33) return e === 33 || c(e - K + 15);
      if (e === 8 && t >= 33) return c(40 - t);
      if (e === 8 && t < 8) return c(t === 7 ? 8 : 14 - t);
    },
    u = Array.from({ length: K }, (e, t) => Array.from({ length: K }, (e, n) => l(t, n))),
    d = 0;
  for (let e = 40, t = !0; e > 0; e -= 2, t = !t) {
    e === 6 && e--;
    for (let n = 0; n < K; n++)
      for (let r of [e, e - 1]) {
        let e = t ? 40 - n : n;
        u[e][r] === void 0 &&
          ((u[e][r] = ((s[d >> 3] >> (7 - (d & 7))) & 1) != +(((e >> 1) + Math.floor(r / 3)) % 2 == 0)), d++);
      }
  }
  return u;
}
var ti = () => R(`GET`, { do: `login` }),
  Y = () =>
    [...crypto.getRandomValues(new Uint8Array(32))]
      .map((e) => `ABCDEFGHIJKLMNOPQRSTUVWXYZ234567`[e & 31])
      .join(``),
  ni = {
    user: `یوزرنیم عوض شد.`,
    password: `رمز عوض شد.`,
    phone: `کود تلفون عوض شد. «NawAra» پیشین را از اپ کودها پاک کنید.`,
  };
function ri({ user: e, secret: t }) {
  let n = `otpauth://totp/NawAra:${e}?secret=${t}&issuer=NawAra`,
    r = L.useMemo(
      () =>
        ei(n)
          .flatMap((e, t) => e.map((e, n) => (e ? `M${n} ${t}h1v1h-1z` : ``)))
          .join(``),
      [n],
    );
  return z.jsxs(z.Fragment, {
    children: [
      z.jsx(`p`, {
        className: `leading-7`,
        children: `اپ کودها را در تلفون باز کنید (آیفون: Passwords، دیگران: Google Authenticator) و این نشان را با کمره بگیرید.`,
      }),
      z.jsx(`svg`, {
        viewBox: `-4 -4 49 49`,
        role: `img`,
        "aria-label": `نشان QR برای اپ کودها`,
        shapeRendering: `crispEdges`,
        className: `mx-auto w-full max-w-60 rounded-[1.4rem] bg-white`,
        children: z.jsx(`path`, { d: r, fill: `#0b1a2e` }),
      }),
      z.jsx(`a`, {
        href: n,
        className: `btn bg-white/10 pointer-fine:hidden`,
        children: `افزودن در همین تلفون`,
      }),
      z.jsxs(`p`, {
        className: `text-sm leading-6 text-mist`,
        children: [
          `کمره کار نکرد؟ این کلید را در اپ بنویسید:`,
          z.jsx(`bdi`, {
            dir: `ltr`,
            className: `mt-1.5 block text-center text-base leading-7 font-semibold text-stone select-all`,
            children: t.match(/.{4}/g).join(` `),
          }),
        ],
      }),
    ],
  });
}
function ii({ ask: e }) {
  let [t, n] = L.useState(null),
    [r, i] = L.useState(null),
    [a, o] = L.useState({}),
    [s, c] = L.useState(!1),
    [l, u] = L.useState(null),
    d = (e) => (t) => o((n) => ({ ...n, [e]: t })),
    f = (t) =>
      t().catch(async (n) => {
        if (n.status !== 401) throw n;
        return await e(), t();
      }),
    p = async (e) => {
      c(!0), u(null);
      try {
        await e();
      } catch (e) {
        e.message && u({ bad: e.message });
      } finally {
        c(!1);
      }
    };
  L.useEffect(() => {
    p(async () => n(await f(ti)));
  }, []);
  let m = (t) =>
      r === t
        ? i(null)
        : p(async () => {
            let r = await f(ti);
            r.fresh || (await e()),
              n(r),
              o(t === `user` ? { user: r.user } : t === `phone` ? { phone: Y() } : {}),
              i(t);
          }),
    h = (e) => {
      e.preventDefault();
      let { twice: o, ...s } = a;
      if (s.password !== o) return u({ bad: `دو رمز یکی نیست.` });
      p(async () => {
        let { user: e } = await f(() => R(`PUT`, { do: `login` }, JSON.stringify(s)));
        n({ user: e, phone: t.phone || !!a.phone }), i(null), u({ ok: ni[r] });
      });
    },
    g = l?.bad && z.jsx(`p`, { role: `alert`, className: `leading-7 text-gold`, children: l.bad }),
    _ = { dir: `ltr`, autoCapitalize: `none`, autoCorrect: `off`, spellCheck: !1, required: !0 };
  return z.jsxs(`div`, {
    className: `grid max-w-xl gap-3`,
    children: [
      [
        [`user`, `user`, `یوزرنیم`, t && z.jsx(`bdi`, { className: `break-all`, children: t.user })],
        [`password`, `key`, `رمز`, z.jsx(`span`, { "aria-hidden": `true`, children: `••••••••••••` })],
        [
          `phone`,
          `phone`,
          `کود تلفون`,
          t && (t.phone ? `هر بار که داخل می‌شوید خواسته می‌شود` : `هنوز وصل نیست`),
        ],
      ].map(([e, n, i, o]) =>
        z.jsxs(
          B,
          {
            children: [
              z.jsx(V, {
                act: !0,
                icon: n,
                label: i,
                note: o,
                "aria-expanded": r === e,
                disabled: s,
                onClick: () => m(e),
                children: z.jsx(`span`, {
                  className: `shrink-0 text-sm font-semibold text-gold`,
                  children: r === e ? `بستن` : `عوض کردن`,
                }),
              }),
              r === e &&
                z.jsxs(`form`, {
                  onSubmit: h,
                  className: `grid gap-4 p-4`,
                  children: [
                    e === `user` &&
                      z.jsx(ct, {
                        label: `یوزرنیم نو`,
                        note: `از ۳ تا ۴۰ حرف انگلیسی یا عدد، بی فاصله.`,
                        autoComplete: `username`,
                        autoFocus: !0,
                        maxLength: 40,
                        value: a.user,
                        onChange: d(`user`),
                        ..._,
                      }),
                    e === `password` &&
                      z.jsxs(z.Fragment, {
                        children: [
                          z.jsx(`input`, {
                            type: `text`,
                            autoComplete: `username`,
                            value: t.user,
                            readOnly: !0,
                            hidden: !0,
                          }),
                          z.jsx(ct, {
                            label: `رمز نو`,
                            type: `password`,
                            note: `۱۲ حرف یا بیشتر، انگلیسی، بی فاصله.`,
                            autoComplete: `new-password`,
                            autoFocus: !0,
                            maxLength: 100,
                            value: a.password,
                            onChange: d(`password`),
                            ..._,
                          }),
                          z.jsx(ct, {
                            label: `باز همان رمز`,
                            type: `password`,
                            autoComplete: `new-password`,
                            maxLength: 100,
                            value: a.twice,
                            onChange: d(`twice`),
                            ..._,
                          }),
                        ],
                      }),
                    e === `phone` &&
                      z.jsxs(z.Fragment, {
                        children: [
                          z.jsx(ri, { user: t.user, secret: a.phone }),
                          z.jsx(ct, {
                            label: `کود شش‌رقمی که اپ حالا نشان می‌دهد`,
                            inputMode: `numeric`,
                            autoComplete: `one-time-code`,
                            maxLength: 7,
                            value: a.code,
                            onChange: d(`code`),
                            ..._,
                          }),
                        ],
                      }),
                    g,
                    z.jsx(`button`, {
                      className: `btn btn-gold`,
                      disabled: s,
                      children: s ? z.jsxs(z.Fragment, { children: [z.jsx(T, {}), `صبر کنید…`] }) : `ذخیره`,
                    }),
                  ],
                }),
            ],
          },
          e,
        ),
      ),
      !r && g,
      l?.ok &&
        z.jsxs(`p`, {
          role: `status`,
          className: `px-4 leading-7 text-gold`,
          children: [l.ok, ` در دستگاه‌های دیگر باید از نو داخل شوید.`],
        }),
      z.jsx(`p`, {
        className: `px-4 text-sm leading-7 text-mist`,
        children: `رمز و کود را به کسی ندهید. اگر رمز یا تلفون گم شد، از این‌جا باز نمی‌شود؛ تنها کسی که سایت را ساخته، ورود را از نو جور کرده می‌تواند.`,
      }),
    ],
  });
}
function ai(e) {
  let t = {},
    n = (t, n) => new TextDecoder().decode(e.subarray(t, t + n)).split(`\0`)[0];
  for (let r = 0; e[r]; ) {
    let i = parseInt(n(r + 124, 12), 8) || 0;
    (t[n(r, 100).replace(/^\.\//, ``)] = e.subarray(r + 512, r + 512 + i)),
      (r += 512 + Math.ceil(i / 512) * 512);
  }
  return t;
}
async function oi(e, t, n, r) {
  let i = ai(e),
    a = i[`projects.json`];
  if (!a) throw Error(`backup`);
  let o = JSON.parse(new TextDecoder().decode(a)).filter((e) => !t.includes(e.slug));
  for (let e of [...o].reverse()) {
    let t = D(e);
    for (let r of [`model`, `quick`, `poster`, `cover`, `drawing`])
      e[r] && (t[r] = i[e[r]] ? await n(e.slug, i[e[r]]) : null);
    await r(t);
  }
  return o.length;
}
var si = 25e5,
  ci = 5e5,
  li = [1.7, 2.7],
  X = [2.3, 6.5],
  ui = (e, [t, n]) => e >= t && e <= n;
function di(
  { floors: e, height: t, doors: n, enter: r, quick: i },
  { weight: a, tall: o, leaf: s, sure: c, enter: l },
  { wide: u, guess: d, fresh: f },
) {
  let p = s && (s * t) / o,
    m = t / e,
    h = n?.length ?? 0,
    g =
      p && !ui(p, li)
        ? p > li[1]
          ? `big`
          : `small`
        : !p && !ui(m, X)
          ? `odd`
          : u
            ? `wide`
            : p
              ? `leaf`
              : `storey`;
  return [
    { id: `weight`, good: a < si, say: a < si ? `weight` : `heavy`, n: a },
    {
      id: `size`,
      good: [`leaf`, `storey`].includes(g),
      say: g,
      n: p || m,
      act: { big: `fit`, small: `fit`, odd: `size`, wide: `size` }[g],
    },
    { id: `floors`, good: !d, say: d ? `guess` : `floors`, n: e, act: `info` },
    {
      id: `inside`,
      good: r ? !0 : l.length && !c ? !1 : null,
      say: r ? `inside` : c ? `off` : l.length ? `unsure` : `none`,
      n: r?.length,
      act: `in`,
    },
    ...(r ? [{ id: `doors`, good: h > 0, say: h ? `doors` : `closed`, n: h, act: `door` }] : []),
    {
      id: `quick`,
      good: !!i || f || a < ci,
      say: a < ci ? `light` : f ? `soon` : i ? `quick` : `slow`,
      act: `save`,
    },
  ];
}
var ea = ({ tall: e, leaf: t }) => Math.round((ui(t, li) ? e : (e * 2.1) / t) * 10) / 10,
  ta = {
    units: `واحد فایل متر نبود؛ خودش به متر آورده شد.`,
    far: `چیزهایی که دور از ساختمان در فایل مانده بود، خودش کنار رفت.`,
    light: `فایل سنگین بود؛ پیچ و پرزه‌های خوردش خودش کم شد.`,
    look: `رنگ‌هایی که در «بیرون» داده بودید پاک شد، چون قطعه‌های فایل نو فرق دارد. اگر همان رنگ‌ها را می‌خواهید، بی ذخیره بیرون شوید.`,
  },
  na = (e) => l(Math.round(e * 10) / 10),
  ra = (e) => `${na(Math.max(0.1, e / 1e6))} مگابایت؛ با انترنت سست حدود ${l(Math.ceil(e / 15e4))} ثانیه`,
  ia = {
    weight: `وزن فایل`,
    size: `اندازه`,
    floors: `منزل‌ها`,
    inside: `داخل خانه`,
    doors: `دروازه‌ها`,
    quick: `باز شدن فوری`,
  },
  aa = {
    weight: (e) => `${ra(e)}.`,
    heavy: (e) => `${ra(e)}. در SketchUp چیزهای خورد مثل موتر، درخت و پرزه را کم کنید.`,
    leaf: (e) => `دروازه‌ها ${na(e)} متر بلند است؛ درست است.`,
    storey: (e) => `هر منزل ${na(e)} متر بلند است؛ درست است.`,
    big: (e) => `دروازه‌ها ${na(e)} متر بلند می‌آید؛ خانه از اندازهٔ واقعی کلان‌تر است.`,
    small: (e) => `دروازه‌ها ${na(e)} متر بلند می‌آید؛ خانه از اندازهٔ واقعی خردتر است.`,
    odd: (e) => `هر منزل ${na(e)} متر می‌آید؛ اندازه یا شمار منزل‌ها غلط است.`,
    wide: () => `ساختمان تا روی سرک می‌رسد؛ شاید چیزهای دور و بر هم داخل فایل باشد.`,
    floors: (e) => `${l(e)} منزل شمرده شد.`,
    guess: (e) => `درست معلوم نشد؛ ${l(e)} منزل تخمین است.`,
    inside: (e) => `بازدیدکننده در ${l(e)} منزل گشته می‌تواند.`,
    off: () => `در فایل هست، ولی در سایت بسته است.`,
    unsure: () => `اتاق جورشده پیدا نشد. اگر داخلش را جور کرده‌اید، خودتان ببینید.`,
    none: () => `داخل ندارد؛ در سایت فقط از بیرون دیده می‌شود.`,
    doors: (e) => `${l(e)} دروازه شناخته شد و خودش باز می‌شود.`,
    closed: () => `هیچ دروازه شناخته نشد. اگر دروازهٔ بسته دارد، نشانش بدهید.`,
    quick: () => `شکل ساده آماده است؛ بلاک زود باز می‌شود.`,
    soon: () => `وقت «ذخیره»، شکل سادهٔ زودباز ساخته می‌شود.`,
    light: () => `فایل سبک است؛ خودش زود باز می‌شود.`,
    slow: () => `شکل ساده هنوز ساخته نشده؛ بازدیدکننده تمام فایل را منتظر می‌ماند.`,
  },
  oa = {
    fit: `به اندازهٔ درست بیاید`,
    size: `دیدن اندازه`,
    info: `درست کردن شمار`,
    in: `دیدن داخل`,
    door: `نشان دادن دروازه`,
    save: `همین حالا ساخته شود`,
  },
  sa = { read: `فایل خوانده می‌شود…`, shape: `بلاک سبک می‌شود…`, pack: `بلاک جور می‌شود…` },
  ca = (e) =>
    e.message === `memory`
      ? `حافظهٔ این دستگاه برای این فایل بس نشد. برنامه‌ها و صفحه‌های دیگر را ببندید و در کمپیوتر دوباره امتحان کنید.`
      : e.message === `heavy`
        ? `این فایل بسیار سنگین است (${l(Math.round((e.before / 1e6) * 10) / 10)} میلیون مثلث). در SketchUp این‌ها را کم کنید: ${e.names.join(`، `)}`
        : `این فایل باز نشد. از SketchUp دوباره خروجی GLB بگیرید.`,
  la = ({ files: e, saves: t }) => {
    let n = `اگر پر شود، پروژه‌ها تا ۳۰ روز در سایت باز نمی‌شود.`,
      r = (e) => `${l(Math.floor(e * 100))}٪`;
    return [
      e > 0.75 && `حافظهٔ مجانی سایت ${r(e)} پر است. ${n} پروژه‌هایی را که لازم نیست حذف کنید.`,
      t > 0.75 &&
        `در ۳۰ روز آخر زیاد ذخیره شده و ${r(t)} حد مجانی پر است. ${n} تا چند روز، چند تغییر را یک‌جا ذخیره کنید.`,
    ].filter(Boolean);
  };
function Z(e) {
  return new Worker(`/nawara-last/assets/convert.worker-6_ygYaoj.js`, { name: e?.name });
}
var ua = (e, t) =>
    new Promise((n, r) => {
      let i = new Z(),
        a = (e, t) => {
          i.terminate(), e(t);
        };
      (i.onmessage = ({ data: { step: e, c: i, error: o } }) => {
        e ? t(e) : i ? a(n, i) : a(r, Object.assign(Error(o.message), o));
      }),
        (i.onerror = (e) =>
          a(r, Error(/memory|allocation/i.test(e.message) ? `memory` : e.message || `memory`))),
        i.postMessage(e);
    }),
  da = (e, t) => ua({ file: e }, t),
  eo = (e, { look: t, height: n, floors: r }) =>
    ua({ bytes: e, project: { look: t, height: n, floors: r } }).then((e) => e.bytes),
  to = Object.keys(P).filter((e) => e !== `hide`);
function no({ kind: e, color: t, shots: n, className: r = `` }) {
  let i = to.indexOf(e),
    [a, o] = n ? [i % n.cols, Math.floor(i / n.cols)] : [];
  return z.jsxs(`i`, {
    "aria-hidden": `true`,
    className: `relative grid shrink-0 place-items-center overflow-hidden rounded-[1.1rem] after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1.5px_rgb(255_255_255/.22)] ${r}`,
    style: { backgroundColor: t ?? P[e]?.color ?? `#cfc7b8` },
    children: [
      i >= 0 &&
        n &&
        !t &&
        z.jsx(`i`, {
          className: `absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2`,
          style: {
            backgroundImage: `url(${n.url})`,
            backgroundSize: `${n.cols * 100}% ${n.rows * 100}%`,
            backgroundPosition: `${(a / (n.cols - 1)) * 100}% ${(o / (n.rows - 1)) * 100}%`,
          },
        }),
      e === `hide` && z.jsx(p, { name: `close`, className: `size-7` }),
    ],
  });
}
var ro = (e) => (e <= 2 ? `مات` : e <= 5 ? `کم‌جلا` : e <= 8 ? `جلادار` : `مثل آیینه`);
function io({
  page: e,
  id: t,
  file: n,
  now: r,
  part: i,
  mixed: a,
  used: o,
  shots: s,
  onPage: c,
  onChange: u,
}) {
  let d = P[r.kind] && r.kind,
    f = de(d, i),
    p = `خود ${n}`,
    m = (e, t, n) =>
      f[e] &&
      z.jsx(an, {
        label: t,
        show: n,
        min: 1,
        max: e === `size` ? 9 : 10,
        step: `1`,
        value: r[e] ?? f[e],
        onChange: (t) => u({ [e]: t === f[e] ? void 0 : t }),
      }),
    h = (e) =>
      `aspect-square w-full ${e ? `shadow-[0_0_0_2px_var(--color-ink),0_0_0_4.5px_var(--color-gold)]` : ``}`;
  return z.jsxs(z.Fragment, {
    children: [
      z.jsx(sn, {
        name: `رنگ یا جنس`,
        cols: `grid-cols-4`,
        options: [[`color`, `رنگ`], ...Object.entries(et)],
        value: e,
        onChange: c,
      }),
      e === `color`
        ? z.jsx(
            or,
            { value: r.color, first: P[d]?.color ?? i.color, used: o, onChange: (e) => u({ color: e }) },
            t,
          )
        : z.jsxs(z.Fragment, {
            children: [
              z.jsxs(`div`, {
                role: `group`,
                "aria-label": et[e],
                className: `${cn} pt-2`,
                children: [
                  z.jsx(ln, {
                    name: p,
                    on: !d && !a,
                    onClick: () => u({ kind: void 0 }),
                    children: z.jsx(no, { color: i.color, className: h(!d && !a) }),
                  }),
                  Object.keys(P)
                    .filter((t) => P[t].in === e)
                    .map((e) =>
                      z.jsx(
                        ln,
                        {
                          name: P[e].fa,
                          on: e === d && !a,
                          onClick: () => u({ kind: e, ...(P[e].color && { color: void 0 }) }),
                          children: z.jsx(no, { kind: e, shots: s, className: h(e === d && !a) }),
                        },
                        e,
                      ),
                    ),
                ],
              }),
              !a &&
                (f.gloss || f.clear) &&
                z.jsxs(B, {
                  title: P[d]?.fa ?? `جنس ${p}`,
                  end:
                    [`gloss`, `size`, `clear`, `turn`].some((e) => r[e]) &&
                    z.jsx(nn, {
                      onClick: () => u({ gloss: void 0, size: void 0, clear: void 0, turn: void 0 }),
                    }),
                  children: [
                    m(`gloss`, `جلا`, ro(r.gloss ?? f.gloss)),
                    m(`size`, `کلانی نقش`, `${l(Math.round(2 ** (((r.size ?? 5) - 5) / 2) * 100))}٪`),
                    m(`clear`, `شفافیت`, `${l((r.clear ?? f.clear) * 10)}٪`),
                    f.turn === 0 &&
                      z.jsx(on, {
                        label: `چرخاندن نقش`,
                        value: !!r.turn,
                        onChange: (e) => u({ turn: e ? 1 : void 0 }),
                      }),
                  ],
                }),
            ],
          }),
    ],
  });
}
var ao = (e, t) =>
    ({
      glass: `شیشه`,
      rail_glass: `کتارهٔ شیشه‌یی`,
      led: `چراغ`,
      glass_lit: `شیشهٔ روشن`,
      rail_smoke: `کتارهٔ شیشه‌یی تیره`,
      metal: `فلز`,
      gold: `طلایی`,
      copper: `مسی`,
      white: `سفید`,
      cream: `کرمی`,
      beige: `بژ`,
      brown: `نصواری`,
      taupe: `خاکی`,
      grey: `خاکستری`,
      blue: `آبی`,
      navy: `سورمه‌یی`,
      peach: `هلویی`,
      peach_light: `هلویی روشن`,
      concrete: `کانکریت`,
      marble: `مرمر`,
      goldstone: `سنگ طلایی`,
      graystone: `سنگ خاکستری`,
      darkstone: `سنگ تیره`,
      stone_light: `سنگ روشن`,
      terracotta: `سفالی`,
      wood: `چوب`,
      slat: `چوب باریک`,
      deck: `فرش چوبی`,
      paving: `سنگ‌فرش`,
      planter: `گلدان`,
      leaf: `برگ`,
      leaf2: `برگ`,
      floor: `فرش`,
      wall: `دیوار`,
      roof: `بام`,
      door: `دروازه`,
      window: `کلکین`,
      frame: `چوکات`,
      trim: `حاشیه`,
      steel: `فولاد`,
      cloth: `تکه`,
      brick: `خشت`,
      stone: `سنگ`,
      tile: `کاشی`,
      black: `سیاه`,
      red: `سرخ`,
      green: `سبز`,
      yellow: `زرد`,
    })[e.name.toLowerCase()] ??
    (e.name.replace(/[[\]_]+/g, ` `).trim() || `قسمت ${l(t + 1)}`),
  Q = (e) => (e === `file` ? void 0 : e);
function oo({ fixed: e, look: t, list: n, world: r, tap: i, onChange: a, onBad: o }) {
  let s = e ? `طرح` : `فایل`,
    c = n.map(ao),
    u = (e) => {
      let t = c.slice(0, e).filter((t) => t === c[e]).length;
      return t ? `${c[e]} ${l(t + 1)}` : c[e];
    },
    [d, f] = L.useState(null),
    [m, h] = L.useState(`piece`),
    [g, _] = L.useState(`color`),
    [v, y] = L.useState(!1),
    [b, x] = L.useState(!1),
    [S, C] = L.useState(null),
    w = r?.pieces() ?? [],
    T = (e, r, i) => {
      let a = i && e.tall ? e.tall : e;
      return r === `all` ? F(t, e.at, w[e.part], n) : r === `side` && e.face ? a.face : a.piece;
    },
    ee = () => {
      f(null), y(!1), x(!1), r.mark([]);
    },
    E = (e, n, i, a = []) => {
      let o = [...new Set([...a, ...e.flatMap((e) => T(e, n, i))])];
      if (!o.length) return ee();
      f({
        hits: e,
        group: a,
        what: n === `side` && !e.some((e) => e.face) ? `piece` : n,
        tall: !!i && n !== `all`,
        keys: o,
      }),
        r.mark(o, t, v || e.length > 1 || (e.length && a.length));
    },
    D = d?.keys,
    O = D && N(D[0]),
    k = D && Object.fromEntries(Object.entries(M(t, D[0], w[O])).filter(([, e]) => e !== `file`)),
    A = d && d.hits.length + !!d.group.length > 1,
    te =
      A &&
      new Set(
        [...d.group.slice(0, 1), ...d.hits.map((e) => T(e, d.what, d.tall)[0])].map(
          (e) => Q(M(t, e, w[N(e)]).kind) ?? N(e),
        ),
      ).size > 1;
  (i.current = (e, i) => {
    if (b && D) {
      if ((x(!1), !e)) return;
      let i = M(t, e.at, w[e.part]),
        a = n[e.part],
        o = Q(i.kind) ?? (/^glass/.test(a.name) ? `glass` : /^rail/.test(a.name) ? `rail` : void 0);
      return (
        j(D, {
          kind: o,
          color: Q(i.color) ?? (P[o]?.color || o === `glass` || o === `rail` ? void 0 : a.color),
          ...Object.fromEntries([`gloss`, `size`, `clear`, `turn`].map((e) => [e, Q(i[e])])),
        }),
        r.mark(D, t)
      );
    }
    if (d && (i || v))
      return (
        e &&
        E(
          ue(d.hits, e, (e) => T(e, d.what, d.tall)[0]),
          d.what,
          d.tall,
          d.group,
        )
      );
    if (!e) return ee();
    let a = I(ce(t, e.at, w[e.part]).at(-1) ?? ``);
    E([e], a === 3 ? `side` : a ? `piece` : m, a === 1);
  }),
    L.useEffect(() => () => r?.mark([]), [r]),
    L.useEffect(() => {
      r && n.length && r.swatches(Object.keys(P).filter((e) => e !== `hide`)).then(C, (e) => console.warn(e));
    }, [r, n]);
  let j = (e, n) => {
      r.mark([]);
      let i = le(t, e, n, w);
      if (Object.keys(i).length > 2e3)
        return o(`قطعه‌های رنگ‌شده بیش از اندازه زیاد شد. بعضی را مثل اول بسازید.`);
      o(null), a(i);
    },
    ne = new Map();
  for (let e in t)
    if (I(e)) {
      let n = t[e],
        r = n.kind === `hide` ? n.kind : JSON.stringify(Object.entries(n).sort());
      if (!Q(n.color) && !Q(n.kind)) continue;
      ne.has(r) || ne.set(r, []), ne.get(r).push(e);
    }
  let re = [
      ...new Set(
        Object.values(t)
          .map((e) => Q(e.color))
          .filter(Boolean),
      ),
    ]
      .slice(-16)
      .reverse(),
    ie = (e, t) => ({ kind: Q(e?.kind), color: Q(e?.color) ?? (Q(e?.kind) ? void 0 : t), shots: S }),
    ae = !A && d?.hits[0],
    oe =
      d?.what !== `all` &&
      (d?.tall
        ? `همهٔ منزل‌ها`
        : ae && (e && ae.floor === w[O].lines.length ? `بام` : `منزل ${l(ae.floor + 1)}`)),
    se = D && !A && !I(D[0]),
    de =
      d &&
      (A
        ? d.group.length
          ? `چند قطعه با هم`
          : `${l(d.hits.length)} ${{ piece: `قطعه`, side: `سطح`, all: `رنگ` }[d.what]} با هم`
        : se
          ? u(O)
          : !ae || d.what === `all`
            ? `${l(D.length)} قطعهٔ همرنگ`
            : d.what === `side`
              ? `یک سطح`
              : `یک قطعه`);
  return z.jsxs(z.Fragment, {
    children: [
      z.jsxs(B, {
        bare: !0,
        title: `رنگ و جنس`,
        children: [
          z.jsxs(`p`, {
            className: `mb-3.5 flex items-center gap-3 rounded-[1.6rem] bg-gold/12 py-3 ps-4 pe-3 text-sm leading-6`,
            children: [
              z.jsx(p, { name: `palette`, className: `size-8` }),
              z.jsxs(`span`, {
                children: [
                  `روی هر بخش بلاک بزنید`,
                  z.jsx(`span`, {
                    className: `hidden pointer-fine:inline`,
                    children: `؛ برای چند قطعه با هم، Ctrl را محکم بگیرید`,
                  }),
                  `. یا یکی از این‌ها را باز کنید تا همه جایش عوض شود.`,
                ],
              }),
            ],
          }),
          z.jsx(`div`, {
            className: cn,
            children: n.map(
              (e, n) =>
                e.name !== `wash` &&
                z.jsx(
                  ln,
                  {
                    name: u(n),
                    dot: !!t[n],
                    onClick: () => E([], `piece`, !1, [String(n)]),
                    children: z.jsx(no, { ...ie(t[n], e.color), className: `h-12 w-full` }),
                  },
                  n,
                ),
            ),
          }),
        ],
      }),
      ne.size > 0 &&
        z.jsx(B, {
          bare: !0,
          title: `قطعه‌های عوض‌شده`,
          end: z.jsx(nn, { onClick: () => a({}), children: `همه مثل اول` }),
          children: z.jsx(`div`, {
            className: `grid grid-cols-4 gap-x-2.5 gap-y-3.5`,
            children: [...ne].map(([e, n]) => {
              let r = t[n[0]],
                i = P[Q(r.kind)];
              return z.jsx(
                ln,
                {
                  name: `${i?.fa ?? `رنگ`}، ${l(n.length)}`,
                  "aria-label": `${l(n.length)} قطعه، ${i?.fa ?? `رنگ`} ${Q(r.color) || ``}`,
                  onClick: () => E([], `piece`, !1, n),
                  children: z.jsx(no, { ...ie(r), className: `h-12 w-full` }),
                },
                e,
              );
            }),
          }),
        }),
      d &&
        z.jsxs(un, {
          title: oe ? `${de}، ${oe}` : de,
          note: A ? `رنگ و جنس روی همه می‌رود` : (P[k.kind]?.fa ?? (se ? `همه جای این رنگ` : u(O))),
          onBack: ee,
          end:
            Object.keys(k).length > 0 && z.jsx(nn, { onClick: () => j(D, { kind: void 0, color: void 0 }) }),
          children: [
            d.hits.length > 0 &&
              z.jsx(sn, {
                name: `کدام بخش عوض شود`,
                options: [
                  [`piece`, `همین قطعه`],
                  ...(d.hits.some((e) => e.face) ? [[`side`, `همین سطح`]] : []),
                  [`all`, `همه همرنگ‌ها`],
                ],
                value: d.what,
                onChange: (e) => {
                  e !== `all` && h(e), E(d.hits, e, d.tall, d.group);
                },
              }),
            d.hits.length > 0 &&
              z.jsxs(B, {
                children: [
                  d.what !== `all` &&
                    d.hits.some((e) => e.tall) &&
                    z.jsx(on, {
                      label: `در همهٔ منزل‌ها`,
                      value: d.tall,
                      onChange: (e) => E(d.hits, d.what, e, d.group),
                    }),
                  z.jsx(on, {
                    label: `چند قطعه با هم`,
                    note: v || A ? `زدن دوباره، همان قطعه را برمی‌دارد` : void 0,
                    value: v,
                    onChange: (e) => {
                      y(e), r.mark(D, t, e || A);
                    },
                  }),
                ],
              }),
            z.jsx(io, {
              page: g,
              id: D[0],
              file: s,
              now: k,
              part: n[O],
              mixed: te,
              used: re,
              shots: S,
              onPage: _,
              onChange: (e) => j(D, e),
            }),
            z.jsx(B, {
              children: z.jsx(V, {
                act: !0,
                icon: `roller`,
                "aria-pressed": b,
                label: b ? `حالا روی قطعهٔ دیگر بزنید…` : `مثل قطعهٔ دیگر`,
                note: b ? void 0 : `رنگ و جنس را از یک قطعهٔ دیگر می‌گیرد`,
                className: b ? `font-bold text-gold` : ``,
                onClick: () => x(!b),
              }),
            }),
          ],
        }),
    ],
  });
}
async function so(e, t) {
  let n = await createImageBitmap(e).catch(() => {
      throw Error(`این عکس باز نشد. عکس JPG یا PNG بدهید.`);
    }),
    r = Math.min(1, t / Math.max(n.width, n.height)),
    i = document.createElement(`canvas`),
    a = i.getContext(`2d`);
  return (
    (i.width = Math.max(1, Math.round(n.width * r))),
    (i.height = Math.max(1, Math.round(n.height * r))),
    (a.fillStyle = `#fff`),
    a.fillRect(0, 0, i.width, i.height),
    (a.imageSmoothingQuality = `high`),
    a.drawImage(n, 0, 0, i.width, i.height),
    n.close(),
    new Promise((e, t) =>
      i.toBlob((n) => (n ? e(n) : t(Error(`این عکس باز نشد. عکس دیگر بدهید.`))), `image/jpeg`, 0.86),
    )
  );
}
var co = [
    [`cover`, 1600, `عکس کارت`, `خودکار، از خود بلاک`],
    [`drawing`, 2200, `نقشهٔ دوبعدی`, `بی نام صاحب زمین`],
  ],
  lo = (e, t, n) => Math.hypot(e[2] - t[2], e[3] - t[3]) * n < 0.6 && Math.abs(e[4] - t[4]) * n < 0.3;
function uo(e, t) {
  let n = [];
  return (
    e.forEach((e, r) => {
      let i = e.filter((e) => e[0]),
        a = n.find(
          (e) =>
            e.of.length === i.length &&
            i.every((n) =>
              e.of.some((e) => e[0] === n[0] && lo(e, n, t) && Math.abs(e[1] - n[1]) < 0.1 + 0.03 * n[1]),
            ),
        );
      a ? a.on.push(r) : i.length && n.push({ on: [r], of: i });
    }),
    n
  );
}
var es = (e, t, n) =>
    e.map((e, r) => {
      let i = t.find((e) => e.on.includes(r))?.of ?? [];
      return e.map((e) => {
        let t = i.find((t) => lo(t, e, n));
        return [t?.[0] ?? null, t?.[1] ?? e[1], ...e.slice(2)];
      });
    }),
  ts = (e, t, n, r, i, a) =>
    e.map((o, s) => o.map((o, c) => ((s === t ? c === n : i && ns(e[t][n], o, a)) ? r(o) : o))),
  ns = (e, t, n) => e[0] === t[0] && lo(e, t, n);
function rs({ p: e, world: n, at: o, onChange: u, onBack: d }) {
  let [f, m] = L.useState({}),
    [h, g] = L.useState(null),
    [_, v] = L.useState(null),
    [y, b] = L.useState(!0);
  L.useEffect(() => {
    let t = !0;
    return (
      (async () => {
        for (let r of [o, ...e.enter.keys()].filter((e, t, n) => n.indexOf(e) === t)) {
          let e = await n.plan(r).catch((e) => (console.warn(e), null));
          if (!t) return;
          m((t) => ({ ...t, [r]: e ?? {} }));
        }
      })(),
      () => {
        t = !1;
      }
    );
  }, [n]);
  let x = Object.keys(f).length,
    w = x === e.enter.length,
    ee = L.useMemo(() => e.enter.map((e, t) => f[t]?.rooms ?? []), [f, e.enter]),
    E = L.useMemo(() => (e.rooms ? es(ee, e.rooms, e.height) : (h ?? ee)), [ee, h, e.rooms, e.height]),
    D = E[o],
    O = L.useMemo(() => f[o]?.box && i(f[o], C(D, e)), [f, o, D]),
    k = _?.at === o ? _.k : null,
    A = D[k],
    te = (t) => (e.rooms ? u(uo(t, e.height)) : g(t)),
    j = (t) => te(ts(E, o, k, t, y, e.height)),
    ne = A ? E.filter((t, n) => n !== o && t.some((t) => ns(A, t, e.height))).length : 0,
    re = (e) => {
      v({ at: o, k: +e }), n.spot(o, O.rooms[e]);
    },
    ie = (e) => {
      if (e.target.closest(`button`) || !w) return;
      let t = e.currentTarget.getBoundingClientRect(),
        n = O.box[0] + ((e.clientX - t.left) / t.width) * O.box[2],
        r = O.box[1] + ((e.clientY - t.top) / t.height) * O.box[3],
        i = O.rooms.map((e) => Math.hypot(e.eye[0] - n, e.eye[1] - r) - (e.rects[0][2] - e.rects[0][0]) / 2),
        a = Math.min(...i);
      a < 1.5 && re(i.indexOf(a));
    },
    ae = O && a({ rooms: O.rooms });
  return z.jsxs(un, {
    title: `اتاق‌ها و مساحت`,
    note: is([r(e.enter[o][0]), ae && c(ae.area)]),
    onBack: d,
    children: [
      O
        ? z.jsx(`div`, {
            className: `grid place-items-center rounded-[1.6rem] bg-ink/60 p-4`,
            onClick: ie,
            children: z.jsx(s, {
              plan: O,
              room: k === null ? void 0 : `${k}`,
              onRoom: w ? (e) => re(e.id) : void 0,
              style: { width: `min(100%, calc(min(18rem, 40dvh) * ${O.box[2] / O.box[3]}))` },
              children: z.jsx(t, { world: n, plan: O }),
            }),
          })
        : z.jsx(`p`, {
            role: `status`,
            className: `grid min-h-32 place-items-center text-center leading-7 text-mist`,
            children: f[o] ? `در این منزل اتاق جداشده پیدا نشد.` : z.jsx(T, {}),
          }),
      !w &&
        z.jsx(`p`, {
          role: `status`,
          className: `px-4 text-sm text-mist`,
          children: `منزل‌ها خوانده می‌شود: ${l(x)} از ${l(e.enter.length)}`,
        }),
      A
        ? z.jsxs(z.Fragment, {
            children: [
              z.jsxs(B, {
                title: A[0] ? oe[A[0]].fa : `بی‌نام`,
                children: [
                  A[0] &&
                    z.jsx(rn, {
                      label: `مساحت`,
                      unit: `مترمربع`,
                      wide: `w-34`,
                      need: !0,
                      min: 0.5,
                      max: 1e5,
                      value: Math.round(A[1] * 10) / 10,
                      onChange: (e) => j((t) => [t[0], e, ...t.slice(2)]),
                    }),
                  ne > 0 && z.jsx(on, { label: `در ${l(ne)} منزل هم‌شکل دیگر هم`, value: y, onChange: b }),
                  A[0] &&
                    z.jsx(V, {
                      act: !0,
                      icon: `close`,
                      label: `این اتاق نیست`,
                      onClick: () => j(([, ...e]) => [null, ...e]),
                    }),
                ],
              }),
              z.jsx(B, {
                bare: !0,
                title: `این کدام اتاق است؟`,
                children: z.jsx(`div`, {
                  className: cn,
                  children: Object.entries(oe).map(([e, { icon: t, fa: n }]) =>
                    z.jsx(
                      ln,
                      {
                        name: n,
                        on: e === A[0],
                        onClick: () => j(([, ...t]) => [e, ...t]),
                        children: z.jsx(`span`, {
                          className: `grid h-12 place-items-center rounded-[1.1rem] ${e === A[0] ? `bg-white/18 shadow-[inset_0_0_0_2px_var(--color-gold)]` : `bg-white/7`}`,
                          children: z.jsx(p, { name: t, className: `size-7` }),
                        }),
                      },
                      e,
                    ),
                  ),
                }),
              }),
            ],
          })
        : ae &&
          z.jsx(B, {
            note: e.rooms
              ? `روی هر اتاق بزنید تا نام یا متراژش را درست کنید.`
              : `نام‌ها حدس سایت است. روی هر اتاق که غلط است بزنید و درستش کنید.`,
            children: ae.counts.map(([e, t]) =>
              z.jsx(
                V,
                {
                  icon: { bed: `bed`, living: `sofa`, kitchen: `kitchen`, bath: `bath` }[e],
                  label: S.count[e],
                  value: l(t),
                },
                e,
              ),
            ),
          }),
      w &&
        O &&
        z.jsx(B, {
          note: e.rooms ? void 0 : `هر منزل را یک بار ببینید، بعد روشن کنید.`,
          children: z.jsx(on, {
            label: `تأیید شد، در سایت نشان بده`,
            value: !!e.rooms,
            onChange: (t) => {
              g(E), u(t ? uo(E, e.height) : null);
            },
          }),
        }),
    ],
  });
}
var is = (e) => e.filter(Boolean).join(`، `),
  as = [
    [`info`, `معلومات`, `design`],
    [`land`, `زمین`, `tree`],
    [`out`, `بیرون`, `building`],
    [`in`, `داخل`, `sofa`],
  ],
  os = {
    bath: [`bath`, `wc`],
    toilet: [`bath`, `wc`],
    mirror: [`bath`, `wc`],
    kitchen: [`kitchen`],
    balcony: [`balcony`],
    sofa: [`salon`, `family`],
    rug: [`salon`, `family`],
  },
  ss = () => matchMedia(`(width < 48rem) and (orientation: portrait)`).matches;
async function cs(e) {
  let t = await createImageBitmap(e),
    n = new OffscreenCanvas(1, 1).getContext(`2d`);
  n.drawImage(t, 0, t.height * 0.72, t.width, t.height * 0.28, 0, 0, 1, 1);
  let r = [...n.getImageData(0, 0, 1, 1).data].slice(0, 3),
    i = Math.min(1, 52 / (r[0] * 0.3 + r[1] * 0.59 + r[2] * 0.11));
  return r.map((e) => Math.round(e * i)).join(` `);
}
var ls = (e) =>
    (te.includes(e.slug) &&
      (e.floors === null || (Number.isInteger(e.floors) && e.floors >= 1 && e.floors <= 60))) ||
    (Number.isInteger(e.floors) && e.floors >= 1 && e.floors <= 60 && e.height >= 2 && e.height <= 400),
  us = ({ model: e, quick: t, poster: n, cover: r, drawing: i, tint: a }) => ({
    model: e,
    quick: t,
    poster: n,
    cover: r,
    drawing: i,
    tint: a,
  }),
  ds = (e) => {
    let t = new Date(e),
      n = (e) => new Date(e).setHours(0, 0, 0, 0);
    return `${[`امروز`, `دیروز`][Math.round((n(Date.now()) - n(t)) / 864e5)] ?? t.toLocaleDateString(`fa-AF`, { day: `numeric`, month: `long` })}، ${t.toLocaleTimeString(`fa-AF`, { timeStyle: `short` })}`;
  };
function ec({ base: e, height: t, fixed: n, onDrag: r, onChange: i, ...a }) {
  let [o, s] = L.useState(null),
    c = o ?? Math.round((t / e) * 100),
    u = (t) => Math.min(400, Math.max(2, Math.round(e * t) / 100)),
    d = (e) => Math.round(u(e) * 10) / 10,
    f = L.useRef(),
    m = L.useRef();
  (m.current = () => {
    o !== null && (s(null), i(d(o)));
  }),
    L.useEffect(() => {
      let e = f.current,
        t = () => m.current();
      return e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t);
    }, []);
  let h = (e, t, r) =>
      z.jsx(`button`, {
        type: `button`,
        "aria-label": e,
        title: e,
        disabled: n && (r < 0 ? c <= x.min : c >= x.max),
        onClick: () => i(d(n ? Math.min(x.max, Math.max(x.min, c + r)) : c + r)),
        className: `btn size-11 min-h-0 shrink-0 bg-white/10 p-0! disabled:opacity-40`,
        children: z.jsx(p, { name: t, className: `size-6` }),
      }),
    g = `${l(c)}٪`;
  return z.jsxs(B, {
    title: `اندازه`,
    end: z.jsx(`output`, { className: `text-sm font-semibold`, children: g }),
    ...a,
    children: [
      z.jsxs(`div`, {
        ref: f,
        className: `flex items-center gap-3 p-3`,
        children: [
          h(`خردتر`, `minus`, -5),
          z.jsx(U, {
            label: `اندازهٔ بلاک`,
            say: g,
            min: x.min,
            max: x.max,
            step: `1`,
            value: c,
            onChange: (e) => {
              s(e), r(d(e));
            },
          }),
          h(`کلان‌تر`, `plus`, 5),
        ],
      }),
      !n &&
        z.jsx(rn, {
          label: `بلندی ساختمان`,
          unit: `متر`,
          wide: `w-26`,
          need: !0,
          min: 2,
          max: 400,
          value: o === null ? t : d(o),
          onChange: i,
        }),
    ],
  });
}
var tc = ({ role: e = `status`, onClose: t, children: n }) =>
  z.jsxs(`div`, {
    role: e,
    className: `glass pointer-events-auto flex items-start gap-3 rounded-[1.6rem] py-2.5 ps-5 pe-2.5 text-sm leading-7 [--fill:rgb(11_26_46/.94)]`,
    children: [
      z.jsx(`div`, { className: `grid min-w-0 flex-1 gap-1 py-2`, children: n }),
      t &&
        z.jsx(`button`, {
          type: `button`,
          "aria-label": `بستن`,
          title: `بستن`,
          onClick: t,
          className: `btn size-11 min-h-0 shrink-0 p-0!`,
          children: z.jsx(p, { name: `close`, className: `size-5.5` }),
        }),
    ],
  });
function nc({ work: e, world: t, broken: i, bus: a, onLogin: s, onClose: c }) {
  let [d] = L.useState(() => D(e.project)),
    [f, h] = L.useState(e.project.was ?? []),
    _ = te.includes(d.slug),
    [y, b] = L.useState(!!d.saved),
    [x, S] = L.useState(d),
    [C, k] = L.useState(e.file),
    [j, ne] = L.useState(e.file ? null : d),
    [re, ce] = L.useState(e.notes ?? []),
    [le, ue] = L.useState(e.pics ?? {}),
    [M, de] = L.useState(e.file ? `land` : `info`),
    [N, P] = L.useState({ mode: `out`, room: null, floor: null, plan: null }),
    [F, et] = L.useState(!1),
    [I, tt] = L.useState([8, 8]),
    [nt, it] = L.useState([]),
    [at, ot] = L.useState(null),
    [ct, lt] = L.useState(`plane`),
    [ut, dt] = L.useState(!1),
    [H, U] = L.useState(null),
    [cn, W] = L.useState(null),
    [nr, rr] = L.useState(null),
    [ir, ar] = L.useState(0),
    [G, or] = L.useState(null),
    [sr, lr] = L.useState(!1),
    [K, q] = L.useState(null),
    [dr, J] = L.useState(null),
    [ei, ti] = L.useState(e.marks ?? []),
    [Y, ni] = L.useState(`Fa`),
    [ri, ii] = _ ? u[x.slug].floors : [0, x.floors - 1],
    ai = ss() && (_ ? ii > 4 : x.height > 25),
    oi = L.useRef(x),
    si = L.useRef(),
    ci = L.useRef();
  oi.current = x;
  let li = (e) => {
      de(e), J(null), ot(null), q(null), ce([]);
    },
    X = L.useRef([]),
    ui = L.useRef([]),
    na = L.useRef([0, ``]),
    [ra, la] = L.useState(d.height),
    Z = (e) => {
      let t = Object.keys(e).join(),
        n = Date.now();
      (t !== na.current[1] || n - na.current[0] > 700) && (X.current = [...X.current.slice(-59), oi.current]),
        (na.current = [n, t]),
        (ui.current = []),
        rr(null),
        S((t) => ({ ...t, ...e }));
    },
    ua = (e, t) => {
      let n = e.current.pop();
      n && (t.current.push(x), (na.current = [0, ``]), S({ ...n, ...us(x) }));
    },
    to = L.useRef();
  (to.current = (e) => {
    (e.ctrlKey || e.metaKey) &&
      [`KeyZ`, `KeyY`].includes(e.code) &&
      !H &&
      !e.target.matches?.(`input:not([type=range], [type=color]), textarea`) &&
      (e.preventDefault(), e.code === `KeyY` || e.shiftKey ? ua(ui, X) : ua(X, ui));
  }),
    L.useEffect(() => {
      let e = (e) => to.current(e);
      return addEventListener(`keydown`, e), () => removeEventListener(`keydown`, e);
    }, []);
  let no = async (e) => {
      let n = await t.found().catch((e) => (console.warn(e), null));
      or(n),
        S((t) => ({
          ...t,
          ...(e && { enter: n?.sure ? n.enter : null }),
          ...((e || (t.enter && !t.doors?.length)) && { doors: n?.doors ?? null }),
        }));
    },
    ro = C || Object.keys(le).length > 0 || JSON.stringify(x) !== JSON.stringify(j);
  L.useEffect(() => {
    if (!t) return;
    let n = !0;
    return (
      (a.current = (e) => P((t) => ({ ...t, ...e }))),
      et(!1),
      W(null),
      v(oi.current, C ?? rt(oi.current.model)),
      t
        .open(oi.current.slug)
        .then(async () => {
          n && !_ && (await no(e.file && oi.current.enter === void 0)),
            n && (tt(t.foot()), it(t.parts()), ai && t.zoom(1.45), et(!0));
        })
        .catch((e) => {
          console.warn(e), n && W(`بلاک نرسید. انترنت را ببینید و دوباره امتحان کنید.`);
        }),
      () => {
        (n = !1), (a.current = () => {}), t.close();
      }
    );
  }, [t, ir]),
    L.useEffect(() => {
      F &&
        ls(x) &&
        t.edit(x).then(
          () => tt(t.foot()),
          (e) => {
            console.warn(e), W(`این تغییر جور نشد. دوباره امتحان کنید.`);
          },
        );
    }, [x, F, t]);
  let io = _ || !!x.enter,
    ao = M === `in` && K && x.doors?.[K.index] ? K.index : null;
  L.useEffect(() => {
    t?.choose(ao);
  }, [ao, t]),
    L.useEffect(() => {
      e.file && J(`check`);
    }, []),
    L.useEffect(() => {
      if (!F) return;
      let e = M === `in` && io ? `in` : `out`;
      t.mode(e), e === `out` && N.mode !== `out` && ai && t.zoom(1.45);
    }, [M, F, t, io]),
    L.useEffect(() => {
      t?.hour(ut ? 20.5 : 9.2);
    }, [ut, t, F]),
    L.useEffect(() => {
      let e = () =>
        ss()
          ? t?.inset(0, -(si.current.offsetHeight - 76) / 2 / innerHeight)
          : t?.inset(-(si.current.offsetWidth + 16) / 2 / innerWidth, 0);
      return e(), addEventListener(`resize`, e), () => removeEventListener(`resize`, e);
    }, [t]),
    L.useEffect(() => {
      if (!ro) return;
      let e = (e) => e.preventDefault();
      return addEventListener(`beforeunload`, e), () => removeEventListener(`beforeunload`, e);
    }, [!ro]);
  let Q = ae[N.plan]?.rooms ?? [],
    lo = (e, n = !0) => {
      if ((ot(e), !e)) return;
      e === `light` && dt(!0);
      let r = Q.find((e) => e.id === N.room),
        i = os[e] && !os[e].includes(r?.kind) && Q.find((t) => os[e].includes(t.kind));
      n && i && N.mode === `in` && t.room(i.id);
    },
    uo = L.useRef(new Map()),
    es = L.useRef(!1),
    ts = (e) => {
      let n = uo.current,
        r = n.get(e.pointerId);
      if (!r) return;
      let i = () => {
          let [e, t] = [...n.values()];
          return Math.hypot(e[0] - t[0], e[1] - t[1]);
        },
        a = n.size > 1 && i(),
        o = r[2];
      n.set(e.pointerId, [e.clientX, e.clientY, o]),
        Math.hypot(e.clientX - o[0], e.clientY - o[1]) > 6 && (es.current = !1),
        a ? t?.zoom(a / Math.max(1, i())) : es.current || t?.drag(e.clientX - r[0], e.clientY - r[1]);
    },
    ns = (e) => {
      F &&
        (e.currentTarget.setPointerCapture(e.pointerId),
        (es.current = !uo.current.size),
        lr(!1),
        uo.current.set(e.pointerId, [e.clientX, e.clientY, [e.clientX, e.clientY]]));
    },
    is = (e) => {
      uo.current.delete(e.pointerId), es.current && rc(e.clientX, e.clientY, e.ctrlKey || e.metaKey);
    },
    nc = L.useRef();
  L.useEffect(() => {
    let e = nc.current,
      n = (e) => {
        e.preventDefault(),
          t?.zoom(Math.exp(e.deltaY * (e.ctrlKey && Math.abs(e.deltaY) < 50 ? 0.008 : 0.0015)));
      };
    return e.addEventListener(`wheel`, n, { passive: !1 }), () => e.removeEventListener(`wheel`, n);
  }, [t]);
  let rc = (e, n, r) => {
      if (!F || !t.calm || ![`out`, `in`].includes(M)) return;
      let i = t.pick(e, n);
      M === `out`
        ? (J(null), ci.current(i?.out, r))
        : !_ && K
          ? t.door(e, n).then(
              (e) => e && q(e.index === void 0 && !e.door ? { none: !0 } : e),
              () => q({ none: !0 }),
            )
          : _
            ? i?.inside && lo(i.inside, !1)
            : t.tap(e, n);
    },
    ic = async () => {
      if ((W(null), !x.nameFa?.trim() || !ls(x)))
        li(`info`), W(x.nameFa?.trim() ? `شمار منزل‌ها را درست کنید.` : `نام پروژه را بنویسید.`);
      else
        try {
          U(`عکس گرفته می‌شود…`), await t.edit(x);
          let e = await t.photo(),
            n = { ...x },
            r = async (e) => (await R(`PUT`, { do: `file`, slug: x.slug }, e)).name;
          if (
            !_ &&
            (C || !x.quick || x.quick !== j?.quick || JSON.stringify(x.look) !== JSON.stringify(j?.look))
          ) {
            U(`شکل ساده برای باز شدن زود ساخته می‌شود…`);
            let e = await (
              C
                ? Promise.resolve(C)
                : fetch(rt(x.model))
                    .then((e) => e.arrayBuffer())
                    .then((e) => new Uint8Array(e))
            )
              .then((e) => eo(e, x))
              .catch((e) => (console.warn(e), null));
            n.quick = e && (await r(e));
          }
          C &&
            (U(`بلاک فرستاده می‌شود…`),
            (n.model = await r(C)),
            k(null),
            S((e) => ({ ...e, model: n.model })));
          for (let [e] of co)
            le[e] &&
              (U(`عکس فرستاده می‌شود…`),
              (n[e] = await r(le[e])),
              ue(({ [e]: t, ...n }) => n),
              S((t) => ({ ...t, [e]: n[e] })));
          (n.tint = await cs(le.cover ?? (n.cover ? await fetch(rt(n.cover)).then((e) => e.blob()) : e))),
            U(`ذخیره می‌شود…`),
            (n.poster = await r(e));
          let i = await R(`PUT`, { do: `project` }, JSON.stringify(n)),
            a = D(i);
          ne(a),
            h(i.was ?? []),
            b(!0),
            S((e) => {
              let t = { ...e, ...us(a) };
              return JSON.stringify(t) === JSON.stringify({ ...x, ...us(a) }) ? a : t;
            }),
            ce([]);
        } catch (e) {
          e.status === 401 && s(), W(e.status ? e.message : e.message || `ذخیره نشد. دوباره امتحان کنید.`);
        } finally {
          U(null);
        }
    },
    ac = async () => {
      try {
        U(`حذف می‌شود…`), j && (await R(`DELETE`, { do: `project`, slug: x.slug })), c();
      } catch (e) {
        e.status === 401 && s(), W(e.message), U(null);
      }
    },
    oc = async (e) => {
      if (e) {
        U(sa.read), W(null);
        try {
          let n = await da(e, (e) => U(sa[e])),
            r = {
              ...x,
              floors: n.floors,
              height: Math.round(n.height * 10) / 10,
              look: {},
              doors: null,
              rooms: null,
            };
          (X.current = []),
            (ui.current = []),
            la(r.height),
            k(n.bytes),
            S(r),
            await t.edit(r, n.bytes),
            await no(!0),
            tt(t.foot()),
            it(t.parts()),
            ti(n.notes),
            ce(Object.keys(x.look).length ? [ta.look] : []),
            J(`check`);
        } catch (e) {
          console.warn(e), W(ca(e));
        } finally {
          U(null);
        }
      }
    },
    sc = async (e) => {
      rr(null), W(null), U(`آن ذخیره باز می‌شود…`);
      try {
        let n =
            !_ && (C || e.model !== x.model)
              ? await fetch(rt(e.model))
                  .then((e) => (e.ok ? e.arrayBuffer() : Promise.reject(Error(e.status))))
                  .then((e) => new Uint8Array(e))
              : void 0,
          r = { ...e, hidden: x.hidden };
        await t.edit(r, n),
          (X.current = []),
          (ui.current = []),
          la(e.height),
          k(null),
          ue({}),
          S(r),
          _ || (await no(!1)),
          tt(t.foot()),
          it(t.parts());
      } catch (e) {
        console.warn(e), W(`آن ذخیره باز نشد. انترنت را ببینید و دوباره امتحان کنید.`);
      } finally {
        U(null);
      }
    },
    { land: $ } = x,
    cc = x.size ?? 100,
    lc = (e) => {
      let t = w({ ...$, ...e });
      Z({ land: t, ...(!_ && { landM2: Math.round(t.w * t.d) }) });
    },
    uc = $ ? ee(x, I) : [],
    dc = $ && (I[0] > $.w / 2 - Math.abs($.x) || I[1] > $.d / 2 - Math.abs($.z)),
    el = Math.max(...I) > A.max / 2,
    tl = (e, t) => {
      let n = { ...x.inside, [e]: t };
      t || delete n[e], Z({ inside: n });
    },
    nl = z.jsx(an, {
      label: `بلندی دید`,
      min: E.min / 100,
      max: E.max / 100,
      step: `0.02`,
      disabled: !F || N.mode !== `in`,
      value: (x.eye ?? E.usual) / 100,
      onChange: (e) => {
        let t = Math.round(e * 100);
        Z({ eye: t === E.usual ? null : t });
      },
    }),
    rl =
      dc || el
        ? el
          ? `ساختمان تا روی سرک می‌رسد. کمی خردترش کنید.`
          : `ساختمان از زمین بیرون می‌زند. زمین را کلان‌تر کنید.`
        : void 0,
    il = se.find((e) => e.id === at),
    al = ao === null ? (K?.door ? `maybe` : K?.none ? `none` : `wait`) : `mine`,
    ol = G && F ? di(x, G, { wide: el, guess: ei.includes(`floors`), fresh: !!C }) : [],
    sl = ol.filter((e) => e.good === !1).length,
    cl = {
      fit: () => Z({ height: ea(G) }),
      size: () => J(`size`),
      info: () => li(`info`),
      in: () => li(`in`),
      door: () => {
        li(`in`), q({});
      },
      save: ic,
    },
    ll = H ?? (ro ? `ذخیره نشده` : x.hidden ? `پنهان است` : `در سایت است`),
    ul = g({ ...x, cover: null }),
    dl = ul ? rt(ul) : _ && o(`${n[x.slug][3] ?? x.slug}-s`);
  return z.jsxs(`div`, {
    className: `fixed inset-0 z-10 [--start:.75rem] [--top:calc(max(.75rem,env(safe-area-inset-top))+4.5rem)] md:[--start:26.75rem] landscape:[--start:calc(min(25rem,46vw)+1.5rem)]`,
    children: [
      z.jsx(`div`, {
        ref: nc,
        tabIndex: 0,
        role: `group`,
        "aria-label": `نمای سه‌بعدی، بکشید تا بچرخد. زدن یا Enter، همان بخش را باز می‌کند`,
        className: `absolute inset-0 grab touch-none focus-visible:outline-offset-[-6px]`,
        onDragStart: (e) => e.preventDefault(),
        onPointerDown: ns,
        onPointerMove: ts,
        onPointerUp: is,
        onPointerCancel: (e) => {
          uo.current.delete(e.pointerId), (es.current = !1);
        },
        onContextMenu: (e) => e.ctrlKey && e.preventDefault(),
        onKeyDown: (e) => {
          let n = { ArrowRight: [-40, 0], ArrowLeft: [40, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
          n && (e.preventDefault(), t?.drag(...n)),
            (e.key === `+` || e.key === `-`) && t?.zoom(e.key === `+` ? 0.88 : 1.14),
            e.key === `Enter` &&
              rc(
                ...(ss()
                  ? [innerWidth / 2, (innerHeight - si.current.offsetHeight + 76) / 2]
                  : [(innerWidth - si.current.offsetWidth - 16) / 2, innerHeight / 2]),
                e.ctrlKey || e.metaKey,
              );
        },
      }),
      N.veil && z.jsx(`div`, { className: `pointer-events-none absolute inset-0 bg-ink` }),
      z.jsxs(`header`, {
        className: `glass absolute inset-x-3 top-[max(.75rem,env(safe-area-inset-top))] z-10 flex h-15 items-center gap-1 rounded-btn p-1.5 [--fill:rgb(11_26_46/.84)]`,
        children: [
          z.jsx(`button`, {
            type: `button`,
            "aria-label": `برگشت به لیست`,
            title: `برگشت به لیست`,
            onClick: () => (ro && nr !== `leave` ? rr(`leave`) : c()),
            className: `btn size-12 min-h-0 shrink-0 bg-white/10 p-0!`,
            children: z.jsx(p, { name: `up`, className: `size-7 rotate-90` }),
          }),
          z.jsxs(`div`, {
            className: `min-w-0 flex-1 px-1.5`,
            children: [
              z.jsx(`h1`, {
                className: `truncate font-display leading-7 font-extrabold`,
                children: x.nameFa || `بی‌نام`,
              }),
              z.jsxs(`p`, {
                role: `status`,
                className: `flex items-center gap-1.5 text-xs leading-4.5 text-mist`,
                children: [
                  z.jsx(`i`, {
                    className: `size-2 shrink-0 rounded-full ${H || ro ? `bg-gold` : x.hidden ? `bg-mist` : `bg-[#8fce7a]`}`,
                  }),
                  z.jsx(`span`, { className: `truncate`, children: ll }),
                ],
              }),
            ],
          }),
          [
            [`یک گام پس`, X, ui, `-scale-x-100`],
            [`یک گام پیش`, ui, X, ``],
          ].map(([e, t, n, r]) =>
            z.jsx(
              `button`,
              {
                type: `button`,
                "aria-label": e,
                title: e,
                disabled: !t.current.length || !!H,
                onClick: () => ua(t, n),
                className: `btn size-10 min-h-0 shrink-0 p-0! disabled:opacity-35 sm:size-11`,
                children: z.jsx(`span`, {
                  className: r,
                  children: z.jsx(p, { name: `turn`, className: `size-6` }),
                }),
              },
              e,
            ),
          ),
          z.jsxs(`button`, {
            type: `button`,
            onClick: ic,
            disabled: !!H || !F || !ro,
            className: `btn btn-gold min-h-12 shrink-0 px-5! disabled:opacity-50`,
            children: [
              H ? z.jsx(T, {}) : z.jsx(p, { name: `check`, className: `max-sm:hidden` }),
              z.jsx(`span`, { className: H ? `max-sm:sr-only` : ``, children: `ذخیره` }),
            ],
          }),
        ],
      }),
      (nr === `leave` || nr?.slug) &&
        z.jsxs(`div`, {
          role: `alertdialog`,
          "aria-label": `تغییرها ذخیره نشده`,
          className: `glass absolute inset-x-3 top-24 z-30 mx-auto grid max-w-md gap-4 rounded-card p-6 [--fill:rgb(11_26_46/.94)]`,
          children: [
            z.jsxs(`p`, {
              className: `leading-8`,
              children: [
                `تغییرها ذخیره نشده. اگر `,
                nr === `leave` ? `بیرون شوید` : `ذخیرهٔ دیگر را باز کنید`,
                `، گم می‌شود.`,
              ],
            }),
            z.jsxs(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [
                z.jsx(`button`, {
                  type: `button`,
                  autoFocus: !0,
                  onClick: () => rr(null),
                  className: `btn btn-gold`,
                  children: `می‌مانم`,
                }),
                z.jsx(`button`, {
                  type: `button`,
                  onClick: () => (nr === `leave` ? c() : sc(nr)),
                  className: `btn bg-white/10`,
                  children: nr === `leave` ? `بیرون می‌شوم` : `باز شود`,
                }),
              ],
            }),
          ],
        }),
      z.jsxs(`div`, {
        className: `pointer-events-none absolute start-(--start) end-3 top-(--top) z-20 mx-auto grid max-w-md gap-2`,
        children: [
          i &&
            z.jsx(tc, {
              role: `alert`,
              children: `این تلفون یا کمپیوتر سه‌بعدی را نشان داده نمی‌تواند. پنل را در دستگاه دیگر باز کنید.`,
            }),
          cn &&
            z.jsxs(tc, {
              role: `alert`,
              onClose: F ? () => W(null) : void 0,
              children: [
                cn,
                !F &&
                  z.jsx(`button`, {
                    type: `button`,
                    onClick: () => ar(ir + 1),
                    className: `link justify-self-start`,
                    children: `دوباره`,
                  }),
              ],
            }),
          re.length > 0 &&
            z.jsx(tc, { onClose: () => ce([]), children: re.map((e) => z.jsx(`p`, { children: e }, e)) }),
          !F &&
            !cn &&
            !i &&
            z.jsxs(`p`, {
              role: `status`,
              className: `mark mx-auto h-12 px-5`,
              children: [z.jsx(T, {}), `بلاک آماده می‌شود…`],
            }),
        ],
      }),
      z.jsxs(`div`, {
        className: `pointer-events-none absolute end-3 top-(--top) z-5 grid justify-items-end gap-2`,
        children: [
          z.jsx(`button`, {
            type: `button`,
            "aria-pressed": ut,
            "aria-label": `دیدن در شب`,
            title: `دیدن در شب`,
            onClick: () => dt(!ut),
            className: `mark pointer-events-auto size-12 justify-center rounded-full!`,
            children: z.jsx(p, { name: ut ? `sun` : `moon`, className: `size-8` }),
          }),
          F &&
            N.mode !== `in` &&
            z.jsx(`div`, {
              role: `group`,
              "aria-label": `دور و نزدیک`,
              className: `mark pointer-events-auto flex-col gap-0! rounded-[1.5rem]!`,
              children: [
                [`نزدیک‌تر`, `plus`, 0.8],
                [`دورتر`, `minus`, 1.25],
              ].map(([e, n, r]) =>
                z.jsx(
                  `button`,
                  {
                    type: `button`,
                    "aria-label": e,
                    title: e,
                    onClick: () => t.zoom(r),
                    className: `grid size-12 place-items-center rounded-full`,
                    children: z.jsx(p, { name: n, className: `size-7` }),
                  },
                  e,
                ),
              ),
            }),
        ],
      }),
      M === `in` &&
        F &&
        io &&
        z.jsxs(`div`, {
          role: `group`,
          "aria-label": `کجای خانه را می‌بینید`,
          className: `pointer-events-none absolute start-(--start) end-3 bottom-[calc(56dvh+.75rem)] z-5 flex justify-center gap-1.5 sm:gap-2 md:bottom-4 landscape:bottom-4`,
          children: [
            _
              ? ii > ri &&
                z.jsx(er, {
                  label: `منزل`,
                  icon: `floors`,
                  value: N.floor ?? ri,
                  options: Array.from({ length: ii - ri + 1 }, (e, t) => [ri + t, r(ri + t)]),
                  onChange: (e) => t.floor(+e),
                })
              : x.enter.length > 1 &&
                z.jsx(er, {
                  label: `منزل`,
                  icon: `floors`,
                  value: N.spot ?? 0,
                  options: x.enter.map(([e], t) => [t, r(e)]),
                  onChange: (e) => {
                    lr(!1), t.spot(+e);
                  },
                }),
            Q.length > 0 &&
              z.jsx(er, {
                label: `اتاق`,
                icon: oe[Q.find((e) => e.id === N.room)?.kind]?.icon ?? `sofa`,
                value: N.room,
                options: Q.map((e) => [
                  e.id,
                  `${oe[e.kind].fa}${e.apt ? ` ${{ a: `الف`, b: `ب` }[e.apt] ?? ``}` : ``}`,
                ]),
                onChange: (e) => t.room(e),
              }),
            _ &&
              z.jsxs(`button`, {
                type: `button`,
                onClick: () => t.mode(N.mode === `in` ? `above` : `in`),
                className: `mark pointer-events-auto h-12 shrink-0 justify-center rounded-full! max-sm:w-12 sm:px-4`,
                children: [
                  z.jsx(p, { name: N.mode === `in` ? `above` : `enter`, className: `turn size-7` }),
                  z.jsx(`span`, {
                    className: `max-sm:sr-only`,
                    children: N.mode === `in` ? `از بالا` : `داخل`,
                  }),
                ],
              }),
          ],
        }),
      z.jsxs(`aside`, {
        ref: si,
        id: `panel`,
        className: `group/panel glass absolute inset-x-0 bottom-0 z-10 flex h-[56dvh] flex-col overflow-hidden rounded-t-card [--fill:rgb(11_26_46/.92)] md:inset-x-auto md:start-3 md:top-23 md:bottom-3 md:h-auto md:w-[25rem] md:rounded-card landscape:inset-x-auto landscape:start-3 landscape:top-21 landscape:bottom-3 landscape:h-auto landscape:w-[min(25rem,46vw)] landscape:rounded-card`,
        children: [
          z.jsx(`nav`, {
            "aria-label": `بخش‌های پروژه`,
            className: `shrink-0 p-2.5 group-has-[[data-page]]/panel:invisible`,
            children: z.jsx(`div`, {
              className: `slide grid grid-cols-4 gap-1`,
              style: { "--n": 4, "--at": as.findIndex(([e]) => e === M) },
              children: as.map(([e, t, n]) =>
                z.jsxs(
                  `button`,
                  {
                    type: `button`,
                    "aria-pressed": M === e,
                    onClick: () => li(e),
                    className: `tab h-15 flex-col gap-0.5! px-1! text-xs ${M === e ? `on` : ``}`,
                    children: [z.jsx(p, { name: n, className: `size-7` }), t],
                  },
                  e,
                ),
              ),
            }),
          }),
          z.jsxs(
            `div`,
            {
              className: `${dn} group-has-[[data-page]]/panel:invisible`,
              children: [
                M === `info` &&
                  z.jsxs(z.Fragment, {
                    children: [
                      z.jsx(B, {
                        children: z.jsx(on, {
                          label: `نشان دادن در سایت`,
                          note: x.hidden ? `حالا فقط شما در پنل می‌بینید` : void 0,
                          value: !x.hidden,
                          onChange: (e) => Z({ hidden: !e }),
                        }),
                      }),
                      z.jsxs(B, {
                        title: `نام و جای`,
                        note: Y === `En` ? `نام که خالی بماند، در سایت انگلیسی همان نام دری می‌آید.` : void 0,
                        end: z.jsx(`div`, {
                          className: `w-38`,
                          children: z.jsx(sn, {
                            name: `زبان`,
                            options: [
                              [`Fa`, `دری`],
                              [`En`, `انگلیسی`],
                            ],
                            value: Y,
                            onChange: ni,
                          }),
                        }),
                        children: [
                          z.jsx(
                            en,
                            {
                              label: `نام`,
                              dir: Y === `En` ? `ltr` : void 0,
                              required: Y === `Fa`,
                              maxLength: 80,
                              placeholder: Y === `En` ? `Name` : `نام پروژه`,
                              value: x[`name${Y}`],
                              onChange: (e) => Z({ [`name${Y}`]: e }),
                            },
                            `name${Y}`,
                          ),
                          z.jsx(
                            en,
                            {
                              label: `جای`,
                              dir: Y === `En` ? `ltr` : void 0,
                              maxLength: 80,
                              placeholder: Y === `En` ? `Place` : `اگر باشد`,
                              value: x[`location${Y}`],
                              onChange: (e) => Z({ [`location${Y}`]: e }),
                            },
                            `place${Y}`,
                          ),
                        ],
                      }),
                      z.jsxs(B, {
                        title: `ساختمان`,
                        note: _
                          ? `شمار منزل‌ها فقط نوشته می‌شود؛ شکل بلاک همان می‌ماند.`
                          : `منزل‌ها خودش از فایل شمرده شده. اگر غلط بود، درستش کنید.`,
                        children: [
                          z.jsx(rn, {
                            label: `شمار منزل‌ها`,
                            whole: !0,
                            need: !_,
                            min: 1,
                            max: 60,
                            wide: `w-20`,
                            placeholder: `خالی`,
                            value: x.floors,
                            onChange: (e) => Z({ floors: e }),
                          }),
                          !_ &&
                            z.jsx(tn, {
                              icon: `cube`,
                              label: `عوض کردن فایل سه‌بعدی`,
                              accept: st,
                              disabled: !F || !!H,
                              onPick: oc,
                            }),
                          ol.length > 0 &&
                            z.jsx(V, {
                              icon: `check`,
                              label: `معاینهٔ فایل`,
                              value: sl ? `${l(sl)} چیز` : `خوب است`,
                              onClick: () => J(`check`),
                            }),
                        ],
                      }),
                      z.jsx(B, {
                        bare: !0,
                        title: `عکس‌ها`,
                        children: z.jsx(`div`, {
                          className: `grid grid-cols-2 gap-3`,
                          children: co.map(([e, t, n, r]) =>
                            z.jsx(
                              tr,
                              {
                                label: n,
                                note: r,
                                busy: !!H,
                                auto: e === `cover` && dl,
                                value: le[e] ?? (x[e] && rt(x[e])),
                                onPick: (n) =>
                                  so(n, t).then(
                                    (t) => {
                                      W(null), ue((n) => ({ ...n, [e]: t }));
                                    },
                                    (e) => W(e.message),
                                  ),
                                onClear: () => {
                                  ue(({ [e]: t, ...n }) => n), Z({ [e]: null });
                                },
                              },
                              e,
                            ),
                          ),
                        }),
                      }),
                      f.length > 0 &&
                        z.jsx(B, {
                          children: z.jsx(V, {
                            icon: `turn`,
                            label: `ذخیره‌های قبلی`,
                            value: l(f.length),
                            onClick: () => J(`was`),
                          }),
                        }),
                      _ && !y
                        ? null
                        : z.jsx(B, {
                            children:
                              nr === `delete`
                                ? z.jsxs(`div`, {
                                    className: `grid gap-3 p-4`,
                                    children: [
                                      z.jsx(`p`, {
                                        className: `leading-7`,
                                        children: _
                                          ? `همهٔ تغییرهایی که در پنل به این بلاک داده‌اید پاک شود و مثل روز اول شود؟`
                                          : `«${x.nameFa}» برای همیشه حذف شود؟ پس آورده نمی‌شود.`,
                                      }),
                                      z.jsxs(`div`, {
                                        className: `grid grid-cols-2 gap-3`,
                                        children: [
                                          z.jsx(`button`, {
                                            type: `button`,
                                            autoFocus: !0,
                                            onClick: () => rr(null),
                                            className: `btn bg-white/10`,
                                            children: `نه`,
                                          }),
                                          z.jsx(`button`, {
                                            type: `button`,
                                            onClick: ac,
                                            disabled: !!H,
                                            className: `btn bg-[#a53b2f]`,
                                            children: _ ? `بلی، مثل اول` : `بلی، حذف شود`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  })
                                : z.jsx(V, {
                                    act: !0,
                                    icon: _ ? `turn` : `trash`,
                                    label: _ ? `همه چیز مثل اول` : `حذف پروژه`,
                                    className: `text-[#f0a79c] [--icon:#f0a79c]`,
                                    onClick: () => rr(`delete`),
                                  }),
                          }),
                    ],
                  }),
                M === `land` &&
                  !$ &&
                  z.jsx(B, {
                    children: z.jsxs(`div`, {
                      className: `grid justify-items-center gap-4 px-5 py-7 text-center`,
                      children: [
                        z.jsx(p, { name: `tree`, className: `size-14` }),
                        z.jsx(`p`, {
                          className: `leading-7`,
                          children: `این بلاک حالا زمین و درخت‌های طرح اول سایت را دارد.`,
                        }),
                        z.jsx(`button`, {
                          type: `button`,
                          disabled: !F,
                          onClick: () => Z({ land: w({ w: I[0] * 2 + 16, d: I[1] * 2 + 18 }) }),
                          className: `btn btn-gold w-full`,
                          children: `ساختن زمین نو`,
                        }),
                      ],
                    }),
                  }),
                M === `land` &&
                  $ &&
                  z.jsxs(z.Fragment, {
                    children: [
                      z.jsxs(B, {
                        title: `اندازهٔ زمین`,
                        end: _ && z.jsx(nn, { onClick: () => Z({ land: null, trees: null, paved: !1 }) }),
                        warn: rl,
                        note:
                          x.landM2 > $.w * $.d * 1.02
                            ? `در تصویر، زمین تا ${l(A.max)} در ${l(A.max)} متر جای می‌شود.`
                            : void 0,
                        children: [
                          z.jsx(an, {
                            label: `عرض`,
                            min: A.min,
                            max: A.max,
                            step: `0.5`,
                            value: $.w,
                            onChange: (e) => lc({ w: e }),
                          }),
                          z.jsx(an, {
                            label: `طول`,
                            min: A.min,
                            max: A.max,
                            step: `0.5`,
                            value: $.d,
                            onChange: (e) => lc({ d: e }),
                          }),
                          z.jsx(rn, {
                            label: `متراژ`,
                            unit: `مترمربع`,
                            wide: `w-34`,
                            min: 20,
                            max: 1e6,
                            placeholder: `خالی`,
                            value: x.landM2,
                            onChange: (e) => Z({ landM2: e, ...(e && { land: m(e, $) }) }),
                          }),
                        ],
                      }),
                      z.jsxs(B, {
                        title: `روی زمین`,
                        children: [
                          z.jsx(V, {
                            icon: `tree`,
                            label: `درخت‌ها`,
                            value: l(uc.length),
                            onClick: () => J(`trees`),
                          }),
                          z.jsx(on, {
                            label: `سنگ‌فرش دور ساختمان`,
                            value: x.paved,
                            onChange: (e) => Z({ paved: e }),
                          }),
                        ],
                      }),
                      z.jsx(B, {
                        title: `جای زمین`,
                        children: [
                          [`راست و چپ`, `x`, `w`, `راست`, `چپ`],
                          [`پیش و پس`, `z`, `d`, `پیش`, `پس`],
                        ].map(([e, t, n, r, i]) => {
                          let a = $[t],
                            o = a ? `${l(Math.abs(a))} متر` : `وسط`;
                          return z.jsx(
                            an,
                            {
                              dir: `ltr`,
                              label: e,
                              min: -(A.max - $[n]) / 2,
                              max: (A.max - $[n]) / 2,
                              step: `0.5`,
                              disabled: $[n] === A.max,
                              show: o,
                              say: a ? `${o} به ${a > 0 ? r : i}` : o,
                              value: a,
                              onChange: (e) => lc({ [t]: e }),
                            },
                            t,
                          );
                        }),
                      }),
                    ],
                  }),
                M === `out` &&
                  z.jsxs(z.Fragment, {
                    children: [
                      (_ || ls(x)) &&
                        z.jsx(B, {
                          warn: rl,
                          children: z.jsx(V, {
                            icon: `area`,
                            label: _ ? `اندازهٔ بلاک` : `اندازه و چرخش`,
                            value: _ ? `${l(cc)}٪` : `${l(x.height)} متر`,
                            onClick: () => J(`size`),
                          }),
                        }),
                      z.jsx(oo, {
                        fixed: _,
                        look: x.look,
                        list: nt,
                        world: t,
                        tap: ci,
                        onChange: (e) => Z({ look: e }),
                        onBad: W,
                      }),
                    ],
                  }),
                M === `in` &&
                  !_ &&
                  F &&
                  z.jsxs(z.Fragment, {
                    children: [
                      G?.enter.length
                        ? z.jsx(B, {
                            note: x.enter
                              ? void 0
                              : G.sure
                                ? `در این فایل داخل خانه هست. روشن کنید تا بازدیدکننده در آن بگردد.`
                                : `سایت در این فایل اتاق جورشده پیدا نکرد. اگر داخلش را جور کرده‌اید، روشن کنید و ببینید.`,
                            children: z.jsx(on, {
                              label: `داخل شدن در خانه`,
                              value: !!x.enter,
                              onChange: (e) =>
                                Z({
                                  enter: e ? G.enter : null,
                                  ...(x.rooms?.some((e) => e.on.some((e) => e >= G.enter.length)) && {
                                    rooms: null,
                                  }),
                                }),
                            }),
                          })
                        : z.jsx(B, {
                            children: z.jsxs(`div`, {
                              className: `grid justify-items-center gap-4 px-5 py-7 text-center`,
                              children: [
                                z.jsx(p, { name: `door`, className: `size-14` }),
                                z.jsx(`p`, {
                                  className: `leading-7`,
                                  children: G
                                    ? `در این فایل داخل خانه نیست؛ در سایت فقط از بیرون دیده می‌شود. اگر داخلش را در SketchUp جور کنید، فایل نو را در «معلومات» بگذارید.`
                                    : `سایت داخل این فایل را دیده نتوانست. صفحه را دوباره باز کنید.`,
                                }),
                              ],
                            }),
                          }),
                      x.enter &&
                        z.jsxs(z.Fragment, {
                          children: [
                            z.jsxs(B, {
                              title: `دید بازدیدکننده`,
                              end: x.eye != null && z.jsx(nn, { onClick: () => Z({ eye: null }) }),
                              children: [
                                z.jsxs(`div`, {
                                  className: `grid gap-3 p-4`,
                                  children: [
                                    z.jsxs(`p`, {
                                      className: `leading-6`,
                                      children: [
                                        `جای شروع`,
                                        x.enter.length > 1 && ` در ${r(x.enter[N.spot ?? 0]?.[0] ?? 0)}`,
                                        z.jsx(`span`, {
                                          className: `block text-xs leading-5 text-mist`,
                                          children: `روی فرش بزنید و بروید، بکشید و بچرخید، بعد این دکمه را بزنید.`,
                                        }),
                                      ],
                                    }),
                                    z.jsxs(`button`, {
                                      type: `button`,
                                      disabled: N.mode !== `in`,
                                      onClick: () => {
                                        let e = t.here();
                                        Z({
                                          enter: x.enter.map((t, n) =>
                                            n === (N.spot ?? 0) ? [t[0], ...e] : t,
                                          ),
                                        }),
                                          lr(!0);
                                      },
                                      className: `btn min-h-11 bg-white/12 disabled:opacity-40`,
                                      children: [
                                        z.jsx(p, { name: sr ? `check` : `pin`, className: `size-6` }),
                                        z.jsx(`span`, {
                                          role: `status`,
                                          children: sr ? `شروع همین‌جا شد` : `شروع از همین‌جا`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                nl,
                              ],
                            }),
                            z.jsx(B, {
                              note: x.doors?.length
                                ? `وقتی کسی نزدیک شود، خودش باز می‌شود.`
                                : `سایت در این فایل دروازهٔ بسته پیدا نکرد. اگر هست، این‌جا نشانش بدهید.`,
                              children: z.jsx(V, {
                                icon: `door`,
                                label: `دروازه‌ها`,
                                value: l(x.doors?.length ?? 0),
                                onClick: () => q({}),
                              }),
                            }),
                            z.jsxs(B, {
                              title: `نقشه`,
                              children: [
                                z.jsx(on, {
                                  label: `نقشهٔ خودکار در سایت`,
                                  value: x.plan !== !1,
                                  onChange: (e) => Z({ plan: e }),
                                }),
                                z.jsx(V, {
                                  icon: `plan`,
                                  label: `اتاق‌ها و مساحت`,
                                  value: x.rooms ? `تأیید شده` : `تأیید نشده`,
                                  onClick: () => J(`rooms`),
                                }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                M === `in` &&
                  _ &&
                  z.jsxs(z.Fragment, {
                    children: [
                      z.jsx(B, {
                        bare: !0,
                        title: `رنگ و چوب عمومی`,
                        children: z.jsx(`div`, {
                          className: `grid grid-cols-4 gap-x-2.5 gap-y-3.5`,
                          children: ie.map((e, t) =>
                            z.jsx(
                              ln,
                              {
                                name: e.fa,
                                on: t === x.style,
                                onClick: () => Z({ style: t }),
                                children: z.jsx(`i`, {
                                  className: `h-12 rounded-[1.1rem] ${t === x.style ? `shadow-[0_0_0_2px_var(--color-ink),0_0_0_4.5px_var(--color-gold)]` : `shadow-[inset_0_0_0_1.5px_rgb(255_255_255/.22)]`}`,
                                  style: {
                                    background: `linear-gradient(135deg, ${e.chip[0]} 50%, ${e.chip[1]} 0)`,
                                  },
                                }),
                              },
                              e.id,
                            ),
                          ),
                        }),
                      }),
                      z.jsx(B, {
                        bare: !0,
                        title: `چیزهای خانه`,
                        end:
                          Object.keys(x.inside).length > 0 &&
                          z.jsx(nn, { onClick: () => Z({ inside: {} }), children: `همه مثل اول` }),
                        children: z.jsx(`div`, {
                          className: `grid grid-cols-4 gap-x-2.5 gap-y-3.5`,
                          children: se.map((e) =>
                            z.jsx(
                              ln,
                              {
                                name: e.fa,
                                dot: e.fields.some((e) => x.inside[e.key]),
                                onClick: () => lo(e.id),
                                children: z.jsx(`span`, {
                                  className: `grid h-14 place-items-center rounded-[1.1rem] bg-white/7`,
                                  children: z.jsx(p, { name: e.icon, className: `size-8` }),
                                }),
                              },
                              e.id,
                            ),
                          ),
                        }),
                      }),
                      z.jsx(B, {
                        title: `دید بازدیدکننده`,
                        end: x.eye != null && z.jsx(nn, { onClick: () => Z({ eye: null }) }),
                        children: nl,
                      }),
                    ],
                  }),
              ],
            },
            M,
          ),
          dr === `trees` &&
            $ &&
            z.jsxs(un, {
              title: `درخت‌ها`,
              note: `${l(uc.length)} درخت روی زمین`,
              onBack: () => J(null),
              children: [
                z.jsx(sn, {
                  name: `چه درختی مانده شود`,
                  options: Object.entries(O),
                  value: ct,
                  onChange: lt,
                }),
                z.jsx(ur, { land: $, foot: I, trees: uc, kind: ct, onChange: (e) => Z({ trees: e }) }),
                z.jsx(`p`, {
                  className: `px-4 text-xs leading-5 text-mist`,
                  children: `روی زمین بزنید: درخت می‌ماند. روی درخت بزنید: پاک می‌شود. بکشید: جایش عوض می‌شود.`,
                }),
                z.jsxs(B, {
                  children: [
                    z.jsx(V, {
                      act: !0,
                      icon: `tree`,
                      label: `چیدن خودکار`,
                      disabled: !x.trees,
                      onClick: () => Z({ trees: null }),
                    }),
                    z.jsx(V, {
                      act: !0,
                      icon: `trash`,
                      label: `پاک کردن همه`,
                      disabled: !uc.length,
                      onClick: () => Z({ trees: [] }),
                    }),
                  ],
                }),
              ],
            }),
          dr === `size` &&
            z.jsxs(un, {
              title: _ ? `اندازهٔ بلاک` : `اندازه و چرخش`,
              onBack: () => J(null),
              children: [
                _
                  ? z.jsx(ec, {
                      fixed: !0,
                      base: 100,
                      height: cc,
                      onDrag: (e) => t?.grow(e / cc),
                      onChange: (e) => (e === cc ? t?.grow(1) : Z({ size: e === 100 ? null : e })),
                      warn: rl,
                      note: `تمام بلاک نسبت به شهر و درخت‌ها کلان یا خرد می‌شود. متراژ خانه‌های داخل همان می‌ماند.`,
                    })
                  : z.jsx(ec, {
                      base: ra,
                      height: x.height,
                      onDrag: (e) => t?.grow(e / x.height),
                      onChange: (e) => (e === x.height ? t?.grow(1) : Z({ height: e })),
                      warn: rl,
                    }),
                !_ &&
                  z.jsx(B, {
                    title: `رخ ساختمان`,
                    children: z.jsx(V, {
                      act: !0,
                      icon: `turn`,
                      label: `چرخاندن`,
                      value: `یک چهارم دور`,
                      onClick: () => Z({ turn: (x.turn + 1) % 4 }),
                    }),
                  }),
              ],
            }),
          dr === `check` &&
            z.jsx(un, {
              title: `معاینهٔ فایل`,
              note: ol.length ? (sl ? `${l(sl)} چیز را ببینید` : `همه چیز خوب است`) : void 0,
              onBack: () => J(null),
              children:
                ol.length > 0
                  ? z.jsx(B, {
                      note: ei
                        .map((e) => ta[e])
                        .filter(Boolean)
                        .join(` `),
                      children: ol.map(({ id: e, good: t, say: n, n: r, act: i }) =>
                        z.jsxs(
                          `div`,
                          {
                            className: `flex gap-3.5 p-4`,
                            children: [
                              z.jsx(`span`, {
                                className: `mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-sm leading-none font-extrabold ${t === !1 ? `bg-gold text-ink` : `bg-white/10`}`,
                                children:
                                  t === !1
                                    ? `!`
                                    : t
                                      ? z.jsx(p, { name: `tick`, className: `size-4 [--icon:#8fce7a]` })
                                      : ``,
                              }),
                              z.jsxs(`div`, {
                                className: `grid min-w-0 flex-1 gap-0.5`,
                                children: [
                                  z.jsx(`b`, { className: `leading-7 font-semibold`, children: ia[e] }),
                                  z.jsx(`p`, {
                                    className: `text-sm leading-6 text-mist`,
                                    children: aa[n](r),
                                  }),
                                  t === !1 &&
                                    i &&
                                    z.jsx(`button`, {
                                      type: `button`,
                                      disabled: !!H,
                                      onClick: cl[i],
                                      className: `btn mt-2 min-h-11 justify-self-start bg-white/12 px-5! text-sm disabled:opacity-40`,
                                      children: oa[i],
                                    }),
                                ],
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    })
                  : z.jsx(`p`, {
                      role: `status`,
                      className: `px-4 leading-7 text-mist`,
                      children: F ? `این فایل معاینه نشد. صفحه را دوباره باز کنید.` : `فایل معاینه می‌شود…`,
                    }),
            }),
          dr === `was` &&
            z.jsx(un, {
              title: `ذخیره‌های قبلی`,
              onBack: () => J(null),
              children: z.jsx(B, {
                note: `یکی را بزنید و در تصویر ببینید. تا «ذخیره» نزنید، سایت همان می‌ماند.`,
                children: [j, ...f].map((e, t) =>
                  z.jsxs(
                    V,
                    {
                      act: !0,
                      "aria-pressed": e.saved === x.saved,
                      label: ds(e.saved),
                      note: t ? void 0 : `آخرین ذخیره`,
                      disabled: !F || !!H,
                      onClick: () => (ro && X.current.length ? rr(e) : sc(e)),
                      children: [
                        e.saved === x.saved && z.jsx(p, { name: `check`, className: `size-6` }),
                        z.jsx(`img`, {
                          src: rt(e.poster),
                          alt: ``,
                          loading: `lazy`,
                          className: `-me-1 my-2 h-14 w-20 rounded-[.9rem] bg-white/8 object-cover`,
                        }),
                      ],
                    },
                    e.saved,
                  ),
                ),
              }),
            }),
          dr === `rooms` &&
            x.enter &&
            z.jsx(rs, {
              p: x,
              world: t,
              at: N.spot ?? 0,
              onChange: (e) => Z({ rooms: e }),
              onBack: () => J(null),
            }),
          il &&
            z.jsxs(un, {
              title: il.fa,
              onBack: () => ot(null),
              end:
                il.fields.some((e) => x.inside[e.key]) &&
                z.jsx(nn, {
                  onClick: () =>
                    Z({
                      inside: Object.fromEntries(
                        Object.entries(x.inside).filter(([e]) => !il.fields.some((t) => t.key === e)),
                      ),
                    }),
                }),
              children: [
                z.jsx(B, {
                  children: il.fields
                    .filter(
                      (e) =>
                        !(_ && [`rail`, `balconyFloor`].includes(e.key)) &&
                        (!e.when || x.inside[e.when[0]] === e.when[1]),
                    )
                    .map((e) =>
                      e.color
                        ? z.jsx(
                            cr,
                            {
                              label: e.fa,
                              value: x.inside[e.key],
                              first: e.color,
                              onChange: (t) => tl(e.key, t),
                            },
                            e.key,
                          )
                        : z.jsx(
                            `div`,
                            {
                              className: `p-4`,
                              children: z.jsx(sn, {
                                label: e.fa,
                                options: e.options,
                                value: x.inside[e.key] ?? ``,
                                onChange: (t) => tl(e.key, t),
                              }),
                            },
                            e.key,
                          ),
                    ),
                }),
                z.jsx(`p`, {
                  className: `px-4 text-xs leading-5 text-mist`,
                  children: `روی چیز دیگری در خانه بزنید تا همان باز شود.`,
                }),
              ],
            }),
          K &&
            z.jsx(un, {
              title: `دروازه‌ها`,
              note: `${l(x.doors?.length ?? 0)} دروازه خودش باز می‌شود`,
              onBack: () => q(null),
              children: z.jsxs(B, {
                children: [
                  z.jsxs(`div`, {
                    role: `status`,
                    className: `grid justify-items-center gap-3 px-5 py-6 text-center`,
                    children: [
                      z.jsx(p, { name: al === `none` ? `close` : `door`, className: `size-12` }),
                      z.jsx(`p`, {
                        className: `leading-7`,
                        children: {
                          mine: `این یک دروازه است.`,
                          maybe: `این دروازه است؟`,
                          none: `این چیز به اندازهٔ دروازه نیست. روی خود پلهٔ دروازه بزنید.`,
                          wait: `در تصویر روی یک دروازه بزنید. روی فرش که بزنید، همان‌جا می‌روید.`,
                        }[al],
                      }),
                      al === `maybe` &&
                        z.jsx(`button`, {
                          type: `button`,
                          disabled: (x.doors?.length ?? 0) >= 600,
                          onClick: () => {
                            Z({ doors: [...(x.doors ?? []), K.door] }), q({ index: x.doors?.length ?? 0 });
                          },
                          className: `btn btn-gold w-full disabled:opacity-40`,
                          children: `بلی، دروازه است`,
                        }),
                    ],
                  }),
                  al === `mine` &&
                    z.jsx(V, {
                      act: !0,
                      icon: `turn`,
                      label: `از سر دیگر باز شود`,
                      onClick: () =>
                        Z({ doors: x.doors.map((e, t) => (t === ao ? [...e.slice(0, 6), 1 - e[6]] : e)) }),
                    }),
                  al === `mine` &&
                    z.jsx(V, {
                      act: !0,
                      icon: `close`,
                      label: `این دروازه نیست`,
                      onClick: () => {
                        Z({ doors: x.doors.filter((e, t) => t !== ao) }), q({});
                      },
                    }),
                ],
              }),
            }),
        ],
      }),
    ],
  });
}
var rc = [
  [
    `پروژهٔ نو در چهار قدم`,
    [
      [`cube`, `فایل را بگذارید`, `در SketchUp از بلاک یک فایل GLB بگیرید و در «پروژهٔ نو» بگذارید.`],
      [`design`, `نامش را بنویسید`, `تنها نام لازم است. جای، نام انگلیسی و عکس‌ها بعد هم می‌شود.`],
      [
        `check`,
        `معاینه را ببینید`,
        `سایت منزل‌ها، اندازه و دروازه‌ها را خودش می‌بیند. جوابش در «معلومات» است: «معاینهٔ فایل».`,
      ],
      [`send`, `«ذخیره» را بزنید`, `پروژه همان وقت در «نمونه کارها» می‌آید.`],
    ],
    !0,
  ],
  [
    `چهار بخش هر پروژه`,
    [
      [`design`, `معلومات`, `نام، جای، شمار منزل‌ها، معاینهٔ فایل، عکس‌ها و ذخیره‌های قبلی.`],
      [`tree`, `زمین`, `اندازهٔ زمین، درخت‌ها و سنگ‌فرش.`],
      [
        `building`,
        `بیرون`,
        `اندازه، رنگ و جنس. روی یک قطعه بزنید؛ برای چند قطعه، Ctrl را محکم بگیرید یا «چند قطعه با هم» را روشن کنید.`,
      ],
      [`sofa`, `داخل`, `جای شروع، بلندی دید، دروازه‌ها و نقشه.`],
    ],
  ],
  [
    `بازدیدکننده در سایت`,
    [
      [`cube`, `بلاک را می‌چرخاند`, `از هر طرف، دور و نزدیک، در روز و شب.`],
      [`door`, `داخل خانه می‌گردد`, `اگر فایل داخل خانه داشته باشد. دروازه‌ها خودش باز می‌شود.`],
      [`pin`, `روی زمین خود می‌بیند`, `با «زمین شما» و کامرهٔ تلفون.`],
      [`chat`, `در واتساپ پیام می‌دهد`, `پیام یک‌راست به شرکت می‌آید.`],
    ],
  ],
  [
    `چیزهایی که خودش کار می‌کند`,
    [
      [`turn`, `ذخیره‌های قبلی`, `پنج ذخیرهٔ پیشین هر پروژه می‌ماند و پس آورده می‌شود.`],
      [`floors`, `پشتیبان هفته‌وار`, `هر هفته یک کاپی از همهٔ پروژه‌ها در GitHub می‌ماند.`],
      [`sun`, `نگهبان هر صبح`, `حدود ساعت ۸ سایت را می‌بیند. اگر چیزی باز نشد، به صاحب سایت ایمیل می‌آید.`],
      [`area`, `خبر حافظه`, `وقتی ۷۵٪ حافظهٔ مجانی پر شد، پنل پیش از وقت خبر می‌دهد.`],
    ],
  ],
];
function ic() {
  return z.jsx(`div`, {
    className: `grid items-start gap-x-5 gap-y-6 xl:grid-cols-2`,
    children: rc.map(([e, t, n]) =>
      z.jsx(
        B,
        {
          title: e,
          children: t.map(([e, t, r], i) =>
            z.jsx(
              V,
              {
                icon: e,
                label: z.jsx(`b`, { className: `font-semibold`, children: t }),
                note: z.jsx(`span`, { className: `text-sm leading-6`, children: r }),
                value: n && l(i + 1),
              },
              t,
            ),
          ),
        },
        e,
      ),
    ),
  });
}
var ac = { bytes: 1e9, puts: 2e3 },
  oc = (e) => b(e) ?? (e.endsWith(`.jpg`) ? 1e5 : 2e6);
function sc(e) {
  let t = e.flatMap(d).reduce((e, t) => e + oc(t), 0),
    n = new Date(Date.now() - 2592e6).toISOString().slice(0, 10);
  return {
    files: t / ac.bytes,
    saves:
      e.flatMap((e) => Object.entries(e.use ?? {})).reduce((e, [t, r]) => e + (t > n ? r : 0), 0) / ac.puts,
  };
}
var $ = te.map((t) => {
    let { nameFa: r, nameEn: i, locationFa: a, locationEn: o, floors: s } = e.find((e) => e.slug === t);
    return {
      slug: t,
      nameFa: r,
      nameEn: i,
      locationFa: a,
      locationEn: o,
      floors: s,
      height: null,
      turn: 0,
      size: null,
      land: null,
      landM2: null,
      paved: !1,
      trees: null,
      look: {},
      style: u[t].style ?? 0,
      inside: {},
      hidden: !1,
      model: null,
      poster: null,
      cover: null,
      drawing: null,
      tint: n[t][2],
    };
  }),
  cc = L.lazy(() => j(() => import(`./World-DKT6vSUj.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6])));
function lc({ again: e, onDone: t, onBack: n }) {
  let [r, i] = L.useState({}),
    [a, o] = L.useState(!1),
    [s, c] = L.useState(null),
    [l, u] = L.useState(!1),
    d = (e) => (t) => i((n) => ({ ...n, [e]: t }));
  return z.jsx(`div`, {
    className: `dusk fixed inset-0 z-50 grid place-items-center px-5`,
    children: z.jsxs(`form`, {
      onSubmit: async (e) => {
        e.preventDefault(), u(!0), c(null);
        try {
          await R(`POST`, { do: `login` }, JSON.stringify(r)), t();
        } catch (e) {
          u(!1), d(`code`)(``), e.id === `code` ? o(!0) : c(e.message);
        }
      },
      className: `glass grid w-full max-w-sm gap-5 rounded-card p-7`,
      children: [
        z.jsx(`h1`, {
          className: `font-display text-3xl leading-normal font-extrabold`,
          children: e ? `یک بار دیگر داخل شوید` : `پنل نوآرا`,
        }),
        e &&
          !a &&
          z.jsx(`p`, {
            className: `-mt-3 leading-7 text-mist`,
            children: `تا معلوم شود که خود شما ورود را عوض می‌کنید.`,
          }),
        a
          ? z.jsx(
              ct,
              {
                label: `کود شش‌رقمی تلفون`,
                note: `اپ کودها را در تلفون باز کنید و کود «NawAra» را بنویسید. هر ۳۰ ثانیه عوض می‌شود.`,
                inputMode: `numeric`,
                autoComplete: `one-time-code`,
                maxLength: 7,
                required: !0,
                autoFocus: !0,
                value: r.code,
                onChange: d(`code`),
                dir: `ltr`,
              },
              `code`,
            )
          : z.jsxs(z.Fragment, {
              children: [
                z.jsx(ct, {
                  label: `یوزرنیم`,
                  name: `username`,
                  autoComplete: `username`,
                  autoCapitalize: `none`,
                  autoCorrect: `off`,
                  spellCheck: !1,
                  required: !0,
                  autoFocus: !0,
                  value: r.user,
                  onChange: d(`user`),
                  dir: `ltr`,
                }),
                z.jsx(ct, {
                  label: `رمز`,
                  type: `password`,
                  autoComplete: `current-password`,
                  required: !0,
                  value: r.password,
                  onChange: d(`password`),
                  dir: `ltr`,
                }),
              ],
            }),
        s && z.jsx(`p`, { role: `alert`, className: `leading-7 text-gold`, children: s }),
        z.jsx(`button`, {
          className: `btn btn-gold`,
          disabled: l,
          children: l ? z.jsxs(z.Fragment, { children: [z.jsx(T, {}), `صبر کنید…`] }) : `داخل شدن`,
        }),
        a
          ? z.jsx(`button`, {
              type: `button`,
              className: `link justify-self-center`,
              onClick: () => {
                o(!1), c(null);
              },
              children: `برگشت به رمز`,
            })
          : e
            ? z.jsx(`button`, {
                type: `button`,
                className: `link justify-self-center`,
                onClick: n,
                children: `برگشت`,
              })
            : z.jsx(`a`, { href: `/`, className: `link justify-self-center`, children: `برگشت به سایت` }),
      ],
    }),
  });
}
function uc({ onDone: e, onClose: t }) {
  let [n, r] = L.useState({}),
    [i, a] = L.useState({}),
    [o, s] = L.useState(null),
    [c, u] = L.useState(!1),
    [d, f] = L.useState(null),
    h = (e) => r((t) => ({ ...t, ...e })),
    g = (e) => {
      let t = { ...n, ...e };
      h({ ...e, ...(t.w && t.d && { m2: Math.round(t.w * t.d) }) });
    },
    _ = (e) => {
      let t = e && n.w && n.d && m(e, w({ w: n.w, d: n.d }));
      h({ m2: e, ...(t && { w: t.w, d: t.d }) });
    },
    [v, y] = L.useState(!1),
    b = (e) => {
      if (!e) return;
      let t = /\.glb$/i.test(e.name);
      f(t ? null : `این‌جا فایل GLB بگذارید. عکس را روی خانهٔ خودش رها کنید.`), t && s(e);
    };
  return (
    L.useEffect(() => {
      let e = (e) => !c && e.dataTransfer?.types.includes(`Files`) && !e.target.closest?.(`[data-drop]`),
        t = {
          dragover: (t) => y(!!e(t)),
          dragleave: (e) => {
            e.relatedTarget || y(!1);
          },
          drop: (t) => {
            y(!1), e(t) && b(t.dataTransfer.files[0]);
          },
        };
      for (let e in t) addEventListener(e, t[e]);
      return () => {
        for (let e in t) removeEventListener(e, t[e]);
      };
    }, [c]),
    z.jsxs(`form`, {
      onSubmit: async (t) => {
        t.preventDefault(), u(sa.read), f(null);
        try {
          let t = await da(o, (e) => u(sa[e])),
            r = `${
              (n.nameEn ?? ``)
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, `-`)
                .replace(/^-|-$/g, ``)
                .slice(0, 30) || `work`
            }-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36).slice(0, 5)}`,
            a = w({ w: t.wide + 16, d: t.deep + 18 }),
            s = n.w && n.d ? w({ w: n.w, d: n.d }) : n.m2 ? m(n.m2, a) : a;
          e({
            file: t.bytes,
            pics: i,
            marks: t.notes,
            project: {
              slug: r,
              nameFa: n.nameFa,
              nameEn: n.nameEn || null,
              locationFa: n.locationFa || null,
              locationEn: null,
              floors: t.floors,
              height: Math.round(t.height * 10) / 10,
              turn: 0,
              land: s,
              landM2: n.m2 ?? Math.round(s.w * s.d),
              paved: !1,
              trees: null,
              look: {},
              style: 3,
              inside: {},
              hidden: !1,
              model: null,
              poster: null,
              cover: null,
              drawing: null,
              tint: null,
            },
          });
        } catch (e) {
          console.warn(e), f(ca(e)), u(!1);
        }
      },
      className: `panel mx-auto grid max-w-xl gap-4 p-5 md:p-8`,
      children: [
        z.jsxs(`header`, {
          className: `flex items-center justify-between ps-2`,
          children: [
            z.jsx(`h1`, {
              className: `font-display text-3xl leading-normal font-extrabold`,
              children: `پروژهٔ نو`,
            }),
            z.jsx(`button`, {
              type: `button`,
              "aria-label": `بستن`,
              onClick: t,
              className: `btn size-12 min-h-0 bg-white/10 p-0!`,
              children: z.jsx(p, { name: `close`, className: `size-6` }),
            }),
          ],
        }),
        z.jsxs(`label`, {
          className: `grid min-h-32 cursor-pointer place-items-center rounded-card border-2 border-dashed p-5 text-center has-focus-visible:outline-2 has-focus-visible:outline-gold transition-colors duration-200 ${v ? `border-gold bg-gold/15` : o ? `border-gold` : `border-white/25`}`,
          children: [
            z.jsx(`input`, {
              type: `file`,
              accept: st,
              required: !o,
              disabled: !!c,
              onChange: (e) => {
                b(e.target.files[0]), (e.target.value = ``);
              },
              className: `sr-only`,
            }),
            z.jsxs(`span`, {
              className: `grid justify-items-center gap-1.5`,
              children: [
                z.jsx(p, { name: `cube`, className: `size-14` }),
                z.jsx(`b`, {
                  dir: `auto`,
                  className: `break-all`,
                  children: v ? `فایل را همین‌جا رها کنید` : (o?.name ?? `فایل سه‌بعدی بلاک را انتخاب کنید`),
                }),
                z.jsx(`span`, {
                  className: `text-sm text-mist`,
                  children: o
                    ? `${l(Math.round(o.size / 1e5) / 10)} مگابایت`
                    : z.jsxs(z.Fragment, {
                        children: [
                          `فایل GLB از SketchUp`,
                          z.jsx(`span`, {
                            className: `hidden pointer-fine:inline`,
                            children: `، یا آن را از فولدر بکشید و این‌جا رها کنید`,
                          }),
                        ],
                      }),
                }),
              ],
            }),
          ],
        }),
        z.jsxs(B, {
          title: `نام و جای`,
          children: [
            z.jsx(en, {
              wide: `w-16`,
              label: `نام`,
              placeholder: `نام پروژه`,
              required: !0,
              maxLength: 80,
              value: n.nameFa,
              onChange: (e) => h({ nameFa: e }),
            }),
            z.jsx(en, {
              wide: `w-16`,
              label: `انگلیسی`,
              placeholder: `اگر باشد`,
              maxLength: 80,
              value: n.nameEn,
              onChange: (e) => h({ nameEn: e }),
            }),
            z.jsx(en, {
              wide: `w-16`,
              label: `جای`,
              placeholder: `اگر باشد`,
              maxLength: 80,
              value: n.locationFa,
              onChange: (e) => h({ locationFa: e }),
            }),
          ],
        }),
        z.jsx(B, {
          title: `زمین`,
          note: `خالی بماند، زمین به اندازهٔ ساختمان جور می‌شود.`,
          children: [
            [`عرض`, `متر`, `w`, 8, 60, (e) => g({ w: e })],
            [`طول`, `متر`, `d`, 8, 60, (e) => g({ d: e })],
            [`متراژ`, `مترمربع`, `m2`, 20, 1e6, _],
          ].map(([e, t, r, i, a, o]) =>
            z.jsx(
              rn,
              {
                label: e,
                unit: t,
                wide: `w-40`,
                placeholder: `خودکار`,
                min: i,
                max: a,
                value: n[r],
                onChange: (e) => o(e ?? void 0),
              },
              r,
            ),
          ),
        }),
        z.jsx(B, {
          bare: !0,
          title: `عکس‌ها`,
          children: z.jsx(`div`, {
            className: `grid grid-cols-2 gap-3`,
            children: co.map(([e, t, n, r]) =>
              z.jsx(
                tr,
                {
                  label: n,
                  note: r,
                  busy: !!c,
                  value: i[e],
                  onPick: (n) =>
                    so(n, t).then(
                      (t) => {
                        f(null), a((n) => ({ ...n, [e]: t }));
                      },
                      (e) => f(e.message),
                    ),
                  onClear: () => a(({ [e]: t, ...n }) => n),
                },
                e,
              ),
            ),
          }),
        }),
        d && z.jsx(`p`, { role: `alert`, className: `leading-7 text-gold`, children: d }),
        z.jsx(`button`, {
          className: `btn btn-gold`,
          disabled: c,
          children: c ? z.jsxs(z.Fragment, { children: [z.jsx(T, {}), c] }) : `ساختن بلاک`,
        }),
      ],
    })
  );
}
function dc({ all: e, warn: t, onOpen: r }) {
  return z.jsxs(z.Fragment, {
    children: [
      t.length > 0 &&
        z.jsx(`div`, {
          role: `alert`,
          className: `panel mb-6 grid gap-2 p-5 leading-7 text-gold`,
          children: t.map((e) => z.jsx(`p`, { children: e }, e)),
        }),
      z.jsx(`ul`, {
        className: `grid gap-5 sm:grid-cols-2 xl:grid-cols-3`,
        children: e.map((e) =>
          z.jsxs(
            `li`,
            {
              className: `group card`,
              style: { background: `rgb(${g(e) ? e.tint : n[e.slug][2]})` },
              children: [
                z.jsx(`img`, {
                  src: g(e) ? rt(g(e)) : o(`${n[e.slug][3] ?? e.slug}-s`),
                  alt: ``,
                  width: `960`,
                  height: `1200`,
                  loading: `lazy`,
                  className: `aspect-square w-full object-cover`,
                }),
                z.jsxs(`span`, {
                  className: `mark absolute! start-4 top-4 z-2 h-9 px-3.5 text-sm`,
                  children: [
                    z.jsx(`i`, {
                      className: `size-2.5 rounded-full ${e.hidden ? `bg-mist` : `bg-[#8fce7a]`}`,
                    }),
                    e.hidden ? `پنهان` : `در سایت`,
                  ],
                }),
                z.jsxs(`div`, {
                  className: `p-5`,
                  children: [
                    z.jsx(`h2`, {
                      className: `truncate font-display text-xl leading-loose font-extrabold`,
                      children: e.nameFa,
                    }),
                    z.jsx(`p`, {
                      className: `text-sm text-stone/85`,
                      children:
                        [e.floors && `${l(e.floors)} منزل`, e.landM2 && `زمین ${c(e.landM2)}`]
                          .filter(Boolean)
                          .join(`، `) || `بلاک خود سایت`,
                    }),
                  ],
                }),
                z.jsx(`button`, {
                  type: `button`,
                  onClick: () => r(e),
                  "aria-label": `ویرایش ${e.nameFa}`,
                  className: `absolute inset-0 z-4 size-full rounded-card focus-visible:outline-offset-[-6px]`,
                }),
              ],
            },
            e.slug,
          ),
        ),
      }),
    ],
  });
}
function el({ saved: e, onBack: t }) {
  let [n, r] = L.useState(null);
  return z.jsxs(`div`, {
    className: `max-w-xl`,
    children: [
      z.jsx(B, {
        note: `هر هفته یک کاپی از همهٔ پروژه‌ها خودش در GitHub سایت، بخش Releases، می‌ماند. با برگرداندن، تنها پروژه‌هایی می‌آید که در سایت نیست.`,
        children: z.jsx(tn, {
          icon: `turn`,
          label: `برگرداندن از پشتیبان`,
          accept: `.tar`,
          disabled: n?.busy,
          onPick: async (n) => {
            r({ busy: !0, say: `پروژه‌ها پس می‌آید…` });
            try {
              let t = await oi(
                new Uint8Array(await n.arrayBuffer()),
                e.map((e) => e.slug),
                async (e, t) => (await R(`PUT`, { do: `file`, slug: e }, t)).name,
                (e) => R(`PUT`, { do: `project` }, JSON.stringify(e)),
              );
              r({ say: t ? `${l(t)} پروژه پس آمد.` : `همهٔ پروژه‌های این پشتیبان در سایت هست.` });
            } catch (e) {
              console.warn(e),
                r({
                  say:
                    e instanceof SyntaxError || e.message === `backup`
                      ? `این فایل، پشتیبان سایت نیست.`
                      : e.message,
                });
            }
            t();
          },
        }),
      }),
      n &&
        z.jsx(`p`, { role: `status`, className: `px-4 pt-2 text-sm leading-6 text-gold`, children: n.say }),
    ],
  });
}
var tl = ({ icon: e, short: t, long: n = t, ...r }) =>
    z.jsxs(`button`, {
      type: `button`,
      className: `tab text-xs max-lg:h-16 max-lg:flex-col max-lg:gap-0.5! max-lg:px-0.5! lg:min-h-13 lg:justify-start lg:gap-3! lg:text-base ${r[`aria-current`] ? `on` : ``}`,
      ...r,
      children: [
        z.jsx(p, { name: e, className: `size-7` }),
        z.jsx(`span`, { className: `lg:hidden`, children: t }),
        z.jsx(`span`, { className: `max-lg:hidden`, children: n }),
      ],
    }),
  nl = {
    list: [`building`, `پروژه‌ها`],
    backup: [`floors`, `پشتیبان`],
    login: [`key`, `رمز`, `رمز و داخل شدن`],
    guide: [`bulb`, `راهنما`, `سایت چطور کار می‌کند`],
  };
function rl({ saved: e, page: t, onPage: n, onNew: r, onOpen: i, onBack: a, onOut: o, ask: s }) {
  let c = [...e, ...$.filter((t) => !e.some((e) => e.slug === t.slug))],
    u = sc(e),
    [, d, f = d] = nl[t];
  return z.jsxs(`div`, {
    className: `grid gap-x-9 gap-y-7 lg:grid-cols-[19rem_minmax(0,1fr)]`,
    children: [
      z.jsxs(`aside`, {
        className: `grid gap-4 lg:sticky lg:top-8 lg:self-start`,
        children: [
          z.jsx(B, {
            title: `حافظهٔ مجانی سایت`,
            children: z.jsx(`div`, {
              className: `grid grid-cols-2 gap-x-6 gap-y-5 p-4 lg:grid-cols-1`,
              children: [
                [`فایل‌ها`, u.files],
                [`ذخیره‌های ماه`, u.saves],
              ].map(([e, t]) =>
                z.jsxs(
                  `div`,
                  {
                    className: `grid gap-2.5`,
                    children: [
                      z.jsxs(`p`, {
                        className: `flex justify-between gap-2 max-lg:text-sm`,
                        children: [
                          e,
                          z.jsxs(`span`, {
                            className: `text-mist`,
                            children: [l(t && Math.max(1, Math.floor(t * 100))), `٪`],
                          }),
                        ],
                      }),
                      z.jsx(`i`, {
                        className: `h-1.5 overflow-hidden rounded-full bg-white/10`,
                        children: z.jsx(`i`, {
                          className: `block h-full rounded-full bg-gold`,
                          style: { width: `${Math.min(100, t * 100)}%` },
                        }),
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          }),
          z.jsxs(`nav`, {
            "aria-label": `بخش‌های پنل`,
            className: `grid gap-1 rounded-[1.8rem] bg-white/7 p-1.5 max-lg:grid-cols-5`,
            children: [
              Object.entries(nl).map(([e, [r, i, a]]) =>
                z.jsx(
                  tl,
                  {
                    icon: r,
                    short: i,
                    long: a,
                    "aria-current": t === e ? `page` : void 0,
                    onClick: () => n(e),
                  },
                  e,
                ),
              ),
              z.jsx(tl, { icon: `exit`, short: `خروج`, long: `بیرون شدن`, onClick: o }),
            ],
          }),
        ],
      }),
      z.jsxs(`section`, {
        "aria-label": f,
        className: `min-w-0`,
        children: [
          z.jsxs(`header`, {
            className: `mb-6 flex flex-wrap items-center gap-3`,
            children: [
              z.jsx(`h1`, {
                className: `me-auto font-display text-3xl leading-normal font-extrabold md:text-4xl`,
                children: f,
              }),
              t === `list` &&
                z.jsxs(`button`, {
                  type: `button`,
                  onClick: r,
                  className: `btn btn-gold`,
                  children: [z.jsx(p, { name: `plus` }), `پروژهٔ نو`],
                }),
            ],
          }),
          {
            list: () => z.jsx(dc, { all: c, warn: la(u), onOpen: i }),
            backup: () => z.jsx(el, { saved: e, onBack: a }),
            login: () => z.jsx(ii, { ask: s }),
            guide: () => z.jsx(ic, {}),
          }[t](),
        ],
      }),
    ],
  });
}
tt.createRoot(document.getElementById(`root`)).render(
  z.jsx(function () {
    let [e, t] = L.useState(null),
      [n, r] = L.useState(!0),
      [i, a] = L.useState(null),
      [o, s] = L.useState(`list`),
      [c, l] = L.useState(null),
      [u, d] = L.useState(null),
      [f, p] = L.useState(!1),
      [m, h] = L.useState(!1),
      [g, _] = L.useState(0),
      v = L.useRef(() => {}),
      y = L.useRef(),
      [b, x] = L.useState(null),
      S = () =>
        R(`GET`, { do: `all` }).then(
          (e) => {
            t(e), r(!0), a(null);
          },
          (e) => {
            e.status === 401 ? r(!1) : a(e.message);
          },
        );
    L.useEffect(() => {
      S();
    }, []),
      (y.current ??= (e) => {
        e.error && (console.error(e.error), h(!0)),
          e.context === void 0 ? v.current(e) : (d(null), e.context && _((e) => e + 1));
      });
    let C = (e) => {
        l(e), p(!0), s(`edit`);
      },
      w = o === `edit`;
    return z.jsxs(`main`, {
      className: `dusk min-h-dvh`,
      onDragOver: (e) => e.preventDefault(),
      onDrop: (e) => e.preventDefault(),
      children: [
        !w &&
          z.jsxs(`div`, {
            inert: !n || !!b,
            className: `mx-auto max-w-7xl px-5 pt-[max(2rem,env(safe-area-inset-top))] pb-16`,
            children: [
              o === `new`
                ? z.jsx(uc, { onDone: C, onClose: () => s(`list`) })
                : e
                  ? z.jsx(rl, {
                      saved: e,
                      page: o,
                      onPage: s,
                      ask: () => new Promise((e, t) => x({ yes: e, no: t })),
                      onNew: () => s(`new`),
                      onOpen: (t) => C({ project: t, notes: la(sc(e)) }),
                      onBack: S,
                      onOut: () =>
                        R(`POST`, { do: `logout` }).then(
                          () => {
                            t(null), r(!1), s(`list`);
                          },
                          (e) => a(e.message),
                        ),
                    })
                  : n &&
                    !i &&
                    z.jsx(`p`, {
                      role: `status`,
                      className: `grid min-h-[60vh] place-items-center`,
                      children: z.jsx(T, {}),
                    }),
              i &&
                z.jsxs(`div`, {
                  role: `alert`,
                  className: `panel mt-6 flex flex-wrap items-center justify-between gap-4 p-5`,
                  children: [
                    i,
                    z.jsx(`button`, { type: `button`, onClick: S, className: `link`, children: `دوباره` }),
                  ],
                }),
            ],
          }),
        f &&
          !m &&
          z.jsx(`div`, {
            className: `fixed inset-x-0 top-0 h-lvh ${w ? `` : `invisible`}`,
            "aria-hidden": `true`,
            children: z.jsx(L.Suspense, {
              fallback: null,
              children: z.jsx(
                cc,
                {
                  edit: !0,
                  active: w,
                  reduced: matchMedia(`(prefers-reduced-motion: reduce)`).matches,
                  side: 1,
                  onReady: d,
                  notify: y.current,
                },
                g,
              ),
            }),
          }),
        w &&
          z.jsx(
            nc,
            {
              work: c,
              world: u,
              broken: m,
              bus: v,
              onLogin: () => r(!1),
              onClose: () => {
                s(`list`), l(null), S();
              },
            },
            c.project.slug,
          ),
        (!n || b) &&
          z.jsx(lc, {
            again: !!b,
            onBack: () => {
              b.no(Error(``)), x(null);
            },
            onDone: () => {
              b?.yes(), x(null), r(!0), S();
            },
          }),
      ],
    });
  }, {}),
);
