(function () {
  /**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   */
  let e = 1e3,
    t = 1001,
    n = 1002,
    r = 1003,
    i = 1006,
    a = 1008,
    o = 1009,
    s = 1015,
    c = 1023,
    l = 2300,
    u = 2301,
    d = 2302,
    f = 2303,
    p = 2400,
    m = 2401,
    h = 2402,
    g = `srgb`,
    _ = `srgb-linear`,
    v = `linear`,
    y = 7680,
    b = 35044,
    x = 2e3;
  function S(e) {
    for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
    return !1;
  }
  function C(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
  }
  function w(e) {
    return document.createElementNS(`http://www.w3.org/1999/xhtml`, e);
  }
  let T = {};
  function E(...e) {
    let t = `THREE.` + e.shift();
    console.log(t, ...e);
  }
  function D(e) {
    let t = e[0];
    if (typeof t == `string` && t.startsWith(`TSL:`)) {
      let t = e[1];
      t && t.isStackTrace
        ? (e[0] += ` ` + t.getLocation())
        : (e[1] = `Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`);
    }
    return e;
  }
  function O(...e) {
    e = D(e);
    let t = `THREE.` + e.shift();
    {
      let n = e[0];
      n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
    }
  }
  function k(...e) {
    e = D(e);
    let t = `THREE.` + e.shift();
    {
      let n = e[0];
      n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
    }
  }
  function A(...e) {
    let t = e.join(` `);
    t in T || ((T[t] = !0), O(...e));
  }
  var j = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
    }
    hasEventListener(e, t) {
      let n = this._listeners;
      return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      let n = this._listeners;
      if (n === void 0) return;
      let r = n[e];
      if (r !== void 0) {
        let e = r.indexOf(t);
        e !== -1 && r.splice(e, 1);
      }
    }
    dispatchEvent(e) {
      let t = this._listeners;
      if (t === void 0) return;
      let n = t[e.type];
      if (n !== void 0) {
        e.target = this;
        let t = n.slice(0);
        for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
        e.target = null;
      }
    }
  };
  let M =
      /* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(
        `.`,
      ),
    N = 1234567,
    P = Math.PI / 180,
    F = 180 / Math.PI;
  function I() {
    let e = (Math.random() * 0xffffffff) | 0,
      t = (Math.random() * 0xffffffff) | 0,
      n = (Math.random() * 0xffffffff) | 0,
      r = (Math.random() * 0xffffffff) | 0;
    return (
      M[e & 255] +
      M[(e >> 8) & 255] +
      M[(e >> 16) & 255] +
      M[(e >> 24) & 255] +
      `-` +
      M[t & 255] +
      M[(t >> 8) & 255] +
      `-` +
      M[((t >> 16) & 15) | 64] +
      M[(t >> 24) & 255] +
      `-` +
      M[(n & 63) | 128] +
      M[(n >> 8) & 255] +
      `-` +
      M[(n >> 16) & 255] +
      M[(n >> 24) & 255] +
      M[r & 255] +
      M[(r >> 8) & 255] +
      M[(r >> 16) & 255] +
      M[(r >> 24) & 255]
    ).toLowerCase();
  }
  function L(e, t, n) {
    return Math.max(t, Math.min(n, e));
  }
  function ee(e, t) {
    return ((e % t) + t) % t;
  }
  function te(e, t, n) {
    return (1 - n) * e + n * t;
  }
  function ne(e) {
    switch (e.constructor) {
      case Uint32Array:
        return 0xffffffff;
      case Uint16Array:
        return 65535;
      case Uint8Array:
      case Uint8ClampedArray:
        return 255;
      case Int32Array:
        return 0x7fffffff;
      case Int16Array:
        return 32767;
      case Int8Array:
        return 127;
    }
  }
  function re(e, t) {
    if (t.constructor === Float32Array || (typeof Float16Array < `u` && t.constructor === Float16Array))
      return e;
    let n = ne(t);
    if (n === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
    return Math.max(e / n, -1);
  }
  function ie(e, t) {
    if (t.constructor === Float32Array || (typeof Float16Array < `u` && t.constructor === Float16Array))
      return e;
    let n = ne(t);
    if (n === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
    return Math.round(e * n);
  }
  let ae = {
    DEG2RAD: P,
    RAD2DEG: F,
    generateUUID: I,
    clamp: L,
    euclideanModulo: ee,
    mapLinear: function (e, t, n, r, i) {
      return r + ((e - t) * (i - r)) / (n - t);
    },
    inverseLerp: function (e, t, n) {
      return e === t ? 0 : (n - e) / (t - e);
    },
    lerp: te,
    damp: function (e, t, n, r) {
      return te(e, t, 1 - Math.exp(-n * r));
    },
    pingpong: function (e, t = 1) {
      return t - Math.abs(ee(e, t * 2) - t);
    },
    smoothstep: function (e, t, n) {
      return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t)) * e * (3 - 2 * e);
    },
    smootherstep: function (e, t, n) {
      return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t)) * e * e * (e * (e * 6 - 15) + 10);
    },
    randInt: function (e, t) {
      return e + Math.floor(Math.random() * (t - e + 1));
    },
    randFloat: function (e, t) {
      return e + Math.random() * (t - e);
    },
    randFloatSpread: function (e) {
      return e * (0.5 - Math.random());
    },
    seededRandom: function (e) {
      e !== void 0 && (N = e);
      let t = (N += 0x6d2b79f5);
      return (
        (t = Math.imul(t ^ (t >>> 15), t | 1)),
        (((t ^= t + Math.imul(t ^ (t >>> 7), t | 61)) ^ (t >>> 14)) >>> 0) / 4294967296
      );
    },
    degToRad: function (e) {
      return e * P;
    },
    radToDeg: function (e) {
      return e * F;
    },
    isPowerOfTwo: function (e) {
      return e > 0 && Number.isInteger(e) && 2 ** Math.round(Math.log2(e)) === e;
    },
    ceilPowerOfTwo: function (e) {
      return 2 ** Math.ceil(Math.log2(e));
    },
    floorPowerOfTwo: function (e) {
      return 2 ** Math.floor(Math.log2(e));
    },
    setQuaternionFromProperEuler: function (e, t, n, r, i) {
      let a = Math.cos,
        o = Math.sin,
        s = a(n / 2),
        c = o(n / 2),
        l = a((t + r) / 2),
        u = o((t + r) / 2),
        d = a((t - r) / 2),
        f = o((t - r) / 2),
        p = a((r - t) / 2),
        m = o((r - t) / 2);
      switch (i) {
        case `XYX`:
          e.set(s * u, c * d, c * f, s * l);
          break;
        case `YZY`:
          e.set(c * f, s * u, c * d, s * l);
          break;
        case `ZXZ`:
          e.set(c * d, c * f, s * u, s * l);
          break;
        case `XZX`:
          e.set(s * u, c * m, c * p, s * l);
          break;
        case `YXY`:
          e.set(c * p, s * u, c * m, s * l);
          break;
        case `ZYZ`:
          e.set(c * m, c * p, s * u, s * l);
          break;
        default:
          O(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: ` + i);
      }
    },
    normalize: ie,
    denormalize: re,
  };
  var R = class {
      static {
        this.prototype.isVector2 = !0;
      }
      constructor(e = 0, t = 0) {
        (this.x = e), (this.y = t);
      }
      get width() {
        return this.x;
      }
      set width(e) {
        this.x = e;
      }
      get height() {
        return this.y;
      }
      set height(e) {
        this.y = e;
      }
      set(e, t) {
        return (this.x = e), (this.y = t), this;
      }
      setScalar(e) {
        return (this.x = e), (this.y = e), this;
      }
      setX(e) {
        return (this.x = e), this;
      }
      setY(e) {
        return (this.y = e), this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          default:
            throw Error(`THREE.Vector2: index is out of range: ` + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw Error(`THREE.Vector2: index is out of range: ` + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(e) {
        return (this.x = e.x), (this.y = e.y), this;
      }
      add(e) {
        return (this.x += e.x), (this.y += e.y), this;
      }
      addScalar(e) {
        return (this.x += e), (this.y += e), this;
      }
      addVectors(e, t) {
        return (this.x = e.x + t.x), (this.y = e.y + t.y), this;
      }
      addScaledVector(e, t) {
        return (this.x += e.x * t), (this.y += e.y * t), this;
      }
      sub(e) {
        return (this.x -= e.x), (this.y -= e.y), this;
      }
      subScalar(e) {
        return (this.x -= e), (this.y -= e), this;
      }
      subVectors(e, t) {
        return (this.x = e.x - t.x), (this.y = e.y - t.y), this;
      }
      multiply(e) {
        return (this.x *= e.x), (this.y *= e.y), this;
      }
      multiplyScalar(e) {
        return (this.x *= e), (this.y *= e), this;
      }
      divide(e) {
        return (this.x /= e.x), (this.y /= e.y), this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      applyMatrix3(e) {
        let t = this.x,
          n = this.y,
          r = e.elements;
        return (this.x = r[0] * t + r[3] * n + r[6]), (this.y = r[1] * t + r[4] * n + r[7]), this;
      }
      min(e) {
        return (this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), this;
      }
      max(e) {
        return (this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), this;
      }
      clamp(e, t) {
        return (this.x = L(this.x, e.x, t.x)), (this.y = L(this.y, e.y, t.y)), this;
      }
      clampScalar(e, t) {
        return (this.x = L(this.x, e, t)), (this.y = L(this.y, e, t)), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
      }
      floor() {
        return (this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this;
      }
      ceil() {
        return (this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this;
      }
      round() {
        return (this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this;
      }
      roundToZero() {
        return (this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this;
      }
      negate() {
        return (this.x = -this.x), (this.y = -this.y), this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y;
      }
      cross(e) {
        return this.x * e.y - this.y * e.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(L(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x,
          n = this.y - e.y;
        return t * t + n * n;
      }
      manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), this;
      }
      lerpVectors(e, t, n) {
        return (this.x = e.x + (t.x - e.x) * n), (this.y = e.y + (t.y - e.y) * n), this;
      }
      equals(e) {
        return e.x === this.x && e.y === this.y;
      }
      fromArray(e, t = 0) {
        return (this.x = e[t]), (this.y = e[t + 1]), this;
      }
      toArray(e = [], t = 0) {
        return (e[t] = this.x), (e[t + 1] = this.y), e;
      }
      fromBufferAttribute(e, t) {
        return (this.x = e.getX(t)), (this.y = e.getY(t)), this;
      }
      rotateAround(e, t) {
        let n = Math.cos(t),
          r = Math.sin(t),
          i = this.x - e.x,
          a = this.y - e.y;
        return (this.x = i * n - a * r + e.x), (this.y = i * r + a * n + e.y), this;
      }
      random() {
        return (this.x = Math.random()), (this.y = Math.random()), this;
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y;
      }
    },
    z = class {
      constructor(e = 0, t = 0, n = 0, r = 1) {
        (this.isQuaternion = !0), (this._x = e), (this._y = t), (this._z = n), (this._w = r);
      }
      static slerpFlat(e, t, n, r, i, a, o) {
        let s = n[r + 0],
          c = n[r + 1],
          l = n[r + 2],
          u = n[r + 3],
          d = i[a + 0],
          f = i[a + 1],
          p = i[a + 2],
          m = i[a + 3];
        if (u !== m || s !== d || c !== f || l !== p) {
          let e = s * d + c * f + l * p + u * m;
          e < 0 && ((d = -d), (f = -f), (p = -p), (m = -m), (e = -e));
          let t = 1 - o;
          if (e < 0.9995) {
            let n = Math.acos(e),
              r = Math.sin(n);
            (t = Math.sin(t * n) / r),
              (o = Math.sin(o * n) / r),
              (s = s * t + d * o),
              (c = c * t + f * o),
              (l = l * t + p * o),
              (u = u * t + m * o);
          } else {
            (s = s * t + d * o), (c = c * t + f * o), (l = l * t + p * o), (u = u * t + m * o);
            let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
            (s *= e), (c *= e), (l *= e), (u *= e);
          }
        }
        (e[t] = s), (e[t + 1] = c), (e[t + 2] = l), (e[t + 3] = u);
      }
      static multiplyQuaternionsFlat(e, t, n, r, i, a) {
        let o = n[r],
          s = n[r + 1],
          c = n[r + 2],
          l = n[r + 3],
          u = i[a],
          d = i[a + 1],
          f = i[a + 2],
          p = i[a + 3];
        return (
          (e[t] = o * p + l * u + s * f - c * d),
          (e[t + 1] = s * p + l * d + c * u - o * f),
          (e[t + 2] = c * p + l * f + o * d - s * u),
          (e[t + 3] = l * p - o * u - s * d - c * f),
          e
        );
      }
      get x() {
        return this._x;
      }
      set x(e) {
        (this._x = e), this._onChangeCallback();
      }
      get y() {
        return this._y;
      }
      set y(e) {
        (this._y = e), this._onChangeCallback();
      }
      get z() {
        return this._z;
      }
      set z(e) {
        (this._z = e), this._onChangeCallback();
      }
      get w() {
        return this._w;
      }
      set w(e) {
        (this._w = e), this._onChangeCallback();
      }
      set(e, t, n, r) {
        return (this._x = e), (this._y = t), (this._z = n), (this._w = r), this._onChangeCallback(), this;
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(e) {
        return (
          (this._x = e.x), (this._y = e.y), (this._z = e.z), (this._w = e.w), this._onChangeCallback(), this
        );
      }
      setFromEuler(e, t = !0) {
        let n = e._x,
          r = e._y,
          i = e._z,
          a = e._order,
          o = Math.cos,
          s = Math.sin,
          c = o(n / 2),
          l = o(r / 2),
          u = o(i / 2),
          d = s(n / 2),
          f = s(r / 2),
          p = s(i / 2);
        switch (a) {
          case `XYZ`:
            (this._x = d * l * u + c * f * p),
              (this._y = c * f * u - d * l * p),
              (this._z = c * l * p + d * f * u),
              (this._w = c * l * u - d * f * p);
            break;
          case `YXZ`:
            (this._x = d * l * u + c * f * p),
              (this._y = c * f * u - d * l * p),
              (this._z = c * l * p - d * f * u),
              (this._w = c * l * u + d * f * p);
            break;
          case `ZXY`:
            (this._x = d * l * u - c * f * p),
              (this._y = c * f * u + d * l * p),
              (this._z = c * l * p + d * f * u),
              (this._w = c * l * u - d * f * p);
            break;
          case `ZYX`:
            (this._x = d * l * u - c * f * p),
              (this._y = c * f * u + d * l * p),
              (this._z = c * l * p - d * f * u),
              (this._w = c * l * u + d * f * p);
            break;
          case `YZX`:
            (this._x = d * l * u + c * f * p),
              (this._y = c * f * u + d * l * p),
              (this._z = c * l * p - d * f * u),
              (this._w = c * l * u - d * f * p);
            break;
          case `XZY`:
            (this._x = d * l * u - c * f * p),
              (this._y = c * f * u - d * l * p),
              (this._z = c * l * p + d * f * u),
              (this._w = c * l * u + d * f * p);
            break;
          default:
            O(`Quaternion: .setFromEuler() encountered an unknown order: ` + a);
        }
        return t === !0 && this._onChangeCallback(), this;
      }
      setFromAxisAngle(e, t) {
        let n = t / 2,
          r = Math.sin(n);
        return (
          (this._x = e.x * r),
          (this._y = e.y * r),
          (this._z = e.z * r),
          (this._w = Math.cos(n)),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(e) {
        let t = e.elements,
          n = t[0],
          r = t[4],
          i = t[8],
          a = t[1],
          o = t[5],
          s = t[9],
          c = t[2],
          l = t[6],
          u = t[10],
          d = n + o + u;
        if (d > 0) {
          let e = 0.5 / Math.sqrt(d + 1);
          (this._w = 0.25 / e), (this._x = (l - s) * e), (this._y = (i - c) * e), (this._z = (a - r) * e);
        } else if (n > o && n > u) {
          let e = 2 * Math.sqrt(1 + n - o - u);
          (this._w = (l - s) / e), (this._x = 0.25 * e), (this._y = (r + a) / e), (this._z = (i + c) / e);
        } else if (o > u) {
          let e = 2 * Math.sqrt(1 + o - n - u);
          (this._w = (i - c) / e), (this._x = (r + a) / e), (this._y = 0.25 * e), (this._z = (s + l) / e);
        } else {
          let e = 2 * Math.sqrt(1 + u - n - o);
          (this._w = (a - r) / e), (this._x = (i + c) / e), (this._y = (s + l) / e), (this._z = 0.25 * e);
        }
        return this._onChangeCallback(), this;
      }
      setFromUnitVectors(e, t) {
        let n = e.dot(t) + 1;
        return (
          n < 1e-8
            ? ((n = 0),
              Math.abs(e.x) > Math.abs(e.z)
                ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = n))
                : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = n)))
            : ((this._x = e.y * t.z - e.z * t.y),
              (this._y = e.z * t.x - e.x * t.z),
              (this._z = e.x * t.y - e.y * t.x),
              (this._w = n)),
          this.normalize()
        );
      }
      angleTo(e) {
        return 2 * Math.acos(Math.abs(L(this.dot(e), -1, 1)));
      }
      rotateTowards(e, t) {
        let n = this.angleTo(e);
        if (n === 0) return this;
        let r = Math.min(1, t / n);
        return this.slerp(e, r), this;
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return (this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this;
      }
      dot(e) {
        return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
      }
      lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      }
      normalize() {
        let e = this.length();
        return (
          e === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((e = 1 / e), (this._x *= e), (this._y *= e), (this._z *= e), (this._w *= e)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(e) {
        return this.multiplyQuaternions(this, e);
      }
      premultiply(e) {
        return this.multiplyQuaternions(e, this);
      }
      multiplyQuaternions(e, t) {
        let n = e._x,
          r = e._y,
          i = e._z,
          a = e._w,
          o = t._x,
          s = t._y,
          c = t._z,
          l = t._w;
        return (
          (this._x = n * l + a * o + r * c - i * s),
          (this._y = r * l + a * s + i * o - n * c),
          (this._z = i * l + a * c + n * s - r * o),
          (this._w = a * l - n * o - r * s - i * c),
          this._onChangeCallback(),
          this
        );
      }
      slerp(e, t) {
        let n = e._x,
          r = e._y,
          i = e._z,
          a = e._w,
          o = this.dot(e);
        o < 0 && ((n = -n), (r = -r), (i = -i), (a = -a), (o = -o));
        let s = 1 - t;
        if (o < 0.9995) {
          let e = Math.acos(o),
            c = Math.sin(e);
          (s = Math.sin(s * e) / c),
            (t = Math.sin(t * e) / c),
            (this._x = this._x * s + n * t),
            (this._y = this._y * s + r * t),
            (this._z = this._z * s + i * t),
            (this._w = this._w * s + a * t),
            this._onChangeCallback();
        } else
          (this._x = this._x * s + n * t),
            (this._y = this._y * s + r * t),
            (this._z = this._z * s + i * t),
            (this._w = this._w * s + a * t),
            this.normalize();
        return this;
      }
      slerpQuaternions(e, t, n) {
        return this.copy(e).slerp(t, n);
      }
      random() {
        let e = 2 * Math.PI * Math.random(),
          t = 2 * Math.PI * Math.random(),
          n = Math.random(),
          r = Math.sqrt(1 - n),
          i = Math.sqrt(n);
        return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
      }
      equals(e) {
        return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
      }
      fromArray(e, t = 0) {
        return (
          (this._x = e[t]),
          (this._y = e[t + 1]),
          (this._z = e[t + 2]),
          (this._w = e[t + 3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(e = [], t = 0) {
        return (e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._w), e;
      }
      fromBufferAttribute(e, t) {
        return (
          (this._x = e.getX(t)),
          (this._y = e.getY(t)),
          (this._z = e.getZ(t)),
          (this._w = e.getW(t)),
          this._onChangeCallback(),
          this
        );
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(e) {
        return (this._onChangeCallback = e), this;
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        yield this._x, yield this._y, yield this._z, yield this._w;
      }
    },
    B = class {
      static {
        this.prototype.isVector3 = !0;
      }
      constructor(e = 0, t = 0, n = 0) {
        (this.x = e), (this.y = t), (this.z = n);
      }
      set(e, t, n) {
        return n === void 0 && (n = this.z), (this.x = e), (this.y = t), (this.z = n), this;
      }
      setScalar(e) {
        return (this.x = e), (this.y = e), (this.z = e), this;
      }
      setX(e) {
        return (this.x = e), this;
      }
      setY(e) {
        return (this.y = e), this;
      }
      setZ(e) {
        return (this.z = e), this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          default:
            throw Error(`THREE.Vector3: index is out of range: ` + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw Error(`THREE.Vector3: index is out of range: ` + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(e) {
        return (this.x = e.x), (this.y = e.y), (this.z = e.z), this;
      }
      add(e) {
        return (this.x += e.x), (this.y += e.y), (this.z += e.z), this;
      }
      addScalar(e) {
        return (this.x += e), (this.y += e), (this.z += e), this;
      }
      addVectors(e, t) {
        return (this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), this;
      }
      addScaledVector(e, t) {
        return (this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), this;
      }
      sub(e) {
        return (this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this;
      }
      subScalar(e) {
        return (this.x -= e), (this.y -= e), (this.z -= e), this;
      }
      subVectors(e, t) {
        return (this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), this;
      }
      multiply(e) {
        return (this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this;
      }
      multiplyScalar(e) {
        return (this.x *= e), (this.y *= e), (this.z *= e), this;
      }
      multiplyVectors(e, t) {
        return (this.x = e.x * t.x), (this.y = e.y * t.y), (this.z = e.z * t.z), this;
      }
      applyEuler(e) {
        return this.applyQuaternion(se.setFromEuler(e));
      }
      applyAxisAngle(e, t) {
        return this.applyQuaternion(se.setFromAxisAngle(e, t));
      }
      applyMatrix3(e) {
        let t = this.x,
          n = this.y,
          r = this.z,
          i = e.elements;
        return (
          (this.x = i[0] * t + i[3] * n + i[6] * r),
          (this.y = i[1] * t + i[4] * n + i[7] * r),
          (this.z = i[2] * t + i[5] * n + i[8] * r),
          this
        );
      }
      applyNormalMatrix(e) {
        return this.applyMatrix3(e).normalize();
      }
      applyMatrix4(e) {
        let t = this.x,
          n = this.y,
          r = this.z,
          i = e.elements,
          a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
        return (
          (this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a),
          (this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a),
          (this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a),
          this
        );
      }
      applyQuaternion(e) {
        let t = this.x,
          n = this.y,
          r = this.z,
          i = e.x,
          a = e.y,
          o = e.z,
          s = e.w,
          c = 2 * (a * r - o * n),
          l = 2 * (o * t - i * r),
          u = 2 * (i * n - a * t);
        return (
          (this.x = t + s * c + a * u - o * l),
          (this.y = n + s * l + o * c - i * u),
          (this.z = r + s * u + i * l - a * c),
          this
        );
      }
      project(e) {
        return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
      }
      unproject(e) {
        return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
      }
      transformDirection(e) {
        let t = this.x,
          n = this.y,
          r = this.z,
          i = e.elements;
        return (
          (this.x = i[0] * t + i[4] * n + i[8] * r),
          (this.y = i[1] * t + i[5] * n + i[9] * r),
          (this.z = i[2] * t + i[6] * n + i[10] * r),
          this.normalize()
        );
      }
      divide(e) {
        return (this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      min(e) {
        return (
          (this.x = Math.min(this.x, e.x)),
          (this.y = Math.min(this.y, e.y)),
          (this.z = Math.min(this.z, e.z)),
          this
        );
      }
      max(e) {
        return (
          (this.x = Math.max(this.x, e.x)),
          (this.y = Math.max(this.y, e.y)),
          (this.z = Math.max(this.z, e.z)),
          this
        );
      }
      clamp(e, t) {
        return (
          (this.x = L(this.x, e.x, t.x)), (this.y = L(this.y, e.y, t.y)), (this.z = L(this.z, e.z, t.z)), this
        );
      }
      clampScalar(e, t) {
        return (this.x = L(this.x, e, t)), (this.y = L(this.y, e, t)), (this.z = L(this.z, e, t)), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this
        );
      }
      ceil() {
        return (this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this;
      }
      round() {
        return (
          (this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this
        );
      }
      negate() {
        return (this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (
          (this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), (this.z += (e.z - this.z) * t), this
        );
      }
      lerpVectors(e, t, n) {
        return (
          (this.x = e.x + (t.x - e.x) * n),
          (this.y = e.y + (t.y - e.y) * n),
          (this.z = e.z + (t.z - e.z) * n),
          this
        );
      }
      cross(e) {
        return this.crossVectors(this, e);
      }
      crossVectors(e, t) {
        let n = e.x,
          r = e.y,
          i = e.z,
          a = t.x,
          o = t.y,
          s = t.z;
        return (this.x = r * s - i * o), (this.y = i * a - n * s), (this.z = n * o - r * a), this;
      }
      projectOnVector(e) {
        let t = e.lengthSq();
        if (t === 0) return this.set(0, 0, 0);
        let n = e.dot(this) / t;
        return this.copy(e).multiplyScalar(n);
      }
      projectOnPlane(e) {
        return oe.copy(this).projectOnVector(e), this.sub(oe);
      }
      reflect(e) {
        return this.sub(oe.copy(e).multiplyScalar(2 * this.dot(e)));
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(L(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x,
          n = this.y - e.y,
          r = this.z - e.z;
        return t * t + n * n + r * r;
      }
      manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
      }
      setFromSpherical(e) {
        return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
      }
      setFromSphericalCoords(e, t, n) {
        let r = Math.sin(t) * e;
        return (this.x = r * Math.sin(n)), (this.y = Math.cos(t) * e), (this.z = r * Math.cos(n)), this;
      }
      setFromCylindrical(e) {
        return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
      }
      setFromCylindricalCoords(e, t, n) {
        return (this.x = e * Math.sin(t)), (this.y = n), (this.z = e * Math.cos(t)), this;
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return (this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this;
      }
      setFromMatrixScale(e) {
        let t = this.setFromMatrixColumn(e, 0).length(),
          n = this.setFromMatrixColumn(e, 1).length(),
          r = this.setFromMatrixColumn(e, 2).length();
        return (this.x = t), (this.y = n), (this.z = r), this;
      }
      setFromMatrixColumn(e, t) {
        return this.fromArray(e.elements, t * 4);
      }
      setFromMatrix3Column(e, t) {
        return this.fromArray(e.elements, t * 3);
      }
      setFromEuler(e) {
        return (this.x = e._x), (this.y = e._y), (this.z = e._z), this;
      }
      setFromColor(e) {
        return (this.x = e.r), (this.y = e.g), (this.z = e.b), this;
      }
      equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z;
      }
      fromArray(e, t = 0) {
        return (this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), this;
      }
      toArray(e = [], t = 0) {
        return (e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e;
      }
      fromBufferAttribute(e, t) {
        return (this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), this;
      }
      random() {
        return (this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this;
      }
      randomDirection() {
        let e = Math.random() * Math.PI * 2,
          t = Math.random() * 2 - 1,
          n = Math.sqrt(1 - t * t);
        return (this.x = n * Math.cos(e)), (this.y = t), (this.z = n * Math.sin(e)), this;
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z;
      }
    };
  let oe = /*@__PURE__*/ new B(),
    se = /*@__PURE__*/ new z();
  var ce = class {
    static {
      this.prototype.isMatrix3 = !0;
    }
    constructor(e, t, n, r, i, a, o, s, c) {
      (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), e !== void 0 && this.set(e, t, n, r, i, a, o, s, c);
    }
    set(e, t, n, r, i, a, o, s, c) {
      let l = this.elements;
      return (
        (l[0] = e),
        (l[1] = r),
        (l[2] = o),
        (l[3] = t),
        (l[4] = i),
        (l[5] = s),
        (l[6] = n),
        (l[7] = a),
        (l[8] = c),
        this
      );
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      let t = this.elements,
        n = e.elements;
      return (
        (t[0] = n[0]),
        (t[1] = n[1]),
        (t[2] = n[2]),
        (t[3] = n[3]),
        (t[4] = n[4]),
        (t[5] = n[5]),
        (t[6] = n[6]),
        (t[7] = n[7]),
        (t[8] = n[8]),
        this
      );
    }
    extractBasis(e, t, n) {
      return (
        e.setFromMatrix3Column(this, 0),
        t.setFromMatrix3Column(this, 1),
        n.setFromMatrix3Column(this, 2),
        this
      );
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements,
        r = t.elements,
        i = this.elements,
        a = n[0],
        o = n[3],
        s = n[6],
        c = n[1],
        l = n[4],
        u = n[7],
        d = n[2],
        f = n[5],
        p = n[8],
        m = r[0],
        h = r[3],
        g = r[6],
        _ = r[1],
        v = r[4],
        y = r[7],
        b = r[2],
        x = r[5],
        S = r[8];
      return (
        (i[0] = a * m + o * _ + s * b),
        (i[3] = a * h + o * v + s * x),
        (i[6] = a * g + o * y + s * S),
        (i[1] = c * m + l * _ + u * b),
        (i[4] = c * h + l * v + u * x),
        (i[7] = c * g + l * y + u * S),
        (i[2] = d * m + f * _ + p * b),
        (i[5] = d * h + f * v + p * x),
        (i[8] = d * g + f * y + p * S),
        this
      );
    }
    multiplyScalar(e) {
      let t = this.elements;
      return (
        (t[0] *= e),
        (t[3] *= e),
        (t[6] *= e),
        (t[1] *= e),
        (t[4] *= e),
        (t[7] *= e),
        (t[2] *= e),
        (t[5] *= e),
        (t[8] *= e),
        this
      );
    }
    determinant() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        i = e[3],
        a = e[4],
        o = e[5],
        s = e[6],
        c = e[7],
        l = e[8];
      return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
    }
    invert() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        i = e[3],
        a = e[4],
        o = e[5],
        s = e[6],
        c = e[7],
        l = e[8],
        u = l * a - o * c,
        d = o * s - l * i,
        f = c * i - a * s,
        p = t * u + n * d + r * f;
      if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let m = 1 / p;
      return (
        (e[0] = u * m),
        (e[1] = (r * c - l * n) * m),
        (e[2] = (o * n - r * a) * m),
        (e[3] = d * m),
        (e[4] = (l * t - r * s) * m),
        (e[5] = (r * i - o * t) * m),
        (e[6] = f * m),
        (e[7] = (n * s - c * t) * m),
        (e[8] = (a * t - n * i) * m),
        this
      );
    }
    transpose() {
      let e,
        t = this.elements;
      return (
        (e = t[1]),
        (t[1] = t[3]),
        (t[3] = e),
        (e = t[2]),
        (t[2] = t[6]),
        (t[6] = e),
        (e = t[5]),
        (t[5] = t[7]),
        (t[7] = e),
        this
      );
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return (
        (e[0] = t[0]),
        (e[1] = t[3]),
        (e[2] = t[6]),
        (e[3] = t[1]),
        (e[4] = t[4]),
        (e[5] = t[7]),
        (e[6] = t[2]),
        (e[7] = t[5]),
        (e[8] = t[8]),
        this
      );
    }
    setUvTransform(e, t, n, r, i, a, o) {
      let s = Math.cos(i),
        c = Math.sin(i);
      return (
        this.set(
          n * s,
          n * c,
          -n * (s * a + c * o) + a + e,
          -r * c,
          r * s,
          -r * (-c * a + s * o) + o + t,
          0,
          0,
          1,
        ),
        this
      );
    }
    scale(e, t) {
      return (
        A(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),
        this.premultiply(le.makeScale(e, t)),
        this
      );
    }
    rotate(e) {
      return (
        A(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),
        this.premultiply(le.makeRotation(-e)),
        this
      );
    }
    translate(e, t) {
      return (
        A(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),
        this.premultiply(le.makeTranslation(e, t)),
        this
      );
    }
    makeTranslation(e, t) {
      return (
        e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this
      );
    }
    makeRotation(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
    }
    makeScale(e, t) {
      return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
    }
    equals(e) {
      let t = this.elements,
        n = e.elements;
      for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return (
        (e[t] = n[0]),
        (e[t + 1] = n[1]),
        (e[t + 2] = n[2]),
        (e[t + 3] = n[3]),
        (e[t + 4] = n[4]),
        (e[t + 5] = n[5]),
        (e[t + 6] = n[6]),
        (e[t + 7] = n[7]),
        (e[t + 8] = n[8]),
        e
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
  let le = /*@__PURE__*/ new ce(),
    ue = /*@__PURE__*/ new ce().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322,
    ),
    de = /*@__PURE__*/ new ce().set(
      3.2409699,
      -1.5373832,
      -0.4986108,
      -0.9692436,
      1.8759675,
      0.0415551,
      0.0556301,
      -0.203977,
      1.0569715,
    ),
    V = /*@__PURE__*/ (function () {
      let e = {
          enabled: !0,
          workingColorSpace: _,
          spaces: {},
          convert: function (e, t, n) {
            return (
              this.enabled === !1 ||
                t === n ||
                !t ||
                !n ||
                (this.spaces[t].transfer === `srgb` && ((e.r = fe(e.r)), (e.g = fe(e.g)), (e.b = fe(e.b))),
                this.spaces[t].primaries !== this.spaces[n].primaries &&
                  (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)),
                this.spaces[n].transfer === `srgb` && ((e.r = pe(e.r)), (e.g = pe(e.g)), (e.b = pe(e.b)))),
              e
            );
          },
          workingToColorSpace: function (e, t) {
            return this.convert(e, this.workingColorSpace, t);
          },
          colorSpaceToWorking: function (e, t) {
            return this.convert(e, t, this.workingColorSpace);
          },
          getPrimaries: function (e) {
            return this.spaces[e].primaries;
          },
          getTransfer: function (e) {
            return e === `` ? v : this.spaces[e].transfer;
          },
          getToneMappingMode: function (e) {
            return this.spaces[e].outputColorSpaceConfig.toneMappingMode || `standard`;
          },
          getLuminanceCoefficients: function (e, t = this.workingColorSpace) {
            return e.fromArray(this.spaces[t].luminanceCoefficients);
          },
          define: function (e) {
            Object.assign(this.spaces, e);
          },
          _getMatrix: function (e, t, n) {
            return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ);
          },
          _getDrawingBufferColorSpace: function (e) {
            return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
          },
          _getUnpackColorSpace: function (e = this.workingColorSpace) {
            return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
          },
        },
        t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
        n = [0.2126, 0.7152, 0.0722],
        r = [0.3127, 0.329];
      return (
        e.define({
          [_]: {
            primaries: t,
            whitePoint: r,
            transfer: v,
            toXYZ: ue,
            fromXYZ: de,
            luminanceCoefficients: n,
            workingColorSpaceConfig: { unpackColorSpace: g },
            outputColorSpaceConfig: { drawingBufferColorSpace: g },
          },
          [g]: {
            primaries: t,
            whitePoint: r,
            transfer: `srgb`,
            toXYZ: ue,
            fromXYZ: de,
            luminanceCoefficients: n,
            outputColorSpaceConfig: { drawingBufferColorSpace: g },
          },
        }),
        e
      );
    })();
  function fe(e) {
    return e < 0.04045 ? e * 0.0773993808 : (e * 0.9478672986 + 0.0521327014) ** 2.4;
  }
  function pe(e) {
    return e < 0.0031308 ? e * 12.92 : 1.055 * e ** 0.41666 - 0.055;
  }
  let me;
  var he = class {
    static getDataURL(e, t = `image/png`) {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > `u`) return e.src;
      let n;
      if (e instanceof HTMLCanvasElement) n = e;
      else {
        me === void 0 && (me = w(`canvas`)), (me.width = e.width), (me.height = e.height);
        let t = me.getContext(`2d`);
        e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), (n = me);
      }
      return n.toDataURL(t);
    }
    static sRGBToLinear(e) {
      if (
        (typeof HTMLImageElement < `u` && e instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < `u` && e instanceof ImageBitmap)
      ) {
        let t = w(`canvas`);
        (t.width = e.width), (t.height = e.height);
        let n = t.getContext(`2d`);
        n.drawImage(e, 0, 0, e.width, e.height);
        let r = n.getImageData(0, 0, e.width, e.height),
          i = r.data;
        for (let e = 0; e < i.length; e++) i[e] = fe(i[e] / 255) * 255;
        return n.putImageData(r, 0, 0), t;
      }
      if (e.data) {
        let t = e.data.slice(0);
        for (let e = 0; e < t.length; e++)
          t instanceof Uint8Array || t instanceof Uint8ClampedArray
            ? (t[e] = Math.floor(fe(t[e] / 255) * 255))
            : (t[e] = fe(t[e]));
        return { data: t, width: e.width, height: e.height };
      }
      return O(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`), e;
    }
  };
  let ge = 0;
  var _e = class {
    constructor(e = null) {
      (this.isTextureSource = !0),
        Object.defineProperty(this, "id", { value: ge++ }),
        (this.uuid = I()),
        (this.data = e),
        (this.dataReady = !0),
        (this.version = 0);
    }
    getSize(e) {
      let t = this.data;
      return (
        typeof HTMLVideoElement < `u` && t instanceof HTMLVideoElement
          ? e.set(t.videoWidth, t.videoHeight, 0)
          : typeof VideoFrame < `u` && t instanceof VideoFrame
            ? e.set(t.displayWidth, t.displayHeight, 0)
            : t === null
              ? e.set(0, 0, 0)
              : e.set(t.width || 0, t.height || 0, t.depth || 0),
        e
      );
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == `string`;
      if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
      let n = { uuid: this.uuid, url: `` },
        r = this.data;
      if (r !== null) {
        let e;
        if (Array.isArray(r)) {
          e = [];
          for (let t = 0, n = r.length; t < n; t++)
            r[t].isDataTexture ? e.push(et(r[t].image)) : e.push(et(r[t]));
        } else e = et(r);
        n.url = e;
      }
      return t || (e.images[this.uuid] = n), n;
    }
  };
  function et(e) {
    return (typeof HTMLImageElement < `u` && e instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < `u` && e instanceof ImageBitmap)
      ? he.getDataURL(e)
      : e.data
        ? { data: Array.from(e.data), width: e.width, height: e.height, type: e.data.constructor.name }
        : (O(`Texture: Unable to serialize Texture.`), {});
  }
  let tt = 0,
    nt = /*@__PURE__*/ new B();
  var rt = class r extends j {
    constructor(
      e = r.DEFAULT_IMAGE,
      n = r.DEFAULT_MAPPING,
      s = t,
      l = t,
      u = i,
      d = a,
      f = c,
      p = o,
      m = r.DEFAULT_ANISOTROPY,
      h = ``,
    ) {
      super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: tt++ }),
        (this.uuid = I()),
        (this.name = ``),
        (this.source = new _e(e)),
        (this.mipmaps = []),
        (this.mapping = n),
        (this.channel = 0),
        (this.wrapS = s),
        (this.wrapT = l),
        (this.magFilter = u),
        (this.minFilter = d),
        (this.anisotropy = m),
        (this.format = f),
        (this.internalFormat = null),
        (this.type = p),
        (this.offset = new R(0, 0)),
        (this.repeat = new R(1, 1)),
        (this.center = new R(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new ce()),
        (this.generateMipmaps = !0),
        (this.mipmapsAutoUpdate = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = h),
        (this.userData = {}),
        (this.updateRanges = []),
        (this.version = 0),
        (this.onUpdate = null),
        (this.renderTarget = null),
        (this.isRenderTargetTexture = !1),
        (this.isArrayTexture = !!(e && e.depth && e.depth > 1)),
        (this.pmremVersion = 0),
        (this.isPMREMTexture = !1),
        (this.normalized = !1);
    }
    get width() {
      return this.source.getSize(nt).x;
    }
    get height() {
      return this.source.getSize(nt).y;
    }
    get depth() {
      return this.source.getSize(nt).z;
    }
    get image() {
      return this.source.data;
    }
    set image(e) {
      this.source.data = e;
    }
    updateMatrix() {
      this.matrix.setUvTransform(
        this.offset.x,
        this.offset.y,
        this.repeat.x,
        this.repeat.y,
        this.rotation,
        this.center.x,
        this.center.y,
      );
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return (
        (this.name = e.name),
        (this.source = e.source),
        (this.mipmaps = e.mipmaps.slice(0)),
        (this.mapping = e.mapping),
        (this.channel = e.channel),
        (this.wrapS = e.wrapS),
        (this.wrapT = e.wrapT),
        (this.magFilter = e.magFilter),
        (this.minFilter = e.minFilter),
        (this.anisotropy = e.anisotropy),
        (this.format = e.format),
        (this.internalFormat = e.internalFormat),
        (this.type = e.type),
        (this.normalized = e.normalized),
        this.offset.copy(e.offset),
        this.repeat.copy(e.repeat),
        this.center.copy(e.center),
        (this.rotation = e.rotation),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        this.matrix.copy(e.matrix),
        (this.generateMipmaps = e.generateMipmaps),
        (this.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
        (this.premultiplyAlpha = e.premultiplyAlpha),
        (this.flipY = e.flipY),
        (this.unpackAlignment = e.unpackAlignment),
        (this.colorSpace = e.colorSpace),
        (this.renderTarget = e.renderTarget),
        (this.isRenderTargetTexture = e.isRenderTargetTexture),
        (this.isPMREMTexture = e.isPMREMTexture),
        (this.isArrayTexture = e.isArrayTexture),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    setValues(e) {
      for (let t in e) {
        let n = e[t];
        if (n === void 0) {
          O(`Texture.setValues(): parameter '${t}' has value of undefined.`);
          continue;
        }
        let r = this[t];
        r === void 0
          ? O(`Texture.setValues(): property '${t}' does not exist.`)
          : (r && n && r.isVector2 && n.isVector2) ||
              (r && n && r.isVector3 && n.isVector3) ||
              (r && n && r.isMatrix3 && n.isMatrix3)
            ? r.copy(n)
            : (this[t] = n);
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == `string`;
      if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
      let n = {
        metadata: { version: 4.7, type: `Texture`, generator: `Texture.toJSON` },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(e).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        normalized: this.normalized,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        mipmapsAutoUpdate: this.mipmapsAutoUpdate,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (
        Object.keys(this.userData).length > 0 && (n.userData = this.userData),
        t || (e.textures[this.uuid] = n),
        n
      );
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
    transformUv(r) {
      if (this.mapping !== 300) return r;
      if ((r.applyMatrix3(this.matrix), r.x < 0 || r.x > 1))
        switch (this.wrapS) {
          case e:
            r.x -= Math.floor(r.x);
            break;
          case t:
            r.x = r.x < 0 ? 0 : 1;
            break;
          case n:
            Math.abs(Math.floor(r.x) % 2) === 1 ? (r.x = Math.ceil(r.x) - r.x) : (r.x -= Math.floor(r.x));
        }
      if (r.y < 0 || r.y > 1)
        switch (this.wrapT) {
          case e:
            r.y -= Math.floor(r.y);
            break;
          case t:
            r.y = r.y < 0 ? 0 : 1;
            break;
          case n:
            Math.abs(Math.floor(r.y) % 2) === 1 ? (r.y = Math.ceil(r.y) - r.y) : (r.y -= Math.floor(r.y));
        }
      return this.flipY && (r.y = 1 - r.y), r;
    }
    set needsUpdate(e) {
      e === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(e) {
      e === !0 && this.pmremVersion++;
    }
  };
  (rt.DEFAULT_IMAGE = null), (rt.DEFAULT_MAPPING = 300), (rt.DEFAULT_ANISOTROPY = 1);
  var it = class {
      static {
        this.prototype.isVector4 = !0;
      }
      constructor(e = 0, t = 0, n = 0, r = 1) {
        (this.x = e), (this.y = t), (this.z = n), (this.w = r);
      }
      get width() {
        return this.z;
      }
      set width(e) {
        this.z = e;
      }
      get height() {
        return this.w;
      }
      set height(e) {
        this.w = e;
      }
      set(e, t, n, r) {
        return (this.x = e), (this.y = t), (this.z = n), (this.w = r), this;
      }
      setScalar(e) {
        return (this.x = e), (this.y = e), (this.z = e), (this.w = e), this;
      }
      setX(e) {
        return (this.x = e), this;
      }
      setY(e) {
        return (this.y = e), this;
      }
      setZ(e) {
        return (this.z = e), this;
      }
      setW(e) {
        return (this.w = e), this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          case 3:
            this.w = t;
            break;
          default:
            throw Error(`THREE.Vector4: index is out of range: ` + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw Error(`THREE.Vector4: index is out of range: ` + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(e) {
        return (this.x = e.x), (this.y = e.y), (this.z = e.z), (this.w = e.w === void 0 ? 1 : e.w), this;
      }
      add(e) {
        return (this.x += e.x), (this.y += e.y), (this.z += e.z), (this.w += e.w), this;
      }
      addScalar(e) {
        return (this.x += e), (this.y += e), (this.z += e), (this.w += e), this;
      }
      addVectors(e, t) {
        return (this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), (this.w = e.w + t.w), this;
      }
      addScaledVector(e, t) {
        return (this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), (this.w += e.w * t), this;
      }
      sub(e) {
        return (this.x -= e.x), (this.y -= e.y), (this.z -= e.z), (this.w -= e.w), this;
      }
      subScalar(e) {
        return (this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this;
      }
      subVectors(e, t) {
        return (this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), (this.w = e.w - t.w), this;
      }
      multiply(e) {
        return (this.x *= e.x), (this.y *= e.y), (this.z *= e.z), (this.w *= e.w), this;
      }
      multiplyScalar(e) {
        return (this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this;
      }
      applyMatrix4(e) {
        let t = this.x,
          n = this.y,
          r = this.z,
          i = this.w,
          a = e.elements;
        return (
          (this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i),
          (this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i),
          (this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i),
          (this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i),
          this
        );
      }
      divide(e) {
        return (this.x /= e.x), (this.y /= e.y), (this.z /= e.z), (this.w /= e.w), this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      setAxisAngleFromQuaternion(e) {
        let t = L(e.w, -1, 1);
        this.w = 2 * Math.acos(t);
        let n = Math.sqrt(1 - t * t);
        return (
          n < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = e.x / n), (this.y = e.y / n), (this.z = e.z / n)),
          this
        );
      }
      setAxisAngleFromRotationMatrix(e) {
        let t,
          n,
          r,
          i,
          a = 0.01,
          o = 0.1,
          s = e.elements,
          c = s[0],
          l = s[4],
          u = s[8],
          d = s[1],
          f = s[5],
          p = s[9],
          m = s[2],
          h = s[6],
          g = s[10];
        if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
          if (
            Math.abs(l + d) < o &&
            Math.abs(u + m) < o &&
            Math.abs(p + h) < o &&
            Math.abs(c + f + g - 3) < o
          )
            return this.set(1, 0, 0, 0), this;
          t = Math.PI;
          let e = (c + 1) / 2,
            s = (f + 1) / 2,
            _ = (g + 1) / 2,
            v = (l + d) / 4,
            y = (u + m) / 4,
            b = (p + h) / 4;
          return (
            e > s && e > _
              ? e < a
                ? ((n = 0), (i = r = 0.707106781))
                : ((n = Math.sqrt(e)), (r = v / n), (i = y / n))
              : s > _
                ? s < a
                  ? ((n = 0.707106781), (r = 0), (i = 0.707106781))
                  : ((r = Math.sqrt(s)), (n = v / r), (i = b / r))
                : _ < a
                  ? ((r = n = 0.707106781), (i = 0))
                  : ((i = Math.sqrt(_)), (n = y / i), (r = b / i)),
            this.set(n, r, i, t),
            this
          );
        }
        let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
        return (
          Math.abs(_) < 0.001 && (_ = 1),
          (this.x = (h - p) / _),
          (this.y = (u - m) / _),
          (this.z = (d - l) / _),
          (this.w = Math.acos((c + f + g - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return (this.x = t[12]), (this.y = t[13]), (this.z = t[14]), (this.w = t[15]), this;
      }
      min(e) {
        return (
          (this.x = Math.min(this.x, e.x)),
          (this.y = Math.min(this.y, e.y)),
          (this.z = Math.min(this.z, e.z)),
          (this.w = Math.min(this.w, e.w)),
          this
        );
      }
      max(e) {
        return (
          (this.x = Math.max(this.x, e.x)),
          (this.y = Math.max(this.y, e.y)),
          (this.z = Math.max(this.z, e.z)),
          (this.w = Math.max(this.w, e.w)),
          this
        );
      }
      clamp(e, t) {
        return (
          (this.x = L(this.x, e.x, t.x)),
          (this.y = L(this.y, e.y, t.y)),
          (this.z = L(this.z, e.z, t.z)),
          (this.w = L(this.w, e.w, t.w)),
          this
        );
      }
      clampScalar(e, t) {
        return (
          (this.x = L(this.x, e, t)),
          (this.y = L(this.y, e, t)),
          (this.z = L(this.z, e, t)),
          (this.w = L(this.w, e, t)),
          this
        );
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return (this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return (
          (this.x += (e.x - this.x) * t),
          (this.y += (e.y - this.y) * t),
          (this.z += (e.z - this.z) * t),
          (this.w += (e.w - this.w) * t),
          this
        );
      }
      lerpVectors(e, t, n) {
        return (
          (this.x = e.x + (t.x - e.x) * n),
          (this.y = e.y + (t.y - e.y) * n),
          (this.z = e.z + (t.z - e.z) * n),
          (this.w = e.w + (t.w - e.w) * n),
          this
        );
      }
      equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
      }
      fromArray(e, t = 0) {
        return (this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), (this.w = e[t + 3]), this;
      }
      toArray(e = [], t = 0) {
        return (e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), (e[t + 3] = this.w), e;
      }
      fromBufferAttribute(e, t) {
        return (this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), (this.w = e.getW(t)), this;
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          (this.w = Math.random()),
          this
        );
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z, yield this.w;
      }
    },
    H = class e {
      static {
        this.prototype.isMatrix4 = !0;
      }
      constructor(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
        (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          e !== void 0 && this.set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h);
      }
      set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
        let g = this.elements;
        return (
          (g[0] = e),
          (g[4] = t),
          (g[8] = n),
          (g[12] = r),
          (g[1] = i),
          (g[5] = a),
          (g[9] = o),
          (g[13] = s),
          (g[2] = c),
          (g[6] = l),
          (g[10] = u),
          (g[14] = d),
          (g[3] = f),
          (g[7] = p),
          (g[11] = m),
          (g[15] = h),
          this
        );
      }
      identity() {
        return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
      }
      clone() {
        return new e().fromArray(this.elements);
      }
      copy(e) {
        let t = this.elements,
          n = e.elements;
        return (
          (t[0] = n[0]),
          (t[1] = n[1]),
          (t[2] = n[2]),
          (t[3] = n[3]),
          (t[4] = n[4]),
          (t[5] = n[5]),
          (t[6] = n[6]),
          (t[7] = n[7]),
          (t[8] = n[8]),
          (t[9] = n[9]),
          (t[10] = n[10]),
          (t[11] = n[11]),
          (t[12] = n[12]),
          (t[13] = n[13]),
          (t[14] = n[14]),
          (t[15] = n[15]),
          this
        );
      }
      copyPosition(e) {
        let t = this.elements,
          n = e.elements;
        return (t[12] = n[12]), (t[13] = n[13]), (t[14] = n[14]), this;
      }
      setFromMatrix3(e) {
        let t = e.elements;
        return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
      }
      extractBasis(e, t, n) {
        return this.determinantAffine() === 0
          ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this)
          : (e.setFromMatrixColumn(this, 0),
            t.setFromMatrixColumn(this, 1),
            n.setFromMatrixColumn(this, 2),
            this);
      }
      makeBasis(e, t, n) {
        return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
      }
      extractRotation(e) {
        if (e.determinantAffine() === 0) return this.identity();
        let t = this.elements,
          n = e.elements,
          r = 1 / at.setFromMatrixColumn(e, 0).length(),
          i = 1 / at.setFromMatrixColumn(e, 1).length(),
          a = 1 / at.setFromMatrixColumn(e, 2).length();
        return (
          (t[0] = n[0] * r),
          (t[1] = n[1] * r),
          (t[2] = n[2] * r),
          (t[3] = 0),
          (t[4] = n[4] * i),
          (t[5] = n[5] * i),
          (t[6] = n[6] * i),
          (t[7] = 0),
          (t[8] = n[8] * a),
          (t[9] = n[9] * a),
          (t[10] = n[10] * a),
          (t[11] = 0),
          (t[12] = 0),
          (t[13] = 0),
          (t[14] = 0),
          (t[15] = 1),
          this
        );
      }
      makeRotationFromEuler(e) {
        let t = this.elements,
          n = e.x,
          r = e.y,
          i = e.z,
          a = Math.cos(n),
          o = Math.sin(n),
          s = Math.cos(r),
          c = Math.sin(r),
          l = Math.cos(i),
          u = Math.sin(i);
        if (e.order === `XYZ`) {
          let e = a * l,
            n = a * u,
            r = o * l,
            i = o * u;
          (t[0] = s * l),
            (t[4] = -s * u),
            (t[8] = c),
            (t[1] = n + r * c),
            (t[5] = e - i * c),
            (t[9] = -o * s),
            (t[2] = i - e * c),
            (t[6] = r + n * c),
            (t[10] = a * s);
        } else if (e.order === `YXZ`) {
          let e = s * l,
            n = s * u,
            r = c * l,
            i = c * u;
          (t[0] = e + i * o),
            (t[4] = r * o - n),
            (t[8] = a * c),
            (t[1] = a * u),
            (t[5] = a * l),
            (t[9] = -o),
            (t[2] = n * o - r),
            (t[6] = i + e * o),
            (t[10] = a * s);
        } else if (e.order === `ZXY`) {
          let e = s * l,
            n = s * u,
            r = c * l,
            i = c * u;
          (t[0] = e - i * o),
            (t[4] = -a * u),
            (t[8] = r + n * o),
            (t[1] = n + r * o),
            (t[5] = a * l),
            (t[9] = i - e * o),
            (t[2] = -a * c),
            (t[6] = o),
            (t[10] = a * s);
        } else if (e.order === `ZYX`) {
          let e = a * l,
            n = a * u,
            r = o * l,
            i = o * u;
          (t[0] = s * l),
            (t[4] = r * c - n),
            (t[8] = e * c + i),
            (t[1] = s * u),
            (t[5] = i * c + e),
            (t[9] = n * c - r),
            (t[2] = -c),
            (t[6] = o * s),
            (t[10] = a * s);
        } else if (e.order === `YZX`) {
          let e = a * s,
            n = a * c,
            r = o * s,
            i = o * c;
          (t[0] = s * l),
            (t[4] = i - e * u),
            (t[8] = r * u + n),
            (t[1] = u),
            (t[5] = a * l),
            (t[9] = -o * l),
            (t[2] = -c * l),
            (t[6] = n * u + r),
            (t[10] = e - i * u);
        } else if (e.order === `XZY`) {
          let e = a * s,
            n = a * c,
            r = o * s,
            i = o * c;
          (t[0] = s * l),
            (t[4] = -u),
            (t[8] = c * l),
            (t[1] = e * u + i),
            (t[5] = a * l),
            (t[9] = n * u - r),
            (t[2] = r * u - n),
            (t[6] = o * l),
            (t[10] = i * u + e);
        }
        return (t[3] = 0), (t[7] = 0), (t[11] = 0), (t[12] = 0), (t[13] = 0), (t[14] = 0), (t[15] = 1), this;
      }
      makeRotationFromQuaternion(e) {
        return this.compose(st, e, ct);
      }
      lookAt(e, t, n) {
        let r = this.elements;
        return (
          U.subVectors(e, t),
          U.lengthSq() === 0 && (U.z = 1),
          U.normalize(),
          lt.crossVectors(n, U),
          lt.lengthSq() === 0 &&
            (Math.abs(n.z) === 1 ? (U.x += 1e-4) : (U.z += 1e-4), U.normalize(), lt.crossVectors(n, U)),
          lt.normalize(),
          ut.crossVectors(U, lt),
          (r[0] = lt.x),
          (r[4] = ut.x),
          (r[8] = U.x),
          (r[1] = lt.y),
          (r[5] = ut.y),
          (r[9] = U.y),
          (r[2] = lt.z),
          (r[6] = ut.z),
          (r[10] = U.z),
          this
        );
      }
      multiply(e) {
        return this.multiplyMatrices(this, e);
      }
      premultiply(e) {
        return this.multiplyMatrices(e, this);
      }
      multiplyMatrices(e, t) {
        let n = e.elements,
          r = t.elements,
          i = this.elements,
          a = n[0],
          o = n[4],
          s = n[8],
          c = n[12],
          l = n[1],
          u = n[5],
          d = n[9],
          f = n[13],
          p = n[2],
          m = n[6],
          h = n[10],
          g = n[14],
          _ = n[3],
          v = n[7],
          y = n[11],
          b = n[15],
          x = r[0],
          S = r[4],
          C = r[8],
          w = r[12],
          T = r[1],
          E = r[5],
          D = r[9],
          O = r[13],
          k = r[2],
          A = r[6],
          j = r[10],
          M = r[14],
          N = r[3],
          P = r[7],
          F = r[11],
          I = r[15];
        return (
          (i[0] = a * x + o * T + s * k + c * N),
          (i[4] = a * S + o * E + s * A + c * P),
          (i[8] = a * C + o * D + s * j + c * F),
          (i[12] = a * w + o * O + s * M + c * I),
          (i[1] = l * x + u * T + d * k + f * N),
          (i[5] = l * S + u * E + d * A + f * P),
          (i[9] = l * C + u * D + d * j + f * F),
          (i[13] = l * w + u * O + d * M + f * I),
          (i[2] = p * x + m * T + h * k + g * N),
          (i[6] = p * S + m * E + h * A + g * P),
          (i[10] = p * C + m * D + h * j + g * F),
          (i[14] = p * w + m * O + h * M + g * I),
          (i[3] = _ * x + v * T + y * k + b * N),
          (i[7] = _ * S + v * E + y * A + b * P),
          (i[11] = _ * C + v * D + y * j + b * F),
          (i[15] = _ * w + v * O + y * M + b * I),
          this
        );
      }
      multiplyScalar(e) {
        let t = this.elements;
        return (
          (t[0] *= e),
          (t[4] *= e),
          (t[8] *= e),
          (t[12] *= e),
          (t[1] *= e),
          (t[5] *= e),
          (t[9] *= e),
          (t[13] *= e),
          (t[2] *= e),
          (t[6] *= e),
          (t[10] *= e),
          (t[14] *= e),
          (t[3] *= e),
          (t[7] *= e),
          (t[11] *= e),
          (t[15] *= e),
          this
        );
      }
      determinant() {
        let e = this.elements,
          t = e[0],
          n = e[4],
          r = e[8],
          i = e[12],
          a = e[1],
          o = e[5],
          s = e[9],
          c = e[13],
          l = e[2],
          u = e[6],
          d = e[10],
          f = e[14],
          p = e[3],
          m = e[7],
          h = e[11],
          g = e[15],
          _ = s * f - c * d,
          v = o * f - c * u,
          y = o * d - s * u,
          b = a * f - c * l,
          x = a * d - s * l,
          S = a * u - o * l;
        return (
          t * (m * _ - h * v + g * y) -
          n * (p * _ - h * b + g * x) +
          r * (p * v - m * b + g * S) -
          i * (p * y - m * x + h * S)
        );
      }
      determinantAffine() {
        let e = this.elements,
          t = e[0],
          n = e[4],
          r = e[8],
          i = e[1],
          a = e[5],
          o = e[9],
          s = e[2],
          c = e[6],
          l = e[10];
        return t * (a * l - o * c) - n * (i * l - o * s) + r * (i * c - a * s);
      }
      transpose() {
        let e = this.elements,
          t;
        return (
          (t = e[1]),
          (e[1] = e[4]),
          (e[4] = t),
          (t = e[2]),
          (e[2] = e[8]),
          (e[8] = t),
          (t = e[6]),
          (e[6] = e[9]),
          (e[9] = t),
          (t = e[3]),
          (e[3] = e[12]),
          (e[12] = t),
          (t = e[7]),
          (e[7] = e[13]),
          (e[13] = t),
          (t = e[11]),
          (e[11] = e[14]),
          (e[14] = t),
          this
        );
      }
      setPosition(e, t, n) {
        let r = this.elements;
        return (
          e.isVector3
            ? ((r[12] = e.x), (r[13] = e.y), (r[14] = e.z))
            : ((r[12] = e), (r[13] = t), (r[14] = n)),
          this
        );
      }
      invert() {
        let e = this.elements,
          t = e[0],
          n = e[1],
          r = e[2],
          i = e[3],
          a = e[4],
          o = e[5],
          s = e[6],
          c = e[7],
          l = e[8],
          u = e[9],
          d = e[10],
          f = e[11],
          p = e[12],
          m = e[13],
          h = e[14],
          g = e[15],
          _ = t * o - n * a,
          v = t * s - r * a,
          y = t * c - i * a,
          b = n * s - r * o,
          x = n * c - i * o,
          S = r * c - i * s,
          C = l * m - u * p,
          w = l * h - d * p,
          T = l * g - f * p,
          E = u * h - d * m,
          D = u * g - f * m,
          O = d * g - f * h,
          k = _ * O - v * D + y * E + b * T - x * w + S * C;
        if (k === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let A = 1 / k;
        return (
          (e[0] = (o * O - s * D + c * E) * A),
          (e[1] = (r * D - n * O - i * E) * A),
          (e[2] = (m * S - h * x + g * b) * A),
          (e[3] = (d * x - u * S - f * b) * A),
          (e[4] = (s * T - a * O - c * w) * A),
          (e[5] = (t * O - r * T + i * w) * A),
          (e[6] = (h * y - p * S - g * v) * A),
          (e[7] = (l * S - d * y + f * v) * A),
          (e[8] = (a * D - o * T + c * C) * A),
          (e[9] = (n * T - t * D - i * C) * A),
          (e[10] = (p * x - m * y + g * _) * A),
          (e[11] = (u * y - l * x - f * _) * A),
          (e[12] = (o * w - a * E - s * C) * A),
          (e[13] = (t * E - n * w + r * C) * A),
          (e[14] = (m * v - p * b - h * _) * A),
          (e[15] = (l * b - u * v + d * _) * A),
          this
        );
      }
      scale(e) {
        let t = this.elements,
          n = e.x,
          r = e.y,
          i = e.z;
        return (
          (t[0] *= n),
          (t[4] *= r),
          (t[8] *= i),
          (t[1] *= n),
          (t[5] *= r),
          (t[9] *= i),
          (t[2] *= n),
          (t[6] *= r),
          (t[10] *= i),
          (t[3] *= n),
          (t[7] *= r),
          (t[11] *= i),
          this
        );
      }
      getMaxScaleOnAxis() {
        let e = this.elements,
          t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
          n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
          r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
        return Math.sqrt(Math.max(t, n, r));
      }
      makeTranslation(e, t, n) {
        return (
          e.isVector3
            ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
      }
      makeRotationY(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
      }
      makeRotationZ(e) {
        let t = Math.cos(e),
          n = Math.sin(e);
        return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
      }
      makeRotationAxis(e, t) {
        let n = Math.cos(t),
          r = Math.sin(t),
          i = 1 - n,
          a = e.x,
          o = e.y,
          s = e.z,
          c = i * a,
          l = i * o;
        return (
          this.set(
            c * a + n,
            c * o - r * s,
            c * s + r * o,
            0,
            c * o + r * s,
            l * o + n,
            l * s - r * a,
            0,
            c * s - r * o,
            l * s + r * a,
            i * s * s + n,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(e, t, n) {
        return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
      }
      makeShear(e, t, n, r, i, a) {
        return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
      }
      compose(e, t, n) {
        let r = this.elements,
          i = t._x,
          a = t._y,
          o = t._z,
          s = t._w,
          c = i + i,
          l = a + a,
          u = o + o,
          d = i * c,
          f = i * l,
          p = i * u,
          m = a * l,
          h = a * u,
          g = o * u,
          _ = s * c,
          v = s * l,
          y = s * u,
          b = n.x,
          x = n.y,
          S = n.z;
        return (
          (r[0] = (1 - (m + g)) * b),
          (r[1] = (f + y) * b),
          (r[2] = (p - v) * b),
          (r[3] = 0),
          (r[4] = (f - y) * x),
          (r[5] = (1 - (d + g)) * x),
          (r[6] = (h + _) * x),
          (r[7] = 0),
          (r[8] = (p + v) * S),
          (r[9] = (h - _) * S),
          (r[10] = (1 - (d + m)) * S),
          (r[11] = 0),
          (r[12] = e.x),
          (r[13] = e.y),
          (r[14] = e.z),
          (r[15] = 1),
          this
        );
      }
      decompose(e, t, n) {
        let r = this.elements;
        (e.x = r[12]), (e.y = r[13]), (e.z = r[14]);
        let i = this.determinantAffine();
        if (i === 0) return n.set(1, 1, 1), t.identity(), this;
        let a = at.set(r[0], r[1], r[2]).length(),
          o = at.set(r[4], r[5], r[6]).length(),
          s = at.set(r[8], r[9], r[10]).length();
        i < 0 && (a = -a), ot.copy(this);
        let c = 1 / a,
          l = 1 / o,
          u = 1 / s;
        return (
          (ot.elements[0] *= c),
          (ot.elements[1] *= c),
          (ot.elements[2] *= c),
          (ot.elements[4] *= l),
          (ot.elements[5] *= l),
          (ot.elements[6] *= l),
          (ot.elements[8] *= u),
          (ot.elements[9] *= u),
          (ot.elements[10] *= u),
          t.setFromRotationMatrix(ot),
          (n.x = a),
          (n.y = o),
          (n.z = s),
          this
        );
      }
      makePerspective(e, t, n, r, i, a, o = x, s = !1) {
        let c = this.elements,
          l = (2 * i) / (t - e),
          u = (2 * i) / (n - r),
          d = (t + e) / (t - e),
          f = (n + r) / (n - r),
          p,
          m;
        if (s) (p = i / (a - i)), (m = (a * i) / (a - i));
        else if (o === 2e3) (p = -(a + i) / (a - i)), (m = (-2 * a * i) / (a - i));
        else if (o === 2001) (p = -a / (a - i)), (m = (-a * i) / (a - i));
        else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: ` + o);
        return (
          (c[0] = l),
          (c[4] = 0),
          (c[8] = d),
          (c[12] = 0),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = f),
          (c[13] = 0),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = p),
          (c[14] = m),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = -1),
          (c[15] = 0),
          this
        );
      }
      makeOrthographic(e, t, n, r, i, a, o = x, s = !1) {
        let c = this.elements,
          l = 2 / (t - e),
          u = 2 / (n - r),
          d = -(t + e) / (t - e),
          f = -(n + r) / (n - r),
          p,
          m;
        if (s) (p = 1 / (a - i)), (m = a / (a - i));
        else if (o === 2e3) (p = -2 / (a - i)), (m = -(a + i) / (a - i));
        else if (o === 2001) (p = -1 / (a - i)), (m = -i / (a - i));
        else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: ` + o);
        return (
          (c[0] = l),
          (c[4] = 0),
          (c[8] = 0),
          (c[12] = d),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = 0),
          (c[13] = f),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = p),
          (c[14] = m),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = 0),
          (c[15] = 1),
          this
        );
      }
      equals(e) {
        let t = this.elements,
          n = e.elements;
        for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
        return !0;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
        return this;
      }
      toArray(e = [], t = 0) {
        let n = this.elements;
        return (
          (e[t] = n[0]),
          (e[t + 1] = n[1]),
          (e[t + 2] = n[2]),
          (e[t + 3] = n[3]),
          (e[t + 4] = n[4]),
          (e[t + 5] = n[5]),
          (e[t + 6] = n[6]),
          (e[t + 7] = n[7]),
          (e[t + 8] = n[8]),
          (e[t + 9] = n[9]),
          (e[t + 10] = n[10]),
          (e[t + 11] = n[11]),
          (e[t + 12] = n[12]),
          (e[t + 13] = n[13]),
          (e[t + 14] = n[14]),
          (e[t + 15] = n[15]),
          e
        );
      }
    };
  let at = /*@__PURE__*/ new B(),
    ot = /*@__PURE__*/ new H(),
    st = /*@__PURE__*/ new B(0, 0, 0),
    ct = /*@__PURE__*/ new B(1, 1, 1),
    lt = /*@__PURE__*/ new B(),
    ut = /*@__PURE__*/ new B(),
    U = /*@__PURE__*/ new B(),
    dt = /*@__PURE__*/ new H(),
    ft = /*@__PURE__*/ new z();
  var pt = class e {
    constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
      (this.isEuler = !0), (this._x = t), (this._y = n), (this._z = r), (this._order = i);
    }
    get x() {
      return this._x;
    }
    set x(e) {
      (this._x = e), this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      (this._y = e), this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      (this._z = e), this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      (this._order = e), this._onChangeCallback();
    }
    set(e, t, n, r = this._order) {
      return (this._x = e), (this._y = t), (this._z = n), (this._order = r), this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return (
        (this._x = e._x),
        (this._y = e._y),
        (this._z = e._z),
        (this._order = e._order),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(e, t = this._order, n = !0) {
      let r = e.elements,
        i = r[0],
        a = r[4],
        o = r[8],
        s = r[1],
        c = r[5],
        l = r[9],
        u = r[2],
        d = r[6],
        f = r[10];
      switch (t) {
        case `XYZ`:
          (this._y = Math.asin(L(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(-l, f)), (this._z = Math.atan2(-a, i)))
              : ((this._x = Math.atan2(d, c)), (this._z = 0));
          break;
        case `YXZ`:
          (this._x = Math.asin(-L(l, -1, 1))),
            Math.abs(l) < 0.9999999
              ? ((this._y = Math.atan2(o, f)), (this._z = Math.atan2(s, c)))
              : ((this._y = Math.atan2(-u, i)), (this._z = 0));
          break;
        case `ZXY`:
          (this._x = Math.asin(L(d, -1, 1))),
            Math.abs(d) < 0.9999999
              ? ((this._y = Math.atan2(-u, f)), (this._z = Math.atan2(-a, c)))
              : ((this._y = 0), (this._z = Math.atan2(s, i)));
          break;
        case `ZYX`:
          (this._y = Math.asin(-L(u, -1, 1))),
            Math.abs(u) < 0.9999999
              ? ((this._x = Math.atan2(d, f)), (this._z = Math.atan2(s, i)))
              : ((this._x = 0), (this._z = Math.atan2(-a, c)));
          break;
        case `YZX`:
          (this._z = Math.asin(L(s, -1, 1))),
            Math.abs(s) < 0.9999999
              ? ((this._x = Math.atan2(-l, c)), (this._y = Math.atan2(-u, i)))
              : ((this._x = 0), (this._y = Math.atan2(o, f)));
          break;
        case `XZY`:
          (this._z = Math.asin(-L(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(d, c)), (this._y = Math.atan2(o, i)))
              : ((this._x = Math.atan2(-l, f)), (this._y = 0));
          break;
        default:
          O(`Euler: .setFromRotationMatrix() encountered an unknown order: ` + t);
      }
      return (this._order = t), n === !0 && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, n) {
      return dt.makeRotationFromQuaternion(e), this.setFromRotationMatrix(dt, t, n);
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return ft.setFromEuler(this), this.setFromQuaternion(ft, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return (
        (this._x = e[0]),
        (this._y = e[1]),
        (this._z = e[2]),
        e[3] !== void 0 && (this._order = e[3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(e = [], t = 0) {
      return (e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._order), e;
    }
    _onChange(e) {
      return (this._onChangeCallback = e), this;
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  pt.DEFAULT_ORDER = `XYZ`;
  var mt = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = (1 << e) >>> 0;
    }
    enable(e) {
      this.mask |= 1 << e;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= 1 << e;
    }
    disable(e) {
      this.mask &= ~(1 << e);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
    isEnabled(e) {
      return !!(this.mask & (1 << e));
    }
  };
  let ht = 0,
    gt = /*@__PURE__*/ new B(),
    _t = /*@__PURE__*/ new z(),
    en = /*@__PURE__*/ new H(),
    tn = /*@__PURE__*/ new B(),
    nn = /*@__PURE__*/ new B(),
    rn = /*@__PURE__*/ new B(),
    an = /*@__PURE__*/ new z(),
    on = /*@__PURE__*/ new B(1, 0, 0),
    sn = /*@__PURE__*/ new B(0, 1, 0),
    cn = /*@__PURE__*/ new B(0, 0, 1),
    ln = { type: `added` },
    un = { type: `removed` },
    dn = { type: `childadded`, child: null },
    fn = { type: `childremoved`, child: null },
    pn = !0,
    mn = !0;
  var W = class e extends j {
    constructor() {
      super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: ht++ }),
        (this.uuid = I()),
        (this.name = ``),
        (this.type = `Object3D`),
        (this.parent = null),
        (this.children = []),
        (this.up = e.DEFAULT_UP.clone());
      let t = new B(),
        n = new pt(),
        r = new z(),
        i = new B(1, 1, 1);
      n._onChange(function () {
        r.setFromEuler(n, !1);
      }),
        r._onChange(function () {
          n.setFromQuaternion(r, void 0, !1);
        }),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: t },
          rotation: { configurable: !0, enumerable: !0, value: n },
          quaternion: { configurable: !0, enumerable: !0, value: r },
          scale: { configurable: !0, enumerable: !0, value: i },
          modelViewMatrix: { value: new H() },
          normalMatrix: { value: new ce() },
        }),
        (this.matrix = new H()),
        (this.matrixWorld = new H()),
        (this.matrixAutoUpdate = pn),
        (this.matrixWorldAutoUpdate = mn),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new mt()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.customDepthMaterial = void 0),
        (this.customDistanceMaterial = void 0),
        (this.static = !1),
        (this.userData = {}),
        (this.pivot = null);
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(e),
        this.matrix.decompose(this.position, this.quaternion, this.scale),
        this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, !0);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return _t.setFromAxisAngle(e, t), this.quaternion.multiply(_t), this;
    }
    rotateOnWorldAxis(e, t) {
      return _t.setFromAxisAngle(e, t), this.quaternion.premultiply(_t), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(on, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(sn, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(cn, e);
    }
    translateOnAxis(e, t) {
      return gt.copy(e).applyQuaternion(this.quaternion), this.position.add(gt.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(on, e);
    }
    translateY(e) {
      return this.translateOnAxis(sn, e);
    }
    translateZ(e) {
      return this.translateOnAxis(cn, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(en.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, n) {
      e.isVector3 ? tn.copy(e) : tn.set(e, t, n);
      let r = this.parent;
      this.updateWorldMatrix(!0, !1),
        nn.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? en.lookAt(nn, tn, this.up) : en.lookAt(tn, nn, this.up),
        this.quaternion.setFromRotationMatrix(en),
        r &&
          (en.extractRotation(r.matrixWorld),
          _t.setFromRotationMatrix(en),
          this.quaternion.premultiply(_t.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return e === this
        ? (k(`Object3D.add: object can't be added as a child of itself.`, e), this)
        : (e && e.isObject3D
            ? (e.removeFromParent(),
              (e.parent = this),
              this.children.push(e),
              e.dispatchEvent(ln),
              (dn.child = e),
              this.dispatchEvent(dn),
              (dn.child = null))
            : k(`Object3D.add: object not an instance of THREE.Object3D.`, e),
          this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
        return this;
      }
      let t = this.children.indexOf(e);
      return (
        t !== -1 &&
          ((e.parent = null),
          this.children.splice(t, 1),
          e.dispatchEvent(un),
          (fn.child = e),
          this.dispatchEvent(fn),
          (fn.child = null)),
        this
      );
    }
    removeFromParent() {
      let e = this.parent;
      return e !== null && e.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(e) {
      return (
        this.updateWorldMatrix(!0, !1),
        en.copy(this.matrixWorld).invert(),
        e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), en.multiply(e.parent.matrixWorld)),
        e.applyMatrix4(en),
        e.removeFromParent(),
        (e.parent = this),
        this.children.push(e),
        e.updateWorldMatrix(!1, !0),
        e.dispatchEvent(ln),
        (dn.child = e),
        this.dispatchEvent(dn),
        (dn.child = null),
        this
      );
    }
    getObjectById(e) {
      return this.getObjectByProperty(`id`, e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty(`name`, e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let n = 0, r = this.children.length; n < r; n++) {
        let r = this.children[n].getObjectByProperty(e, t);
        if (r !== void 0) return r;
      }
    }
    getObjectsByProperty(e, t, n = []) {
      this[e] === t && n.push(this);
      let r = this.children;
      for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
      return n;
    }
    getWorldPosition(e) {
      return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(nn, e, rn), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(nn, an, e), e;
    }
    getWorldDirection(e) {
      this.updateWorldMatrix(!0, !1);
      let t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {}
    intersectsFrustum() {
      return !0;
    }
    traverse(e) {
      e(this);
      let t = this.children;
      for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === !1) return;
      e(this);
      let t = this.children;
      for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
    }
    traverseAncestors(e) {
      let t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      let e = this.pivot;
      if (e !== null) {
        let t = e.x,
          n = e.y,
          r = e.z,
          i = this.matrix.elements;
        (i[12] += t - i[0] * t - i[4] * n - i[8] * r),
          (i[13] += n - i[1] * t - i[5] * n - i[9] * r),
          (i[14] += r - i[2] * t - i[6] * n - i[10] * r);
      }
      this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || e) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (e = !0));
      let t = this.children;
      for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t, n = !1) {
      let r = this.parent;
      if (
        (e === !0 && r !== null && r.updateWorldMatrix(!0, !1) === !0 && (n = !0),
        this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || n) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (n = !0)),
        t === !0)
      ) {
        let e = this.children;
        for (let t = 0, r = e.length; t < r; t++) e[t].updateWorldMatrix(!1, !0, n);
      }
      return n;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == `string`,
        n = {};
      t &&
        ((e = {
          geometries: {},
          materials: {},
          textures: {},
          images: {},
          shapes: {},
          skeletons: {},
          animations: {},
          nodes: {},
        }),
        (n.metadata = { version: 4.7, type: `Object`, generator: `Object3D.toJSON` }));
      let r = {};
      (r.uuid = this.uuid),
        (r.type = this.type),
        (r.name = this.name),
        (r.castShadow = this.castShadow),
        (r.receiveShadow = this.receiveShadow),
        (r.visible = this.visible),
        (r.frustumCulled = this.frustumCulled),
        (r.renderOrder = this.renderOrder),
        (r.static = this.static),
        (r.matrixAutoUpdate = this.matrixAutoUpdate),
        (r.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate),
        Object.keys(this.userData).length > 0 && (r.userData = this.userData),
        (r.layers = this.layers.mask),
        (r.matrix = this.matrix.toArray()),
        (r.up = this.up.toArray()),
        this.pivot !== null && (r.pivot = this.pivot.toArray()),
        this.morphTargetDictionary !== void 0 &&
          (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)),
        this.morphTargetInfluences !== void 0 &&
          (r.morphTargetInfluences = this.morphTargetInfluences.slice()),
        this.isMesh && (r.count = this.count),
        this.isInstancedMesh &&
          ((r.type = `InstancedMesh`),
          (r.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON()),
          this.morphTexture !== null && (r.morphTexture = this.morphTexture.toJSON(e))),
        this.isBatchedMesh &&
          ((r.type = `BatchedMesh`),
          (r.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (r.sortObjects = this.sortObjects),
          (r.drawRanges = this._drawRanges),
          (r.reservedRanges = this._reservedRanges),
          (r.geometryInfo = this._geometryInfo.map((e) => ({
            ...e,
            boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
            boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0,
          }))),
          (r.instanceInfo = this._instanceInfo.map((e) => ({ ...e }))),
          (r.availableInstanceIds = this._availableInstanceIds.slice()),
          (r.availableGeometryIds = this._availableGeometryIds.slice()),
          (r.nextIndexStart = this._nextIndexStart),
          (r.nextVertexStart = this._nextVertexStart),
          (r.geometryCount = this._geometryCount),
          (r.maxInstanceCount = this._maxInstanceCount),
          (r.maxVertexCount = this._maxVertexCount),
          (r.maxIndexCount = this._maxIndexCount),
          (r.geometryInitialized = this._geometryInitialized),
          (r.matricesTexture = this._matricesTexture.toJSON(e)),
          (r.indirectTexture = this._indirectTexture.toJSON(e)),
          this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)),
          this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()),
          this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
      function i(t, n) {
        return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
      }
      if (this.isScene)
        this.background &&
          (this.background.isColor
            ? (r.background = this.background.toJSON())
            : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (r.environment = this.environment.toJSON(e).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        r.geometry = i(e.geometries, this.geometry);
        let t = this.geometry.parameters;
        if (t !== void 0 && t.shapes !== void 0) {
          let n = t.shapes;
          if (Array.isArray(n))
            for (let t = 0, r = n.length; t < r; t++) {
              let r = n[t];
              i(e.shapes, r);
            }
          else i(e.shapes, n);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((r.bindMode = this.bindMode),
          (r.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), (r.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      ) {
        if (Array.isArray(this.material)) {
          let t = [];
          for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
          r.material = t;
        } else r.material = i(e.materials, this.material);
      }
      if (this.children.length > 0) {
        r.children = [];
        for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        r.animations = [];
        for (let t = 0; t < this.animations.length; t++) {
          let n = this.animations[t];
          r.animations.push(i(e.animations, n));
        }
      }
      if (t) {
        let t = a(e.geometries),
          r = a(e.materials),
          i = a(e.textures),
          o = a(e.images),
          s = a(e.shapes),
          c = a(e.skeletons),
          l = a(e.animations),
          u = a(e.nodes);
        t.length > 0 && (n.geometries = t),
          r.length > 0 && (n.materials = r),
          i.length > 0 && (n.textures = i),
          o.length > 0 && (n.images = o),
          s.length > 0 && (n.shapes = s),
          c.length > 0 && (n.skeletons = c),
          l.length > 0 && (n.animations = l),
          u.length > 0 && (n.nodes = u);
      }
      return (n.object = r), n;
      function a(e) {
        let t = [];
        for (let n in e) {
          let r = e[n];
          delete r.metadata, t.push(r);
        }
        return t;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = !0) {
      if (
        ((this.name = e.name),
        this.up.copy(e.up),
        this.position.copy(e.position),
        (this.rotation.order = e.rotation.order),
        this.quaternion.copy(e.quaternion),
        this.scale.copy(e.scale),
        (this.pivot = e.pivot === null ? null : e.pivot.clone()),
        this.matrix.copy(e.matrix),
        this.matrixWorld.copy(e.matrixWorld),
        (this.matrixAutoUpdate = e.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
        (this.layers.mask = e.layers.mask),
        (this.visible = e.visible),
        (this.castShadow = e.castShadow),
        (this.receiveShadow = e.receiveShadow),
        (this.frustumCulled = e.frustumCulled),
        (this.renderOrder = e.renderOrder),
        (this.static = e.static),
        (this.animations = e.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        t === !0)
      )
        for (let t = 0; t < e.children.length; t++) {
          let n = e.children[t];
          this.add(n.clone());
        }
      return this;
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
    static get DEFAULT_MATRIX_AUTO_UPDATE() {
      return (
        A(
          `Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`,
        ),
        pn
      );
    }
    static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
      A(
        `Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`,
      ),
        (pn = e);
    }
    static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
      return (
        A(
          `Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`,
        ),
        mn
      );
    }
    static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
      A(
        `Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`,
      ),
        (mn = e);
    }
  };
  W.DEFAULT_UP = /*@__PURE__*/ new B(0, 1, 0);
  var hn = class extends W {
    constructor() {
      super(), (this.isGroup = !0), (this.type = `Group`);
    }
  };
  let gn = {
      aliceblue: 0xf0f8ff,
      antiquewhite: 0xfaebd7,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 0xf0ffff,
      beige: 0xf5f5dc,
      bisque: 0xffe4c4,
      black: 0,
      blanchedalmond: 0xffebcd,
      blue: 255,
      blueviolet: 9055202,
      brown: 0xa52a2a,
      burlywood: 0xdeb887,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 0xd2691e,
      coral: 0xff7f50,
      cornflowerblue: 6591981,
      cornsilk: 0xfff8dc,
      crimson: 0xdc143c,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 0xb8860b,
      darkgray: 0xa9a9a9,
      darkgreen: 25600,
      darkgrey: 0xa9a9a9,
      darkkhaki: 0xbdb76b,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 0xff8c00,
      darkorchid: 0x9932cc,
      darkred: 9109504,
      darksalmon: 0xe9967a,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 0xff1493,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 0xb22222,
      floralwhite: 0xfffaf0,
      forestgreen: 2263842,
      fuchsia: 0xff00ff,
      gainsboro: 0xdcdcdc,
      ghostwhite: 0xf8f8ff,
      gold: 0xffd700,
      goldenrod: 0xdaa520,
      gray: 8421504,
      green: 32768,
      greenyellow: 0xadff2f,
      grey: 8421504,
      honeydew: 0xf0fff0,
      hotpink: 0xff69b4,
      indianred: 0xcd5c5c,
      indigo: 4915330,
      ivory: 0xfffff0,
      khaki: 0xf0e68c,
      lavender: 0xe6e6fa,
      lavenderblush: 0xfff0f5,
      lawngreen: 8190976,
      lemonchiffon: 0xfffacd,
      lightblue: 0xadd8e6,
      lightcoral: 0xf08080,
      lightcyan: 0xe0ffff,
      lightgoldenrodyellow: 0xfafad2,
      lightgray: 0xd3d3d3,
      lightgreen: 9498256,
      lightgrey: 0xd3d3d3,
      lightpink: 0xffb6c1,
      lightsalmon: 0xffa07a,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 0xb0c4de,
      lightyellow: 0xffffe0,
      lime: 65280,
      limegreen: 3329330,
      linen: 0xfaf0e6,
      magenta: 0xff00ff,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 0xba55d3,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 0xc71585,
      midnightblue: 1644912,
      mintcream: 0xf5fffa,
      mistyrose: 0xffe4e1,
      moccasin: 0xffe4b5,
      navajowhite: 0xffdead,
      navy: 128,
      oldlace: 0xfdf5e6,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 0xffa500,
      orangered: 0xff4500,
      orchid: 0xda70d6,
      palegoldenrod: 0xeee8aa,
      palegreen: 0x98fb98,
      paleturquoise: 0xafeeee,
      palevioletred: 0xdb7093,
      papayawhip: 0xffefd5,
      peachpuff: 0xffdab9,
      peru: 0xcd853f,
      pink: 0xffc0cb,
      plum: 0xdda0dd,
      powderblue: 0xb0e0e6,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 0xff0000,
      rosybrown: 0xbc8f8f,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 0xfa8072,
      sandybrown: 0xf4a460,
      seagreen: 3050327,
      seashell: 0xfff5ee,
      sienna: 0xa0522d,
      silver: 0xc0c0c0,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 0xfffafa,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 0xd2b48c,
      teal: 32896,
      thistle: 0xd8bfd8,
      tomato: 0xff6347,
      turquoise: 4251856,
      violet: 0xee82ee,
      wheat: 0xf5deb3,
      white: 0xffffff,
      whitesmoke: 0xf5f5f5,
      yellow: 0xffff00,
      yellowgreen: 0x9acd32,
    },
    _n = { h: 0, s: 0, l: 0 },
    er = { h: 0, s: 0, l: 0 };
  function tr(e, t, n) {
    return (
      n < 0 && (n += 1),
      n > 1 && --n,
      n < 1 / 6 ? e + (t - e) * 6 * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e
    );
  }
  var G = class {
    constructor(e, t, n) {
      return (this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(e, t, n);
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        let t = e;
        t && t.isColor
          ? this.copy(t)
          : typeof t == `number`
            ? this.setHex(t)
            : typeof t == `string` && this.setStyle(t);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return (this.r = e), (this.g = e), (this.b = e), this;
    }
    setHex(e, t = g) {
      return (
        (e = Math.floor(e)),
        (this.r = ((e >> 16) & 255) / 255),
        (this.g = ((e >> 8) & 255) / 255),
        (this.b = (e & 255) / 255),
        V.colorSpaceToWorking(this, t),
        this
      );
    }
    setRGB(e, t, n, r = V.workingColorSpace) {
      return (this.r = e), (this.g = t), (this.b = n), V.colorSpaceToWorking(this, r), this;
    }
    setHSL(e, t, n, r = V.workingColorSpace) {
      if (((e = ee(e, 1)), (t = L(t, 0, 1)), (n = L(n, 0, 1)), t === 0)) this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + t) : n + t - n * t,
          i = 2 * n - r;
        (this.r = tr(i, r, e + 1 / 3)), (this.g = tr(i, r, e)), (this.b = tr(i, r, e - 1 / 3));
      }
      return V.colorSpaceToWorking(this, r), this;
    }
    setStyle(e, t = g) {
      function n(t) {
        t !== void 0 && parseFloat(t) < 1 && O(`Color: Alpha component of ` + e + ` will be ignored.`);
      }
      let r;
      if ((r = /^(\w+)\(([^\)]*)\)/.exec(e))) {
        let i,
          a = r[1],
          o = r[2];
        switch (a) {
          case `rgb`:
          case `rgba`:
            if ((i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)))
              return (
                n(i[4]),
                this.setRGB(
                  Math.min(255, parseInt(i[1], 10)) / 255,
                  Math.min(255, parseInt(i[2], 10)) / 255,
                  Math.min(255, parseInt(i[3], 10)) / 255,
                  t,
                )
              );
            if (
              (i =
                /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (
                n(i[4]),
                this.setRGB(
                  Math.min(100, parseFloat(i[1])) / 100,
                  Math.min(100, parseFloat(i[2])) / 100,
                  Math.min(100, parseFloat(i[3])) / 100,
                  t,
                )
              );
            break;
          case `hsl`:
          case `hsla`:
            if (
              (i =
                /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (
                n(i[4]),
                this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t)
              );
            break;
          default:
            O(`Color: Unknown color model ` + e);
        }
      } else if ((r = /^\#([A-Fa-f\d]+)$/.exec(e))) {
        let n = r[1],
          i = n.length;
        if (i === 3)
          return this.setRGB(
            parseInt(n.charAt(0), 16) / 15,
            parseInt(n.charAt(1), 16) / 15,
            parseInt(n.charAt(2), 16) / 15,
            t,
          );
        if (i === 6) return this.setHex(parseInt(n, 16), t);
        O(`Color: Invalid hex color ` + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = g) {
      let n = gn[e.toLowerCase()];
      return n === void 0 ? O(`Color: Unknown color ` + e) : this.setHex(n, t), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return (this.r = e.r), (this.g = e.g), (this.b = e.b), this;
    }
    copySRGBToLinear(e) {
      return (this.r = fe(e.r)), (this.g = fe(e.g)), (this.b = fe(e.b)), this;
    }
    copyLinearToSRGB(e) {
      return (this.r = pe(e.r)), (this.g = pe(e.g)), (this.b = pe(e.b)), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = g) {
      return (
        V.workingToColorSpace(K.copy(this), e),
        Math.round(L(K.r * 255, 0, 255)) * 65536 +
          Math.round(L(K.g * 255, 0, 255)) * 256 +
          Math.round(L(K.b * 255, 0, 255))
      );
    }
    getHexString(e = g) {
      return (`000000` + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = V.workingColorSpace) {
      V.workingToColorSpace(K.copy(this), t);
      let n = K.r,
        r = K.g,
        i = K.b,
        a = Math.max(n, r, i),
        o = Math.min(n, r, i),
        s,
        c,
        l = (o + a) / 2;
      if (o === a) c = s = 0;
      else {
        let e = a - o;
        switch (((c = l <= 0.5 ? e / (a + o) : e / (2 - a - o)), a)) {
          case n:
            s = (r - i) / e + (r < i ? 6 : 0);
            break;
          case r:
            s = (i - n) / e + 2;
            break;
          case i:
            s = (n - r) / e + 4;
        }
        s /= 6;
      }
      return (e.h = s), (e.s = c), (e.l = l), e;
    }
    getRGB(e, t = V.workingColorSpace) {
      return V.workingToColorSpace(K.copy(this), t), (e.r = K.r), (e.g = K.g), (e.b = K.b), e;
    }
    getStyle(e = g) {
      V.workingToColorSpace(K.copy(this), e);
      let t = K.r,
        n = K.g,
        r = K.b;
      return e === `srgb`
        ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`
        : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
    }
    offsetHSL(e, t, n) {
      return this.getHSL(_n), this.setHSL(_n.h + e, _n.s + t, _n.l + n);
    }
    add(e) {
      return (this.r += e.r), (this.g += e.g), (this.b += e.b), this;
    }
    addColors(e, t) {
      return (this.r = e.r + t.r), (this.g = e.g + t.g), (this.b = e.b + t.b), this;
    }
    addScalar(e) {
      return (this.r += e), (this.g += e), (this.b += e), this;
    }
    sub(e) {
      return (
        (this.r = Math.max(0, this.r - e.r)),
        (this.g = Math.max(0, this.g - e.g)),
        (this.b = Math.max(0, this.b - e.b)),
        this
      );
    }
    multiply(e) {
      return (this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this;
    }
    multiplyScalar(e) {
      return (this.r *= e), (this.g *= e), (this.b *= e), this;
    }
    lerp(e, t) {
      return (
        (this.r += (e.r - this.r) * t), (this.g += (e.g - this.g) * t), (this.b += (e.b - this.b) * t), this
      );
    }
    lerpColors(e, t, n) {
      return (
        (this.r = e.r + (t.r - e.r) * n),
        (this.g = e.g + (t.g - e.g) * n),
        (this.b = e.b + (t.b - e.b) * n),
        this
      );
    }
    lerpHSL(e, t) {
      this.getHSL(_n), e.getHSL(er), _n.s === 0 && (_n.h = er.h), er.s === 0 && (er.h = _n.h);
      let n = te(_n.h, er.h, t),
        r = te(_n.s, er.s, t),
        i = te(_n.l, er.l, t);
      return this.setHSL(n, r, i), this;
    }
    setFromVector3(e) {
      return (this.r = e.x), (this.g = e.y), (this.b = e.z), this;
    }
    applyMatrix3(e) {
      let t = this.r,
        n = this.g,
        r = this.b,
        i = e.elements;
      return (
        (this.r = i[0] * t + i[3] * n + i[6] * r),
        (this.g = i[1] * t + i[4] * n + i[7] * r),
        (this.b = i[2] * t + i[5] * n + i[8] * r),
        this
      );
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return (this.r = e[t]), (this.g = e[t + 1]), (this.b = e[t + 2]), this;
    }
    toArray(e = [], t = 0) {
      return (e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e;
    }
    fromBufferAttribute(e, t) {
      return (this.r = e.getX(t)), (this.g = e.getY(t)), (this.b = e.getZ(t)), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  };
  let K = /*@__PURE__*/ new G();
  G.NAMES = gn;
  let nr = /*@__PURE__*/ new B(),
    rr = /*@__PURE__*/ new B(),
    ir = /*@__PURE__*/ new B(),
    ar = /*@__PURE__*/ new B(),
    or = /*@__PURE__*/ new B(),
    sr = /*@__PURE__*/ new B(),
    cr = /*@__PURE__*/ new B(),
    lr = /*@__PURE__*/ new B(),
    ur = /*@__PURE__*/ new B(),
    dr = /*@__PURE__*/ new B(),
    fr = /*@__PURE__*/ new it(),
    pr = /*@__PURE__*/ new it(),
    mr = /*@__PURE__*/ new it();
  var hr = class e {
      constructor(e = new B(), t = new B(), n = new B()) {
        (this.a = e), (this.b = t), (this.c = n);
      }
      static getNormal(e, t, n, r) {
        r.subVectors(n, t), nr.subVectors(e, t), r.cross(nr);
        let i = r.lengthSq();
        return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
      }
      static getBarycoord(e, t, n, r, i) {
        nr.subVectors(r, t), rr.subVectors(n, t), ir.subVectors(e, t);
        let a = nr.dot(nr),
          o = nr.dot(rr),
          s = nr.dot(ir),
          c = rr.dot(rr),
          l = rr.dot(ir),
          u = a * c - o * o;
        if (u === 0) return i.set(0, 0, 0), null;
        let d = 1 / u,
          f = (c * s - o * l) * d,
          p = (a * l - o * s) * d;
        return i.set(1 - f - p, p, f);
      }
      static containsPoint(e, t, n, r) {
        return this.getBarycoord(e, t, n, r, ar) !== null && ar.x >= 0 && ar.y >= 0 && ar.x + ar.y <= 1;
      }
      static getInterpolation(e, t, n, r, i, a, o, s) {
        return this.getBarycoord(e, t, n, r, ar) === null
          ? ((s.x = 0), (s.y = 0), `z` in s && (s.z = 0), `w` in s && (s.w = 0), null)
          : (s.setScalar(0),
            s.addScaledVector(i, ar.x),
            s.addScaledVector(a, ar.y),
            s.addScaledVector(o, ar.z),
            s);
      }
      static getInterpolatedAttribute(e, t, n, r, i, a) {
        return (
          fr.setScalar(0),
          pr.setScalar(0),
          mr.setScalar(0),
          fr.fromBufferAttribute(e, t),
          pr.fromBufferAttribute(e, n),
          mr.fromBufferAttribute(e, r),
          a.setScalar(0),
          a.addScaledVector(fr, i.x),
          a.addScaledVector(pr, i.y),
          a.addScaledVector(mr, i.z),
          a
        );
      }
      static isFrontFacing(e, t, n, r) {
        return nr.subVectors(n, t), rr.subVectors(e, t), nr.cross(rr).dot(r) < 0;
      }
      set(e, t, n) {
        return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
      }
      setFromPointsAndIndices(e, t, n, r) {
        return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
      }
      setFromAttributeAndIndices(e, t, n, r) {
        return (
          this.a.fromBufferAttribute(e, t),
          this.b.fromBufferAttribute(e, n),
          this.c.fromBufferAttribute(e, r),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
      }
      getArea() {
        return nr.subVectors(this.c, this.b), rr.subVectors(this.a, this.b), nr.cross(rr).length() * 0.5;
      }
      getMidpoint(e) {
        return e
          .addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(t) {
        return e.getNormal(this.a, this.b, this.c, t);
      }
      getPlane(e) {
        return e.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(t, n) {
        return e.getBarycoord(t, this.a, this.b, this.c, n);
      }
      getInterpolation(t, n, r, i, a) {
        return e.getInterpolation(t, this.a, this.b, this.c, n, r, i, a);
      }
      containsPoint(t) {
        return e.containsPoint(t, this.a, this.b, this.c);
      }
      isFrontFacing(t) {
        return e.isFrontFacing(this.a, this.b, this.c, t);
      }
      intersectsBox(e) {
        return e.intersectsTriangle(this);
      }
      closestPointToPoint(e, t) {
        let n = this.a,
          r = this.b,
          i = this.c,
          a,
          o;
        or.subVectors(r, n), sr.subVectors(i, n), lr.subVectors(e, n);
        let s = or.dot(lr),
          c = sr.dot(lr);
        if (s <= 0 && c <= 0) return t.copy(n);
        ur.subVectors(e, r);
        let l = or.dot(ur),
          u = sr.dot(ur);
        if (l >= 0 && u <= l) return t.copy(r);
        let d = s * u - l * c;
        if (d <= 0 && s >= 0 && l <= 0 && s - l > 0)
          return (a = s / (s - l)), t.copy(n).addScaledVector(or, a);
        dr.subVectors(e, i);
        let f = or.dot(dr),
          p = sr.dot(dr);
        if (p >= 0 && f <= p) return t.copy(i);
        let m = f * c - s * p;
        if (m <= 0 && c >= 0 && p <= 0) return (o = c / (c - p)), t.copy(n).addScaledVector(sr, o);
        let h = l * p - f * u;
        if (h <= 0 && u - l >= 0 && f - p >= 0)
          return cr.subVectors(i, r), (o = (u - l) / (u - l + (f - p))), t.copy(r).addScaledVector(cr, o);
        let g = 1 / (h + m + d);
        return (a = m * g), (o = d * g), t.copy(n).addScaledVector(or, a).addScaledVector(sr, o);
      }
      equals(e) {
        return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
      }
    },
    gr = class {
      constructor(e = new B(1 / 0, 1 / 0, 1 / 0), t = new B(-1 / 0, -1 / 0, -1 / 0)) {
        (this.isBox3 = !0), (this.min = e), (this.max = t);
      }
      set(e, t) {
        return this.min.copy(e), this.max.copy(t), this;
      }
      setFromArray(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(ei.fromArray(e, t));
        return this;
      }
      setFromBufferAttribute(e) {
        this.makeEmpty();
        for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(ei.fromBufferAttribute(e, t));
        return this;
      }
      setFromPoints(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
        return this;
      }
      setFromCenterAndSize(e, t) {
        let n = ei.copy(t).multiplyScalar(0.5);
        return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
      }
      setFromObject(e, t = !1) {
        return this.makeEmpty(), this.expandByObject(e, t);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return this.min.copy(e.min), this.max.copy(e.max), this;
      }
      makeEmpty() {
        return (
          (this.min.x = this.min.y = this.min.z = 1 / 0),
          (this.max.x = this.max.y = this.max.z = -1 / 0),
          this
        );
      }
      isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
      }
      getCenter(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
      }
      expandByPoint(e) {
        return this.min.min(e), this.max.max(e), this;
      }
      expandByVector(e) {
        return this.min.sub(e), this.max.add(e), this;
      }
      expandByScalar(e) {
        return this.min.addScalar(-e), this.max.addScalar(e), this;
      }
      expandByObject(e, t = !1) {
        e.updateWorldMatrix(!1, !1);
        let n = e.geometry;
        if (n !== void 0) {
          let r = n.getAttribute(`position`);
          if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0)
            for (let t = 0, n = r.count; t < n; t++)
              e.isMesh === !0 ? e.getVertexPosition(t, ei) : ei.fromBufferAttribute(r, t),
                ei.applyMatrix4(e.matrixWorld),
                this.expandByPoint(ei);
          else
            e.boundingBox === void 0
              ? (n.boundingBox === null && n.computeBoundingBox(), ti.copy(n.boundingBox))
              : (e.boundingBox === null && e.computeBoundingBox(), ti.copy(e.boundingBox)),
              ti.applyMatrix4(e.matrixWorld),
              this.union(ti);
        }
        let r = e.children;
        for (let e = 0, n = r.length; e < n; e++) this.expandByObject(r[e], t);
        return this;
      }
      containsPoint(e) {
        return (
          e.x >= this.min.x &&
          e.x <= this.max.x &&
          e.y >= this.min.y &&
          e.y <= this.max.y &&
          e.z >= this.min.z &&
          e.z <= this.max.z
        );
      }
      containsBox(e) {
        return (
          this.min.x <= e.min.x &&
          e.max.x <= this.max.x &&
          this.min.y <= e.min.y &&
          e.max.y <= this.max.y &&
          this.min.z <= e.min.z &&
          e.max.z <= this.max.z
        );
      }
      getParameter(e, t) {
        return t.set(
          (e.x - this.min.x) / (this.max.x - this.min.x),
          (e.y - this.min.y) / (this.max.y - this.min.y),
          (e.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(e) {
        return (
          e.max.x >= this.min.x &&
          e.min.x <= this.max.x &&
          e.max.y >= this.min.y &&
          e.min.y <= this.max.y &&
          e.max.z >= this.min.z &&
          e.min.z <= this.max.z
        );
      }
      intersectsSphere(e) {
        return (
          !e.isEmpty() &&
          (this.clampPoint(e.center, ei), ei.distanceToSquared(e.center) <= e.radius * e.radius)
        );
      }
      intersectsPlane(e) {
        let t, n;
        return (
          e.normal.x > 0
            ? ((t = e.normal.x * this.min.x), (n = e.normal.x * this.max.x))
            : ((t = e.normal.x * this.max.x), (n = e.normal.x * this.min.x)),
          e.normal.y > 0
            ? ((t += e.normal.y * this.min.y), (n += e.normal.y * this.max.y))
            : ((t += e.normal.y * this.max.y), (n += e.normal.y * this.min.y)),
          e.normal.z > 0
            ? ((t += e.normal.z * this.min.z), (n += e.normal.z * this.max.z))
            : ((t += e.normal.z * this.max.z), (n += e.normal.z * this.min.z)),
          t <= -e.constant && n >= -e.constant
        );
      }
      intersectsTriangle(e) {
        if (
          this.isEmpty() ||
          (this.getCenter(ci),
          li.subVectors(this.max, ci),
          ni.subVectors(e.a, ci),
          ri.subVectors(e.b, ci),
          ii.subVectors(e.c, ci),
          !pi(fi, ni, ri, ii, li))
        )
          return !1;
        ai.subVectors(ri, ni), oi.subVectors(ii, ri), si.subVectors(ni, ii);
        let t = [
          0,
          -ai.z,
          ai.y,
          0,
          -oi.z,
          oi.y,
          0,
          -si.z,
          si.y,
          ai.z,
          0,
          -ai.x,
          oi.z,
          0,
          -oi.x,
          si.z,
          0,
          -si.x,
          -ai.y,
          ai.x,
          0,
          -oi.y,
          oi.x,
          0,
          -si.y,
          si.x,
          0,
        ];
        return pi(t, ni, ri, ii, li)
          ? (ui.crossVectors(ai, oi), (t = [ui.x, ui.y, ui.z]), pi(t, ni, ri, ii, li))
          : !1;
      }
      clampPoint(e, t) {
        return t.copy(e).clamp(this.min, this.max);
      }
      distanceToPoint(e) {
        return this.clampPoint(e, ei).distanceTo(e);
      }
      getBoundingSphere(e) {
        return (
          this.isEmpty()
            ? e.makeEmpty()
            : (this.getCenter(e.center), (e.radius = this.getSize(ei).length() * 0.5)),
          e
        );
      }
      intersect(e) {
        return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
      }
      union(e) {
        return this.min.min(e.min), this.max.max(e.max), this;
      }
      applyMatrix4(e) {
        return (
          this.isEmpty() ||
            (_r[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
            _r[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
            _r[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
            _r[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
            _r[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
            _r[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
            _r[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
            _r[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
            this.setFromPoints(_r)),
          this
        );
      }
      translate(e) {
        return this.min.add(e), this.max.add(e), this;
      }
      equals(e) {
        return e.min.equals(this.min) && e.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(e) {
        return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
      }
    };
  let _r = [
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
      /*@__PURE__*/ new B(),
    ],
    ei = /*@__PURE__*/ new B(),
    ti = /*@__PURE__*/ new gr(),
    ni = /*@__PURE__*/ new B(),
    ri = /*@__PURE__*/ new B(),
    ii = /*@__PURE__*/ new B(),
    ai = /*@__PURE__*/ new B(),
    oi = /*@__PURE__*/ new B(),
    si = /*@__PURE__*/ new B(),
    ci = /*@__PURE__*/ new B(),
    li = /*@__PURE__*/ new B(),
    ui = /*@__PURE__*/ new B(),
    di = /*@__PURE__*/ new B(),
    fi = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  function pi(e, t, n, r, i) {
    for (let a = 0, o = e.length - 3; a <= o; a += 3) {
      di.fromArray(e, a);
      let o = i.x * Math.abs(di.x) + i.y * Math.abs(di.y) + i.z * Math.abs(di.z),
        s = t.dot(di),
        c = n.dot(di),
        l = r.dot(di);
      if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
    }
    return !0;
  }
  let q = /*@__PURE__*/ new B(),
    mi = /*@__PURE__*/ new R(),
    hi = 0;
  var J = class extends j {
      constructor(e, t, n = !1) {
        if ((super(), Array.isArray(e)))
          throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);
        (this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: hi++ }),
          (this.name = ``),
          (this.array = e),
          (this.itemSize = t),
          (this.count = e === void 0 ? 0 : e.length / t),
          (this.normalized = n),
          (this.usage = b),
          (this.updateRanges = []),
          (this.gpuType = s),
          (this.version = 0),
          (this._normalizationScale = e === void 0 ? void 0 : ne(e));
      }
      onUploadCallback() {}
      set needsUpdate(e) {
        e === !0 && this.version++;
      }
      setUsage(e) {
        return (this.usage = e), this;
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(e) {
        return (
          (this.name = e.name),
          (this.array = new e.array.constructor(e.array)),
          (this.itemSize = e.itemSize),
          (this.count = e.count),
          (this.normalized = e.normalized),
          (this.usage = e.usage),
          (this.gpuType = e.gpuType),
          (this._normalizationScale = e._normalizationScale),
          this
        );
      }
      copyAt(e, t, n) {
        (e *= this.itemSize), (n *= t.itemSize);
        for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
        return this;
      }
      copyArray(e) {
        return this.array.set(e), this;
      }
      applyMatrix3(e) {
        if (this.itemSize === 2)
          for (let t = 0, n = this.count; t < n; t++)
            mi.fromBufferAttribute(this, t), mi.applyMatrix3(e), this.setXY(t, mi.x, mi.y);
        else if (this.itemSize === 3)
          for (let t = 0, n = this.count; t < n; t++)
            q.fromBufferAttribute(this, t), q.applyMatrix3(e), this.setXYZ(t, q.x, q.y, q.z);
        return this;
      }
      applyMatrix4(e) {
        for (let t = 0, n = this.count; t < n; t++)
          q.fromBufferAttribute(this, t), q.applyMatrix4(e), this.setXYZ(t, q.x, q.y, q.z);
        return this;
      }
      applyNormalMatrix(e) {
        for (let t = 0, n = this.count; t < n; t++)
          q.fromBufferAttribute(this, t), q.applyNormalMatrix(e), this.setXYZ(t, q.x, q.y, q.z);
        return this;
      }
      transformDirection(e) {
        for (let t = 0, n = this.count; t < n; t++)
          q.fromBufferAttribute(this, t), q.transformDirection(e), this.setXYZ(t, q.x, q.y, q.z);
        return this;
      }
      set(e, t = 0) {
        return this.array.set(e, t), this;
      }
      getComponent(e, t) {
        let n = this.array[e * this.itemSize + t];
        return this.normalized && (n = this._denormalize(n)), n;
      }
      setComponent(e, t, n) {
        return this.normalized && (n = this._normalize(n)), (this.array[e * this.itemSize + t] = n), this;
      }
      getX(e) {
        let t = this.array[e * this.itemSize];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setX(e, t) {
        return this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize] = t), this;
      }
      getY(e) {
        let t = this.array[e * this.itemSize + 1];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setY(e, t) {
        return this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 1] = t), this;
      }
      getZ(e) {
        let t = this.array[e * this.itemSize + 2];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setZ(e, t) {
        return this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 2] = t), this;
      }
      getW(e) {
        let t = this.array[e * this.itemSize + 3];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setW(e, t) {
        return this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 3] = t), this;
      }
      setXY(e, t, n) {
        return (
          (e *= this.itemSize),
          this.normalized && ((t = this._normalize(t)), (n = this._normalize(n))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          this
        );
      }
      setXYZ(e, t, n, r) {
        return (
          (e *= this.itemSize),
          this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (r = this._normalize(r))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          (this.array[e + 2] = r),
          this
        );
      }
      setXYZW(e, t, n, r, i) {
        return (
          (e *= this.itemSize),
          this.normalized &&
            ((t = this._normalize(t)),
            (n = this._normalize(n)),
            (r = this._normalize(r)),
            (i = this._normalize(i))),
          (this.array[e + 0] = t),
          (this.array[e + 1] = n),
          (this.array[e + 2] = r),
          (this.array[e + 3] = i),
          this
        );
      }
      onUpload(e) {
        return (this.onUploadCallback = e), this;
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let e = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized,
        };
        return (e.name = this.name), (e.usage = this.usage), (e.gpuType = this.gpuType), e;
      }
      dispose() {
        this.dispatchEvent({ type: `dispose` });
      }
      _denormalize(e) {
        let t = this._normalizationScale;
        return t === void 0 ? re(e, this.array) : Math.max(e / t, -1);
      }
      _normalize(e) {
        let t = this._normalizationScale;
        return t === void 0 ? ie(e, this.array) : Math.round(e * t);
      }
    },
    gi = class extends J {
      constructor(e, t, n) {
        super(new Uint16Array(e), t, n);
      }
    },
    _i = class extends J {
      constructor(e, t, n) {
        super(new Uint32Array(e), t, n);
      }
    },
    ea = class extends J {
      constructor(e, t, n) {
        super(new Float32Array(e), t, n);
      }
    };
  let ta = /*@__PURE__*/ new gr(),
    na = /*@__PURE__*/ new B(),
    ra = /*@__PURE__*/ new B();
  var ia = class {
    constructor(e = new B(), t = -1) {
      (this.isSphere = !0), (this.center = e), (this.radius = t);
    }
    set(e, t) {
      return this.center.copy(e), (this.radius = t), this;
    }
    setFromPoints(e, t) {
      let n = this.center;
      t === void 0 ? ta.setFromPoints(e).getCenter(n) : n.copy(t);
      let r = 0;
      for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
      return (this.radius = Math.sqrt(r)), this;
    }
    copy(e) {
      return this.center.copy(e.center), (this.radius = e.radius), this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), (this.radius = -1), this;
    }
    containsPoint(e) {
      return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      if (this.isEmpty() || e.isEmpty()) return !1;
      let t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      let n = this.center.distanceToSquared(e);
      return (
        t.copy(e),
        n > this.radius * this.radius &&
          (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)),
        t
      );
    }
    getBoundingBox(e) {
      return this.isEmpty()
        ? (e.makeEmpty(), e)
        : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return this.center.applyMatrix4(e), (this.radius *= e.getMaxScaleOnAxis()), this;
    }
    translate(e) {
      return this.center.add(e), this;
    }
    expandByPoint(e) {
      if (this.isEmpty()) return this.center.copy(e), (this.radius = 0), this;
      na.subVectors(e, this.center);
      let t = na.lengthSq();
      if (t > this.radius * this.radius) {
        let e = Math.sqrt(t),
          n = (e - this.radius) * 0.5;
        this.center.addScaledVector(na, n / e), (this.radius += n);
      }
      return this;
    }
    union(e) {
      return e.isEmpty()
        ? this
        : this.isEmpty()
          ? (this.copy(e), this)
          : (this.center.equals(e.center) === !0
              ? (this.radius = Math.max(this.radius, e.radius))
              : (ra.subVectors(e.center, this.center).setLength(e.radius),
                this.expandByPoint(na.copy(e.center).add(ra)),
                this.expandByPoint(na.copy(e.center).sub(ra))),
            this);
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(e) {
      return (this.radius = e.radius), this.center.fromArray(e.center), this;
    }
  };
  let aa = 0,
    oa = /*@__PURE__*/ new H(),
    sa = /*@__PURE__*/ new W(),
    ca = /*@__PURE__*/ new B(),
    la = /*@__PURE__*/ new gr(),
    ua = /*@__PURE__*/ new gr(),
    da = /*@__PURE__*/ new B(),
    fa = /*@__PURE__*/ new B(),
    pa = /*@__PURE__*/ new B();
  var ma = class e extends j {
      constructor() {
        super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: aa++ }),
          (this.uuid = I()),
          (this.name = ``),
          (this.type = `BufferGeometry`),
          (this.index = null),
          (this.indirect = null),
          (this.indirectOffset = 0),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}),
          (this._transformed = !1);
      }
      getIndex() {
        return this.index;
      }
      setIndex(e) {
        return (this.index = Array.isArray(e) ? new (S(e) ? _i : gi)(e, 1) : e), this;
      }
      setIndirect(e, t = 0) {
        return (this.indirect = e), (this.indirectOffset = t), this;
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(e) {
        return this.attributes[e];
      }
      setAttribute(e, t) {
        return (this.attributes[e] = t), this;
      }
      deleteAttribute(e) {
        return delete this.attributes[e], this;
      }
      hasAttribute(e) {
        return this.attributes[e] !== void 0;
      }
      addGroup(e, t, n = 0) {
        this.groups.push({ start: e, count: t, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(e, t) {
        (this.drawRange.start = e), (this.drawRange.count = t);
      }
      applyMatrix4(e) {
        let t = this.attributes.position;
        t !== void 0 && (t.applyMatrix4(e), (t.needsUpdate = !0));
        let n = this.attributes.normal;
        if (n !== void 0) {
          let t = new ce().getNormalMatrix(e);
          n.applyNormalMatrix(t), (n.needsUpdate = !0);
        }
        let r = this.attributes.tangent;
        return (
          r !== void 0 && (r.transformDirection(e), (r.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          (this._transformed = !0),
          this
        );
      }
      applyQuaternion(e) {
        return oa.makeRotationFromQuaternion(e), this.applyMatrix4(oa), this;
      }
      rotateX(e) {
        return oa.makeRotationX(e), this.applyMatrix4(oa), this;
      }
      rotateY(e) {
        return oa.makeRotationY(e), this.applyMatrix4(oa), this;
      }
      rotateZ(e) {
        return oa.makeRotationZ(e), this.applyMatrix4(oa), this;
      }
      translate(e, t, n) {
        return oa.makeTranslation(e, t, n), this.applyMatrix4(oa), this;
      }
      scale(e, t, n) {
        return oa.makeScale(e, t, n), this.applyMatrix4(oa), this;
      }
      lookAt(e) {
        return sa.lookAt(e), sa.updateMatrix(), this.applyMatrix4(sa.matrix), this;
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(ca).negate(),
          this.translate(ca.x, ca.y, ca.z),
          this
        );
      }
      setFromPoints(e) {
        let t = this.getAttribute(`position`);
        if (t === void 0) {
          let t = [];
          for (let n = 0, r = e.length; n < r; n++) {
            let r = e[n];
            t.push(r.x, r.y, r.z || 0);
          }
          this.setAttribute(`position`, new ea(t, 3));
        } else {
          let n = Math.min(e.length, t.count);
          for (let r = 0; r < n; r++) {
            let n = e[r];
            t.setXYZ(r, n.x, n.y, n.z || 0);
          }
          e.length > t.count &&
            O(
              `BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`,
            ),
            (t.needsUpdate = !0);
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new gr());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute)
          k(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`, this),
            this.boundingBox.set(new B(-1 / 0, -1 / 0, -1 / 0), new B(1 / 0, 1 / 0, 1 / 0));
        else {
          if (e !== void 0) {
            if ((this.boundingBox.setFromBufferAttribute(e), t))
              for (let e = 0, n = t.length; e < n; e++) {
                let n = t[e];
                la.setFromBufferAttribute(n),
                  this.morphTargetsRelative
                    ? (fa.addVectors(this.boundingBox.min, la.min),
                      pa.addVectors(this.boundingBox.max, la.max),
                      this.boundingBox.expandByPoint(fa),
                      this.boundingBox.expandByPoint(pa))
                    : (this.boundingBox.expandByPoint(la.min), this.boundingBox.expandByPoint(la.max));
              }
          } else this.boundingBox.makeEmpty();
          (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
            k(
              `BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,
              this,
            );
        }
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new ia());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute)
          k(
            `BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,
            this,
          ),
            this.boundingSphere.set(new B(), 1 / 0);
        else if (e) {
          let n = this.boundingSphere.center;
          if ((la.setFromBufferAttribute(e), t))
            for (let e = 0, n = t.length; e < n; e++) {
              let n = t[e];
              ua.setFromBufferAttribute(n),
                this.morphTargetsRelative
                  ? (fa.addVectors(la.min, ua.min),
                    pa.addVectors(la.max, ua.max),
                    la.expandByPoint(fa),
                    la.expandByPoint(pa))
                  : (la.expandByPoint(ua.min), la.expandByPoint(ua.max));
            }
          la.getCenter(n);
          let r = 0;
          for (let t = 0, i = e.count; t < i; t++)
            da.fromBufferAttribute(e, t), (r = Math.max(r, n.distanceToSquared(da)));
          if (t)
            for (let i = 0, a = t.length; i < a; i++) {
              let a = t[i],
                o = this.morphTargetsRelative;
              for (let t = 0, i = a.count; t < i; t++)
                da.fromBufferAttribute(a, t),
                  o && (ca.fromBufferAttribute(e, t), da.add(ca)),
                  (r = Math.max(r, n.distanceToSquared(da)));
            }
          (this.boundingSphere.radius = Math.sqrt(r)),
            isNaN(this.boundingSphere.radius) &&
              k(
                `BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,
                this,
              );
        }
      }
      computeTangents() {
        let e = this.index,
          t = this.attributes;
        if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
          k(
            `BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`,
          );
          return;
        }
        let n = t.position,
          r = t.normal,
          i = t.uv,
          a = this.getAttribute(`tangent`);
        (a === void 0 || a.count !== n.count) &&
          ((a = new J(new Float32Array(4 * n.count), 4)), this.setAttribute(`tangent`, a));
        let o = [],
          s = [],
          c = new Uint8Array(n.count);
        for (let e = 0; e < n.count; e++) (o[e] = new B()), (s[e] = new B());
        let l = new B(),
          u = new B(),
          d = new B(),
          f = new R(),
          p = new R(),
          m = new R(),
          h = new B(),
          g = new B();
        function _(e, t, r) {
          (c[e] = c[t] = c[r] = 1),
            l.fromBufferAttribute(n, e),
            u.fromBufferAttribute(n, t),
            d.fromBufferAttribute(n, r),
            f.fromBufferAttribute(i, e),
            p.fromBufferAttribute(i, t),
            m.fromBufferAttribute(i, r),
            u.sub(l),
            d.sub(l),
            p.sub(f),
            m.sub(f);
          let a = 1 / (p.x * m.y - m.x * p.y);
          isFinite(a) &&
            (h.copy(u).multiplyScalar(m.y).addScaledVector(d, -p.y).multiplyScalar(a),
            g.copy(d).multiplyScalar(p.x).addScaledVector(u, -m.x).multiplyScalar(a),
            o[e].add(h),
            o[t].add(h),
            o[r].add(h),
            s[e].add(g),
            s[t].add(g),
            s[r].add(g));
        }
        let v = this.groups;
        v.length === 0 && (v = [{ start: 0, count: e.count }]);
        for (let t = 0, n = v.length; t < n; ++t) {
          let n = v[t],
            r = n.start,
            i = n.count;
          for (let t = r, n = Math.min(e.count, r + i); t < n; t += 3)
            _(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
        }
        let y = new B(),
          b = new B(),
          x = new B(),
          S = new B();
        function C(e) {
          x.fromBufferAttribute(r, e), S.copy(x);
          let t = o[e];
          y.copy(t),
            y.sub(x.multiplyScalar(x.dot(t))).normalize(),
            y.lengthSq() === 0 &&
              (Math.abs(S.x) < 0.9 ? y.set(1, 0, 0) : y.set(0, 1, 0), y.crossVectors(S, y).normalize()),
            b.crossVectors(S, t);
          let n = b.dot(s[e]) < 0 ? -1 : 1;
          a.setXYZW(e, y.x, y.y, y.z, n);
        }
        for (let e = 0, t = n.count; e < t; ++e) c[e] && C(e);
        this._transformed = !0;
      }
      computeVertexNormals() {
        let e = this.index,
          t = this.getAttribute(`position`);
        if (t !== void 0) {
          let n = this.getAttribute(`normal`);
          if (n === void 0 || n.count !== t.count)
            (n = new J(new Float32Array(t.count * 3), 3)), this.setAttribute(`normal`, n);
          else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
          let r = new B(),
            i = new B(),
            a = new B(),
            o = new B(),
            s = new B(),
            c = new B(),
            l = new B(),
            u = new B();
          if (e)
            for (let d = 0, f = e.count; d < f; d += 3) {
              let f = e.getX(d + 0),
                p = e.getX(d + 1),
                m = e.getX(d + 2);
              r.fromBufferAttribute(t, f),
                i.fromBufferAttribute(t, p),
                a.fromBufferAttribute(t, m),
                l.subVectors(a, i),
                u.subVectors(r, i),
                l.cross(u),
                o.fromBufferAttribute(n, f),
                s.fromBufferAttribute(n, p),
                c.fromBufferAttribute(n, m),
                o.add(l),
                s.add(l),
                c.add(l),
                n.setXYZ(f, o.x, o.y, o.z),
                n.setXYZ(p, s.x, s.y, s.z),
                n.setXYZ(m, c.x, c.y, c.z);
            }
          else
            for (let e = 0, o = t.count; e < o; e += 3)
              r.fromBufferAttribute(t, e + 0),
                i.fromBufferAttribute(t, e + 1),
                a.fromBufferAttribute(t, e + 2),
                l.subVectors(a, i),
                u.subVectors(r, i),
                l.cross(u),
                n.setXYZ(e + 0, l.x, l.y, l.z),
                n.setXYZ(e + 1, l.x, l.y, l.z),
                n.setXYZ(e + 2, l.x, l.y, l.z);
          this.normalizeNormals(), (n.needsUpdate = !0);
        }
      }
      normalizeNormals() {
        let e = this.attributes.normal;
        for (let t = 0, n = e.count; t < n; t++)
          da.fromBufferAttribute(e, t), da.normalize(), e.setXYZ(t, da.x, da.y, da.z);
      }
      toNonIndexed() {
        function t(e, t) {
          let n = e.array,
            r = e.itemSize,
            i = e.normalized,
            a = new n.constructor(t.length * r),
            o = 0,
            s = 0;
          for (let i = 0, c = t.length; i < c; i++) {
            o = e.isInterleavedBufferAttribute ? t[i] * e.data.stride + e.offset : t[i] * r;
            for (let e = 0; e < r; e++) a[s++] = n[o++];
          }
          return new J(a, r, i);
        }
        if (this.index === null)
          return O(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`), this;
        let n = new e(),
          r = this.index.array,
          i = this.attributes;
        for (let e in i) {
          let a = t(i[e], r);
          n.setAttribute(e, a);
        }
        let a = this.morphAttributes;
        for (let e in a) {
          let i = [],
            o = a[e];
          for (let e = 0, n = o.length; e < n; e++) {
            let n = t(o[e], r);
            i.push(n);
          }
          n.morphAttributes[e] = i;
        }
        n.morphTargetsRelative = this.morphTargetsRelative;
        let o = this.groups;
        for (let e = 0, t = o.length; e < t; e++) {
          let t = o[e];
          n.addGroup(t.start, t.count, t.materialIndex);
        }
        return n;
      }
      toJSON() {
        let e = { metadata: { version: 4.7, type: `BufferGeometry`, generator: `BufferGeometry.toJSON` } };
        if (
          ((e.uuid = this.uuid),
          (e.type = this.parameters !== void 0 && this._transformed === !0 ? `BufferGeometry` : this.type),
          (e.name = this.name),
          Object.keys(this.userData).length > 0 && (e.userData = this.userData),
          this.parameters !== void 0 && this._transformed !== !0)
        ) {
          let t = this.parameters;
          for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
          return e;
        }
        e.data = { attributes: {} };
        let t = this.index;
        t !== null &&
          (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
        let n = this.attributes;
        for (let t in n) {
          let r = n[t];
          e.data.attributes[t] = r.toJSON(e.data);
        }
        let r = {},
          i = !1;
        for (let t in this.morphAttributes) {
          let n = this.morphAttributes[t],
            a = [];
          for (let t = 0, r = n.length; t < r; t++) {
            let r = n[t];
            a.push(r.toJSON(e.data));
          }
          a.length > 0 && ((r[t] = a), (i = !0));
        }
        i && ((e.data.morphAttributes = r), (e.data.morphTargetsRelative = this.morphTargetsRelative));
        let a = this.groups;
        a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
        let o = this.boundingSphere;
        return o !== null && (e.data.boundingSphere = o.toJSON()), e;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        (this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null);
        let t = {};
        this.name = e.name;
        let n = e.index;
        n !== null && this.setIndex(n.clone());
        let r = e.attributes;
        for (let e in r) {
          let n = r[e];
          this.setAttribute(e, n.clone(t));
        }
        let i = e.morphAttributes;
        for (let e in i) {
          let n = [],
            r = i[e];
          for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
          this.morphAttributes[e] = n;
        }
        this.morphTargetsRelative = e.morphTargetsRelative;
        let a = e.groups;
        for (let e = 0, t = a.length; e < t; e++) {
          let t = a[e];
          this.addGroup(t.start, t.count, t.materialIndex);
        }
        let o = e.boundingBox;
        o !== null && (this.boundingBox = o.clone());
        let s = e.boundingSphere;
        return (
          s !== null && (this.boundingSphere = s.clone()),
          (this.drawRange.start = e.drawRange.start),
          (this.drawRange.count = e.drawRange.count),
          (this.userData = e.userData),
          (this._transformed = e._transformed),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: `dispose` });
      }
    },
    ha = class {
      constructor(e, t) {
        (this.isInterleavedBuffer = !0),
          (this.array = e),
          (this.stride = t),
          (this.count = e === void 0 ? 0 : e.length / t),
          (this.usage = b),
          (this.updateRanges = []),
          (this.version = 0),
          (this.uuid = I());
      }
      onUploadCallback() {}
      set needsUpdate(e) {
        e === !0 && this.version++;
      }
      setUsage(e) {
        return (this.usage = e), this;
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(e) {
        return (
          (this.array = new e.array.constructor(e.array)),
          (this.count = e.count),
          (this.stride = e.stride),
          (this.usage = e.usage),
          this
        );
      }
      copyAt(e, t, n) {
        (e *= this.stride), (n *= t.stride);
        for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
        return this;
      }
      set(e, t = 0) {
        return this.array.set(e, t), this;
      }
      clone(e) {
        e.arrayBuffers === void 0 && (e.arrayBuffers = {});
        let t = ga(this.array);
        e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
        let n = new this.array.constructor(e.arrayBuffers[t]),
          r = new this.constructor(n, this.stride);
        return r.setUsage(this.usage), r;
      }
      onUpload(e) {
        return (this.onUploadCallback = e), this;
      }
      toJSON(e) {
        e.arrayBuffers === void 0 && (e.arrayBuffers = {});
        let t = ga(this.array);
        e.arrayBuffers[t] === void 0 &&
          (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
        let n = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
        return (n.usage = this.usage), n;
      }
    };
  function ga(e) {
    return (
      e.buffer._uuid === void 0 && (e.buffer._uuid = I()),
      e.byteOffset === 0 && e.byteLength === e.buffer.byteLength
        ? e.buffer._uuid
        : e.buffer._uuid + `:` + e.byteOffset + `:` + e.byteLength
    );
  }
  let Y = /*@__PURE__*/ new B();
  var _a = class e {
    constructor(e, t, n, r = !1) {
      (this.isInterleavedBufferAttribute = !0),
        (this.name = ``),
        (this.data = e),
        (this.itemSize = t),
        (this.offset = n),
        (this.normalized = r),
        (this._normalizationScale = e === void 0 ? void 0 : ne(e.array));
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.data.count; t < n; t++)
        Y.fromBufferAttribute(this, t), Y.applyMatrix4(e), this.setXYZ(t, Y.x, Y.y, Y.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++)
        Y.fromBufferAttribute(this, t), Y.applyNormalMatrix(e), this.setXYZ(t, Y.x, Y.y, Y.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++)
        Y.fromBufferAttribute(this, t), Y.transformDirection(e), this.setXYZ(t, Y.x, Y.y, Y.z);
      return this;
    }
    getComponent(e, t) {
      let n = this.array[e * this.data.stride + this.offset + t];
      return this.normalized && (n = this._denormalize(n)), n;
    }
    setComponent(e, t, n) {
      return (
        this.normalized && (n = this._normalize(n)),
        (this.data.array[e * this.data.stride + this.offset + t] = n),
        this
      );
    }
    setX(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset] = t),
        this
      );
    }
    setY(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 1] = t),
        this
      );
    }
    setZ(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 2] = t),
        this
      );
    }
    setW(e, t) {
      return (
        this.normalized && (t = this._normalize(t)),
        (this.data.array[e * this.data.stride + this.offset + 3] = t),
        this
      );
    }
    getX(e) {
      let t = this.data.array[e * this.data.stride + this.offset];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    getY(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 1];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    getZ(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 2];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    getW(e) {
      let t = this.data.array[e * this.data.stride + this.offset + 3];
      return this.normalized && (t = this._denormalize(t)), t;
    }
    setXY(e, t, n) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        this
      );
    }
    setXYZ(e, t, n, r) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized && ((t = this._normalize(t)), (n = this._normalize(n)), (r = this._normalize(r))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        (this.data.array[e + 2] = r),
        this
      );
    }
    setXYZW(e, t, n, r, i) {
      return (
        (e = e * this.data.stride + this.offset),
        this.normalized &&
          ((t = this._normalize(t)),
          (n = this._normalize(n)),
          (r = this._normalize(r)),
          (i = this._normalize(i))),
        (this.data.array[e + 0] = t),
        (this.data.array[e + 1] = n),
        (this.data.array[e + 2] = r),
        (this.data.array[e + 3] = i),
        this
      );
    }
    clone(t) {
      if (t === void 0) {
        E(
          `InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`,
        );
        let e = [];
        for (let t = 0; t < this.count; t++) {
          let n = t * this.data.stride + this.offset;
          for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
        }
        return new J(new this.array.constructor(e), this.itemSize, this.normalized);
      }
      return (
        t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
        t.interleavedBuffers[this.data.uuid] === void 0 &&
          (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
        new e(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
      );
    }
    toJSON(e) {
      if (e === void 0) {
        E(
          `InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`,
        );
        let e = [];
        for (let t = 0; t < this.count; t++) {
          let n = t * this.data.stride + this.offset;
          for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: e,
          normalized: this.normalized,
        };
      }
      return (
        e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}),
        e.interleavedBuffers[this.data.uuid] === void 0 &&
          (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
        {
          isInterleavedBufferAttribute: !0,
          itemSize: this.itemSize,
          data: this.data.uuid,
          offset: this.offset,
          normalized: this.normalized,
        }
      );
    }
    _denormalize(e) {
      let t = this._normalizationScale;
      return t === void 0 ? re(e, this.data.array) : Math.max(e / t, -1);
    }
    _normalize(e) {
      let t = this._normalizationScale;
      return t === void 0 ? ie(e, this.data.array) : Math.round(e * t);
    }
  };
  let eo = /*@__PURE__*/ new B(),
    to = /*@__PURE__*/ new B(),
    no = /*@__PURE__*/ new ce();
  var ro = class {
    constructor(e = new B(1, 0, 0), t = 0) {
      (this.isPlane = !0), (this.normal = e), (this.constant = t);
    }
    set(e, t) {
      return this.normal.copy(e), (this.constant = t), this;
    }
    setComponents(e, t, n, r) {
      return this.normal.set(e, t, n), (this.constant = r), this;
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return this.normal.copy(e), (this.constant = -t.dot(this.normal)), this;
    }
    setFromCoplanarPoints(e, t, n) {
      let r = eo.subVectors(n, t).cross(to.subVectors(e, t)).normalize();
      return this.setFromNormalAndCoplanarPoint(r, e), this;
    }
    copy(e) {
      return this.normal.copy(e.normal), (this.constant = e.constant), this;
    }
    normalize() {
      let e = 1 / this.normal.length();
      return this.normal.multiplyScalar(e), (this.constant *= e), this;
    }
    negate() {
      return (this.constant *= -1), this.normal.negate(), this;
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
    }
    intersectLine(e, t, n = !0) {
      let r = e.delta(eo),
        i = this.normal.dot(r);
      if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      let a = -(e.start.dot(this.normal) + this.constant) / i;
      return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
    }
    intersectsLine(e) {
      let t = this.distanceToPoint(e.start),
        n = this.distanceToPoint(e.end);
      return (t < 0 && n > 0) || (n < 0 && t > 0);
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      let n = t || no.getNormalMatrix(e),
        r = this.coplanarPoint(eo).applyMatrix4(e),
        i = this.normal.applyMatrix3(n).normalize();
      return (this.constant = -r.dot(i)), this;
    }
    translate(e) {
      return (this.constant -= e.dot(this.normal)), this;
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { normal: this.normal.toArray(), constant: this.constant };
    }
    fromJSON(e) {
      return this.normal.fromArray(e.normal), (this.constant = e.constant), this;
    }
  };
  let io = 0;
  var ao = class extends j {
    constructor() {
      super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, "id", { value: io++ }),
        (this.uuid = I()),
        (this.name = ``),
        (this.type = `Material`),
        (this.blending = 1),
        (this.side = 0),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = 204),
        (this.blendDst = 205),
        (this.blendEquation = 100),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new G(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = 3),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = 519),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = y),
        (this.stencilZFail = y),
        (this.stencilZPass = y),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.allowOverride = !0),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0);
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(e) {
      this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e);
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(e) {
      if (e !== void 0)
        for (let t in e) {
          let n = e[t];
          if (n === void 0) {
            O(`Material: parameter '${t}' has value of undefined.`);
            continue;
          }
          let r = this[t];
          r === void 0
            ? O(`Material: '${t}' is not a property of THREE.${this.type}.`)
            : r && r.isColor
              ? r.set(n)
              : (r && r.isVector2 && n && n.isVector2) ||
                  (r && r.isEuler && n && n.isEuler) ||
                  (r && r.isVector3 && n && n.isVector3)
                ? r.copy(n)
                : (this[t] = n);
        }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == `string`;
      t && (e = { textures: {}, images: {} });
      let n = { metadata: { version: 4.7, type: `Material`, generator: `Material.toJSON` } };
      (n.uuid = this.uuid),
        (n.type = this.type),
        (n.blending = this.blending),
        (n.side = this.side),
        (n.shadowSide = this.shadowSide),
        (n.vertexColors = this.vertexColors),
        (n.opacity = this.opacity),
        (n.transparent = this.transparent),
        (n.blendSrc = this.blendSrc),
        (n.blendDst = this.blendDst),
        (n.blendEquation = this.blendEquation),
        (n.blendSrcAlpha = this.blendSrcAlpha),
        (n.blendDstAlpha = this.blendDstAlpha),
        (n.blendEquationAlpha = this.blendEquationAlpha),
        (n.blendColor = this.blendColor.getHex()),
        (n.blendAlpha = this.blendAlpha),
        (n.depthFunc = this.depthFunc),
        (n.depthTest = this.depthTest),
        (n.depthWrite = this.depthWrite),
        (n.colorWrite = this.colorWrite),
        (n.clipIntersection = this.clipIntersection),
        (n.clipShadows = this.clipShadows),
        (n.stencilWriteMask = this.stencilWriteMask),
        (n.stencilFunc = this.stencilFunc),
        (n.stencilRef = this.stencilRef),
        (n.stencilFuncMask = this.stencilFuncMask),
        (n.stencilFail = this.stencilFail),
        (n.stencilZFail = this.stencilZFail),
        (n.stencilZPass = this.stencilZPass),
        (n.stencilWrite = this.stencilWrite),
        (n.polygonOffset = this.polygonOffset),
        (n.polygonOffsetFactor = this.polygonOffsetFactor),
        (n.polygonOffsetUnits = this.polygonOffsetUnits),
        (n.dithering = this.dithering),
        (n.alphaTest = this.alphaTest),
        (n.alphaHash = this.alphaHash),
        (n.alphaToCoverage = this.alphaToCoverage),
        (n.premultipliedAlpha = this.premultipliedAlpha),
        (n.forceSinglePass = this.forceSinglePass),
        (n.allowOverride = this.allowOverride),
        (n.visible = this.visible),
        (n.toneMapped = this.toneMapped),
        (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
        this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity),
        this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
        this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
        this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness),
        this.diffuseRoughnessMap &&
          this.diffuseRoughnessMap.isTexture &&
          (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid),
        this.clearcoatMap &&
          this.clearcoatMap.isTexture &&
          (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
        this.clearcoatRoughnessMap &&
          this.clearcoatRoughnessMap.isTexture &&
          (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
          (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.sheenColorMap &&
          this.sheenColorMap.isTexture &&
          (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
        this.sheenRoughnessMap &&
          this.sheenRoughnessMap.isTexture &&
          (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessMinimum !== void 0 &&
          (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum),
        this.iridescenceThicknessMaximum !== void 0 &&
          (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum),
        this.iridescenceMap &&
          this.iridescenceMap.isTexture &&
          (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap &&
          this.anisotropyMap.isTexture &&
          (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
        this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid),
        this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid),
        this.lightMap &&
          this.lightMap.isTexture &&
          ((n.lightMap = this.lightMap.toJSON(e).uuid), (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap &&
          this.aoMap.isTexture &&
          ((n.aoMap = this.aoMap.toJSON(e).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap &&
          this.bumpMap.isTexture &&
          ((n.bumpMap = this.bumpMap.toJSON(e).uuid), (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(e).uuid),
          (n.normalMapType = this.normalMapType),
          (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(e).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap &&
          this.roughnessMap.isTexture &&
          (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
        this.metalnessMap &&
          this.metalnessMap.isTexture &&
          (n.metalnessMap = this.metalnessMap.toJSON(e).uuid),
        this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
        this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid),
        this.specularIntensityMap &&
          this.specularIntensityMap.isTexture &&
          (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
        this.specularColorMap &&
          this.specularColorMap.isTexture &&
          (n.specularColorMap = this.specularColorMap.toJSON(e).uuid),
        this.envMap &&
          this.envMap.isTexture &&
          ((n.envMap = this.envMap.toJSON(e).uuid), this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
        this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap &&
          this.transmissionMap.isTexture &&
          (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap &&
          this.thicknessMap.isTexture &&
          (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
        this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
        Array.isArray(this.clippingPlanes) &&
          this.clippingPlanes.length > 0 &&
          (n.clippingPlanes = this.clippingPlanes.map((e) => e.toJSON())),
        this.rotation !== void 0 && (n.rotation = this.rotation),
        this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking),
        this.linewidth !== void 0 && (n.linewidth = this.linewidth),
        this.linecap !== void 0 && (n.linecap = this.linecap),
        this.linejoin !== void 0 && (n.linejoin = this.linejoin),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.wireframe !== void 0 && (n.wireframe = this.wireframe),
        this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading !== void 0 && (n.flatShading = this.flatShading),
        this.fog !== void 0 && (n.fog = this.fog),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData);
      function r(e) {
        let t = [];
        for (let n in e) {
          let r = e[n];
          delete r.metadata, t.push(r);
        }
        return t;
      }
      if (t) {
        let t = r(e.textures),
          i = r(e.images);
        t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
      }
      return n;
    }
    fromJSON(e, t) {
      if (
        (e.uuid !== void 0 && (this.uuid = e.uuid),
        e.name !== void 0 && (this.name = e.name),
        e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color),
        e.roughness !== void 0 && (this.roughness = e.roughness),
        e.metalness !== void 0 && (this.metalness = e.metalness),
        e.sheen !== void 0 && (this.sheen = e.sheen),
        e.sheenColor !== void 0 && (this.sheenColor = new G().setHex(e.sheenColor)),
        e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness),
        e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive),
        e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular),
        e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity),
        e.specularColor !== void 0 &&
          this.specularColor !== void 0 &&
          this.specularColor.setHex(e.specularColor),
        e.shininess !== void 0 && (this.shininess = e.shininess),
        e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat),
        e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness),
        e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness),
        e.dispersion !== void 0 && (this.dispersion = e.dispersion),
        e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity),
        e.iridescence !== void 0 && (this.iridescence = e.iridescence),
        e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR),
        e.iridescenceThicknessMinimum !== void 0 &&
          (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
        e.iridescenceThicknessMaximum !== void 0 &&
          (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
        e.iridescenceThicknessRange !== void 0 &&
          ((this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0]),
          (this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1])),
        e.transmission !== void 0 && (this.transmission = e.transmission),
        e.thickness !== void 0 && (this.thickness = e.thickness),
        e.attenuationDistance !== void 0 &&
          (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance),
        e.attenuationColor !== void 0 &&
          this.attenuationColor !== void 0 &&
          this.attenuationColor.setHex(e.attenuationColor),
        e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy),
        e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation),
        e.fog !== void 0 && (this.fog = e.fog),
        e.flatShading !== void 0 && (this.flatShading = e.flatShading),
        e.blending !== void 0 && (this.blending = e.blending),
        e.combine !== void 0 && (this.combine = e.combine),
        e.side !== void 0 && (this.side = e.side),
        e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide),
        e.opacity !== void 0 && (this.opacity = e.opacity),
        e.transparent !== void 0 && (this.transparent = e.transparent),
        e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest),
        e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash),
        e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc),
        e.depthTest !== void 0 && (this.depthTest = e.depthTest),
        e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite),
        e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite),
        e.clippingPlanes !== void 0 &&
          (this.clippingPlanes = e.clippingPlanes.map((e) => new ro().fromJSON(e))),
        e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection),
        e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows),
        e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking),
        e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc),
        e.blendDst !== void 0 && (this.blendDst = e.blendDst),
        e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation),
        e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha),
        e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha),
        e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha),
        e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor),
        e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha),
        e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask),
        e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc),
        e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef),
        e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask),
        e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail),
        e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail),
        e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass),
        e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite),
        e.wireframe !== void 0 && (this.wireframe = e.wireframe),
        e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth),
        e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap),
        e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin),
        e.rotation !== void 0 && (this.rotation = e.rotation),
        e.linewidth !== void 0 && (this.linewidth = e.linewidth),
        e.linecap !== void 0 && (this.linecap = e.linecap),
        e.linejoin !== void 0 && (this.linejoin = e.linejoin),
        e.dashSize !== void 0 && (this.dashSize = e.dashSize),
        e.gapSize !== void 0 && (this.gapSize = e.gapSize),
        e.scale !== void 0 && (this.scale = e.scale),
        e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset),
        e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor),
        e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits),
        e.dithering !== void 0 && (this.dithering = e.dithering),
        e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage),
        e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha),
        e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass),
        e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride),
        e.visible !== void 0 && (this.visible = e.visible),
        e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped),
        e.userData !== void 0 && (this.userData = e.userData),
        e.vertexColors !== void 0 &&
          (this.vertexColors = typeof e.vertexColors == `number` ? e.vertexColors > 0 : e.vertexColors),
        e.size !== void 0 && (this.size = e.size),
        e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation),
        e.map !== void 0 && (this.map = t[e.map] || null),
        e.matcap !== void 0 && (this.matcap = t[e.matcap] || null),
        e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null),
        e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null),
        e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale),
        e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null),
        e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType),
        e.normalScale !== void 0)
      ) {
        let t = e.normalScale;
        Array.isArray(t) === !1 && (t = [t, t]), (this.normalScale = new R().fromArray(t));
      }
      return (
        e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null),
        e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale),
        e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias),
        e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null),
        e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null),
        e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null),
        e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity),
        e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null),
        e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null),
        e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null),
        e.envMap !== void 0 && (this.envMap = t[e.envMap] || null),
        e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation),
        e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity),
        e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity),
        e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio),
        e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null),
        e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity),
        e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null),
        e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity),
        e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null),
        e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null),
        e.clearcoatRoughnessMap !== void 0 &&
          (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null),
        e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null),
        e.clearcoatNormalScale !== void 0 &&
          (this.clearcoatNormalScale = new R().fromArray(e.clearcoatNormalScale)),
        e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null),
        e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null),
        e.iridescenceThicknessMap !== void 0 &&
          (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null),
        e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null),
        e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null),
        e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null),
        e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null),
        e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      (this.name = e.name),
        (this.blending = e.blending),
        (this.side = e.side),
        (this.vertexColors = e.vertexColors),
        (this.opacity = e.opacity),
        (this.transparent = e.transparent),
        (this.blendSrc = e.blendSrc),
        (this.blendDst = e.blendDst),
        (this.blendEquation = e.blendEquation),
        (this.blendSrcAlpha = e.blendSrcAlpha),
        (this.blendDstAlpha = e.blendDstAlpha),
        (this.blendEquationAlpha = e.blendEquationAlpha),
        this.blendColor.copy(e.blendColor),
        (this.blendAlpha = e.blendAlpha),
        (this.depthFunc = e.depthFunc),
        (this.depthTest = e.depthTest),
        (this.depthWrite = e.depthWrite),
        (this.stencilWriteMask = e.stencilWriteMask),
        (this.stencilFunc = e.stencilFunc),
        (this.stencilRef = e.stencilRef),
        (this.stencilFuncMask = e.stencilFuncMask),
        (this.stencilFail = e.stencilFail),
        (this.stencilZFail = e.stencilZFail),
        (this.stencilZPass = e.stencilZPass),
        (this.stencilWrite = e.stencilWrite);
      let t = e.clippingPlanes,
        n = null;
      if (t !== null) {
        let e = t.length;
        n = Array(e);
        for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = e.clipIntersection),
        (this.clipShadows = e.clipShadows),
        (this.shadowSide = e.shadowSide),
        (this.colorWrite = e.colorWrite),
        (this.precision = e.precision),
        (this.polygonOffset = e.polygonOffset),
        (this.polygonOffsetFactor = e.polygonOffsetFactor),
        (this.polygonOffsetUnits = e.polygonOffsetUnits),
        (this.dithering = e.dithering),
        (this.alphaTest = e.alphaTest),
        (this.alphaHash = e.alphaHash),
        (this.alphaToCoverage = e.alphaToCoverage),
        (this.premultipliedAlpha = e.premultipliedAlpha),
        (this.forceSinglePass = e.forceSinglePass),
        (this.allowOverride = e.allowOverride),
        (this.visible = e.visible),
        (this.toneMapped = e.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
  };
  let oo = /*@__PURE__*/ new B(),
    so = /*@__PURE__*/ new B(),
    co = /*@__PURE__*/ new B(),
    lo = /*@__PURE__*/ new B();
  var uo = class {
      constructor(e = new B(), t = new B(0, 0, -1)) {
        (this.origin = e), (this.direction = t);
      }
      set(e, t) {
        return this.origin.copy(e), this.direction.copy(t), this;
      }
      copy(e) {
        return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
      }
      at(e, t) {
        return t.copy(this.origin).addScaledVector(this.direction, e);
      }
      lookAt(e) {
        return this.direction.copy(e).sub(this.origin).normalize(), this;
      }
      recast(e) {
        return this.origin.copy(this.at(e, oo)), this;
      }
      closestPointToPoint(e, t) {
        t.subVectors(e, this.origin);
        let n = t.dot(this.direction);
        return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(e) {
        return Math.sqrt(this.distanceSqToPoint(e));
      }
      distanceSqToPoint(e) {
        let t = oo.subVectors(e, this.origin).dot(this.direction);
        return t < 0
          ? this.origin.distanceToSquared(e)
          : (oo.copy(this.origin).addScaledVector(this.direction, t), oo.distanceToSquared(e));
      }
      distanceSqToSegment(e, t, n, r) {
        so.copy(e).add(t).multiplyScalar(0.5), co.copy(t).sub(e).normalize(), lo.copy(this.origin).sub(so);
        let i = e.distanceTo(t) * 0.5,
          a = -this.direction.dot(co),
          o = lo.dot(this.direction),
          s = -lo.dot(co),
          c = lo.lengthSq(),
          l = Math.abs(1 - a * a),
          u,
          d,
          f,
          p;
        if (l > 0) {
          if (((u = a * s - o), (d = a * o - s), (p = i * l), u >= 0)) {
            if (d >= -p) {
              if (d <= p) {
                let e = 1 / l;
                (u *= e), (d *= e), (f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c);
              } else (d = i), (u = Math.max(0, -(a * d + o))), (f = -u * u + d * (d + 2 * s) + c);
            } else (d = -i), (u = Math.max(0, -(a * d + o))), (f = -u * u + d * (d + 2 * s) + c);
          } else
            d <= -p
              ? ((u = Math.max(0, -(-a * i + o))),
                (d = u > 0 ? -i : Math.min(Math.max(-i, -s), i)),
                (f = -u * u + d * (d + 2 * s) + c))
              : d <= p
                ? ((u = 0), (d = Math.min(Math.max(-i, -s), i)), (f = d * (d + 2 * s) + c))
                : ((u = Math.max(0, -(a * i + o))),
                  (d = u > 0 ? i : Math.min(Math.max(-i, -s), i)),
                  (f = -u * u + d * (d + 2 * s) + c));
        } else (d = a > 0 ? -i : i), (u = Math.max(0, -(a * d + o))), (f = -u * u + d * (d + 2 * s) + c);
        return (
          n && n.copy(this.origin).addScaledVector(this.direction, u),
          r && r.copy(so).addScaledVector(co, d),
          f
        );
      }
      intersectSphere(e, t) {
        if (e.radius < 0) return null;
        oo.subVectors(e.center, this.origin);
        let n = oo.dot(this.direction),
          r = oo.dot(oo) - n * n,
          i = e.radius * e.radius;
        if (r > i) return null;
        let a = Math.sqrt(i - r),
          o = n - a,
          s = n + a;
        return s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
      }
      intersectsSphere(e) {
        return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
      }
      distanceToPlane(e) {
        let t = e.normal.dot(this.direction);
        if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(e.normal) + e.constant) / t;
        return n >= 0 ? n : null;
      }
      intersectPlane(e, t) {
        let n = this.distanceToPlane(e);
        return n === null ? null : this.at(n, t);
      }
      intersectsPlane(e) {
        let t = e.distanceToPoint(this.origin);
        return t === 0 || e.normal.dot(this.direction) * t < 0;
      }
      intersectBox(e, t) {
        let n,
          r,
          i,
          a,
          o,
          s,
          c = 1 / this.direction.x,
          l = 1 / this.direction.y,
          u = 1 / this.direction.z,
          d = this.origin;
        return (
          c >= 0
            ? ((n = (e.min.x - d.x) * c), (r = (e.max.x - d.x) * c))
            : ((n = (e.max.x - d.x) * c), (r = (e.min.x - d.x) * c)),
          l >= 0
            ? ((i = (e.min.y - d.y) * l), (a = (e.max.y - d.y) * l))
            : ((i = (e.max.y - d.y) * l), (a = (e.min.y - d.y) * l)),
          n > a ||
          i > r ||
          ((i > n || isNaN(n)) && (n = i),
          (a < r || isNaN(r)) && (r = a),
          u >= 0
            ? ((o = (e.min.z - d.z) * u), (s = (e.max.z - d.z) * u))
            : ((o = (e.max.z - d.z) * u), (s = (e.min.z - d.z) * u)),
          n > s || o > r) ||
          ((o > n || n !== n) && (n = o), (s < r || r !== r) && (r = s), r < 0)
            ? null
            : this.at(n >= 0 ? n : r, t)
        );
      }
      intersectsBox(e) {
        return this.intersectBox(e, oo) !== null;
      }
      intersectTriangle(e, t, n, r, i) {
        let a = this.origin,
          o = this.direction,
          s = o.x,
          c = o.y,
          l = o.z,
          u = e.x - a.x,
          d = e.y - a.y,
          f = e.z - a.z,
          p = t.x - a.x,
          m = t.y - a.y,
          h = t.z - a.z,
          g = n.x - a.x,
          _ = n.y - a.y,
          v = n.z - a.z,
          y = Math.abs(s),
          b = Math.abs(c),
          x = Math.abs(l),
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
          M,
          N;
        if (
          (y >= b && y >= x
            ? ((w = s),
              (D = u),
              (A = p),
              (N = g),
              s >= 0
                ? ((S = c), (C = l), (T = d), (E = f), (O = m), (k = h), (j = _), (M = v))
                : ((S = l), (C = c), (T = f), (E = d), (O = h), (k = m), (j = v), (M = _)))
            : b >= x
              ? ((w = c),
                (D = d),
                (A = m),
                (N = _),
                c >= 0
                  ? ((S = l), (C = s), (T = f), (E = u), (O = h), (k = p), (j = v), (M = g))
                  : ((S = s), (C = l), (T = u), (E = f), (O = p), (k = h), (j = g), (M = v)))
              : ((w = l),
                (D = f),
                (A = h),
                (N = v),
                l >= 0
                  ? ((S = s), (C = c), (T = u), (E = d), (O = p), (k = m), (j = g), (M = _))
                  : ((S = c), (C = s), (T = d), (E = u), (O = m), (k = p), (j = _), (M = g))),
          w === 0)
        )
          return null;
        let P = S / w,
          F = C / w,
          I = 1 / w,
          L = T - P * D,
          ee = E - F * D,
          te = O - P * A,
          ne = k - F * A,
          re = j - P * N,
          ie = M - F * N,
          ae = re * ne - ie * te,
          R = L * ie - ee * re,
          z = te * ee - ne * L;
        if (r) {
          if (ae < 0 || R < 0 || z < 0) return null;
        } else if ((ae < 0 || R < 0 || z < 0) && (ae > 0 || R > 0 || z > 0)) return null;
        let B = ae + R + z;
        if (B === 0) return null;
        let oe = I * (ae * D + R * A + z * N);
        return (B > 0 ? oe < 0 : oe > 0) ? null : this.at(oe / B, i);
      }
      applyMatrix4(e) {
        return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
      }
      equals(e) {
        return e.origin.equals(this.origin) && e.direction.equals(this.direction);
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    fo = class extends ao {
      constructor(e) {
        super(),
          (this.isMeshBasicMaterial = !0),
          (this.type = `MeshBasicMaterial`),
          (this.color = new G(0xffffff)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new pt()),
          (this.combine = 0),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = `round`),
          (this.wireframeLinejoin = `round`),
          (this.fog = !0),
          this.setValues(e);
      }
      copy(e) {
        return (
          super.copy(e),
          this.color.copy(e.color),
          (this.map = e.map),
          (this.lightMap = e.lightMap),
          (this.lightMapIntensity = e.lightMapIntensity),
          (this.aoMap = e.aoMap),
          (this.aoMapIntensity = e.aoMapIntensity),
          (this.specularMap = e.specularMap),
          (this.alphaMap = e.alphaMap),
          (this.envMap = e.envMap),
          this.envMapRotation.copy(e.envMapRotation),
          (this.combine = e.combine),
          (this.reflectivity = e.reflectivity),
          (this.refractionRatio = e.refractionRatio),
          (this.wireframe = e.wireframe),
          (this.wireframeLinewidth = e.wireframeLinewidth),
          (this.wireframeLinecap = e.wireframeLinecap),
          (this.wireframeLinejoin = e.wireframeLinejoin),
          (this.fog = e.fog),
          this
        );
      }
    };
  let po = /*@__PURE__*/ new H(),
    mo = /*@__PURE__*/ new uo(),
    ho = /*@__PURE__*/ new ia(),
    go = /*@__PURE__*/ new B(),
    _o = /*@__PURE__*/ new B(),
    es = /*@__PURE__*/ new B(),
    ts = /*@__PURE__*/ new B(),
    ns = /*@__PURE__*/ new B(),
    rs = /*@__PURE__*/ new B(),
    is = /*@__PURE__*/ new B(),
    as = /*@__PURE__*/ new R(),
    os = /*@__PURE__*/ new R(),
    ss = /*@__PURE__*/ new R(),
    cs = /*@__PURE__*/ new it(),
    ls = /*@__PURE__*/ new it(),
    us = /*@__PURE__*/ new B(),
    ds = /*@__PURE__*/ new B();
  var fs = class extends W {
    constructor(e = new ma(), t = new fo()) {
      super(),
        (this.isMesh = !0),
        (this.type = `Mesh`),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        (this.count = 1),
        this.updateMorphTargets();
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.morphTargetInfluences =
          e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice()),
        (this.morphTargetDictionary =
          e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary)),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        (this.count = e.count),
        this
      );
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        t = Object.keys(e);
      if (t.length > 0) {
        let n = e[t[0]];
        if (n !== void 0) {
          (this.morphTargetInfluences = []), (this.morphTargetDictionary = {});
          for (let e = 0, t = n.length; e < t; e++) {
            let t = n[e].name || String(e);
            this.morphTargetInfluences.push(0), (this.morphTargetDictionary[t] = e);
          }
        }
      }
    }
    getVertexPosition(e, t) {
      return this.getVertexAttribute(`position`, e, t);
    }
    getVertexAttribute(e, t, n) {
      let r = this.geometry,
        i = r.attributes[e],
        a = r.morphAttributes[e],
        o = r.morphTargetsRelative;
      n.fromBufferAttribute(i, t);
      let s = this.morphTargetInfluences;
      if (a && s) {
        ls.setScalar(0);
        for (let e = 0, r = a.length; e < r; e++) {
          let r = s[e];
          r !== 0 &&
            (cs.fromBufferAttribute(a[e], t),
            o ? ls.addScaledVector(cs, r) : ls.addScaledVector(cs.sub(n), r));
        }
        n.add(ls);
      }
      return n;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        r = this.material,
        i = this.matrixWorld;
      r !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        ho.copy(n.boundingSphere),
        ho.applyMatrix4(i),
        mo.copy(e.ray).recast(e.near),
        (ho.containsPoint(mo.origin) === !1 &&
          (mo.intersectSphere(ho, go) === null || mo.origin.distanceToSquared(go) > (e.far - e.near) ** 2)) ||
          (po.copy(i).invert(),
          mo.copy(e.ray).applyMatrix4(po),
          (n.boundingBox === null || mo.intersectsBox(n.boundingBox) !== !1) &&
            this._computeIntersections(e, t, mo)));
    }
    _computeIntersections(e, t, n) {
      let r,
        i = this.geometry,
        a = this.material,
        o = i.index,
        s = i.attributes.position,
        c = i.attributes.uv,
        l = i.attributes.uv1,
        u = i.attributes.normal,
        d = i.groups,
        f = i.drawRange;
      if (o !== null) {
        if (Array.isArray(a))
          for (let i = 0, s = d.length; i < s; i++) {
            let s = d[i],
              p = a[s.materialIndex],
              m = Math.max(s.start, f.start),
              h = Math.min(o.count, Math.min(s.start + s.count, f.start + f.count));
            for (let i = m, a = h; i < a; i += 3) {
              let a = o.getX(i),
                d = o.getX(i + 1),
                f = o.getX(i + 2);
              (r = ms(this, p, e, n, c, l, u, a, d, f)) &&
                ((r.faceIndex = Math.floor(i / 3)), (r.face.materialIndex = s.materialIndex), t.push(r));
            }
          }
        else {
          let i = Math.max(0, f.start),
            s = Math.min(o.count, f.start + f.count);
          for (let d = i, f = s; d < f; d += 3) {
            let i = o.getX(d),
              s = o.getX(d + 1),
              f = o.getX(d + 2);
            (r = ms(this, a, e, n, c, l, u, i, s, f)) && ((r.faceIndex = Math.floor(d / 3)), t.push(r));
          }
        }
      } else if (s !== void 0) {
        if (Array.isArray(a))
          for (let i = 0, o = d.length; i < o; i++) {
            let o = d[i],
              p = a[o.materialIndex],
              m = Math.max(o.start, f.start),
              h = Math.min(s.count, Math.min(o.start + o.count, f.start + f.count));
            for (let i = m, a = h; i < a; i += 3) {
              let a = i,
                s = i + 1,
                d = i + 2;
              (r = ms(this, p, e, n, c, l, u, a, s, d)) &&
                ((r.faceIndex = Math.floor(i / 3)), (r.face.materialIndex = o.materialIndex), t.push(r));
            }
          }
        else {
          let i = Math.max(0, f.start),
            o = Math.min(s.count, f.start + f.count);
          for (let s = i, d = o; s < d; s += 3) {
            let i = s,
              o = s + 1,
              d = s + 2;
            (r = ms(this, a, e, n, c, l, u, i, o, d)) && ((r.faceIndex = Math.floor(s / 3)), t.push(r));
          }
        }
      }
    }
  };
  function ps(e, t, n, r, i, a, o, s) {
    if (
      (t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side === 0, s)) ===
      null
    )
      return null;
    ds.copy(s), ds.applyMatrix4(e.matrixWorld);
    let c = n.ray.origin.distanceTo(ds);
    return c < n.near || c > n.far ? null : { distance: c, point: ds.clone(), object: e };
  }
  function ms(e, t, n, r, i, a, o, s, c, l) {
    e.getVertexAttribute(`position`, s, _o),
      e.getVertexAttribute(`position`, c, es),
      e.getVertexAttribute(`position`, l, ts);
    let u = ps(e, t, n, r, _o, es, ts, us);
    if (u) {
      let t = new B();
      hr.getBarycoord(us, _o, es, ts, t),
        i &&
          (e.getVertexAttribute(`uv`, s, as),
          e.getVertexAttribute(`uv`, c, os),
          e.getVertexAttribute(`uv`, l, ss),
          (u.uv = new R().addScaledVector(as, t.x).addScaledVector(os, t.y).addScaledVector(ss, t.z))),
        a &&
          (e.getVertexAttribute(`uv1`, s, as),
          e.getVertexAttribute(`uv1`, c, os),
          e.getVertexAttribute(`uv1`, l, ss),
          (u.uv1 = new R().addScaledVector(as, t.x).addScaledVector(os, t.y).addScaledVector(ss, t.z))),
        o &&
          (e.getVertexAttribute(`normal`, s, ns),
          e.getVertexAttribute(`normal`, c, rs),
          e.getVertexAttribute(`normal`, l, is),
          (u.normal = new B().addScaledVector(ns, t.x).addScaledVector(rs, t.y).addScaledVector(is, t.z)),
          u.normal.dot(r.direction) > 0 && u.normal.multiplyScalar(-1));
      let n = { a: s, b: c, c: l, normal: new B(), materialIndex: 0 };
      hr.getNormal(_o, es, ts, n.normal), (u.face = n), (u.barycoord = t);
    }
    return u;
  }
  let hs = /*@__PURE__*/ new it(),
    gs = /*@__PURE__*/ new it(),
    _s = /*@__PURE__*/ new it(),
    ec = /*@__PURE__*/ new it(),
    tc = /*@__PURE__*/ new it(),
    nc = /*@__PURE__*/ new B(),
    rc = /*@__PURE__*/ new ia(),
    ic = /*@__PURE__*/ new H(),
    ac = /*@__PURE__*/ new uo();
  var oc = class extends fs {
      constructor(e, t) {
        super(e, t),
          (this.isSkinnedMesh = !0),
          (this.type = `SkinnedMesh`),
          (this.bindMode = `attached`),
          (this.bindMatrix = new H()),
          (this.bindMatrixInverse = new H()),
          (this.boundingBox = null),
          (this.boundingSphere = null);
      }
      computeBoundingBox() {
        let e = this.geometry;
        this.boundingBox === null && (this.boundingBox = new gr()), this.boundingBox.makeEmpty();
        let t = e.getAttribute(`position`);
        for (let e = 0; e < t.count; e++) this.getVertexPosition(e, nc), this.boundingBox.expandByPoint(nc);
      }
      computeBoundingSphere() {
        let e = this.geometry;
        this.boundingSphere === null && (this.boundingSphere = new ia()), this.boundingSphere.makeEmpty();
        let t = e.getAttribute(`position`);
        for (let e = 0; e < t.count; e++)
          this.getVertexPosition(e, nc), this.boundingSphere.expandByPoint(nc);
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.bindMode = e.bindMode),
          this.bindMatrix.copy(e.bindMatrix),
          this.bindMatrixInverse.copy(e.bindMatrixInverse),
          (this.skeleton = e.skeleton),
          (this.boundingBox = e.boundingBox === null ? null : e.boundingBox.clone()),
          (this.boundingSphere = e.boundingSphere === null ? null : e.boundingSphere.clone()),
          this
        );
      }
      raycast(e, t) {
        let n = this.material,
          r = this.matrixWorld;
        n !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          rc.copy(this.boundingSphere),
          rc.applyMatrix4(r),
          e.ray.intersectsSphere(rc) !== !1 &&
            (ic.copy(r).invert(),
            ac.copy(e.ray).applyMatrix4(ic),
            this.boundingBox === null || ac.intersectsBox(this.boundingBox) !== !1) &&
            this._computeIntersections(e, t, ac));
      }
      getVertexAttribute(e, t, n) {
        return (
          super.getVertexAttribute(e, t, n),
          e === `position`
            ? this.applyBoneTransform(t, n)
            : (e === `normal` || e === `tangent`) &&
              (tc.set(n.x, n.y, n.z, 0),
              this.applyBoneTransform(t, tc),
              (n.x = tc.x),
              (n.y = tc.y),
              (n.z = tc.z)),
          n
        );
      }
      bind(e, t) {
        (this.skeleton = e),
          t === void 0 &&
            (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), (t = this.matrixWorld)),
          this.bindMatrix.copy(t),
          this.bindMatrixInverse.copy(t).invert();
      }
      pose() {
        this.skeleton.pose();
      }
      normalizeSkinWeights() {
        let e = new it(),
          t = this.geometry.attributes.skinWeight;
        for (let n = 0, r = t.count; n < r; n++) {
          e.fromBufferAttribute(t, n);
          let r = 1 / e.manhattanLength();
          r === 1 / 0 ? e.set(1, 0, 0, 0) : e.multiplyScalar(r), t.setXYZW(n, e.x, e.y, e.z, e.w);
        }
      }
      updateMatrixWorld(e) {
        super.updateMatrixWorld(e),
          this.bindMode === `attached`
            ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
            : this.bindMode === `detached`
              ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
              : O(`SkinnedMesh: Unrecognized bindMode: ` + this.bindMode);
      }
      applyBoneTransform(e, t) {
        let n = this.skeleton,
          r = this.geometry;
        gs.fromBufferAttribute(r.attributes.skinIndex, e),
          _s.fromBufferAttribute(r.attributes.skinWeight, e),
          t.isVector4 ? (hs.copy(t), t.set(0, 0, 0, 0)) : (hs.set(t.x, t.y, t.z, 1), t.set(0, 0, 0)),
          hs.applyMatrix4(this.bindMatrix);
        for (let e = 0; e < 4; e++) {
          let r = _s.getComponent(e);
          if (r !== 0) {
            let i = gs.getComponent(e);
            ec.copy(hs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),
              t.addScaledVector(ec, r);
          }
        }
        return t.isVector4 && (t.w = hs.w), t.applyMatrix4(this.bindMatrixInverse);
      }
    },
    sc = class extends W {
      constructor() {
        super(), (this.isBone = !0), (this.type = `Bone`);
      }
    },
    cc = class extends rt {
      constructor(e = null, t = 1, n = 1, i, a, o, s, c, l = r, u = r, d, f) {
        super(null, o, s, c, l, u, i, a, d, f),
          (this.isDataTexture = !0),
          (this.image = { data: e, width: t, height: n }),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1);
      }
    };
  let lc = /*@__PURE__*/ new H(),
    uc = /*@__PURE__*/ new H();
  var dc = class e {
      constructor(e = [], t = []) {
        (this.uuid = I()),
          (this.bones = e.slice(0)),
          (this.boneInverses = t),
          (this.boneMatrices = null),
          (this.previousBoneMatrices = null),
          (this.boneTexture = null),
          (this.previousBoneTexture = null),
          this.init();
      }
      init() {
        let e = this.bones,
          t = this.boneInverses;
        if (((this.boneMatrices = new Float32Array(e.length * 16)), t.length === 0)) this.calculateInverses();
        else if (e.length !== t.length) {
          O(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),
            (this.boneInverses = []);
          for (let e = 0, t = this.bones.length; e < t; e++) this.boneInverses.push(new H());
        }
      }
      calculateInverses() {
        this.boneInverses.length = 0;
        for (let e = 0, t = this.bones.length; e < t; e++) {
          let t = new H();
          this.bones[e] && t.copy(this.bones[e].matrixWorld).invert(), this.boneInverses.push(t);
        }
      }
      pose() {
        for (let e = 0, t = this.bones.length; e < t; e++) {
          let t = this.bones[e];
          t && t.matrixWorld.copy(this.boneInverses[e]).invert();
        }
        for (let e = 0, t = this.bones.length; e < t; e++) {
          let t = this.bones[e];
          t &&
            (t.parent && t.parent.isBone
              ? (t.matrix.copy(t.parent.matrixWorld).invert(), t.matrix.multiply(t.matrixWorld))
              : t.matrix.copy(t.matrixWorld),
            t.matrix.decompose(t.position, t.quaternion, t.scale));
        }
      }
      update() {
        let e = this.bones,
          t = this.boneInverses,
          n = this.boneMatrices,
          r = this.boneTexture;
        for (let r = 0, i = e.length; r < i; r++) {
          let i = e[r] ? e[r].matrixWorld : uc;
          lc.multiplyMatrices(i, t[r]), lc.toArray(n, r * 16);
        }
        r !== null && (r.needsUpdate = !0);
      }
      clone() {
        return new e(this.bones, this.boneInverses);
      }
      computeBoneTexture() {
        let e = Math.sqrt(this.bones.length * 4);
        (e = Math.ceil(e / 4) * 4), (e = Math.max(e, 4));
        let t = new Float32Array(e * e * 4);
        t.set(this.boneMatrices);
        let n = new cc(t, e, e, c, s);
        return (n.needsUpdate = !0), (this.boneMatrices = t), (this.boneTexture = n), this;
      }
      getBoneByName(e) {
        for (let t = 0, n = this.bones.length; t < n; t++) {
          let n = this.bones[t];
          if (n.name === e) return n;
        }
      }
      dispose() {
        this.boneTexture !== null && (this.boneTexture.dispose(), (this.boneTexture = null)),
          this.previousBoneTexture !== null &&
            (this.previousBoneTexture.dispose(), (this.previousBoneTexture = null));
      }
      fromJSON(e, t) {
        this.uuid = e.uuid;
        for (let n = 0, r = e.bones.length; n < r; n++) {
          let r = e.bones[n],
            i = t[r];
          i === void 0 && (O(`Skeleton: No bone found with UUID:`, r), (i = new sc())),
            this.bones.push(i),
            this.boneInverses.push(new H().fromArray(e.boneInverses[n]));
        }
        return this.init(), this;
      }
      toJSON() {
        let e = {
          metadata: { version: 4.7, type: `Skeleton`, generator: `Skeleton.toJSON` },
          bones: [],
          boneInverses: [],
        };
        e.uuid = this.uuid;
        let t = this.bones,
          n = this.boneInverses;
        for (let r = 0, i = t.length; r < i; r++) {
          let i = t[r];
          e.bones.push(i.uuid);
          let a = n[r];
          e.boneInverses.push(a.toArray());
        }
        return e;
      }
    },
    fc = class extends J {
      constructor(e, t, n, r = 1) {
        super(e, t, n), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = r);
      }
      copy(e) {
        return super.copy(e), (this.meshPerAttribute = e.meshPerAttribute), this;
      }
      toJSON() {
        let e = super.toJSON();
        return (e.meshPerAttribute = this.meshPerAttribute), (e.isInstancedBufferAttribute = !0), e;
      }
    };
  let pc = /*@__PURE__*/ new H(),
    mc = /*@__PURE__*/ new H(),
    hc = [],
    gc = /*@__PURE__*/ new gr(),
    _c = /*@__PURE__*/ new H(),
    el = /*@__PURE__*/ new fs(),
    tl = /*@__PURE__*/ new ia();
  var nl = class extends fs {
    constructor(e, t, n) {
      super(e, t),
        (this.isInstancedMesh = !0),
        (this.instanceMatrix = new fc(new Float32Array(n * 16), 16)),
        (this.instanceColor = null),
        (this.morphTexture = null),
        (this.previousMorphTexture = null),
        (this.count = n),
        (this.boundingBox = null),
        (this.boundingSphere = null);
      for (let e = 0; e < n; e++) this.setMatrixAt(e, _c);
    }
    computeBoundingBox() {
      let e = this.geometry,
        t = this.count;
      this.boundingBox === null && (this.boundingBox = new gr()),
        e.boundingBox === null && e.computeBoundingBox(),
        this.boundingBox.makeEmpty();
      for (let n = 0; n < t; n++)
        this.getMatrixAt(n, pc), gc.copy(e.boundingBox).applyMatrix4(pc), this.boundingBox.union(gc);
    }
    computeBoundingSphere() {
      let e = this.geometry,
        t = this.count;
      this.boundingSphere === null && (this.boundingSphere = new ia()),
        e.boundingSphere === null && e.computeBoundingSphere(),
        this.boundingSphere.makeEmpty();
      for (let n = 0; n < t; n++)
        this.getMatrixAt(n, pc), tl.copy(e.boundingSphere).applyMatrix4(pc), this.boundingSphere.union(tl);
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.instanceMatrix.copy(e.instanceMatrix),
        (this.morphTexture = e.morphTexture === null ? null : e.morphTexture.clone()),
        (this.instanceColor = e.instanceColor === null ? null : e.instanceColor.clone()),
        (this.count = e.count),
        (this.boundingBox = e.boundingBox === null ? null : e.boundingBox.clone()),
        (this.boundingSphere = e.boundingSphere === null ? null : e.boundingSphere.clone()),
        this
      );
    }
    getColorAt(e, t) {
      return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
    }
    getMatrixAt(e, t) {
      return t.fromArray(this.instanceMatrix.array, e * 16);
    }
    getMorphAt(e, t) {
      let n = t.morphTargetInfluences,
        r = this.morphTexture.source.data.data,
        i = e * (n.length + 1) + 1;
      for (let e = 0; e < n.length; e++) n[e] = r[i + e];
    }
    raycast(e, t) {
      let n = this.matrixWorld,
        r = this.count;
      if (
        ((el.geometry = this.geometry),
        (el.material = this.material),
        el.material !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          tl.copy(this.boundingSphere),
          tl.applyMatrix4(n),
          e.ray.intersectsSphere(tl) !== !1))
      )
        for (let i = 0; i < r; i++) {
          this.getMatrixAt(i, pc), mc.multiplyMatrices(n, pc), (el.matrixWorld = mc), el.raycast(e, hc);
          for (let e = 0, n = hc.length; e < n; e++) {
            let n = hc[e];
            (n.instanceId = i), (n.object = this), t.push(n);
          }
          hc.length = 0;
        }
    }
    setColorAt(e, t) {
      return (
        this.instanceColor === null &&
          (this.instanceColor = new fc(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
        t.toArray(this.instanceColor.array, e * 3),
        this
      );
    }
    setMatrixAt(e, t) {
      return t.toArray(this.instanceMatrix.array, e * 16), this;
    }
    setMorphAt(e, t) {
      let n = t.morphTargetInfluences,
        r = n.length + 1;
      this.morphTexture === null &&
        (this.morphTexture = new cc(new Float32Array(r * this.count), r, this.count, 1028, s));
      let i = this.morphTexture.source.data.data,
        a = 0;
      for (let e = 0; e < n.length; e++) a += n[e];
      let o = this.geometry.morphTargetsRelative ? 1 : 1 - a,
        c = r * e;
      return (i[c] = o), i.set(n, c + 1), this;
    }
    updateMorphTargets() {}
    dispose() {
      super.dispose(),
        this.instanceMatrix.dispose(),
        this.instanceColor !== null && this.instanceColor.dispose(),
        this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)),
        this.previousMorphTexture !== null &&
          (this.previousMorphTexture.dispose(), (this.previousMorphTexture = null));
    }
  };
  let rl = /*@__PURE__*/ new ia(),
    il = /*@__PURE__*/ new R(0.5, 0.5),
    al = /*@__PURE__*/ new B();
  var ol = class {
      constructor(e = new ro(), t = new ro(), n = new ro(), r = new ro(), i = new ro(), a = new ro()) {
        this.planes = [e, t, n, r, i, a];
      }
      set(e, t, n, r, i, a) {
        let o = this.planes;
        return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
      }
      copy(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
        return this;
      }
      setFromProjectionMatrix(e, t = x, n = !1) {
        let r = this.planes,
          i = e.elements,
          a = i[0],
          o = i[1],
          s = i[2],
          c = i[3],
          l = i[4],
          u = i[5],
          d = i[6],
          f = i[7],
          p = i[8],
          m = i[9],
          h = i[10],
          g = i[11],
          _ = i[12],
          v = i[13],
          y = i[14],
          b = i[15];
        if (
          (r[0].setComponents(c - a, f - l, g - p, b - _).normalize(),
          r[1].setComponents(c + a, f + l, g + p, b + _).normalize(),
          r[2].setComponents(c + o, f + u, g + m, b + v).normalize(),
          r[3].setComponents(c - o, f - u, g - m, b - v).normalize(),
          n)
        )
          r[4].setComponents(s, d, h, y).normalize(),
            r[5].setComponents(c - s, f - d, g - h, b - y).normalize();
        else if ((r[4].setComponents(c - s, f - d, g - h, b - y).normalize(), t === 2e3))
          r[5].setComponents(c + s, f + d, g + h, b + y).normalize();
        else if (t === 2001) r[5].setComponents(s, d, h, y).normalize();
        else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: ` + t);
        return this;
      }
      intersectsObject(e) {
        if (e.boundingSphere !== void 0)
          e.boundingSphere === null && e.computeBoundingSphere(),
            rl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
        else {
          let t = e.geometry;
          t.boundingSphere === null && t.computeBoundingSphere(),
            rl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
        }
        return this.intersectsSphere(rl);
      }
      intersectsSprite(e) {
        rl.center.set(0, 0, 0);
        let t = il.distanceTo(e.center);
        return (
          (rl.radius = 0.7071067811865476 + t), rl.applyMatrix4(e.matrixWorld), this.intersectsSphere(rl)
        );
      }
      intersectsSphere(e) {
        let t = this.planes,
          n = e.center,
          r = -e.radius;
        for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
        return !0;
      }
      intersectsBox(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) {
          let r = t[n];
          if (
            ((al.x = r.normal.x > 0 ? e.max.x : e.min.x),
            (al.y = r.normal.y > 0 ? e.max.y : e.min.y),
            (al.z = r.normal.z > 0 ? e.max.z : e.min.z),
            r.distanceToPoint(al) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    sl = class extends ao {
      constructor(e) {
        super(),
          (this.isLineBasicMaterial = !0),
          (this.type = `LineBasicMaterial`),
          (this.color = new G(0xffffff)),
          (this.map = null),
          (this.linewidth = 1),
          (this.linecap = `round`),
          (this.linejoin = `round`),
          (this.fog = !0),
          this.setValues(e);
      }
      copy(e) {
        return (
          super.copy(e),
          this.color.copy(e.color),
          (this.map = e.map),
          (this.linewidth = e.linewidth),
          (this.linecap = e.linecap),
          (this.linejoin = e.linejoin),
          (this.fog = e.fog),
          this
        );
      }
    };
  let cl = /*@__PURE__*/ new B(),
    ll = /*@__PURE__*/ new B(),
    ul = /*@__PURE__*/ new H(),
    dl = /*@__PURE__*/ new uo(),
    fl = /*@__PURE__*/ new ia(),
    pl = /*@__PURE__*/ new B(),
    ml = /*@__PURE__*/ new B();
  var hl = class extends W {
    constructor(e = new ma(), t = new sl()) {
      super(),
        (this.isLine = !0),
        (this.type = `Line`),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets();
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.morphTargetInfluences =
          e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice()),
        (this.morphTargetDictionary =
          e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary)),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.index === null) {
        let t = e.attributes.position,
          n = [0];
        for (let e = 1, r = t.count; e < r; e++)
          cl.fromBufferAttribute(t, e - 1),
            ll.fromBufferAttribute(t, e),
            (n[e] = n[e - 1]),
            (n[e] += cl.distanceTo(ll));
        e.setAttribute(`lineDistance`, new ea(n, 1));
      } else O(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);
      return this;
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        r = this.matrixWorld,
        i = e.params.Line.threshold,
        a = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        fl.copy(n.boundingSphere),
        fl.applyMatrix4(r),
        (fl.radius += i),
        e.ray.intersectsSphere(fl) === !1)
      )
        return;
      ul.copy(r).invert(), dl.copy(e.ray).applyMatrix4(ul);
      let o = i / r.getMaxScaleOnAxis(),
        s = o * o,
        c = this.isLineSegments ? 2 : 1,
        l = n.index,
        u = n.attributes.position;
      if (l !== null) {
        let n = Math.max(0, a.start),
          r = Math.min(l.count, a.start + a.count);
        for (let i = n, a = r - 1; i < a; i += c) {
          let n = l.getX(i),
            r = l.getX(i + 1),
            a = gl(this, e, dl, s, n, r, i);
          a && t.push(a);
        }
        if (this.isLineLoop) {
          let i = l.getX(r - 1),
            a = l.getX(n),
            o = gl(this, e, dl, s, i, a, r - 1);
          o && t.push(o);
        }
      } else {
        let n = Math.max(0, a.start),
          r = Math.min(u.count, a.start + a.count);
        for (let i = n, a = r - 1; i < a; i += c) {
          let n = gl(this, e, dl, s, i, i + 1, i);
          n && t.push(n);
        }
        if (this.isLineLoop) {
          let i = gl(this, e, dl, s, r - 1, n, r - 1);
          i && t.push(i);
        }
      }
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        t = Object.keys(e);
      if (t.length > 0) {
        let n = e[t[0]];
        if (n !== void 0) {
          (this.morphTargetInfluences = []), (this.morphTargetDictionary = {});
          for (let e = 0, t = n.length; e < t; e++) {
            let t = n[e].name || String(e);
            this.morphTargetInfluences.push(0), (this.morphTargetDictionary[t] = e);
          }
        }
      }
    }
  };
  function gl(e, t, n, r, i, a, o) {
    let s = e.geometry.attributes.position;
    if (
      (cl.fromBufferAttribute(s, i), ll.fromBufferAttribute(s, a), n.distanceSqToSegment(cl, ll, pl, ml) > r)
    )
      return;
    pl.applyMatrix4(e.matrixWorld);
    let c = t.ray.origin.distanceTo(pl);
    if (!(c < t.near || c > t.far))
      return {
        distance: c,
        point: ml.clone().applyMatrix4(e.matrixWorld),
        index: o,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: e,
      };
  }
  let _l = /*@__PURE__*/ new B(),
    eu = /*@__PURE__*/ new B();
  var tu = class extends hl {
      constructor(e, t) {
        super(e, t), (this.isLineSegments = !0), (this.type = `LineSegments`);
      }
      computeLineDistances() {
        let e = this.geometry;
        if (e.index === null) {
          let t = e.attributes.position,
            n = [];
          for (let e = 0, r = t.count; e < r; e += 2)
            _l.fromBufferAttribute(t, e),
              eu.fromBufferAttribute(t, e + 1),
              (n[e] = e === 0 ? 0 : n[e - 1]),
              (n[e + 1] = n[e] + _l.distanceTo(eu));
          e.setAttribute(`lineDistance`, new ea(n, 1));
        } else
          O(
            `LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`,
          );
        return this;
      }
    },
    nu = class extends hl {
      constructor(e, t) {
        super(e, t), (this.isLineLoop = !0), (this.type = `LineLoop`);
      }
    },
    ru = class extends ao {
      constructor(e) {
        super(),
          (this.isPointsMaterial = !0),
          (this.type = `PointsMaterial`),
          (this.color = new G(0xffffff)),
          (this.map = null),
          (this.alphaMap = null),
          (this.size = 1),
          (this.sizeAttenuation = !0),
          (this.fog = !0),
          this.setValues(e);
      }
      copy(e) {
        return (
          super.copy(e),
          this.color.copy(e.color),
          (this.map = e.map),
          (this.alphaMap = e.alphaMap),
          (this.size = e.size),
          (this.sizeAttenuation = e.sizeAttenuation),
          (this.fog = e.fog),
          this
        );
      }
    };
  let iu = /*@__PURE__*/ new H(),
    au = /*@__PURE__*/ new uo(),
    ou = /*@__PURE__*/ new ia(),
    su = /*@__PURE__*/ new B();
  var cu = class extends W {
    constructor(e = new ma(), t = new ru()) {
      super(),
        (this.isPoints = !0),
        (this.type = `Points`),
        (this.geometry = e),
        (this.material = t),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets();
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.morphTargetInfluences =
          e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice()),
        (this.morphTargetDictionary =
          e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary)),
        (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
        (this.geometry = e.geometry),
        this
      );
    }
    intersectsFrustum(e) {
      return e.intersectsObject(this);
    }
    raycast(e, t) {
      let n = this.geometry,
        r = this.matrixWorld,
        i = e.params.Points.threshold,
        a = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        ou.copy(n.boundingSphere),
        ou.applyMatrix4(r),
        (ou.radius += i),
        e.ray.intersectsSphere(ou) === !1)
      )
        return;
      iu.copy(r).invert(), au.copy(e.ray).applyMatrix4(iu);
      let o = i / r.getMaxScaleOnAxis(),
        s = o * o,
        c = n.index,
        l = n.attributes.position;
      if (c !== null) {
        let n = Math.max(0, a.start),
          i = Math.min(c.count, a.start + a.count);
        for (let a = n, o = i; a < o; a++) {
          let n = c.getX(a);
          su.fromBufferAttribute(l, n), lu(su, n, s, r, e, t, this);
        }
      } else {
        let n = Math.max(0, a.start),
          i = Math.min(l.count, a.start + a.count);
        for (let a = n, o = i; a < o; a++) su.fromBufferAttribute(l, a), lu(su, a, s, r, e, t, this);
      }
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        t = Object.keys(e);
      if (t.length > 0) {
        let n = e[t[0]];
        if (n !== void 0) {
          (this.morphTargetInfluences = []), (this.morphTargetDictionary = {});
          for (let e = 0, t = n.length; e < t; e++) {
            let t = n[e].name || String(e);
            this.morphTargetInfluences.push(0), (this.morphTargetDictionary[t] = e);
          }
        }
      }
    }
  };
  function lu(e, t, n, r, i, a, o) {
    let s = au.distanceSqToPoint(e);
    if (s < n) {
      let n = new B();
      au.closestPointToPoint(e, n), n.applyMatrix4(r);
      let c = i.ray.origin.distanceTo(n);
      if (c < i.near || c > i.far) return;
      a.push({
        distance: c,
        distanceToRay: Math.sqrt(s),
        point: n,
        index: t,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: o,
      });
    }
  }
  var uu = class extends ao {
      constructor(e) {
        super(),
          (this.isMeshStandardMaterial = !0),
          (this.type = `MeshStandardMaterial`),
          (this.defines = { STANDARD: `` }),
          (this.color = new G(0xffffff)),
          (this.roughness = 1),
          (this.metalness = 0),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.emissive = new G(0)),
          (this.emissiveIntensity = 1),
          (this.emissiveMap = null),
          (this.bumpMap = null),
          (this.bumpScale = 1),
          (this.normalMap = null),
          (this.normalMapType = 0),
          (this.normalScale = new R(1, 1)),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.roughnessMap = null),
          (this.metalnessMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new pt()),
          (this.envMapIntensity = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = `round`),
          (this.wireframeLinejoin = `round`),
          (this.flatShading = !1),
          (this.fog = !0),
          this.setValues(e);
      }
      copy(e) {
        return (
          super.copy(e),
          (this.defines = { STANDARD: `` }),
          this.color.copy(e.color),
          (this.roughness = e.roughness),
          (this.metalness = e.metalness),
          (this.map = e.map),
          (this.lightMap = e.lightMap),
          (this.lightMapIntensity = e.lightMapIntensity),
          (this.aoMap = e.aoMap),
          (this.aoMapIntensity = e.aoMapIntensity),
          this.emissive.copy(e.emissive),
          (this.emissiveMap = e.emissiveMap),
          (this.emissiveIntensity = e.emissiveIntensity),
          (this.bumpMap = e.bumpMap),
          (this.bumpScale = e.bumpScale),
          (this.normalMap = e.normalMap),
          (this.normalMapType = e.normalMapType),
          this.normalScale.copy(e.normalScale),
          (this.displacementMap = e.displacementMap),
          (this.displacementScale = e.displacementScale),
          (this.displacementBias = e.displacementBias),
          (this.roughnessMap = e.roughnessMap),
          (this.metalnessMap = e.metalnessMap),
          (this.alphaMap = e.alphaMap),
          (this.envMap = e.envMap),
          this.envMapRotation.copy(e.envMapRotation),
          (this.envMapIntensity = e.envMapIntensity),
          (this.wireframe = e.wireframe),
          (this.wireframeLinewidth = e.wireframeLinewidth),
          (this.wireframeLinecap = e.wireframeLinecap),
          (this.wireframeLinejoin = e.wireframeLinejoin),
          (this.flatShading = e.flatShading),
          (this.fog = e.fog),
          this
        );
      }
    },
    du = class extends uu {
      constructor(e) {
        super(),
          (this.isMeshPhysicalMaterial = !0),
          (this.defines = { STANDARD: ``, PHYSICAL: `` }),
          (this.type = `MeshPhysicalMaterial`),
          (this.anisotropyRotation = 0),
          (this.anisotropyMap = null),
          (this.clearcoatMap = null),
          (this.clearcoatRoughness = 0),
          (this.clearcoatRoughnessMap = null),
          (this.clearcoatNormalScale = new R(1, 1)),
          (this.clearcoatNormalMap = null),
          (this.diffuseRoughnessMap = null),
          (this.ior = 1.5),
          (this.iridescenceMap = null),
          (this.iridescenceIOR = 1.3),
          (this.iridescenceThicknessMinimum = 100),
          (this.iridescenceThicknessMaximum = 400),
          (this.iridescenceThicknessMap = null),
          (this.sheenColor = new G(0)),
          (this.sheenColorMap = null),
          (this.sheenRoughness = 1),
          (this.sheenRoughnessMap = null),
          (this.transmissionMap = null),
          (this.thickness = 0),
          (this.thicknessMap = null),
          (this.attenuationDistance = 1 / 0),
          (this.attenuationColor = new G(1, 1, 1)),
          (this.specularIntensity = 1),
          (this.specularIntensityMap = null),
          (this.specularColor = new G(1, 1, 1)),
          (this.specularColorMap = null),
          (this._anisotropy = 0),
          (this._clearcoat = 0),
          (this._diffuseRoughness = 0),
          (this._dispersion = 0),
          (this._iridescence = 0),
          (this._retroreflectivity = 0),
          (this._sheen = 0),
          (this._transmission = 0),
          this.setValues(e);
      }
      get anisotropy() {
        return this._anisotropy;
      }
      set anisotropy(e) {
        this._anisotropy > 0 != e > 0 && this.version++, (this._anisotropy = e);
      }
      get clearcoat() {
        return this._clearcoat;
      }
      set clearcoat(e) {
        this._clearcoat > 0 != e > 0 && this.version++, (this._clearcoat = e);
      }
      get diffuseRoughness() {
        return this._diffuseRoughness;
      }
      set diffuseRoughness(e) {
        this._diffuseRoughness > 0 != e > 0 && this.version++, (this._diffuseRoughness = e);
      }
      get iridescence() {
        return this._iridescence;
      }
      set iridescence(e) {
        this._iridescence > 0 != e > 0 && this.version++, (this._iridescence = e);
      }
      get dispersion() {
        return this._dispersion;
      }
      set dispersion(e) {
        this._dispersion > 0 != e > 0 && this.version++, (this._dispersion = e);
      }
      get reflectivity() {
        return L((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
      }
      set reflectivity(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
      get retroreflectivity() {
        return this._retroreflectivity;
      }
      set retroreflectivity(e) {
        this._retroreflectivity > 0 != e > 0 && this.version++, (this._retroreflectivity = e);
      }
      get sheen() {
        return this._sheen;
      }
      set sheen(e) {
        this._sheen > 0 != e > 0 && this.version++, (this._sheen = e);
      }
      get transmission() {
        return this._transmission;
      }
      set transmission(e) {
        this._transmission > 0 != e > 0 && this.version++, (this._transmission = e);
      }
      get iridescenceThicknessRange() {
        return (
          A(
            `MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`,
          ),
          [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum]
        );
      }
      set iridescenceThicknessRange(e) {
        A(
          `MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`,
        ),
          (this.iridescenceThicknessMinimum = e[0]),
          (this.iridescenceThicknessMaximum = e[1]);
      }
      copy(e) {
        return (
          super.copy(e),
          (this.defines = { STANDARD: ``, PHYSICAL: `` }),
          (this.anisotropy = e.anisotropy),
          (this.anisotropyRotation = e.anisotropyRotation),
          (this.anisotropyMap = e.anisotropyMap),
          (this.clearcoat = e.clearcoat),
          (this.clearcoatMap = e.clearcoatMap),
          (this.clearcoatRoughness = e.clearcoatRoughness),
          (this.clearcoatRoughnessMap = e.clearcoatRoughnessMap),
          (this.clearcoatNormalMap = e.clearcoatNormalMap),
          this.clearcoatNormalScale.copy(e.clearcoatNormalScale),
          (this.diffuseRoughness = e.diffuseRoughness),
          (this.diffuseRoughnessMap = e.diffuseRoughnessMap),
          (this.dispersion = e.dispersion),
          (this.ior = e.ior),
          (this.iridescence = e.iridescence),
          (this.iridescenceMap = e.iridescenceMap),
          (this.iridescenceIOR = e.iridescenceIOR),
          (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
          (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
          (this.iridescenceThicknessMap = e.iridescenceThicknessMap),
          (this.retroreflectivity = e.retroreflectivity),
          (this.sheen = e.sheen),
          this.sheenColor.copy(e.sheenColor),
          (this.sheenColorMap = e.sheenColorMap),
          (this.sheenRoughness = e.sheenRoughness),
          (this.sheenRoughnessMap = e.sheenRoughnessMap),
          (this.transmission = e.transmission),
          (this.transmissionMap = e.transmissionMap),
          (this.thickness = e.thickness),
          (this.thicknessMap = e.thicknessMap),
          (this.attenuationDistance = e.attenuationDistance),
          this.attenuationColor.copy(e.attenuationColor),
          (this.specularIntensity = e.specularIntensity),
          (this.specularIntensityMap = e.specularIntensityMap),
          this.specularColor.copy(e.specularColor),
          (this.specularColorMap = e.specularColorMap),
          this
        );
      }
    };
  function fu(e, t) {
    return !e || e.constructor === t
      ? e
      : typeof t.BYTES_PER_ELEMENT == `number`
        ? new t(e)
        : Array.prototype.slice.call(e);
  }
  function pu(e) {
    return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
  }
  function mu(e) {
    let t = e.length,
      n = Array(t);
    for (let e = 0; e !== t; ++e) n[e] = e;
    return (
      n.sort(function (t, n) {
        return e[t] - e[n];
      }),
      n
    );
  }
  function hu(e, t, n) {
    let r = e.length,
      i = new e.constructor(r);
    for (let a = 0, o = 0; o !== r; ++a) {
      let r = n[a] * t;
      for (let n = 0; n !== t; ++n) i[o++] = e[r + n];
    }
    return i;
  }
  function gu(e, t, n, r) {
    let i = 1,
      a = e[0];
    for (; a !== void 0 && a[r] === void 0; ) a = e[i++];
    if (a === void 0) return;
    let o = a[r];
    if (o !== void 0) {
      if (Array.isArray(o))
        do (o = a[r]) !== void 0 && (t.push(a.time), n.push(...o)), (a = e[i++]);
        while (a !== void 0);
      else if (o.toArray !== void 0)
        do (o = a[r]) !== void 0 && (t.push(a.time), o.toArray(n, n.length)), (a = e[i++]);
        while (a !== void 0);
      else
        do (o = a[r]) !== void 0 && (t.push(a.time), n.push(o)), (a = e[i++]);
        while (a !== void 0);
    }
  }
  var _u = class {
      constructor(e, t, n, r) {
        (this.parameterPositions = e),
          (this._cachedIndex = 0),
          (this.resultBuffer = r === void 0 ? new t.constructor(n) : r),
          (this.sampleValues = t),
          (this.valueSize = n),
          (this.settings = null),
          (this.DefaultSettings_ = {});
      }
      evaluate(e) {
        let t = this.parameterPositions,
          n = this._cachedIndex,
          r = t[n],
          i = t[n - 1];
        e: {
          t: {
            let a;
            n: {
              r: if (!(e < r)) {
                for (let a = n + 2; ; ) {
                  if (r === void 0) {
                    if (e < i) break r;
                    return (n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1);
                  }
                  if (n === a) break;
                  if (((i = r), (r = t[++n]), e < r)) break t;
                }
                a = t.length;
                break n;
              }
              if (!(e >= i)) {
                let o = t[1];
                e < o && ((n = 2), (i = o));
                for (let a = n - 2; ; ) {
                  if (i === void 0) return (this._cachedIndex = 0), this.copySampleValue_(0);
                  if (n === a) break;
                  if (((r = i), (i = t[--n - 1]), e >= i)) break t;
                }
                (a = n), (n = 0);
                break n;
              }
              break e;
            }
            for (; n < a; ) {
              let r = (n + a) >>> 1;
              e < t[r] ? (a = r) : (n = r + 1);
            }
            if (((r = t[n]), (i = t[n - 1]) === void 0))
              return (this._cachedIndex = 0), this.copySampleValue_(0);
            if (r === void 0) return (n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1);
          }
          (this._cachedIndex = n), this.intervalChanged_(n, i, r);
        }
        return this.interpolate_(n, i, e, r);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(e) {
        let t = this.resultBuffer,
          n = this.sampleValues,
          r = this.valueSize,
          i = e * r;
        for (let e = 0; e !== r; ++e) t[e] = n[i + e];
        return t;
      }
      interpolate_() {
        throw Error(`THREE.Interpolant: Call to abstract method.`);
      }
      intervalChanged_() {}
    },
    ed = class extends _u {
      constructor(e, t, n, r) {
        super(e, t, n, r),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: p, endingEnd: p });
      }
      intervalChanged_(e, t, n) {
        let r = this.parameterPositions,
          i = e - 2,
          a = e + 1,
          o = r[i],
          s = r[a];
        if (o === void 0)
          switch (this.getSettings_().endingStart) {
            case m:
              (i = e), (o = 2 * t - n);
              break;
            case h:
              (i = r.length - 2), (o = t + r[i] - r[i + 1]);
              break;
            default:
              (i = e), (o = n);
          }
        if (s === void 0)
          switch (this.getSettings_().endingEnd) {
            case m:
              (a = e), (s = 2 * n - t);
              break;
            case h:
              (a = 1), (s = n + r[1] - r[0]);
              break;
            default:
              (a = e - 1), (s = t);
          }
        let c = (n - t) * 0.5,
          l = this.valueSize;
        (this._weightPrev = c / (t - o)),
          (this._weightNext = c / (s - n)),
          (this._offsetPrev = i * l),
          (this._offsetNext = a * l);
      }
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = e * o,
          c = s - o,
          l = this._offsetPrev,
          u = this._offsetNext,
          d = this._weightPrev,
          f = this._weightNext,
          p = (n - t) / (r - t),
          m = p * p,
          h = m * p,
          g = -d * h + 2 * d * m - d * p,
          _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-0.5 + d) * p + 1,
          v = (-1 - f) * h + (1.5 + f) * m + 0.5 * p,
          y = f * h - f * m;
        for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
        return i;
      }
    },
    td = class extends _u {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = e * o,
          c = s - o,
          l = (n - t) / (r - t),
          u = 1 - l;
        for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
        return i;
      }
    },
    nd = class extends _u {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      interpolate_(e) {
        return this.copySampleValue_(e - 1);
      }
    },
    rd = class extends _u {
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = e * o,
          c = s - o,
          l = this.inTangents,
          u = this.outTangents;
        if (!l || !u) {
          let e = (n - t) / (r - t),
            l = 1 - e;
          for (let t = 0; t !== o; ++t) i[t] = a[c + t] * l + a[s + t] * e;
          return i;
        }
        let d = o * 2,
          f = e - 1;
        for (let p = 0; p !== o; ++p) {
          let o = a[c + p],
            m = a[s + p],
            h = f * d + p * 2,
            g = u[h],
            _ = u[h + 1],
            v = e * d + p * 2,
            y = l[v],
            b = l[v + 1],
            x = od(n, t, g, y, r);
          i[p] = id(x, o, _, b, m);
        }
        return i;
      }
    };
  function id(e, t, n, r, i) {
    let a = 1 - e;
    return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i;
  }
  function ad(e, t, n, r, i) {
    let a = 1 - e;
    return 3 * a * a * (n - t) + 6 * a * e * (r - n) + 3 * e * e * (i - r);
  }
  function od(e, t, n, r, i) {
    let a = (e - t) / (i - t);
    for (let o = 0; o < 8; o++) {
      let o = id(a, t, n, r, i) - e;
      if (Math.abs(o) < 1e-10) break;
      let s = ad(a, t, n, r, i);
      if (Math.abs(s) < 1e-10) break;
      a = Math.max(0, Math.min(1, a - o / s));
    }
    return a;
  }
  var sd = class {
    constructor(e, t, n, r) {
      if (e === void 0) throw Error(`THREE.KeyframeTrack: track name is undefined`);
      if (t === void 0 || t.length === 0)
        throw Error(`THREE.KeyframeTrack: no keyframes in track named ` + e);
      (this.name = e),
        (this.times = fu(t, this.TimeBufferType)),
        (this.values = fu(n, this.ValueBufferType)),
        this.setInterpolation(r || this.DefaultInterpolation);
    }
    static toJSON(e) {
      let t = e.constructor,
        n;
      if (t.toJSON !== this.toJSON) n = t.toJSON(e);
      else {
        n = { name: e.name, times: fu(e.times, Array), values: fu(e.values, Array) };
        let t = e.getInterpolation();
        t !== e.DefaultInterpolation && (n.interpolation = t),
          pu(e.settings) &&
            (n.settings = {
              inTangents: fu(e.settings.inTangents, Array),
              outTangents: fu(e.settings.outTangents, Array),
            });
      }
      return (n.type = e.ValueTypeName), n;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new nd(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new td(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new ed(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodBezier(e) {
      let t = new rd(this.times, this.values, this.getValueSize(), e);
      return (
        this.settings &&
          ((t.inTangents = this.settings.inTangents), (t.outTangents = this.settings.outTangents)),
        t
      );
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case l:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case u:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case d:
          t = this.InterpolantFactoryMethodSmooth;
          break;
        case f:
          t = this.InterpolantFactoryMethodBezier;
      }
      if (t === void 0) {
        let t = `unsupported interpolation for ` + this.ValueTypeName + ` keyframe track named ` + this.name;
        if (this.createInterpolant === void 0) {
          if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
          else throw Error(t);
        }
        return O(`KeyframeTrack:`, t), this;
      }
      return (this.createInterpolant = t), this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return l;
        case this.InterpolantFactoryMethodLinear:
          return u;
        case this.InterpolantFactoryMethodSmooth:
          return d;
        case this.InterpolantFactoryMethodBezier:
          return f;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(e) {
      if (e !== 0) {
        let t = this.times;
        for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
        pu(this.settings) && (cd(this.settings.inTangents, e), cd(this.settings.outTangents, e));
      }
      return this;
    }
    scale(e) {
      if (e !== 1) {
        let t = this.times;
        for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
        pu(this.settings) && (ld(this.settings.inTangents, e), ld(this.settings.outTangents, e));
      }
      return this;
    }
    trim(e, t) {
      let n = this.times,
        r = n.length,
        i = 0,
        a = r - 1;
      for (; i !== r && n[i] < e; ) ++i;
      for (; a !== -1 && n[a] > t; ) --a;
      if ((++a, i !== 0 || a !== r)) {
        i >= a && ((a = Math.max(a, 1)), (i = a - 1));
        let e = this.getValueSize();
        (this.times = n.slice(i, a)), (this.values = this.values.slice(i * e, a * e));
      }
      return this;
    }
    validate() {
      let e = !0,
        t = this.getValueSize();
      t - Math.floor(t) !== 0 && (k(`KeyframeTrack: Invalid value size in track.`, this), (e = !1));
      let n = this.times,
        r = this.values,
        i = n.length;
      i === 0 && (k(`KeyframeTrack: Track is empty.`, this), (e = !1));
      let a = null;
      for (let t = 0; t !== i; t++) {
        let r = n[t];
        if (typeof r == `number` && isNaN(r)) {
          k(`KeyframeTrack: Time is not a valid number.`, this, t, r), (e = !1);
          break;
        }
        if (a !== null && a > r) {
          k(`KeyframeTrack: Out of order keys.`, this, t, r, a), (e = !1);
          break;
        }
        a = r;
      }
      if (r !== void 0 && C(r))
        for (let t = 0, n = r.length; t !== n; ++t) {
          let n = r[t];
          if (isNaN(n)) {
            k(`KeyframeTrack: Value is not a valid number.`, this, t, n), (e = !1);
            break;
          }
        }
      return e;
    }
    optimize() {
      let e = this.times.slice(),
        t = this.values.slice(),
        n = this.getValueSize(),
        r = this.getInterpolation() === d,
        i = e.length - 1,
        a = 1;
      for (let o = 1; o < i; ++o) {
        let i = !1,
          s = e[o];
        if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
          if (r) i = !0;
          else {
            let e = o * n,
              r = e - n,
              a = e + n;
            for (let o = 0; o !== n; ++o) {
              let n = t[e + o];
              if (n !== t[r + o] || n !== t[a + o]) {
                i = !0;
                break;
              }
            }
          }
        }
        if (i) {
          if (o !== a) {
            e[a] = e[o];
            let r = o * n,
              i = a * n;
            for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
          }
          ++a;
        }
      }
      if (i > 0) {
        e[a] = e[i];
        for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
        ++a;
      }
      return (
        a === e.length
          ? ((this.times = e), (this.values = t))
          : ((this.times = e.slice(0, a)), (this.values = t.slice(0, a * n))),
        this
      );
    }
    clone() {
      let e = this.times.slice(),
        t = this.values.slice(),
        n = new this.constructor(this.name, e, t);
      return (
        (n.createInterpolant = this.createInterpolant),
        pu(this.settings) &&
          (n.settings = {
            inTangents: this.settings.inTangents.slice(),
            outTangents: this.settings.outTangents.slice(),
          }),
        n
      );
    }
  };
  function cd(e, t) {
    for (let n = 0, r = e.length; n !== r; n += 2) e[n] += t;
  }
  function ld(e, t) {
    for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
  }
  (sd.prototype.ValueTypeName = ``),
    (sd.prototype.TimeBufferType = Float32Array),
    (sd.prototype.ValueBufferType = Float32Array),
    (sd.prototype.DefaultInterpolation = u);
  var ud = class extends sd {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  (ud.prototype.ValueTypeName = `bool`),
    (ud.prototype.ValueBufferType = Array),
    (ud.prototype.DefaultInterpolation = l),
    (ud.prototype.InterpolantFactoryMethodLinear = void 0),
    (ud.prototype.InterpolantFactoryMethodSmooth = void 0);
  var dd = class extends sd {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  dd.prototype.ValueTypeName = `color`;
  var fd = class extends sd {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  fd.prototype.ValueTypeName = `number`;
  var pd = class extends _u {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = (n - t) / (r - t),
          c = e * o;
        for (let e = c + o; c !== e; c += 4) z.slerpFlat(i, 0, a, c - o, a, c, s);
        return i;
      }
    },
    md = class extends sd {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      InterpolantFactoryMethodLinear(e) {
        return new pd(this.times, this.values, this.getValueSize(), e);
      }
    };
  (md.prototype.ValueTypeName = `quaternion`), (md.prototype.InterpolantFactoryMethodSmooth = void 0);
  var hd = class extends sd {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  (hd.prototype.ValueTypeName = `string`),
    (hd.prototype.ValueBufferType = Array),
    (hd.prototype.DefaultInterpolation = l),
    (hd.prototype.InterpolantFactoryMethodLinear = void 0),
    (hd.prototype.InterpolantFactoryMethodSmooth = void 0);
  var gd = class extends sd {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  gd.prototype.ValueTypeName = `vector`;
  var _d = class {
    constructor(e = ``, t = -1, n = [], r = 2500) {
      (this.name = e),
        (this.tracks = n),
        (this.duration = t),
        (this.blendMode = r),
        (this.uuid = I()),
        (this.userData = {}),
        this.duration < 0 && this.resetDuration();
    }
    static parse(e) {
      let t = [],
        n = e.tracks,
        r = 1 / (e.fps || 1);
      for (let e = 0, i = n.length; e !== i; ++e) t.push(tf(n[e]).scale(r));
      let i = new this(e.name, e.duration, t, e.blendMode);
      return (i.uuid = e.uuid), (i.userData = JSON.parse(e.userData || `{}`)), i;
    }
    static toJSON(e) {
      let t = [],
        n = e.tracks,
        r = {
          name: e.name,
          duration: e.duration,
          tracks: t,
          uuid: e.uuid,
          blendMode: e.blendMode,
          userData: JSON.stringify(e.userData),
        };
      for (let e = 0, r = n.length; e !== r; ++e) t.push(sd.toJSON(n[e]));
      return r;
    }
    static CreateFromMorphTargetSequence(e, t, n, r) {
      let i = t.length,
        a = [];
      for (let e = 0; e < i; e++) {
        let o = [],
          s = [];
        o.push((e + i - 1) % i, e, (e + 1) % i), s.push(0, 1, 0);
        let c = mu(o);
        (o = hu(o, 1, c)),
          (s = hu(s, 1, c)),
          !r && o[0] === 0 && (o.push(i), s.push(s[0])),
          a.push(new fd(`.morphTargetInfluences[` + t[e].name + `]`, o, s).scale(1 / n));
      }
      return new this(e, -1, a);
    }
    static findByName(e, t) {
      let n = e;
      if (!Array.isArray(e)) {
        let t = e;
        n = (t.geometry && t.geometry.animations) || t.animations;
      }
      for (let e = 0; e < n.length; e++) if (n[e].name === t) return n[e];
      return null;
    }
    static CreateClipsFromMorphTargetSequences(e, t, n) {
      let r = {},
        i = /^([\w-]*?)([\d]+)$/;
      for (let t = 0, n = e.length; t < n; t++) {
        let n = e[t],
          a = n.name.match(i);
        if (a && a.length > 1) {
          let e = a[1],
            t = r[e];
          t || (r[e] = t = []), t.push(n);
        }
      }
      let a = [];
      for (let e in r) a.push(this.CreateFromMorphTargetSequence(e, r[e], t, n));
      return a;
    }
    resetDuration() {
      let e = this.tracks,
        t = 0;
      for (let n = 0, r = e.length; n !== r; ++n) {
        let e = this.tracks[n];
        t = Math.max(t, e.times[e.times.length - 1]);
      }
      return (this.duration = t), this;
    }
    trim() {
      for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
      return this;
    }
    validate() {
      let e = !0;
      for (let t = 0; t < this.tracks.length; t++) e &&= this.tracks[t].validate();
      return e;
    }
    optimize() {
      for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
      return this;
    }
    clone() {
      let e = [];
      for (let t = 0; t < this.tracks.length; t++) e.push(this.tracks[t].clone());
      let t = new this.constructor(this.name, this.duration, e, this.blendMode);
      return (t.userData = JSON.parse(JSON.stringify(this.userData))), t;
    }
    toJSON() {
      return this.constructor.toJSON(this);
    }
  };
  function ef(e) {
    switch (e.toLowerCase()) {
      case `scalar`:
      case `double`:
      case `float`:
      case `number`:
      case `integer`:
        return fd;
      case `vector`:
      case `vector2`:
      case `vector3`:
      case `vector4`:
        return gd;
      case `color`:
        return dd;
      case `quaternion`:
        return md;
      case `bool`:
      case `boolean`:
        return ud;
      case `string`:
        return hd;
    }
    throw Error(`THREE.KeyframeTrack: Unsupported typeName: ` + e);
  }
  function tf(e) {
    if (e.type === void 0) throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);
    let t = ef(e.type),
      n;
    if (e.times === void 0) {
      let t = [],
        n = [];
      gu(e.keys, t, n, `value`), (e.times = t), (e.values = n);
    }
    return (
      (n = t.parse === void 0 ? new t(e.name, e.times, e.values, e.interpolation) : t.parse(e)),
      pu(e.settings) &&
        (n.settings = {
          inTangents: fu(e.settings.inTangents, Float32Array),
          outTangents: fu(e.settings.outTangents, Float32Array),
        }),
      n
    );
  }
  let nf = {
    enabled: !1,
    files: {},
    add: function (e, t) {
      this.enabled !== !1 && (rf(e) || (this.files[e] = t));
    },
    get: function (e) {
      if (this.enabled !== !1 && !rf(e)) return this.files[e];
    },
    remove: function (e) {
      delete this.files[e];
    },
    clear: function () {
      this.files = {};
    },
  };
  function rf(e) {
    try {
      let t = e.slice(e.indexOf(`:`) + 1);
      return new URL(t).protocol === `blob:`;
    } catch {
      return !1;
    }
  }
  let af = /*@__PURE__*/ new (class {
    constructor(e, t, n) {
      let r = this,
        i = !1,
        a = 0,
        o = 0,
        s,
        c = [];
      (this.onStart = void 0),
        (this.onLoad = e),
        (this.onProgress = t),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (e) {
          o++, i === !1 && r.onStart !== void 0 && r.onStart(e, a, o), (i = !0);
        }),
        (this.itemEnd = function (e) {
          a++,
            r.onProgress !== void 0 && r.onProgress(e, a, o),
            a === o && ((i = !1), r.onLoad !== void 0 && r.onLoad());
        }),
        (this.itemError = function (e) {
          r.onError !== void 0 && r.onError(e);
        }),
        (this.resolveURL = function (e) {
          return (e = e.normalize(`NFC`)), s ? s(e) : e;
        }),
        (this.setURLModifier = function (e) {
          return (s = e), this;
        }),
        (this.addHandler = function (e, t) {
          return c.push(e, t), this;
        }),
        (this.removeHandler = function (e) {
          let t = c.indexOf(e);
          return t !== -1 && c.splice(t, 2), this;
        }),
        (this.getHandler = function (e) {
          for (let t = 0, n = c.length; t < n; t += 2) {
            let n = c[t],
              r = c[t + 1];
            if ((n.global && (n.lastIndex = 0), n.test(e))) return r;
          }
          return null;
        }),
        (this.abort = function () {
          return this.abortController.abort(), (this._abortController = null), this;
        });
    }
    get abortController() {
      return (this._abortController ||= new AbortController()), this._abortController;
    }
  })();
  var of = class {
    constructor(e) {
      (this.manager = e === void 0 ? af : e),
        (this.crossOrigin = `anonymous`),
        (this.withCredentials = !1),
        (this.path = ``),
        (this.resourcePath = ``),
        (this.requestHeader = {}),
        (this.priority = `auto`),
        (this.cache = `default`),
        typeof __THREE_DEVTOOLS__ < `u` &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this }));
    }
    load() {}
    loadAsync(e, t) {
      let n = this;
      return new Promise(function (r, i) {
        n.load(e, r, t, i);
      });
    }
    parse() {}
    setCrossOrigin(e) {
      return (this.crossOrigin = e), this;
    }
    setWithCredentials(e) {
      return (this.withCredentials = e), this;
    }
    setPath(e) {
      return (this.path = e), this;
    }
    setResourcePath(e) {
      return (this.resourcePath = e), this;
    }
    setRequestHeader(e) {
      return (this.requestHeader = e), this;
    }
    setPriority(e) {
      return (this.priority = e), this;
    }
    setCache(e) {
      return (this.cache = e), this;
    }
    abort() {
      return this;
    }
  };
  of.DEFAULT_MATERIAL_NAME = `__DEFAULT`;
  let sf = {};
  var cf = class extends Error {
      constructor(e, t) {
        super(e), (this.response = t);
      }
    },
    lf = class extends of {
      constructor(e) {
        super(e),
          (this.mimeType = ``),
          (this.responseType = ``),
          (this._abortController = new AbortController());
      }
      load(e, t, n, r) {
        e === void 0 && (e = ``),
          this.path !== void 0 && (e = this.path + e),
          (e = this.manager.resolveURL(e));
        let i = nf.get(`file:${e}`);
        if (i !== void 0) {
          this.manager.itemStart(e),
            setTimeout(() => {
              t && t(i), this.manager.itemEnd(e);
            }, 0);
          return;
        }
        if (sf[e] !== void 0) {
          sf[e].push({ onLoad: t, onProgress: n, onError: r });
          return;
        }
        (sf[e] = []), sf[e].push({ onLoad: t, onProgress: n, onError: r });
        let a = new Request(e, {
            headers: new Headers(this.requestHeader),
            credentials: this.withCredentials ? `include` : `same-origin`,
            priority: this.priority,
            cache: this.cache,
            signal:
              typeof AbortSignal.any == `function`
                ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
                : this._abortController.signal,
          }),
          o = this.mimeType,
          s = this.responseType;
        fetch(a)
          .then((t) => {
            if (t.status === 200 || t.status === 0) {
              if (
                (t.status === 0 && O(`FileLoader: HTTP Status 0 received.`),
                typeof ReadableStream > `u` || t.body === void 0 || t.body.getReader === void 0)
              )
                return t;
              let n = sf[e],
                r = t.body.getReader(),
                i = t.headers.get(`X-File-Size`) || t.headers.get(`Content-Length`),
                a = i ? parseInt(i) : 0,
                o = a !== 0,
                s = 0,
                c = new ReadableStream({
                  start(e) {
                    t();
                    function t() {
                      r.read().then(
                        ({ done: r, value: i }) => {
                          if (r) e.close();
                          else {
                            s += i.byteLength;
                            let r = new ProgressEvent(`progress`, {
                              lengthComputable: o,
                              loaded: s,
                              total: a,
                            });
                            for (let e = 0, t = n.length; e < t; e++) {
                              let t = n[e];
                              t.onProgress && t.onProgress(r);
                            }
                            e.enqueue(i), t();
                          }
                        },
                        (t) => {
                          e.error(t);
                        },
                      );
                    }
                  },
                });
              return new Response(c);
            }
            throw new cf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`, t);
          })
          .then((e) => {
            switch (s) {
              case `arraybuffer`:
                return e.arrayBuffer();
              case `blob`:
                return e.blob();
              case `document`:
                return e.text().then((e) => new DOMParser().parseFromString(e, o));
              case `json`:
                return e.json();
              default:
                if (o === ``) return e.text();
                {
                  let t = /charset="?([^;"\s]*)"?/i.exec(o),
                    n = t && t[1] ? t[1].toLowerCase() : void 0,
                    r = new TextDecoder(n);
                  return e.arrayBuffer().then((e) => r.decode(e));
                }
            }
          })
          .then((t) => {
            nf.add(`file:${e}`, t);
            let n = sf[e];
            delete sf[e];
            for (let e = 0, r = n.length; e < r; e++) {
              let r = n[e];
              r.onLoad && r.onLoad(t);
            }
          })
          .catch((t) => {
            let n = sf[e];
            if (n === void 0) throw (this.manager.itemError(e), t);
            delete sf[e];
            for (let e = 0, r = n.length; e < r; e++) {
              let r = n[e];
              r.onError && r.onError(t);
            }
            this.manager.itemError(e);
          })
          .finally(() => {
            this.manager.itemEnd(e);
          }),
          this.manager.itemStart(e);
      }
      setResponseType(e) {
        return (this.responseType = e), this;
      }
      setMimeType(e) {
        return (this.mimeType = e), this;
      }
      abort() {
        return this._abortController.abort(), (this._abortController = new AbortController()), this;
      }
    };
  let uf = /* @__PURE__ */ new WeakMap();
  var df = class extends of {
      constructor(e) {
        super(e);
      }
      load(e, t, n, r) {
        this.path !== void 0 && (e = this.path + e), (e = this.manager.resolveURL(e));
        let i = this,
          a = nf.get(`image:${e}`);
        if (a !== void 0) {
          if (a.complete === !0)
            i.manager.itemStart(e),
              setTimeout(function () {
                t && t(a), i.manager.itemEnd(e);
              }, 0);
          else {
            let e = uf.get(a);
            e === void 0 && ((e = []), uf.set(a, e)), e.push({ onLoad: t, onError: r });
          }
          return a;
        }
        let o = w(`img`);
        function s() {
          l(), t && t(this);
          let n = uf.get(this) || [];
          for (let e = 0; e < n.length; e++) {
            let t = n[e];
            t.onLoad && t.onLoad(this);
          }
          uf.delete(this), i.manager.itemEnd(e);
        }
        function c(t) {
          l(), r && r(t), nf.remove(`image:${e}`);
          let n = uf.get(this) || [];
          for (let e = 0; e < n.length; e++) {
            let r = n[e];
            r.onError && r.onError(t);
          }
          uf.delete(this), i.manager.itemError(e), i.manager.itemEnd(e);
        }
        function l() {
          o.removeEventListener(`load`, s, !1), o.removeEventListener(`error`, c, !1);
        }
        return (
          o.addEventListener(`load`, s, !1),
          o.addEventListener(`error`, c, !1),
          e.slice(0, 5) !== `data:` && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin),
          nf.add(`image:${e}`, o),
          i.manager.itemStart(e),
          (o.fetchPriority = this.priority),
          (o.src = e),
          o
        );
      }
    },
    ff = class extends of {
      constructor(e) {
        super(e);
      }
      load(e, t, n, r) {
        let i = new rt(),
          a = new df(this.manager);
        return (
          a.setPriority(this.priority),
          a.setCache(this.cache),
          a.setCrossOrigin(this.crossOrigin),
          a.setPath(this.path),
          a.load(
            e,
            function (e) {
              (i.image = e), (i.needsUpdate = !0), t !== void 0 && t(i);
            },
            n,
            r,
          ),
          i
        );
      }
    },
    pf = class extends W {
      static registerNode(e) {
        this.prototype._lightNode = e;
      }
      constructor(e, t = 1) {
        super(), (this.isLight = !0), (this.type = `Light`), (this.color = new G(e)), (this.intensity = t);
      }
      copy(e, t) {
        return super.copy(e, t), this.color.copy(e.color), (this.intensity = e.intensity), this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (t.object.color = this.color.getHex()), (t.object.intensity = this.intensity), t;
      }
    };
  let mf = /*@__PURE__*/ new H(),
    hf = /*@__PURE__*/ new B(),
    gf = /*@__PURE__*/ new B();
  var _f = class {
    constructor(e) {
      (this.camera = e),
        (this.intensity = 1),
        (this.bias = 0),
        (this.biasNode = null),
        (this.filterNode = null),
        (this.shadowNode = null),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new R(512, 512)),
        (this.mapType = o),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new H()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new ol()),
        (this._frameExtents = new R(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new it(0, 0, 1, 1)]);
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera;
      hf.setFromMatrixPosition(e.matrixWorld),
        t.position.copy(hf),
        gf.setFromMatrixPosition(e.target.matrixWorld),
        t.lookAt(gf),
        t.updateMatrixWorld(),
        this._updateMatrix(t, this.matrix, this._frustum);
    }
    _updateMatrix(e, t, n, r) {
      mf.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        n.setFromProjectionMatrix(mf, e.coordinateSystem, e.reversedDepth);
      let i = this._frameExtents,
        a = r ? r.z / i.x : 1,
        o = r ? r.w / i.y : 1,
        s = r ? r.x / i.x : 0,
        c = r ? r.y / i.y : 0;
      e.coordinateSystem === 2001 || e.reversedDepth
        ? t.set(0.5 * a, 0, 0, 0.5 * a + s, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1)
        : t.set(0.5 * a, 0, 0, 0.5 * a + s, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        t.multiply(mf);
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(e) {
      return (
        (this.camera = e.camera.clone()),
        (this.intensity = e.intensity),
        (this.bias = e.bias),
        (this.radius = e.radius),
        (this.autoUpdate = e.autoUpdate),
        (this.needsUpdate = e.needsUpdate),
        (this.normalBias = e.normalBias),
        (this.blurSamples = e.blurSamples),
        this.mapSize.copy(e.mapSize),
        (this.mapType = e.mapType),
        (this.biasNode = e.biasNode),
        (this.filterNode = e.filterNode),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return (
        (e.intensity = this.intensity),
        (e.bias = this.bias),
        (e.normalBias = this.normalBias),
        (e.radius = this.radius),
        (e.autoUpdate = this.autoUpdate),
        (e.blurSamples = this.blurSamples),
        (e.mapSize = this.mapSize.toArray()),
        (e.mapType = this.mapType),
        (e.camera = this.camera.toJSON(!1).object),
        delete e.camera.matrix,
        e
      );
    }
  };
  let ep = /*@__PURE__*/ new B(),
    tp = /*@__PURE__*/ new z(),
    np = /*@__PURE__*/ new B();
  var rp = class extends W {
    constructor() {
      super(),
        (this.isCamera = !0),
        (this.type = `Camera`),
        (this.matrixWorldInverse = new H()),
        (this.projectionMatrix = new H()),
        (this.projectionMatrixInverse = new H()),
        (this.coordinateSystem = x),
        (this._reversedDepth = !1);
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.matrixWorldInverse.copy(e.matrixWorldInverse),
        this.projectionMatrix.copy(e.projectionMatrix),
        this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
        (this.coordinateSystem = e.coordinateSystem),
        this
      );
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e),
        this.matrixWorld.decompose(ep, tp, np),
        np.x === 1 && np.y === 1 && np.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(ep, tp, np.set(1, 1, 1)).invert();
    }
    updateWorldMatrix(e, t, n = !1) {
      let r = super.updateWorldMatrix(e, t, n);
      return (
        this.matrixWorld.decompose(ep, tp, np),
        np.x === 1 && np.y === 1 && np.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(ep, tp, np.set(1, 1, 1)).invert(),
        r
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  let ip = /*@__PURE__*/ new B(),
    ap = /*@__PURE__*/ new R(),
    op = /*@__PURE__*/ new R();
  var sp = class extends rp {
      constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
        super(),
          (this.isPerspectiveCamera = !0),
          (this.type = `PerspectiveCamera`),
          (this.fov = e),
          (this.zoom = 1),
          (this.near = n),
          (this.far = r),
          (this.focus = 10),
          (this.aspect = t),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix();
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.fov = e.fov),
          (this.zoom = e.zoom),
          (this.near = e.near),
          (this.far = e.far),
          (this.focus = e.focus),
          (this.aspect = e.aspect),
          (this.view = e.view === null ? null : Object.assign({}, e.view)),
          (this.filmGauge = e.filmGauge),
          (this.filmOffset = e.filmOffset),
          this
        );
      }
      setFocalLength(e) {
        let t = (0.5 * this.getFilmHeight()) / e;
        (this.fov = F * 2 * Math.atan(t)), this.updateProjectionMatrix();
      }
      getFocalLength() {
        let e = Math.tan(P * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / e;
      }
      getEffectiveFOV() {
        return F * 2 * Math.atan(Math.tan(P * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(e, t, n) {
        ip.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          t.set(ip.x, ip.y).multiplyScalar(-e / ip.z),
          ip.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          n.set(ip.x, ip.y).multiplyScalar(-e / ip.z);
      }
      getViewSize(e, t) {
        return this.getViewBounds(e, ap, op), t.subVectors(op, ap);
      }
      setViewOffset(e, t, n, r, i, a) {
        (this.aspect = e / t),
          this.view === null &&
            (this.view = {
              enabled: !0,
              fullWidth: 1,
              fullHeight: 1,
              offsetX: 0,
              offsetY: 0,
              width: 1,
              height: 1,
            }),
          (this.view.enabled = !0),
          (this.view.fullWidth = e),
          (this.view.fullHeight = t),
          (this.view.offsetX = n),
          (this.view.offsetY = r),
          (this.view.width = i),
          (this.view.height = a),
          this.updateProjectionMatrix();
      }
      clearViewOffset() {
        this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
      }
      updateProjectionMatrix() {
        let e = this.near,
          t = (e * Math.tan(P * 0.5 * this.fov)) / this.zoom,
          n = 2 * t,
          r = this.aspect * n,
          i = -0.5 * r,
          a = this.view;
        if (this.view !== null && this.view.enabled) {
          let e = a.fullWidth,
            o = a.fullHeight;
          (i += (a.offsetX * r) / e), (t -= (a.offsetY * n) / o), (r *= a.width / e), (n *= a.height / o);
        }
        let o = this.filmOffset;
        o !== 0 && (i += (e * o) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(
            i,
            i + r,
            t,
            t - n,
            e,
            this.far,
            this.coordinateSystem,
            this.reversedDepth,
          ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.fov = this.fov),
          (t.object.zoom = this.zoom),
          (t.object.near = this.near),
          (t.object.far = this.far),
          (t.object.focus = this.focus),
          (t.object.aspect = this.aspect),
          this.view !== null && (t.object.view = Object.assign({}, this.view)),
          (t.object.filmGauge = this.filmGauge),
          (t.object.filmOffset = this.filmOffset),
          t
        );
      }
    },
    cp = class extends _f {
      constructor() {
        super(new sp(50, 1, 0.5, 500)), (this.isSpotLightShadow = !0), (this.focus = 1), (this.aspect = 1);
      }
      updateMatrices(e) {
        let t = this.camera,
          n = F * 2 * e.angle * this.focus,
          r = (this.mapSize.width / this.mapSize.height) * this.aspect,
          i = e.distance || t.far;
        (n !== t.fov || r !== t.aspect || i !== t.far) &&
          ((t.fov = n), (t.aspect = r), (t.far = i), t.updateProjectionMatrix()),
          super.updateMatrices(e);
      }
      copy(e) {
        return super.copy(e), (this.focus = e.focus), (this.aspect = e.aspect), this;
      }
      toJSON() {
        let e = super.toJSON();
        return (e.focus = this.focus), (e.aspect = this.aspect), e;
      }
    },
    lp = class extends pf {
      constructor(e, t, n = 0, r = Math.PI / 3, i = 0, a = 2) {
        super(e, t),
          (this.isSpotLight = !0),
          (this.type = `SpotLight`),
          this.position.copy(W.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new W()),
          (this.distance = n),
          (this.angle = r),
          (this.penumbra = i),
          (this.decay = a),
          (this.map = null),
          (this.shadow = new cp());
      }
      get power() {
        return this.intensity * Math.PI;
      }
      set power(e) {
        this.intensity = e / Math.PI;
      }
      dispose() {
        super.dispose(), this.shadow.dispose();
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.distance = e.distance),
          (this.angle = e.angle),
          (this.penumbra = e.penumbra),
          (this.decay = e.decay),
          (this.target = e.target.clone()),
          (this.map = e.map),
          (this.shadow = e.shadow.clone()),
          this
        );
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.distance = this.distance),
          (t.object.angle = this.angle),
          (t.object.decay = this.decay),
          (t.object.penumbra = this.penumbra),
          (t.object.target = this.target.uuid),
          this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid),
          (t.object.shadow = this.shadow.toJSON()),
          t
        );
      }
    },
    up = class extends _f {
      constructor() {
        super(new sp(90, 1, 0.5, 500)), (this.isPointLightShadow = !0);
      }
    },
    dp = class extends pf {
      constructor(e, t, n = 0, r = 2) {
        super(e, t),
          (this.isPointLight = !0),
          (this.type = `PointLight`),
          (this.distance = n),
          (this.decay = r),
          (this.shadow = new up());
      }
      get power() {
        return this.intensity * 4 * Math.PI;
      }
      set power(e) {
        this.intensity = e / (4 * Math.PI);
      }
      dispose() {
        super.dispose(), this.shadow.dispose();
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.distance = e.distance),
          (this.decay = e.decay),
          (this.shadow = e.shadow.clone()),
          this
        );
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.distance = this.distance),
          (t.object.decay = this.decay),
          (t.object.shadow = this.shadow.toJSON()),
          t
        );
      }
    },
    fp = class extends rp {
      constructor(e = -1, t = 1, n = 1, r = -1, i = 0.1, a = 2e3) {
        super(),
          (this.isOrthographicCamera = !0),
          (this.type = `OrthographicCamera`),
          (this.zoom = 1),
          (this.view = null),
          (this.left = e),
          (this.right = t),
          (this.top = n),
          (this.bottom = r),
          (this.near = i),
          (this.far = a),
          this.updateProjectionMatrix();
      }
      copy(e, t) {
        return (
          super.copy(e, t),
          (this.left = e.left),
          (this.right = e.right),
          (this.top = e.top),
          (this.bottom = e.bottom),
          (this.near = e.near),
          (this.far = e.far),
          (this.zoom = e.zoom),
          (this.view = e.view === null ? null : Object.assign({}, e.view)),
          this
        );
      }
      setViewOffset(e, t, n, r, i, a) {
        this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
          (this.view.enabled = !0),
          (this.view.fullWidth = e),
          (this.view.fullHeight = t),
          (this.view.offsetX = n),
          (this.view.offsetY = r),
          (this.view.width = i),
          (this.view.height = a),
          this.updateProjectionMatrix();
      }
      clearViewOffset() {
        this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
      }
      updateProjectionMatrix() {
        let e = (this.right - this.left) / (2 * this.zoom),
          t = (this.top - this.bottom) / (2 * this.zoom),
          n = (this.right + this.left) / 2,
          r = (this.top + this.bottom) / 2,
          i = n - e,
          a = n + e,
          o = r + t,
          s = r - t;
        if (this.view !== null && this.view.enabled) {
          let e = (this.right - this.left) / this.view.fullWidth / this.zoom,
            t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          (i += e * this.view.offsetX),
            (a = i + e * this.view.width),
            (o -= t * this.view.offsetY),
            (s = o - t * this.view.height);
        }
        this.projectionMatrix.makeOrthographic(
          i,
          a,
          o,
          s,
          this.near,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (
          (t.object.zoom = this.zoom),
          (t.object.left = this.left),
          (t.object.right = this.right),
          (t.object.top = this.top),
          (t.object.bottom = this.bottom),
          (t.object.near = this.near),
          (t.object.far = this.far),
          this.view !== null && (t.object.view = Object.assign({}, this.view)),
          t
        );
      }
    },
    pp = class extends _f {
      constructor() {
        super(new fp(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0);
      }
    },
    mp = class extends pf {
      constructor(e, t) {
        super(e, t),
          (this.isDirectionalLight = !0),
          (this.type = `DirectionalLight`),
          this.position.copy(W.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new W()),
          (this.shadow = new pp());
      }
      dispose() {
        super.dispose(), this.shadow.dispose();
      }
      copy(e, t) {
        return super.copy(e, t), (this.target = e.target.clone()), (this.shadow = e.shadow.clone()), this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return (t.object.shadow = this.shadow.toJSON()), (t.object.target = this.target.uuid), t;
      }
    },
    hp = class {
      static extractUrlBase(e) {
        let t = e.lastIndexOf(`/`);
        return t === -1 ? `./` : e.slice(0, t + 1);
      }
      static resolveURL(e, t) {
        return typeof e != `string` || e === ``
          ? ``
          : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, `$1`)),
            /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
      }
    };
  let gp = /* @__PURE__ */ new WeakMap();
  var _p = class extends of {
    constructor(e) {
      super(e),
        (this.isImageBitmapLoader = !0),
        typeof createImageBitmap > `u` && O(`ImageBitmapLoader: createImageBitmap() not supported.`),
        typeof fetch > `u` && O(`ImageBitmapLoader: fetch() not supported.`),
        (this.options = { premultiplyAlpha: `none` }),
        (this._abortController = new AbortController());
    }
    setOptions(e) {
      return (this.options = e), this;
    }
    load(e, t, n, r) {
      e === void 0 && (e = ``), this.path !== void 0 && (e = this.path + e), (e = this.manager.resolveURL(e));
      let i = this,
        a = nf.get(`image-bitmap:${e}`);
      if (a !== void 0) {
        if ((i.manager.itemStart(e), a.then)) {
          a.then((n) => {
            gp.has(a) === !0
              ? (r && r(gp.get(a)), i.manager.itemError(e), i.manager.itemEnd(e))
              : (t && t(n), i.manager.itemEnd(e));
          });
          return;
        }
        setTimeout(function () {
          t && t(a), i.manager.itemEnd(e);
        }, 0);
        return;
      }
      let o = {};
      (o.credentials = this.withCredentials || this.crossOrigin !== `anonymous` ? `include` : `same-origin`),
        (o.headers = this.requestHeader),
        (o.priority = this.priority),
        (o.cache = this.cache),
        (o.signal =
          typeof AbortSignal.any == `function`
            ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
            : this._abortController.signal);
      let s = fetch(e, o)
        .then(function (e) {
          return e.blob();
        })
        .then(function (e) {
          return createImageBitmap(e, Object.assign({}, i.options, { colorSpaceConversion: `none` }));
        })
        .then(function (n) {
          return nf.add(`image-bitmap:${e}`, n), t && t(n), i.manager.itemEnd(e), n;
        })
        .catch(function (t) {
          r && r(t),
            gp.set(s, t),
            nf.remove(`image-bitmap:${e}`),
            i.manager.itemError(e),
            i.manager.itemEnd(e);
        });
      nf.add(`image-bitmap:${e}`, s), i.manager.itemStart(e);
    }
    abort() {
      return this._abortController.abort(), (this._abortController = new AbortController()), this;
    }
  };
  let em = /* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`, `g`),
    tm = /* @__PURE__ */ RegExp(
      `^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`,
    ),
    nm = [`material`, `materials`, `bones`, `map`],
    rm = [`__proto__`, `constructor`, `prototype`];
  var im = class {
      constructor(e, t, n) {
        let r = n || X.parseTrackName(t);
        (this._targetGroup = e), (this._bindings = e.subscribe_(t, r));
      }
      getValue(e, t) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_,
          r = this._bindings[n];
        r !== void 0 && r.getValue(e, t);
      }
      setValue(e, t) {
        let n = this._bindings;
        for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
      }
      bind() {
        let e = this._bindings;
        for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
      }
      unbind() {
        let e = this._bindings;
        for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
      }
    },
    X = class e {
      constructor(t, n, r) {
        (this.path = n),
          (this.parsedPath = r || e.parseTrackName(n)),
          (this.node = e.findNode(t, this.parsedPath.nodeName)),
          (this.rootNode = t),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound);
      }
      static create(t, n, r) {
        return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
      }
      static sanitizeNodeName(e) {
        return e.replace(/\s/g, `_`).replace(em, ``);
      }
      static parseTrackName(e) {
        let t = tm.exec(e);
        if (t === null) throw Error(`THREE.PropertyBinding: Cannot parse trackName: ` + e);
        let n = {
            nodeName: t[2],
            objectName: t[3],
            objectIndex: t[4],
            propertyName: t[5],
            propertyIndex: t[6],
          },
          r = n.nodeName && n.nodeName.lastIndexOf(`.`);
        if (r !== void 0 && r !== -1) {
          let e = n.nodeName.substring(r + 1);
          nm.indexOf(e) !== -1 && ((n.nodeName = n.nodeName.substring(0, r)), (n.objectName = e));
        }
        if (n.propertyName === null || n.propertyName.length === 0)
          throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: ` + e);
        return n;
      }
      static findNode(e, t) {
        if (t === void 0 || t === `` || t === `.` || t === -1 || t === e.name || t === e.uuid) return e;
        if (e.skeleton) {
          let n = e.skeleton.getBoneByName(t);
          if (n !== void 0) return n;
        }
        if (e.children) {
          let n = function (e) {
              for (let r = 0; r < e.length; r++) {
                let i = e[r];
                if (i.name === t || i.uuid === t) return i;
                let a = n(i.children);
                if (a) return a;
              }
              return null;
            },
            r = n(e.children);
          if (r) return r;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(e, t) {
        e[t] = this.targetObject[this.propertyName];
      }
      _getValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
      }
      _getValue_arrayElement(e, t) {
        e[t] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(e, t) {
        this.resolvedProperty.toArray(e, t);
      }
      _setValue_direct(e, t) {
        this.targetObject[this.propertyName] = e[t];
      }
      _setValue_direct_setNeedsUpdate(e, t) {
        (this.targetObject[this.propertyName] = e[t]), (this.targetObject.needsUpdate = !0);
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
        (this.targetObject[this.propertyName] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0);
      }
      _setValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
      }
      _setValue_array_setNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(e, t) {
        this.resolvedProperty[this.propertyIndex] = e[t];
      }
      _setValue_arrayElement_setNeedsUpdate(e, t) {
        (this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.needsUpdate = !0);
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
        (this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0);
      }
      _setValue_fromArray(e, t) {
        this.resolvedProperty.fromArray(e, t);
      }
      _setValue_fromArray_setNeedsUpdate(e, t) {
        this.resolvedProperty.fromArray(e, t), (this.targetObject.needsUpdate = !0);
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
        this.resolvedProperty.fromArray(e, t), (this.targetObject.matrixWorldNeedsUpdate = !0);
      }
      _getValue_unbound(e, t) {
        this.bind(), this.getValue(e, t);
      }
      _setValue_unbound(e, t) {
        this.bind(), this.setValue(e, t);
      }
      bind() {
        let t = this.node,
          n = this.parsedPath,
          r = n.objectName,
          i = n.propertyName,
          a = n.propertyIndex;
        if (
          (t || ((t = e.findNode(this.rootNode, n.nodeName)), (this.node = t)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !t)
        ) {
          O(`PropertyBinding: No target node found for track: ` + this.path + `.`);
          return;
        }
        if (rm.includes(r) || rm.includes(n.objectIndex) || rm.includes(i) || rm.includes(a)) {
          k(`PropertyBinding: Can not bind to unsafe property for track: ` + this.path + `.`);
          return;
        }
        if (r) {
          let e = n.objectIndex;
          switch (r) {
            case `materials`:
              if (!t.material) {
                k(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
                return;
              }
              if (!t.material.materials) {
                k(
                  `PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,
                  this,
                );
                return;
              }
              t = t.material.materials;
              break;
            case `bones`:
              if (!t.skeleton) {
                k(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`, this);
                return;
              }
              t = t.skeleton.bones;
              for (let n = 0; n < t.length; n++)
                if (t[n].name === e) {
                  e = n;
                  break;
                }
              break;
            case `map`:
              if (`map` in t) {
                t = t.map;
                break;
              }
              if (!t.material) {
                k(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
                return;
              }
              if (!t.material.map) {
                k(
                  `PropertyBinding: Can not bind to material.map as node.material does not have a map.`,
                  this,
                );
                return;
              }
              t = t.material.map;
              break;
            default:
              if (t[r] === void 0) {
                k(`PropertyBinding: Can not bind to objectName of node undefined.`, this);
                return;
              }
              t = t[r];
          }
          if (e !== void 0) {
            if (t[e] === void 0) {
              k(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`, this, t);
              return;
            }
            t = t[e];
          }
        }
        let o = t[i];
        if (o === void 0) {
          k(
            `PropertyBinding: Trying to update property for track: ` +
              n.nodeName +
              `.` +
              i +
              ` but it wasn't found.`,
            t,
          );
          return;
        }
        let s = this.Versioning.None;
        (this.targetObject = t),
          t.isMaterial === !0
            ? (s = this.Versioning.NeedsUpdate)
            : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate);
        let c = this.BindingType.Direct;
        if (a !== void 0) {
          if (i === `morphTargetInfluences`) {
            if (!t.geometry) {
              k(
                `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,
                this,
              );
              return;
            }
            if (!t.geometry.morphAttributes) {
              k(
                `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,
                this,
              );
              return;
            }
            t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
          }
          if (o[a] === void 0) {
            k(
              `PropertyBinding: Trying to update property index for track: ` +
                this.path +
                ` but it wasn't found.`,
              t,
            );
            return;
          }
          (c = this.BindingType.ArrayElement), (this.resolvedProperty = o), (this.propertyIndex = a);
        } else
          o.fromArray !== void 0 && o.toArray !== void 0
            ? ((c = this.BindingType.HasFromToArray), (this.resolvedProperty = o))
            : Array.isArray(o)
              ? ((c = this.BindingType.EntireArray), (this.resolvedProperty = o))
              : (this.propertyName = i);
        (this.getValue = this.GetterByBindingType[c]),
          (this.setValue = this.SetterByBindingTypeAndVersioning[c][s]);
      }
      unbind() {
        (this.node = null),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound);
      }
    };
  (X.Composite = im),
    (X.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }),
    (X.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }),
    (X.prototype.GetterByBindingType = [
      X.prototype._getValue_direct,
      X.prototype._getValue_array,
      X.prototype._getValue_arrayElement,
      X.prototype._getValue_toArray,
    ]),
    (X.prototype.SetterByBindingTypeAndVersioning = [
      [
        X.prototype._setValue_direct,
        X.prototype._setValue_direct_setNeedsUpdate,
        X.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
      ],
      [
        X.prototype._setValue_array,
        X.prototype._setValue_array_setNeedsUpdate,
        X.prototype._setValue_array_setMatrixWorldNeedsUpdate,
      ],
      [
        X.prototype._setValue_arrayElement,
        X.prototype._setValue_arrayElement_setNeedsUpdate,
        X.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
      ],
      [
        X.prototype._setValue_fromArray,
        X.prototype._setValue_fromArray_setNeedsUpdate,
        X.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
      ],
    ]),
    class {
      static {
        this.prototype.isMatrix2 = !0;
      }
      constructor(e, t, n, r) {
        (this.elements = [1, 0, 0, 1]), e !== void 0 && this.set(e, t, n, r);
      }
      identity() {
        return this.set(1, 0, 0, 1), this;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
        return this;
      }
      set(e, t, n, r) {
        let i = this.elements;
        return (i[0] = e), (i[2] = t), (i[1] = n), (i[3] = r), this;
      }
    },
    typeof __THREE_DEVTOOLS__ < `u` &&
      __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`, { detail: { revision: `188` } })),
    typeof window < `u` &&
      (window.__THREE__
        ? O(`WARNING: Multiple instances of Three.js being imported.`)
        : (window.__THREE__ = `188`)),
    new Int32Array(/* @__PURE__ */ new Float64Array(1).buffer);
  function am(e, t) {
    if (t === 0)
      return (
        console.warn(
          `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`,
        ),
        e
      );
    if (t === 2 || t === 1) {
      let n = e.getIndex();
      if (n === null) {
        let t = [],
          r = e.getAttribute(`position`);
        if (r !== void 0) {
          for (let e = 0; e < r.count; e++) t.push(e);
          e.setIndex(t), (n = e.getIndex());
        } else
          return (
            console.error(
              `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`,
            ),
            e
          );
      }
      let r = n.count - 2,
        i = [];
      if (t === 2) for (let e = 1; e <= r; e++) i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1));
      else
        for (let e = 0; e < r; e++)
          e % 2 == 0
            ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2)))
            : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
      return (
        i.length / 3 !== r &&
          console.error(
            `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`,
          ),
        e.setIndex(i),
        e.clearGroups(),
        e
      );
    }
    return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`, t), e;
  }
  function om(e) {
    let t = /* @__PURE__ */ new Map(),
      n = /* @__PURE__ */ new Map(),
      r = e.clone();
    return (
      sm(e, r, function (e, r) {
        t.set(r, e), n.set(e, r);
      }),
      r.traverse(function (e) {
        if (!e.isSkinnedMesh) return;
        let r = e,
          i = t.get(e),
          a = i.skeleton.bones;
        (r.skeleton = i.skeleton.clone()),
          r.bindMatrix.copy(i.bindMatrix),
          (r.skeleton.bones = a.map(function (e) {
            return n.get(e);
          })),
          r.bind(r.skeleton, r.bindMatrix);
      }),
      r
    );
  }
  function sm(e, t, n) {
    n(e, t);
    for (let r = 0; r < e.children.length; r++) sm(e.children[r], t.children[r], n);
  }
  var cm = class extends of {
    constructor(e) {
      super(e),
        (this.dracoLoader = null),
        (this.ktx2Loader = null),
        (this.meshoptDecoder = null),
        (this.pluginCallbacks = []),
        this.register(function (e) {
          return new pm(e);
        }),
        this.register(function (e) {
          return new mm(e);
        }),
        this.register(function (e) {
          return new hm(e);
        }),
        this.register(function (e) {
          return new oh(e);
        }),
        this.register(function (e) {
          return new sh(e);
        }),
        this.register(function (e) {
          return new ch(e);
        }),
        this.register(function (e) {
          return new _m(e);
        }),
        this.register(function (e) {
          return new eh(e);
        }),
        this.register(function (e) {
          return new th(e);
        }),
        this.register(function (e) {
          return new nh(e);
        }),
        this.register(function (e) {
          return new fm(e);
        }),
        this.register(function (e) {
          return new rh(e);
        }),
        this.register(function (e) {
          return new gm(e);
        }),
        this.register(function (e) {
          return new ah(e);
        }),
        this.register(function (e) {
          return new ih(e);
        }),
        this.register(function (e) {
          return new um(e);
        }),
        this.register(function (e) {
          return new lh(e, Q.EXT_MESHOPT_COMPRESSION);
        }),
        this.register(function (e) {
          return new lh(e, Q.KHR_MESHOPT_COMPRESSION);
        }),
        this.register(function (e) {
          return new uh(e);
        });
    }
    load(e, t, n, r) {
      let i = this,
        a;
      if (this.resourcePath !== ``) a = this.resourcePath;
      else if (this.path !== ``) {
        let t = hp.extractUrlBase(e);
        a = hp.resolveURL(t, this.path);
      } else a = hp.extractUrlBase(e);
      this.manager.itemStart(e);
      let o = function (t) {
          r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e);
        },
        s = new lf(this.manager);
      s.setPriority(this.priority),
        s.setCache(this.cache),
        s.setPath(this.path),
        s.setResponseType(`arraybuffer`),
        s.setRequestHeader(this.requestHeader),
        s.setWithCredentials(this.withCredentials),
        s.load(
          e,
          function (n) {
            try {
              i.parse(
                n,
                a,
                function (n) {
                  t(n), i.manager.itemEnd(e);
                },
                o,
              );
            } catch (e) {
              o(e);
            }
          },
          n,
          o,
        );
    }
    setDRACOLoader(e) {
      return (this.dracoLoader = e), this;
    }
    setKTX2Loader(e) {
      return (this.ktx2Loader = e), this;
    }
    setMeshoptDecoder(e) {
      return (this.meshoptDecoder = e), this;
    }
    register(e) {
      return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
    }
    unregister(e) {
      return (
        this.pluginCallbacks.indexOf(e) !== -1 &&
          this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
        this
      );
    }
    parse(e, t, n, r) {
      let i,
        a = {},
        o = {},
        s = new TextDecoder();
      if (typeof e == `string`) i = JSON.parse(e);
      else if (e instanceof ArrayBuffer) {
        if (s.decode(new Uint8Array(e, 0, 4)) === dh) {
          try {
            a[Q.KHR_BINARY_GLTF] = new ph(e);
          } catch (e) {
            r && r(e);
            return;
          }
          i = JSON.parse(a[Q.KHR_BINARY_GLTF].content);
        } else i = JSON.parse(s.decode(e));
      } else i = e;
      if (i.asset === void 0 || i.asset.version[0] < 2) {
        r &&
          r(/* @__PURE__ */ Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));
        return;
      }
      let c = new r_(i, {
        path: t || this.resourcePath || ``,
        crossOrigin: this.crossOrigin,
        priority: this.priority,
        cache: this.cache,
        withCredentials: this.withCredentials,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder,
      });
      c.fileLoader.setRequestHeader(this.requestHeader);
      for (let e = 0; e < this.pluginCallbacks.length; e++) {
        let t = this.pluginCallbacks[e](c);
        t.name || console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),
          (o[t.name] = t),
          (a[t.name] = !0);
      }
      if (i.extensionsUsed)
        for (let e = 0; e < i.extensionsUsed.length; ++e) {
          let t = i.extensionsUsed[e],
            n = i.extensionsRequired || [];
          switch (t) {
            case Q.KHR_MATERIALS_UNLIT:
              a[t] = new dm();
              break;
            case Q.KHR_DRACO_MESH_COMPRESSION:
              a[t] = new mh(i, this.dracoLoader);
              break;
            case Q.KHR_TEXTURE_TRANSFORM:
              a[t] = new hh();
              break;
            case Q.KHR_MESH_QUANTIZATION:
              a[t] = new gh();
              break;
            default:
              n.indexOf(t) >= 0 &&
                o[t] === void 0 &&
                console.warn(`THREE.GLTFLoader: Unknown extension "` + t + `".`);
          }
        }
      c.setExtensions(a), c.setPlugins(o), c.parse(n, r);
    }
    parseAsync(e, t) {
      let n = this;
      return new Promise(function (r, i) {
        n.parse(e, t, r, i);
      });
    }
  };
  function lm() {
    let e = {};
    return {
      get: function (t) {
        return e[t];
      },
      add: function (t, n) {
        e[t] = n;
      },
      remove: function (t) {
        delete e[t];
      },
      removeAll: function () {
        e = {};
      },
    };
  }
  function Z(e, t, n) {
    let r = e.json.materials[t];
    return r.extensions && r.extensions[n] ? r.extensions[n] : null;
  }
  let Q = {
    KHR_BINARY_GLTF: `KHR_binary_glTF`,
    KHR_DRACO_MESH_COMPRESSION: `KHR_draco_mesh_compression`,
    KHR_LIGHTS_PUNCTUAL: `KHR_lights_punctual`,
    KHR_MATERIALS_CLEARCOAT: `KHR_materials_clearcoat`,
    KHR_MATERIALS_DIFFUSE_ROUGHNESS: `KHR_materials_diffuse_roughness`,
    KHR_MATERIALS_DISPERSION: `KHR_materials_dispersion`,
    KHR_MATERIALS_IOR: `KHR_materials_ior`,
    KHR_MATERIALS_SHEEN: `KHR_materials_sheen`,
    KHR_MATERIALS_SPECULAR: `KHR_materials_specular`,
    KHR_MATERIALS_TRANSMISSION: `KHR_materials_transmission`,
    KHR_MATERIALS_IRIDESCENCE: `KHR_materials_iridescence`,
    KHR_MATERIALS_ANISOTROPY: `KHR_materials_anisotropy`,
    KHR_MATERIALS_UNLIT: `KHR_materials_unlit`,
    KHR_MATERIALS_VOLUME: `KHR_materials_volume`,
    KHR_TEXTURE_BASISU: `KHR_texture_basisu`,
    KHR_TEXTURE_TRANSFORM: `KHR_texture_transform`,
    KHR_MESH_QUANTIZATION: `KHR_mesh_quantization`,
    KHR_MATERIALS_EMISSIVE_STRENGTH: `KHR_materials_emissive_strength`,
    EXT_MATERIALS_BUMP: `EXT_materials_bump`,
    EXT_TEXTURE_WEBP: `EXT_texture_webp`,
    EXT_TEXTURE_AVIF: `EXT_texture_avif`,
    EXT_MESHOPT_COMPRESSION: `EXT_meshopt_compression`,
    KHR_MESHOPT_COMPRESSION: `KHR_meshopt_compression`,
    EXT_MESH_GPU_INSTANCING: `EXT_mesh_gpu_instancing`,
  };
  var um = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_LIGHTS_PUNCTUAL), (this.cache = { refs: {}, uses: {} });
      }
      _markDefs() {
        let e = this.parser,
          t = this.parser.json.nodes || [];
        for (let n = 0, r = t.length; n < r; n++) {
          let r = t[n];
          r.extensions &&
            r.extensions[this.name] &&
            r.extensions[this.name].light !== void 0 &&
            e._addNodeRef(this.cache, r.extensions[this.name].light);
        }
      }
      _loadLight(e) {
        let t = this.parser,
          n = `light:` + e,
          r = t.cache.get(n);
        if (r) return r;
        let i = t.json,
          a = (((i.extensions && i.extensions[this.name]) || {}).lights || [])[e],
          o,
          s = new G(0xffffff);
        a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], _);
        let c = a.range === void 0 ? 0 : a.range;
        switch (a.type) {
          case `directional`:
            (o = new mp(s)).target.position.set(0, 0, -1), o.add(o.target);
            break;
          case `point`:
            (o = new dp(s)), (o.distance = c);
            break;
          case `spot`:
            (o = new lp(s)),
              (o.distance = c),
              (a.spot = a.spot || {}),
              (a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle),
              (a.spot.outerConeAngle =
                a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle),
              (o.angle = a.spot.outerConeAngle),
              (o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle),
              o.target.position.set(0, 0, -1),
              o.add(o.target);
            break;
          default:
            throw Error(`THREE.GLTFLoader: Unexpected light type: ` + a.type);
        }
        return (
          o.position.set(0, 0, 0),
          pg(o, a),
          a.intensity !== void 0 && (o.intensity = a.intensity),
          (o.name = t.createUniqueName(a.name || `light_` + e)),
          (r = Promise.resolve(o)),
          t.cache.add(n, r),
          r
        );
      }
      getDependency(e, t) {
        if (e === `light`) return this._loadLight(t);
      }
      createNodeAttachment(e) {
        let t = this,
          n = this.parser,
          r = n.json.nodes[e],
          i = ((r.extensions && r.extensions[this.name]) || {}).light;
        return i === void 0
          ? null
          : this._loadLight(i).then(function (e) {
              return n._getNodeRef(t.cache, i, e);
            });
      }
    },
    dm = class {
      constructor() {
        this.name = Q.KHR_MATERIALS_UNLIT;
      }
      getMaterialType() {
        return fo;
      }
      extendParams(e, t, n) {
        let r = [];
        (e.color = new G(1, 1, 1)), (e.opacity = 1);
        let i = t.pbrMetallicRoughness;
        if (i) {
          if (Array.isArray(i.baseColorFactor)) {
            let t = i.baseColorFactor;
            e.color.setRGB(t[0], t[1], t[2], _), (e.opacity = t[3]);
          }
          i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, `map`, i.baseColorTexture, g));
        }
        return Promise.all(r);
      }
    },
    fm = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_EMISSIVE_STRENGTH);
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        return (
          n === null || (n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength)),
          Promise.resolve()
        );
      }
    },
    pm = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_CLEARCOAT);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        if (
          (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor),
          n.clearcoatTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `clearcoatMap`, n.clearcoatTexture)),
          n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor),
          n.clearcoatRoughnessTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `clearcoatRoughnessMap`, n.clearcoatRoughnessTexture)),
          n.clearcoatNormalTexture !== void 0 &&
            (r.push(this.parser.assignTexture(t, `clearcoatNormalMap`, n.clearcoatNormalTexture)),
            n.clearcoatNormalTexture.scale !== void 0))
        ) {
          let e = n.clearcoatNormalTexture.scale;
          t.clearcoatNormalScale = new R(e, e);
        }
        return Promise.all(r);
      }
    },
    mm = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        return (
          (t.diffuseRoughness = n.diffuseRoughnessFactor === void 0 ? 0 : n.diffuseRoughnessFactor),
          n.diffuseRoughnessTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `diffuseRoughnessMap`, n.diffuseRoughnessTexture)),
          Promise.all(r)
        );
      }
    },
    hm = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_DISPERSION);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        return n === null || (t.dispersion = n.dispersion === void 0 ? 0 : n.dispersion), Promise.resolve();
      }
    },
    gm = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_IRIDESCENCE);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        return (
          n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor),
          n.iridescenceTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `iridescenceMap`, n.iridescenceTexture)),
          n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor),
          n.iridescenceThicknessMinimum !== void 0 &&
            (t.iridescenceThicknessMinimum = n.iridescenceThicknessMinimum),
          n.iridescenceThicknessMaximum !== void 0 &&
            (t.iridescenceThicknessMaximum = n.iridescenceThicknessMaximum),
          n.iridescenceThicknessTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `iridescenceThicknessMap`, n.iridescenceThicknessTexture)),
          Promise.all(r)
        );
      }
    },
    _m = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_SHEEN);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        if (
          ((t.sheenColor = new G(0, 0, 0)),
          (t.sheenRoughness = 0),
          (t.sheen = 1),
          n.sheenColorFactor !== void 0)
        ) {
          let e = n.sheenColorFactor;
          t.sheenColor.setRGB(e[0], e[1], e[2], _);
        }
        return (
          n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor),
          n.sheenColorTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `sheenColorMap`, n.sheenColorTexture, g)),
          n.sheenRoughnessTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `sheenRoughnessMap`, n.sheenRoughnessTexture)),
          Promise.all(r)
        );
      }
    },
    eh = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_TRANSMISSION);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        return (
          n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor),
          n.transmissionTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `transmissionMap`, n.transmissionTexture)),
          Promise.all(r)
        );
      }
    },
    th = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_VOLUME);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        (t.thickness = n.thicknessFactor === void 0 ? 0 : n.thicknessFactor),
          n.thicknessTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `thicknessMap`, n.thicknessTexture)),
          (t.attenuationDistance = n.attenuationDistance || 1 / 0);
        let i = n.attenuationColor || [1, 1, 1];
        return (t.attenuationColor = new G().setRGB(i[0], i[1], i[2], _)), Promise.all(r);
      }
    },
    nh = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_IOR);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        return (
          n === null || ((t.ior = n.ior === void 0 ? 1.5 : n.ior), t.ior === 0 && (t.ior = 1e3)),
          Promise.resolve()
        );
      }
    },
    rh = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_SPECULAR);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        (t.specularIntensity = n.specularFactor === void 0 ? 1 : n.specularFactor),
          n.specularTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `specularIntensityMap`, n.specularTexture));
        let i = n.specularColorFactor || [1, 1, 1];
        return (
          (t.specularColor = new G().setRGB(i[0], i[1], i[2], _)),
          n.specularColorTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `specularColorMap`, n.specularColorTexture, g)),
          Promise.all(r)
        );
      }
    },
    ih = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.EXT_MATERIALS_BUMP);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        return (
          (t.bumpScale = n.bumpFactor === void 0 ? 1 : n.bumpFactor),
          n.bumpTexture !== void 0 && r.push(this.parser.assignTexture(t, `bumpMap`, n.bumpTexture)),
          Promise.all(r)
        );
      }
    },
    ah = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_MATERIALS_ANISOTROPY);
      }
      getMaterialType(e) {
        return Z(this.parser, e, this.name) === null ? null : du;
      }
      extendMaterialParams(e, t) {
        let n = Z(this.parser, e, this.name);
        if (n === null) return Promise.resolve();
        let r = [];
        return (
          n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength),
          n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation),
          n.anisotropyTexture !== void 0 &&
            r.push(this.parser.assignTexture(t, `anisotropyMap`, n.anisotropyTexture)),
          Promise.all(r)
        );
      }
    },
    oh = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.KHR_TEXTURE_BASISU);
      }
      loadTexture(e) {
        let t = this.parser,
          n = t.json,
          r = n.textures[e];
        if (!r.extensions || !r.extensions[this.name]) return null;
        let i = r.extensions[this.name],
          a = t.options.ktx2Loader;
        if (!a) {
          if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
            throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);
          return null;
        }
        return t.loadTextureImage(e, i.source, a);
      }
    },
    sh = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.EXT_TEXTURE_WEBP);
      }
      loadTexture(e) {
        let t = this.name,
          n = this.parser,
          r = n.json,
          i = r.textures[e];
        if (!i.extensions || !i.extensions[t]) return null;
        let a = i.extensions[t],
          o = r.images[a.source],
          s = n.textureLoader;
        if (o.uri) {
          let e = n.options.manager.getHandler(o.uri);
          e !== null && (s = e);
        }
        return n.loadTextureImage(e, a.source, s);
      }
    },
    ch = class {
      constructor(e) {
        (this.parser = e), (this.name = Q.EXT_TEXTURE_AVIF);
      }
      loadTexture(e) {
        let t = this.name,
          n = this.parser,
          r = n.json,
          i = r.textures[e];
        if (!i.extensions || !i.extensions[t]) return null;
        let a = i.extensions[t],
          o = r.images[a.source],
          s = n.textureLoader;
        if (o.uri) {
          let e = n.options.manager.getHandler(o.uri);
          e !== null && (s = e);
        }
        return n.loadTextureImage(e, a.source, s);
      }
    },
    lh = class {
      constructor(e, t) {
        (this.name = t), (this.parser = e);
      }
      loadBufferView(e) {
        let t = this.parser.json,
          n = t.bufferViews[e];
        if (n.extensions && n.extensions[this.name]) {
          let e = n.extensions[this.name],
            r = this.parser.getDependency(`buffer`, e.buffer),
            i = this.parser.options.meshoptDecoder;
          if (!i || !i.supported) {
            if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
              throw Error(
                `THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`,
              );
            return null;
          }
          return r.then(function (t) {
            let n = e.byteOffset || 0,
              r = e.byteLength || 0,
              a = e.count,
              o = e.byteStride,
              s = new Uint8Array(t, n, r);
            return i.decodeGltfBufferAsync
              ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function (e) {
                  return e.buffer;
                })
              : i.ready.then(function () {
                  let t = new ArrayBuffer(a * o);
                  return i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t;
                });
          });
        }
        return null;
      }
    },
    uh = class {
      constructor(e) {
        (this.name = Q.EXT_MESH_GPU_INSTANCING), (this.parser = e);
      }
      createNodeMesh(e) {
        let t = this.parser.json,
          n = t.nodes[e];
        if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
        let r = t.meshes[n.mesh];
        for (let e of r.primitives)
          if (
            e.mode !== ng.TRIANGLES &&
            e.mode !== ng.TRIANGLE_STRIP &&
            e.mode !== ng.TRIANGLE_FAN &&
            e.mode !== void 0
          )
            return null;
        let i = n.extensions[this.name].attributes,
          a = [],
          o = {};
        for (let e in i) a.push(this.parser.getDependency(`accessor`, i[e]).then((t) => ((o[e] = t), o[e])));
        return a.length < 1
          ? null
          : (a.push(this.parser.createNodeMesh(e)),
            Promise.all(a).then((e) => {
              let t = e.pop(),
                n = t.isGroup ? t.children : [t],
                r = e[0].count,
                i = [];
              for (let e of n) {
                let t = new H(),
                  n = new B(),
                  a = new z(),
                  s = new B(1, 1, 1),
                  c = new nl(e.geometry, e.material, r);
                for (let e = 0; e < r; e++)
                  o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e),
                    o.ROTATION && a.fromBufferAttribute(o.ROTATION, e),
                    o.SCALE && s.fromBufferAttribute(o.SCALE, e),
                    c.setMatrixAt(e, t.compose(n, a, s));
                let l = null;
                for (let e in o)
                  if (e === `_COLOR_0`) {
                    let t = o[e];
                    c.instanceColor = new fc(t.array, t.itemSize, t.normalized);
                  } else if (e !== `TRANSLATION` && e !== `ROTATION` && e !== `SCALE`) {
                    if (l === null) {
                      let e = c.geometry;
                      (l = new ma()), (l.name = e.name);
                      for (let t in e.attributes) l.setAttribute(t, e.attributes[t]);
                      for (let t in e.morphAttributes) l.morphAttributes[t] = e.morphAttributes[t];
                      e.index !== null && l.setIndex(e.index),
                        (l.morphTargetsRelative = e.morphTargetsRelative);
                      for (let t of e.groups) l.addGroup(t.start, t.count, t.materialIndex);
                      e.boundingBox !== null && (l.boundingBox = e.boundingBox.clone()),
                        e.boundingSphere !== null && (l.boundingSphere = e.boundingSphere.clone()),
                        (l.drawRange.start = e.drawRange.start),
                        (l.drawRange.count = e.drawRange.count),
                        (l.userData = Object.assign({}, e.userData)),
                        (c.geometry = l);
                    }
                    let t = o[e];
                    l.setAttribute(e, new fc(t.array, t.itemSize, t.normalized));
                  }
                W.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c);
              }
              return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
            }));
      }
    };
  let dh = `glTF`,
    fh = { JSON: 0x4e4f534a, BIN: 5130562 };
  var ph = class {
      constructor(e) {
        (this.name = Q.KHR_BINARY_GLTF), (this.content = null), (this.body = null);
        let t = new DataView(e, 0, 12),
          n = new TextDecoder();
        if (
          ((this.header = {
            magic: n.decode(new Uint8Array(e.slice(0, 4))),
            version: t.getUint32(4, !0),
            length: t.getUint32(8, !0),
          }),
          this.header.magic !== dh)
        )
          throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);
        if (this.header.version < 2) throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);
        let r = this.header.length - 12,
          i = new DataView(e, 12),
          a = 0;
        for (; a < r; ) {
          let t = i.getUint32(a, !0);
          a += 4;
          let r = i.getUint32(a, !0);
          if (((a += 4), r === fh.JSON)) {
            let r = new Uint8Array(e, 12 + a, t);
            this.content = n.decode(r);
          } else if (r === fh.BIN) {
            let n = 12 + a;
            this.body = e.slice(n, n + t);
          }
          a += t;
        }
        if (this.content === null) throw Error(`THREE.GLTFLoader: JSON content not found.`);
      }
    },
    mh = class {
      constructor(e, t) {
        if (!t) throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);
        (this.name = Q.KHR_DRACO_MESH_COMPRESSION),
          (this.json = e),
          (this.dracoLoader = t),
          this.dracoLoader.preload();
      }
      decodePrimitive(e, t) {
        let n = this.json,
          r = this.dracoLoader,
          i = e.extensions[this.name].bufferView,
          a = e.extensions[this.name].attributes,
          o = {},
          s = {},
          c = {};
        for (let e in a) {
          let t = sg[e] || e.toLowerCase();
          o[t] = a[e];
        }
        for (let t in e.attributes) {
          let r = sg[t] || t.toLowerCase();
          if (a[t] !== void 0) {
            let i = n.accessors[e.attributes[t]];
            (c[r] = rg[i.componentType].name), (s[r] = i.normalized === !0);
          }
        }
        return t.getDependency(`bufferView`, i).then(function (e) {
          return new Promise(function (t, n) {
            r.decodeDracoFile(
              e,
              function (e) {
                for (let t in e.attributes) {
                  let n = e.attributes[t],
                    r = s[t];
                  r !== void 0 && (n.normalized = r);
                }
                t(e);
              },
              o,
              c,
              _,
              n,
            );
          });
        });
      }
    },
    hh = class {
      constructor() {
        this.name = Q.KHR_TEXTURE_TRANSFORM;
      }
      extendTexture(e, t) {
        if (
          (t.texCoord === void 0 || t.texCoord === e.channel) &&
          t.offset === void 0 &&
          t.rotation === void 0 &&
          t.scale === void 0
        )
          return e;
        if (
          ((e = e.clone()),
          t.texCoord !== void 0 && (e.channel = t.texCoord),
          t.offset !== void 0 && e.offset.fromArray(t.offset),
          t.rotation !== void 0 && (e.rotation = t.rotation),
          t.scale !== void 0 && e.repeat.fromArray(t.scale),
          t.rotation !== void 0)
        ) {
          let t = Math.cos(e.rotation),
            n = Math.sin(e.rotation);
          e.matrix.set(
            e.repeat.x * t,
            e.repeat.y * n,
            e.offset.x,
            -e.repeat.x * n,
            e.repeat.y * t,
            e.offset.y,
            0,
            0,
            1,
          ),
            (e.matrixAutoUpdate = !1);
        }
        return (e.needsUpdate = !0), e;
      }
    },
    gh = class {
      constructor() {
        this.name = Q.KHR_MESH_QUANTIZATION;
      }
    },
    _h = class extends _u {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      copySampleValue_(e) {
        let t = this.resultBuffer,
          n = this.sampleValues,
          r = this.valueSize,
          i = e * r * 3 + r;
        for (let e = 0; e !== r; e++) t[e] = n[i + e];
        return t;
      }
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = o * 2,
          c = o * 3,
          l = r - t,
          u = (n - t) / l,
          d = u * u,
          f = d * u,
          p = e * c,
          m = p - c,
          h = -2 * f + 3 * d,
          g = f - d,
          _ = 1 - h,
          v = g - d + u;
        for (let e = 0; e !== o; e++) {
          let t = a[m + e + o],
            n = a[m + e + s] * l,
            r = a[p + e + o],
            c = a[p + e] * l;
          i[e] = _ * t + v * n + h * r + g * c;
        }
        return i;
      }
    };
  let eg = new z();
  var tg = class extends _h {
    interpolate_(e, t, n, r) {
      let i = super.interpolate_(e, t, n, r);
      return eg.fromArray(i).normalize().toArray(i), i;
    }
  };
  let ng = {
      FLOAT: 5126,
      FLOAT_MAT3: 35675,
      FLOAT_MAT4: 35676,
      FLOAT_VEC2: 35664,
      FLOAT_VEC3: 35665,
      FLOAT_VEC4: 35666,
      LINEAR: 9729,
      REPEAT: 10497,
      SAMPLER_2D: 35678,
      POINTS: 0,
      LINES: 1,
      LINE_LOOP: 2,
      LINE_STRIP: 3,
      TRIANGLES: 4,
      TRIANGLE_STRIP: 5,
      TRIANGLE_FAN: 6,
      UNSIGNED_BYTE: 5121,
      UNSIGNED_SHORT: 5123,
    },
    rg = {
      5120: Int8Array,
      5121: Uint8Array,
      5122: Int16Array,
      5123: Uint16Array,
      5125: Uint32Array,
      5126: Float32Array,
    },
    ig = { 9728: r, 9729: i, 9984: 1004, 9985: 1007, 9986: 1005, 9987: a },
    ag = { 33071: t, 33648: n, 10497: e },
    og = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
    sg = {
      POSITION: `position`,
      NORMAL: `normal`,
      TANGENT: `tangent`,
      TEXCOORD_0: `uv`,
      TEXCOORD_1: `uv1`,
      TEXCOORD_2: `uv2`,
      TEXCOORD_3: `uv3`,
      COLOR_0: `color`,
      WEIGHTS_0: `skinWeight`,
      JOINTS_0: `skinIndex`,
    },
    cg = {
      scale: `scale`,
      translation: `position`,
      rotation: `quaternion`,
      weights: `morphTargetInfluences`,
    },
    lg = { CUBICSPLINE: void 0, LINEAR: u, STEP: l },
    ug = { OPAQUE: `OPAQUE`, MASK: `MASK`, BLEND: `BLEND` };
  function dg(e) {
    return (
      e.DefaultMaterial === void 0 &&
        (e.DefaultMaterial = new uu({
          color: 0xffffff,
          emissive: 0,
          metalness: 1,
          roughness: 1,
          transparent: !1,
          depthTest: !0,
          side: 0,
        })),
      e.DefaultMaterial
    );
  }
  function fg(e, t, n) {
    for (let r in n.extensions)
      e[r] === void 0 &&
        ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
        (t.userData.gltfExtensions[r] = n.extensions[r]));
  }
  function pg(e, t) {
    t.extras !== void 0 &&
      (typeof t.extras == `object`
        ? Object.assign(e.userData, t.extras)
        : console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, ` + t.extras));
  }
  function mg(e, t, n) {
    let r = !1,
      i = !1,
      a = !1;
    for (let e = 0, n = t.length; e < n; e++) {
      let n = t[e];
      if (
        (n.POSITION !== void 0 && (r = !0),
        n.NORMAL !== void 0 && (i = !0),
        n.COLOR_0 !== void 0 && (a = !0),
        r && i && a)
      )
        break;
    }
    if (!r && !i && !a) return Promise.resolve(e);
    let o = [],
      s = [],
      c = [];
    for (let l = 0, u = t.length; l < u; l++) {
      let u = t[l];
      if (r) {
        let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency(`accessor`, u.POSITION);
        o.push(t);
      }
      if (i) {
        let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency(`accessor`, u.NORMAL);
        s.push(t);
      }
      if (a) {
        let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency(`accessor`, u.COLOR_0);
        c.push(t);
      }
    }
    return Promise.all([Promise.all(o), Promise.all(s), Promise.all(c)]).then(function (t) {
      let n = t[0],
        o = t[1],
        s = t[2];
      return (
        r && (e.morphAttributes.position = n),
        i && (e.morphAttributes.normal = o),
        a && (e.morphAttributes.color = s),
        (e.morphTargetsRelative = !0),
        e
      );
    });
  }
  function hg(e, t) {
    if ((e.updateMorphTargets(), t.weights !== void 0))
      for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
    if (t.extras && Array.isArray(t.extras.targetNames)) {
      let n = t.extras.targetNames;
      if (e.morphTargetInfluences.length === n.length) {
        e.morphTargetDictionary = {};
        for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
      } else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`);
    }
  }
  function gg(e) {
    let t,
      n = e.extensions && e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];
    if (
      ((t = n
        ? `draco:` + n.bufferView + `:` + n.indices + `:` + _g(n.attributes)
        : e.indices + `:` + _g(e.attributes) + `:` + e.mode),
      e.targets !== void 0)
    )
      for (let n = 0, r = e.targets.length; n < r; n++) t += `:` + _g(e.targets[n]);
    return t;
  }
  function _g(e) {
    let t = ``,
      n = Object.keys(e).sort();
    for (let r = 0, i = n.length; r < i; r++) t += n[r] + `:` + e[n[r]] + `;`;
    return t;
  }
  function e_(e) {
    switch (e) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`);
    }
  }
  function t_(e) {
    return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0
      ? `image/jpeg`
      : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0
        ? `image/webp`
        : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0
          ? `image/ktx2`
          : `image/png`;
  }
  let n_ = new H();
  var r_ = class {
    constructor(e = {}, t = {}) {
      (this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new lm()),
        (this.associations = /* @__PURE__ */ new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = { refs: {}, uses: {} }),
        (this.cameraCache = { refs: {}, uses: {} }),
        (this.lightCache = { refs: {}, uses: {} }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = /* @__PURE__ */ new Map());
      let n = !1,
        r = -1,
        i = !1,
        a = -1;
      if (typeof navigator < `u` && navigator.userAgent !== void 0) {
        let e = navigator.userAgent;
        n = /^((?!chrome|android).)*safari/i.test(e) === !0;
        let t = e.match(/Version\/(\d+)/);
        (r = n && t ? parseInt(t[1], 10) : -1),
          (i = e.indexOf(`Firefox`) > -1),
          (a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1);
      }
      typeof createImageBitmap > `u` || (n && r < 17) || (i && a < 98)
        ? ((this.textureLoader = new ff(this.options.manager)),
          this.textureLoader.setPriority(this.options.priority),
          this.textureLoader.setCache(this.options.cache))
        : ((this.textureLoader = new _p(this.options.manager)),
          this.textureLoader.setPriority(this.options.priority),
          this.textureLoader.setCache(this.options.cache)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setWithCredentials(this.options.withCredentials),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new lf(this.options.manager)),
        this.fileLoader.setPriority(this.options.priority),
        this.fileLoader.setCache(this.options.cache),
        this.fileLoader.setResponseType(`arraybuffer`),
        (this.options.withCredentials || this.options.crossOrigin === `use-credentials`) &&
          this.fileLoader.setWithCredentials(!0);
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      let n = this,
        r = this.json,
        i = this.extensions;
      this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              n.getDependencies(`scene`),
              n.getDependencies(`animation`),
              n.getDependencies(`camera`),
            ]);
          })
          .then(function (t) {
            let a = {
              scene: t[0][r.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: r.asset,
              parser: n,
              userData: {},
            };
            return (
              fg(i, a, r),
              pg(a, r),
              Promise.all(
                n._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(a);
                }),
              ).then(function () {
                for (let e of a.scenes) e.updateMatrixWorld();
                e(a);
              })
            );
          })
          .catch(t);
    }
    _markDefs() {
      let e = this.json.nodes || [],
        t = this.json.skins || [],
        n = this.json.meshes || [];
      for (let n = 0, r = t.length; n < r; n++) {
        let r = t[n].joints;
        for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
      }
      for (let t = 0, r = e.length; t < r; t++) {
        let r = e[t];
        r.mesh !== void 0 &&
          (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)),
          r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
      }
    }
    _addNodeRef(e, t) {
      t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n;
      let r = n.clone(),
        i = (e, t) => {
          let n = this.associations.get(e);
          n != null && this.associations.set(t, n);
          for (let [n, r] of e.children.entries()) i(r, t.children[n]);
        };
      return i(n, r), (r.name += `_instance_` + e.uses[t]++), r;
    }
    _invokeOne(e) {
      let t = Object.values(this.plugins);
      t.push(this);
      for (let n = 0; n < t.length; n++) {
        let r = e(t[n]);
        if (r) return r;
      }
      return null;
    }
    _invokeAll(e) {
      let t = Object.values(this.plugins);
      t.unshift(this);
      let n = [];
      for (let r = 0; r < t.length; r++) {
        let i = e(t[r]);
        i && n.push(i);
      }
      return n;
    }
    getDependency(e, t) {
      let n = e + `:` + t,
        r = this.cache.get(n);
      if (!r) {
        switch (e) {
          case `scene`:
            r = this.loadScene(t);
            break;
          case `node`:
            r = this._invokeOne(function (e) {
              return e.loadNode && e.loadNode(t);
            });
            break;
          case `mesh`:
            r = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case `accessor`:
            r = this.loadAccessor(t);
            break;
          case `bufferView`:
            r = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case `buffer`:
            r = this.loadBuffer(t);
            break;
          case `material`:
            r = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case `texture`:
            r = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case `skin`:
            r = this.loadSkin(t);
            break;
          case `animation`:
            r = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case `camera`:
            r = this.loadCamera(t);
            break;
          default:
            if (
              !(r = this._invokeOne(function (n) {
                return n != this && n.getDependency && n.getDependency(e, t);
              }))
            )
              throw Error(`Unknown type: ` + e);
        }
        this.cache.add(n, r);
      }
      return r;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        let n = this,
          r = this.json[e + (e === `mesh` ? `es` : `s`)] || [];
        (t = Promise.all(
          r.map(function (t, r) {
            return n.getDependency(e, r);
          }),
        )),
          this.cache.add(e, t);
      }
      return t;
    }
    loadBuffer(e) {
      let t = this.json.buffers[e],
        n = this.fileLoader;
      if (t.type && t.type !== `arraybuffer`)
        throw Error(`THREE.GLTFLoader: ` + t.type + ` buffer type is not supported.`);
      if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);
      let r = this.options;
      return new Promise(function (e, i) {
        n.load(hp.resolveURL(t.uri, r.path), e, void 0, function () {
          i(/* @__PURE__ */ Error(`THREE.GLTFLoader: Failed to load buffer "` + t.uri + `".`));
        });
      });
    }
    loadBufferView(e) {
      let t = this.json.bufferViews[e];
      return this.getDependency(`buffer`, t.buffer).then(function (e) {
        let n = t.byteLength || 0,
          r = t.byteOffset || 0;
        return e.slice(r, r + n);
      });
    }
    loadAccessor(e) {
      let t = this,
        n = this.json,
        r = this.json.accessors[e];
      if (r.bufferView === void 0 && r.sparse === void 0) {
        let e = og[r.type],
          t = rg[r.componentType],
          n = r.normalized === !0,
          i = new t(r.count * e);
        return Promise.resolve(new J(i, e, n));
      }
      let i = [];
      return (
        r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency(`bufferView`, r.bufferView)),
        r.sparse !== void 0 &&
          (i.push(this.getDependency(`bufferView`, r.sparse.indices.bufferView)),
          i.push(this.getDependency(`bufferView`, r.sparse.values.bufferView))),
        Promise.all(i).then(function (e) {
          let i = e[0],
            a = og[r.type],
            o = rg[r.componentType],
            s = o.BYTES_PER_ELEMENT,
            c = s * a,
            l = r.byteOffset || 0,
            u = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride,
            d = r.normalized === !0,
            f,
            p;
          if (u && u !== c) {
            let e = Math.floor(l / u),
              n = `InterleavedBuffer:` + r.bufferView + `:` + r.componentType + `:` + e + `:` + r.count,
              c = t.cache.get(n);
            c || ((f = new o(i, e * u, (r.count * u) / s)), (c = new ha(f, u / s)), t.cache.add(n, c)),
              (p = new _a(c, a, (l % u) / s, d));
          } else (f = i === null ? new o(r.count * a) : new o(i, l, r.count * a)), (p = new J(f, a, d));
          if (r.sparse !== void 0) {
            let t = og.SCALAR,
              n = rg[r.sparse.indices.componentType],
              s = r.sparse.indices.byteOffset || 0,
              c = r.sparse.values.byteOffset || 0,
              l = new n(e[1], s, r.sparse.count * t),
              u = new o(e[2], c, r.sparse.count * a);
            i !== null && (p = new J(p.array.slice(), p.itemSize, p.normalized)), (p.normalized = !1);
            for (let e = 0, t = l.length; e < t; e++) {
              let t = l[e];
              if (
                (p.setX(t, u[e * a]),
                a >= 2 && p.setY(t, u[e * a + 1]),
                a >= 3 && p.setZ(t, u[e * a + 2]),
                a >= 4 && p.setW(t, u[e * a + 3]),
                a >= 5)
              )
                throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`);
            }
            p.normalized = d;
          }
          return p;
        })
      );
    }
    loadTexture(e) {
      let t = this.json,
        n = this.options,
        r = t.textures[e].source,
        i = t.images[r],
        a = this.textureLoader;
      if (i.uri) {
        let e = n.manager.getHandler(i.uri);
        e !== null && (a = e);
      }
      return this.loadTextureImage(e, r, a);
    }
    loadTextureImage(e, t, n) {
      let r = this,
        i = this.json,
        a = i.textures[e],
        o = i.images[t],
        s = (o.uri || o.bufferView) + `:` + a.sampler;
      if (this.textureCache[s]) return this.textureCache[s];
      let c = this.loadImageSource(t, n)
        .then(function (t) {
          (t.flipY = !1),
            (t.name = a.name || o.name || ``),
            t.name === `` &&
              typeof o.uri == `string` &&
              o.uri.startsWith(`data:image/`) === !1 &&
              (t.name = o.uri);
          let n = (i.samplers || {})[a.sampler] || {};
          return (
            (t.magFilter = ig[n.magFilter] || 1006),
            (t.minFilter = ig[n.minFilter] || 1008),
            (t.wrapS = ag[n.wrapS] || 1e3),
            (t.wrapT = ag[n.wrapT] || 1e3),
            (t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== 1003 && t.minFilter !== 1006),
            r.associations.set(t, { textures: e }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return (this.textureCache[s] = c), c;
    }
    loadImageSource(e, t) {
      let n = this,
        r = this.json,
        i = this.options;
      if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
      let a = r.images[e],
        o = self.URL || self.webkitURL,
        s = a.uri || ``,
        c = !1,
        l;
      if (t.isKTX2Loader === !0 && a.bufferView !== void 0)
        l = n.getDependency(`bufferView`, a.bufferView).then(function (e) {
          return new Promise(function (n, r) {
            t.parse(e, n, r);
          });
        });
      else {
        if (a.bufferView !== void 0)
          s = n.getDependency(`bufferView`, a.bufferView).then(function (e) {
            c = !0;
            let t = new Blob([e], { type: a.mimeType });
            return (s = o.createObjectURL(t));
          });
        else if (a.uri === void 0)
          throw Error(`THREE.GLTFLoader: Image ` + e + ` is missing URI and bufferView`);
        l = Promise.resolve(s).then(function (e) {
          return new Promise(function (n, r) {
            let a = n;
            t.isImageBitmapLoader === !0 &&
              (a = function (e) {
                let t = new rt(e);
                (t.needsUpdate = !0), n(t);
              }),
              t.load(hp.resolveURL(e, i.path), a, void 0, r);
          });
        });
      }
      let u = l
        .then(function (e) {
          return (
            c === !0 && o.revokeObjectURL(s), pg(e, a), (e.userData.mimeType = a.mimeType || t_(a.uri)), e
          );
        })
        .catch(function (e) {
          throw (console.error(`THREE.GLTFLoader: Couldn't load texture`, s), e);
        });
      return (this.sourceCache[e] = u), u;
    }
    assignTexture(e, t, n, r) {
      let i = this;
      return this.getDependency(`texture`, n.index).then(function (a) {
        if (!a) return null;
        if (
          (n.texCoord !== void 0 && n.texCoord > 0 && ((a = a.clone()), (a.channel = n.texCoord)),
          i.extensions[Q.KHR_TEXTURE_TRANSFORM])
        ) {
          let e = n.extensions === void 0 ? void 0 : n.extensions[Q.KHR_TEXTURE_TRANSFORM];
          if (e) {
            let t = i.associations.get(a);
            (a = i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a, e)), i.associations.set(a, t);
          }
        }
        return r !== void 0 && (a.colorSpace = r), (e[t] = a), a;
      });
    }
    assignFinalMaterial(e) {
      let t = e.geometry,
        n = e.material,
        r = t.attributes.tangent === void 0,
        i = t.attributes.color !== void 0,
        a = t.attributes.normal === void 0;
      if (e.isPoints) {
        let e = `PointsMaterial:` + n.uuid,
          t = this.cache.get(e);
        t ||
          ((t = new ru()),
          ao.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (n = t);
      } else if (e.isLine) {
        let e = `LineBasicMaterial:` + n.uuid,
          t = this.cache.get(e);
        t ||
          ((t = new sl()),
          ao.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          this.cache.add(e, t)),
          (n = t);
      }
      if (r || i || a) {
        let e = `ClonedMaterial:` + n.uuid + `:`;
        r && (e += `derivative-tangents:`), i && (e += `vertex-colors:`), a && (e += `flat-shading:`);
        let t = this.cache.get(e);
        t ||
          ((t = n.clone()),
          i && (t.vertexColors = !0),
          a && (t.flatShading = !0),
          r &&
            (t.normalScale && (t.normalScale.y *= -1),
            t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(n))),
          (n = t);
      }
      e.material = n;
    }
    getMaterialType() {
      return uu;
    }
    loadMaterial(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.materials[e],
        a,
        o = {},
        s = i.extensions || {},
        c = [];
      if (s[Q.KHR_MATERIALS_UNLIT]) {
        let e = r[Q.KHR_MATERIALS_UNLIT];
        (a = e.getMaterialType()), c.push(e.extendParams(o, i, t));
      } else {
        let n = i.pbrMetallicRoughness || {};
        if (((o.color = new G(1, 1, 1)), (o.opacity = 1), Array.isArray(n.baseColorFactor))) {
          let e = n.baseColorFactor;
          o.color.setRGB(e[0], e[1], e[2], _), (o.opacity = e[3]);
        }
        n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, `map`, n.baseColorTexture, g)),
          (o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor),
          (o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor),
          n.metallicRoughnessTexture !== void 0 &&
            (c.push(t.assignTexture(o, `metalnessMap`, n.metallicRoughnessTexture)),
            c.push(t.assignTexture(o, `roughnessMap`, n.metallicRoughnessTexture))),
          (a = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          c.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, o);
              }),
            ),
          );
      }
      i.doubleSided === !0 && (o.side = 2);
      let l = i.alphaMode || ug.OPAQUE;
      if (
        (l === ug.BLEND
          ? ((o.transparent = !0), (o.depthWrite = !1))
          : ((o.transparent = !1),
            l === ug.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? 0.5 : i.alphaCutoff)),
        i.normalTexture !== void 0 &&
          a !== fo &&
          (c.push(t.assignTexture(o, `normalMap`, i.normalTexture)),
          (o.normalScale = new R(1, 1)),
          i.normalTexture.scale !== void 0))
      ) {
        let e = i.normalTexture.scale;
        o.normalScale.set(e, e);
      }
      if (
        (i.occlusionTexture !== void 0 &&
          a !== fo &&
          (c.push(t.assignTexture(o, `aoMap`, i.occlusionTexture)),
          i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)),
        i.emissiveFactor !== void 0 && a !== fo)
      ) {
        let e = i.emissiveFactor;
        o.emissive = new G().setRGB(e[0], e[1], e[2], _);
      }
      return (
        i.emissiveTexture !== void 0 &&
          a !== fo &&
          c.push(t.assignTexture(o, `emissiveMap`, i.emissiveTexture, g)),
        Promise.all(c).then(function () {
          let n = new a(o);
          return (
            i.name && (n.name = i.name),
            pg(n, i),
            t.associations.set(n, { materials: e }),
            i.extensions && fg(r, n, i),
            n
          );
        })
      );
    }
    createUniqueName(e) {
      let t = X.sanitizeNodeName(e || ``);
      if (this.nodeNamesUsed.has(t)) {
        let e = this.nodeNamesUsed.get(t) + 1;
        return this.nodeNamesUsed.set(t, e), t + `_` + e;
      }
      return this.nodeNamesUsed.set(t, 0), t;
    }
    loadGeometries(e) {
      let t = this,
        n = this.extensions,
        r = this.primitiveCache;
      function i(e) {
        return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function (n) {
          return a_(n, e, t);
        });
      }
      let a = [];
      for (let n = 0, o = e.length; n < o; n++) {
        let o = e[n],
          s = gg(o),
          c = r[s];
        if (c) a.push(c.promise);
        else {
          let e;
          (e = o.extensions && o.extensions[Q.KHR_DRACO_MESH_COMPRESSION] ? i(o) : a_(new ma(), o, t)),
            o.mode === ng.TRIANGLE_STRIP
              ? (e = e.then((e) => am(e, 1)))
              : o.mode === ng.TRIANGLE_FAN && (e = e.then((e) => am(e, 2))),
            (r[s] = { primitive: o, promise: e }),
            a.push(e);
        }
      }
      return Promise.all(a);
    }
    loadMesh(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.meshes[e],
        a = i.primitives,
        o = [];
      for (let e = 0, t = a.length; e < t; e++) {
        let t = a[e].material === void 0 ? dg(this.cache) : this.getDependency(`material`, a[e].material);
        o.push(t);
      }
      return (
        o.push(t.loadGeometries(a)),
        Promise.all(o).then(async function (n) {
          let o = n.slice(0, n.length - 1),
            s = n[n.length - 1],
            c = [];
          for (let n = 0, l = s.length; n < l; n++) {
            let l = s[n],
              u = a[n],
              d,
              f = o[n];
            if (
              u.mode === ng.TRIANGLES ||
              u.mode === ng.TRIANGLE_STRIP ||
              u.mode === ng.TRIANGLE_FAN ||
              u.mode === void 0
            ) {
              let e = i.isSkinnedMesh === !0,
                t = l.hasAttribute(`skinIndex`) && l.hasAttribute(`skinWeight`);
              e &&
                t === !1 &&
                console.warn(
                  `THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`,
                ),
                (d = e && t ? new oc(l, f) : new fs(l, f)),
                d.isSkinnedMesh === !0 && d.normalizeSkinWeights();
            } else if (u.mode === ng.LINES) d = new tu(l, f);
            else if (u.mode === ng.LINE_STRIP) d = new hl(l, f);
            else if (u.mode === ng.LINE_LOOP) d = new nu(l, f);
            else if (u.mode === ng.POINTS) d = new cu(l, f);
            else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: ` + u.mode);
            Object.keys(d.geometry.morphAttributes).length > 0 && hg(d, i),
              (d.name = t.createUniqueName(i.name || `mesh_` + e)),
              pg(d, i),
              u.extensions && fg(r, d, u),
              t.assignFinalMaterial(d),
              c.push(d);
          }
          for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], { meshes: e, primitives: n });
          if (c.length === 1) return i.extensions && fg(r, c[0], i), c[0];
          let l = new hn();
          i.extensions && fg(r, l, i), t.associations.set(l, { meshes: e });
          for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
          return l;
        })
      );
    }
    loadCamera(e) {
      let t,
        n = this.json.cameras[e],
        r = n[n.type];
      if (!r) console.warn(`THREE.GLTFLoader: Missing camera parameters.`);
      else
        return (
          n.type === `perspective`
            ? (t = new sp(ae.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6))
            : n.type === `orthographic` && (t = new fp(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)),
          n.name && (t.name = this.createUniqueName(n.name)),
          pg(t, n),
          Promise.resolve(t)
        );
    }
    loadSkin(e) {
      let t = this.json.skins[e],
        n = [];
      for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
      return (
        t.inverseBindMatrices === void 0
          ? n.push(null)
          : n.push(this.getDependency(`accessor`, t.inverseBindMatrices)),
        Promise.all(n).then(function (e) {
          let n = e.pop(),
            r = e,
            i = [],
            a = [];
          for (let e = 0, o = r.length; e < o; e++) {
            let o = r[e];
            if (o) {
              i.push(o);
              let t = new H();
              n !== null && t.fromArray(n.array, e * 16), a.push(t);
            } else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`, t.joints[e]);
          }
          return new dc(i, a);
        })
      );
    }
    loadAnimation(e) {
      let t = this.json,
        n = this,
        r = t.animations[e],
        i = r.name ? r.name : `animation_` + e,
        a = [],
        o = [],
        s = [],
        c = [],
        l = [];
      for (let e = 0, t = r.channels.length; e < t; e++) {
        let t = r.channels[e],
          n = r.samplers[t.sampler],
          i = t.target,
          u = i.node,
          d = r.parameters === void 0 ? n.input : r.parameters[n.input],
          f = r.parameters === void 0 ? n.output : r.parameters[n.output];
        i.node !== void 0 &&
          (a.push(this.getDependency(`node`, u)),
          o.push(this.getDependency(`accessor`, d)),
          s.push(this.getDependency(`accessor`, f)),
          c.push(n),
          l.push(i));
      }
      return Promise.all([
        Promise.all(a),
        Promise.all(o),
        Promise.all(s),
        Promise.all(c),
        Promise.all(l),
      ]).then(function (e) {
        let t = e[0],
          a = e[1],
          o = e[2],
          s = e[3],
          c = e[4],
          l = [];
        for (let e = 0, r = t.length; e < r; e++) {
          let r = t[e],
            i = a[e],
            u = o[e],
            d = s[e],
            f = c[e];
          if (r === void 0) continue;
          r.updateMatrix && r.updateMatrix();
          let p = n._createAnimationTracks(r, i, u, d, f);
          if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
        }
        let u = new _d(i, void 0, l);
        return pg(u, r), u;
      });
    }
    createNodeMesh(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e];
      return r.mesh === void 0
        ? null
        : n.getDependency(`mesh`, r.mesh).then(function (e) {
            let t = n._getNodeRef(n.meshCache, r.mesh, e);
            return (
              r.weights !== void 0 &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, n = r.weights.length; t < n; t++)
                      e.morphTargetInfluences[t] = r.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e],
        i = n._loadNodeShallow(e),
        a = [],
        o = r.children || [];
      for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency(`node`, o[e]));
      let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency(`skin`, r.skin);
      return Promise.all([i, Promise.all(a), s]).then(function (e) {
        let t = e[0],
          n = e[1],
          r = e[2];
        r !== null &&
          t.traverse(function (e) {
            e.isSkinnedMesh && e.bind(r, n_);
          });
        for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
        if (t.userData.pivot !== void 0 && n.length > 0) {
          let e = t.userData.pivot,
            r = n[0];
          (t.pivot = new B().fromArray(e)),
            (t.position.x -= e[0]),
            (t.position.y -= e[1]),
            (t.position.z -= e[2]),
            r.position.set(0, 0, 0),
            delete t.userData.pivot;
        }
        return t;
      });
    }
    _loadNodeShallow(e) {
      let t = this.json,
        n = this.extensions,
        r = this;
      if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
      let i = t.nodes[e],
        a = i.name ? r.createUniqueName(i.name) : ``,
        o = [],
        s = r._invokeOne(function (t) {
          return t.createNodeMesh && t.createNodeMesh(e);
        });
      return (
        s && o.push(s),
        i.camera !== void 0 &&
          o.push(
            r.getDependency(`camera`, i.camera).then(function (e) {
              return r._getNodeRef(r.cameraCache, i.camera, e);
            }),
          ),
        r
          ._invokeAll(function (t) {
            return t.createNodeAttachment && t.createNodeAttachment(e);
          })
          .forEach(function (e) {
            o.push(e);
          }),
        (this.nodeCache[e] = Promise.all(o).then(function (t) {
          let o;
          if (
            (o = i.isBone === !0 ? new sc() : t.length > 1 ? new hn() : t.length === 1 ? t[0] : new W()) !==
            t[0]
          )
            for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
          if (
            (i.name && ((o.userData.name = i.name), (o.name = a)),
            pg(o, i),
            i.extensions && fg(n, o, i),
            i.matrix !== void 0)
          ) {
            let e = new H();
            e.fromArray(i.matrix), o.applyMatrix4(e);
          } else
            i.translation !== void 0 && o.position.fromArray(i.translation),
              i.rotation !== void 0 && o.quaternion.fromArray(i.rotation),
              i.scale !== void 0 && o.scale.fromArray(i.scale);
          if (!r.associations.has(o)) r.associations.set(o, {});
          else if (i.mesh !== void 0 && r.meshCache.refs[i.mesh] > 1) {
            let e = r.associations.get(o);
            r.associations.set(o, { ...e });
          }
          return (r.associations.get(o).nodes = e), o;
        })),
        this.nodeCache[e]
      );
    }
    loadScene(e) {
      let t = this.extensions,
        n = this.json.scenes[e],
        r = this,
        i = new hn();
      n.name && (i.name = r.createUniqueName(n.name)), pg(i, n), n.extensions && fg(t, i, n);
      let a = n.nodes || [],
        o = [];
      for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency(`node`, a[e]));
      return Promise.all(o).then(function (e) {
        for (let t = 0, n = e.length; t < n; t++) {
          let n = e[t];
          n.parent === null ? i.add(n) : i.add(om(n));
        }
        return (
          (r.associations = ((e) => {
            let t = /* @__PURE__ */ new Map();
            for (let [e, n] of r.associations) (e instanceof ao || e instanceof rt) && t.set(e, n);
            return (
              e.traverse((e) => {
                let n = r.associations.get(e);
                n != null && t.set(e, n);
              }),
              t
            );
          })(i)),
          i
        );
      });
    }
    _createAnimationTracks(e, t, n, r, i) {
      let a = [],
        o = e.name ? e.name : e.uuid,
        s = [],
        c;
      function l(e) {
        e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
      }
      switch (
        (cg[i.path] === cg.weights ? (l(e), e.isGroup && e.children.forEach(l)) : s.push(o), cg[i.path])
      ) {
        case cg.weights:
          c = fd;
          break;
        case cg.rotation:
          c = md;
          break;
        case cg.translation:
        case cg.scale:
          c = gd;
          break;
        default:
          c = n.itemSize === 1 ? fd : gd;
      }
      let d = r.interpolation === void 0 ? u : lg[r.interpolation],
        f = this._getArrayFromAccessor(n);
      for (let e = 0, n = s.length; e < n; e++) {
        let n = new c(s[e] + `.` + cg[i.path], t.array, f, d);
        r.interpolation === `CUBICSPLINE` && this._createCubicSplineTrackInterpolant(n), a.push(n);
      }
      return a;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        let e = e_(t.constructor),
          n = new Float32Array(t.length);
        for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
        t = n;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      (e.createInterpolant = function (e) {
        return new (this instanceof md ? tg : _h)(this.times, this.values, this.getValueSize() / 3, e);
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0);
    }
  };
  function i_(e, t, n) {
    let r = t.attributes,
      i = new gr();
    if (r.POSITION !== void 0) {
      let e = n.json.accessors[r.POSITION],
        t = e.min,
        a = e.max;
      if (t !== void 0 && a !== void 0) {
        if ((i.set(new B(t[0], t[1], t[2]), new B(a[0], a[1], a[2])), e.normalized)) {
          let t = e_(rg[e.componentType]);
          i.min.multiplyScalar(t), i.max.multiplyScalar(t);
        }
      } else {
        console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);
        return;
      }
    } else return;
    let a = t.targets;
    if (a !== void 0) {
      let e = new B(),
        t = new B();
      for (let r = 0, i = a.length; r < i; r++) {
        let i = a[r];
        if (i.POSITION !== void 0) {
          let r = n.json.accessors[i.POSITION],
            a = r.min,
            o = r.max;
          if (a !== void 0 && o !== void 0) {
            if (
              (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))),
              t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))),
              t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))),
              r.normalized)
            ) {
              let e = e_(rg[r.componentType]);
              t.multiplyScalar(e);
            }
            e.max(t);
          } else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);
        }
      }
      i.expandByVector(e);
    }
    e.boundingBox = i;
    let o = new ia();
    i.getCenter(o.center), (o.radius = i.min.distanceTo(i.max) / 2), (e.boundingSphere = o);
  }
  function a_(e, t, n) {
    let r = t.attributes,
      i = [];
    function a(t, r) {
      return n.getDependency(`accessor`, t).then(function (t) {
        e.setAttribute(r, t);
      });
    }
    for (let t in r) {
      let n = sg[t] || t.toLowerCase();
      n in e.attributes || i.push(a(r[t], n));
    }
    if (t.indices !== void 0 && !e.index) {
      let r = n.getDependency(`accessor`, t.indices).then(function (t) {
        e.setIndex(t);
      });
      i.push(r);
    }
    return (
      V.workingColorSpace !== `srgb-linear` &&
        `COLOR_0` in r &&
        console.warn(
          `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${V.workingColorSpace}" not supported.`,
        ),
      pg(e, t),
      i_(e, t, n),
      Promise.all(i).then(function () {
        return t.targets === void 0 ? e : mg(e, t.targets, n);
      })
    );
  }
  let o_ = /* @__PURE__ */ new WeakMap(),
    s_ = new URL(`/nawara-last/assets/draco_decoder-C32yEggz.wasm`, `` + self.location.href).toString(),
    c_ = new URL(`/nawara-last/assets/draco_wasm_wrapper-DxJM36Ib.js`, `` + self.location.href).toString(),
    l_ = new URL(`/nawara-last/assets/draco_decoder-fzg4nYZr.js`, `` + self.location.href).toString();
  new URL(`/nawara-last/assets/draco_wasm_wrapper-fZCQGLGb.js`, `` + self.location.href).toString(),
    new URL(`/nawara-last/assets/draco_decoder-Z1_iN-Ht.wasm`, `` + self.location.href).toString();
  var u_ = class extends of {
    constructor(e) {
      super(e),
        (this.decoderPaths = { js: c_, wasm: s_, dep_js: l_ }),
        (this.decoderConfig = {}),
        (this.decoderBinary = null),
        (this.decoderPending = null),
        (this.workerLimit = 4),
        (this.workerPool = []),
        (this.workerNextTaskID = 1),
        (this.workerSourceURL = ``),
        (this.defaultAttributeIDs = {
          position: `POSITION`,
          normal: `NORMAL`,
          color: `COLOR`,
          uv: `TEX_COORD`,
        }),
        (this.defaultAttributeTypes = {
          position: `Float32Array`,
          normal: `Float32Array`,
          color: `Float32Array`,
          uv: `Float32Array`,
        });
    }
    setDecoderPath(e) {
      let { decoderPaths: t } = this;
      return (
        typeof e == `object`
          ? ((t.js = e.js), (t.wasm = e.wasm), (t.dep_js = null))
          : ((t.js = hp.resolveURL(`draco_wasm_wrapper.js`, e)),
            (t.wasm = hp.resolveURL(`draco_decoder.wasm`, e)),
            (t.dep_js = hp.resolveURL(`draco_decoder.js`, e))),
        this
      );
    }
    setDecoderConfig(e) {
      return (
        console.warn(
          `THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`,
        ),
        (this.decoderConfig = e),
        this
      );
    }
    setWorkerLimit(e) {
      return (this.workerLimit = e), this;
    }
    load(e, t, n, r) {
      let i = new lf(this.manager);
      i.setPriority(this.priority),
        i.setCache(this.cache),
        i.setPath(this.path),
        i.setResponseType(`arraybuffer`),
        i.setRequestHeader(this.requestHeader),
        i.setWithCredentials(this.withCredentials),
        i.load(
          e,
          (e) => {
            this.parse(e, t, r);
          },
          n,
          r,
        );
    }
    parse(e, t, n = () => {}) {
      this.decodeDracoFile(e, t, null, null, g, n).catch(n);
    }
    decodeDracoFile(e, t, n, r, i = _, a = () => {}) {
      let o = {
        attributeIDs: n || this.defaultAttributeIDs,
        attributeTypes: r || this.defaultAttributeTypes,
        useUniqueIDs: !!n,
        vertexColorSpace: i,
      };
      return this.decodeGeometry(e, o).then(t).catch(a);
    }
    decodeGeometry(e, t) {
      let n = JSON.stringify(t);
      if (o_.has(e)) {
        let t = o_.get(e);
        if (t.key === n) return t.promise;
        if (e.byteLength === 0)
          throw Error(
            `THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`,
          );
      }
      let r,
        i = this.workerNextTaskID++,
        a = e.byteLength,
        o = this._getWorker(i, a)
          .then(
            (n) => (
              (r = n),
              new Promise((n, a) => {
                (r._callbacks[i] = { resolve: n, reject: a }),
                  r.postMessage({ type: `decode`, id: i, taskConfig: t, buffer: e }, [e]);
              })
            ),
          )
          .then((e) => this._createGeometry(e.geometry));
      return (
        o
          .catch(() => !0)
          .then(() => {
            r && i && this._releaseTask(r, i);
          }),
        o_.set(e, { key: n, promise: o }),
        o
      );
    }
    _createGeometry(e) {
      let t = new ma();
      e.index && t.setIndex(new J(e.index.array, 1));
      for (let n = 0; n < e.attributes.length; n++) {
        let { name: r, array: i, itemSize: a, stride: o, vertexColorSpace: s } = e.attributes[n],
          c;
        (c = a === o ? new J(i, a) : new _a(new ha(i, o), a, 0)),
          r === `color` &&
            (this._assignVertexColorSpace(c, s), (c.normalized = !(i instanceof Float32Array))),
          t.setAttribute(r, c);
      }
      return t;
    }
    _assignVertexColorSpace(e, t) {
      if (t !== `srgb`) return;
      let n = new G();
      for (let t = 0, r = e.count; t < r; t++)
        n.fromBufferAttribute(e, t), V.colorSpaceToWorking(n, g), e.setXYZ(t, n.r, n.g, n.b);
    }
    _loadLibrary(e, t) {
      let n = new lf(this.manager);
      return (
        n.setPriority(this.priority),
        n.setCache(this.cache),
        n.setResponseType(t),
        n.setWithCredentials(this.withCredentials),
        new Promise((t, r) => {
          n.load(e, t, void 0, r);
        })
      );
    }
    preload() {
      return this._initDecoder(), this;
    }
    _initDecoder() {
      if (this.decoderPending) return this.decoderPending;
      let e = typeof WebAssembly != `object` || this.decoderConfig.type === `js`,
        t = [],
        { decoderPaths: n } = this;
      if (e) {
        if (n.dep_js === null)
          throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);
        t.push(this._loadLibrary(n.dep_js, `text`));
      } else t.push(this._loadLibrary(n.js, `text`)), t.push(this._loadLibrary(n.wasm, `arraybuffer`));
      return (
        (this.decoderPending = Promise.all(t).then((t) => {
          let n = t[0];
          e || (this.decoderConfig.wasmBinary = t[1]);
          let r = d_.toString(),
            i = [
              `/* draco decoder */`,
              n,
              ``,
              `/* worker */`,
              r.substring(r.indexOf(`{`) + 1, r.lastIndexOf(`}`)),
            ].join(`
`);
          this.workerSourceURL = URL.createObjectURL(new Blob([i]));
        })),
        this.decoderPending
      );
    }
    _getWorker(e, t) {
      return this._initDecoder().then(() => {
        if (this.workerPool.length < this.workerLimit) {
          let e = new Worker(this.workerSourceURL);
          (e._callbacks = {}),
            (e._taskCosts = {}),
            (e._taskLoad = 0),
            e.postMessage({ type: `init`, decoderConfig: this.decoderConfig }),
            (e.onmessage = function (t) {
              let n = t.data;
              switch (n.type) {
                case `decode`:
                  e._callbacks[n.id].resolve(n);
                  break;
                case `error`:
                  e._callbacks[n.id].reject(n);
                  break;
                default:
                  console.error(`THREE.DRACOLoader: Unexpected message, "` + n.type + `"`);
              }
            }),
            this.workerPool.push(e);
        } else
          this.workerPool.sort(function (e, t) {
            return e._taskLoad > t._taskLoad ? -1 : 1;
          });
        let n = this.workerPool[this.workerPool.length - 1];
        return (n._taskCosts[e] = t), (n._taskLoad += t), n;
      });
    }
    _releaseTask(e, t) {
      (e._taskLoad -= e._taskCosts[t]), delete e._callbacks[t], delete e._taskCosts[t];
    }
    debug() {
      console.log(
        `Task load: `,
        this.workerPool.map((e) => e._taskLoad),
      );
    }
    dispose() {
      for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
      return (
        (this.workerPool.length = 0),
        this.workerSourceURL !== `` && URL.revokeObjectURL(this.workerSourceURL),
        this
      );
    }
  };
  function d_() {
    let e, t;
    onmessage = function (r) {
      let i = r.data;
      switch (i.type) {
        case `init`:
          (e = i.decoderConfig),
            (t = new Promise(function (t) {
              (e.onModuleLoaded = function (e) {
                t({ draco: e });
              }),
                DracoDecoderModule(e);
            }));
          break;
        case `decode`:
          let r = i.buffer,
            a = i.taskConfig;
          t.then((e) => {
            let t = e.draco,
              o = new t.Decoder();
            try {
              let e = n(t, o, new Int8Array(r), a),
                s = e.attributes.map((e) => e.array.buffer);
              e.index && s.push(e.index.array.buffer),
                self.postMessage({ type: `decode`, id: i.id, geometry: e }, s);
            } catch (e) {
              console.error(e), self.postMessage({ type: `error`, id: i.id, error: e.message });
            } finally {
              t.destroy(o);
            }
          });
      }
    };
    function n(e, t, n, a) {
      let o = a.attributeIDs,
        s = a.attributeTypes,
        c,
        l,
        u = t.GetEncodedGeometryType(n);
      if (u === e.TRIANGULAR_MESH) (c = new e.Mesh()), (l = t.DecodeArrayToMesh(n, n.byteLength, c));
      else if (u === e.POINT_CLOUD)
        (c = new e.PointCloud()), (l = t.DecodeArrayToPointCloud(n, n.byteLength, c));
      else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);
      if (!l.ok() || c.ptr === 0) throw Error(`THREE.DRACOLoader: Decoding failed: ` + l.error_msg());
      let d = { index: null, attributes: [] };
      for (let n in o) {
        let r = self[s[n]],
          l,
          u;
        if (a.useUniqueIDs) (u = o[n]), (l = t.GetAttributeByUniqueId(c, u));
        else {
          if ((u = t.GetAttributeId(c, e[o[n]])) === -1) continue;
          l = t.GetAttribute(c, u);
        }
        let f = i(e, t, c, n, r, l);
        n === `color` && (f.vertexColorSpace = a.vertexColorSpace), d.attributes.push(f);
      }
      return u === e.TRIANGULAR_MESH && (d.index = r(e, t, c)), e.destroy(c), d;
    }
    function r(e, t, n) {
      let r = n.num_faces() * 3,
        i = r * 4,
        a = e._malloc(i);
      t.GetTrianglesUInt32Array(n, i, a);
      let o = new Uint32Array(e.HEAPF32.buffer, a, r).slice();
      return e._free(a), { array: o, itemSize: 1 };
    }
    function i(e, t, n, r, i, o) {
      let s = n.num_points(),
        c = o.num_components(),
        l = a(e, i),
        u = c * i.BYTES_PER_ELEMENT,
        d = Math.ceil(u / 4) * 4,
        f = d / i.BYTES_PER_ELEMENT,
        p = s * u,
        m = s * d,
        h = e._malloc(p);
      t.GetAttributeDataArrayForAllPoints(n, o, l, p, h);
      let g = new i(e.HEAPF32.buffer, h, p / i.BYTES_PER_ELEMENT),
        _;
      if (u === d) _ = g.slice();
      else {
        _ = new i(m / i.BYTES_PER_ELEMENT);
        let e = 0;
        for (let t = 0; t < s; t++) {
          for (let n = 0; n < c; n++) _[e + n] = g[t * c + n];
          e += f;
        }
      }
      return e._free(h), { name: r, count: s, itemSize: c, array: _, stride: f };
    }
    function a(e, t) {
      switch (t) {
        case Float32Array:
          return e.DT_FLOAT32;
        case Int8Array:
          return e.DT_INT8;
        case Int16Array:
          return e.DT_INT16;
        case Int32Array:
          return e.DT_INT32;
        case Uint8Array:
          return e.DT_UINT8;
        case Uint16Array:
          return e.DT_UINT16;
        case Uint32Array:
          return e.DT_UINT32;
      }
    }
  }
  var f_ = (function () {
      var e = `b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,
        t = `b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,
        n = new Uint8Array([
          0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 3, 2, 0, 0, 5, 3, 1, 0, 1, 12, 1, 0, 10, 22, 2,
          12, 0, 65, 0, 65, 0, 65, 0, 252, 10, 0, 0, 11, 7, 0, 65, 0, 253, 15, 26, 11,
        ]),
        r = new Uint8Array([
          32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16,
          19, 54, 20, 9, 27, 255, 113, 17, 42, 67, 24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21,
          25, 63, 75, 136, 108, 28, 118, 29, 73, 115,
        ]);
      if (typeof WebAssembly != `object`) return { supported: !1 };
      var i = WebAssembly.validate(n) ? s(t) : s(e),
        a,
        o = WebAssembly.instantiate(i, {}).then(function (e) {
          (a = e.instance).exports.__wasm_call_ctors();
        });
      function s(e) {
        for (var t = new Uint8Array(e.length), n = 0; n < e.length; ++n) {
          var i = e.charCodeAt(n);
          t[n] = i > 96 ? i - 97 : i > 64 ? i - 39 : i + 4;
        }
        for (var a = 0, n = 0; n < e.length; ++n) t[a++] = t[n] < 60 ? r[t[n]] : (t[n] - 60) * 64 + t[++n];
        return t.buffer.slice(0, a);
      }
      function c(e, t, n, r, i, a, o) {
        var s = e.exports.sbrk,
          c = (r + 3) & -4,
          l = s(c * i),
          u = s(a.length),
          d = new Uint8Array(e.exports.memory.buffer);
        d.set(a, u);
        var f = t(l, r, i, u, a.length);
        if ((f == 0 && o && o(l, c, i), n.set(d.subarray(l, l + r * i)), s(l - s(0)), f != 0))
          throw Error(`Malformed buffer data: ` + f);
      }
      var l = {
          NONE: ``,
          OCTAHEDRAL: `meshopt_decodeFilterOct`,
          QUATERNION: `meshopt_decodeFilterQuat`,
          EXPONENTIAL: `meshopt_decodeFilterExp`,
          COLOR: `meshopt_decodeFilterColor`,
        },
        u = {
          ATTRIBUTES: `meshopt_decodeVertexBuffer`,
          TRIANGLES: `meshopt_decodeIndexBuffer`,
          INDICES: `meshopt_decodeIndexSequence`,
        },
        d = [],
        f = 0;
      function p(e) {
        var t = { object: new Worker(e), pending: 0, requests: {} };
        return (
          (t.object.onmessage = function (e) {
            var n = e.data;
            (t.pending -= n.count), t.requests[n.id][n.action](n.value), delete t.requests[n.id];
          }),
          t
        );
      }
      function m(e) {
        for (
          var t =
              `self.ready = WebAssembly.instantiate(new Uint8Array([` +
              new Uint8Array(i) +
              `]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = ` +
              g.name +
              `;` +
              c.toString() +
              g.toString(),
            n = new Blob([t], { type: `text/javascript` }),
            r = URL.createObjectURL(n),
            a = d.length;
          a < e;
          ++a
        )
          d[a] = p(r);
        for (var a = e; a < d.length; ++a) d[a].object.postMessage({});
        (d.length = e), URL.revokeObjectURL(r);
      }
      function h(e, t, n, r, i) {
        for (var a = d[0], o = 1; o < d.length; ++o) d[o].pending < a.pending && (a = d[o]);
        return new Promise(function (o, s) {
          var c = new Uint8Array(n),
            l = ++f;
          (a.pending += e),
            (a.requests[l] = { resolve: o, reject: s }),
            a.object.postMessage({ id: l, count: e, size: t, source: c, mode: r, filter: i }, [c.buffer]);
        });
      }
      function g(e) {
        var t = e.data;
        self.ready.then(function (e) {
          if (!t.id) return self.close();
          try {
            var n = new Uint8Array(t.count * t.size);
            c(e, e.exports[t.mode], n, t.count, t.size, t.source, e.exports[t.filter]),
              self.postMessage({ id: t.id, count: t.count, action: `resolve`, value: n }, [n.buffer]);
          } catch (e) {
            self.postMessage({ id: t.id, count: t.count, action: `reject`, value: e });
          }
        });
      }
      return {
        ready: o,
        supported: !0,
        useWorkers: function (e) {
          m(e);
        },
        decodeVertexBuffer: function (e, t, n, r, i) {
          c(a, a.exports.meshopt_decodeVertexBuffer, e, t, n, r, a.exports[l[i]]);
        },
        decodeIndexBuffer: function (e, t, n, r) {
          c(a, a.exports.meshopt_decodeIndexBuffer, e, t, n, r);
        },
        decodeIndexSequence: function (e, t, n, r) {
          c(a, a.exports.meshopt_decodeIndexSequence, e, t, n, r);
        },
        decodeGltfBuffer: function (e, t, n, r, i, o) {
          c(a, a.exports[u[i]], e, t, n, r, a.exports[l[o]]);
        },
        decodeGltfBufferAsync: function (e, t, n, r, i) {
          return d.length > 0
            ? h(e, t, n, u[r], l[i])
            : o.then(function () {
                var o = new Uint8Array(e * t);
                return c(a, a.exports[u[r]], o, e, t, n, a.exports[l[i]]), o;
              });
        },
      };
    })(),
    p_ = (function () {
      var e = `b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb`,
        t = new Uint8Array([
          32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16,
          19, 54, 20, 9, 27, 255, 113, 17, 42, 67, 24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21,
          25, 63, 75, 136, 108, 28, 118, 29, 73, 115,
        ]);
      if (typeof WebAssembly != `object`) return { supported: !1 };
      var n,
        r = WebAssembly.instantiate(
          (function (e) {
            for (var n = new Uint8Array(e.length), r = 0; r < e.length; ++r) {
              var i = e.charCodeAt(r);
              n[r] = i > 96 ? i - 97 : i > 64 ? i - 39 : i + 4;
            }
            for (var a = 0, r = 0; r < e.length; ++r)
              n[a++] = n[r] < 60 ? t[n[r]] : (n[r] - 60) * 64 + n[++r];
            return n.buffer.slice(0, a);
          })(e),
          {},
        ).then(function (e) {
          (n = e.instance).exports.__wasm_call_ctors();
        });
      function i(e) {
        if (!e) throw Error(`Assertion failed`);
      }
      function a(e) {
        return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
      }
      function o(e, t, r, i) {
        var o = n.exports.sbrk,
          s = o(r * 4),
          c = o(r * i * 4),
          l = new Uint8Array(n.exports.memory.buffer);
        l.set(a(t), c), e(s, c, r, i * 4), (l = new Uint8Array(n.exports.memory.buffer));
        var u = new Uint32Array(r);
        return new Uint8Array(u.buffer).set(l.subarray(s, s + r * 4)), o(s - o(0)), u;
      }
      function s(e, t, r) {
        var i = n.exports.sbrk,
          o = i(t.length * 4),
          s = i(r * 4),
          c = new Uint8Array(n.exports.memory.buffer),
          l = a(t);
        c.set(l, o);
        var u = e(s, o, t.length, r);
        c = new Uint8Array(n.exports.memory.buffer);
        var d = new Uint32Array(r);
        new Uint8Array(d.buffer).set(c.subarray(s, s + r * 4)), i(o - i(0));
        for (var f = 0; f < t.length; ++f) t[f] = d[t[f]];
        return [d, u];
      }
      function c(e) {
        for (var t = 0, n = 0; n < e.length; ++n) {
          var r = e[n];
          t = t < r ? r : t;
        }
        return t;
      }
      function l(e, t, r, i, o, s, c, l, u) {
        var d = n.exports.sbrk,
          f = d(4),
          p = d(r * 4),
          m = d(o * s),
          h = d(r * 4),
          g = new Uint8Array(n.exports.memory.buffer);
        g.set(a(i), m), g.set(a(t), h);
        var _ = e(p, h, r, m, o, s, c, l, u, f);
        g = new Uint8Array(n.exports.memory.buffer);
        var v = new Uint32Array(_);
        a(v).set(g.subarray(p, p + _ * 4));
        var y = /* @__PURE__ */ new Float32Array(1);
        return a(y).set(g.subarray(f, f + 4)), d(f - d(0)), [v, y[0]];
      }
      function u(e, t, r, i, o, s, c, l, u, d, f, p, m) {
        var h = n.exports.sbrk,
          g = h(4),
          _ = h(r * 4),
          v = h(o * s),
          y = h(o * l),
          b = h(u.length * 4),
          x = h(r * 4),
          S = d ? h(o) : 0,
          C = new Uint8Array(n.exports.memory.buffer);
        C.set(a(i), v), C.set(a(c), y), C.set(a(u), b), C.set(a(t), x), d && C.set(a(d), S);
        var w = e(_, x, r, v, o, s, y, l, b, u.length, S, f, p, m, g);
        C = new Uint8Array(n.exports.memory.buffer);
        var T = new Uint32Array(w);
        a(T).set(C.subarray(_, _ + w * 4));
        var E = /* @__PURE__ */ new Float32Array(1);
        return a(E).set(C.subarray(g, g + 4)), h(g - h(0)), [T, E[0]];
      }
      function d(e, t, r, i, o, s, c, l, u, d, f, p, m) {
        var h = n.exports.sbrk,
          g = h(4),
          _ = h(o * s),
          v = h(o * l),
          y = h(u.length * 4),
          b = h(r * 4),
          x = d ? h(o) : 0,
          S = new Uint8Array(n.exports.memory.buffer);
        S.set(a(i), _), S.set(a(c), v), S.set(a(u), y), S.set(a(t), b), d && S.set(a(d), x);
        var C = e(b, r, _, o, s, v, l, y, u.length, x, f, p, m, g);
        (S = new Uint8Array(n.exports.memory.buffer)),
          a(t).set(S.subarray(b, b + C * 4)),
          a(i).set(S.subarray(_, _ + o * s)),
          a(c).set(S.subarray(v, v + o * l));
        var w = /* @__PURE__ */ new Float32Array(1);
        return a(w).set(S.subarray(g, g + 4)), h(g - h(0)), [C, w[0]];
      }
      function f(e, t, r, i) {
        var o = n.exports.sbrk,
          s = o(r * i);
        new Uint8Array(n.exports.memory.buffer).set(a(t), s);
        var c = e(s, r, i);
        return o(s - o(0)), c;
      }
      function p(e, t, r, i, o, s, c, l) {
        var u = n.exports.sbrk,
          d = u(l * 4),
          f = u(r * i),
          p = o ? u(r * s) : 0,
          m = new Uint8Array(n.exports.memory.buffer);
        m.set(a(t), f), o && m.set(a(o), p);
        var h = e(d, f, r, i, p, s, c, l);
        m = new Uint8Array(n.exports.memory.buffer);
        var g = new Uint32Array(h);
        return a(g).set(m.subarray(d, d + h * 4)), u(d - u(0)), g;
      }
      function m(e, t, r, i, o, s, c, l, u) {
        var d = n.exports.sbrk,
          f = d(4),
          p = d(r * 4),
          m = d(o * s),
          h = d(r * 4),
          g = c ? d(o) : 0,
          _ = new Uint8Array(n.exports.memory.buffer);
        _.set(a(i), m), _.set(a(t), h), c && _.set(a(c), g);
        var v = e(p, h, r, m, o, s, g, l, u, f);
        _ = new Uint8Array(n.exports.memory.buffer);
        var y = new Uint32Array(v);
        a(y).set(_.subarray(p, p + v * 4));
        var b = /* @__PURE__ */ new Float32Array(1);
        return a(b).set(_.subarray(f, f + 4)), d(f - d(0)), [y, b[0]];
      }
      function h(e, t, r, i, o, s, c) {
        var l = n.exports.sbrk,
          u = l(r * 4),
          d = l(o * s),
          f = l(r * 4),
          p = new Uint8Array(n.exports.memory.buffer);
        p.set(a(i), d), p.set(a(t), f);
        var m = e(u, f, r, d, o, s, c);
        p = new Uint8Array(n.exports.memory.buffer);
        var h = new Uint32Array(m);
        return a(h).set(p.subarray(u, u + m * 4)), l(u - l(0)), h;
      }
      var g = {
        LockBorder: 1,
        Sparse: 2,
        ErrorAbsolute: 4,
        Prune: 8,
        Regularize: 16,
        Permissive: 32,
        RegularizeLight: 64,
        _InternalDebug: 1 << 30,
      };
      return {
        ready: r,
        supported: !0,
        compactMesh: function (e) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0);
          var t = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            r = s(n.exports.meshopt_optimizeVertexFetchRemap, t, c(e) + 1);
          if (e !== t) for (var a = 0; a < t.length; ++a) e[a] = t[a];
          return r;
        },
        generatePositionRemap: function (e, t) {
          return (
            i(e instanceof Float32Array),
            i(e.length % t == 0),
            i(t >= 3),
            o(n.exports.meshopt_generatePositionRemap, e, e.length / t, t)
          );
        },
        simplify: function (e, t, r, a, o, s) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0),
            i(t instanceof Float32Array),
            i(t.length % r == 0),
            i(r >= 3),
            i(a >= 0 && a <= e.length),
            i(a % 3 == 0),
            i(o >= 0);
          for (var c = 0, u = 0; u < (s ? s.length : 0); ++u) i(s[u] in g), (c |= g[s[u]]);
          var d = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            f = l(n.exports.meshopt_simplify, d, e.length, t, t.length / r, r * 4, a, o, c);
          return (f[0] = e instanceof Uint32Array ? f[0] : new e.constructor(f[0])), f;
        },
        simplifyWithAttributes: function (e, t, r, a, o, s, c, l, d, f) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0),
            i(t instanceof Float32Array),
            i(t.length % r == 0),
            i(r >= 3),
            i(a instanceof Float32Array),
            i(a.length == o * (t.length / r)),
            i(o >= 0),
            i(c == null || c instanceof Uint8Array),
            i(c == null || c.length == t.length / r),
            i(l >= 0 && l <= e.length),
            i(l % 3 == 0),
            i(d >= 0),
            i(Array.isArray(s)),
            i(o >= s.length),
            i(s.length <= 32);
          for (var p = 0; p < s.length; ++p) i(s[p] >= 0);
          for (var m = 0, p = 0; p < (f ? f.length : 0); ++p) i(f[p] in g), (m |= g[f[p]]);
          var h = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            _ = u(
              n.exports.meshopt_simplifyWithAttributes,
              h,
              e.length,
              t,
              t.length / r,
              r * 4,
              a,
              o * 4,
              new Float32Array(s),
              c,
              l,
              d,
              m,
            );
          return (_[0] = e instanceof Uint32Array ? _[0] : new e.constructor(_[0])), _;
        },
        simplifyWithUpdate: function (e, t, r, a, o, s, c, l, u, f) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0),
            i(t instanceof Float32Array),
            i(t.length % r == 0),
            i(r >= 3),
            i(a instanceof Float32Array),
            i(a.length == o * (t.length / r)),
            i(o >= 0),
            i(c == null || c instanceof Uint8Array),
            i(c == null || c.length == t.length / r),
            i(l >= 0 && l <= e.length),
            i(l % 3 == 0),
            i(u >= 0),
            i(Array.isArray(s)),
            i(o >= s.length),
            i(s.length <= 32);
          for (var p = 0; p < s.length; ++p) i(s[p] >= 0);
          for (var m = 0, p = 0; p < (f ? f.length : 0); ++p) i(f[p] in g), (m |= g[f[p]]);
          var h = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            _ = d(
              n.exports.meshopt_simplifyWithUpdate,
              h,
              e.length,
              t,
              t.length / r,
              r * 4,
              a,
              o * 4,
              new Float32Array(s),
              c,
              l,
              u,
              m,
            );
          if (e !== h) for (var p = 0; p < _[0]; ++p) e[p] = h[p];
          return _;
        },
        getScale: function (e, t) {
          return (
            i(e instanceof Float32Array),
            i(e.length % t == 0),
            i(t >= 3),
            f(n.exports.meshopt_simplifyScale, e, e.length / t, t * 4)
          );
        },
        simplifyPoints: function (e, t, r, a, o, s) {
          return (
            i(e instanceof Float32Array),
            i(e.length % t == 0),
            i(t >= 3),
            i(r >= 0 && r <= e.length / t),
            a
              ? (i(a instanceof Float32Array),
                i(a.length % o == 0),
                i(o >= 3),
                i(e.length / t == a.length / o),
                p(n.exports.meshopt_simplifyPoints, e, e.length / t, t * 4, a, o * 4, s || 0, r))
              : p(n.exports.meshopt_simplifyPoints, e, e.length / t, t * 4, void 0, 0, 0, r)
          );
        },
        simplifySloppy: function (e, t, r, a, o, s) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0),
            i(t instanceof Float32Array),
            i(t.length % r == 0),
            i(r >= 3),
            i(a == null || a instanceof Uint8Array),
            i(a == null || a.length == t.length / r),
            i(o >= 0 && o <= e.length),
            i(o % 3 == 0),
            i(s >= 0);
          var c = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            l = m(n.exports.meshopt_simplifySloppy, c, e.length, t, t.length / r, r * 4, a, o, s);
          return (l[0] = e instanceof Uint32Array ? l[0] : new e.constructor(l[0])), l;
        },
        simplifyPrune: function (e, t, r, a) {
          i(
            e instanceof Uint32Array ||
              e instanceof Int32Array ||
              e instanceof Uint16Array ||
              e instanceof Int16Array,
          ),
            i(e.length % 3 == 0),
            i(t instanceof Float32Array),
            i(t.length % r == 0),
            i(r >= 3),
            i(a >= 0);
          var o = e.BYTES_PER_ELEMENT == 4 ? e : new Uint32Array(e),
            s = h(n.exports.meshopt_simplifyPrune, o, e.length, t, t.length / r, r * 4, a);
          return (s = e instanceof Uint32Array ? s : new e.constructor(s));
        },
      };
    })();
  let m_ = 3.3,
    h_ = [2.4, 6.5],
    g_ = 0.35,
    __ = (e) => [...e].sort((e, t) => e - t)[e.length >> 1];
  function e1(e) {
    let t = 2e3,
      n = /* @__PURE__ */ new Float64Array(2001),
      r = /* @__PURE__ */ new Float64Array(2001);
    return {
      height: e,
      flat: n,
      tilt: r,
      add(i, a, o, s) {
        (Math.max(i, a, o) - Math.min(i, a, o) <= 8e-4 * e ? n : r)[
          Math.min(t, Math.max(0, Math.round((((i + a + o) / 3) * t) / e)))
        ] += s;
      },
    };
  }
  function t1({ height: e, flat: t, tilt: n }, r = 1) {
    let i = e * r,
      a = (e) => (e * i) / (t.length - 1),
      o = Math.max(1, Math.round((g_ * (t.length - 1)) / i)),
      s = [0];
    for (let e of t) s.push(s.at(-1) + e);
    let c = Array.from(t, (e, n) => (e ? s[Math.min(t.length, n + o + 1)] - s[Math.max(0, n - o)] : 0)),
      l = [],
      u = h_[0] - g_;
    for (let e of [...c.keys()].filter((e) => c[e] && a(e) > u).sort((e, n) => c[n] - c[e] || t[n] - t[e])) {
      if (c[e] < c[l[0] ?? e] * 0.03) break;
      l.every((t) => Math.abs(a(t) - a(e)) > u) && l.push(e);
    }
    let d = __(l.map((e) => c[e])),
      f = l
        .filter((e) => c[e] >= d * 0.5)
        .map(a)
        .sort((e, t) => e - t),
      p = 0;
    c.forEach((e, t) => {
      a(t) <= u && e > d * 0.5 && (p = a(t));
    }),
      f.unshift(p);
    let m = f.slice(1).map((e, t) => e - f[t]),
      h = m.filter((e) => e <= h_[1]),
      g = h.length ? __(h) : m_,
      _ = m.reduce((e, t) => e + (t <= h_[1] ? 1 : Math.round(t / g)), 0),
      v = i - f.at(-1),
      y = 0;
    return (
      n.forEach((e, t) => {
        a(t) > f.at(-1) + 1.5 && (y += e);
      }),
      v > h_[0] && (!m.length || y > d * 0.4) && (_ += m.length ? 1 : Math.max(1, Math.round(v / g))),
      { floors: Math.min(60, Math.max(1, _)), good: h.length }
    );
  }
  let n1 = [1, 0.001, 0.01, 0.0254, 0.3048],
    r1 = (e) => e >= 2.2 && e <= 200,
    i1 = (e) =>
      r1(e) ? 1 : n1.map((t) => [t, Math.abs(Math.log((e * t) / 25))]).sort((e, t) => e[1] - t[1])[0][0];
  function a1(e) {
    let t = n1.filter((t) => r1(e.height * t)).map((t) => ({ scale: t, ...t1(e, t) })),
      n = t.find((t) => t.scale === i1(e.height)) ?? { scale: i1(e.height), ...t1(e, i1(e.height)) },
      r = n.scale === 1 && n.good ? n : t.reduce((e, t) => (t.good > Math.max(1, e.good) ? t : e), n),
      i = e.height * r.scale,
      a = i / r.floors;
    return r.good * 2 >= r.floors && a > h_[0] && a < 5
      ? { ...r, sure: !0 }
      : { ...r, floors: Math.min(60, Math.max(1, Math.round(i / m_))), sure: !1 };
  }
  let o1 = 26e4,
    s1 = 4e6,
    c1 = /glass|glaz|window|شیشه|کلکین/i,
    l1 = /rail|balustr|کتاره/i,
    u1 = /(^|[^a-z])doors?([^a-z]|$)|دروازه/i,
    d1 = /(^|[^a-z])(leds?|lamps?|lights|lighting|spotlight|چراغ)([^a-z]|$)|^[^a-z]*light[^a-z]*$/i;
  function f1(e, t, n) {
    let r = Math.max(t, n.x / 400, n.z / 400),
      i = /* @__PURE__ */ new Map(),
      a = null;
    for (let t of e)
      for (let e = Math.floor(t.box.min.x / r); e <= Math.floor(t.box.max.x / r); e++)
        for (let n = Math.floor(t.box.min.z / r); n <= Math.floor(t.box.max.z / r); n++) {
          let r = `${e} ${n}`;
          (i.get(r) ?? i.set(r, { x: e, z: n, in: [] }).get(r)).in.push(t);
        }
    for (let t of i.values()) {
      if (t.seen) continue;
      let n = [t],
        r = /* @__PURE__ */ new Set(),
        o = new gr();
      t.seen = !0;
      for (let e of n) {
        for (let t of e.in) r.has(t) || (r.add(t), o.union(t.box));
        for (let t = -1; t < 2; t++)
          for (let r = -1; r < 2; r++) {
            let a = i.get(`${e.x + t} ${e.z + r}`);
            a && !a.seen && ((a.seen = !0), n.push(a));
          }
      }
      let s = n.length * (o.max.y - o.min.y);
      (!a || s > a.big) && (a = { big: s, box: o, uses: e.filter((e) => r.has(e)) });
    }
    return a;
  }
  async function p1(e) {
    let t = new DataView(await e.slice(0, 20).arrayBuffer());
    if (t.byteLength < 20 || t.getUint32(0, !0) !== 0x46546c67) throw Error(`empty`);
    let n = t.getUint32(12, !0),
      r = JSON.parse(await e.slice(20, 20 + n).text()),
      { bufferViews: i = [], buffers: a = [], images: o = [], textures: s = [], accessors: c = [] } = r,
      l = (t, r) => e.slice(28 + n + t, 28 + n + t + r),
      u = (e) => e === 0 && !a[0].uri,
      d = o.length > 150 ? 256 : 512,
      f = 4e6,
      p = Promise.resolve(),
      m = /* @__PURE__ */ new Map(),
      h = (e, t) =>
        (p = p.then(async () => {
          let n = Math.floor(e / f);
          if (e + t > (n + 1) * f) return l(e, t).arrayBuffer();
          let r = m.get(n) ?? (await l(n * f, f).arrayBuffer());
          return (
            m.delete(n),
            m.set(n, r),
            m.size > 6 && m.delete(m.keys().next().value),
            r.slice(e - n * f, e - n * f + t)
          );
        }));
    delete r.animations, delete r.skins;
    for (let e of r.nodes ?? []) delete e.skin;
    for (let e of r.materials ?? []) {
      for (let t of [`normalTexture`, `occlusionTexture`, `emissiveTexture`]) delete e[t];
      e.pbrMetallicRoughness &&
        (delete e.pbrMetallicRoughness.metallicRoughnessTexture,
        delete e.pbrMetallicRoughness.baseColorTexture?.extensions),
        (e.extensions = e.extensions?.KHR_materials_unlit && { KHR_materials_unlit: {} });
    }
    for (let e of r.meshes ?? [])
      for (let t of e.primitives) {
        delete t.targets;
        for (let e of Object.keys(t.attributes))
          e === `POSITION` ||
            e === `COLOR_0` ||
            (e === `TEXCOORD_0` && r.materials?.[t.material]?.pbrMetallicRoughness?.baseColorTexture) ||
            (delete t.attributes[e], delete t.extensions?.KHR_draco_mesh_compression?.attributes[e]);
      }
    for (let e of c) {
      let t = i[e.bufferView];
      if (!t || t.extensions || e.sparse) continue;
      let n =
          { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[e.type] *
          { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }[e.componentType],
        r = t.byteStride && t.byteStride !== n,
        a = e.byteOffset ?? 0,
        o = r ? a - (a % t.byteStride) : a;
      (e.byteOffset = a - o),
        (e.bufferView =
          i.push({
            ...t,
            byteOffset: (t.byteOffset ?? 0) + o,
            byteLength: Math.min(t.byteLength - o, e.count * (r ? t.byteStride : n)),
          }) - 1);
    }
    let g = async ({ bufferView: e, uri: t, mimeType: n }) => {
        let r = i[e],
          a = await createImageBitmap(
            t ? await (await fetch(t)).blob() : l(r.byteOffset ?? 0, r.byteLength).slice(0, r.byteLength, n),
            { premultiplyAlpha: `none`, colorSpaceConversion: `none` },
          ),
          o = Math.min(1, d / Math.max(a.width, a.height)),
          s = new OffscreenCanvas(
            Math.max(1, Math.round(a.width * o)),
            Math.max(1, Math.round(a.height * o)),
          ),
          c = s.getContext(`2d`, { willReadFrequently: !0 });
        return (c.imageSmoothingQuality = `high`), c.drawImage(a, 0, 0, s.width, s.height), a.close(), s;
      },
      _ = /* @__PURE__ */ new Map(),
      v = /* @__PURE__ */ new Map(),
      y = Promise.resolve(),
      b,
      x,
      S = (e) => {
        let t = e.extensions?.KHR_draco_mesh_compression;
        return t
          ? [`bufferView:${t.bufferView}`]
          : [...Object.values(e.attributes), e.indices]
              .filter((e) => e !== void 0)
              .flatMap((e) => [`accessor:${e}`, `bufferView:${c[e].bufferView}`]);
      },
      C = async (e) => {
        let [t] = await x.call(b, [e]);
        return (b.primitiveCache = {}), t;
      },
      w = async (e) => {
        let t = new ma(),
          n = c[e.attributes.POSITION],
          r = c[e.indices]?.count ?? n?.count ?? 0;
        if (
          ((t.userData = { p: e, count: e.mode > 4 ? Math.max(0, r - 2) * 3 : r }),
          e.attributes.COLOR_0 !== void 0 && (t.attributes.color = !0),
          (t.boundingBox = new gr()),
          n?.min && n.max)
        ) {
          let e = n.normalized
            ? ({ 5120: 1 / 127, 5121: 1 / 255, 5122: 1 / 32767, 5123: 1 / 65535 }[n.componentType] ?? 1)
            : 1;
          t.boundingBox.min.fromArray(n.min).multiplyScalar(e),
            t.boundingBox.max.fromArray(n.max).multiplyScalar(e);
        } else if (n) {
          let n = await C(e);
          n.computeBoundingBox(), t.boundingBox.copy(n.boundingBox), S(e).forEach((e) => b.cache.remove(e));
        }
        return (t.boundingSphere = t.boundingBox.getBoundingSphere(new ia())), t;
      };
    return {
      scene: (
        await new cm()
          .setMeshoptDecoder(f_)
          .setDRACOLoader(new u_())
          .register((e) => {
            (b = e),
              (x = e.loadGeometries),
              (e.loadGeometries = (e) =>
                Promise.all(
                  e.map((e) => {
                    let t = JSON.stringify([e.attributes, e.indices, e.mode, e.extensions]);
                    return v.get(t) ?? v.set(t, w(e)).get(t);
                  }),
                ));
            let { loadBuffer: t } = e;
            e.loadBuffer = (n) => (u(n) ? l(0, a[0].byteLength).arrayBuffer() : t.call(e, n));
            let { add: n } = e.cache;
            return (
              (e.cache.add = (e, t) => {
                e.startsWith?.(`InterleavedBuffer`) || n(e, t);
              }),
              {
                name: `from-file`,
                loadBufferView: (e) => {
                  let t = i[e];
                  return u(t.buffer) && !t.extensions ? h(t.byteOffset ?? 0, t.byteLength) : null;
                },
                async loadTexture(e) {
                  let t = s[e],
                    n = t.source ?? Object.values(t.extensions ?? {})[0]?.source;
                  _.has(n) || _.set(n, (y = y.then(() => g(o[n])).catch((e) => (console.warn(e), null))));
                  let r = await _.get(n);
                  if (!r) return null;
                  let i = new rt(r);
                  return (i.flipY = !1), i;
                },
              }
            );
          })
          .parseAsync(r, ``)
      ).scene,
      load: async function* (e) {
        let t = /* @__PURE__ */ new Map();
        for (let n of e) for (let e of S(n.userData.p)) t.set(e, (t.get(e) ?? 0) + 1);
        for (let n = 0; n < e.length; ) {
          let r = [],
            i = 0;
          do r.push(e[n]), (i += e[n++].userData.count);
          while (n < e.length && i + e[n].userData.count < 15e5);
          let a = await Promise.all(r.map((e) => C(e.userData.p)));
          for (let e of r)
            for (let n of S(e.userData.p)) t.set(n, t.get(n) - 1), t.get(n) || b.cache.remove(n);
          for (; r.length; ) yield [r.shift(), a.shift()];
        }
      },
    };
  }
  let m1 = /* @__PURE__ */ new Int32Array();
  function h1(e) {
    let t = e.g.attributes.position,
      n = e.g.index,
      r = e.idx?.length ?? e.count,
      i = [],
      a = new Uint32Array(r);
    m1.length < t.count && (m1 = new Int32Array(t.count));
    for (let t = 0; t < r; t++) {
      let r = e.idx ? e.idx[t] : n ? n.getX(t) : t;
      m1[r] || (m1[r] = i.push(r)), (a[t] = m1[r] - 1);
    }
    for (let e of i) m1[e] = 0;
    return { own: i, full: a };
  }
  let g1 = (e, t, n) => {
    let r = new Float32Array(t.length * n);
    return (
      t.forEach((t, i) => {
        for (let a = 0; a < n; a++) r[i * n + a] = e.getComponent(t, a);
      }),
      r
    );
  };
  function _1(e) {
    let { own: t, full: n } = h1(e),
      r = e.g.attributes,
      i = {};
    for (let [e, n] of [
      [`position`, 3],
      [`uv`, 2],
      [`color`, 3],
    ])
      r[e] && (i[e] = new J(g1(r[e], t, n), n));
    (e.g = { attributes: i }), (e.idx = n);
  }
  function e0(e, t, n = 0) {
    let { own: r, full: i } = h1(e),
      a = i.length,
      o = g1(e.g.attributes.position, r, 3);
    if (!e.M.map) {
      let e = p_.generatePositionRemap(o, 3);
      for (let t = 0; t < a; t++) i[t] = e[i[t]];
    }
    return p_.simplify(i, o, 3, n, t / e.scale, [`ErrorAbsolute`, `Prune`])[0].map((e) => r[e]);
  }
  async function t0(e, t, n) {
    let r = [],
      i = [],
      a = (e, t) => {
        for (let n = e.length - 1; n >= t; n--) e[n] -= e[n - t];
        return e;
      },
      o = /* @__PURE__ */ new Map(),
      s = [];
    for (let { P: t, I: c, U: l, C: u, uvAt: d, src: f, image: p } of e) {
      let e;
      if (p) {
        if (!o.has(p)) {
          let e = Math.min(1, n / Math.max(p.width, p.height)),
            t = new OffscreenCanvas(
              Math.max(1, Math.round(p.width * e)),
              Math.max(1, Math.round(p.height * e)),
            );
          t.getContext(`2d`).drawImage(p, 0, 0, t.width, t.height);
          let i = await t.convertToBlob({ type: `image/webp`, quality: 0.75 });
          i.type !== `image/webp` &&
            !f.cut &&
            (i = await t.convertToBlob({ type: `image/jpeg`, quality: 0.8 })),
            o.set(p, r.length),
            r.push(i);
        }
        e = o.get(p);
      }
      s.push({ points: t.length / 3, corners: c.length, uv: !!l, col: !!u, uvAt: d, src: f, img: e }),
        i.push(a(t.slice(), 3), c, ...(l ? [a(l.slice(), 2)] : []), ...(u ? [u] : []));
    }
    let c = new TextEncoder().encode(
        JSON.stringify({ ...t, parts: s, images: r.map((e) => ({ type: e.type, size: e.size })) }),
      ),
      l = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(4));
    return (
      l.setUint32(0, c.length, !0),
      new Uint8Array(
        await new Response(
          new Blob([l, c, ...i, ...r]).stream().pipeThrough(new CompressionStream(`gzip`)),
        ).arrayBuffer(),
      )
    );
  }
  async function n0(e, { tell: t = () => {} } = {}) {
    t(`read`);
    let n = performance.now(),
      { scene: r, load: i } = await p1(e);
    t(`shape`), r.updateMatrixWorld(!0);
    let a = /* @__PURE__ */ new Map(),
      o = [],
      s = new gr();
    new B();
    let c = new H(),
      l = [],
      u = (e) => {
        for (; e; e = e.parent) if (u1.test(e.name)) return !0;
        return !1;
      };
    if (
      (r.traverse((e) => {
        if (!e.isMesh) return;
        let t = e.material,
          n = e.geometry,
          r = Math.floor(n.userData.count / 3) * 3;
        if (r)
          for (let i = 0; i < (e.isInstancedMesh ? e.count : 1); i++) {
            let l = e.matrixWorld.clone();
            e.isInstancedMesh && (e.getMatrixAt(i, c), l.multiply(c));
            let d = n.boundingBox.clone().applyMatrix4(l),
              f = l.getMaxScaleOnAxis();
            s.union(d);
            let p = `${n.uuid} ${t.uuid}`,
              m = a.get(p) ?? a.set(p, { g: n, M: t, count: r, scale: 0 }).get(p);
            (m.scale = Math.max(m.scale, f)),
              o.push({
                p: m,
                m: l,
                box: d,
                size: n.boundingSphere.radius * 2 * f,
                name: e.parent?.name || e.name,
                rail: l1.test(`${t.name} ${e.name} ${e.parent?.name}`),
                door: u1.test(t.name) || u(e),
              });
          }
      }),
      !o.length || s.isEmpty())
    )
      throw Error(`empty`);
    let d = s.getSize(new B()),
      { uses: f, box: p } = f1(o, 2 / i1(d.y), d);
    f.length < o.length && l.push(`far`);
    let m = p.getSize(new B()),
      h = i1(m.y),
      g = f.reduce((e, t) => e + t.p.count / 3, 0),
      _ = [...new Set(f.map((e) => e.p))].reduce((e, t) => e + t.count / 3, 0),
      v = () => {
        let e = /* @__PURE__ */ new Map();
        for (let t of f) e.set(t.name, (e.get(t.name) ?? 0) + t.p.count / 3);
        return Object.assign(/* @__PURE__ */ Error(`heavy`), {
          before: g,
          names: [...e]
            .sort((e, t) => t[1] - e[1])
            .slice(0, 3)
            .map(([e]) => e),
        });
      };
    if (_ > 14e7) throw v();
    let y = f,
      b = g > o1,
      x = /* @__PURE__ */ new Map();
    await p_.ready;
    for (let e of f) e.p.size = Math.max(e.p.size ?? 0, e.size * h);
    for (let e of new Set(f.map((e) => e.p))) (x.get(e.g) ?? x.set(e.g, []).get(e.g)).push(e);
    let S = (e, t) => Math.min(t, Math.max(0.004, e.size * 0.03));
    for await (let [e, t] of i([...x.keys()]))
      for (let n of x.get(e))
        (n.g = t),
          (n.count = Math.min(n.count, Math.floor((t.index ?? t.attributes.position).count / 3) * 3)),
          (n.scale *= h),
          b && n.count > 36 && (n.idx = e0(n, S(n, g > 3e6 ? 0.05 : 0.015))),
          _1(n);
    let C = e1(m.y);
    for (let {
      p: { g: e, idx: t },
      m: { elements: n },
    } of f) {
      let r = e.attributes.position.array,
        i = (e, t) => n[t] * r[e] + n[t + 4] * r[e + 1] + n[t + 8] * r[e + 2] + n[t + 12];
      for (let e = 0; e < t.length; e += 3) {
        let [n, r, a] = [t[e] * 3, t[e + 1] * 3, t[e + 2] * 3],
          o = i(n, 0),
          s = i(n, 2);
        C.add(
          i(n, 1) - p.min.y,
          i(r, 1) - p.min.y,
          i(a, 1) - p.min.y,
          Math.abs((i(r, 0) - o) * (i(a, 2) - s) - (i(a, 0) - o) * (i(r, 2) - s)) / 2,
        );
      }
    }
    let { floors: w, sure: T, scale: E } = a1(C);
    T || l.push(`floors`), E !== 1 && l.push(`units`);
    for (let e of new Set(f.map((e) => e.p))) (e.scale *= E / h), (e.size *= E / h);
    for (let e of f) e.size *= E / h;
    h = E;
    let D = p.min.y * h,
      O = D < 0 && D > -0.15 * m.y * h ? 0 : D,
      k = new H()
        .makeScale(h, h, h)
        .setPosition(-((p.min.x + p.max.x) / 2) * h, -O, -((p.min.z + p.max.z) / 2) * h),
      A = p.max.y * h - O,
      j = [(m.x * h) / 2, (m.z * h) / 2];
    if (b) {
      l.push(`light`);
      let e = new Set(f.map((e) => e.p)),
        t = () => f.reduce((e, t) => e + t.p.idx.length / 3, 0);
      if (t() > o1) for (let t of e) t.idx.length > 36 && (t.idx = e0(t, S(t, 0.05)));
      let n = t();
      if (n > o1)
        for (let t of e)
          t.idx.length / 3 > o1 / 10 &&
            (t.idx = e0(t, 0.4, Math.floor((t.idx.length * o1 * 0.8) / n / 3) * 3));
      let r = (e) => e.p.idx.length / 3,
        i = (e) => e.size ** 2 / r(e),
        a = o1;
      y = f
        .filter(r)
        .sort((e, t) => i(t) - i(e))
        .filter((e) => (a -= r(e)) >= 0);
    }
    t(`pack`);
    let M = Math.max(0.005, Math.max(A, j[0] * 2, j[1] * 2) / 65e3),
      N = /* @__PURE__ */ new Map(),
      P = [0, 1, 2].map(() => new B()),
      F = [];
    for (let e of y) {
      let t = `${e.p.M.uuid} ${e.rail} ${e.door}`;
      (N.get(t) ?? N.set(t, { M: e.p.M, rail: e.rail, door: e.door, list: [] }).get(t)).list.push(e);
    }
    let I = 0;
    for (let { M: e, rail: t, door: n, list: r } of N.values()) {
      let i = c1.test(e.name) || (e.transparent && e.opacity < 0.85),
        a = i && t,
        o = !i && (d1.test(e.name) || e.emissive?.getHex() > 0),
        s = !i && e.map?.image,
        c = !i && !!e.vertexColors,
        l = /* @__PURE__ */ new Map(),
        u = [],
        d = [],
        f = [],
        p = [],
        m = 1 / 0,
        h = 1 / 0,
        g = -1 / 0,
        _ = -1 / 0;
      if (s)
        for (let {
          p: { g: e, idx: t },
        } of r) {
          let { uv: n } = e.attributes;
          for (let e = 0; n && e < t.length; e++) {
            let r = t[e],
              i = n.getX(r),
              a = n.getY(r);
            (m = Math.min(m, i)), (g = Math.max(g, i)), (h = Math.min(h, a)), (_ = Math.max(_, a));
          }
        }
      let v = !s || m === 1 / 0,
        y = Math.max(1 / 1024, (g - m) / 65e3, (_ - h) / 65e3);
      for (let {
        p: { g: e, idx: t },
        m: n,
      } of r) {
        let { position: r, uv: i, color: a } = e.attributes,
          o = k.clone().multiply(n),
          s = o.determinant() < 0 ? [2, 1, 0] : [0, 1, 2];
        for (let e = 0; e < t.length; e += 3) {
          let n = s.map((n) => t[e + n]),
            g = n.map(
              (e, t) => (
                P[t].fromBufferAttribute(r, e).applyMatrix4(o),
                [P[t].x + j[0], P[t].y, P[t].z + j[1]].map((e) =>
                  Math.max(0, Math.min(65535, Math.round(e / M))),
                )
              ),
            ),
            _ = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2];
          _(g[0], g[1]) ||
            _(g[1], g[2]) ||
            _(g[0], g[2]) ||
            n.forEach((e, t) => {
              let [n, r, o] = g[t],
                s = v
                  ? null
                  : [i ? Math.round((i.getX(e) - m) / y) : 0, i ? Math.round((i.getY(e) - h) / y) : 0],
                _ = c
                  ? [0, 1, 2].map((t) =>
                      a ? Math.round(Math.sqrt(Math.min(1, Math.max(0, a.getComponent(e, t)))) * 255) : 255,
                    )
                  : null,
                b = s || _ ? `${n} ${r} ${o} ${s} ${_}` : (n * 65536 + r) * 65536 + o,
                x = l.get(b),
                S = l.size;
              x === void 0
                ? (l.set(b, S), u.push(n, r, o), s && f.push(...s), _ && p.push(..._), d.push(0))
                : d.push(S - x);
            });
        }
      }
      d.length &&
        ((I += d.length / 3),
        F.push({
          P: Uint16Array.from(u),
          I: Int32Array.from(d),
          U: v ? null : Uint16Array.from(f),
          C: c ? Uint8Array.from(p) : null,
          uvAt: v ? void 0 : [m, h, y],
          image: v ? null : e.map.image,
          src: {
            name: a ? `rail_glass` : i ? `glass` : o ? `led` : `up ${e.name}`.slice(0, 60),
            color: `#${(e.color ?? new G(`#ccc`)).getHexString()}`,
            roughness: e.roughness ?? 0.8,
            metalness: e.metalness ?? 0,
            side: e.side,
            ...(s && (e.transparent || e.alphaTest > 0) && { cut: !0 }),
            ...(n && { door: n }),
          },
        }));
    }
    let L = { v: 1, step: M, size: [j[0] * 2, A, j[1] * 2], height: A },
      ee;
    for (let e of [512, 256, 128]) if ((ee = await t0(F, L, e)).length <= s1) break;
    if (ee.length > s1) throw v();
    return {
      bytes: ee,
      floors: w,
      height: A,
      wide: j[0] * 2,
      deep: j[1] * 2,
      notes: l,
      before: g,
      after: I,
      mb: e.size / 1e6,
      ms: performance.now() - n,
    };
  }
  let r0 = {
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
  };
  /*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.4
*/
  var i0 = Uint8Array,
    a0 = Uint16Array,
    o0 = Int32Array,
    s0 = new i0([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0,
    ]),
    c0 = new i0([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    l0 = new i0([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    u0 = function (e, t) {
      for (var n = new a0(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
      for (var i = new o0(n[30]), r = 1; r < 30; ++r)
        for (var a = n[r]; a < n[r + 1]; ++a) i[a] = ((a - n[r]) << 5) | r;
      return { b: n, r: i };
    },
    d0 = u0(s0, 2),
    f0 = d0.b,
    p0 = d0.r;
  (f0[28] = 258), (p0[258] = 28);
  var m0 = u0(c0, 0),
    h0 = m0.b;
  m0.r;
  for (var g0 = new a0(32768), $ = 0; $ < 32768; ++$) {
    var _0 = (($ & 43690) >> 1) | (($ & 21845) << 1);
    (_0 = ((_0 & 52428) >> 2) | ((_0 & 13107) << 2)),
      (_0 = ((_0 & 61680) >> 4) | ((_0 & 3855) << 4)),
      (g0[$] = (((_0 & 65280) >> 8) | ((_0 & 255) << 8)) >> 1);
  }
  for (
    var ev = function (e, t, n) {
        for (var r = e.length, i = 0, a = new a0(t); i < r; ++i) e[i] && ++a[e[i] - 1];
        var o = new a0(t);
        for (i = 1; i < t; ++i) o[i] = (o[i - 1] + a[i - 1]) << 1;
        var s;
        if (n) {
          s = new a0(1 << t);
          var c = 15 - t;
          for (i = 0; i < r; ++i)
            if (e[i])
              for (
                var l = (i << 4) | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | ((1 << u) - 1);
                d <= f;
                ++d
              )
                s[g0[d] >> c] = l;
        } else for (s = new a0(r), i = 0; i < r; ++i) e[i] && (s[i] = g0[o[e[i] - 1]++] >> (15 - e[i]));
        return s;
      },
      tv = new i0(288),
      $ = 0;
    $ < 144;
    ++$
  )
    tv[$] = 8;
  for (var $ = 144; $ < 256; ++$) tv[$] = 9;
  for (var $ = 256; $ < 280; ++$) tv[$] = 7;
  for (var $ = 280; $ < 288; ++$) tv[$] = 8;
  for (var nv = new i0(32), $ = 0; $ < 32; ++$) nv[$] = 5;
  var rv = /*#__PURE__*/ ev(tv, 9, 1),
    iv = /*#__PURE__*/ ev(nv, 5, 1),
    av = function (e) {
      for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
      return t;
    },
    ov = function (e, t, n) {
      var r = (t / 8) | 0;
      return ((e[r] | (e[r + 1] << 8)) >> (t & 7)) & n;
    },
    sv = function (e, t) {
      var n = (t / 8) | 0;
      return (e[n] | (e[n + 1] << 8) | (e[n + 2] << 16)) >> (t & 7);
    },
    cv = function (e) {
      return ((e + 7) / 8) | 0;
    },
    lv = function (e, t, n) {
      return (
        (t == null || t < 0) && (t = 0),
        (n == null || n > e.length) && (n = e.length),
        new i0(e.subarray(t, n))
      );
    },
    uv = [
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
    dv = function (e, t, n) {
      var r = Error(t || uv[e]);
      if (((r.code = e), Error.captureStackTrace && Error.captureStackTrace(r, dv), !n)) throw r;
      return r;
    },
    fv = function (e, t, n, r) {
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
      if (!i || (u && !p)) return s ? new i0(0) : n.subarray(0, t.b || 0);
      s && (n = new i0(i * 3));
      var _ = function (e) {
        var t = n.length;
        if (e > t) {
          var r = new i0(Math.max(t * 2, e));
          r.set(n), (n = r);
        }
      };
      do {
        if (!p) {
          u = ov(e, d, 1);
          var v = ov(e, d + 1, 3);
          if (((d += 3), !v)) {
            var y = cv(d) + 4,
              b = e[y - 4] | (e[y - 3] << 8),
              x = y + b;
            if (x > i) {
              c && dv(0);
              break;
            }
            l && _(f + b),
              n.set(e.subarray(y, Math.min(x, y + n.length - f)), f),
              (t.b = f += b),
              (t.p = d = x * 8),
              (t.f = u);
            continue;
          }
          if (v == 1) (p = rv), (m = iv), (h = 9), (g = 5);
          else if (v == 2) {
            var S = ov(e, d, 31) + 257,
              C = ov(e, d + 10, 15) + 4,
              w = S + ov(e, d + 5, 31) + 1;
            d += 14;
            for (var T = new i0(w), E = new i0(19), D = 0; D < C; ++D) E[l0[D]] = ov(e, d + D * 3, 7);
            d += C * 3;
            for (var O = av(E), k = (1 << O) - 1, A = ev(E, O, 1), D = 0; D < w; ) {
              var j = A[ov(e, d, k)];
              d += j & 15;
              var y = j >> 4;
              if (y < 16) T[D++] = y;
              else {
                var M = 0,
                  N = 0;
                for (
                  y == 16
                    ? ((N = 3 + ov(e, d, 3)), (d += 2), (M = T[D - 1]))
                    : y == 17
                      ? ((N = 3 + ov(e, d, 7)), (d += 3))
                      : y == 18 && ((N = 11 + ov(e, d, 127)), (d += 7));
                  N--;

                )
                  T[D++] = M;
              }
            }
            var P = T.subarray(0, S),
              F = T.subarray(S);
            (h = av(P)), (g = av(F)), (p = ev(P, h, 1)), (m = ev(F, g, 1));
          } else dv(1);
          if (d > o) {
            c && dv(0);
            break;
          }
        }
        l && _(f + 131072);
        for (var I = (1 << h) - 1, L = (1 << g) - 1, ee = d; ; ee = d) {
          var M = p[sv(e, d) & I],
            te = M >> 4;
          if ((d += M & 15) > o) {
            c && dv(0);
            break;
          }
          if ((M || dv(2), te < 256)) n[f++] = te;
          else if (te == 256) {
            (ee = d), (p = null);
            break;
          } else {
            var ne = te - 254;
            if (te > 264) {
              var D = te - 257,
                re = s0[D];
              (ne = ov(e, d, (1 << re) - 1) + f0[D]), (d += re);
            }
            var ie = m[sv(e, d) & L],
              ae = ie >> 4;
            ie || dv(3), (d += ie & 15);
            var F = h0[ae];
            if (ae > 3) {
              var re = c0[ae];
              (F += sv(e, d) & ((1 << re) - 1)), (d += re);
            }
            if (d > o) {
              c && dv(0);
              break;
            }
            l && _(f + 131072);
            var R = f + ne;
            if (f < F) {
              var z = a - F,
                B = Math.min(F, R);
              for (z + f < 0 && dv(3); f < B; ++f) n[f] = r[z + f];
            }
            for (; f < R; ++f) n[f] = n[f - F];
          }
        }
        (t.l = p), (t.p = ee), (t.b = f), (t.f = u), p && ((u = 1), (t.m = h), (t.d = m), (t.n = g));
      } while (!u && (l || f < n.length));
      return f != n.length && s ? lv(n, 0, f) : n.subarray(0, f);
    },
    pv = /*#__PURE__*/ new i0(0),
    mv = function (e) {
      (e[0] != 31 || e[1] != 139 || e[2] != 8) && dv(6, `invalid gzip data`);
      var t = e[3],
        n = 10;
      t & 4 && (n += (e[10] | (e[11] << 8)) + 2);
      for (var r = ((t >> 3) & 1) + ((t >> 4) & 1); r > 0; r -= !e[n++]);
      return n + (t & 2);
    },
    hv = function (e) {
      var t = e.length;
      return (e[t - 4] | (e[t - 3] << 8) | (e[t - 2] << 16) | (e[t - 1] << 24)) >>> 0;
    };
  function gv(e, t) {
    var n = mv(e),
      r = e.length - n - 8,
      i = hv(e);
    return (
      (r < 0 || i > r * 1032) && dv(6, `invalid gzip data`),
      fv(e.subarray(n, -8), { i: 2 }, (t && t.out) || new i0(i), t && t.dictionary)
    );
  }
  var _v = typeof TextDecoder < `u` && /*#__PURE__*/ new TextDecoder();
  try {
    _v.decode(pv, { stream: !0 });
  } catch {}
  let ey = /^(\d{1,3})(?:p(\d{1,6})(?:-(\d{1,5}))?|f(\d{1,6})-(\d{1,5}))?$/,
    ty = (e) => (e.includes(`f`) ? 3 : e.includes(`-`) ? 2 : +!!e.includes(`p`)),
    ny = (e) => parseInt(e, 10),
    ry = [`color`, `kind`, `gloss`, `size`, `clear`, `turn`].slice(2),
    iy = (e) =>
      e.reduce((e, t) => {
        if (t?.kind) for (let t of ry) delete e[t];
        return Object.assign(e, t);
      }, {}),
    ay = (e) => {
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
  function oy({ pos: e, idx: t, uv: n, col: r }) {
    let i = t.length / 3,
      a = ay(i),
      o = ay(i),
      s = new Float32Array(i * 3),
      c = e.length / 3,
      l = /* @__PURE__ */ new Map(),
      u = new Int32Array(i * 3).fill(-1),
      d = t;
    if (n || r) {
      let n = /* @__PURE__ */ new Map();
      d = t.map((t) => {
        let r = (e[t * 3] * 65536 + e[t * 3 + 1]) * 65536 + e[t * 3 + 2];
        return n.has(r) || n.set(r, t), n.get(r);
      });
    }
    for (let n = 0; n < i; n++) {
      let [r, i, a] = [t[n * 3] * 3, t[n * 3 + 1] * 3, t[n * 3 + 2] * 3],
        o = [0, 1, 2].map((t) => e[i + t] - e[r + t]),
        c = [0, 1, 2].map((t) => e[a + t] - e[r + t]),
        l = [o[1] * c[2] - o[2] * c[1], o[2] * c[0] - o[0] * c[2], o[0] * c[1] - o[1] * c[0]],
        u = Math.hypot(...l) || 1;
      s.set(
        l.map((e) => e / u),
        n * 3,
      );
    }
    for (let e = 0; e < i * 3; e++) {
      let t = Math.floor(e / 3),
        n = d[e],
        r = d[e % 3 == 2 ? e - 2 : e + 1],
        i = n < r ? n * c + r : r * c + n;
      (u[e] = l.get(i) ?? -1), l.set(i, e);
      for (let n = u[e], r = 0; n >= 0 && r < 8; n = u[n], r++) {
        let e = Math.floor(n / 3);
        a.join(e, t),
          Math.abs(s[e * 3] * s[t * 3] + s[e * 3 + 1] * s[t * 3 + 1] + s[e * 3 + 2] * s[t * 3 + 2]) > 0.94 &&
            o.join(e, t);
      }
    }
    return { p: a.all(), f: o.all() };
  }
  let sy = (e, t) => {
    let n = 0;
    for (; e[n] < t; ) n++;
    return n;
  };
  function cy({ parts: e, step: t, size: n, height: r }, i, a) {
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
  function ly(e, t, n) {
    let { p: r, f: i } = (e.sorted ??= oy(e)),
      { pos: a, idx: o } = e,
      s = [],
      c = [],
      l = [],
      u = /* @__PURE__ */ new Map(),
      d = /* @__PURE__ */ new Map(),
      f = (e) => [0, 1, 2].map((t) => a[o[e * 3 + t] * 3 + 1]),
      p = (e, n, r) => {
        r && u.set(s.length, r), s.push(e), l.push(n), c.push(sy(t, n));
      };
    for (let e = 0; e < r.length; e++) {
      let t = d.get(r[e]) ?? { lo: 1 / 0, hi: -1 / 0 },
        n = f(e);
      (t.lo = Math.min(t.lo, ...n)), (t.hi = Math.max(t.hi, ...n)), d.set(r[e], t);
    }
    for (let e of d.values()) {
      e.cuts = t.filter((t) => t > e.lo + 0.8 * n && t < e.hi - 0.8 * n);
      let r = [e.lo, ...e.cuts, e.hi];
      e.mids = r.slice(1).map((e, t) => Math.round((r[t] + e) / 2));
    }
    for (let e = 0; e < r.length; e++) {
      let t = d.get(r[e]),
        i = f(e),
        a = Math.min(...i),
        o = Math.max(...i),
        s = t.cuts.filter((e) => e > a + 0.05 * n && e < o - 0.05 * n);
      if (!s.length) {
        p(e, t.mids[sy(t.cuts, (a + o) / 2)]);
        continue;
      }
      let c = (e) => e[0] * i[0] + e[1] * i[1] + e[2] * i[2],
        l = (t, n) => {
          for (let r = 2; r < t.length; r++) p(e, n, [t[0], t[r - 1], t[r]]);
        },
        u = [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ];
      for (let e of s) {
        let n = [],
          r = [];
        u.forEach((t, i) => {
          let a = u[(i + 1) % u.length],
            o = c(t) - e,
            s = c(a) - e;
          if (((o < 0 ? n : r).push(t), o < 0 != s < 0)) {
            let e = t.map((e, t) => e + ((a[t] - e) * o) / (o - s));
            n.push(e), r.push(e);
          }
        }),
          l(n, t.mids[t.cuts.indexOf(e)]),
          (u = r);
      }
      l(u, t.mids[t.cuts.indexOf(s.at(-1)) + 1]);
    }
    return {
      p: r,
      f: i,
      lines: t,
      from: Uint32Array.from(s),
      floor: Uint8Array.from(c),
      mid: Uint16Array.from(l),
      share: u,
    };
  }
  let uy = (e, { p: t, f: n, lines: r }) => {
    let [, , i, a, o, s] = ey.exec(e),
      c = sy(r, a ?? s);
    return [0, t[i ?? o], t[i ?? o] * 256 + c, n[o] * 256 + c].slice(0, ty(e) + 1);
  };
  function dy(e, t, n) {
    let r = [0, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()],
      { p: i, f: a, from: o, floor: s } = n;
    for (let i of e) ty(i) && ny(i) === t && r[ty(i)].set(uy(i, n).at(-1), i);
    return (e) => {
      let t = i[o[e]],
        n = s[e];
      return [r[1].get(t), r[2].get(t * 256 + n), r[3].get(a[o[e]] * 256 + n)].filter(Boolean);
    };
  }
  function fy(e, t, n) {
    let r = dy(Object.keys(e), t, n),
      i = { tris: [] },
      a = {},
      o = /* @__PURE__ */ new Map([[``, { set: i }]]),
      s = (n) => {
        let r = iy([e[t], ...n.map((t) => e[t])]);
        for (let e in r) r[e] === `file` && delete r[e];
        let { color: i, ...o } = r,
          s = `${[o.kind, ...ry.map((e) => o[e] && e + o[e])].filter(Boolean).join(` `)}${i ? ` ink` : ``}`;
        return (
          o.kind !== `hide` && {
            color: i,
            set: (a[s] ??= { id: s, look: o, tris: [], ...(i && { ink: [] }) }),
          }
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
  function py(e) {
    let t = gv(e),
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
  let my = [-0.3, 0.12, 0.6, 1.1];
  async function hy({ bytes: e, type: t }, n) {
    let r = await createImageBitmap(new Blob([e], { type: t })),
      i = new OffscreenCanvas(16, 16).getContext(`2d`, { willReadFrequently: !0 });
    (i.imageSmoothingQuality = `high`), i.drawImage(r, 0, 0, 16, 16), r.close();
    let { data: a } = i.getImageData(0, 0, 16, 16),
      o = [0, 0, 0, 0];
    for (let e = 0; e < a.length; e += 4) {
      let t = a[e + 3] / 255;
      o[3] += t;
      for (let n = 0; n < 3; n++) o[n] += (a[e + n] / 255) ** 2.2 * t;
    }
    return `#${[1, 3, 5]
      .map((e, t) =>
        Math.round(((o[t] / (o[3] || 1)) * (parseInt(n.slice(e, e + 2), 16) / 255) ** 2.2) ** (1 / 2.2) * 255)
          .toString(16)
          .padStart(2, `0`),
      )
      .join(``)}`;
  }
  function gy(e, t) {
    let [n, r, i] = t,
      a = 400 / Math.hypot(n, r, i),
      o = /* @__PURE__ */ new Float32Array(16e4),
      s = /* @__PURE__ */ new Int32Array(16e4),
      c = Math.max(...e.map((e) => e.P.length)),
      l = new Float32Array(c),
      u = [],
      d = 0;
    for (let t of e) u.push(d), (d += t.idx.length / 3);
    let f = new Uint32Array(d);
    for (let t of my)
      for (let c = 0; c < 12; c++) {
        let d = ((c + (t > 0.3 ? 0.5 : 0)) / 12) * Math.PI * 2,
          p = Math.cos(d),
          m = Math.sin(d),
          h = Math.cos(t),
          g = Math.sin(t);
        o.fill(-1 / 0), s.fill(-1);
        for (let t of [!1, !0])
          e.forEach((e, c) => {
            if (!!e.thin !== t) return;
            let { P: d, idx: _ } = e;
            for (let e = 0; e < d.length; e += 3) {
              let t = d[e] - n / 2,
                o = d[e + 1] - r / 2,
                s = d[e + 2] - i / 2;
              (l[e] = (t * p - s * m) * a + 200),
                (l[e + 1] = (o * h - (t * m + s * p) * g) * a + 200),
                (l[e + 2] = (t * m + s * p) * h + o * g);
            }
            for (let e = 0; e < _.length; e += 3) {
              let [n, r, i] = [_[e] * 3, _[e + 1] * 3, _[e + 2] * 3],
                a = l[n],
                d = l[n + 1],
                p = l[r] - a,
                m = l[r + 1] - d,
                h = l[i] - a,
                g = l[i + 1] - d,
                v = p * g - h * m;
              if (Math.abs(v) < 1e-6) continue;
              let y = Math.floor(a + Math.max(0, p, h) - 0.5),
                b = Math.floor(d + Math.max(0, m, g) - 0.5),
                x = u[c] + e / 3;
              for (let e = Math.ceil(d + Math.min(0, m, g) - 0.5); e <= b; e++)
                for (let c = Math.ceil(a + Math.min(0, p, h) - 0.5); c <= y; c++) {
                  let u = c + 0.5 - a,
                    _ = e + 0.5 - d,
                    y = (u * g - h * _) / v,
                    b = (p * _ - u * m) / v;
                  if (y < 0 || b < 0 || y + b > 1) continue;
                  let S = l[n + 2] + y * (l[r + 2] - l[n + 2]) + b * (l[i + 2] - l[n + 2]),
                    C = e * 400 + c;
                  S <= o[C] || (t ? f[x]++ : ((o[C] = S), (s[C] = x)));
                }
            }
          });
        for (let e of s) e >= 0 && f[e]++;
      }
    return e.map((e, t) => f.subarray(u[t], u[t] + e.idx.length / 3));
  }
  function _y(e, t) {
    let n = [];
    e.forEach(({ P: e, idx: r }, i) => {
      let a = new Uint32Array(e.length / 3).map((e, t) => t),
        o = (e) => {
          for (; a[e] !== e; ) e = a[e] = a[a[e]];
          return e;
        },
        s = /* @__PURE__ */ new Map();
      for (let e = 0; e < r.length; e += 3) (a[o(r[e + 1])] = o(r[e])), (a[o(r[e + 2])] = o(r[e]));
      for (let e = 0; e < r.length / 3; e++)
        if (t[i][e]) {
          let n = o(r[e * 3]),
            a = s.get(n) ?? s.set(n, { q: i, tris: [], sum: 0 }).get(n);
          a.tris.push(e), (a.sum += t[i][e]);
        }
      n.push(...s.values());
    });
    let r = e.map(() => []),
      i = 14e3;
    for (let t of n.sort((e, t) => t.sum / t.tris.length - e.sum / e.tris.length))
      if ((i -= t.tris.length) >= 0)
        for (let n of t.tris) r[t.q].push(...e[t.q].idx.subarray(n * 3, n * 3 + 3));
      else i += t.tris.length;
    return r;
  }
  async function e2(e, { look: t, height: n, floors: r }, i = hy, a = 3e5) {
    if (e.length < a) return null;
    await p_.ready;
    let o = py(e),
      { parts: s, step: c, size: l, height: u, images: d } = o,
      f = l.map((e) => e / c),
      p = u / c / n,
      m = new Set(Object.keys(t).filter(ty).map(ny)),
      h = m.size && cy(o, r, p),
      g = [];
    for (let [e, n] of s.entries()) {
      let { pos: r, idx: a, col: o, src: s, img: l } = n,
        u = m.has(e) && ly(n, h, p),
        f = /* @__PURE__ */ new Map(),
        _ = s.cut || /^rail/.test(s.name),
        v = (e, t) => {
          let n = JSON.stringify(e);
          (f.get(n) ?? f.set(n, { l: e, tris: [] }).get(n)).tris.push(t);
        };
      if (u)
        fy(t, e, u).forEach(({ look: n = t[e] ?? {}, tris: r, ink: i }) =>
          r.forEach((e, t) => v(i ? { ...n, color: i[t] } : n, e)),
        );
      else {
        let n = t[e] ?? {};
        for (let e = 0; e < a.length / 3; e++) v(n, e);
      }
      for (let { l: e, tris: t } of f.values()) {
        if (e.kind === `hide`) continue;
        let n = /* @__PURE__ */ new Map(),
          f = [],
          p = [],
          m = new Uint32Array(t.length * 3);
        t.forEach((e, t) => {
          let i = (u ? u.from[e] : e) * 3,
            s = u && u.share.get(e);
          for (let e = 0; e < 3; e++) {
            let c = (t, n) =>
                s
                  ? Math.round(s[e].reduce((e, r, o) => e + r * t[a[i + o] * 3 + n], 0))
                  : t[a[i + e] * 3 + n],
              l = [c(r, 0), c(r, 1), c(r, 2)],
              u = (l[0] * 65536 + l[1]) * 65536 + l[2];
            n.has(u) || (n.set(u, f.length / 3), f.push(...l), o && p.push(c(o, 0), c(o, 1), c(o, 2))),
              (m[t * 3 + e] = n.get(u));
          }
        });
        let h = Float32Array.from(f),
          v = r0[e.kind];
        g.push({
          l: e,
          P: h,
          C: p,
          thin: v ? /^rail/.test(v.as) : _,
          idx: m.length > 36 ? p_.simplify(m, h, 3, 0, 0.03 / c, [`ErrorAbsolute`, `Prune`])[0] : m,
          src: {
            ...s,
            cut: void 0,
            ...(l !== void 0 && { color: e.kind && !e.color ? `#d8cfbf` : await i(d[l], s.color) }),
          },
        });
      }
    }
    let _ = _y(g, gy(g, f)),
      v = [],
      y = {};
    g.forEach(({ l: e, P: t, C: n, src: r }, i) => {
      let a = /* @__PURE__ */ new Map(),
        o = [],
        s = [],
        c = [],
        l = _[i];
      if (l.length) {
        for (let e of l) {
          let r = a.get(e),
            i = a.size;
          r === void 0
            ? (a.set(e, i),
              o.push(...t.subarray(e * 3, e * 3 + 3)),
              n.length && s.push(n[e * 3], n[e * 3 + 1], n[e * 3 + 2]),
              c.push(0))
            : c.push(i - r);
        }
        Object.keys(e).length && (y[v.length] = e),
          v.push({
            P: Uint16Array.from(o),
            I: Int32Array.from(c),
            U: null,
            C: n.length ? Uint8Array.from(s) : null,
            src: r,
          });
      }
    });
    let b = await t0(v, { v: 1, step: c, size: l, height: u, look: y });
    return b.length < e.length * 0.4 ? b : null;
  }
  onmessage = async ({ data: { file: e, bytes: t, project: n } }) => {
    try {
      let r = t ? { bytes: await e2(t, n) } : await n0(e, { tell: (e) => postMessage({ step: e }) });
      postMessage({ c: r }, r.bytes ? [r.bytes.buffer] : []);
    } catch (e) {
      console.warn(e);
      let t = e.message ?? String(e.error);
      postMessage({
        error: {
          message: e instanceof RangeError || /memory|allocation|OOM/i.test(t) ? `memory` : t,
          before: e.before,
          names: e.names,
        },
      });
    }
  };
})();
