import { F as e } from "./src-DiA8kKUS.js";
function t(e) {
  return new Worker(`/nawara-last/assets/prep.worker-D4Mm6Khj.js`, { name: e?.name });
}
var n = matchMedia(`(pointer: coarse)`).matches || (navigator.deviceMemory ?? 8) <= 4,
  r,
  i = 0,
  a = new Map(),
  o = {},
  s = (e, n) =>
    new Promise((o, s) => {
      r ||
        ((r = new t()),
        (r.onmessage = ({ data: { n: e, out: t } }) => {
          a.get(e)?.done(t), a.delete(e);
        }),
        (r.onerror = () => {
          r.terminate(), (r = null), a.forEach((e) => e.fail(Error(`prep worker`))), a.clear();
        })),
        a.set(++i, { done: o, fail: s }),
        r.postMessage({ n: i, job: e, arg: n });
    }),
  c = () => e(o, `first`, () => Promise.all([s(`land`, n), s(`building`), s(`crane`)]));
export { n, s as r, c as t };
