const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["assets/USDZExporter-yYVZbkhi.js", "assets/three.module-CCLKIUXw.js"]),
) => i.map((i) => d[i]);
import {
  E as e,
  G as t,
  H as n,
  K as r,
  L as i,
  O as a,
  Y as o,
  a as s,
  at as c,
  b as l,
  c as u,
  ft as d,
  i as f,
  p,
  rt as m,
  s as h,
  y as g,
  z as _,
} from "./three.module-CCLKIUXw.js";
import { t as v } from "./src-DiA8kKUS.js";
var y = 0.5,
  b = 120,
  x = 0.6,
  S = 1.5;
function C({ meshes: t, size: r = 1 }, i) {
  let a = new e(),
    o = new p(`#8fa9bb`);
  for (let {
    geometry: {
      index: { array: e },
      attributes: r,
      drawRange: s,
    },
    material: c,
  } of t) {
    let { color: t, map: l } = c,
      d = `uSee` in (c.userData.mine ?? {}),
      f = i && c.side === 2,
      m = {};
    for (let n = s.start; n < Math.min(e.length, s.start + s.count); n += 3) {
      let [i, a, o] = e.subarray(n, n + 3),
        s = c.vertexColors ? new p().fromBufferAttribute(r.color, i).multiply(t).getHexString() : ``,
        l = (m[s] ??= []);
      l.push(i, a, o), f && l.push(i, o, a);
    }
    for (let e in m) {
      let i = new u();
      for (let t of l ? [`position`, `uv`] : [`position`]) {
        let { array: n, itemSize: a } = r[t],
          o = new Float32Array(m[e].length * a);
        m[e].forEach((e, t) => {
          for (let r = 0; r < a; r++) o[t * a + r] = n[e * a + r];
        }),
          i.setAttribute(t, new h(o, a));
      }
      i.computeVertexNormals();
      let s = new _(
        i,
        new n({
          color: e ? `#${e}` : d ? t.clone().lerp(o, 0.5) : t,
          map: l,
          roughness: Math.max(0.2, c.roughness),
          metalness: c.metalness * 0.5,
          opacity: c.opacity,
          transparent: c.transparent,
          side: f ? 0 : c.side,
        }),
      );
      (s.castShadow = !c.transparent), a.add(s);
    }
  }
  let c = new s().setFromObject(a),
    l = c.getCenter(new d()),
    f = new e();
  return (
    a.position.set(-l.x, -c.min.y, -l.z),
    f.scale.setScalar(r),
    f.add(a),
    (f.userData.size = c.getSize(new d()).multiplyScalar(r)),
    f
  );
}
async function w(t, n, r, i) {
  let { USDZExporter: a } = await v(
      async () => {
        let { USDZExporter: e } = await import(`./USDZExporter-yYVZbkhi.js`);
        return { USDZExporter: e };
      },
      __vite__mapDeps([0, 1]),
    ),
    o = C(await n, !0),
    { x: s, y: c, z: l } = o.userData.size,
    u = new e().add(o);
  i ? o.scale.multiplyScalar(y / Math.max(s, c, l)) : (o.position.z = -l / 2 - c * 0.3),
    u.updateMatrixWorld(!0);
  let d = new Blob([await new a().parseAsync(u, { quickLookCompatible: !0 })], {
      type: `model/vnd.usdz+zip`,
    }),
    f = Object.assign(document.createElement(`a`), {
      rel: `ar`,
      href: URL.createObjectURL(d),
      download: `${r}.usdz`,
      hidden: !0,
    });
  return (
    f.append(new Image()),
    t.append(f),
    f.click(),
    f.remove(),
    setTimeout(() => URL.revokeObjectURL(f.href), 6e4),
    d
  );
}
async function T(e) {
  let t = await navigator.xr.requestSession(`immersive-ar`, {
      requiredFeatures: [`hit-test`],
      optionalFeatures: [`dom-overlay`],
      domOverlay: { root: e },
    }),
    n,
    r;
  return {
    ended: new Promise((e) => t.addEventListener(`end`, e)),
    end: () => t.end().catch(() => {}),
    async wear(e) {
      (n = e.xr),
        (n.enabled = !0),
        n.setReferenceSpaceType(`local`),
        await n.setSession(t),
        (r = await t.requestHitTestSource({ space: await t.requestReferenceSpace(`viewer`) }));
    },
    see(e) {
      let t = n.getReferenceSpace(),
        i = e?.getViewerPose(t);
      return (
        i && {
          p: i.transform.position,
          q: i.transform.orientation,
          hit: e.getHitTestResults(r)[0]?.getPose(t)?.transform.position,
        }
      );
    },
  };
}
var { degToRad: E, radToDeg: D } = i,
  O = new o(-Math.SQRT1_2, 0, 0, Math.SQRT1_2),
  k = new d(0, 0, 1),
  A = new o(),
  j = new l(),
  M = ({ alpha: e, beta: t, gamma: n }, r, i) =>
    i
      .setFromEuler(j.set(E(t), E(e), -E(n), `YXZ`))
      .multiply(O)
      .multiply(A.setFromAxisAngle(k, -E(r)));
async function N(e) {
  let t = Object.assign(document.createElement(`video`), {
    autoplay: !0,
    muted: !0,
    playsInline: !0,
    ariaHidden: `true`,
    className: `absolute inset-0 -z-10 size-full bg-ink object-cover`,
  });
  e.prepend(t);
  let n = (t.srcObject = await navigator.mediaDevices
      .getUserMedia({ video: { facingMode: `environment`, width: { ideal: 1280 } } })
      .catch((e) => {
        throw (t.remove(), e);
      })),
    r = new AbortController(),
    { signal: i } = r,
    a = new d(),
    s = new d(),
    c = new o().setFromAxisAngle(new d(1, 0, 0), -0.6),
    l = c.clone(),
    u,
    f,
    p;
  return (
    addEventListener(
      `deviceorientation`,
      (e) => {
        e.beta !== null && M(e, screen.orientation?.angle ?? window.orientation ?? 0, c);
      },
      { signal: i },
    ),
    {
      small: 0.32,
      ended: new Promise((e) => {
        p = e;
      }),
      async end() {
        r.abort();
        for (let e of n.getTracks()) e.stop();
        t.remove(), f?.remove(), p();
      },
      async wear(n, r) {
        let a = () => {
          let { clientWidth: t, clientHeight: i } = e;
          n.setSize(t, i, !1),
            (r.aspect = t / i),
            (r.fov = 2 * D(Math.atan(0.64 * Math.min(1, i / t)))),
            r.updateProjectionMatrix();
        };
        (u = r),
          (f = n.domElement),
          (f.className = `absolute inset-0 -z-10 size-full`),
          t.after(f),
          n.setPixelRatio(Math.min(1.5, devicePixelRatio)),
          a(),
          addEventListener(`resize`, a, { signal: i });
      },
      see(e, t) {
        return (
          u.quaternion.copy(l.slerp(c, 0.4)),
          s.set(0, 0, -1).applyQuaternion(l),
          (s.y = Math.min(-0.3, s.y)),
          { p: a, q: l, hit: s.multiplyScalar((t ? 0.5 : S) / -s.y) }
        );
      },
    }
  );
}
async function P(n, i, s) {
  let l = (await T(n).catch(() => null)) ?? (await N(n));
  s({ open: !0 });
  let u = new f({ antialias: !0, alpha: !0 }),
    p = new m(),
    h = new t(60, 1, 0.05, 900),
    v = new e(),
    S = new g(`#fff3df`, 2.6);
  l.ended.then(() => {
    u.setAnimationLoop(null),
      p.traverse((e) => {
        e.geometry?.dispose(), e.material?.dispose();
      }),
      u.dispose(),
      u.forceContextLoss(),
      s({ end: !0 });
  });
  let w,
    E,
    D = 1,
    O = null,
    k = !1,
    A = !!l.small,
    j = 0,
    M = 0,
    P = new d(),
    F = new d(),
    I = new d(),
    L = new d(),
    R = new o(),
    z = 0;
  try {
    (u.shadowMap.enabled = !0), await l.wear(u, h);
  } catch (e) {
    throw (await l.end(), e);
  }
  A && s({ found: !0, small: A }),
    (v.visible = !1),
    v.add(S, S.target),
    (S.castShadow = !0),
    S.shadow.mapSize.setScalar(1024),
    p.add(v, new a(`#ffffff`, `#a89a86`, 1.7));
  let B = () => {
    let e = Math.max(E.x, E.y, E.z) * D,
      t = S.shadow.camera;
    w.scale.setScalar(D),
      S.position.set(e * 0.7, e * 1.5, e * 0.9),
      Object.assign(t, { left: -e, right: e, top: e, bottom: -e, near: e * 0.1, far: e * 4 }),
      t.updateProjectionMatrix(),
      (S.shadow.normalBias = 0.002 * e);
  };
  Promise.resolve(i)
    .then((t) => {
      w = new e();
      let n = C(t);
      E = n.userData.size;
      let i = Math.max(E.x, E.z) * 3,
        a = new _(new r(i, i).rotateX(-Math.PI / 2), new c({ opacity: 0.38 }));
      (a.receiveShadow = !0),
        n.traverse((e) => {
          e.receiveShadow = !0;
        }),
        w.add(n, a),
        v.add(w),
        V.small(A),
        s({ ready: !0 });
    })
    .catch((e) => {
      s({ error: e }), V.end();
    });
  let V = {
    hold(e) {
      k = e;
    },
    turn(e) {
      j += e * 0.01;
    },
    end: l.end,
    small(e) {
      (A = e), (k = !1), w && ((D = e ? (l.small ?? y) / Math.max(E.x, E.y, E.z) : 1), B());
    },
  };
  return (
    u.setAnimationLoop((e, t) => {
      let n = l.see(t, A),
        r = Math.min(0.1, (e - M) / 1e3);
      if (((M = e), !n)) return;
      let { p: i, q: a, hit: o } = n;
      if (
        (F.set(i.x, i.y, i.z),
        I.set(0, 0, -1).applyQuaternion(R.set(a.x, a.y, a.z, a.w)),
        o && F.y - o.y > x && (O === null && s({ found: !0 }), (O = O === null ? o.y : O + (o.y - O) * 0.1)),
        !k && w)
      ) {
        let e = !1;
        if (A) o && (P.set(o.x, o.y, o.z), (e = !0));
        else if (O !== null) {
          let t = Math.hypot(I.x, I.z) || 0.001,
            n = I.y < -0.01 ? Math.min(b, ((F.y - O) / -I.y) * t) : b;
          P.set(F.x + (I.x / t) * n, O, F.z + (I.z / t) * n), (e = !0);
        }
        e &&
          ((z = Math.atan2(F.x - P.x, F.z - P.z)),
          L.copy(P),
          A ||
            L.add(
              I.setY(0)
                .normalize()
                .multiplyScalar(E.z / 2),
            ),
          v.visible || ((v.visible = !0), v.position.copy(L)));
      }
      v.position.lerp(L, 1 - Math.exp(-r * 9)), (v.rotation.y = z + j), u.render(p, h);
    }),
    V
  );
}
export { w as apple, M as facing, C as plain, P as web };
