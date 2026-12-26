(function () {
  /**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   */
  let e = 1e3,
    t = 1001,
    n = 1002,
    r = 2300,
    i = 2301,
    a = 2302,
    o = 2303,
    s = 2400,
    c = 2401,
    l = 2402,
    u = `srgb`,
    d = `srgb-linear`,
    f = `linear`,
    p = 2e3;
  function m(e) {
    for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
    return !1;
  }
  function h(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
  }
  function g(e) {
    return document.createElementNS(`http://www.w3.org/1999/xhtml`, e);
  }
  let _ = {};
  function v(e) {
    let t = e[0];
    if (typeof t == `string` && t.startsWith(`TSL:`)) {
      let t = e[1];
      t && t.isStackTrace
        ? (e[0] += ` ` + t.getLocation())
        : (e[1] = `Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`);
    }
    return e;
  }
  function y(...e) {
    e = v(e);
    let t = `THREE.` + e.shift();
    {
      let n = e[0];
      n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
    }
  }
  function b(...e) {
    e = v(e);
    let t = `THREE.` + e.shift();
    {
      let n = e[0];
      n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
    }
  }
  function x(...e) {
    let t = e.join(` `);
    t in _ || ((_[t] = !0), y(...e));
  }
  var S = class {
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
  let C =
    /* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(
      `.`,
    );
  function w() {
    let e = (Math.random() * 0xffffffff) | 0,
      t = (Math.random() * 0xffffffff) | 0,
      n = (Math.random() * 0xffffffff) | 0,
      r = (Math.random() * 0xffffffff) | 0;
    return (
      C[e & 255] +
      C[(e >> 8) & 255] +
      C[(e >> 16) & 255] +
      C[(e >> 24) & 255] +
      `-` +
      C[t & 255] +
      C[(t >> 8) & 255] +
      `-` +
      C[((t >> 16) & 15) | 64] +
      C[(t >> 24) & 255] +
      `-` +
      C[(n & 63) | 128] +
      C[(n >> 8) & 255] +
      `-` +
      C[(n >> 16) & 255] +
      C[(n >> 24) & 255] +
      C[r & 255] +
      C[(r >> 8) & 255] +
      C[(r >> 16) & 255] +
      C[(r >> 24) & 255]
    ).toLowerCase();
  }
  function T(e, t, n) {
    return Math.max(t, Math.min(n, e));
  }
  function E(e, t) {
    return ((e % t) + t) % t;
  }
  function D(e, t, n) {
    return (1 - n) * e + n * t;
  }
  function ee(e) {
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
  function te(e, t) {
    if (t.constructor === Float32Array || (typeof Float16Array < `u` && t.constructor === Float16Array))
      return e;
    let n = ee(t);
    if (n === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
    return Math.max(e / n, -1);
  }
  function O(e, t) {
    if (t.constructor === Float32Array || (typeof Float16Array < `u` && t.constructor === Float16Array))
      return e;
    let n = ee(t);
    if (n === void 0) throw Error(`THREE.MathUtils: Invalid component type.`);
    return Math.round(e * n);
  }
  var k = class {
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
        return (this.x = T(this.x, e.x, t.x)), (this.y = T(this.y, e.y, t.y)), this;
      }
      clampScalar(e, t) {
        return (this.x = T(this.x, e, t)), (this.y = T(this.y, e, t)), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(T(n, e, t));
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
        return Math.acos(T(n, -1, 1));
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
    ne = class {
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
            y(`Quaternion: .setFromEuler() encountered an unknown order: ` + a);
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
        return 2 * Math.acos(Math.abs(T(this.dot(e), -1, 1)));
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
    A = class {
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
        return this.applyQuaternion(ie.setFromEuler(e));
      }
      applyAxisAngle(e, t) {
        return this.applyQuaternion(ie.setFromAxisAngle(e, t));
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
          (this.x = T(this.x, e.x, t.x)), (this.y = T(this.y, e.y, t.y)), (this.z = T(this.z, e.z, t.z)), this
        );
      }
      clampScalar(e, t) {
        return (this.x = T(this.x, e, t)), (this.y = T(this.y, e, t)), (this.z = T(this.z, e, t)), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(T(n, e, t));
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
        return re.copy(this).projectOnVector(e), this.sub(re);
      }
      reflect(e) {
        return this.sub(re.copy(e).multiplyScalar(2 * this.dot(e)));
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(T(n, -1, 1));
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
  let re = /*@__PURE__*/ new A(),
    ie = /*@__PURE__*/ new ne();
  var ae = class {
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
        x(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),
        this.premultiply(oe.makeScale(e, t)),
        this
      );
    }
    rotate(e) {
      return (
        x(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),
        this.premultiply(oe.makeRotation(-e)),
        this
      );
    }
    translate(e, t) {
      return (
        x(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),
        this.premultiply(oe.makeTranslation(e, t)),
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
  let oe = /*@__PURE__*/ new ae(),
    se = /*@__PURE__*/ new ae().set(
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
    ce = /*@__PURE__*/ new ae().set(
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
    le = /*@__PURE__*/ (function () {
      let e = {
          enabled: !0,
          workingColorSpace: d,
          spaces: {},
          convert: function (e, t, n) {
            return (
              this.enabled === !1 ||
                t === n ||
                !t ||
                !n ||
                (this.spaces[t].transfer === `srgb` && ((e.r = ue(e.r)), (e.g = ue(e.g)), (e.b = ue(e.b))),
                this.spaces[t].primaries !== this.spaces[n].primaries &&
                  (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)),
                this.spaces[n].transfer === `srgb` && ((e.r = de(e.r)), (e.g = de(e.g)), (e.b = de(e.b)))),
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
            return e === `` ? f : this.spaces[e].transfer;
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
          [d]: {
            primaries: t,
            whitePoint: r,
            transfer: f,
            toXYZ: se,
            fromXYZ: ce,
            luminanceCoefficients: n,
            workingColorSpaceConfig: { unpackColorSpace: u },
            outputColorSpaceConfig: { drawingBufferColorSpace: u },
          },
          [u]: {
            primaries: t,
            whitePoint: r,
            transfer: `srgb`,
            toXYZ: se,
            fromXYZ: ce,
            luminanceCoefficients: n,
            outputColorSpaceConfig: { drawingBufferColorSpace: u },
          },
        }),
        e
      );
    })();
  function ue(e) {
    return e < 0.04045 ? e * 0.0773993808 : (e * 0.9478672986 + 0.0521327014) ** 2.4;
  }
  function de(e) {
    return e < 0.0031308 ? e * 12.92 : 1.055 * e ** 0.41666 - 0.055;
  }
  let et;
  var tt = class {
    static getDataURL(e, t = `image/png`) {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > `u`) return e.src;
      let n;
      if (e instanceof HTMLCanvasElement) n = e;
      else {
        et === void 0 && (et = g(`canvas`)), (et.width = e.width), (et.height = e.height);
        let t = et.getContext(`2d`);
        e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), (n = et);
      }
      return n.toDataURL(t);
    }
    static sRGBToLinear(e) {
      if (
        (typeof HTMLImageElement < `u` && e instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < `u` && e instanceof ImageBitmap)
      ) {
        let t = g(`canvas`);
        (t.width = e.width), (t.height = e.height);
        let n = t.getContext(`2d`);
        n.drawImage(e, 0, 0, e.width, e.height);
        let r = n.getImageData(0, 0, e.width, e.height),
          i = r.data;
        for (let e = 0; e < i.length; e++) i[e] = ue(i[e] / 255) * 255;
        return n.putImageData(r, 0, 0), t;
      }
      if (e.data) {
        let t = e.data.slice(0);
        for (let e = 0; e < t.length; e++)
          t instanceof Uint8Array || t instanceof Uint8ClampedArray
            ? (t[e] = Math.floor(ue(t[e] / 255) * 255))
            : (t[e] = ue(t[e]));
        return { data: t, width: e.width, height: e.height };
      }
      return y(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`), e;
    }
  };
  let nt = 0;
  var rt = class {
    constructor(e = null) {
      (this.isTextureSource = !0),
        Object.defineProperty(this, "id", { value: nt++ }),
        (this.uuid = w()),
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
            r[t].isDataTexture ? e.push(it(r[t].image)) : e.push(it(r[t]));
        } else e = it(r);
        n.url = e;
      }
      return t || (e.images[this.uuid] = n), n;
    }
  };
  function it(e) {
    return (typeof HTMLImageElement < `u` && e instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < `u` && e instanceof ImageBitmap)
      ? tt.getDataURL(e)
      : e.data
        ? { data: Array.from(e.data), width: e.width, height: e.height, type: e.data.constructor.name }
        : (y(`Texture: Unable to serialize Texture.`), {});
  }
  let at = 0,
    ot = /*@__PURE__*/ new A();
  var st = class r extends S {
    constructor(
      e = r.DEFAULT_IMAGE,
      n = r.DEFAULT_MAPPING,
      i = t,
      a = t,
      o = 1006,
      s = 1008,
      c = 1023,
      l = 1009,
      u = r.DEFAULT_ANISOTROPY,
      d = ``,
    ) {
      super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: at++ }),
        (this.uuid = w()),
        (this.name = ``),
        (this.source = new rt(e)),
        (this.mipmaps = []),
        (this.mapping = n),
        (this.channel = 0),
        (this.wrapS = i),
        (this.wrapT = a),
        (this.magFilter = o),
        (this.minFilter = s),
        (this.anisotropy = u),
        (this.format = c),
        (this.internalFormat = null),
        (this.type = l),
        (this.offset = new k(0, 0)),
        (this.repeat = new k(1, 1)),
        (this.center = new k(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new ae()),
        (this.generateMipmaps = !0),
        (this.mipmapsAutoUpdate = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = d),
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
      return this.source.getSize(ot).x;
    }
    get height() {
      return this.source.getSize(ot).y;
    }
    get depth() {
      return this.source.getSize(ot).z;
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
          y(`Texture.setValues(): parameter '${t}' has value of undefined.`);
          continue;
        }
        let r = this[t];
        r === void 0
          ? y(`Texture.setValues(): property '${t}' does not exist.`)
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
  (st.DEFAULT_IMAGE = null),
    (st.DEFAULT_MAPPING = 300),
    (st.DEFAULT_ANISOTROPY = 1),
    class {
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
        let t = T(e.w, -1, 1);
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
          (this.x = T(this.x, e.x, t.x)),
          (this.y = T(this.y, e.y, t.y)),
          (this.z = T(this.z, e.z, t.z)),
          (this.w = T(this.w, e.w, t.w)),
          this
        );
      }
      clampScalar(e, t) {
        return (
          (this.x = T(this.x, e, t)),
          (this.y = T(this.y, e, t)),
          (this.z = T(this.z, e, t)),
          (this.w = T(this.w, e, t)),
          this
        );
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(T(n, e, t));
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
    };
  var ct = class e {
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
        r = 1 / lt.setFromMatrixColumn(e, 0).length(),
        i = 1 / lt.setFromMatrixColumn(e, 1).length(),
        a = 1 / lt.setFromMatrixColumn(e, 2).length();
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
      return this.compose(dt, e, en);
    }
    lookAt(e, t, n) {
      let r = this.elements;
      return (
        j.subVectors(e, t),
        j.lengthSq() === 0 && (j.z = 1),
        j.normalize(),
        tn.crossVectors(n, j),
        tn.lengthSq() === 0 &&
          (Math.abs(n.z) === 1 ? (j.x += 1e-4) : (j.z += 1e-4), j.normalize(), tn.crossVectors(n, j)),
        tn.normalize(),
        nn.crossVectors(j, tn),
        (r[0] = tn.x),
        (r[4] = nn.x),
        (r[8] = j.x),
        (r[1] = tn.y),
        (r[5] = nn.y),
        (r[9] = j.y),
        (r[2] = tn.z),
        (r[6] = nn.z),
        (r[10] = j.z),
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
        ee = r[13],
        te = r[2],
        O = r[6],
        k = r[10],
        ne = r[14],
        A = r[3],
        re = r[7],
        ie = r[11],
        ae = r[15];
      return (
        (i[0] = a * x + o * T + s * te + c * A),
        (i[4] = a * S + o * E + s * O + c * re),
        (i[8] = a * C + o * D + s * k + c * ie),
        (i[12] = a * w + o * ee + s * ne + c * ae),
        (i[1] = l * x + u * T + d * te + f * A),
        (i[5] = l * S + u * E + d * O + f * re),
        (i[9] = l * C + u * D + d * k + f * ie),
        (i[13] = l * w + u * ee + d * ne + f * ae),
        (i[2] = p * x + m * T + h * te + g * A),
        (i[6] = p * S + m * E + h * O + g * re),
        (i[10] = p * C + m * D + h * k + g * ie),
        (i[14] = p * w + m * ee + h * ne + g * ae),
        (i[3] = _ * x + v * T + y * te + b * A),
        (i[7] = _ * S + v * E + y * O + b * re),
        (i[11] = _ * C + v * D + y * k + b * ie),
        (i[15] = _ * w + v * ee + y * ne + b * ae),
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
        e.isVector3 ? ((r[12] = e.x), (r[13] = e.y), (r[14] = e.z)) : ((r[12] = e), (r[13] = t), (r[14] = n)),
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
        ee = d * g - f * h,
        te = _ * ee - v * D + y * E + b * T - x * w + S * C;
      if (te === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let O = 1 / te;
      return (
        (e[0] = (o * ee - s * D + c * E) * O),
        (e[1] = (r * D - n * ee - i * E) * O),
        (e[2] = (m * S - h * x + g * b) * O),
        (e[3] = (d * x - u * S - f * b) * O),
        (e[4] = (s * T - a * ee - c * w) * O),
        (e[5] = (t * ee - r * T + i * w) * O),
        (e[6] = (h * y - p * S - g * v) * O),
        (e[7] = (l * S - d * y + f * v) * O),
        (e[8] = (a * D - o * T + c * C) * O),
        (e[9] = (n * T - t * D - i * C) * O),
        (e[10] = (p * x - m * y + g * _) * O),
        (e[11] = (u * y - l * x - f * _) * O),
        (e[12] = (o * w - a * E - s * C) * O),
        (e[13] = (t * E - n * w + r * C) * O),
        (e[14] = (m * v - p * b - h * _) * O),
        (e[15] = (l * b - u * v + d * _) * O),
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
      let a = lt.set(r[0], r[1], r[2]).length(),
        o = lt.set(r[4], r[5], r[6]).length(),
        s = lt.set(r[8], r[9], r[10]).length();
      i < 0 && (a = -a), ut.copy(this);
      let c = 1 / a,
        l = 1 / o,
        u = 1 / s;
      return (
        (ut.elements[0] *= c),
        (ut.elements[1] *= c),
        (ut.elements[2] *= c),
        (ut.elements[4] *= l),
        (ut.elements[5] *= l),
        (ut.elements[6] *= l),
        (ut.elements[8] *= u),
        (ut.elements[9] *= u),
        (ut.elements[10] *= u),
        t.setFromRotationMatrix(ut),
        (n.x = a),
        (n.y = o),
        (n.z = s),
        this
      );
    }
    makePerspective(e, t, n, r, i, a, o = p, s = !1) {
      let c = this.elements,
        l = (2 * i) / (t - e),
        u = (2 * i) / (n - r),
        d = (t + e) / (t - e),
        f = (n + r) / (n - r),
        m,
        h;
      if (s) (m = i / (a - i)), (h = (a * i) / (a - i));
      else if (o === 2e3) (m = -(a + i) / (a - i)), (h = (-2 * a * i) / (a - i));
      else if (o === 2001) (m = -a / (a - i)), (h = (-a * i) / (a - i));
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
        (c[10] = m),
        (c[14] = h),
        (c[3] = 0),
        (c[7] = 0),
        (c[11] = -1),
        (c[15] = 0),
        this
      );
    }
    makeOrthographic(e, t, n, r, i, a, o = p, s = !1) {
      let c = this.elements,
        l = 2 / (t - e),
        u = 2 / (n - r),
        d = -(t + e) / (t - e),
        f = -(n + r) / (n - r),
        m,
        h;
      if (s) (m = 1 / (a - i)), (h = a / (a - i));
      else if (o === 2e3) (m = -2 / (a - i)), (h = -(a + i) / (a - i));
      else if (o === 2001) (m = -1 / (a - i)), (h = -i / (a - i));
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
        (c[10] = m),
        (c[14] = h),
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
  let lt = /*@__PURE__*/ new A(),
    ut = /*@__PURE__*/ new ct(),
    dt = /*@__PURE__*/ new A(0, 0, 0),
    en = /*@__PURE__*/ new A(1, 1, 1),
    tn = /*@__PURE__*/ new A(),
    nn = /*@__PURE__*/ new A(),
    j = /*@__PURE__*/ new A(),
    rn = /*@__PURE__*/ new ct(),
    an = /*@__PURE__*/ new ne();
  var on = class e {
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
          (this._y = Math.asin(T(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(-l, f)), (this._z = Math.atan2(-a, i)))
              : ((this._x = Math.atan2(d, c)), (this._z = 0));
          break;
        case `YXZ`:
          (this._x = Math.asin(-T(l, -1, 1))),
            Math.abs(l) < 0.9999999
              ? ((this._y = Math.atan2(o, f)), (this._z = Math.atan2(s, c)))
              : ((this._y = Math.atan2(-u, i)), (this._z = 0));
          break;
        case `ZXY`:
          (this._x = Math.asin(T(d, -1, 1))),
            Math.abs(d) < 0.9999999
              ? ((this._y = Math.atan2(-u, f)), (this._z = Math.atan2(-a, c)))
              : ((this._y = 0), (this._z = Math.atan2(s, i)));
          break;
        case `ZYX`:
          (this._y = Math.asin(-T(u, -1, 1))),
            Math.abs(u) < 0.9999999
              ? ((this._x = Math.atan2(d, f)), (this._z = Math.atan2(s, i)))
              : ((this._x = 0), (this._z = Math.atan2(-a, c)));
          break;
        case `YZX`:
          (this._z = Math.asin(T(s, -1, 1))),
            Math.abs(s) < 0.9999999
              ? ((this._x = Math.atan2(-l, c)), (this._y = Math.atan2(-u, i)))
              : ((this._x = 0), (this._y = Math.atan2(o, f)));
          break;
        case `XZY`:
          (this._z = Math.asin(-T(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(d, c)), (this._y = Math.atan2(o, i)))
              : ((this._x = Math.atan2(-l, f)), (this._y = 0));
          break;
        default:
          y(`Euler: .setFromRotationMatrix() encountered an unknown order: ` + t);
      }
      return (this._order = t), n === !0 && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, n) {
      return rn.makeRotationFromQuaternion(e), this.setFromRotationMatrix(rn, t, n);
    }
    setFromVector3(e, t = this._order) {
      return this.set(e.x, e.y, e.z, t);
    }
    reorder(e) {
      return an.setFromEuler(this), this.setFromQuaternion(an, e);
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
  on.DEFAULT_ORDER = `XYZ`;
  var sn = class {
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
  let cn = 0,
    ln = /*@__PURE__*/ new A(),
    un = /*@__PURE__*/ new ne(),
    dn = /*@__PURE__*/ new ct(),
    er = /*@__PURE__*/ new A(),
    tr = /*@__PURE__*/ new A(),
    nr = /*@__PURE__*/ new A(),
    rr = /*@__PURE__*/ new ne(),
    ir = /*@__PURE__*/ new A(1, 0, 0),
    ar = /*@__PURE__*/ new A(0, 1, 0),
    or = /*@__PURE__*/ new A(0, 0, 1),
    sr = { type: `added` },
    cr = { type: `removed` },
    lr = { type: `childadded`, child: null },
    ur = { type: `childremoved`, child: null },
    dr = !0,
    ei = !0;
  var ti = class e extends S {
    constructor() {
      super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: cn++ }),
        (this.uuid = w()),
        (this.name = ``),
        (this.type = `Object3D`),
        (this.parent = null),
        (this.children = []),
        (this.up = e.DEFAULT_UP.clone());
      let t = new A(),
        n = new on(),
        r = new ne(),
        i = new A(1, 1, 1);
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
          modelViewMatrix: { value: new ct() },
          normalMatrix: { value: new ae() },
        }),
        (this.matrix = new ct()),
        (this.matrixWorld = new ct()),
        (this.matrixAutoUpdate = dr),
        (this.matrixWorldAutoUpdate = ei),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new sn()),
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
      return un.setFromAxisAngle(e, t), this.quaternion.multiply(un), this;
    }
    rotateOnWorldAxis(e, t) {
      return un.setFromAxisAngle(e, t), this.quaternion.premultiply(un), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(ir, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(ar, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(or, e);
    }
    translateOnAxis(e, t) {
      return ln.copy(e).applyQuaternion(this.quaternion), this.position.add(ln.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(ir, e);
    }
    translateY(e) {
      return this.translateOnAxis(ar, e);
    }
    translateZ(e) {
      return this.translateOnAxis(or, e);
    }
    localToWorld(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return this.updateWorldMatrix(!0, !1), e.applyMatrix4(dn.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, n) {
      e.isVector3 ? er.copy(e) : er.set(e, t, n);
      let r = this.parent;
      this.updateWorldMatrix(!0, !1),
        tr.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? dn.lookAt(tr, er, this.up) : dn.lookAt(er, tr, this.up),
        this.quaternion.setFromRotationMatrix(dn),
        r &&
          (dn.extractRotation(r.matrixWorld),
          un.setFromRotationMatrix(dn),
          this.quaternion.premultiply(un.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return e === this
        ? (b(`Object3D.add: object can't be added as a child of itself.`, e), this)
        : (e && e.isObject3D
            ? (e.removeFromParent(),
              (e.parent = this),
              this.children.push(e),
              e.dispatchEvent(sr),
              (lr.child = e),
              this.dispatchEvent(lr),
              (lr.child = null))
            : b(`Object3D.add: object not an instance of THREE.Object3D.`, e),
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
          e.dispatchEvent(cr),
          (ur.child = e),
          this.dispatchEvent(ur),
          (ur.child = null)),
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
        dn.copy(this.matrixWorld).invert(),
        e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), dn.multiply(e.parent.matrixWorld)),
        e.applyMatrix4(dn),
        e.removeFromParent(),
        (e.parent = this),
        this.children.push(e),
        e.updateWorldMatrix(!1, !0),
        e.dispatchEvent(sr),
        (lr.child = e),
        this.dispatchEvent(lr),
        (lr.child = null),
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
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(tr, e, nr), e;
    }
    getWorldScale(e) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(tr, rr, e), e;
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
        x(
          `Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`,
        ),
        dr
      );
    }
    static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
      x(
        `Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`,
      ),
        (dr = e);
    }
    static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
      return (
        x(
          `Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`,
        ),
        ei
      );
    }
    static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
      x(
        `Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`,
      ),
        (ei = e);
    }
  };
  ti.DEFAULT_UP = /*@__PURE__*/ new A(0, 1, 0);
  let ni = {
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
    ri = { h: 0, s: 0, l: 0 },
    ii = { h: 0, s: 0, l: 0 };
  function ai(e, t, n) {
    return (
      n < 0 && (n += 1),
      n > 1 && --n,
      n < 1 / 6 ? e + (t - e) * 6 * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e
    );
  }
  var oi = class {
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
    setHex(e, t = u) {
      return (
        (e = Math.floor(e)),
        (this.r = ((e >> 16) & 255) / 255),
        (this.g = ((e >> 8) & 255) / 255),
        (this.b = (e & 255) / 255),
        le.colorSpaceToWorking(this, t),
        this
      );
    }
    setRGB(e, t, n, r = le.workingColorSpace) {
      return (this.r = e), (this.g = t), (this.b = n), le.colorSpaceToWorking(this, r), this;
    }
    setHSL(e, t, n, r = le.workingColorSpace) {
      if (((e = E(e, 1)), (t = T(t, 0, 1)), (n = T(n, 0, 1)), t === 0)) this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + t) : n + t - n * t,
          i = 2 * n - r;
        (this.r = ai(i, r, e + 1 / 3)), (this.g = ai(i, r, e)), (this.b = ai(i, r, e - 1 / 3));
      }
      return le.colorSpaceToWorking(this, r), this;
    }
    setStyle(e, t = u) {
      function n(t) {
        t !== void 0 && parseFloat(t) < 1 && y(`Color: Alpha component of ` + e + ` will be ignored.`);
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
            y(`Color: Unknown color model ` + e);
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
        y(`Color: Invalid hex color ` + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = u) {
      let n = ni[e.toLowerCase()];
      return n === void 0 ? y(`Color: Unknown color ` + e) : this.setHex(n, t), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return (this.r = e.r), (this.g = e.g), (this.b = e.b), this;
    }
    copySRGBToLinear(e) {
      return (this.r = ue(e.r)), (this.g = ue(e.g)), (this.b = ue(e.b)), this;
    }
    copyLinearToSRGB(e) {
      return (this.r = de(e.r)), (this.g = de(e.g)), (this.b = de(e.b)), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = u) {
      return (
        le.workingToColorSpace(M.copy(this), e),
        Math.round(T(M.r * 255, 0, 255)) * 65536 +
          Math.round(T(M.g * 255, 0, 255)) * 256 +
          Math.round(T(M.b * 255, 0, 255))
      );
    }
    getHexString(e = u) {
      return (`000000` + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = le.workingColorSpace) {
      le.workingToColorSpace(M.copy(this), t);
      let n = M.r,
        r = M.g,
        i = M.b,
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
    getRGB(e, t = le.workingColorSpace) {
      return le.workingToColorSpace(M.copy(this), t), (e.r = M.r), (e.g = M.g), (e.b = M.b), e;
    }
    getStyle(e = u) {
      le.workingToColorSpace(M.copy(this), e);
      let t = M.r,
        n = M.g,
        r = M.b;
      return e === `srgb`
        ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`
        : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
    }
    offsetHSL(e, t, n) {
      return this.getHSL(ri), this.setHSL(ri.h + e, ri.s + t, ri.l + n);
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
      this.getHSL(ri), e.getHSL(ii), ri.s === 0 && (ri.h = ii.h), ii.s === 0 && (ii.h = ri.h);
      let n = D(ri.h, ii.h, t),
        r = D(ri.s, ii.s, t),
        i = D(ri.l, ii.l, t);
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
  let M = /*@__PURE__*/ new oi();
  oi.NAMES = ni;
  var si = class {
    constructor(e = new A(1 / 0, 1 / 0, 1 / 0), t = new A(-1 / 0, -1 / 0, -1 / 0)) {
      (this.isBox3 = !0), (this.min = e), (this.max = t);
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromArray(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(li.fromArray(e, t));
      return this;
    }
    setFromBufferAttribute(e) {
      this.makeEmpty();
      for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(li.fromBufferAttribute(e, t));
      return this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let n = li.copy(t).multiplyScalar(0.5);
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
        (this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this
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
            e.isMesh === !0 ? e.getVertexPosition(t, li) : li.fromBufferAttribute(r, t),
              li.applyMatrix4(e.matrixWorld),
              this.expandByPoint(li);
        else
          e.boundingBox === void 0
            ? (n.boundingBox === null && n.computeBoundingBox(), ui.copy(n.boundingBox))
            : (e.boundingBox === null && e.computeBoundingBox(), ui.copy(e.boundingBox)),
            ui.applyMatrix4(e.matrixWorld),
            this.union(ui);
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
        !e.isEmpty() && (this.clampPoint(e.center, li), li.distanceToSquared(e.center) <= e.radius * e.radius)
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
        (this.getCenter(aa),
        oa.subVectors(this.max, aa),
        di.subVectors(e.a, aa),
        ea.subVectors(e.b, aa),
        ta.subVectors(e.c, aa),
        !ua(la, di, ea, ta, oa))
      )
        return !1;
      na.subVectors(ea, di), ra.subVectors(ta, ea), ia.subVectors(di, ta);
      let t = [
        0,
        -na.z,
        na.y,
        0,
        -ra.z,
        ra.y,
        0,
        -ia.z,
        ia.y,
        na.z,
        0,
        -na.x,
        ra.z,
        0,
        -ra.x,
        ia.z,
        0,
        -ia.x,
        -na.y,
        na.x,
        0,
        -ra.y,
        ra.x,
        0,
        -ia.y,
        ia.x,
        0,
      ];
      return ua(t, di, ea, ta, oa)
        ? (sa.crossVectors(na, ra), (t = [sa.x, sa.y, sa.z]), ua(t, di, ea, ta, oa))
        : !1;
    }
    clampPoint(e, t) {
      return t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return this.clampPoint(e, li).distanceTo(e);
    }
    getBoundingSphere(e) {
      return (
        this.isEmpty()
          ? e.makeEmpty()
          : (this.getCenter(e.center), (e.radius = this.getSize(li).length() * 0.5)),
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
          (ci[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
          ci[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
          ci[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
          ci[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
          ci[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
          ci[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
          ci[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
          ci[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
          this.setFromPoints(ci)),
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
  let ci = [
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
      /*@__PURE__*/ new A(),
    ],
    li = /*@__PURE__*/ new A(),
    ui = /*@__PURE__*/ new si(),
    di = /*@__PURE__*/ new A(),
    ea = /*@__PURE__*/ new A(),
    ta = /*@__PURE__*/ new A(),
    na = /*@__PURE__*/ new A(),
    ra = /*@__PURE__*/ new A(),
    ia = /*@__PURE__*/ new A(),
    aa = /*@__PURE__*/ new A(),
    oa = /*@__PURE__*/ new A(),
    sa = /*@__PURE__*/ new A(),
    ca = /*@__PURE__*/ new A(),
    la = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  function ua(e, t, n, r, i) {
    for (let a = 0, o = e.length - 3; a <= o; a += 3) {
      ca.fromArray(e, a);
      let o = i.x * Math.abs(ca.x) + i.y * Math.abs(ca.y) + i.z * Math.abs(ca.z),
        s = t.dot(ca),
        c = n.dot(ca),
        l = r.dot(ca);
      if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
    }
    return !0;
  }
  let N = /*@__PURE__*/ new A(),
    da = /*@__PURE__*/ new k(),
    eo = 0;
  var to = class extends S {
      constructor(e, t, n = !1) {
        if ((super(), Array.isArray(e)))
          throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);
        (this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: eo++ }),
          (this.name = ``),
          (this.array = e),
          (this.itemSize = t),
          (this.count = e === void 0 ? 0 : e.length / t),
          (this.normalized = n),
          (this.usage = 35044),
          (this.updateRanges = []),
          (this.gpuType = 1015),
          (this.version = 0),
          (this._normalizationScale = e === void 0 ? void 0 : ee(e));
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
            da.fromBufferAttribute(this, t), da.applyMatrix3(e), this.setXY(t, da.x, da.y);
        else if (this.itemSize === 3)
          for (let t = 0, n = this.count; t < n; t++)
            N.fromBufferAttribute(this, t), N.applyMatrix3(e), this.setXYZ(t, N.x, N.y, N.z);
        return this;
      }
      applyMatrix4(e) {
        for (let t = 0, n = this.count; t < n; t++)
          N.fromBufferAttribute(this, t), N.applyMatrix4(e), this.setXYZ(t, N.x, N.y, N.z);
        return this;
      }
      applyNormalMatrix(e) {
        for (let t = 0, n = this.count; t < n; t++)
          N.fromBufferAttribute(this, t), N.applyNormalMatrix(e), this.setXYZ(t, N.x, N.y, N.z);
        return this;
      }
      transformDirection(e) {
        for (let t = 0, n = this.count; t < n; t++)
          N.fromBufferAttribute(this, t), N.transformDirection(e), this.setXYZ(t, N.x, N.y, N.z);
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
        return t === void 0 ? te(e, this.array) : Math.max(e / t, -1);
      }
      _normalize(e) {
        let t = this._normalizationScale;
        return t === void 0 ? O(e, this.array) : Math.round(e * t);
      }
    },
    no = class extends to {
      constructor(e, t, n) {
        super(new Uint16Array(e), t, n);
      }
    },
    ro = class extends to {
      constructor(e, t, n) {
        super(new Uint32Array(e), t, n);
      }
    },
    P = class extends to {
      constructor(e, t, n) {
        super(new Float32Array(e), t, n);
      }
    };
  let io = /*@__PURE__*/ new si(),
    ao = /*@__PURE__*/ new A(),
    oo = /*@__PURE__*/ new A();
  var so = class {
    constructor(e = new A(), t = -1) {
      (this.isSphere = !0), (this.center = e), (this.radius = t);
    }
    set(e, t) {
      return this.center.copy(e), (this.radius = t), this;
    }
    setFromPoints(e, t) {
      let n = this.center;
      t === void 0 ? io.setFromPoints(e).getCenter(n) : n.copy(t);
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
      ao.subVectors(e, this.center);
      let t = ao.lengthSq();
      if (t > this.radius * this.radius) {
        let e = Math.sqrt(t),
          n = (e - this.radius) * 0.5;
        this.center.addScaledVector(ao, n / e), (this.radius += n);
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
              : (oo.subVectors(e.center, this.center).setLength(e.radius),
                this.expandByPoint(ao.copy(e.center).add(oo)),
                this.expandByPoint(ao.copy(e.center).sub(oo))),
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
  let co = 0,
    lo = /*@__PURE__*/ new ct(),
    uo = /*@__PURE__*/ new ti(),
    es = /*@__PURE__*/ new A(),
    F = /*@__PURE__*/ new si(),
    ts = /*@__PURE__*/ new si(),
    ns = /*@__PURE__*/ new A(),
    rs = /*@__PURE__*/ new A(),
    is = /*@__PURE__*/ new A();
  var as = class e extends S {
      constructor() {
        super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: co++ }),
          (this.uuid = w()),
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
        return (this.index = Array.isArray(e) ? new (m(e) ? ro : no)(e, 1) : e), this;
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
          let t = new ae().getNormalMatrix(e);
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
        return lo.makeRotationFromQuaternion(e), this.applyMatrix4(lo), this;
      }
      rotateX(e) {
        return lo.makeRotationX(e), this.applyMatrix4(lo), this;
      }
      rotateY(e) {
        return lo.makeRotationY(e), this.applyMatrix4(lo), this;
      }
      rotateZ(e) {
        return lo.makeRotationZ(e), this.applyMatrix4(lo), this;
      }
      translate(e, t, n) {
        return lo.makeTranslation(e, t, n), this.applyMatrix4(lo), this;
      }
      scale(e, t, n) {
        return lo.makeScale(e, t, n), this.applyMatrix4(lo), this;
      }
      lookAt(e) {
        return uo.lookAt(e), uo.updateMatrix(), this.applyMatrix4(uo.matrix), this;
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(es).negate(),
          this.translate(es.x, es.y, es.z),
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
          this.setAttribute(`position`, new P(t, 3));
        } else {
          let n = Math.min(e.length, t.count);
          for (let r = 0; r < n; r++) {
            let n = e[r];
            t.setXYZ(r, n.x, n.y, n.z || 0);
          }
          e.length > t.count &&
            y(
              `BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`,
            ),
            (t.needsUpdate = !0);
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new si());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute)
          b(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`, this),
            this.boundingBox.set(new A(-1 / 0, -1 / 0, -1 / 0), new A(1 / 0, 1 / 0, 1 / 0));
        else {
          if (e !== void 0) {
            if ((this.boundingBox.setFromBufferAttribute(e), t))
              for (let e = 0, n = t.length; e < n; e++) {
                let n = t[e];
                F.setFromBufferAttribute(n),
                  this.morphTargetsRelative
                    ? (rs.addVectors(this.boundingBox.min, F.min),
                      is.addVectors(this.boundingBox.max, F.max),
                      this.boundingBox.expandByPoint(rs),
                      this.boundingBox.expandByPoint(is))
                    : (this.boundingBox.expandByPoint(F.min), this.boundingBox.expandByPoint(F.max));
              }
          } else this.boundingBox.makeEmpty();
          (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
            b(
              `BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,
              this,
            );
        }
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new so());
        let e = this.attributes.position,
          t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute)
          b(
            `BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,
            this,
          ),
            this.boundingSphere.set(new A(), 1 / 0);
        else if (e) {
          let n = this.boundingSphere.center;
          if ((F.setFromBufferAttribute(e), t))
            for (let e = 0, n = t.length; e < n; e++) {
              let n = t[e];
              ts.setFromBufferAttribute(n),
                this.morphTargetsRelative
                  ? (rs.addVectors(F.min, ts.min),
                    is.addVectors(F.max, ts.max),
                    F.expandByPoint(rs),
                    F.expandByPoint(is))
                  : (F.expandByPoint(ts.min), F.expandByPoint(ts.max));
            }
          F.getCenter(n);
          let r = 0;
          for (let t = 0, i = e.count; t < i; t++)
            ns.fromBufferAttribute(e, t), (r = Math.max(r, n.distanceToSquared(ns)));
          if (t)
            for (let i = 0, a = t.length; i < a; i++) {
              let a = t[i],
                o = this.morphTargetsRelative;
              for (let t = 0, i = a.count; t < i; t++)
                ns.fromBufferAttribute(a, t),
                  o && (es.fromBufferAttribute(e, t), ns.add(es)),
                  (r = Math.max(r, n.distanceToSquared(ns)));
            }
          (this.boundingSphere.radius = Math.sqrt(r)),
            isNaN(this.boundingSphere.radius) &&
              b(
                `BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,
                this,
              );
        }
      }
      computeTangents() {
        let e = this.index,
          t = this.attributes;
        if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
          b(
            `BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`,
          );
          return;
        }
        let n = t.position,
          r = t.normal,
          i = t.uv,
          a = this.getAttribute(`tangent`);
        (a === void 0 || a.count !== n.count) &&
          ((a = new to(new Float32Array(4 * n.count), 4)), this.setAttribute(`tangent`, a));
        let o = [],
          s = [],
          c = new Uint8Array(n.count);
        for (let e = 0; e < n.count; e++) (o[e] = new A()), (s[e] = new A());
        let l = new A(),
          u = new A(),
          d = new A(),
          f = new k(),
          p = new k(),
          m = new k(),
          h = new A(),
          g = new A();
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
        let y = new A(),
          x = new A(),
          S = new A(),
          C = new A();
        function w(e) {
          S.fromBufferAttribute(r, e), C.copy(S);
          let t = o[e];
          y.copy(t),
            y.sub(S.multiplyScalar(S.dot(t))).normalize(),
            y.lengthSq() === 0 &&
              (Math.abs(C.x) < 0.9 ? y.set(1, 0, 0) : y.set(0, 1, 0), y.crossVectors(C, y).normalize()),
            x.crossVectors(C, t);
          let n = x.dot(s[e]) < 0 ? -1 : 1;
          a.setXYZW(e, y.x, y.y, y.z, n);
        }
        for (let e = 0, t = n.count; e < t; ++e) c[e] && w(e);
        this._transformed = !0;
      }
      computeVertexNormals() {
        let e = this.index,
          t = this.getAttribute(`position`);
        if (t !== void 0) {
          let n = this.getAttribute(`normal`);
          if (n === void 0 || n.count !== t.count)
            (n = new to(new Float32Array(t.count * 3), 3)), this.setAttribute(`normal`, n);
          else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
          let r = new A(),
            i = new A(),
            a = new A(),
            o = new A(),
            s = new A(),
            c = new A(),
            l = new A(),
            u = new A();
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
          ns.fromBufferAttribute(e, t), ns.normalize(), e.setXYZ(t, ns.x, ns.y, ns.z);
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
          return new to(a, r, i);
        }
        if (this.index === null)
          return y(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`), this;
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
    os = class e extends as {
      constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
        super(),
          (this.type = `BoxGeometry`),
          (this.parameters = {
            width: e,
            height: t,
            depth: n,
            widthSegments: r,
            heightSegments: i,
            depthSegments: a,
          });
        let o = this;
        (r = Math.floor(r)), (i = Math.floor(i)), (a = Math.floor(a));
        let s = [],
          c = [],
          l = [],
          u = [],
          d = 0,
          f = 0;
        p(`z`, `y`, `x`, -1, -1, n, t, e, a, i, 0),
          p(`z`, `y`, `x`, 1, -1, n, t, -e, a, i, 1),
          p(`x`, `z`, `y`, 1, 1, e, n, t, r, a, 2),
          p(`x`, `z`, `y`, 1, -1, e, n, -t, r, a, 3),
          p(`x`, `y`, `z`, 1, -1, e, t, n, r, i, 4),
          p(`x`, `y`, `z`, -1, -1, e, t, -n, r, i, 5),
          this.setIndex(s),
          this.setAttribute(`position`, new P(c, 3)),
          this.setAttribute(`normal`, new P(l, 3)),
          this.setAttribute(`uv`, new P(u, 2));
        function p(e, t, n, r, i, a, p, m, h, g, _) {
          let v = a / h,
            y = p / g,
            b = a / 2,
            x = p / 2,
            S = m / 2,
            C = h + 1,
            w = g + 1,
            T = 0,
            E = 0,
            D = new A();
          for (let a = 0; a < w; a++) {
            let o = a * y - x;
            for (let s = 0; s < C; s++)
              (D[e] = (s * v - b) * r),
                (D[t] = o * i),
                (D[n] = S),
                c.push(D.x, D.y, D.z),
                (D[e] = 0),
                (D[t] = 0),
                (D[n] = m > 0 ? 1 : -1),
                l.push(D.x, D.y, D.z),
                u.push(s / h),
                u.push(1 - a / g),
                (T += 1);
          }
          for (let e = 0; e < g; e++)
            for (let t = 0; t < h; t++) {
              let n = d + t + C * e,
                r = d + t + C * (e + 1),
                i = d + (t + 1) + C * (e + 1),
                a = d + (t + 1) + C * e;
              s.push(n, r, a), s.push(r, i, a), (E += 6);
            }
          o.addGroup(f, E, _), (f += E), (d += T);
        }
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
      }
    },
    ss = class e extends as {
      constructor(e = 1, t = 1, n = 1, r = 32, i = 1, a = !1, o = 0, s = Math.PI * 2) {
        super(),
          (this.type = `CylinderGeometry`),
          (this.parameters = {
            radiusTop: e,
            radiusBottom: t,
            height: n,
            radialSegments: r,
            heightSegments: i,
            openEnded: a,
            thetaStart: o,
            thetaLength: s,
          });
        let c = this;
        (r = Math.floor(r)), (i = Math.floor(i));
        let l = [],
          u = [],
          d = [],
          f = [],
          p = 0,
          m = [],
          h = n / 2,
          g = 0;
        (function () {
          let a = new A(),
            _ = new A(),
            v = 0,
            y = (t - e) / n;
          for (let c = 0; c <= i; c++) {
            let l = [],
              g = c / i,
              v = g * (t - e) + e;
            for (let e = 0; e <= r; e++) {
              let t = e / r,
                i = t * s + o,
                c = Math.sin(i),
                m = Math.cos(i);
              (_.x = v * c),
                (_.y = -g * n + h),
                (_.z = v * m),
                u.push(_.x, _.y, _.z),
                a.set(c, y, m).normalize(),
                d.push(a.x, a.y, a.z),
                f.push(t, 1 - g),
                l.push(p++);
            }
            m.push(l);
          }
          for (let n = 0; n < r; n++)
            for (let r = 0; r < i; r++) {
              let a = m[r][n],
                o = m[r + 1][n],
                s = m[r + 1][n + 1],
                c = m[r][n + 1];
              (e > 0 || r !== 0) && (l.push(a, o, c), (v += 3)),
                (t > 0 || r !== i - 1) && (l.push(o, s, c), (v += 3));
            }
          c.addGroup(g, v, 0), (g += v);
        })(),
          a === !1 && (e > 0 && _(!0), t > 0 && _(!1)),
          this.setIndex(l),
          this.setAttribute(`position`, new P(u, 3)),
          this.setAttribute(`normal`, new P(d, 3)),
          this.setAttribute(`uv`, new P(f, 2));
        function _(n) {
          let i = p,
            a = new k(),
            m = new A(),
            _ = 0,
            v = n === !0 ? e : t,
            y = n === !0 ? 1 : -1;
          for (let e = 1; e <= r; e++) u.push(0, h * y, 0), d.push(0, y, 0), f.push(0.5, 0.5), p++;
          let b = p;
          for (let e = 0; e <= r; e++) {
            let t = (e / r) * s + o,
              n = Math.cos(t),
              i = Math.sin(t);
            (m.x = v * i),
              (m.y = h * y),
              (m.z = v * n),
              u.push(m.x, m.y, m.z),
              d.push(0, y, 0),
              (a.x = n * 0.5 + 0.5),
              (a.y = i * 0.5 * y + 0.5),
              f.push(a.x, a.y),
              p++;
          }
          for (let e = 0; e < r; e++) {
            let t = i + e,
              r = b + e;
            n === !0 ? l.push(r, r + 1, t) : l.push(r + 1, r, t), (_ += 3);
          }
          c.addGroup(g, _, n === !0 ? 1 : 2), (g += _);
        }
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(
          t.radiusTop,
          t.radiusBottom,
          t.height,
          t.radialSegments,
          t.heightSegments,
          t.openEnded,
          t.thetaStart,
          t.thetaLength,
        );
      }
    },
    cs = class e extends as {
      constructor(e = [new k(0, -0.5), new k(0.5, 0), new k(0, 0.5)], t = 12, n = 0, r = Math.PI * 2) {
        super(),
          (this.type = `LatheGeometry`),
          (this.parameters = { points: e, segments: t, phiStart: n, phiLength: r }),
          (t = Math.floor(t)),
          (r = T(r, 0, Math.PI * 2));
        let i = [],
          a = [],
          o = [],
          s = [],
          c = [],
          l = 1 / t,
          u = new A(),
          d = new k(),
          f = new A(),
          p = new A(),
          m = new A(),
          h = 0,
          g = 0;
        for (let t = 0; t <= e.length - 1; t++)
          switch (t) {
            case 0:
              (h = e[t + 1].x - e[t].x),
                (g = e[t + 1].y - e[t].y),
                (f.x = +g),
                (f.y = -h),
                (f.z = g * 0),
                m.copy(f),
                f.normalize(),
                s.push(f.x, f.y, f.z);
              break;
            case e.length - 1:
              m.normalize(), s.push(m.x, m.y, m.z);
              break;
            default:
              (h = e[t + 1].x - e[t].x),
                (g = e[t + 1].y - e[t].y),
                (f.x = +g),
                (f.y = -h),
                (f.z = g * 0),
                p.copy(f),
                (f.x += m.x),
                (f.y += m.y),
                (f.z += m.z),
                f.normalize(),
                s.push(f.x, f.y, f.z),
                m.copy(p);
          }
        for (let i = 0; i <= t; i++) {
          let f = n + i * l * r,
            p = Math.sin(f),
            m = Math.cos(f);
          for (let n = 0; n <= e.length - 1; n++) {
            (u.x = e[n].x * p),
              (u.y = e[n].y),
              (u.z = e[n].x * m),
              a.push(u.x, u.y, u.z),
              (d.x = i / t),
              (d.y = n / (e.length - 1)),
              o.push(d.x, d.y);
            let r = s[3 * n + 0] * p,
              l = s[3 * n + 1],
              f = s[3 * n + 0] * m;
            c.push(r, l, f);
          }
        }
        for (let n = 0; n < t; n++)
          for (let t = 0; t < e.length - 1; t++) {
            let r = t + n * e.length,
              a = r,
              o = r + e.length,
              s = r + e.length + 1,
              c = r + 1;
            i.push(a, o, c), i.push(s, c, o);
          }
        this.setIndex(i),
          this.setAttribute(`position`, new P(a, 3)),
          this.setAttribute(`uv`, new P(o, 2)),
          this.setAttribute(`normal`, new P(c, 3));
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(t.points, t.segments, t.phiStart, t.phiLength);
      }
    },
    ls = class e extends as {
      constructor(e = 1, t = 1, n = 1, r = 1) {
        super(),
          (this.type = `PlaneGeometry`),
          (this.parameters = { width: e, height: t, widthSegments: n, heightSegments: r });
        let i = e / 2,
          a = t / 2,
          o = Math.floor(n),
          s = Math.floor(r),
          c = o + 1,
          l = s + 1,
          u = e / o,
          d = t / s,
          f = [],
          p = [],
          m = [],
          h = [];
        for (let e = 0; e < l; e++) {
          let t = e * d - a;
          for (let n = 0; n < c; n++) {
            let r = n * u - i;
            p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
          }
        }
        for (let e = 0; e < s; e++)
          for (let t = 0; t < o; t++) {
            let n = t + c * e,
              r = t + c * (e + 1),
              i = t + 1 + c * (e + 1),
              a = t + 1 + c * e;
            f.push(n, r, a), f.push(r, i, a);
          }
        this.setIndex(f),
          this.setAttribute(`position`, new P(p, 3)),
          this.setAttribute(`normal`, new P(m, 3)),
          this.setAttribute(`uv`, new P(h, 2));
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(t.width, t.height, t.widthSegments, t.heightSegments);
      }
    },
    us = class e extends as {
      constructor(e = 1, t = 32, n = 16, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
        super(),
          (this.type = `SphereGeometry`),
          (this.parameters = {
            radius: e,
            widthSegments: t,
            heightSegments: n,
            phiStart: r,
            phiLength: i,
            thetaStart: a,
            thetaLength: o,
          }),
          (t = Math.max(3, Math.floor(t))),
          (n = Math.max(2, Math.floor(n)));
        let s = Math.min(a + o, Math.PI),
          c = 0,
          l = [],
          u = new A(),
          d = new A(),
          f = [],
          p = [],
          m = [],
          h = [];
        for (let f = 0; f <= n; f++) {
          let g = [],
            _ = f / n,
            v = a + _ * o,
            y = e * Math.cos(v),
            b = Math.sqrt(e * e - y * y),
            x = 0;
          f === 0 && a === 0 ? (x = 0.5 / t) : f === n && s === Math.PI && (x = -0.5 / t);
          for (let e = 0; e <= t; e++) {
            let n = e / t,
              a = r + n * i;
            (u.x = -b * Math.cos(a)),
              (u.y = y),
              (u.z = b * Math.sin(a)),
              p.push(u.x, u.y, u.z),
              d.copy(u).normalize(),
              m.push(d.x, d.y, d.z),
              h.push(n + x, 1 - _),
              g.push(c++);
          }
          l.push(g);
        }
        for (let e = 0; e < n; e++)
          for (let r = 0; r < t; r++) {
            let t = l[e][r + 1],
              i = l[e][r],
              o = l[e + 1][r],
              c = l[e + 1][r + 1];
            (e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
          }
        this.setIndex(f),
          this.setAttribute(`position`, new P(p, 3)),
          this.setAttribute(`normal`, new P(m, 3)),
          this.setAttribute(`uv`, new P(h, 2));
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(
          t.radius,
          t.widthSegments,
          t.heightSegments,
          t.phiStart,
          t.phiLength,
          t.thetaStart,
          t.thetaLength,
        );
      }
    },
    ds = class e extends as {
      constructor(e = 1, t = 0.4, n = 12, r = 48, i = Math.PI * 2, a = 0, o = Math.PI * 2) {
        super(),
          (this.type = `TorusGeometry`),
          (this.parameters = {
            radius: e,
            tube: t,
            radialSegments: n,
            tubularSegments: r,
            arc: i,
            thetaStart: a,
            thetaLength: o,
          }),
          (n = Math.floor(n)),
          (r = Math.floor(r));
        let s = [],
          c = [],
          l = [],
          u = [],
          d = new A(),
          f = new A(),
          p = new A();
        for (let s = 0; s <= n; s++) {
          let m = a + (s / n) * o;
          for (let a = 0; a <= r; a++) {
            let o = (a / r) * i;
            (f.x = (e + t * Math.cos(m)) * Math.cos(o)),
              (f.y = (e + t * Math.cos(m)) * Math.sin(o)),
              (f.z = t * Math.sin(m)),
              c.push(f.x, f.y, f.z),
              (d.x = e * Math.cos(o)),
              (d.y = e * Math.sin(o)),
              p.subVectors(f, d).normalize(),
              l.push(p.x, p.y, p.z),
              u.push(a / r),
              u.push(s / n);
          }
        }
        for (let e = 1; e <= n; e++)
          for (let t = 1; t <= r; t++) {
            let n = (r + 1) * e + t - 1,
              i = (r + 1) * (e - 1) + t - 1,
              a = (r + 1) * (e - 1) + t,
              o = (r + 1) * e + t;
            s.push(n, i, o), s.push(i, a, o);
          }
        this.setIndex(s),
          this.setAttribute(`position`, new P(c, 3)),
          this.setAttribute(`normal`, new P(l, 3)),
          this.setAttribute(`uv`, new P(u, 2));
      }
      copy(e) {
        return super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this;
      }
      static fromJSON(t) {
        return new e(
          t.radius,
          t.tube,
          t.radialSegments,
          t.tubularSegments,
          t.arc,
          t.thetaStart,
          t.thetaLength,
        );
      }
    };
  function ec(e, t) {
    return !e || e.constructor === t
      ? e
      : typeof t.BYTES_PER_ELEMENT == `number`
        ? new t(e)
        : Array.prototype.slice.call(e);
  }
  function tc(e) {
    return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
  }
  var nc = class {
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
    rc = class extends nc {
      constructor(e, t, n, r) {
        super(e, t, n, r),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: s, endingEnd: s });
      }
      intervalChanged_(e, t, n) {
        let r = this.parameterPositions,
          i = e - 2,
          a = e + 1,
          o = r[i],
          s = r[a];
        if (o === void 0)
          switch (this.getSettings_().endingStart) {
            case c:
              (i = e), (o = 2 * t - n);
              break;
            case l:
              (i = r.length - 2), (o = t + r[i] - r[i + 1]);
              break;
            default:
              (i = e), (o = n);
          }
        if (s === void 0)
          switch (this.getSettings_().endingEnd) {
            case c:
              (a = e), (s = 2 * n - t);
              break;
            case l:
              (a = 1), (s = n + r[1] - r[0]);
              break;
            default:
              (a = e - 1), (s = t);
          }
        let u = (n - t) * 0.5,
          d = this.valueSize;
        (this._weightPrev = u / (t - o)),
          (this._weightNext = u / (s - n)),
          (this._offsetPrev = i * d),
          (this._offsetNext = a * d);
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
    ic = class extends nc {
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
    ac = class extends nc {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      interpolate_(e) {
        return this.copySampleValue_(e - 1);
      }
    },
    oc = class extends nc {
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
            x = lc(n, t, g, y, r);
          i[p] = sc(x, o, _, b, m);
        }
        return i;
      }
    };
  function sc(e, t, n, r, i) {
    let a = 1 - e;
    return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i;
  }
  function cc(e, t, n, r, i) {
    let a = 1 - e;
    return 3 * a * a * (n - t) + 6 * a * e * (r - n) + 3 * e * e * (i - r);
  }
  function lc(e, t, n, r, i) {
    let a = (e - t) / (i - t);
    for (let o = 0; o < 8; o++) {
      let o = sc(a, t, n, r, i) - e;
      if (Math.abs(o) < 1e-10) break;
      let s = cc(a, t, n, r, i);
      if (Math.abs(s) < 1e-10) break;
      a = Math.max(0, Math.min(1, a - o / s));
    }
    return a;
  }
  var uc = class {
    constructor(e, t, n, r) {
      if (e === void 0) throw Error(`THREE.KeyframeTrack: track name is undefined`);
      if (t === void 0 || t.length === 0)
        throw Error(`THREE.KeyframeTrack: no keyframes in track named ` + e);
      (this.name = e),
        (this.times = ec(t, this.TimeBufferType)),
        (this.values = ec(n, this.ValueBufferType)),
        this.setInterpolation(r || this.DefaultInterpolation);
    }
    static toJSON(e) {
      let t = e.constructor,
        n;
      if (t.toJSON !== this.toJSON) n = t.toJSON(e);
      else {
        n = { name: e.name, times: ec(e.times, Array), values: ec(e.values, Array) };
        let t = e.getInterpolation();
        t !== e.DefaultInterpolation && (n.interpolation = t),
          tc(e.settings) &&
            (n.settings = {
              inTangents: ec(e.settings.inTangents, Array),
              outTangents: ec(e.settings.outTangents, Array),
            });
      }
      return (n.type = e.ValueTypeName), n;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new ac(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new ic(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new rc(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodBezier(e) {
      let t = new oc(this.times, this.values, this.getValueSize(), e);
      return (
        this.settings &&
          ((t.inTangents = this.settings.inTangents), (t.outTangents = this.settings.outTangents)),
        t
      );
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case r:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case i:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case a:
          t = this.InterpolantFactoryMethodSmooth;
          break;
        case o:
          t = this.InterpolantFactoryMethodBezier;
      }
      if (t === void 0) {
        let t = `unsupported interpolation for ` + this.ValueTypeName + ` keyframe track named ` + this.name;
        if (this.createInterpolant === void 0) {
          if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
          else throw Error(t);
        }
        return y(`KeyframeTrack:`, t), this;
      }
      return (this.createInterpolant = t), this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return r;
        case this.InterpolantFactoryMethodLinear:
          return i;
        case this.InterpolantFactoryMethodSmooth:
          return a;
        case this.InterpolantFactoryMethodBezier:
          return o;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(e) {
      if (e !== 0) {
        let t = this.times;
        for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
        tc(this.settings) && (dc(this.settings.inTangents, e), dc(this.settings.outTangents, e));
      }
      return this;
    }
    scale(e) {
      if (e !== 1) {
        let t = this.times;
        for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
        tc(this.settings) && (el(this.settings.inTangents, e), el(this.settings.outTangents, e));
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
      t - Math.floor(t) !== 0 && (b(`KeyframeTrack: Invalid value size in track.`, this), (e = !1));
      let n = this.times,
        r = this.values,
        i = n.length;
      i === 0 && (b(`KeyframeTrack: Track is empty.`, this), (e = !1));
      let a = null;
      for (let t = 0; t !== i; t++) {
        let r = n[t];
        if (typeof r == `number` && isNaN(r)) {
          b(`KeyframeTrack: Time is not a valid number.`, this, t, r), (e = !1);
          break;
        }
        if (a !== null && a > r) {
          b(`KeyframeTrack: Out of order keys.`, this, t, r, a), (e = !1);
          break;
        }
        a = r;
      }
      if (r !== void 0 && h(r))
        for (let t = 0, n = r.length; t !== n; ++t) {
          let n = r[t];
          if (isNaN(n)) {
            b(`KeyframeTrack: Value is not a valid number.`, this, t, n), (e = !1);
            break;
          }
        }
      return e;
    }
    optimize() {
      let e = this.times.slice(),
        t = this.values.slice(),
        n = this.getValueSize(),
        r = this.getInterpolation() === a,
        i = e.length - 1,
        o = 1;
      for (let a = 1; a < i; ++a) {
        let i = !1,
          s = e[a];
        if (s !== e[a + 1] && (a !== 1 || s !== e[0])) {
          if (r) i = !0;
          else {
            let e = a * n,
              r = e - n,
              o = e + n;
            for (let a = 0; a !== n; ++a) {
              let n = t[e + a];
              if (n !== t[r + a] || n !== t[o + a]) {
                i = !0;
                break;
              }
            }
          }
        }
        if (i) {
          if (a !== o) {
            e[o] = e[a];
            let r = a * n,
              i = o * n;
            for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
          }
          ++o;
        }
      }
      if (i > 0) {
        e[o] = e[i];
        for (let e = i * n, r = o * n, a = 0; a !== n; ++a) t[r + a] = t[e + a];
        ++o;
      }
      return (
        o === e.length
          ? ((this.times = e), (this.values = t))
          : ((this.times = e.slice(0, o)), (this.values = t.slice(0, o * n))),
        this
      );
    }
    clone() {
      let e = this.times.slice(),
        t = this.values.slice(),
        n = new this.constructor(this.name, e, t);
      return (
        (n.createInterpolant = this.createInterpolant),
        tc(this.settings) &&
          (n.settings = {
            inTangents: this.settings.inTangents.slice(),
            outTangents: this.settings.outTangents.slice(),
          }),
        n
      );
    }
  };
  function dc(e, t) {
    for (let n = 0, r = e.length; n !== r; n += 2) e[n] += t;
  }
  function el(e, t) {
    for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
  }
  (uc.prototype.ValueTypeName = ``),
    (uc.prototype.TimeBufferType = Float32Array),
    (uc.prototype.ValueBufferType = Float32Array),
    (uc.prototype.DefaultInterpolation = i);
  var tl = class extends uc {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  (tl.prototype.ValueTypeName = `bool`),
    (tl.prototype.ValueBufferType = Array),
    (tl.prototype.DefaultInterpolation = r),
    (tl.prototype.InterpolantFactoryMethodLinear = void 0),
    (tl.prototype.InterpolantFactoryMethodSmooth = void 0);
  var nl = class extends uc {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  nl.prototype.ValueTypeName = `color`;
  var rl = class extends uc {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  rl.prototype.ValueTypeName = `number`;
  var il = class extends nc {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      interpolate_(e, t, n, r) {
        let i = this.resultBuffer,
          a = this.sampleValues,
          o = this.valueSize,
          s = (n - t) / (r - t),
          c = e * o;
        for (let e = c + o; c !== e; c += 4) ne.slerpFlat(i, 0, a, c - o, a, c, s);
        return i;
      }
    },
    al = class extends uc {
      constructor(e, t, n, r) {
        super(e, t, n, r);
      }
      InterpolantFactoryMethodLinear(e) {
        return new il(this.times, this.values, this.getValueSize(), e);
      }
    };
  (al.prototype.ValueTypeName = `quaternion`), (al.prototype.InterpolantFactoryMethodSmooth = void 0);
  var ol = class extends uc {
    constructor(e, t, n) {
      super(e, t, n);
    }
  };
  (ol.prototype.ValueTypeName = `string`),
    (ol.prototype.ValueBufferType = Array),
    (ol.prototype.DefaultInterpolation = r),
    (ol.prototype.InterpolantFactoryMethodLinear = void 0),
    (ol.prototype.InterpolantFactoryMethodSmooth = void 0);
  var sl = class extends uc {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
  };
  sl.prototype.ValueTypeName = `vector`;
  let cl = /* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`, `g`),
    ll = /* @__PURE__ */ RegExp(
      `^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`,
    ),
    ul = [`material`, `materials`, `bones`, `map`],
    dl = [`__proto__`, `constructor`, `prototype`];
  var eu = class {
      constructor(e, t, n) {
        let r = n || I.parseTrackName(t);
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
    I = class e {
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
        return e.replace(/\s/g, `_`).replace(cl, ``);
      }
      static parseTrackName(e) {
        let t = ll.exec(e);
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
          ul.indexOf(e) !== -1 && ((n.nodeName = n.nodeName.substring(0, r)), (n.objectName = e));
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
          y(`PropertyBinding: No target node found for track: ` + this.path + `.`);
          return;
        }
        if (dl.includes(r) || dl.includes(n.objectIndex) || dl.includes(i) || dl.includes(a)) {
          b(`PropertyBinding: Can not bind to unsafe property for track: ` + this.path + `.`);
          return;
        }
        if (r) {
          let e = n.objectIndex;
          switch (r) {
            case `materials`:
              if (!t.material) {
                b(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
                return;
              }
              if (!t.material.materials) {
                b(
                  `PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,
                  this,
                );
                return;
              }
              t = t.material.materials;
              break;
            case `bones`:
              if (!t.skeleton) {
                b(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`, this);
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
                b(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
                return;
              }
              if (!t.material.map) {
                b(
                  `PropertyBinding: Can not bind to material.map as node.material does not have a map.`,
                  this,
                );
                return;
              }
              t = t.material.map;
              break;
            default:
              if (t[r] === void 0) {
                b(`PropertyBinding: Can not bind to objectName of node undefined.`, this);
                return;
              }
              t = t[r];
          }
          if (e !== void 0) {
            if (t[e] === void 0) {
              b(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`, this, t);
              return;
            }
            t = t[e];
          }
        }
        let o = t[i];
        if (o === void 0) {
          b(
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
              b(
                `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,
                this,
              );
              return;
            }
            if (!t.geometry.morphAttributes) {
              b(
                `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,
                this,
              );
              return;
            }
            t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
          }
          if (o[a] === void 0) {
            b(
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
  (I.Composite = eu),
    (I.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }),
    (I.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }),
    (I.prototype.GetterByBindingType = [
      I.prototype._getValue_direct,
      I.prototype._getValue_array,
      I.prototype._getValue_arrayElement,
      I.prototype._getValue_toArray,
    ]),
    (I.prototype.SetterByBindingTypeAndVersioning = [
      [
        I.prototype._setValue_direct,
        I.prototype._setValue_direct_setNeedsUpdate,
        I.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
      ],
      [
        I.prototype._setValue_array,
        I.prototype._setValue_array_setNeedsUpdate,
        I.prototype._setValue_array_setMatrixWorldNeedsUpdate,
      ],
      [
        I.prototype._setValue_arrayElement,
        I.prototype._setValue_arrayElement_setNeedsUpdate,
        I.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
      ],
      [
        I.prototype._setValue_fromArray,
        I.prototype._setValue_fromArray_setNeedsUpdate,
        I.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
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
        ? y(`WARNING: Multiple instances of Three.js being imported.`)
        : (window.__THREE__ = `188`));
  let tu = { door: 2.12, open: 2.5, glass: 2.5, lift: 2.12 },
    L = (e, t, n, r = 0.14, i = []) => ({ dir: `z`, at: e, a: t, b: n, t: r, gaps: i }),
    R = (e, t, n, r = 0.14, i = []) => ({ dir: `x`, at: e, a: t, b: n, t: r, gaps: i });
  function nu(e) {
    let t = (t, n) => e.rooms.find((e) => e.rects.some(([e, r, i, a]) => t > e && t < i && n > r && n < a)),
      n = e.walls.flatMap((e) =>
        e.gaps
          .filter((e) => e[2] !== `lift`)
          .map(([n, r]) => {
            let i = (n + r) / 2,
              a = e.dir === `z` ? [1, 0] : [0, 1],
              o = e.dir === `z` ? [e.at, i] : [i, e.at];
            return { p: o, n: a, rooms: [-0.45, 0.45].map((e) => t(o[0] + a[0] * e, o[1] + a[1] * e)) };
          }),
      );
    for (let [t, r, i, a, o = [0, 1]] of e.outside ?? [])
      n.push({ p: [t, r], n: o, rooms: [i, a].map((t) => e.rooms.find((e) => e.id === t)) });
    let r = n.filter((e) => e.rooms[0] && e.rooms[1] && e.rooms[0] !== e.rooms[1]),
      i = (e, t) => {
        let n = /* @__PURE__ */ new Map([[e, null]]),
          i = [e];
        for (; i.length && !n.has(t); ) {
          let e = i.shift();
          for (let t of r) {
            let r = t.rooms.indexOf(e);
            r < 0 ||
              n.has(t.rooms[1 - r]) ||
              (n.set(t.rooms[1 - r], { r: e, d: t, s: r ? -1 : 1 }), i.push(t.rooms[1 - r]));
          }
        }
        if (!n.has(t)) return null;
        let a = [];
        for (let e = t, r; (r = n.get(e)); e = r.r) {
          let { d: e, s: t } = r;
          a.unshift(
            [e.p[0] - e.n[0] * t * 0.6, e.p[1] - e.n[1] * t * 0.6],
            [e.p[0] + e.n[0] * t * 0.6, e.p[1] + e.n[1] * t * 0.6],
          );
        }
        return a;
      };
    return { voids: [], patches: [], ...e, links: r, roomAt: t, route: i };
  }
  let z = Math.PI,
    B = {
      wall: `#ece5d8`,
      ceil: `#f4f0e8`,
      walnut: `#6b4428`,
      casing: `#4a3020`,
      black: `#17181b`,
      gold: `#c9985a`,
      ivory: `#e2d8c6`,
      linen: `#f1ece2`,
      navy: `#22364f`,
      rust: `#a5512f`,
      ochre: `#c08f45`,
      red: `#7a1d1b`,
      green: `#4c6a3a`,
      sage: `#dcdfd0`,
      stone: `#cfc7b8`,
      cabinet: `#2a3d50`,
      white: `#f5f3ee`,
      steel: `#9aa0a6`,
    },
    ru = { kids: B.sage, guest: `#e8dcc6`, guestbed: `#e8dcc6`, master: `#e4dccf` },
    iu = [`bath`, `wc`, `lobby`],
    au = {
      bukhara: [0, 0, 0.5, 0.7],
      navy: [0.5, 0, 1, 0.35],
      kids: [0.5, 0.35, 0.75, 0.7],
      runner: [0, 0.7, 0.75, 0.86],
      ridge: [0, 0.86, 0.5, 1],
      leaf: [0.75, 0.35, 0.875, 0.7],
      dome: [0.875, 0.35, 1, 0.7],
      kite: [0.75, 0.7, 0.85, 0.8],
    };
  function ou(e, t) {
    let { H: n } = e,
      r = t.rooms.filter((e) => !e.open),
      i = t.voids.map((e) => ({ kind: `shaft`, rects: [e] })),
      a =
        (e, t) =>
        ([n, r, i, a]) =>
          t
            ? [
                [n, e, a],
                [i, e, a],
                [i, e, r],
                [n, e, r],
              ]
            : [
                [n, e, r],
                [i, e, r],
                [i, e, a],
                [n, e, a],
              ];
    for (let t of r)
      e.quads(t.rects.map(a(0, !0)), t.floor, `#ffffff`, {
        lm: 1.15,
        tag: iu.includes(t.kind) ? t.kind !== `lobby` && `bathFloor` : t.floor === `parquet` && `floor`,
      }),
        e.quads(t.rects.map(a(n, !1)), `matte`, B.ceil, {
          lm: 0.5,
          layer: `ceiling`,
          tag: `ceiling`,
          room: t,
        });
    for (let { rects: t } of i) e.quads(t.map(a(0, !0)), `matte`, `#3b3833`, { lm: 0.4 });
    let o = (t, a, o, s, c, l) => {
      for (let u of [...r, ...i])
        for (let [r, i, d, f] of u.rects) {
          let [p, m, h] = t === `x` ? [o > 0 ? i : f, r, d] : [o > 0 ? r : d, i, f],
            g = Math.max(s, m),
            _ = Math.min(c, h);
          if (Math.abs(p - a) > 0.03 || _ - g < 0.02) continue;
          let v = [],
            y = l
              .filter((e) => e[1] > g && e[0] < _)
              .map(([e, t, ...n]) => [Math.max(g, e), Math.min(_, t), ...n]),
            b = (e, n, r, i) => {
              if (n - e < 1e-4 || i - r < 1e-4) return;
              let [s, c] = (t === `x`) == o > 0 ? [e, n] : [n, e];
              v.push(
                [
                  [s, r],
                  [c, r],
                  [c, i],
                  [s, i],
                ].map(([e, n]) => (t === `x` ? [e, n, a] : [a, n, e])),
              );
            },
            x = 0.012,
            S = g - x;
          for (let [e, t, r, i] of y)
            b(S, e, -0.012, n + x), r && b(e, t, -0.012, r), b(e, t, i, n + x), (S = t);
          if ((b(S, _ + x, -0.012, n + x), !v.length)) continue;
          let C = iu.includes(u.kind),
            w = u.kind === `shaft`;
          if (
            (e.quads(v, C ? `marble` : `matte`, C ? `#ffffff` : w ? `#8d8880` : (ru[u.kind] ?? B.wall), {
              lm: w ? 0.4 : 0.85,
              tag: C ? u.kind !== `lobby` && `tile` : !w && `wall`,
            }),
            C || w)
          )
            continue;
          S = g;
          let T = a + o * 0.007;
          for (let [n, r] of [...y.filter((e) => e[2] < 0.05), [_ + 0.07]]) {
            let i = n - 0.07 - S,
              a = S + i / 2;
            i > 0.05 &&
              e.box(
                t === `x` ? i : 0.014,
                0.09,
                t === `x` ? 0.014 : i,
                t === `x` ? a : T,
                0,
                t === `x` ? T : a,
                `matte`,
                B.linen,
                { lm: 0.35 },
              ),
              (S = r + 0.07);
          }
        }
    };
    for (let n of t.walls) {
      let t = n.gaps.map(([e, t, n]) => [e, t, 0, tu[n]]);
      for (let e of [1, -1]) o(n.dir, n.at + (e * n.t) / 2, e, n.a, n.b, t);
      for (let [t, r, i, a, o, s = 3] of n.gaps) {
        let c = tu[i],
          l = (t + r) / 2,
          u = r - t,
          d = n.dir === `x`;
        e.group(d ? l : n.at, 0, d ? n.at : l, d ? 0 : z / 2, () => {
          let [t, r, l] = { lift: [`metal`, B.gold], glass: [`satin`, B.black] }[i] ?? [
            `wood`,
            B.casing,
            `casing`,
          ];
          for (let i of [-1, 1])
            e.box(0.06, c, n.t + 0.03, i * (u / 2 - 0.03), 0, 0, t, r, { lm: 0.5, tag: l });
          if ((e.box(u, 0.06, n.t + 0.03, 0, c - 0.06, 0, t, r, { lm: 0.5, tag: l }), i === `lift`))
            for (let t of [-1, 1])
              e.box(u / 2 - 0.065, c - 0.06, 0.03, t * (u / 4 - 0.03), 0, 0, `metal`, `#b9a78c`, { lm: 0.6 });
          else {
            if (
              (e.quads(
                [
                  [
                    [-u / 2, 0.001, n.t / 2],
                    [u / 2, 0.001, n.t / 2],
                    [u / 2, 0.001, -n.t / 2],
                    [-u / 2, 0.001, -n.t / 2],
                  ],
                ],
                `wood`,
                B.casing,
                { lm: 0.6 },
              ),
              i === `door`)
            ) {
              let t = (a === `lo` ? -1 : 1) * (d ? 1 : -1),
                r = -t * Math.cos(s),
                i = o * Math.sin(s);
              e.group(t * (u / 2 - 0.05), 0, o * (n.t / 2 + (s > 2 ? 0.045 : 0)), Math.atan2(-i, r), () => {
                e.box(u - 0.12, c - 0.08, 0.042, (u - 0.12) / 2, 0.01, 0, `wood`, B.walnut, {
                  lm: 0.6,
                  tag: `door`,
                });
                for (let t of [-1, 1]) e.box(0.13, 0.018, 0.02, u - 0.24, 1, t * 0.05, `metal`, B.gold);
              });
            }
            if (i === `glass`) {
              for (let t of [u / 2 - 0.33, u / 2 - 0.63])
                for (let n of [-1, 1])
                  e.box(0.025, c - 0.06, 0.04, n * t, 0, 0.02, `satin`, B.black, { lm: 0.4 });
              e.quads(
                [-1, 1].map((e) => {
                  let [t, n] = e < 0 ? [-u / 2 + 0.05, -u / 2 + 0.63] : [u / 2 - 0.63, u / 2 - 0.05];
                  return [
                    [t, 0.02, 0.02],
                    [n, 0.02, 0.02],
                    [n, c - 0.06, 0.02],
                    [t, c - 0.06, 0.02],
                  ];
                }),
                `glass`,
                `#ffffff`,
                { chart: `point` },
              );
            }
          }
        });
      }
    }
    for (let [r, i, a, o] of t.patches)
      e.quads(
        [
          [
            [r, 0, i],
            [a, 0, o],
            [a, n, o],
            [r, n, i],
          ],
        ],
        `matte`,
        B.wall,
        { lm: 0.5, tag: `wall` },
      );
    for (let n of t.skins) {
      o(n.dir, n.at, n.side, n.a, n.b, n.windows);
      for (let [t, r, i, a] of n.windows) {
        let o = (t + r) / 2,
          s = r - t,
          c = a - i;
        e.group(
          n.dir === `x` ? o : n.at,
          0,
          n.dir === `x` ? n.at : o,
          n.dir === `x` ? (n.side > 0 ? 0 : z) : (n.side * z) / 2,
          () => {
            for (let t of [-s / 2 + 0.02, s / 2 - 0.02])
              e.box(0.04, c, 0.07, t, i, 0.01, `satin`, B.black, { lm: 0.4 });
            for (let t of [i, a - 0.04]) e.box(s, 0.04, 0.07, 0, t, 0.01, `satin`, B.black, { lm: 0.4 });
            s > 1.1 && e.box(0.04, c, 0.05, 0, i, 0.005, `satin`, B.black, { lm: 0.4 }),
              i > 0.3 && e.box(s + 0.12, 0.03, 0.16, 0, i - 0.03, 0.08, `marble`, `#ffffff`, { lm: 0.6 }),
              e.quads(
                [
                  [
                    [-s / 2, i, -0.01],
                    [s / 2, i, -0.01],
                    [s / 2, a, -0.01],
                    [-s / 2, a, -0.01],
                  ],
                ],
                `glass`,
                `#ffffff`,
                { chart: `point` },
              );
          },
        );
      }
    }
    let s = t.columnSize;
    for (let [r, i] of t.columns) {
      let a = [`salon`, `guest`, `family`, `hall`, `foyer`].includes(t.roomAt(r, i)?.kind);
      e.box(s, n, s, r, 0, i, a ? `marble` : `matte`, a ? `#ffffff` : B.wall, { lm: 0.7, tag: !a && `wall` });
    }
  }
  function su(e, t, n, r = e.H + 0.3, i = 0.5) {
    let a = n / 10,
      o = r / 2 / 10;
    for (let i = 0; i < 10; i++)
      e.box(t, o * (i + 1), a, -t / 2 - 0.04, 0, -a * (i + 0.5), `marble`, `#ffffff`, { lm: 0.4 }),
        e.box(t, o + 0.06, a, t / 2 + 0.04, r / 2 + o * i, -n + a * (i + 0.5), `marble`, `#ffffff`, {
          lm: 0.4,
        });
    e.box(t * 2 + 0.08, 0.16, i, 0, r / 2 - 0.16, -n - i / 2, `marble`, `#ffffff`, { lm: 0.4 });
  }
  let V = (e, t, n = 7) =>
    t.forEach(([t, r]) => {
      e.cyl(0.055, 0.055, 0.012, t, e.H - 0.013, r, `glow`, `#ffe2b8`, { layer: `ceiling`, tag: `spot` }),
        e.light({ x: t, y: e.H - 0.05, z: r, w: n, r: 0.05, down: !0 });
    });
  function cu(e, t, n, r, i, a = 0.55, o = 0.55) {
    let s = (t + r) / 2,
      c = (n + i) / 2,
      l = r - t,
      u = i - n,
      d = e.H - 0.2,
      f = { layer: `ceiling`, lm: 0.5, tag: `cove` };
    e.box(l, 0.09, a, s, d, n + a / 2, `matte`, B.ceil, f),
      e.box(l, 0.09, a, s, d, i - a / 2, `matte`, B.ceil, f),
      e.box(a, 0.09, u - a * 2, t + a / 2, d, c, `matte`, B.ceil, f),
      e.box(a, 0.09, u - a * 2, r - a / 2, d, c, `matte`, B.ceil, f);
    let p = [t + a * 0.75, r - a * 0.75],
      m = [n + a * 0.75, i - a * 0.75],
      h = { y: e.H - 0.075, w: o, r: 0.02, c: `#ffcf98` };
    for (let t of m) e.light({ x: p[0], z: t, x2: p[1], z2: t, ...h });
    for (let t of p) e.light({ x: t, z: m[0], x2: t, z2: m[1], ...h });
  }
  function lu(e, t, n, r) {
    e.cyl(0.055, 0.05, 0.02, t, n, r, `metal`, B.gold),
      e.cyl(0.01, 0.01, 0.2, t, n, r, `metal`, B.gold),
      e.cyl(0.13, 0.1, 0.18, t, n + 0.2, r, `glow`, `#ffd9a3`),
      e.light({ x: t, y: n + 0.29, z: r, w: 1.5, r: 0.09 });
  }
  function uu(e, t, n, r, i = 0.1, a = 2.2) {
    e.cyl(0.004, 0.004, e.H - n, t, n, r, `metal`, B.black, { layer: `ceiling`, seg: 5 }),
      e.ball(i, t, n, r, `glow`, `#ffdcae`, { seg: 16 }),
      e.light({ x: t, y: n, z: r, w: a, r: i });
  }
  let du = (e, t, n, r, i = B.black, a = 0.014) => {
      for (let o of [-1, 1])
        for (let s of [-1, 1]) e.cyl(a * 0.8, a, r, (o * t) / 2, 0, (s * n) / 2, `metal`, i, { seg: 8 });
    },
    H = (e, t, n, r, i, a = 0, o = -0.35, s = 0.44) =>
      e.box(s, s, 0.15, t, n, r, `matte`, i, { r: 0.07, seg: 2, ry: a, rx: o, chart: `box`, lm: 0.8 });
  function ed(e, t, n = B.ivory, r = 0.98) {
    e.as(`sofa`, () => {
      let i = Math.max(1, Math.round((t - 0.4) / 0.85)),
        a = (t - 0.4) / i;
      du(e, t - 0.2, r - 0.2, 0.1, B.gold), e.box(t, 0.2, r, 0, 0.09, 0, `matte`, n, { r: 0.05 });
      for (let o = 0; o < i; o++) {
        let i = -t / 2 + 0.2 + a * (o + 0.5);
        e.box(a - 0.012, 0.19, r - 0.26, i, 0.28, 0.11, `matte`, n, { r: 0.06, seg: 2 }),
          e.box(a - 0.03, 0.42, 0.2, i, 0.44, -r / 2 + 0.31, `matte`, n, { r: 0.085, seg: 2, rx: -0.16 });
      }
      e.box(t, 0.5, 0.2, 0, 0.18, -r / 2 + 0.1, `matte`, n, { r: 0.07 });
      for (let i of [-1, 1]) e.box(0.2, 0.44, r, i * (t / 2 - 0.1), 0.14, 0, `matte`, n, { r: 0.07 });
    });
  }
  function U(e) {
    du(e, 0.6, 0.58, 0.14, B.gold),
      e.box(0.78, 0.16, 0.76, 0, 0.13, 0, `accent`, `#ffffff`, { r: 0.06 }),
      e.box(0.56, 0.16, 0.6, 0, 0.28, 0.07, `accent`, `#ffffff`, { r: 0.07, seg: 2 }),
      e.box(0.78, 0.56, 0.17, 0, 0.2, -0.3, `accent`, `#ffffff`, { r: 0.08, seg: 2, rx: -0.12 });
    for (let t of [-1, 1])
      e.box(0.13, 0.4, 0.68, t * 0.33, 0.16, 0.02, `accent`, `#ffffff`, { r: 0.06, seg: 2 });
  }
  function td(e, t = !0) {
    du(e, 0.38, 0.38, 0.44),
      e.box(0.46, 0.08, 0.46, 0, 0.42, 0, t ? `accent` : `matte`, t ? `#ffffff` : B.ivory, { r: 0.035 }),
      e.box(0.46, 0.36, 0.06, 0, 0.54, -0.22, t ? `accent` : `matte`, t ? `#ffffff` : B.ivory, {
        r: 0.028,
        rx: -0.14,
      });
  }
  function nd(e, t, n, r = `marble`) {
    e.cyl(t * 0.55, t * 0.5, 0.02, 0, 0, 0, `metal`, B.gold, { seg: 28 }),
      e.cyl(t * 0.16, t * 0.2, n - 0.04, 0, 0.01, 0, `metal`, B.gold, { seg: 20 }),
      e.cyl(t, t, 0.035, 0, n - 0.035, 0, r, r === `wood` ? B.walnut : `#ffffff`, { seg: 40 });
  }
  function rd(e, t, n, r) {
    e.group(t, n, r, 0.5, () => {
      e.cyl(0.19, 0.19, 0.012, 0, 0, 0, `metal`, B.gold, { seg: 28, chart: `point` }),
        e.ball(0.065, -0.06, 0.07, 0.02, `satin`, B.white, { sy: 0.9 }),
        e.ball(0.016, -0.06, 0.137, 0.02, `metal`, B.gold),
        e.cyl(0.014, 0.008, 0.08, 0.018, 0.05, 0.02, `satin`, B.white, { rz: -0.9, seg: 8 });
      for (let [t, n] of [
        [0.08, -0.08],
        [0.11, 0.04],
        [0.03, 0.12],
      ])
        e.cyl(0.02, 0.03, 0.045, t, 0.012, n, `satin`, B.white, { seg: 12 }),
          e.cyl(0.026, 0.026, 0.004, t, 0.045, n, `satin`, `#a8742c`, { seg: 12 });
    });
  }
  function id(e, t, n, r, i, a, o, s) {
    e.lathe(
      [
        [0.02, 0],
        [i * 0.5, 0.005],
        [i * 0.9, i * 0.35],
        [i, i * 0.6],
        [i * 0.93, i * 0.58],
        [i * 0.5, i * 0.15],
      ],
      t,
      n,
      r,
      `satin`,
      B.navy,
      { seg: 20 },
    );
    for (let c = 0; c < o; c++) {
      let o = c * 2.4,
        l = c ? i * 0.55 : 0;
      e.ball(s, t + Math.cos(o) * l, n + i * 0.45 + (c ? 0 : s * 0.9), r + Math.sin(o) * l, `satin`, a, {
        seg: 9,
      });
    }
  }
  function W(e, t, n = B.green) {
    e.as(`plant`, () => {
      e.lathe(
        [
          [0.12, 0],
          [0.17, 0.02],
          [0.2, 0.3],
          [0.19, 0.36],
          [0.165, 0.36],
          [0.16, 0.31],
          [0, 0.31],
        ],
        0,
        0,
        0,
        `satin`,
        B.stone,
        { seg: 20 },
      ),
        e.cyl(0.018, 0.012, t * 0.55, 0, 0.3, 0, `matte`, `#5a4330`, { seg: 6 });
      let r = [];
      for (let e = 0; e < 150; e++) {
        let n = (e + 0.5) / 150,
          i = e * 2.39996,
          a = Math.acos(1 - 2 * n),
          o = 0.29 * t * (0.35 + 0.65 * Math.sqrt(((e * 7) % 10) / 10)),
          s = new A(Math.sin(a) * Math.cos(i), Math.cos(a) * 0.95, Math.sin(a) * Math.sin(i)).multiplyScalar(
            o,
          );
        s.y += t * 0.72;
        let c = new A(Math.cos(i), 0.25 - n * 0.7, Math.sin(i)).normalize(),
          l = new A(-c.z, 0, c.x).normalize(),
          u = 0.17 + (0.09 * ((e * 3) % 5)) / 5,
          d = s.clone().addScaledVector(c, u),
          f = [
            s,
            s
              .clone()
              .addScaledVector(c, u * 0.5)
              .addScaledVector(l, 0.038),
            d,
            s
              .clone()
              .addScaledVector(c, u * 0.5)
              .addScaledVector(l, -0.038),
          ].map((e) => e.toArray());
        r.push(f, [...f].reverse());
      }
      e.quads(r, `matte`, n, { chart: `point` });
    });
  }
  function G(e, t, n, r, i = 0) {
    let a = new ls(r, e.H - 0.06, Math.round(r * 40), 1),
      o = a.attributes.position;
    for (let e = 0; e < o.count; e++)
      o.setZ(e, Math.sin(o.getX(e) * 46) * 0.04 + Math.sin(o.getX(e) * 17) * 0.012);
    a.computeVertexNormals(),
      e.group(t, 0, n, i, () =>
        e.add(a, `sheer`, B.linen, { y: e.H / 2, chart: `flat`, lm: 0.6, tag: `curtain` }),
      );
  }
  function K(e, t, n, r, i, a, o) {
    let s = new ls(t, n);
    s.rotateX(-z / 2);
    let [c, l, u, d] = au[o],
      f = s.attributes.uv;
    for (let e = 0; e < f.count; e++) f.setXY(e, c + f.getX(e) * (u - c), l + f.getY(e) * (d - l));
    (s.userData.uv = !0), e.add(s, `print`, `#ffffff`, { x: r, y: 0.012, z: i, ry: a, lm: 1.1, tag: `rug` });
  }
  function q(e, t, n, r, i, a, o, s) {
    e.group(r, 0, a, o, () => {
      let r = new ls(t, n),
        [a, o, c, l] = au[s],
        u = r.attributes.uv;
      for (let e = 0; e < u.count; e++) u.setXY(e, a + u.getX(e) * (c - a), o + u.getY(e) * (l - o));
      (r.userData.uv = !0),
        e.add(r, `print`, `#ffffff`, { y: i, z: 0.032 }),
        e.box(t + 0.04, n + 0.04, 0.03, 0, i - n / 2 - 0.02, 0.015, `metal`, B.gold, { lm: 0.4 });
    });
  }
  function ad(e, t, n, r = `accent`, i = B.ochre, a = !1) {
    e.box(t, 0.26, n, 0, 0.05, n / 2, `wood`, B.walnut, { r: 0.02 }),
      e.box(t - 0.04, 0.22, n - 0.06, 0, 0.3, n / 2 + 0.02, `matte`, B.linen, { r: 0.07, seg: 2 }),
      e.box(t + 0.03, 0.13, n * 0.66, 0, 0.44, n * 0.66, `matte`, B.white, { r: 0.055, seg: 2 }),
      e.box(t + 0.04, 0.05, 0.34, 0, 0.55, n * 0.36, `matte`, B.ivory, { r: 0.022 }),
      e.box(t + 0.05, 0.15, 0.6, 0, 0.435, n * 0.82, `matte`, i, { r: 0.06, seg: 2 });
    let o = a ? 1 : 2,
      s = a ? 0.62 : t / 2 - 0.1;
    for (let n = 0; n < o; n++) {
      let r = a ? 0 : (n - 0.5) * t * 0.49;
      e.box(s, 0.16, 0.44, r, 0.5, 0.36, `matte`, B.white, { r: 0.075, seg: 2, rx: -0.35 });
    }
    if (!a) for (let t of [-1, 1]) H(e, t * 0.24, 0.53, 0.62, t > 0 ? i : B.navy, 0.1 * t, -0.5, 0.4);
    let c = t + (a ? 0.05 : 0.9),
      l = Math.round(c / 0.2);
    for (let t = 0; t < l; t++)
      e.box(
        c / l - 0.006,
        a ? 0.85 : 1.25,
        0.08,
        -c / 2 + (t + 0.5) * (c / l),
        0.02,
        0.04,
        r,
        r === `wood` ? `#a87a50` : `#ffffff`,
        { r: 0.034, lm: 0.6 },
      );
  }
  function od(e, t = !0) {
    e.box(0.5, 0.36, 0.4, 0, 0.1, 0.2, `wood`, B.walnut, { r: 0.012 }),
      e.box(0.46, 0.012, 0.01, 0, 0.27, 0.405, `metal`, B.gold),
      e.group(0, 0, 0.2, 0, () => du(e, 0.4, 0.3, 0.1, B.gold)),
      t && lu(e, 0, 0.46, 0.2);
  }
  function sd(e, t, n = `#ffffff`, r = `wood`, i = 2.55, a = 0.6) {
    e.box(t, i, a - 0.02, 0, 0, a / 2 - 0.01, r, r === `wood` ? `#3f2919` : n, { lm: 0.6 });
    let o = Math.round(t / 0.52);
    for (let s = 0; s < o; s++) {
      let c = -t / 2 + (s + 0.5) * (t / o);
      e.box(t / o - 0.006, i - 0.1, 0.02, c, 0.07, a - 0.005, r, r === `wood` ? B.walnut : n, { lm: 0.6 }),
        e.box(
          0.012,
          0.5,
          0.022,
          c + (s % 2 ? -1 : 1) * (t / o / 2 - 0.05),
          0.95,
          a + 0.015,
          `metal`,
          B.gold,
          { chart: `point` },
        );
    }
  }
  function cd(e, t, n, r, i = 1) {
    let a = [B.navy, B.rust, B.ochre, B.ivory, `#3f4c3a`, `#7d6a55`, B.white];
    for (let o = -t / 2 + 0.03, s = i; o < t / 2 - 0.06; s++) {
      let t = 0.022 + ((s * 7) % 5) * 0.006,
        i = 0.17 + ((s * 5) % 7) * 0.012;
      s % 9 == 8
        ? (o += 0.2)
        : (e.box(t, i, 0.15, o + t / 2, n, r, `matte`, a[(s * 13) % 7], { chart: `point` }),
          (o += t + 0.002));
    }
  }
  function ld(e, t, n, r, i) {
    for (let a = -t / 2 + 0.05, o = i; ; o++) {
      let i = 0.26 + ((o * 5) % 4) * 0.045,
        s = 0.17 + ((o * 7) % 3) * 0.045;
      if (a + i > t / 2 - 0.04) return;
      e.box(
        i,
        s,
        0.3,
        a + i / 2,
        n,
        r,
        `matte`,
        [`#c8ab83`, B.ivory, `#8f9a86`, B.stone, `#b98d5e`][(o * 3) % 5],
        { r: 0.014, chart: `point` },
      ),
        e.box(0.09, 0.022, 0.008, a + i / 2, n + s * 0.62, r + 0.152, `metal`, B.gold),
        (a += i + 0.035);
    }
  }
  function ud(e, t, n, r, i, a, o = cd) {
    for (let i of [-1, 1]) e.box(0.025, n, r, (i * t) / 2, 0, r / 2, `wood`, B.walnut, { lm: 0.6 });
    for (let s = 0; s <= i; s++) {
      let c = (s / i) * (n - 0.03);
      e.box(t, 0.025, r, 0, c, r / 2, `wood`, B.walnut, { lm: 0.6 }),
        s < i && s && o(e, t, c + 0.025, r / 2, a + s * 3);
    }
  }
  function dd(e, t) {
    e.box(t, 0.035, 0.6, 0, 0.72, 0.3, `wood`, B.walnut, { r: 0.012 }),
      e.group(0, 0, 0.3, 0, () => du(e, t - 0.1, 0.5, 0.72, B.black, 0.018)),
      e.box(0.32, 0.012, 0.22, 0, 0.755, 0.3, `metal`, B.steel),
      e.box(0.32, 0.21, 0.01, 0, 0.765, 0.19, `satin`, B.black, { rx: -0.25, chart: `point` }),
      e.group(0, 0, 0.8, z, () => td(e));
  }
  function ef(e, t, n) {
    e.box(t, 0.045, 1, 0, 0.71, 0, `wood`, B.walnut, { r: 0.018 });
    for (let n of [-1, 1]) e.cyl(0.2, 0.09, 0.7, n * (t / 2 - 0.45), 0, 0, `metal`, B.gold, { seg: 24 });
    id(e, 0, 0.755, 0, 0.15, `#9c2f2a`, 6, 0.042);
    for (let r = 0; r < n; r++) {
      let i = -t / 2 + (r + 0.5) * (t / n);
      for (let t of [-1, 1])
        e.group(i, 0, t * 0.68, t > 0 ? z : 0, () => td(e)),
          e.cyl(0.13, 0.13, 0.008, i, 0.756, t * 0.32, `satin`, B.white, { seg: 24 });
    }
  }
  function J(e, t, n, r = e.H - 0.95, i = 0.48, a = 9) {
    for (let [a, o, s] of [
      [i, r, 14],
      [i * 0.6, r + 0.24, 9],
    ]) {
      e.add(new ds(a, 0.012, 6, 40), `metal`, B.gold, {
        x: t,
        y: o,
        z: n,
        rx: z / 2,
        chart: `point`,
        layer: `ceiling`,
        tag: `chandelier`,
      });
      for (let r = 0; r < s; r++) {
        let i = (r / s) * z * 2;
        e.ball(0.034, t + Math.cos(i) * a, o + 0.045, n + Math.sin(i) * a, `glow`, `#ffe2b4`, {
          seg: 10,
          layer: `ceiling`,
          tag: `chandelier`,
        });
      }
      for (let r = 0; r < 3; r++) {
        let i = (r / 3) * z * 2,
          s = e.H - o;
        e.cyl(
          0.003,
          0.003,
          Math.hypot(s, a),
          t + (Math.cos(i) * a) / 2,
          o + s / 2 - Math.hypot(s, a) / 2,
          n + (Math.sin(i) * a) / 2,
          `metal`,
          B.gold,
          {
            rx: -Math.sin(i) * Math.atan2(a, s),
            rz: Math.cos(i) * Math.atan2(a, s),
            seg: 5,
            layer: `ceiling`,
            tag: `chandelier`,
          },
        );
      }
    }
    e.light({ x: t, y: r, z: n, w: a, r: i * 0.8 });
  }
  function tf(e, t) {
    e.box(t, e.H - 0.02, 0.04, 0, 0, 0.02, `marble`, `#ffffff`, { lm: 0.8 }),
      e.box(1.7, 0.96, 0.03, 0, 1.02, 0.07, `satin`, `#08090b`, { lm: 0.4 }),
      e.box(t - 0.4, 0.36, 0.4, 0, 0.2, 0.24, `wood`, B.walnut, { r: 0.012, lm: 0.7 }),
      e.box(t - 0.5, 0.01, 0.02, 0, 0.18, 0.4, `glow`, `#ffd9a3`, { chart: `point` }),
      e.lathe(
        [
          [0.05, 0],
          [0.1, 0.1],
          [0.05, 0.26],
          [0.06, 0.3],
          [0.045, 0.3],
        ],
        t / 2 - 0.45,
        0.56,
        0.24,
        `satin`,
        `#2f6f7c`,
      );
  }
  function nf(e) {
    for (let t of [-1, 1]) e.box(0.26, 1.05, 0.3, t * 0.72, 0, 0.15, `marble`, `#ffffff`, { lm: 0.8 });
    e.box(1.7, 0.24, 0.3, 0, 0.82, 0.15, `marble`, `#ffffff`),
      e.box(1.86, 0.05, 0.38, 0, 1.06, 0.19, `marble`, `#ffffff`),
      e.box(1.86, 0.04, 0.5, 0, 0, 0.25, `marble`, `#ffffff`),
      e.box(1.2, 0.82, 0.03, 0, 0, 0.02, `matte`, `#0c0b0b`, { lm: 0.4 });
    for (let [t, n] of [
      [-0.18, 0.3],
      [0.14, -0.4],
      [0, 0.1],
    ])
      e.cyl(0.05, 0.05, 0.62, t, 0.02, 0.16, `wood`, `#4a3020`, {
        rz: z / 2,
        ry: n,
        y: -0.2,
        seg: 8,
        chart: `point`,
      });
    for (let t = 0; t < 5; t++)
      e.cyl(
        0.05,
        0.004,
        0.2 + (t % 3) * 0.07,
        -0.24 + t * 0.12,
        0.1,
        0.15,
        `glow`,
        t % 2 ? `#ff9a3c` : `#ffc266`,
        { seg: 7, chart: `point` },
      );
    e.light({ x: 0, y: 0.32, z: 0.24, w: 3, r: 0.2, c: `#ff8a3a` }),
      e.cyl(0.52, 0.52, 0.02, 0, 1.75, 0.02, `mirror`, `#ffffff`, {
        rx: z / 2,
        y: 1.85,
        seg: 40,
        chart: `point`,
      }),
      e.cyl(0.55, 0.55, 0.012, 0, 1.75, 0.012, `metal`, B.gold, { rx: z / 2, y: 1.85, seg: 40 });
  }
  function rf(e) {
    e.as(`lounge`, () => {
      for (let t of [-1, 1])
        e.group(t * 0.72, 0, 0, t * -0.35, () => {
          du(e, 0.6, 0.6, 0.3, B.black, 0.016),
            e.box(0.68, 0.1, 0.66, 0, 0.28, 0, `matte`, B.ivory, { r: 0.04 }),
            e.box(0.68, 0.46, 0.1, 0, 0.34, -0.29, `matte`, B.ivory, { r: 0.04, rx: -0.2 });
        });
      nd(e, 0.24, 0.42), rd(e, 0, 0.42, 0);
    });
  }
  function af(e, t, { sink: n, hob: r, upper: i = !0, col: a = B.cabinet, splash: o = 0.6 } = {}) {
    e.box(t, 0.1, 0.52, 0, 0, 0.27, `matte`, B.black, { lm: 0.4 }),
      e.box(t, 0.77, 0.58, 0, 0.1, 0.29, `satin`, a, { lm: 0.7, tag: `cabinet` });
    let s = Math.round(t / 0.6);
    for (let n = 0; n < s; n++) {
      let r = -t / 2 + (n + 0.5) * (t / s);
      e.box(t / s - 0.006, 0.74, 0.018, r, 0.115, 0.588, `satin`, a, { lm: 0.6, tag: `cabinet` }),
        e.box(t / s - 0.2, 0.012, 0.02, r, 0.79, 0.605, `metal`, B.gold, { chart: `point` });
    }
    if (
      (e.box(t, 0.035, 0.63, 0, 0.87, 0.315, `marble`, `#ffffff`, { tag: `counter` }),
      e.box(t, o, 0.014, 0, 0.905, 0.007, `marble`, `#ffffff`, { lm: 0.8, tag: `counter` }),
      r !== void 0 && e.box(0.62, 0.008, 0.5, r, 0.905, 0.31, `satin`, `#0c0d0f`),
      n !== void 0 &&
        (e.box(0.6, 0.006, 0.42, n, 0.904, 0.33, `metal`, `#6f7479`),
        e.cyl(0.013, 0.013, 0.3, n, 0.9, 0.09, `metal`, B.gold, { seg: 10 }),
        e.cyl(0.011, 0.011, 0.2, n, 1.09, 0.18, `metal`, B.gold, { rx: z / 2, seg: 10 })),
      i)
    ) {
      e.box(t, 0.72, 0.34, 0, 1.52, 0.17, `wood`, B.walnut, { lm: 0.6, tag: `cabinet` });
      for (let n = 0; n < s; n++)
        e.box(t / s - 0.006, 0.71, 0.016, -t / 2 + (n + 0.5) * (t / s), 1.525, 0.346, `wood`, B.walnut, {
          lm: 0.6,
          tag: `cabinet`,
        });
      e.box(t - 0.1, 0.008, 0.02, 0, 1.51, 0.25, `glow`, `#ffd9a3`, { chart: `point` });
      for (let n = 0; n < t / 0.6; n++)
        e.light({ x: -t / 2 + 0.3 + n * 0.6, y: 1.48, z: 0.25, w: 0.35, r: 0.03, down: !0 });
    }
  }
  function of(e, t, n, r = B.cabinet) {
    if (
      (e.box(t, 2.4, 0.62, 0, 0, 0.31, `satin`, n === `fridge` ? `#b9bcc0` : r, {
        lm: 0.7,
        tag: n !== `fridge` && `cabinet`,
      }),
      n === `fridge`)
    ) {
      for (let n of [-1, 1])
        e.box(t / 2 - 0.005, 2.3, 0.02, (n * t) / 4, 0.08, 0.63, `metal`, `#c4c7cb`, { lm: 0.6 });
      for (let t of [-1, 1])
        e.box(0.014, 0.9, 0.03, t * 0.05, 0.85, 0.65, `metal`, B.black, { chart: `point` });
    } else
      for (let n of [0.75, 1.32])
        e.box(t - 0.02, 0.54, 0.02, 0, n, 0.63, `satin`, `#0e0f12`, { lm: 0.6 }),
          e.box(t - 0.14, 0.014, 0.03, 0, n + 0.47, 0.65, `metal`, B.gold, { chart: `point` });
  }
  function sf(e, t) {
    e.box(t - 0.1, 0.86, 0.72, 0, 0, 0, `satin`, B.cabinet, { lm: 0.8, tag: `cabinet` }),
      e.box(t, 0.04, 0.95, 0, 0.87, 0.06, `marble`, `#ffffff`, { tag: `counter` });
    for (let n of [-1, 1])
      e.box(0.04, 0.87, 0.95, n * (t / 2 - 0.02), 0, 0.06, `marble`, `#ffffff`, { tag: `counter` });
  }
  function cf(e) {
    du(e, 0.3, 0.3, 0.64, B.gold, 0.012),
      e.cyl(0.19, 0.19, 0.07, 0, 0.62, 0, `accent`, `#ffffff`, { seg: 20 });
  }
  function lf(e, t) {
    e.box(t, 0.42, 0.46, 0, 0.42, 0.23, `wood`, B.walnut, { lm: 0.7, tag: `vanity` }),
      e.box(t + 0.02, 0.03, 0.48, 0, 0.84, 0.24, `marble`, `#ffffff`),
      e.lathe(
        [
          [0.05, 0],
          [0.14, 0.02],
          [0.2, 0.12],
          [0.185, 0.12],
          [0.12, 0.03],
          [0, 0.02],
        ],
        0,
        0.87,
        0.26,
        `satin`,
        B.white,
        { seg: 24, tag: `basin` },
      ),
      e.cyl(0.011, 0.011, 0.26, 0, 0.87, 0.06, `metal`, B.gold, { seg: 8 }),
      e.cyl(0.009, 0.009, 0.13, 0, 1.06, 0.12, `metal`, B.gold, { rx: z / 2, seg: 8 }),
      e.box(t, 0.95, 0.02, 0, 1.18, 0.03, `mirror`, `#ffffff`, { chart: `point`, tag: `mirror` }),
      e.box(t + 0.04, 0.99, 0.012, 0, 1.16, 0.012, `glow`, `#ffe6c4`, { chart: `point`, tag: `mirrorLight` });
    for (let n of [-1, 0, 1]) e.light({ x: n * t * 0.45, y: 1.65, z: 0.14, w: 0.9, r: 0.08 });
  }
  function uf(e) {
    e.as(`toilet`, () => {
      e.box(0.56, 1.1, 0.14, 0, 0, 0.07, `marble`, `#ffffff`, { lm: 0.7, tag: `toiletWall` }),
        e.box(0.36, 0.3, 0.52, 0, 0.09, 0.4, `satin`, B.white, { r: 0.13, seg: 3 }),
        e.box(0.37, 0.04, 0.5, 0, 0.385, 0.4, `satin`, B.white, { r: 0.018 }),
        e.box(0.2, 0.13, 0.01, 0, 0.92, 0.145, `metal`, B.gold);
    });
  }
  function df(e, t) {
    e.box(t, 0.56, 0.8, 0, 0, 0, `satin`, B.white, { r: 0.12, seg: 3, tag: `basin` }),
      e.box(t - 0.2, 0.012, 0.6, 0, 0.552, 0, `satin`, `#a9c4c9`, { r: 0.005 }),
      e.cyl(0.013, 0.013, 0.75, t / 2 + 0.1, 0, 0.1, `metal`, B.gold, { seg: 8 }),
      e.cyl(0.011, 0.011, 0.22, t / 2 - 0.01, 0.74, 0.1, `metal`, B.gold, { rz: z / 2, seg: 8 });
  }
  function ep(e, t, n) {
    e.box(t, 0.02, n, t / 2, 0, n / 2, `marble`, `#dddddd`),
      e.box(0.24, 0.015, 0.24, t / 2, 2.15, n * 0.4, `metal`, B.gold),
      e.cyl(0.01, 0.01, n * 0.4, t / 2, 2.16, n * 0.2, `metal`, B.gold, { rx: z / 2, seg: 8 }),
      e.quads(
        [
          [
            [0, 0.02, n],
            [t * 0.62, 0.02, n],
            [t * 0.62, 2.1, n],
            [0, 2.1, n],
          ],
        ],
        `glass`,
        `#ffffff`,
        { chart: `point` },
      ),
      e.box(t * 0.62, 0.02, 0.02, t * 0.31, 2.1, n, `metal`, B.gold, { lm: 0.3 });
  }
  function tp(e, t) {
    e.box(t, 0.15, 0.82, 0, 0, 0.45, `matte`, B.red, { r: 0.05, seg: 2 }),
      e.box(t + 0.01, 0.02, 0.5, 0, 0.14, 0.47, `matte`, `#93322a`, { r: 0.008 });
    let n = Math.round(t / 0.72);
    for (let r = 0; r < n; r++)
      e.box(
        t / n - 0.03,
        0.42,
        0.2,
        -t / 2 + (r + 0.5) * (t / n),
        0.14,
        0.16,
        `matte`,
        r % 2 ? B.ochre : B.red,
        { r: 0.09, seg: 2, rx: -0.2 },
      );
  }
  let Y = Math.PI,
    np = [
      [-8.4, -7, 0.7, 2.4],
      [-5.4, -4, 0.7, 2.4],
      [-2.4, -1, 0.7, 2.4],
      [2.2, 4.2, 0.5, 2.5],
      [6.2, 8.2, 0.5, 2.5],
    ],
    rp = nu({
      id: `darulaman`,
      H: 3.08,
      start: `salon`,
      rooms: [
        {
          id: `salon`,
          apt: `a`,
          kind: `salon`,
          floor: `parquet`,
          rects: [[-7.7, 2.05, 2.28, 9.7]],
          eye: [1.6, 3],
          look: [-4.6, 6.2],
        },
        {
          id: `guest`,
          apt: `a`,
          kind: `guest`,
          floor: `parquet`,
          rects: [[2.42, 4.6, 7.7, 9.7]],
          eye: [2.9, 5.7],
          look: [6.4, 8.3],
        },
        {
          id: `kitchen`,
          apt: `a`,
          kind: `kitchen`,
          floor: `marble`,
          rects: [[2.42, 0.75, 7.7, 4.46]],
          eye: [2.95, 4],
          look: [6.2, 1.9],
        },
        {
          id: `master`,
          apt: `a`,
          kind: `master`,
          floor: `parquet`,
          rects: [[-7.7, -9.7, -2.3, -6.1]],
          eye: [-7.1, -6.95],
          look: [-3.4, -8.7],
        },
        {
          id: `bed`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[2.3, -9.7, 7.7, -6.1]],
          eye: [7.3, -7.15],
          look: [3.4, -8.6],
        },
        {
          id: `kids`,
          apt: `a`,
          kind: `kids`,
          floor: `parquet`,
          rects: [[4.24, -3.6, 7.7, 0.61]],
          eye: [4.7, -0.05],
          look: [7, -1.7],
        },
        {
          id: `study`,
          apt: `a`,
          kind: `study`,
          floor: `parquet`,
          rects: [[-7.7, -3.6, -4.24, 0.54]],
          eye: [-4.7, 0.05],
          look: [-6.6, -2.4],
        },
        {
          id: `dressing`,
          apt: `a`,
          kind: `dressing`,
          floor: `parquet`,
          rects: [[-2.16, -9.7, 2.16, -6.24]],
          eye: [-1.7, -6.7],
          look: [1, -8.8],
        },
        {
          id: `bath`,
          apt: `a`,
          kind: `bath`,
          floor: `marble`,
          rects: [[-7.7, -5.96, -4.24, -3.74]],
          eye: [-4.7, -4.2],
          look: [-6.9, -5],
        },
        {
          id: `bath2`,
          apt: `a`,
          kind: `bath`,
          floor: `marble`,
          rects: [[4.24, -5.96, 7.7, -3.74]],
          eye: [4.75, -4.5],
          look: [6.9, -5],
        },
        {
          id: `wc`,
          apt: `a`,
          kind: `wc`,
          floor: `marble`,
          rects: [[-7.7, 0.68, -4.24, 1.91]],
          eye: [-4.7, 1.3],
          look: [-7, 1.2],
        },
        {
          id: `foyer`,
          apt: `a`,
          kind: `foyer`,
          floor: `marble`,
          rects: [
            [-4.1, -0.86, 4.1, 0.61],
            [-4.1, 0.61, 2.28, 1.91],
          ],
          eye: [2.15, -0.5],
          look: [-2.2, 1],
        },
        {
          id: `hall-w`,
          apt: `a`,
          kind: `hall`,
          floor: `parquet`,
          rects: [[-4.1, -5.96, -2.74, -0.86]],
          eye: [-3.4, -1.2],
          look: [-3.4, -5],
        },
        {
          id: `hall-e`,
          apt: `a`,
          kind: `hall`,
          floor: `parquet`,
          rects: [[2.74, -5.96, 4.1, -0.86]],
          eye: [3.4, -1.2],
          look: [3.4, -5],
        },
        {
          id: `lobby`,
          apt: null,
          kind: `lobby`,
          floor: `marble`,
          rects: [[-2.48, -2.6, 2.48, -1.1]],
          eye: [1.8, -1.6],
          look: [-2, -2],
        },
        {
          id: `balcony`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[-2.4, 10, 2.4, 11.7]],
          eye: [-1.2, 11.1],
          look: [-26, 30],
        },
      ],
      walls: [
        R(1.98, -7.7, 2.35, 0.14, [[-1.25, 1.25, `glass`]]),
        L(2.35, 0.61, 9.7, 0.14, [
          [2.55, 4, `glass`],
          [5.6, 7.1, `open`],
        ]),
        R(4.53, 2.42, 7.7),
        R(0.68, 2.35, 7.7, 0.14, [[2.95, 3.8, `door`, `lo`, 1, 1.47]]),
        L(4.17, -6.03, 0.68, 0.14, [
          [-4.75, -4, `door`, `hi`, 1, 1.47],
          [-0.75, 0.05, `door`, `lo`, 1],
        ]),
        R(-3.67, 4.24, 7.7),
        R(-6.03, 2.23, 7.7, 0.14, [[3, 3.85, `door`, `hi`, -1]]),
        L(-4.17, -6.03, 1.98, 0.14, [
          [-1.2, -0.35, `door`, `hi`, -1],
          [0.95, 1.7, `door`, `lo`, 1],
        ]),
        R(0.61, -7.7, -4.24),
        R(-3.67, -7.7, -4.24),
        R(-6.03, -7.7, -2.23, 0.14, [
          [-5.3, -4.55, `door`, `lo`, 1],
          [-3.85, -3, `door`, `hi`, -1],
        ]),
        L(-2.23, -9.7, -6.1, 0.14, [[-7.1, -6.3, `door`, `lo`, 1]]),
        L(2.23, -9.7, -6.1),
        L(-2.61, -6.1, -0.86, 0.26),
        L(2.61, -6.1, -0.86, 0.26),
        R(-6.11, -2.48, 2.48, 0.26),
        R(-0.98, -2.74, 2.74, 0.24, [[-0.55, 0.55, `door`, `lo`, -1]]),
        R(-2.68, -2.48, 2.48, 0.16, [
          [-2.3, -1.15, `open`],
          [0.35, 1.2, `lift`],
          [1.5, 2.35, `lift`],
        ]),
        L(0.1, -5.98, -2.76, 0.16),
        L(1.35, -5.98, -2.76, 0.12),
      ],
      skins: [
        { dir: `z`, at: -7.7, a: -9.7, b: 9.7, side: 1, windows: np },
        { dir: `z`, at: 7.7, a: -9.7, b: 9.7, side: -1, windows: np },
        {
          dir: `x`,
          at: -9.7,
          a: -7.7,
          b: 7.7,
          side: 1,
          windows: [
            [-6, -4, 0.5, 2.4],
            [-1, 1, 0.7, 2.3],
            [4, 6, 0.5, 2.4],
          ],
        },
        {
          dir: `x`,
          at: 9.7,
          a: -7.7,
          b: 7.7,
          side: -1,
          windows: [
            [-6.6, -3.9, 0.4, 2.5],
            [-1.9, 1.9, 0.05, 2.5],
            [3.9, 6.6, 0.4, 2.5],
          ],
        },
      ],
      columns: [
        [-7.45, -9.45],
        [7.45, -9.45],
        [-7.45, 1.66],
        [-2.6, 1.5],
        [2.6, 1.5],
        [7.45, 1],
        [-7.45, 9.45],
        [-2.6, 8.2],
        [2.6, 8.2],
        [7.45, 9.45],
      ],
      columnSize: 0.5,
      eaves: [[-2.5, 3.1, 10, 2.5, 3.4, 11.9]],
      voids: [
        [-2.48, -5.98, 0.02, -2.76],
        [0.18, -5.98, 1.29, -2.76],
        [1.41, -5.98, 2.48, -2.76],
      ],
      outside: [
        [0, 9.85, `salon`, `balcony`],
        [-3.42, -0.86, `hall-w`, `foyer`],
        [3.42, -0.86, `hall-e`, `foyer`],
      ],
      shell: [
        [-8, -10, -7.7, 10],
        [7.7, -10, 8, 10],
        [-7.7, -10, 7.7, -9.7],
        [-7.7, 9.7, 7.7, 10],
      ],
    });
  function ip(e, t) {
    e.group(0, t, 0, 0, () => {
      for (let t = 0; t < 16; t++) {
        let n = t * 2.4,
          r = 0.05 + 0.13 * Math.sqrt(t / 16);
        e.ball(
          0.055,
          Math.cos(n) * r,
          0.16 - r * 0.5 + (t % 3) * 0.02,
          Math.sin(n) * r,
          `matte`,
          t % 3 ? `#f3ece2` : `#d98c7a`,
          { seg: 8 },
        );
      }
    });
  }
  let ap = new A();
  function op(e, t, n, r, i, a) {
    let o = (2 * Math.PI * i) / 4,
      s = Math.max(a - 2 * i, 0),
      c = Math.PI / 4;
    ap.copy(t), (ap[r] = 0), ap.normalize();
    let l = (0.5 * o) / (o + s),
      u = 1 - ap.angleTo(e) / c;
    return Math.sign(ap[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
  }
  var sp = class e extends os {
    constructor(e = 1, t = 1, n = 1, r = 2, i = 0.1) {
      let a = r * 2 + 1;
      if (
        ((i = Math.min(e / 2, t / 2, n / 2, i)),
        super(1, 1, 1, a, a, a),
        (this.type = `RoundedBoxGeometry`),
        (this.parameters = { width: e, height: t, depth: n, segments: r, radius: i }),
        a === 1)
      )
        return;
      let o = this.toNonIndexed();
      (this.index = null),
        (this.attributes.position = o.attributes.position),
        (this.attributes.normal = o.attributes.normal),
        (this.attributes.uv = o.attributes.uv);
      let s = new A(),
        c = new A(),
        l = new A(e, t, n).divideScalar(2).subScalar(i),
        u = this.attributes.position.array,
        d = this.attributes.normal.array,
        f = this.attributes.uv.array,
        p = u.length / 6,
        m = new A(),
        h = 0.5 / a;
      for (let r = 0, a = 0; r < u.length; r += 3, a += 2)
        switch (
          (s.fromArray(u, r),
          c.copy(s),
          (c.x -= Math.sign(c.x) * h),
          (c.y -= Math.sign(c.y) * h),
          (c.z -= Math.sign(c.z) * h),
          c.normalize(),
          (u[r + 0] = l.x * Math.sign(s.x) + c.x * i),
          (u[r + 1] = l.y * Math.sign(s.y) + c.y * i),
          (u[r + 2] = l.z * Math.sign(s.z) + c.z * i),
          (d[r + 0] = c.x),
          (d[r + 1] = c.y),
          (d[r + 2] = c.z),
          Math.floor(r / p))
        ) {
          case 0:
            m.set(1, 0, 0), (f[a + 0] = op(m, c, `z`, `y`, i, n)), (f[a + 1] = 1 - op(m, c, `y`, `z`, i, t));
            break;
          case 1:
            m.set(-1, 0, 0),
              (f[a + 0] = 1 - op(m, c, `z`, `y`, i, n)),
              (f[a + 1] = 1 - op(m, c, `y`, `z`, i, t));
            break;
          case 2:
            m.set(0, 1, 0), (f[a + 0] = 1 - op(m, c, `x`, `z`, i, e)), (f[a + 1] = op(m, c, `z`, `x`, i, n));
            break;
          case 3:
            m.set(0, -1, 0),
              (f[a + 0] = 1 - op(m, c, `x`, `z`, i, e)),
              (f[a + 1] = 1 - op(m, c, `z`, `x`, i, n));
            break;
          case 4:
            m.set(0, 0, 1),
              (f[a + 0] = 1 - op(m, c, `x`, `y`, i, e)),
              (f[a + 1] = 1 - op(m, c, `y`, `x`, i, t));
            break;
          case 5:
            m.set(0, 0, -1), (f[a + 0] = op(m, c, `x`, `y`, i, e)), (f[a + 1] = 1 - op(m, c, `y`, `x`, i, t));
        }
    }
    static fromJSON(t) {
      return new e(t.width, t.height, t.depth, t.segments, t.radius);
    }
  };
  let cp = [
    [``, `باشد`],
    [`no`, `نباشد`],
  ];
  Object.fromEntries(
    [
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
          { key: `mirrorLight`, fa: `چراغ دور آیینه`, options: cp },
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
          { key: `lounge`, fa: `چوکی و میز`, options: cp },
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
          { key: `chandelier`, fa: `چلچراغ`, options: cp },
          { key: `spots`, fa: `چراغ‌های خرد سقف`, options: cp },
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
          { key: `curtain`, fa: `پرده`, options: cp },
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
          { key: `plant`, fa: `گلدان‌ها`, options: cp },
        ],
      },
      {
        id: `metal`,
        fa: `دستگیره و نل`,
        icon: `key`,
        fields: [{ key: `metalColor`, fa: `رنگ فلز`, color: `#c9985a` }],
      },
    ]
      .flatMap((e) => e.fields)
      .map((e) => [e.key, e]),
  );
  let lp = Object.keys({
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
    }),
    up = new ct(),
    dp = new ne(),
    em = new on(),
    tm = new A(),
    nm = new A(1, 1, 1);
  var rm = class {
    parts = [];
    lights = [];
    at = new ct();
    constructor(e) {
      this.H = e;
    }
    group(e, t, n, r, i) {
      let a = this.at.clone();
      this.at.multiply(up.compose(tm.set(e, t, n), dp.setFromEuler(em.set(0, r, 0)), nm)),
        i(),
        this.at.copy(a);
    }
    as(e, t) {
      let n = this.tag;
      (this.tag = e), t(), (this.tag = n);
    }
    add(
      e,
      t,
      n,
      {
        x: r = 0,
        y: i = 0,
        z: a = 0,
        rx: o = 0,
        ry: s = 0,
        rz: c = 0,
        chart: l = `box`,
        lm: u = 1,
        layer: d = ``,
        tag: f,
        room: p,
      } = {},
    ) {
      let m = this.at
        .clone()
        .multiply(new ct().compose(tm.set(r, i, a), dp.setFromEuler(em.set(o, s, c)), nm));
      this.parts.push({
        geo: e,
        m,
        mat: t,
        color: new oi(n),
        chart: l,
        lm: u,
        layer: d,
        tag: f || this.tag,
        room: p,
      });
    }
    box(e, t, n, r, i, a, o, s, c = {}) {
      let { r: l = 0, seg: u = 1, ...d } = c,
        f = l ? new sp(e, t, n, u, Math.min(l, e / 2.01, t / 2.01, n / 2.01)) : new os(e, t, n);
      this.add(f, o, s, {
        x: r,
        y: i + t / 2,
        z: a,
        chart: Math.max(e, t, n) < 0.16 ? `point` : `box`,
        ...d,
      });
    }
    cyl(e, t, n, r, i, a, o, s, c = {}) {
      let { seg: l = 16, ...u } = c;
      this.add(new ss(t, e, n, l), o, s, {
        x: r,
        y: i + n / 2,
        z: a,
        chart: Math.max(e, t, n) < 0.14 ? `point` : `box`,
        ...u,
      });
    }
    ball(e, t, n, r, i, a, o = {}) {
      let { sy: s = 1, seg: c = 12, ...l } = o,
        u = new us(e, c, Math.ceil(c * 0.7));
      u.scale(1, s, 1), this.add(u, i, a, { x: t, y: n, z: r, chart: `point`, ...l });
    }
    lathe(e, t, n, r, i, a, o = {}) {
      this.add(
        new cs(
          e.map(([e, t]) => new k(e, t)),
          o.seg ?? 14,
        ),
        i,
        a,
        { x: t, y: n, z: r, chart: `point`, ...o },
      );
    }
    quads(e, t, n, r) {
      let i = [],
        a = [];
      e.forEach((e, t) => {
        e.forEach((e) => i.push(...e)), a.push(t * 4, t * 4 + 1, t * 4 + 2, t * 4, t * 4 + 2, t * 4 + 3);
      });
      let o = new as();
      o.setAttribute(`position`, new P(i, 3)), o.setIndex(a), o.computeVertexNormals(), this.add(o, t, n, r);
    }
    light(e) {
      let t = new A(e.x, e.y, e.z).applyMatrix4(this.at),
        n = new A(e.x2 ?? e.x, e.y, e.z2 ?? e.z).applyMatrix4(this.at);
      this.lights.push({
        a: t.toArray(),
        b: n.toArray(),
        line: e.x2 !== void 0,
        c: new oi(e.c ?? `#ffd9ac`).toArray(),
        w: e.w,
        r: e.r,
        down: !!e.down,
      });
    }
    layout({ size: e, density: t }) {
      let n = [],
        r = new A(),
        i = new A(),
        a = new A(),
        o = new A();
      for (let e of this.parts) {
        let s = e.geo.attributes.position,
          c = e.geo.index,
          l = c ? c.count : s.count,
          u = (e) => (c ? c.getX(e) : e),
          d = /* @__PURE__ */ new Map();
        for (let t = 0; t < l; t += 3) {
          let n = u(t),
            c = u(t + 1),
            l = u(t + 2),
            f = 4;
          if (e.chart === `box`) {
            if (
              (r.fromBufferAttribute(s, n),
              i.fromBufferAttribute(s, c),
              a.fromBufferAttribute(s, l),
              o.crossVectors(i.sub(r), a.sub(r)),
              o.lengthSq() < 1e-14)
            )
              continue;
            let e = Math.abs(o.x) + 1e-6,
              t = Math.abs(o.y),
              u = Math.abs(o.z) + 2e-6;
            f = t >= e && t >= u ? (o.y > 0 ? 2 : 3) : e > u ? (o.x > 0 ? 0 : 1) : o.z > 0 ? 4 : 5;
          } else e.chart === `point` && (f = 6);
          d.has(f) || d.set(f, []), d.get(f).push(n, c, l);
        }
        for (let [r, i] of d) {
          let a = { part: e, key: r, tris: i, u0: 1e9, v0: 1e9, w: 3, h: 3 };
          if (r !== 6) {
            let n = -1e9,
              o = -1e9;
            for (let e of i) {
              let [t, i] = im(s, e, r);
              (a.u0 = Math.min(a.u0, t)),
                (a.v0 = Math.min(a.v0, i)),
                (n = Math.max(n, t)),
                (o = Math.max(o, i));
            }
            (a.d = t * e.lm),
              (a.w = Math.ceil((n - a.u0) * a.d) + 1),
              (a.h = Math.ceil((o - a.v0) * a.d) + 1);
          }
          n.push(a);
        }
      }
      let s = n.map((e, t) => t).sort((e, t) => n[t].h - n[e].h || n[t].w - n[e].w || e - t),
        c = [[0, 0, e]],
        l = 0;
      for (let t of s) {
        let r = n[t],
          i = r.w + 4,
          a = r.h + 4,
          o = null;
        for (let t = 0; t < c.length && c[t][0] + i <= e; t++) {
          let e = 0,
            n = t;
          for (let t = i; t > 0; n++) (e = Math.max(e, c[n][1])), (t -= c[n][2]);
          (!o || e < o.y) && (o = { y: e, s: t, t: n });
        }
        let { y: s, s: u, t: d } = o,
          f = c[u][0],
          p = c[d - 1],
          m = p[0] + p[2] - (f + i);
        c.splice(u, d - u, [f, s + a, i], ...(m > 0 ? [[f + i, p[1], m]] : [])),
          (r.x = f + 2),
          (r.y = s + 2),
          (l = Math.max(l, s + a));
      }
      return { charts: n, used: l, size: e };
    }
    emit({ charts: e, used: t, size: n }, r) {
      let i = {},
        a = new ae(),
        o = new A(),
        s = new A(),
        c = /* @__PURE__ */ new Map(),
        l = (e) => (c.has(e) || c.set(e, r?.(e) || {}), c.get(e)),
        u = e
          .filter((e) => e.key === 6)
          .map(
            ({ part: e, x: t, y: n }) => (
              e.geo.computeBoundingBox(),
              { x: t, y: n, at: e.geo.boundingBox.getCenter(o).applyMatrix4(e.m).toArray() }
            ),
          );
      for (let t of e) {
        let { part: e, key: r } = t,
          { hide: c, mat: u = e.mat, color: d = e.color, geo: f = e.geo, uv: p, more: m } = l(e);
        if (c) continue;
        let h = f.attributes.position,
          g = f.attributes.normal,
          _ = f.attributes.uv,
          v = e.layer ? `${u}/${e.layer}` : u,
          y = (e) => (i[e] ??= { pos: [], nrm: [], uv: [], uv1: [], col: [], idx: [], tag: [] }),
          b = y(v),
          x = lp.indexOf(e.tag) + 1;
        a.getNormalMatrix(e.m);
        let S = /* @__PURE__ */ new Map();
        for (let i of f === e.geo ? t.tris : f.index.array) {
          let c = S.get(i);
          if (c === void 0) {
            (c = b.pos.length / 3),
              S.set(i, c),
              o.fromBufferAttribute(h, i).applyMatrix4(e.m),
              s.fromBufferAttribute(g, i).applyMatrix3(a).normalize(),
              b.pos.push(o.x, o.y, o.z),
              b.nrm.push(s.x, s.y, s.z);
            let l = r === 6 ? 0.78 + s.y * 0.3 : 1;
            b.col.push(d.r * l, d.g * l, d.b * l), b.tag.push(x);
            let [u, m] = im(h, i, r === 6 ? 4 : r);
            p
              ? b.uv.push(...p(h, i))
              : f.userData.uv && _
                ? b.uv.push(_.getX(i), _.getY(i))
                : b.uv.push(u, m),
              b.uv1.push(
                r === 6 ? (t.x + 1.5) / n : (t.x + 0.5 + (u - t.u0) * t.d) / n,
                r === 6 ? (t.y + 1.5) / n : (t.y + 0.5 + (m - t.v0) * t.d) / n,
              );
          }
          b.idx.push(c);
        }
        if (r === 3)
          for (let [r, i, a, o, s, c, l] of m ?? []) {
            let u = y(`${c}/${e.layer}`),
              d = this.H + 0.01;
            for (let [e, c, f, ...p] of [
              [0, -1, 0, r, s, i, a, s, i, a, s, o, r, s, o],
              [0, 0, 1, r, s, o, a, s, o, a, d, o, r, d, o],
              [0, 0, -1, a, s, i, r, s, i, r, d, i, a, d, i],
              [1, 0, 0, a, s, o, a, s, i, a, d, i, a, d, o],
              [-1, 0, 0, r, s, i, r, s, o, r, d, o, r, d, i],
            ]) {
              let s = u.pos.length / 3,
                d = c ? 1 : 0.72;
              for (let s = 0; s < 12; s += 3) {
                let [m, h, g] = p.slice(s, s + 3);
                u.pos.push(m, h, g),
                  u.nrm.push(e, c, f),
                  u.col.push(l.r * d, l.g * d, l.b * d),
                  u.tag.push(x),
                  u.uv.push(a - r > o - i ? g + h : m + h, a - r > o - i ? m : g),
                  u.uv1.push((t.x + 0.5 + (m - t.u0) * t.d) / n, (t.y + 0.5 + (g - t.v0) * t.d) / n);
              }
              u.idx.push(s, s + 1, s + 2, s, s + 2, s + 3);
            }
          }
      }
      return { groups: i, probes: u, used: t };
    }
  };
  function im(e, t, n) {
    return n < 2 ? [e.getZ(t), e.getY(t)] : n < 4 ? [e.getX(t), e.getZ(t)] : [e.getX(t), e.getY(t)];
  }
  let am = (e) => e && new oi(e),
    om = new oi(`#ffffff`),
    sm = new oi(B.gold),
    cm = new oi(B.walnut),
    lm = new oi(B.white);
  function um(e, t) {
    t.computeBoundingBox();
    let { min: n, max: r } = t.boundingBox,
      i = r.x - n.x,
      a = r.z - n.z,
      [o, s, c, l] = au[i / a > 2.4 || a / i > 2.4 ? `runner` : e],
      u = (c - o) / (l - s) > 1 == i > a;
    return (e, t) => {
      let r = (e.getX(t) - n.x) / i,
        d = (e.getZ(t) - n.z) / a,
        [f, p] = u ? [r, d] : [d, 1 - r];
      return [o + (c - o) * f, s + (l - s) * p];
    };
  }
  function dm(e, t, n, r) {
    let i = [],
      a = (e, t, n) => {
        let r = Math.max(1, Math.round((t - e) / n));
        return Array.from({ length: r - 1 }, (n, i) => e + ((i + 1) * (t - e)) / r);
      };
    for (let [o, s, c, l] of e.rects)
      if (!(c - o < 0.6 || l - s < 0.6)) {
        if (n === `beams`) {
          let e = c - o < l - s;
          for (let n of e ? a(s, l, 0.95) : a(o, c, 0.95))
            i.push(
              e
                ? [o, n - 0.065, c, n + 0.065, t - 0.15, `wood`, cm]
                : [n - 0.065, s, n + 0.065, l, t - 0.15, `wood`, cm],
            );
        } else {
          for (let e of a(o, c, 1.15)) i.push([e - 0.07, s, e + 0.07, l, t - 0.09, `matte`, r]);
          for (let e of a(s, l, 1.15)) i.push([o, e - 0.07, c, e + 0.07, t - 0.088, `matte`, r]);
        }
      }
    return i;
  }
  function eh(e, t) {
    let n = Object.fromEntries(
        Object.entries(e)
          .filter(([e]) => /Color$|^(toiletWall|bathFloor)$/.test(e))
          .map(([e, t]) => [e, am(t)]),
      ),
      r = n.ceilingColor ?? new oi(B.ceil),
      i = {
        rug: (t) =>
          e.rug === `none`
            ? { hide: !0 }
            : e.rug === `plain`
              ? { mat: `matte`, color: n.rugColor ?? am(`#8a4b3a`) }
              : e.rug && { mat: `print`, color: om, uv: um(e.rug, t.geo) },
        door: () => n.doorColor && { mat: `satin`, color: n.doorColor },
        casing: () => n.casingColor && { mat: `satin`, color: n.casingColor },
        tile: () => n.tileColor && { color: n.tileColor },
        bathFloor: () => n.bathFloor && { color: n.bathFloor },
        vanity: () => n.vanityColor && { mat: `satin`, color: n.vanityColor },
        basin: () => n.tubColor && { color: n.tubColor },
        toilet: (e) => n.toiletColor && e.color.equals(lm) && { color: n.toiletColor },
        toiletWall: () => n.toiletWall && { color: n.toiletWall },
        mirror: (t) => (e.mirror === `none` ? { hide: !0 } : e.mirror === `round` && { geo: th(t.geo, 1) }),
        mirrorLight: (t) =>
          e.mirrorLight === `no` || e.mirror === `none`
            ? { hide: !0 }
            : e.mirror === `round` && { geo: th(t.geo, 1.06) },
        lounge: () => e.lounge === `no` && { hide: !0 },
        chandelier: () => e.chandelier === `no` && { hide: !0 },
        spot: () => e.spots === `no` && { hide: !0 },
        cove: () => (e.ceiling ? { hide: !0 } : n.ceilingColor && { color: n.ceilingColor }),
        ceiling: (i) =>
          !i.room.floor ||
          [`bath`, `wc`, `lobby`].includes(i.room.kind) ||
          ![`wood`, `beams`, `coffer`].includes(e.ceiling)
            ? n.ceilingColor && { color: n.ceilingColor }
            : e.ceiling === `wood`
              ? { mat: `wood`, color: cm }
              : { color: r, more: dm(i.room, t, e.ceiling, r) },
        wall: () => n.wallColor && { color: n.wallColor },
        floor: () => (e.floor || n.floorColor) && { mat: e.floor || a, color: n.floorColor ?? om },
        curtain: () => (e.curtain === `no` ? { hide: !0 } : n.curtainColor && { color: n.curtainColor }),
        cabinet: () => n.cabinetColor && { mat: `satin`, color: n.cabinetColor },
        counter: () => n.counterColor && { color: n.counterColor },
        sofa: (e) => n.sofaColor && e.mat === `matte` && { color: n.sofaColor },
        plant: () => e.plant === `no` && { hide: !0 },
      },
      a = `parquet`;
    return (e) =>
      i[e.tag]?.(e) ||
      (n.metalColor && e.mat === `metal` && e.color.equals(sm) && { color: n.metalColor }) ||
      null;
  }
  function th(e, t) {
    e.computeBoundingBox();
    let { min: n, max: r } = e.boundingBox,
      i = Math.min((r.x - n.x) / 2 + 0.08, 0.42) * t;
    return new ss(i, i, r.z - n.z, 48).rotateX(Math.PI / 2);
  }
  let X = Math.PI,
    Z = 1.47,
    nh = ([e, t, n, r]) => [e, -r, n, -t],
    rh = (e, t = nh) => [...e, ...e.map(t)],
    ih = nu({
      id: `plaza`,
      H: 2.98,
      start: `a-salon`,
      rooms: [
        {
          id: `a-salon`,
          apt: `a`,
          kind: `salon`,
          floor: `parquet`,
          rects: [[-6.92, 5.57, -1.92, 12.07]],
          eye: [-2.3, 6.15],
          look: [-5.6, 10.6],
        },
        {
          id: `a-kitchen`,
          apt: `a`,
          kind: `kitchen`,
          floor: `marble`,
          rects: [[-5.93, 2.65, -2.57, 5.4]],
          eye: [-3, 5],
          look: [-5.2, 3.1],
        },
        {
          id: `a-bed`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[-1.75, 7.07, 1.75, 12.07]],
          eye: [-1.25, 11.5],
          look: [1, 8.4],
        },
        {
          id: `a-bed2`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [
            [1.915, 7.29, 6.915, 10.74],
            [1.915, 5.4, 3.05, 7.29],
          ],
          eye: [2.4, 7.65],
          look: [5.6, 9.7],
        },
        {
          id: `a-guest`,
          apt: `a`,
          kind: `guestbed`,
          floor: `parquet`,
          rects: [[1.915, 1.93, 6.915, 5.23]],
          eye: [2.75, 4.75],
          look: [5.2, 2.9],
        },
        {
          id: `a-bath`,
          apt: `a`,
          kind: `bath`,
          floor: `marble`,
          rects: [
            [-2.43, 2.63, -0.41, 4.95],
            [-2.43, 1.78, -0.9, 2.63],
          ],
          eye: [-1.95, 4.5],
          look: [-1.1, 2.6],
        },
        {
          id: `a-bath2`,
          apt: `a`,
          kind: `bath`,
          floor: `marble`,
          rects: [[3.2, 5.4, 4.85, 7.13]],
          eye: [3.42, 5.75],
          look: [4.4, 6.8],
        },
        {
          id: `a-wc`,
          apt: `a`,
          kind: `wc`,
          floor: `marble`,
          rects: [[5.27, 5.4, 6.915, 7.13]],
          eye: [6.6, 5.7],
          look: [5.8, 6.9],
        },
        {
          id: `a-hall`,
          apt: `a`,
          kind: `hall`,
          floor: `marble`,
          rects: [
            [-1.75, 5.57, 1.75, 6.9],
            [-2.43, 5.1, 1.75, 5.57],
            [0.16, 2.63, 1.75, 5.1],
          ],
          eye: [1.35, 5.5],
          look: [-4, 7.8],
        },
        {
          id: `a-balcony`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[1.98, 10.96, 7.7, 12.62]],
          eye: [5.3, 11.85],
          look: [16, 40],
        },
        {
          id: `a-balcony2`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[-7.84, 1.97, -6.17, 5.38]],
          eye: [-6.6, 4.5],
          look: [-40, 14],
        },
        {
          id: `b-salon`,
          apt: `b`,
          kind: `salon`,
          floor: `parquet`,
          rects: [[-6.92, -12.07, -1.92, -5.57]],
          eye: [-2.3, -6.15],
          look: [-5.6, -10.6],
        },
        {
          id: `b-kitchen`,
          apt: `b`,
          kind: `kitchen`,
          floor: `marble`,
          rects: [[-5.93, -5.4, -2.57, -2.65]],
          eye: [-3, -5],
          look: [-5.2, -3.1],
        },
        {
          id: `b-bed`,
          apt: `b`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[-1.75, -12.07, 1.75, -7.07]],
          eye: [-1.25, -11.5],
          look: [1, -8.4],
        },
        {
          id: `b-master`,
          apt: `b`,
          kind: `master`,
          floor: `parquet`,
          rects: [
            [1.915, -10.74, 6.915, -7.29],
            [1.915, -7.29, 3.05, -5.6],
          ],
          eye: [2.4, -7.65],
          look: [5.6, -9.7],
        },
        {
          id: `b-guest`,
          apt: `b`,
          kind: `guestbed`,
          floor: `parquet`,
          rects: [[1.915, -5.43, 6.915, -1.93]],
          eye: [2.8, -4.6],
          look: [5.2, -2.9],
        },
        {
          id: `b-bath`,
          apt: `b`,
          kind: `bath`,
          floor: `marble`,
          rects: [
            [-2.43, -4.95, -0.41, -2.63],
            [-2.43, -2.63, -0.9, -1.78],
          ],
          eye: [-0.8, -4.5],
          look: [-1.9, -2.7],
        },
        {
          id: `b-bath2`,
          apt: `b`,
          kind: `bath`,
          floor: `marble`,
          rects: [[3.2, -7.13, 4.85, -5.6]],
          eye: [3.42, -5.85],
          look: [4.4, -6.8],
        },
        {
          id: `b-wc`,
          apt: `b`,
          kind: `wc`,
          floor: `marble`,
          rects: [[5.27, -7.13, 6.915, -5.6]],
          eye: [6.6, -5.85],
          look: [5.8, -6.9],
        },
        {
          id: `b-hall`,
          apt: `b`,
          kind: `hall`,
          floor: `marble`,
          rects: [
            [-1.75, -6.9, 1.75, -5.57],
            [-2.43, -5.57, 1.75, -5.1],
            [-0.25, -5.1, 1.75, -2.63],
          ],
          eye: [1.35, -5.5],
          look: [-4, -7.8],
        },
        {
          id: `b-balcony`,
          apt: `b`,
          kind: `balcony`,
          open: !0,
          rects: [[1.98, -12.62, 7.7, -10.96]],
          eye: [5.3, -11.85],
          look: [16, -40],
        },
        {
          id: `b-balcony2`,
          apt: `b`,
          kind: `balcony`,
          open: !0,
          rects: [[-7.84, -5.38, -6.17, -1.97]],
          eye: [-6.6, -4.5],
          look: [-40, -14],
        },
        {
          id: `lobby`,
          apt: null,
          kind: `lobby`,
          floor: `marble`,
          rects: [
            [-0.75, -2.45, 1.75, 2.45],
            [1.75, -1.75, 1.915, 1.75],
          ],
          eye: [-0.3, 1.6],
          look: [2.4, -0.5],
        },
      ],
      walls: [
        R(5.485, -6.92, -2.43, 0.17, [[-3.57, -2.66, `door`, `hi`, -1, Z]]),
        L(-2.5, 2.45, 5.57),
        L(-1.835, 5.57, 12.07, 0.17, [[5.57, 6.88, `open`]]),
        R(5.025, -2.43, 0.16, 0.15, [[-2.3, -1.47, `door`, `lo`, -1, Z]]),
        L(-0.125, 2.54, 5.1, 0.57),
        R(6.985, -1.75, 1.75, 0.17, [[-1.68, -0.81, `door`, `lo`, 1, Z]]),
        L(1.8325, 1.75, 12.07, 0.165, [
          [4.25, 5.15, `door`, `hi`, 1, Z],
          [5.62, 6.58, `door`, `lo`, 1, Z],
        ]),
        R(5.315, 1.915, 6.915, 0.17, [[6.09, 6.88, `door`, `hi`, 1, Z]]),
        L(3.125, 5.4, 7.29, 0.15, [[5.45, 6.27, `door`, `lo`, 1, Z]]),
        R(7.21, 3.05, 6.915, 0.16),
        L(5.06, 5.4, 7.13, 0.42),
        R(2.54, -0.9, 1.75, 0.18, [[0.25, 1.11, `door`, `lo`, 1, Z]]),
        R(-5.485, -6.92, -2.43, 0.17, [[-3.57, -2.66, `door`, `hi`, 1, Z]]),
        L(-2.5, -5.57, -2.45),
        L(-1.835, -12.07, -5.57, 0.17, [[-6.88, -5.57, `open`]]),
        R(-5.025, -2.43, -0.25, 0.15, [[-1.37, -0.49, `door`, `hi`, 1, Z]]),
        L(-0.33, -5.1, -2.54, 0.16),
        R(-6.985, -1.75, 1.75, 0.17, [[-1.68, -0.78, `door`, `lo`, -1, Z]]),
        L(1.8325, -12.07, -1.75, 0.165, [
          [-6.58, -5.66, `door`, `hi`, 1, Z],
          [-3.75, -2.87, `door`, `hi`, 1],
        ]),
        R(-5.515, 1.915, 6.915, 0.17, [[6.09, 6.88, `door`, `hi`, -1, Z]]),
        L(3.125, -7.29, -5.6, 0.15, [[-6.44, -5.66, `door`, `hi`, 1, Z]]),
        R(-7.21, 3.05, 6.915, 0.16),
        L(5.06, -7.13, -5.6, 0.42),
        R(-2.54, -0.9, 1.75, 0.18, [[-0.17, 0.7, `door`, `lo`, -1, Z]]),
        L(-0.825, -2.63, 2.63, 0.15, [[-0.5, 0.5, `lift`]]),
        R(1.44, -2.43, -0.9, 0.68),
        R(-1.44, -2.43, -0.9, 0.68),
        R(1.84, 1.75, 6.915, 0.18),
        R(-1.84, 1.75, 6.915, 0.18),
        R(0, 1.915, 5.08, 0.12),
      ],
      skins: [
        { dir: `z`, at: -6.92, a: 5.57, b: 12.07, side: 1, windows: [[6.85, 10.85, 1.7, 2.7]] },
        { dir: `z`, at: -6.92, a: -12.07, b: -5.57, side: 1, windows: [[-10.85, -6.85, 1.7, 2.7]] },
        {
          dir: `x`,
          at: 12.07,
          a: -6.92,
          b: 1.75,
          side: -1,
          windows: [
            [-6.1, -2.9, 0.2, 2.7],
            [-1.5, -0.3, 0.5, 2.7],
            [0.3, 1.5, 0.5, 2.7],
          ],
        },
        {
          dir: `x`,
          at: -12.07,
          a: -6.92,
          b: 1.75,
          side: 1,
          windows: [
            [-6.4, -2.42, 0.8, 2.7],
            [-1.54, 1.46, 0.8, 2.7],
          ],
        },
        { dir: `x`, at: 10.74, a: 1.915, b: 6.915, side: -1, windows: [[2.42, 6.15, 0, 2.68]] },
        { dir: `x`, at: -10.74, a: 1.915, b: 6.915, side: 1, windows: [[2.42, 6.15, 0, 2.68]] },
        {
          dir: `z`,
          at: 6.915,
          a: -10.74,
          b: 10.74,
          side: -1,
          windows: [
            [-10.27, -7.77, 1.7, 2.7],
            [-6.77, -5.77, 1.7, 2.7],
            [-4.92, -2.42, 1.7, 2.7],
            [-1.3, 1.3, 0.1, 2.8],
            [2.42, 4.92, 1.7, 2.7],
            [5.85, 6.85, 1.7, 2.7],
            [7.77, 10.27, 1.7, 2.7],
          ],
        },
        {
          dir: `z`,
          at: -5.93,
          a: 2.65,
          b: 5.4,
          side: 1,
          windows: [
            [3, 4.15, 0.8, 2.7],
            [4.25, 5.1, 0, 2.7],
          ],
        },
        {
          dir: `z`,
          at: -5.93,
          a: -5.4,
          b: -2.65,
          side: 1,
          windows: [
            [-5.1, -4.25, 0, 2.7],
            [-4.15, -3, 0.8, 2.7],
          ],
        },
        {
          dir: `x`,
          at: 2.65,
          a: -5.93,
          b: -2.57,
          side: 1,
          windows: [
            [-5.03, -4.03, 1.1, 2.7],
            [-3.88, -2.88, 1.1, 2.7],
          ],
        },
        {
          dir: `x`,
          at: -2.65,
          a: -5.93,
          b: -2.57,
          side: -1,
          windows: [
            [-5.03, -4.03, 1.1, 2.7],
            [-3.88, -2.88, 1.1, 2.7],
          ],
        },
        { dir: `z`, at: -2.43, a: 1.78, b: 2.45, side: 1, windows: [[1.85, 2.35, 1.1, 2.7]] },
        { dir: `z`, at: -2.43, a: -2.45, b: -1.78, side: 1, windows: [[-2.35, -1.85, 1.1, 2.7]] },
      ],
      grid: [-6.7, -2, 1.8, 6.7].flatMap((e) => [-11.8, -5.5, -2.6, 2.6, 5.5, 11.8].map((t) => [e, t])),
      columns: [],
      eaves: rh(
        [
          [1.5, 2.7, 10.92, 7.81, 3.2, 12.74],
          [7.1, 2.7, 8.44, 7.81, 3.2, 10.92],
          [-7.96, 2.78, 1.85, -6.1, 3.27, 5.86],
        ],
        ([e, t, n, r, i, a]) => [e, t, -a, r, i, -n],
      ),
      voids: [
        [-2.41, -1.1, -0.9, 1.1],
        [1.915, -1.75, 6.915, -0.06],
        [1.915, 0.06, 6.915, 1.75],
      ],
      outside: [
        [4.3, 10.86, `a-bed2`, `a-balcony`],
        [4.3, -10.86, `b-balcony`, `b-master`],
        [-6.03, 4.68, `a-balcony2`, `a-kitchen`, [1, 0]],
        [-6.03, -4.68, `b-balcony2`, `b-kitchen`, [1, 0]],
      ],
      shell: [
        [6.915, -10.96, 7.14, 10.96],
        [-2.65, -2.45, -2.43, 2.45],
        ...rh([
          [-7.14, 5.4, -6.92, 12.3],
          [-6.92, 12.07, 1.915, 12.3],
          [1.915, 10.74, 6.915, 10.96],
          [-6.92, 5.4, -5.93, 5.57],
          [-6.15, 2.43, -5.93, 5.4],
          [-5.93, 2.43, -2.43, 2.65],
        ]),
      ],
    }),
    ah = `#8f8578`,
    oh = `#a87a50`,
    sh = (e, t, n, r, i) =>
      e.box(t, 0.014, n, r, 0, i, `matte`, `#d8cebd`, { r: 0.006, lm: 1.1, tag: `rug` });
  function ch(e, t) {
    e.box(t, 0.34, 0.4, 0, 0.14, 0.2, `wood`, oh, { r: 0.012, lm: 0.7 }),
      e.box(t - 0.1, 0.14, 0.32, 0, 0, 0.17, `matte`, B.black, { lm: 0.4 }),
      e.box(1.24, 0.72, 0.03, 0, 0.62, 0.12, `satin`, `#08090b`, { lm: 0.4 }),
      e.box(0.4, 0.14, 0.12, 0, 0.48, 0.13, `satin`, `#08090b`, { chart: `point` });
  }
  let lh = (e) => {
      e.box(0.5, 0.5, 0.5, 0, 0, 0, `wood`, oh, { r: 0.012, lm: 0.7 }), lu(e, 0, 0.5, 0);
    },
    Q = Math.PI,
    uh = {
      0: [
        [-8.2, -5.4, 0, 2.6],
        [-4.8, -2.6, 0, 2.6],
        [-1.4, 0.4, 0, 2.4],
        [2.2, 4.6, 0.1, 2.5],
        [5.8, 8, 0.1, 2.5],
      ],
      1: [
        [-8.2, -5.2, 0, 2.5],
        [-4.2, -1.8, 0, 2.5],
        [-0.6, 1, 0, 2.5],
        [2.4, 4.4, 0, 2.5],
        [6, 8, 0, 2.5],
      ],
      2: [
        [-1.6, 0.8, 0.03, 2.5],
        [2.4, 4.4, 0.2, 2.5],
        [6, 8, 0.2, 2.5],
      ],
    },
    dh = (e) => ({
      id: `villa${e}`,
      H: 3.16,
      slab: e === 2 ? 0.36 : 0.3,
      columnSize: 0.42,
      eaves: [
        [[-9.8, 3.2, 6, 9.3, 3.5, 8.8]],
        [
          [-9.8, 3.2, 6, -1.3, 3.5, 8.8],
          [-1.3, 3.2, 6, 5.3, 3.5, 7.9],
        ],
        [[-9.8, 3.2, 7.6, -1.3, 3.5, 8.9]],
      ][e],
      columns: [
        [-8.4, -7.4],
        [8.4, -7.4],
        [-8.4, -1],
        [0, -1],
        [8.4, -1],
        [-8.4, 5.4],
        [8.4, 5.4],
      ],
      skins: [
        {
          dir: `z`,
          at: -8.7,
          a: -7.7,
          b: e === 2 ? 7.3 : 5.7,
          side: 1,
          windows: [
            [-7, -5.6, 0.5, 2.5],
            [-3, -2, 0.9, 2.3],
            [0.5, 1.5, 0.9, 2.3],
            [3.8, 4.8, 0.3, 2.5],
          ],
        },
        {
          dir: `z`,
          at: 8.7,
          a: -7.7,
          b: 5.7,
          side: -1,
          windows: [
            [-6.6, -5, 0.5, 2.5],
            [-2.7, -1.5, 0.7, 2.4],
            [2.6, 4.6, 0.2, 2.5],
          ],
        },
        {
          dir: `x`,
          at: -7.7,
          a: -8.7,
          b: 8.7,
          side: 1,
          windows: [
            [-7, -4, 0.2, 2.5],
            [-1, 1, 0.7, 2.4],
            [4, 7, 0.2, 2.5],
          ],
        },
        ...(e === 2
          ? [
              {
                dir: `x`,
                at: 7.3,
                a: -8.7,
                b: -2.5,
                side: -1,
                windows: [
                  [-8.4, -5.6, 0.25, 2.55],
                  [-5.3, -2.8, 0.25, 2.55],
                ],
              },
              { dir: `z`, at: -2.5, a: 5.7, b: 7.3, side: -1, windows: [] },
            ]
          : []),
        { dir: `x`, at: 5.7, a: e === 2 ? -2.5 : -8.7, b: 8.7, side: -1, windows: uh[e] },
      ],
      shell: [
        [-9, -8, -8.7, e === 2 ? 7.6 : 6],
        [8.7, -8, 9, 6],
        [-8.7, -8, 8.7, -7.7],
        ...(e === 2
          ? [
              [-8.7, 7.3, -2.2, 7.6],
              [-2.5, 5.7, -2.2, 7.3],
              [-2.2, 5.7, 8.7, 6],
            ]
          : [[-8.7, 5.7, 8.7, 6]]),
      ],
    }),
    eg = [
      {
        id: `hall`,
        apt: `a`,
        kind: `hall`,
        floor: `marble`,
        rects: [[-1.93, -6.13, 1.43, 5.7]],
        eye: [0.9, 4.9],
        look: [-0.7, -2],
      },
      {
        id: `wc`,
        apt: `a`,
        kind: `wc`,
        floor: `marble`,
        rects: [[-1.93, -7.7, 1.43, -6.27]],
        eye: [0.6, -6.6],
        look: [-1.4, -7.1],
      },
      {
        id: `bath`,
        apt: `a`,
        kind: `bath`,
        floor: `marble`,
        rects: [[5.5, -3.26, 8.7, -0.34]],
        eye: [5.9, -0.8],
        look: [8, -2.4],
      },
      {
        id: `store`,
        apt: `a`,
        kind: `store`,
        floor: `marble`,
        rects: [[1.57, -3.26, 5.36, -0.34]],
        eye: [2, -0.95],
        look: [4.8, -2.6],
      },
    ],
    tg = (e, t) => [
      L(-2, -7.7, 5.7, 0.14, e),
      L(1.5, -7.7, 5.7, 0.14, [[-6.05, -5.2, `door`, `hi`, 1], [-1.5, -0.65, `door`, `lo`, 1], t]),
      R(-6.2, -2, 1.5, 0.14, [[0.55, 1.3, `door`, `lo`, -1]]),
      R(-3.33, 1.5, 8.7),
      L(5.43, -3.33, -0.27),
      R(-0.27, 1.5, 8.7, 0.14, [[6.2, 6.95, `door`, `lo`, -1]]),
    ],
    ng = (e, t) => [
      {
        id: `dressing`,
        apt: `a`,
        kind: `dressing`,
        floor: `parquet`,
        rects: [[-5.16, -3.76, -2.07, -1.07]],
        eye: e,
        look: t,
      },
      {
        id: `bath1`,
        apt: `a`,
        kind: `bath`,
        floor: `marble`,
        rects: [[-8.7, -3.76, -5.3, -1.07]],
        eye: [-5.7, -1.5],
        look: [-8, -2.8],
      },
    ],
    rg = (e, t) => [
      R(-1, -8.7, -2, 0.14, e),
      R(-3.83, -8.7, -2, 0.14, t),
      L(-5.23, -3.83, -1, 0.14, [[-2.75, -2, `door`, `hi`, -1]]),
    ],
    ig = nu({
      ...dh(0),
      start: `salon`,
      rooms: [
        {
          id: `salon`,
          apt: `a`,
          kind: `salon`,
          floor: `parquet`,
          rects: [[-8.7, -0.93, -2.07, 5.7]],
          eye: [-2.6, -0.4],
          look: [-6, 3.2],
        },
        {
          id: `family`,
          apt: `a`,
          kind: `family`,
          floor: `parquet`,
          rects: [[-8.7, -7.7, -2.07, -1.07]],
          eye: [-2.6, -1.6],
          look: [-6.2, -5],
        },
        {
          id: `guest`,
          apt: `a`,
          kind: `guest`,
          floor: `parquet`,
          rects: [[1.57, -0.2, 8.7, 5.7]],
          eye: [1.95, 1.15],
          look: [6, 3.7],
        },
        {
          id: `kitchen`,
          apt: `a`,
          kind: `kitchen`,
          floor: `marble`,
          rects: [[1.57, -7.7, 8.7, -3.4]],
          eye: [1.95, -5.55],
          look: [6.2, -4.95],
        },
        ...eg,
        {
          id: `terrace`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[-9.4, 6.1, 2.3, 9.4]],
          eye: [-1.6, 9.6],
          look: [-14, 40],
        },
      ],
      walls: [
        ...tg(
          [
            [-5.95, -5.1, `door`, `lo`, -1],
            [0.4, 2.2, `open`],
          ],
          [1.6, 2.9, `open`],
        ),
        R(-1, -8.7, -2, 0.14, [[-6.4, -3.9, `glass`]]),
      ],
      outside: [[-0.5, 5.85, `hall`, `terrace`]],
    }),
    ag = nu({
      ...dh(1),
      start: `master`,
      rooms: [
        {
          id: `master`,
          apt: `a`,
          kind: `master`,
          floor: `parquet`,
          rects: [[-8.7, -0.93, -2.07, 5.7]],
          eye: [-2.6, -0.4],
          look: [-6.4, 3.6],
        },
        {
          id: `kids`,
          apt: `a`,
          kind: `kids`,
          floor: `parquet`,
          rects: [[-8.7, -7.7, -2.07, -3.9]],
          eye: [-2.5, -5.5],
          look: [-6.8, -5.4],
        },
        {
          id: `bed`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[1.57, -0.2, 8.7, 5.7]],
          eye: [2.05, 1.35],
          look: [6.4, 2.7],
        },
        {
          id: `bed2`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[1.57, -7.7, 8.7, -3.4]],
          eye: [2, -4.7],
          look: [6.6, -6.1],
        },
        ...eg,
        ...ng([-2.5, -1.5], [-4.4, -3]),
        {
          id: `balcony`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[-9.6, 6.1, 9.1, 8.65]],
          eye: [-5.2, 8.2],
          look: [-20, 30],
        },
      ],
      walls: [
        ...tg(
          [
            [-5.95, -5.1, `door`, `lo`, -1],
            [0.9, 1.75, `door`, `lo`, -1],
          ],
          [0.9, 1.75, `door`, `lo`, 1],
        ),
        ...rg([[-3.9, -3.05, `door`, `lo`, -1]], []),
      ],
      outside: [[0.2, 5.85, `hall`, `balcony`]],
    }),
    og = nu({
      ...dh(2),
      start: `family`,
      rooms: [
        {
          id: `family`,
          apt: `a`,
          kind: `family`,
          floor: `parquet`,
          rects: [
            [-8.7, -0.93, -2.07, 5.7],
            [-8.7, 5.7, -2.5, 7.3],
          ],
          eye: [-2.6, -0.4],
          look: [-6, 4.4],
        },
        {
          id: `bed`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[-8.7, -7.7, -2.07, -3.9]],
          eye: [-2.5, -5.4],
          look: [-6.6, -5.7],
        },
        {
          id: `study`,
          apt: `a`,
          kind: `study`,
          floor: `parquet`,
          rects: [[1.57, -0.2, 8.7, 5.7]],
          eye: [2.05, 1],
          look: [6.2, 3],
        },
        {
          id: `bed2`,
          apt: `a`,
          kind: `bed`,
          floor: `parquet`,
          rects: [[1.57, -7.7, 8.7, -3.4]],
          eye: [2, -4.7],
          look: [6.6, -6.1],
        },
        ...eg,
        ...ng([-2.95, -3.5], [-5, -1.9]),
        {
          id: `balcony`,
          apt: `a`,
          kind: `balcony`,
          open: !0,
          rects: [[-2.1, 6.1, 5.2, 7.8]],
          eye: [-0.4, 7.5],
          look: [-12, 40],
        },
      ],
      walls: [
        ...tg(
          [
            [-5.95, -5.1, `door`, `lo`, -1],
            [0.4, 2.2, `open`],
          ],
          [0.9, 1.75, `door`, `lo`, 1],
        ),
        ...rg([], [[-3.9, -3.05, `door`, `lo`, 1]]),
      ],
      outside: [[-0.4, 5.85, `hall`, `balcony`]],
    });
  function sg(e, t) {
    t(-0.83, -1.5, 0, () => su(e, 1.04, 2.7)),
      K(e, 3.2, 0.95, 0.85, 3, Q / 2, `runner`),
      t(-1.92, 3.4, Q / 2, () => {
        e.box(1.4, 0.85, 0.32, 0, 0, 0.16, `wood`, B.walnut, { r: 0.012, lm: 0.7 }), lu(e, 0.45, 0.85, 0.16);
      }),
      q(e, 1.5, 0.75, -1.91, 1.7, 3.4, Q / 2, `ridge`),
      J(e, -0.25, 2.6, 2.3, 0.46, 5),
      t(-1.4, 4.95, 0, () => W(e, 1.25)),
      V(
        e,
        [
          [-0.2, 4.7],
          [0.9, 0.2],
          [0.85, -2],
          [0.85, -4.2],
          [-1, -5.4],
        ],
        3.4,
      ),
      t(-1.5, -7.68, 0, () => uf(e)),
      t(1.42, -7.22, -Q / 2, () => lf(e, 0.9)),
      V(
        e,
        [
          [-1.2, -7],
          [0.6, -7],
        ],
        3.5,
      ),
      t(8.3, -2.1, Q / 2, () => df(e, 1.7)),
      t(5.52, -2.3, Q / 2, () => lf(e, 1.3)),
      t(7, -3.25, 0, () => uf(e)),
      V(
        e,
        [
          [7.9, -1.9],
          [6.2, -2.2],
          [6.6, -0.9],
        ],
        4,
      ),
      t(3.4, -3.25, 0, () => ud(e, 3.4, 2.5, 0.42, 5, 2, ld)),
      t(5.35, -1.5, -Q / 2, () => {
        for (let t of [-0.4, 0.25])
          e.box(0.6, 0.85, 0.6, t, 0, 0.32, `satin`, B.white, { r: 0.02 }),
            e.cyl(0.19, 0.19, 0.02, t, 0, 0.625, `satin`, B.black, { rx: Q / 2, y: 0.45, seg: 24 });
      }),
      V(
        e,
        [
          [2.6, -1.8],
          [4.3, -1.8],
        ],
        4.5,
      );
  }
  let cg = (e, t, n, r) => {
      t(-2.08, -2.9, -Q / 2, () => sd(e, 1.6)),
        t(-3.6, n, r, () => sd(e, 1.6, B.wall, `satin`)),
        t(-3.6, -2.3, 0, () => e.box(0.7, 0.42, 0.7, 0, 0, 0, `accent`, `#ffffff`, { r: 0.08, seg: 2 })),
        V(
          e,
          [
            [-3.6, -1.7],
            [-3.4, -2.8],
          ],
          4,
        ),
        t(-8.28, -2.5, Q / 2, () => df(e, 1.7)),
        t(-6.7, -1.08, Q, () => lf(e, 1.3)),
        t(-7, -3.75, 0, () => uf(e)),
        V(
          e,
          [
            [-8, -2.4],
            [-6.4, -2],
          ],
          4,
        );
    },
    lg = (e, t, n, r) => {
      for (let i of t) G(e, n, i, 0.36, r);
    },
    $ = (e, t, n) => {
      for (let [r, i] of t) G(e, r, n, i);
    },
    ug = { size: 2048, density: 40, day: 14, night: 9 },
    dg = { plaza: ih, darulaman: rp, villa0: ig, villa1: ag, villa2: og },
    e_ = {
      plaza: function (e) {
        for (let t of [1, -1]) {
          let n = t > 0,
            r = (r, i, a, o) => e.group(r, 0, t * i, n ? a : X - a, o),
            i = (n, r) =>
              V(
                e,
                n.map(([e, n]) => [e, t * n]),
                r,
              ),
            a = (t, n, i, a, s) =>
              r(t, n, i, () => {
                ad(e, a, 2.05, `accent`, s);
                for (let e of [-1, 1]) o(e * (a / 2 + 0.31));
              }),
            o = (t) => e.group(t, 0, 0, 0, () => od(e)),
            s = (n, r, i, a = 0) => G(e, n, t * r, i, a),
            c = (t, r, i, a) =>
              n ? e.group(t, 0, r, 0, () => ep(e, i, a)) : e.group(t + i, 0, -r, X, () => ep(e, i, a));
          if (
            (sh(e, 2.75, 3.75, -4.95, t * 9.4),
            r(-6.38, 9.43, X / 2, () => {
              ed(e, 2.9), H(e, -1, 0.5, 0.02, ah, 0.25), H(e, 1, 0.5, 0.02, ah, -0.25);
            }),
            r(-4.75, 11.42, X, () => {
              ed(e, 1.8), H(e, -0.5, 0.5, 0.02, ah, 0.2);
            }),
            r(-4.75, 7.42, 0, () => {
              ed(e, 1.8), H(e, 0.5, 0.5, 0.02, ah, -0.2);
            }),
            r(-4.75, 9.43, 0, () => {
              e.box(0.78, 0.07, 1.4, 0, 0.3, 0, `wood`, oh, { r: 0.014 }),
                e.box(0.62, 0.3, 1.2, 0, 0, 0, `wood`, `#8a603c`, { lm: 0.6 }),
                id(e, 0.05, 0.37, 0.25, 0.14, B.green, 7, 0.05),
                e.cyl(0.045, 0.045, 0.16, -0.1, 0.37, -0.1, `satin`, B.white, { seg: 14 }),
                e.cyl(0.04, 0.04, 0.1, 0.08, 0.37, -0.25, `satin`, B.black, { seg: 14 });
            }),
            r(-6.55, 11.6, 0, () => lh(e)),
            r(-6.55, 7.35, 0, () => lh(e)),
            r(-1.92, 9.28, -X / 2, () => tf(e, 2.7)),
            n || r(-5.2, 5.57, 0, () => ch(e, 2)),
            r(-2.35, 11.6, 0, () => W(e, 1.5)),
            n)
          )
            for (let e of [-6.35, -2.72]) s(e, 11.93, 0.45);
          else for (let e of [-6.62, -2.2]) s(e, 11.93, 0.4);
          if (
            (cu(e, -6.92, n ? 5.57 : -12.07, -1.92, n ? 12.07 : -5.57, 0.55),
            i(
              [
                [-5.8, 6.7],
                [-3, 6.7],
                [-3, 9.4],
                [-5.8, 11.2],
                [-3, 11.2],
              ],
              5,
            ),
            r(-5.93, 3.44, X / 2, () => af(e, 1.55, { sink: 0, upper: !1, splash: 0.1, col: B.white })),
            r(-4.26, 2.65, 0, () =>
              af(e, 2.07, { hob: n ? 0.1 : -0.1, upper: !1, splash: 0.17, col: B.white }),
            ),
            r(-2.57, 3.05, -X / 2, () => of(e, 0.76, `fridge`)),
            i(
              [
                [-4.9, 4.3],
                [-3.6, 4.3],
                [-4.9, 3.1],
                [-3.4, 3.1],
              ],
              4.5,
            ),
            r(-7.3, 2.6, 0, () => W(e, 1.1)),
            c(-2.43, 1.78, 1.52, 0.85),
            n
              ? (r(-0.41, 4.36, -X / 2, () => lf(e, 0.72)), r(-0.41, 3.35, -X / 2, () => uf(e)))
              : (r(-2.43, 4.36, X / 2, () => lf(e, 0.72)), r(-2.43, 3.35, X / 2, () => uf(e))),
            i(
              [
                [-1.4, 4.1],
                [-1.4, 3],
                [-1.65, 2.2],
              ],
              4,
            ),
            sh(e, 2.1, 2.6, 0.2, t * 9.6),
            a(1.75, 9.6, -X / 2, 1.6, ah),
            r(-1.75, 9.6, X / 2, () => ch(e, 1.7)),
            r(0.72, 7.07, 0, () => sd(e, 2)),
            n)
          )
            s(0, 11.93, 0.5), s(-1.6, 11.93, 0.26);
          else for (let e of [-1.56, 1.52]) s(e, 11.93, 0.34);
          i(
            [
              [-0.9, 8.2],
              [0.9, 8.3],
              [-0.9, 11.2],
              [0.9, 11.4],
            ],
            4.5,
          ),
            sh(e, 2.1, 2.7, 5.3, t * 9.02),
            a(6.915, 9.02, -X / 2, n ? 1.6 : 1.75, ah),
            r(1.915, 9.1, X / 2, () => ch(e, 1.7));
          for (let e of [2.32, 6.3]) s(e, 10.6, 0.42);
          i(
            [
              [2.7, 8],
              [2.7, 10],
              [4.6, 8],
              [4.6, 10],
              [2.5, 6.4],
            ],
            4.5,
          ),
            c(4, n ? 5.4 : 5.6, 0.85, 0.86),
            r(3.56, 7.13, X, () => lf(e, 0.56)),
            r(4.42, 7.13, X, () => uf(e)),
            i(
              [
                [3.7, 6.3],
                [4.4, 6],
              ],
              3.5,
            ),
            r(5.27, 6.2, X / 2, () => uf(e)),
            r(6.33, 7.13, X, () => lf(e, 0.62)),
            i([[6.1, 6.2]], 4);
          let l = n ? 5.23 : 5.43;
          sh(e, 2.4, 1.9, 4.44, t * 3.4),
            a(4.44, 1.93, 0, 1.5, ah),
            r(1.915, n ? 3 : 4.6, X / 2, () => sd(e, n ? 2 : 1.55)),
            r(4.45, l, X, () => ch(e, 1.6)),
            r(6.915, n ? 3.75 : 4, -X / 2, () => dd(e, 1.3)),
            i(
              [
                [2.9, 3.2],
                [2.9, 4.5],
                [5.9, 3.1],
                [5.9, 4.6],
                [4.4, 4.5],
              ],
              5.5,
            ),
            K(e, 2.9, 0.85, 0.35, t * 6.2, 0, `runner`),
            n ? q(e, 0.55, 0.8, 0.62, 1.6, 6.9, X, `leaf`) : q(e, 0.55, 0.8, 0.62, 1.6, -6.9, 0, `dome`),
            i(
              [
                [-1.2, 6.2],
                [0.9, 6.2],
                [0.95, 4.6],
                [0.95, 3.2],
              ],
              4.5,
            ),
            r(3.1, 11.75, X, () => rf(e)),
            r(6.7, 11.5, 0, () => W(e, 1.3));
        }
        e.group(1.93, 0, 0, -X / 2, () => su(e, 1.6, 3.15, e.H + 0.3, 1.8)),
          e.box(4.99, 0.02, 3.5, 4.415, -0.012, 0, `marble`, `#ffffff`),
          V(
            e,
            [
              [0.5, -1.6],
              [0.5, 0],
              [0.5, 1.6],
            ],
            4.5,
          ),
          e.group(-0.4, 0, 2.05, 0, () => W(e, 0.9));
      },
      darulaman: function (e) {
        let t = (t, n, r, i, a = 0) => e.group(t, a, n, r, i);
        K(e, 4.6, 3.3, -4.75, 5.2, 0, `bukhara`),
          t(-7.7, 5.2, Y / 2, () => nf(e)),
          t(-4.75, 3.15, 0, () => {
            ed(e, 3), H(e, -1.02, 0.5, 0.02, B.navy, 0.25), H(e, 1.02, 0.5, 0.02, B.rust, -0.25);
          }),
          t(-4.75, 7.25, Y, () => {
            ed(e, 3), H(e, -1.02, 0.5, 0.02, B.ochre, 0.25), H(e, 1.02, 0.5, 0.02, B.navy, -0.25);
          });
        for (let n of [-1, 1]) t(-2.55, 5.2 + n * 0.75, -Y / 2 - n * 0.18, () => U(e));
        t(-4.75, 5.2, 0, () => {
          nd(e, 0.62, 0.36), rd(e, -0.1, 0.36, 0.05), id(e, 0.3, 0.36, 0.15, 0.09, `#8b5a2b`, 9, 0.018);
        });
        for (let n of [3.1, 7.3])
          t(-2.95, n, 0, () => {
            nd(e, 0.24, 0.52), lu(e, 0, 0.52, 0);
          });
        t(0.35, 6.1, Y / 2, () => ef(e, 3.1, 4)),
          J(e, 0.35, 6.1, 1.95, 0.55),
          J(e, -4.75, 5.2, 2.2, 0.5),
          t(-3, 2.05, 0, () => {
            e.box(1.5, 0.85, 0.34, -1.75, 0, 0.17, `wood`, B.walnut, { r: 0.012, lm: 0.7 }),
              lu(e, -2.25, 0.85, 0.17);
          }),
          q(e, 1.9, 0.95, -4.75, 1.75, 2.07, 0, `ridge`),
          t(-7.05, 2.7, 0, () => W(e, 1.5)),
          t(-6.95, 8.75, 0, () => W(e, 1.6)),
          t(-2.8, 9.05, 0, () => W(e, 1.4));
        for (let [t, n] of [
          [-6.75, 0.45],
          [-3.7, 0.45],
          [-2.05, 0.4],
          [2.05, 0.35],
        ])
          G(e, t, 9.5, n);
        for (let t of [2.42, 4.35, 6.05, 8.38]) G(e, -7.53, t, 0.4, Y / 2);
        cu(e, -7.7, 2.05, 2.28, 9.7, 0.65),
          V(
            e,
            [
              [-6.6, 3.2],
              [-6.6, 8.4],
              [-1.2, 8.6],
              [-1.2, 3.2],
              [1.2, 3.4],
              [1.2, 8.7],
            ],
            4.5,
          ),
          K(e, 3.6, 2.5, 5, 7.15, 0, `bukhara`),
          t(4.93, 9.68, Y, () => tp(e, 4.4)),
          t(7.68, 7.2, -Y / 2, () => tp(e, 3.15)),
          t(5.15, 4.61, 0, () => tp(e, 4.4)),
          t(4.9, 7.15, 0, () => {
            e.box(1.5, 0.05, 0.75, 0, 0.29, 0, `wood`, B.walnut, { r: 0.02 }),
              du(e, 1.3, 0.55, 0.29, B.gold, 0.02),
              rd(e, -0.35, 0.34, 0),
              id(e, 0.15, 0.34, 0.1, 0.13, `#9e2b2b`, 5, 0.045),
              id(e, 0.5, 0.34, -0.12, 0.1, `#8b5a2b`, 9, 0.018);
          }),
          q(e, 1.7, 0.85, 5.15, 1.7, 4.62, 0, `ridge`),
          q(e, 0.62, 0.9, 2.44, 1.7, 7.53, Y / 2, `dome`),
          J(e, 4.95, 7.15, 2.2, 0.42);
        for (let [t, n] of [
          [3.7, 0.4],
          [6.8, 0.4],
        ])
          G(e, t, 9.52, n);
        for (let t of [6, 8.4]) G(e, 7.55, t, 0.4, Y / 2);
        cu(e, 2.42, 4.6, 7.7, 9.7, 0.5),
          V(
            e,
            [
              [3.6, 5.8],
              [6.6, 5.8],
              [3.6, 8.5],
              [6.6, 8.5],
            ],
            4,
          ),
          t(5.6, 4.46, Y, () => af(e, 3.6, { sink: -0.9, hob: 0.8 })),
          t(4.55, 0.75, 0, () => of(e, 0.92, `fridge`)),
          t(5.35, 0.75, 0, () => of(e, 0.62, `oven`)),
          t(6.1, 0.75, 0, () => of(e, 0.8, `cab`)),
          t(6.86, 0.75, 0, () => of(e, 0.68, `cab`)),
          t(5.1, 2.65, Y, () => {
            sf(e, 2.3), id(e, 0.5, 0.91, 0.05, 0.17, `#b3322a`, 6, 0.045);
          });
        for (let n of [4.4, 5.1, 5.8]) t(n, 1.95, 0, () => cf(e)), uu(e, n, 1.95, 2.65, 0.08, 1.8);
        V(
          e,
          [
            [3.1, 1.6],
            [3.1, 3.6],
            [4.6, 3.65],
            [6.6, 3.65],
            [6.7, 1.9],
          ],
          4.5,
        ),
          t(0, 0.55, 0, () => {
            nd(e, 0.6, 0.76),
              e.lathe(
                [
                  [0.07, 0],
                  [0.13, 0.12],
                  [0.06, 0.34],
                  [0.08, 0.4],
                  [0.06, 0.4],
                ],
                0,
                0.76,
                0,
                `satin`,
                `#2f6f7c`,
                { seg: 20 },
              );
          }),
          t(0, 0.55, 0, () => ip(e, 1.14)),
          J(e, 0, 0.55, 2.15, 0.42, 5),
          K(e, 1.9, 1.9, -3.05, 0.55, 0, `navy`),
          q(e, 0.62, 0.9, -4.08, 1.65, -0.25, Y / 2, `leaf`),
          t(2.28, 1.25, -Y / 2, () => {
            e.box(1, 0.85, 0.3, 0, 0, 0.15, `wood`, B.walnut, { lm: 0.7 }), lu(e, 0.2, 0.85, 0.15);
          }),
          V(
            e,
            [
              [-3, 0.6],
              [3.2, -0.1],
              [-1.5, 1.3],
              [1.4, 1.3],
              [-1.6, -0.3],
              [1.6, -0.3],
            ],
            2.8,
          ),
          K(e, 3, 2.7, -4, -8.4, 0, `navy`),
          t(-2.31, -8.4, -Y / 2, () => {
            ad(e, 1.9, 2.1);
            for (let n of [-1, 1]) t(n * 1.02, 0, 0, () => od(e));
          }),
          t(-6.55, -8.95, 0.75, () => U(e)),
          t(-6.75, -6.11, Y, () => {
            e.box(1.4, 0.72, 0.42, 0, 0, 0.21, `wood`, B.walnut, { r: 0.012, lm: 0.7 }),
              lu(e, 0.4, 0.72, 0.21);
          });
        for (let t of [-6.15, -3.85]) G(e, t, -9.52, 0.4);
        for (let t of [-8.6, -6.85]) G(e, -7.54, t, 0.38, Y / 2);
        J(e, -5.2, -8, 2.3, 0.38),
          cu(e, -7.7, -9.7, -2.3, -6.1, 0.5, 0.5),
          V(
            e,
            [
              [-6.6, -7],
              [-4, -7],
            ],
            4,
          ),
          t(2.16, -8, -Y / 2, () => sd(e, 3)),
          t(-2.16, -8.76, Y / 2, () => sd(e, 1.8, B.wall, `satin`)),
          t(0, -7.7, 0, () => e.box(0.9, 0.42, 0.9, 0, 0, 0, `accent`, `#ffffff`, { r: 0.08, seg: 2 })),
          t(0.4, -6.25, Y, () => {
            e.box(0.8, 2, 0.02, 0, 0.1, 0.03, `mirror`, `#ffffff`, { chart: `point` }),
              e.box(0.86, 2.06, 0.02, 0, 0.07, 0.012, `metal`, B.gold, { lm: 0.4 });
          }),
          K(e, 2, 2, 0, -7.8, 0, `navy`),
          V(
            e,
            [
              [-0.9, -8.8],
              [0.9, -8.8],
              [0, -7],
            ],
            4.5,
          );
        for (let n of [-1, 1])
          t(n * 7.25, -4.85, Y / 2, () => df(e, 1.7)),
            t(n * 5.7, -3.75, Y, () => lf(e, 1.2)),
            t(n * 6.5, -5.95, 0, () => uf(e)),
            n > 0 && t(4.26, -5.95, 0, () => ep(e, 1.2, 0.9)),
            V(
              e,
              [
                [n * 6.9, -4.8],
                [n * 5.5, -4.6],
                [n * 4.8, -5.3],
              ],
              4,
            );
        t(-7.68, 0.69, 0, () => ep(e, 1.15, 0.9)),
          t(-5.9, 0.69, 0, () => uf(e)),
          t(-5.6, 1.9, Y, () => lf(e, 0.9)),
          V(
            e,
            [
              [-7, 1.3],
              [-5.2, 1.3],
            ],
            3.5,
          ),
          K(e, 2.4, 1.8, -5.9, -1.5, Y / 2, `navy`),
          t(-6.35, -1.7, -Y / 2, () => dd(e, 1.6)),
          t(-5.97, -3.59, 0, () => ud(e, 3.2, 2.6, 0.34, 6, 4)),
          t(-7, -0.05, 2.6, () => U(e));
        for (let t of [-2.55, -0.85]) G(e, -7.54, t, 0.36, Y / 2);
        V(
          e,
          [
            [-6.8, -2.6],
            [-5.2, -2.6],
            [-5.8, -0.5],
          ],
          4.5,
        ),
          K(e, 1.9, 1.9, 6, -1.4, 0, `kids`);
        for (let [n, r] of [
          [-3.05, B.rust],
          [0.06, `#4f7a8c`],
        ])
          t(7.68, n, -Y / 2, () => ad(e, 0.98, 2, `wood`, r, !0));
        t(4.25, -2.6, Y / 2, () => sd(e, 1.7, `#c9d0c0`, `satin`)),
          q(e, 0.62, 0.62, 7.68, 1.85, -0.2, -Y / 2, `kite`);
        for (let t of [-2.55, -0.85]) G(e, 7.54, t, 0.34, Y / 2);
        for (let [t, n, r] of [
          [5.7, -1.1, B.ochre],
          [6, -1.4, B.navy],
          [6.2, -1, B.rust],
        ])
          e.box(0.16, 0.16, 0.16, t, 0.013, n, `satin`, r, { r: 0.015, ry: t * 3, chart: `box`, lm: 0.6 });
        V(
          e,
          [
            [5.2, -2.6],
            [6.6, -1.6],
            [5.2, -0.3],
          ],
          4.5,
        ),
          K(e, 2.8, 2.4, 4.4, -8.3, 0, `navy`),
          t(2.31, -8.3, Y / 2, () => {
            ad(e, 1.7, 2.05, `accent`, B.ochre);
            for (let n of [-1, 1]) t(n * 0.98, 0, 0, () => od(e));
          }),
          t(5.92, -6.11, Y, () => sd(e, 2.4)),
          t(7.68, -8.5, -Y / 2, () => dd(e, 1.2));
        for (let t of [3.85, 6.15]) G(e, t, -9.52, 0.4);
        for (let t of [-8.6, -6.85]) G(e, 7.54, t, 0.36, Y / 2);
        V(
          e,
          [
            [3.4, -7],
            [5.4, -7.3],
            [6.6, -8.6],
            [4.2, -9.2],
          ],
          4.5,
        );
        for (let t of [-1, 1])
          K(e, 3.8, 0.9, t * 3.42, -3.2, Y / 2, `runner`),
            q(e, 0.55, 0.8, t * 2.76, 1.6, -3.2, (t * Y) / 2, t < 0 ? `dome` : `leaf`),
            V(
              e,
              [
                [t * 3.42, -1.6],
                [t * 3.42, -3.4],
                [t * 3.42, -5.2],
              ],
              4.5,
            );
        t(-1.23, -2.95, 0, () => su(e, 1.12, 2.4)),
          V(
            e,
            [
              [-1.5, -1.8],
              [0.3, -1.8],
              [1.9, -1.8],
              [-1.2, -4.2],
            ],
            4.5,
          ),
          t(-2.1, -1.4, 0, () => W(e, 1.1)),
          t(0, 11, Y, () => rf(e));
        for (let n of [-1, 1]) t(n * 1.9, 10.5, 0, () => W(e, 1.1));
      },
      villa0: function (e) {
        let t = (t, n, r, i, a = 0) => e.group(t, a, n, r, i);
        sg(e, t),
          K(e, 4.4, 3.2, -5.6, 2.5, 0, `bukhara`),
          t(-8.69, 2.65, Q / 2, () => nf(e)),
          t(-5.6, 0.45, 0, () => {
            ed(e, 3), H(e, -1.02, 0.5, 0.02, B.navy, 0.25), H(e, 1.02, 0.5, 0.02, B.ochre, -0.25);
          }),
          t(-5.6, 4.6, Q, () => {
            ed(e, 3, B.navy), H(e, 1.02, 0.5, 0.02, B.ivory, -0.25), H(e, -1.02, 0.5, 0.02, B.rust, 0.25);
          });
        for (let n of [-1, 1]) t(-3.25, 2.55 + n * 0.72, -Q / 2 - n * 0.18, () => U(e));
        t(-5.6, 2.55, 0, () => {
          nd(e, 0.62, 0.36), rd(e, -0.1, 0.36, 0.05), id(e, 0.3, 0.36, 0.15, 0.09, `#8b5a2b`, 9, 0.018);
        }),
          t(-7.4, 0.45, 0, () => {
            nd(e, 0.24, 0.52), lu(e, 0, 0.52, 0);
          }),
          J(e, -5.6, 2.55, 2.25, 0.56),
          $(
            e,
            [
              [-8.4, 0.4],
              [-5.1, 0.6],
              [-2.4, 0.36],
            ],
            5.5,
          ),
          lg(e, [3.62, 4.98], -8.53, Q / 2),
          t(-2.8, 5, 0, () => W(e, 1.6)),
          t(-8, -0.22, 0, () => W(e, 1.6)),
          cu(e, -8.7, -0.93, -2.07, 5.7, 0.65),
          V(
            e,
            [
              [-7.6, 0.1],
              [-3.4, 0.1],
              [-7.6, 4.9],
              [-3.4, 4.7],
            ],
            4.5,
          ),
          K(e, 3.4, 2.4, -6.9, -4.2, Q / 2, `navy`),
          t(-8.69, -4.3, Q / 2, () => tf(e, 2.4)),
          t(-5.55, -4.3, -Q / 2, () => {
            ed(e, 2.7), H(e, 0.9, 0.5, 0.02, B.rust, -0.2), H(e, -0.9, 0.5, 0.02, B.ochre, 0.2);
          }),
          t(-7, -4.3, 0, () => nd(e, 0.45, 0.36)),
          t(-3.7, -4.6, Q / 2, () => ef(e, 2.6, 3)),
          J(e, -3.7, -4.6, 1.95, 0.5),
          $(
            e,
            [
              [-7.25, 0.4],
              [-3.8, 0.4],
            ],
            -7.52,
          ),
          lg(e, [-7.15, -5.42], -8.53, Q / 2),
          cu(e, -8.7, -7.7, -2.07, -1.07, 0.6),
          V(
            e,
            [
              [-7.6, -6.6],
              [-7.6, -2.2],
              [-3.7, -2.1],
              [-3.7, -6.9],
            ],
            4.5,
          ),
          K(e, 4.6, 3, 5.2, 2.8, 0, `bukhara`),
          t(5.4, 5.68, Q, () => tp(e, 5.6)),
          t(8.68, 2.3, -Q / 2, () => tp(e, 4.2)),
          t(4.1, -0.19, 0, () => tp(e, 3.8)),
          t(5, 2.8, 0, () => {
            e.box(1.7, 0.05, 0.8, 0, 0.29, 0, `wood`, B.walnut, { r: 0.02 }),
              du(e, 1.5, 0.6, 0.29, B.gold, 0.02),
              rd(e, -0.45, 0.34, 0),
              id(e, 0.1, 0.34, 0.1, 0.13, `#9e2b2b`, 5, 0.045),
              id(e, 0.55, 0.34, -0.12, 0.1, `#8b5a2b`, 9, 0.018);
          }),
          J(e, 5, 2.8, 2.25, 0.5),
          q(e, 1.9, 0.95, 4.1, 1.75, -0.18, 0, `ridge`),
          $(
            e,
            [
              [2, 0.36],
              [5.2, 0.7],
              [8.2, 0.36],
            ],
            5.5,
          ),
          lg(e, [2.42, 4.78], 8.53, Q / 2),
          cu(e, 1.57, -0.2, 8.7, 5.7, 0.55),
          V(
            e,
            [
              [3, 1.2],
              [7, 1.2],
              [3, 4.4],
              [7, 4.4],
            ],
            4,
          ),
          t(5.6, -3.41, Q, () => af(e, 4.2, { sink: -1.2, hob: 0.9 })),
          t(8.69, -4.05, -Q / 2, () => of(e, 0.92, `fridge`)),
          t(3.1, -3.41, Q, () => of(e, 0.62, `oven`)),
          t(5.4, -5.35, Q, () => {
            sf(e, 2.9), id(e, 0.6, 0.91, 0.05, 0.17, `#b3322a`, 6, 0.045);
          });
        for (let n of [4.5, 5.4, 6.3]) t(n, -6.05, 0, () => cf(e)), uu(e, n, 2, -5.35, 0.09, 1.9);
        t(2.75, -6.4, 0, () => nd(e, 0.5, 0.74));
        for (let n of [0.6, 2.7, 4.8])
          t(2.75 + Math.sin(n) * 0.66, -6.4 + Math.cos(n) * 0.66, n + Q, () => {
            du(e, 0.38, 0.38, 0.44),
              e.box(0.46, 0.08, 0.46, 0, 0.42, 0, `accent`, `#ffffff`, { r: 0.035 }),
              e.box(0.46, 0.36, 0.06, 0, 0.54, -0.22, `accent`, `#ffffff`, { r: 0.028, rx: -0.14 });
          });
        $(
          e,
          [
            [3.85, 0.36],
            [7.15, 0.36],
          ],
          -7.52,
        ),
          V(
            e,
            [
              [2.6, -4.6],
              [4.4, -4.1],
              [6.4, -4.1],
              [7.9, -6.2],
              [2.7, -6.9],
            ],
            4.5,
          ),
          t(-5.5, 7.6, Q, () => rf(e));
        for (let n of [-9, 2]) t(n, 6.6, 0, () => W(e, 1.6));
      },
      villa1: function (e) {
        let t = (t, n, r, i, a = 0) => e.group(t, a, n, r, i);
        sg(e, t),
          cg(e, t, -3.75, 0),
          K(e, 4, 3, -6.6, 2.6, 0, `navy`),
          t(-8.69, 2.6, Q / 2, () => {
            ad(e, 2, 2.15);
            for (let n of [-1, 1]) t(n * 1.35, 0, 0, () => od(e));
          }),
          t(-5.6, 2.6, Q / 2, () => e.box(1.7, 0.42, 0.5, 0, 0, 0, `accent`, `#ffffff`, { r: 0.07, seg: 2 })),
          t(-3.1, 4.6, -2.4, () => U(e)),
          t(-4.4, 4.9, 2.75, () => U(e)),
          t(-3.6, 4.05, 0, () => {
            nd(e, 0.3, 0.45), rd(e, 0, 0.45, 0);
          }),
          t(-6.4, -0.92, 0, () => {
            e.box(1.6, 0.74, 0.42, 0, 0, 0.21, `wood`, B.walnut, { r: 0.012, lm: 0.7 }),
              lu(e, -0.5, 0.74, 0.21);
          }),
          q(e, 1.4, 0.7, -6.4, 1.75, -0.91, 0, `ridge`),
          $(
            e,
            [
              [-8.4, 0.4],
              [-4.7, 0.7],
            ],
            5.5,
          ),
          t(-8, -0.25, 0, () => W(e, 1.55)),
          J(e, -5, 2.6, 2.3, 0.5),
          cu(e, -8.7, -0.93, -2.07, 5.7, 0.6),
          V(
            e,
            [
              [-7.4, 0],
              [-3.4, 0.2],
              [-7.4, 5],
              [-3.4, 3],
            ],
            4,
          ),
          K(e, 2.4, 2.4, -5, -5.9, 0, `kids`);
        for (let [n, r] of [
          [-7.6, B.rust],
          [-5.6, `#4f7a8c`],
        ])
          t(n, -3.91, Q, () => ad(e, 1, 2, `wood`, r, !0));
        t(-6.6, -3.91, Q, () => od(e)),
          t(-3.3, -3.91, Q, () => sd(e, 2, `#c9d0c0`, `satin`)),
          t(-2.7, -7.68, 0, () => ud(e, 1.1, 1.3, 0.32, 3, 5)),
          q(e, 0.62, 0.62, -8.68, 1.8, -4.6, Q / 2, `kite`);
        for (let [t, n, r] of [
          [-4.6, -6.3, B.ochre],
          [-4.2, -6.6, B.navy],
          [-4, -6.1, B.rust],
        ])
          e.box(0.16, 0.16, 0.16, t, 0.013, n, `satin`, r, { r: 0.015, ry: t * 3, chart: `box`, lm: 0.6 });
        $(
          e,
          [
            [-7.2, 0.36],
            [-3.8, 0.36],
          ],
          -7.52,
        ),
          lg(e, [-7.15, -5.42], -8.53, Q / 2),
          V(
            e,
            [
              [-7.4, -6.4],
              [-5, -6.4],
              [-3, -5.6],
            ],
            5,
          ),
          K(e, 3.4, 2.6, 6.4, 2.1, 0, `navy`),
          t(8.69, 1.6, -Q / 2, () => {
            ad(e, 1.8, 2.1, `accent`, B.ochre);
            for (let n of [-1, 1]) t(n * 1.22, 0, 0, () => od(e));
          }),
          t(3.4, -0.19, 0, () => sd(e, 2.8)),
          t(1.58, 4.2, Q / 2, () => dd(e, 1.5)),
          t(5.2, 4.7, 2.9, () => U(e)),
          $(
            e,
            [
              [2.15, 0.36],
              [4.7, 0.4],
              [5.7, 0.4],
              [8.25, 0.36],
            ],
            5.5,
          ),
          lg(e, [4.78], 8.53, Q / 2),
          q(e, 1.4, 0.7, 5.4, 1.75, -0.18, 0, `ridge`),
          J(e, 5, 2.7, 2.35, 0.42),
          V(
            e,
            [
              [3, 1.4],
              [7, 0.8],
              [3, 4.6],
              [7, 4.4],
            ],
            4.5,
          ),
          K(e, 3, 2.4, 5.4, -5.6, 0, `navy`),
          t(8.69, -5.66, -Q / 2, () => {
            ad(e, 1.7, 2.05, `accent`, B.rust), t(-1.2, 0, 0, () => od(e)), t(1.2, 0, 0, () => od(e));
          }),
          t(4.6, -3.41, Q, () => sd(e, 3)),
          t(2.7, -7.1, 0.6, () => U(e)),
          $(
            e,
            [
              [3.8, 0.36],
              [7.2, 0.36],
            ],
            -7.52,
          ),
          V(
            e,
            [
              [3, -5.4],
              [5.2, -5],
              [7, -6.6],
            ],
            5,
          ),
          t(-6.5, 7.4, Q, () => rf(e)),
          t(5, 7.4, Q, () => rf(e));
        for (let n of [-9.1, -1.7, 2.2, 8.6]) t(n, 6.5, 0, () => W(e, 1.3));
      },
      villa2: function (e) {
        let t = (t, n, r, i, a = 0) => e.group(t, a, n, r, i);
        sg(e, t),
          cg(e, t, -1.08, Q),
          K(e, 4.4, 3.2, -5.9, 2.6, Q / 2, `bukhara`),
          t(-8.69, 2.65, Q / 2, () => tf(e, 2.1)),
          t(-4.3, 2.65, -Q / 2, () => {
            ed(e, 3.2), H(e, 1.1, 0.5, 0.02, B.rust, -0.2), H(e, -1.1, 0.5, 0.02, B.navy, 0.2);
          }),
          t(-6, 0.35, 0, () => ed(e, 2, B.navy)),
          t(-6.1, 2.65, 0, () => {
            nd(e, 0.55, 0.36), rd(e, 0, 0.36, 0);
          }),
          t(-6.9, 6.3, 2.6, () => U(e)),
          t(-4.6, 6.3, -2.6, () => U(e)),
          t(-5.75, 6.4, 0, () => {
            nd(e, 0.32, 0.5), id(e, 0, 0.5, 0, 0.12, `#b3322a`, 6, 0.036);
          }),
          t(-3.2, 6.6, 0, () => W(e, 1.55)),
          t(-8, 6.62, 0, () => W(e, 1.5)),
          $(e, [[-5.45, 0.34]], 7.12),
          J(e, -5.9, 2.65, 2.3, 0.52),
          cu(e, -8.7, -0.93, -2.07, 5.7, 0.6),
          V(
            e,
            [
              [-7.4, 0],
              [-3.4, 0.2],
              [-7.4, 4.8],
              [-3.4, 4.8],
              [-7, 6.5],
              [-4.2, 6.5],
            ],
            4,
          ),
          K(e, 3.4, 2.4, -5.6, -5.8, 0, `navy`),
          t(-5.5, -3.91, Q, () => {
            ad(e, 1.8, 2.1);
            for (let n of [-1, 1]) t(n * 1.22, 0, 0, () => od(e));
          }),
          t(-8.69, -4.6, Q / 2, () =>
            e.box(1, 0.74, 0.42, 0, 0, 0.21, `wood`, B.walnut, { r: 0.012, lm: 0.7 }),
          ),
          t(-2.75, -7, -0.7, () => U(e)),
          $(
            e,
            [
              [-7.2, 0.36],
              [-3.8, 0.36],
            ],
            -7.52,
          ),
          lg(e, [-7.15, -5.42], -8.53, Q / 2),
          cu(e, -8.7, -7.7, -2.07, -3.9, 0.5, 0.5),
          V(
            e,
            [
              [-7.4, -6.6],
              [-3.4, -6.4],
            ],
            4.5,
          ),
          K(e, 3.4, 2.5, 5.2, 2.6, 0, `bukhara`),
          t(4.05, -0.19, 0, () => ud(e, 3.9, 2.8, 0.36, 6, 4)),
          t(5.2, 3.35, Q, () => dd(e, 2)),
          t(8.69, 1.15, -Q / 2, () => ud(e, 2, 2.8, 0.36, 6, 9)),
          t(2.6, 2.2, 1.2, () => U(e)),
          t(2.5, 4.6, 2.1, () => U(e)),
          t(2.2, 3.4, 0, () => {
            nd(e, 0.28, 0.5), lu(e, 0, 0.5, 0);
          }),
          t(7.7, 4.75, 0, () => W(e, 1.6)),
          $(
            e,
            [
              [2.15, 0.36],
              [4.7, 0.4],
              [5.7, 0.4],
            ],
            5.5,
          ),
          J(e, 5.2, 2.7, 2.3, 0.46),
          cu(e, 1.57, -0.2, 8.7, 5.7, 0.5),
          V(
            e,
            [
              [2.8, 0.8],
              [5, 0.8],
              [7.2, 0.8],
              [3, 4.8],
              [7, 4.8],
            ],
            4.5,
          ),
          K(e, 3, 2.4, 5.4, -5.6, 0, `navy`),
          t(8.69, -5.66, -Q / 2, () => {
            ad(e, 1.7, 2.05, `accent`, B.ochre), t(-1.2, 0, 0, () => od(e)), t(1.2, 0, 0, () => od(e));
          }),
          t(4.6, -3.41, Q, () => sd(e, 3)),
          t(2.7, -7.1, 0.6, () => U(e)),
          $(
            e,
            [
              [3.8, 0.36],
              [7.2, 0.36],
            ],
            -7.52,
          ),
          V(
            e,
            [
              [3, -5.4],
              [5.2, -5],
              [7, -6.6],
            ],
            5,
          ),
          t(3.4, 7, Q, () => rf(e)),
          t(-0.9, 7.3, 0, () => W(e, 1.1));
      },
    };
  function t_(e, t) {
    let n = dg[e],
      r = new rm(n.H);
    ou(r, n), e_[e](r);
    let i = ug.density,
      a;
    do a = r.layout({ size: ug.size, density: i });
    while (a.used > ug.size && (i *= 0.97));
    let o = (e) => r.emit(a, e && eh(e, r.H));
    return { ...o(t), paint: o, lights: r.lights, density: i, parts: r.parts.length };
  }
  let n_ = 0.08,
    r_ = 0.3,
    i_ = 1.5;
  function a_(e, t) {
    let n = t.rooms.flatMap((e) => e.rects),
      r = Math.min(...n.map((e) => e[0])) - 1,
      i = Math.min(...n.map((e) => e[1])) - 1,
      a = Math.ceil((Math.max(...n.map((e) => e[2])) + 1 - r) / n_),
      o = Math.ceil((Math.max(...n.map((e) => e[3])) + 1 - i) / n_),
      s = new Uint8Array(a * o),
      c = new Uint8Array(a * o);
    for (let [t, { pos: n, idx: c }] of Object.entries(e))
      if (!t.endsWith(`/ceiling`))
        for (let e = 0; e < c.length; e += 3) {
          let [t, l, u] = [c[e] * 3, c[e + 1] * 3, c[e + 2] * 3];
          if (Math.max(n[t + 1], n[l + 1], n[u + 1]) < r_ || Math.min(n[t + 1], n[l + 1], n[u + 1]) > i_)
            continue;
          let d = (e, t) => Math.hypot(n[e] - n[t], n[e + 1] - n[t + 1], n[e + 2] - n[t + 2]),
            f = Math.ceil(Math.max(d(t, l), d(l, u), d(u, t)) / n_) || 1;
          for (let e = 0; e <= f; e++)
            for (let c = 0; c <= f - e; c++) {
              let d = e / f,
                p = c / f,
                m = 1 - d - p,
                h = m * n[t + 1] + d * n[l + 1] + p * n[u + 1];
              if (h < r_ || h > i_) continue;
              let g = Math.floor((m * n[t] + d * n[l] + p * n[u] - r) / n_),
                _ = Math.floor((m * n[t + 2] + d * n[l + 2] + p * n[u + 2] - i) / n_);
              g >= 0 && _ >= 0 && g < a && _ < o && (s[_ * a + g] = 1);
            }
        }
    for (let e = 0; e < o; e++)
      for (let t = 0; t < a; t++)
        if (s[e * a + t])
          for (let n = -3; n <= 3; n++)
            for (let r = -3; r <= 3; r++)
              Math.hypot(n, r) * n_ <= 0.2 &&
                e + n >= 0 &&
                e + n < o &&
                t + r >= 0 &&
                t + r < a &&
                (c[(e + n) * a + t + r] = 1);
    return { x0: r, z0: i, w: a, h: o, cells: c };
  }
  let o_ = {};
  onmessage = ({ data: { n: e, id: t, inside: n } }) => {
    o_.id !== t && (o_ = { id: t, home: t_(t, n), fresh: !0 });
    let { groups: r } = o_.fresh ? o_.home : o_.home.paint(n),
      i = {},
      a = [];
    (o_.fresh = !1), n || (o_ = {});
    for (let [e, t] of Object.entries(r)) {
      let n = {
        position: Float32Array.from(t.pos),
        normal: Float32Array.from(t.nrm),
        uv: Float32Array.from(t.uv),
        uv1: Float32Array.from(t.uv1),
        color: Float32Array.from(t.col),
        index: Uint32Array.from(t.idx),
        tag: Uint8Array.from(t.tag),
      };
      i[e] = n;
      for (let e of Object.values(n)) a.push(e.buffer);
    }
    postMessage({ n: e, home: { groups: i, grid: a_(r, dg[t]) } }, a);
  };
})();
