var e = 0.62,
  t = 0.05;
function n(n, r) {
  let [i, a] = n.eye,
    o = n.look[0] - i,
    s = n.look[1] - a,
    c = Math.hypot(o, s),
    l = Math.min(3.4, c),
    u = [i + (o / c) * l, a + (s / c) * l],
    d = (t) => {
      let n = Math.sin(t),
        r = Math.cos(t),
        o = 1 - 0.16 * Math.abs(t / e);
      return [u[0] + ((i - u[0]) * r + (a - u[1]) * n) * o, u[1] + ((a - u[1]) * r - (i - u[0]) * n) * o];
    },
    f = (n) => {
      let i = 0;
      for (; i + t <= e && r(...d((i + t) * n)); ) i += t;
      return i * n;
    },
    [p, m] = n.open ? [0, 0] : [f(1), f(-1)],
    h = Math.abs(p) >= Math.abs(m) ? p : m;
  return Math.abs(h) * l < 0.5
    ? Object.assign((e) => [i, a, 0.3 * Math.sin(e * Math.PI * 2) * (1 - e * 0.5)], { still: !0 })
    : (e) => [...d(h * e), h * e];
}
var r = [`hall`, `foyer`, `lobby`, `store`],
  i = (e) => e.slice(1).reduce((t, [n, r], i) => t + Math.hypot(n - e[i][0], r - e[i][1]), 0);
function a(e, t) {
  let n = e.rooms.filter((e) => e.apt === t && !r.includes(e.kind)),
    a = n.findIndex((t) => t.id === e.start),
    o = n.splice(Math.max(0, a), 1);
  for (; n.length; ) {
    let t = o.at(-1),
      r = n.map((n) => i([t.eye, ...(e.route(t, n) ?? [[1e3, 1e3]]), n.eye]));
    o.push(...n.splice(r.indexOf(Math.min(...r)), 1));
  }
  return o;
}
export { a as n, n as t };
