// Gerado de `com/hurlant/math/BigInteger.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $m, $statics, int, uint } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Hex } from "../util/Hex";
import { Random } from "../crypto/prng/Random";
import { Memory } from "../util/Memory";
import { ClassicReduction } from "./ClassicReduction";
import { MontgomeryReduction } from "./MontgomeryReduction";
import { NullReduction } from "./NullReduction";
import { BarrettReduction } from "./BarrettReduction";
import type { IReduction } from "./IReduction";

export class BigInteger {
  declare t: number;
  declare s: number;
  declare a: any[];

  static readonly DB: number = 30;
  declare static DV: number;
  declare static DM: number;
  static readonly BI_FP: number = 52;
  declare static FV: number;
  declare static F1: number;
  declare static F2: number;
  declare static ZERO: BigInteger;
  declare static ONE: BigInteger;
  static readonly lowprimes: any[] = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509];
  declare static lplim: number;

  constructor(value: any = null, radix: number = 0, unsigned: boolean = false) {
    radix |= 0;
    $init(this);
    var array: ByteArray = null;
    var length: number = 0;
    this.a = new Array();
    if ($is(value, "String")) {
      if (radix && radix != 16) {
        this.fromRadix($as(value, "String"), radix);
      }
      else {
        value = Hex.toArray(value);
        radix = 0;
      }
    }
    if ($is(value, ByteArray)) {
      array = $as(value, ByteArray);
      length = int(radix) || int(array.length - array.position);
      this.fromArray(array, length, unsigned);
    }
  }

  static nbv(value: number): BigInteger {
    value |= 0;
    var bn: BigInteger = new BigInteger();
    bn.fromInt(value);
    return bn;
  }

  dispose(): void {
    var r: Random = new Random();
    for (var i: number = 0; i < this.a.length; i++) {
      this.a[i] = r.nextByte();
      delete this.a[i];
    }
    this.a = null;
    this.t = 0;
    this.s = 0;
    Memory.gc();
  }

  toString(radix: number = 16): string {
    radix = +radix;
    var k: number = 0;
    if (this.s < 0) {
      return "-" + this.negate().toString(radix);
    }
    switch (radix) {
      case 2:
        k = 1;
        break;
      case 4:
        k = 2;
        break;
      case 8:
        k = 3;
        break;
      case 16:
        k = 4;
        break;
      case 32:
        k = 5;
        break;
      default:
        return this.toRadix(radix);
    }
    var km: number = (1 << k) - 1;
    var d: number = 0;
    var m: boolean = false;
    var r: string = "";
    var i: number = this.t;
    var p: number = BigInteger.DB - i * BigInteger.DB % k;
    if (i-- > 0) {
      if (p < BigInteger.DB && (d = this.a[i] >> p) > 0) {
        m = true;
        r = d.toString(36);
      }
      while (i >= 0) {
        if (p < k) {
          d = (this.a[i] & (1 << p) - 1) << k - p;
          d |= this.a[--i] >> (p = p + (BigInteger.DB - k));
        }
        else {
          d = this.a[i] >> (p = p - k) & km;
          if (p <= 0) {
            p += BigInteger.DB;
            i--;
          }
        }
        if (d > 0) {
          m = true;
        }
        if (m) {
          r += d.toString(36);
        }
      }
    }
    return !!m ? r : "0";
  }

  toArray(array: ByteArray): number {
    var k: number = 0;
    k = 8;
    var km: number = (1 << k) - 1;
    var d: number = 0;
    var i: number = this.t;
    var p: number = BigInteger.DB - i * BigInteger.DB % k;
    var m: boolean = false;
    var c: number = 0;
    if (i-- > 0) {
      if (p < BigInteger.DB && (d = this.a[i] >> p) > 0) {
        m = true;
        array.writeByte(d);
        c++;
      }
      while (i >= 0) {
        if (p < k) {
          d = (this.a[i] & (1 << p) - 1) << k - p;
          d |= this.a[--i] >> (p = p + (BigInteger.DB - k));
        }
        else {
          d = this.a[i] >> (p = p - k) & km;
          if (p <= 0) {
            p += BigInteger.DB;
            i--;
          }
        }
        if (d > 0) {
          m = true;
        }
        if (m) {
          array.writeByte(d);
          c++;
        }
      }
    }
    return uint(c);
  }

  valueOf(): number {
    if (this.s == -1) {
      return -this.negate().valueOf();
    }
    var coef: number = 1;
    var value: number = 0;
    for (var i: number = 0; i < this.t; i++) {
      value += this.a[i] * coef;
      coef *= BigInteger.DV;
    }
    return value;
  }

  negate(): BigInteger {
    var r: BigInteger = this.nbi();
    BigInteger.ZERO.subTo(this, r);
    return r;
  }

  abs(): BigInteger {
    return this.s < 0 ? this.negate() : this;
  }

  compareTo(v: BigInteger): number {
    var r: number = this.s - v.s;
    if (r != 0) {
      return r;
    }
    var i: number = this.t;
    r = i - v.t;
    if (r != 0) {
      return this.s < 0 ? int(r * -1) : int(r);
    }
    while (--i >= 0) {
      r = int(this.a[i] - v.a[i]);
      if (r != 0) {
        return r;
      }
    }
    return 0;
  }

  nbits(x: number): number {
    x |= 0;
    var t: number = 0;
    var r: number = 1;
    if ((t = x >>> 16) != 0) {
      x = t;
      r += 16;
    }
    if ((t = x >> 8) != 0) {
      x = t;
      r += 8;
    }
    if ((t = x >> 4) != 0) {
      x = t;
      r += 4;
    }
    if ((t = x >> 2) != 0) {
      x = t;
      r += 2;
    }
    if ((t = x >> 1) != 0) {
      x = t;
      r += 1;
    }
    return r;
  }

  bitLength(): number {
    if (this.t <= 0) {
      return 0;
    }
    return BigInteger.DB * (this.t - 1) + this.nbits(this.a[this.t - 1] ^ this.s & BigInteger.DM);
  }

  mod(v: BigInteger): BigInteger {
    var r: BigInteger = this.nbi();
    this.abs().divRemTo(v, null, r);
    if (this.s < 0 && r.compareTo(BigInteger.ZERO) > 0) {
      v.subTo(r, r);
    }
    return r;
  }

  modPowInt(e: number, m: BigInteger): BigInteger {
    e |= 0;
    var z: IReduction = null;
    if (e < 256 || m.isEven()) {
      z = new ClassicReduction(m);
    }
    else {
      z = new MontgomeryReduction(m);
    }
    return this.exp(e, z);
  }

  copyTo(r: BigInteger): void {
    for (var i: number = this.t - 1; i >= 0; i--) {
      r.a[i] = this.a[i];
    }
    r.t = this.t;
    r.s = this.s;
  }

  fromInt(value: number): void {
    value |= 0;
    this.t = 1;
    this.s = value < 0 ? int(-1) : int(0);
    if (value > 0) {
      this.a[0] = value;
    }
    else if (value < -1) {
      this.a[0] = value + BigInteger.DV;
    }
    else {
      this.t = 0;
    }
  }

  fromArray(value: ByteArray, length: number, unsigned: boolean = false): void {
    length |= 0;
    var p: number = 0;
    var i: number = 0;
    var sh: number = 0;
    var k: number = 0;
    var x: number = 0;
    p = value.position;
    i = p + length;
    sh = 0;
    k = 8;
    this.t = 0;
    this.s = 0;
    while (--i >= p) {
      x = i < value.length ? int(int(value.$get(i))) : int(int(0));
      if (sh == 0) {
        var _loc9_: any = this.t++;
        this.a[_loc9_] = x;
      }
      else if (sh + k > BigInteger.DB) {
        this.a[this.t - 1] |= (x & (1 << BigInteger.DB - sh) - 1) << sh;
        _loc9_ = this.t++;
        this.a[_loc9_] = x >> BigInteger.DB - sh;
      }
      else {
        this.a[this.t - 1] |= x << sh;
      }
      sh += k;
      if (sh >= BigInteger.DB) {
        sh -= BigInteger.DB;
      }
    }
    this.clamp();
    value.position = uint(Math.min(p + length, value.length));
  }

  clamp(): void {
    var c: number = this.s & BigInteger.DM;
    while (this.t > 0 && this.a[this.t - 1] == c) {
      --this.t;
    }
  }

  dlShiftTo(n: number, r: BigInteger): void {
    n |= 0;
    var i: number = 0;
    for (i = this.t - 1; i >= 0; i--) {
      r.a[i + n] = this.a[i];
    }
    for (i = n - 1; i >= 0; i--) {
      r.a[i] = 0;
    }
    r.t = this.t + n;
    r.s = this.s;
  }

  drShiftTo(n: number, r: BigInteger): void {
    n |= 0;
    var i: number = 0;
    for (i = n; i < this.t; i++) {
      r.a[i - n] = this.a[i];
    }
    r.t = int(Math.max(this.t - n, 0));
    r.s = this.s;
  }

  lShiftTo(n: number, r: BigInteger): void {
    n |= 0;
    var i: number = 0;
    var bs: number = n % BigInteger.DB;
    var cbs: number = BigInteger.DB - bs;
    var bm: number = (1 << cbs) - 1;
    var ds: number = int(n / BigInteger.DB);
    var c: number = this.s << bs & BigInteger.DM;
    for (i = this.t - 1; i >= 0; i--) {
      r.a[i + ds + 1] = this.a[i] >> cbs | c;
      c = (this.a[i] & bm) << bs;
    }
    for (i = ds - 1; i >= 0; i--) {
      r.a[i] = 0;
    }
    r.a[ds] = c;
    r.t = this.t + ds + 1;
    r.s = this.s;
    r.clamp();
  }

  rShiftTo(n: number, r: BigInteger): void {
    n |= 0;
    var i: number = 0;
    r.s = this.s;
    var ds: number = int(n / BigInteger.DB);
    if (ds >= this.t) {
      r.t = 0;
      return;
    }
    var bs: number = n % BigInteger.DB;
    var cbs: number = BigInteger.DB - bs;
    var bm: number = (1 << bs) - 1;
    r.a[0] = this.a[ds] >> bs;
    for (i = ds + 1; i < this.t; i++) {
      r.a[i - ds - 1] |= (this.a[i] & bm) << cbs;
      r.a[i - ds] = this.a[i] >> bs;
    }
    if (bs > 0) {
      r.a[this.t - ds - 1] |= (this.s & bm) << cbs;
    }
    r.t = this.t - ds;
    r.clamp();
  }

  subTo(v: BigInteger, r: BigInteger): void {
    var i: number = 0;
    var c: number = 0;
    var m: number = int(Math.min(v.t, this.t));
    while (i < m) {
      c = int(c + (this.a[i] - v.a[i]));
      var _loc6_: any = i++;
      r.a[_loc6_] = c & BigInteger.DM;
      c >>= BigInteger.DB;
    }
    if (v.t < this.t) {
      c -= v.s;
      while (i < this.t) {
        c = int(c + this.a[i]);
        _loc6_ = i++;
        r.a[_loc6_] = c & BigInteger.DM;
        c >>= BigInteger.DB;
      }
      c += this.s;
    }
    else {
      c += this.s;
      while (i < v.t) {
        c = int(c - v.a[i]);
        _loc6_ = i++;
        r.a[_loc6_] = c & BigInteger.DM;
        c >>= BigInteger.DB;
      }
      c -= v.s;
    }
    r.s = c < 0 ? int(-1) : int(0);
    if (c < -1) {
      _loc6_ = i++;
      r.a[_loc6_] = BigInteger.DV + c;
    }
    else if (c > 0) {
      _loc6_ = i++;
      r.a[_loc6_] = c;
    }
    r.t = i;
    r.clamp();
  }

  am(i: number, x: number, w: BigInteger, j: number, c: number, n: number): number {
    i |= 0; x |= 0; j |= 0; c |= 0; n |= 0;
    var l: number = 0;
    var h: number = 0;
    var m: number = 0;
    var xl: number = x & 32767;
    var xh: number = x >> 15;
    while (--n >= 0) {
      l = this.a[i] & 32767;
      h = this.a[i++] >> 15;
      m = xh * l + h * xl;
      l = int(xl * l + ((m & 32767) << 15) + w.a[j] + (c & 1073741823));
      c = (l >>> 30) + (m >>> 15) + xh * h + (c >>> 30);
      var _loc12_: any = j++;
      w.a[_loc12_] = l & 1073741823;
    }
    return c;
  }

  multiplyTo(v: BigInteger, r: BigInteger): void {
    var x: BigInteger = this.abs();
    var y: BigInteger = v.abs();
    var i: number = x.t;
    r.t = i + y.t;
    while (--i >= 0) {
      r.a[i] = 0;
    }
    for (i = 0; i < y.t; i++) {
      r.a[i + x.t] = x.am(0, y.a[i], r, i, 0, x.t);
    }
    r.s = 0;
    r.clamp();
    if (this.s != v.s) {
      BigInteger.ZERO.subTo(r, r);
    }
  }

  squareTo(r: BigInteger): void {
    var c: number = 0;
    var x: BigInteger = this.abs();
    for (var i: number = r.t = 2 * x.t; --i >= 0; ) {
      r.a[i] = 0;
    }
    for (i = 0; i < x.t - 1; i++) {
      c = x.am(i, x.a[i], r, 2 * i, 0, 1);
      if ((r.a[i + x.t] = r.a[i + x.t] + x.am(i + 1, 2 * x.a[i], r, 2 * i + 1, c, x.t - i - 1)) >= BigInteger.DV) {
        r.a[i + x.t] -= BigInteger.DV;
        r.a[i + x.t + 1] = 1;
      }
    }
    if (r.t > 0) {
      r.a[r.t - 1] += x.am(i, x.a[i], r, 2 * i, 0, 1);
    }
    r.s = 0;
    r.clamp();
  }

  divRemTo(m: BigInteger, q: BigInteger = null, r: BigInteger = null): void {
    var qd: number = 0;
    var pm: BigInteger = m.abs();
    if (pm.t <= 0) {
      return;
    }
    var pt: BigInteger = this.abs();
    if (pt.t < pm.t) {
      if (q != null) {
        q.fromInt(0);
      }
      if (r != null) {
        this.copyTo(r);
      }
      return;
    }
    if (r == null) {
      r = this.nbi();
    }
    var y: BigInteger = this.nbi();
    var ts: number = this.s;
    var ms: number = m.s;
    var nsh: number = BigInteger.DB - this.nbits(pm.a[pm.t - 1]);
    if (nsh > 0) {
      pm.lShiftTo(nsh, y);
      pt.lShiftTo(nsh, r);
    }
    else {
      pm.copyTo(y);
      pt.copyTo(r);
    }
    var ys: number = y.t;
    var y0: number = int(y.a[ys - 1]);
    if (y0 == 0) {
      return;
    }
    var yt: number = y0 * (1 << BigInteger.F1) + (ys > 1 ? y.a[ys - 2] >> BigInteger.F2 : 0);
    var d1: number = BigInteger.FV / yt;
    var d2: number = (1 << BigInteger.F1) / yt;
    var e: number = 1 << BigInteger.F2;
    var i: number = r.t;
    var j: number = i - ys;
    var t: BigInteger = q == null ? this.nbi() : q;
    y.dlShiftTo(j, t);
    if (r.compareTo(t) >= 0) {
      var _loc5_: any = r.t++;
      r.a[_loc5_] = 1;
      r.subTo(t, r);
    }
    BigInteger.ONE.dlShiftTo(ys, t);
    for (t.subTo(y, y); y.t < ys; ) {
      y.a[y.t++] = 0;
    }
    while (--j >= 0) {
      qd = r.a[--i] == y0 ? int(BigInteger.DM) : int(Number(r.a[i]) * d1 + (Number(r.a[i - 1]) + e) * d2);
      if ((r.a[i] = r.a[i] + y.am(0, qd, r, j, 0, ys)) < qd) {
        y.dlShiftTo(j, t);
        r.subTo(t, r);
        while (r.a[i] < --qd) {
          r.subTo(t, r);
        }
      }
    }
    if (q != null) {
      r.drShiftTo(ys, q);
      if (ts != ms) {
        BigInteger.ZERO.subTo(q, q);
      }
    }
    r.t = ys;
    r.clamp();
    if (nsh > 0) {
      r.rShiftTo(nsh, r);
    }
    if (ts < 0) {
      BigInteger.ZERO.subTo(r, r);
    }
  }

  invDigit(): number {
    if (this.t < 1) {
      return 0;
    }
    var x: number = int(this.a[0]);
    if ((x & 1) == 0) {
      return 0;
    }
    var y: number = x & 3;
    y = y * (2 - (x & 15) * y) & 15;
    y = y * (2 - (x & 255) * y) & 255;
    y = y * (2 - ((x & 65535) * y & 65535)) & 65535;
    y = y * (2 - x * y % BigInteger.DV) % BigInteger.DV;
    return y > 0 ? int(BigInteger.DV - y) : int(-y);
  }

  isEven(): boolean {
    return (this.t > 0 ? this.a[0] & 1 : this.s) == 0;
  }

  exp(e: number, z: IReduction): BigInteger {
    e |= 0;
    var t: BigInteger = null;
    if (e > 4294967295 || e < 1) {
      return BigInteger.ONE;
    }
    var r: BigInteger = this.nbi();
    var r2: BigInteger = this.nbi();
    var g: BigInteger = z.convert(this);
    var i: number = this.nbits(e) - 1;
    g.copyTo(r);
    while (--i >= 0) {
      z.sqrTo(r, r2);
      if ((e & 1 << i) > 0) {
        z.mulTo(r2, g, r);
      }
      else {
        t = r;
        r = r2;
        r2 = t;
      }
    }
    return z.revert(r);
  }

  intAt(str: string, index: number): number {
    index |= 0;
    var i: number = parseInt(str.charAt(index), 36);
    return !!isNaN(i) ? int(-1) : int(i);
  }

  nbi(): any {
    return new BigInteger();
  }

  clone(): BigInteger {
    var r: BigInteger = new BigInteger();
    this.copyTo(r);
    return r;
  }

  intValue(): number {
    if (this.s < 0) {
      if (this.t == 1) {
        return int(this.a[0] - BigInteger.DV);
      }
      if (this.t == 0) {
        return -1;
      }
    }
    else {
      if (this.t == 1) {
        return int(this.a[0]);
      }
      if (this.t == 0) {
        return 0;
      }
    }
    return (this.a[1] & (1 << 32 - BigInteger.DB) - 1) << BigInteger.DB | this.a[0];
  }

  byteValue(): number {
    return this.t == 0 ? int(this.s) : int(this.a[0] << 24 >> 24);
  }

  shortValue(): number {
    return this.t == 0 ? int(this.s) : int(this.a[0] << 16 >> 16);
  }

  chunkSize(r: number): number {
    r = +r;
    return int(Math.floor(Math.LN2 * BigInteger.DB / Math.log(r)));
  }

  sigNum(): number {
    if (this.s < 0) {
      return -1;
    }
    if (this.t <= 0 || this.t == 1 && this.a[0] <= 0) {
      return 0;
    }
    return 1;
  }

  toRadix(b: number = 10): string {
    b >>>= 0;
    if (this.sigNum() == 0 || b < 2 || b > 32) {
      return "0";
    }
    var cs: number = this.chunkSize(b);
    var a: number = Math.pow(b, cs);
    var d: BigInteger = BigInteger.nbv(a);
    var y: BigInteger = this.nbi();
    var z: BigInteger = this.nbi();
    var r: string = "";
    this.divRemTo(d, y, z);
    while (y.sigNum() > 0) {
      r = (a + z.intValue()).toString(b).substr(1) + r;
      y.divRemTo(d, y, z);
    }
    return z.intValue().toString(b) + r;
  }

  fromRadix(s: string, b: number = 10): void {
    b |= 0;
    var x: number = 0;
    this.fromInt(0);
    var cs: number = this.chunkSize(b);
    var d: number = Math.pow(b, cs);
    var mi: boolean = false;
    var j: number = 0;
    var w: number = 0;
    for (var i: number = 0; i < s.length; i++) {
      x = this.intAt(s, i);
      if (x < 0) {
        if (s.charAt(i) == "-" && this.sigNum() == 0) {
          mi = true;
        }
      }
      else {
        w = b * w + x;
        if (++j >= cs) {
          this.dMultiply(d);
          this.dAddOffset(w, 0);
          j = 0;
          w = 0;
        }
      }
    }
    if (j > 0) {
      this.dMultiply(Math.pow(b, j));
      this.dAddOffset(w, 0);
    }
    if (mi) {
      BigInteger.ZERO.subTo(this, this);
    }
  }

  toByteArray(): ByteArray {
    var d: number = 0;
    var i: number = this.t;
    var r: ByteArray = new ByteArray();
    r.$setAt(0, this.s);
    var p: number = BigInteger.DB - i * BigInteger.DB % 8;
    var k: number = 0;
    if (i-- > 0) {
      if (p < BigInteger.DB && (d = this.a[i] >> p) != (this.s & BigInteger.DM) >> p) {
        var _loc6_: any = k++;
        r.$setAt(_loc6_, d | this.s << BigInteger.DB - p);
      }
      while (i >= 0) {
        if (p < 8) {
          d = (this.a[i] & (1 << p) - 1) << 8 - p;
          d |= this.a[--i] >> (p = p + (BigInteger.DB - 8));
        }
        else {
          d = this.a[i] >> (p = p - 8) & 255;
          if (p <= 0) {
            p += BigInteger.DB;
            i--;
          }
        }
        if ((d & 128) != 0) {
          d |= -256;
        }
        if (k == 0 && (this.s & 128) != (d & 128)) {
          k++;
        }
        if (k > 0 || d != this.s) {
          _loc6_ = k++;
          r.$setAt(_loc6_, d);
        }
      }
    }
    return r;
  }

  equals(a: BigInteger): boolean {
    return this.compareTo(a) == 0;
  }

  min(a: BigInteger): BigInteger {
    return this.compareTo(a) < 0 ? this : a;
  }

  max(a: BigInteger): BigInteger {
    return this.compareTo(a) > 0 ? this : a;
  }

  bitwiseTo(a: BigInteger, op: Function, r: BigInteger): void {
    var i: number = 0;
    var f: number = 0;
    var m: number = int(Math.min(a.t, this.t));
    for (i = 0; i < m; i++) {
      r.a[i] = op(this.a[i], a.a[i]);
    }
    if (a.t < this.t) {
      f = a.s & BigInteger.DM;
      for (i = m; i < this.t; i++) {
        r.a[i] = op(this.a[i], f);
      }
      r.t = this.t;
    }
    else {
      f = this.s & BigInteger.DM;
      for (i = m; i < a.t; i++) {
        r.a[i] = op(f, a.a[i]);
      }
      r.t = a.t;
    }
    r.s = int(op(this.s, a.s));
    r.clamp();
  }

  op_and(x: number, y: number): number {
    x |= 0; y |= 0;
    return x & y;
  }

  and(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.bitwiseTo(a, $m(this, "op_and"), r);
    return r;
  }

  op_or(x: number, y: number): number {
    x |= 0; y |= 0;
    return x | y;
  }

  or(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.bitwiseTo(a, $m(this, "op_or"), r);
    return r;
  }

  op_xor(x: number, y: number): number {
    x |= 0; y |= 0;
    return x ^ y;
  }

  xor(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.bitwiseTo(a, $m(this, "op_xor"), r);
    return r;
  }

  op_andnot(x: number, y: number): number {
    x |= 0; y |= 0;
    return x & ~y;
  }

  andNot(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.bitwiseTo(a, $m(this, "op_andnot"), r);
    return r;
  }

  not(): BigInteger {
    var r: BigInteger = new BigInteger();
    for (var i: number = 0; i < this.t; i++) {
      $dset(r, i, BigInteger.DM & ~this.a[i]);
    }
    r.t = this.t;
    r.s = ~this.s;
    return r;
  }

  shiftLeft(n: number): BigInteger {
    n |= 0;
    var r: BigInteger = new BigInteger();
    if (n < 0) {
      this.rShiftTo(-n, r);
    }
    else {
      this.lShiftTo(n, r);
    }
    return r;
  }

  shiftRight(n: number): BigInteger {
    n |= 0;
    var r: BigInteger = new BigInteger();
    if (n < 0) {
      this.lShiftTo(-n, r);
    }
    else {
      this.rShiftTo(n, r);
    }
    return r;
  }

  lbit(x: number): number {
    x |= 0;
    if (x == 0) {
      return -1;
    }
    var r: number = 0;
    if ((x & 65535) == 0) {
      x >>= 16;
      r += 16;
    }
    if ((x & 255) == 0) {
      x >>= 8;
      r += 8;
    }
    if ((x & 15) == 0) {
      x >>= 4;
      r += 4;
    }
    if ((x & 3) == 0) {
      x >>= 2;
      r += 2;
    }
    if ((x & 1) == 0) {
      r++;
    }
    return r;
  }

  getLowestSetBit(): number {
    for (var i: number = 0; i < this.t; i++) {
      if (this.a[i] != 0) {
        return i * BigInteger.DB + this.lbit(this.a[i]);
      }
    }
    if (this.s < 0) {
      return this.t * BigInteger.DB;
    }
    return -1;
  }

  cbit(x: number): number {
    x |= 0;
    for (var r: number = 0; x != 0; ) {
      x &= x - 1;
      r++;
    }
    return r;
  }

  bitCount(): number {
    var r: number = 0;
    var x: number = this.s & BigInteger.DM;
    for (var i: number = 0; i < this.t; i++) {
      r += this.cbit(this.a[i] ^ x);
    }
    return r;
  }

  testBit(n: number): boolean {
    n |= 0;
    var j: number = int(Math.floor(n / BigInteger.DB));
    if (j >= this.t) {
      return this.s != 0;
    }
    return (this.a[j] & 1 << n % BigInteger.DB) != 0;
  }

  changeBit(n: number, op: Function): BigInteger {
    n |= 0;
    var r: BigInteger = BigInteger.ONE.shiftLeft(n);
    this.bitwiseTo(r, op, r);
    return r;
  }

  setBit(n: number): BigInteger {
    n |= 0;
    return this.changeBit(n, $m(this, "op_or"));
  }

  clearBit(n: number): BigInteger {
    n |= 0;
    return this.changeBit(n, $m(this, "op_andnot"));
  }

  flipBit(n: number): BigInteger {
    n |= 0;
    return this.changeBit(n, $m(this, "op_xor"));
  }

  addTo(a: BigInteger, r: BigInteger): void {
    var i: number = 0;
    var c: number = 0;
    var m: number = int(Math.min(a.t, this.t));
    while (i < m) {
      c = int(c + (this.a[i] + a.a[i]));
      var _loc6_: any = i++;
      r.a[_loc6_] = c & BigInteger.DM;
      c >>= BigInteger.DB;
    }
    if (a.t < this.t) {
      c += a.s;
      while (i < this.t) {
        c = int(c + this.a[i]);
        _loc6_ = i++;
        r.a[_loc6_] = c & BigInteger.DM;
        c >>= BigInteger.DB;
      }
      c += this.s;
    }
    else {
      c += this.s;
      while (i < a.t) {
        c = int(c + a.a[i]);
        _loc6_ = i++;
        r.a[_loc6_] = c & BigInteger.DM;
        c >>= BigInteger.DB;
      }
      c += a.s;
    }
    r.s = c < 0 ? int(-1) : int(0);
    if (c > 0) {
      _loc6_ = i++;
      r.a[_loc6_] = c;
    }
    else if (c < -1) {
      _loc6_ = i++;
      r.a[_loc6_] = BigInteger.DV + c;
    }
    r.t = i;
    r.clamp();
  }

  add(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.addTo(a, r);
    return r;
  }

  subtract(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.subTo(a, r);
    return r;
  }

  multiply(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.multiplyTo(a, r);
    return r;
  }

  divide(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.divRemTo(a, r, null);
    return r;
  }

  remainder(a: BigInteger): BigInteger {
    var r: BigInteger = new BigInteger();
    this.divRemTo(a, null, r);
    return r;
  }

  divideAndRemainder(a: BigInteger): any[] {
    var q: BigInteger = new BigInteger();
    var r: BigInteger = new BigInteger();
    this.divRemTo(a, q, r);
    return [q, r];
  }

  dMultiply(n: number): void {
    n |= 0;
    this.a[this.t] = this.am(0, n - 1, this, 0, 0, this.t);
    ++this.t;
    this.clamp();
  }

  dAddOffset(n: number, w: number): void {
    n |= 0; w |= 0;
    while (this.t <= w) {
      var _loc3_: any = this.t++;
      this.a[_loc3_] = 0;
    }
    this.a[w] += n;
    while (this.a[w] >= BigInteger.DV) {
      this.a[w] -= BigInteger.DV;
      if (++w >= this.t) {
        _loc3_ = this.t++;
        this.a[_loc3_] = 0;
      }
      ++this.a[w];
    }
  }

  pow(e: number): BigInteger {
    e |= 0;
    return this.exp(e, new NullReduction());
  }

  multiplyLowerTo(a: BigInteger, n: number, r: BigInteger): void {
    n |= 0;
    var j: number = 0;
    var i: number = int(Math.min(this.t + a.t, n));
    r.s = 0;
    r.t = i;
    while (i > 0) {
      var _loc6_: any = --i;
      r.a[_loc6_] = 0;
    }
    for (j = r.t - this.t; i < j; i++) {
      r.a[i + this.t] = this.am(0, a.a[i], r, i, 0, this.t);
    }
    for (j = int(Math.min(a.t, n)); i < j; i++) {
      this.am(0, a.a[i], r, i, 0, n - i);
    }
    r.clamp();
  }

  multiplyUpperTo(a: BigInteger, n: number, r: BigInteger): void {
    n |= 0;
    n--;
    var i: number = r.t = this.t + a.t - n;
    r.s = 0;
    while (--i >= 0) {
      r.a[i] = 0;
    }
    for (i = int(Math.max(n - this.t, 0)); i < a.t; i++) {
      r.a[this.t + i - n] = this.am(n - i, a.a[i], r, 0, 0, this.t + i - n);
    }
    r.clamp();
    r.drShiftTo(1, r);
  }

  modPow(e: BigInteger, m: BigInteger): BigInteger {
    var k: number = 0;
    var z: IReduction = null;
    var w: number = 0;
    var t: BigInteger = null;
    var g2: BigInteger = null;
    var i: number = e.bitLength();
    var r: BigInteger = BigInteger.nbv(1);
    if (i <= 0) {
      return r;
    }
    if (i < 18) {
      k = 1;
    }
    else if (i < 48) {
      k = 3;
    }
    else if (i < 144) {
      k = 4;
    }
    else if (i < 768) {
      k = 5;
    }
    else {
      k = 6;
    }
    if (i < 8) {
      z = new ClassicReduction(m);
    }
    else if (m.isEven()) {
      z = new BarrettReduction(m);
    }
    else {
      z = new MontgomeryReduction(m);
    }
    var g: any[] = [];
    var n: number = 3;
    var k1: number = k - 1;
    var km: number = (1 << k) - 1;
    g[1] = z.convert(this);
    if (k > 1) {
      g2 = new BigInteger();
      z.sqrTo(g[1], g2);
      while (n <= km) {
        g[n] = new BigInteger();
        z.mulTo(g2, g[n - 2], g[n]);
        n += 2;
      }
    }
    var j: number = e.t - 1;
    var is1: boolean = true;
    var r2: BigInteger = new BigInteger();
    i = this.nbits(e.a[j]) - 1;
    while (j >= 0) {
      if (i >= k1) {
        w = e.a[j] >> i - k1 & km;
      }
      else {
        w = (e.a[j] & (1 << i + 1) - 1) << k1 - i;
        if (j > 0) {
          w |= e.a[j - 1] >> BigInteger.DB + i - k1;
        }
      }
      n = k;
      while ((w & 1) == 0) {
        w >>= 1;
        n--;
      }
      if ((i = i - n) < 0) {
        i += BigInteger.DB;
        j--;
      }
      if (is1) {
        g[w].copyTo(r);
        is1 = false;
      }
      else {
        while (n > 1) {
          z.sqrTo(r, r2);
          z.sqrTo(r2, r);
          n -= 2;
        }
        if (n > 0) {
          z.sqrTo(r, r2);
        }
        else {
          t = r;
          r = r2;
          r2 = t;
        }
        z.mulTo(r2, g[w], r);
      }
      while (j >= 0 && (e.a[j] & 1 << i) == 0) {
        z.sqrTo(r, r2);
        t = r;
        r = r2;
        r2 = t;
        if (--i < 0) {
          i = BigInteger.DB - 1;
          j--;
        }
      }
    }
    return z.revert(r);
  }

  gcd(a: BigInteger): BigInteger {
    var t: BigInteger = null;
    var x: BigInteger = this.s < 0 ? this.negate() : this.clone();
    var y: BigInteger = a.s < 0 ? a.negate() : a.clone();
    if (x.compareTo(y) < 0) {
      t = x;
      x = y;
      y = t;
    }
    var i: number = x.getLowestSetBit();
    var g: number = y.getLowestSetBit();
    if (g < 0) {
      return x;
    }
    if (i < g) {
      g = i;
    }
    if (g > 0) {
      x.rShiftTo(g, x);
      y.rShiftTo(g, y);
    }
    while (x.sigNum() > 0) {
      if ((i = x.getLowestSetBit()) > 0) {
        x.rShiftTo(i, x);
      }
      if ((i = y.getLowestSetBit()) > 0) {
        y.rShiftTo(i, y);
      }
      if (x.compareTo(y) >= 0) {
        x.subTo(y, x);
        x.rShiftTo(1, x);
      }
      else {
        y.subTo(x, y);
        y.rShiftTo(1, y);
      }
    }
    if (g > 0) {
      y.lShiftTo(g, y);
    }
    return y;
  }

  modInt(n: number): number {
    n |= 0;
    var i: number = 0;
    if (n <= 0) {
      return 0;
    }
    var d: number = BigInteger.DV % n;
    var r: number = this.s < 0 ? int(n - 1) : int(0);
    if (this.t > 0) {
      if (d == 0) {
        r = int(this.a[0] % n);
      }
      else {
        for (i = this.t - 1; i >= 0; i--) {
          r = int((d * r + this.a[i]) % n);
        }
      }
    }
    return r;
  }

  modInverse(m: BigInteger): BigInteger {
    var ac: boolean = m.isEven();
    if (this.isEven() && ac || m.sigNum() == 0) {
      return BigInteger.ZERO;
    }
    var u: BigInteger = m.clone();
    var v: BigInteger = this.clone();
    var a: BigInteger = BigInteger.nbv(1);
    var b: BigInteger = BigInteger.nbv(0);
    var c: BigInteger = BigInteger.nbv(0);
    var d: BigInteger = BigInteger.nbv(1);
    while (u.sigNum() != 0) {
      while (u.isEven()) {
        u.rShiftTo(1, u);
        if (ac) {
          if (!a.isEven() || !b.isEven()) {
            a.addTo(this, a);
            b.subTo(m, b);
          }
          a.rShiftTo(1, a);
        }
        else if (!b.isEven()) {
          b.subTo(m, b);
        }
        b.rShiftTo(1, b);
      }
      while (v.isEven()) {
        v.rShiftTo(1, v);
        if (ac) {
          if (!c.isEven() || !d.isEven()) {
            c.addTo(this, c);
            d.subTo(m, d);
          }
          c.rShiftTo(1, c);
        }
        else if (!d.isEven()) {
          d.subTo(m, d);
        }
        d.rShiftTo(1, d);
      }
      if (u.compareTo(v) >= 0) {
        u.subTo(v, u);
        if (ac) {
          a.subTo(c, a);
        }
        b.subTo(d, b);
      }
      else {
        v.subTo(u, v);
        if (ac) {
          c.subTo(a, c);
        }
        d.subTo(b, d);
      }
    }
    if (v.compareTo(BigInteger.ONE) != 0) {
      return BigInteger.ZERO;
    }
    if (d.compareTo(m) >= 0) {
      return d.subtract(m);
    }
    if (d.sigNum() < 0) {
      d.addTo(m, d);
      if (d.sigNum() < 0) {
        return d.add(m);
      }
      return d;
    }
    return d;
  }

  isProbablePrime(t: number): boolean {
    t |= 0;
    var i: number = 0;
    var m: number = 0;
    var j: number = 0;
    var x: BigInteger = this.abs();
    if (x.t == 1 && x.a[0] <= BigInteger.lowprimes[BigInteger.lowprimes.length - 1]) {
      for (i = 0; i < BigInteger.lowprimes.length; i++) {
        if (x[0] == BigInteger.lowprimes[i]) {
          return true;
        }
      }
      return false;
    }
    if (x.isEven()) {
      return false;
    }
    i = 1;
    while (i < BigInteger.lowprimes.length) {
      m = int(BigInteger.lowprimes[i]);
      j = i + 1;
      while (j < BigInteger.lowprimes.length && m < BigInteger.lplim) {
        m = int(m * BigInteger.lowprimes[j++]);
      }
      m = x.modInt(m);
      while (i < j) {
        if (m % BigInteger.lowprimes[i++] == 0) {
          return false;
        }
      }
    }
    return x.millerRabin(t);
  }

  millerRabin(t: number): boolean {
    t |= 0;
    var y: BigInteger = null;
    var j: number = 0;
    var n1: BigInteger = this.subtract(BigInteger.ONE);
    var k: number = n1.getLowestSetBit();
    if (k <= 0) {
      return false;
    }
    var r: BigInteger = n1.shiftRight(k);
    t = t + 1 >> 1;
    if (t > BigInteger.lowprimes.length) {
      t = BigInteger.lowprimes.length;
    }
    var a: BigInteger = new BigInteger();
    for (var i: number = 0; i < t; i++) {
      a.fromInt(BigInteger.lowprimes[i]);
      y = a.modPow(r, this);
      if (y.compareTo(BigInteger.ONE) != 0 && y.compareTo(n1) != 0) {
        j = 1;
        while (j++ < k && y.compareTo(n1) != 0) {
          y = y.modPowInt(2, this);
          if (y.compareTo(BigInteger.ONE) == 0) {
            return false;
          }
        }
        if (y.compareTo(n1) != 0) {
          return false;
        }
      }
    }
    return true;
  }

  primify(bits: number, t: number): void {
    bits |= 0; t |= 0;
    if (!this.testBit(bits - 1)) {
      this.bitwiseTo(BigInteger.ONE.shiftLeft(bits - 1), $m(this, "op_or"), this);
    }
    if (this.isEven()) {
      this.dAddOffset(1, 0);
    }
    while (!this.isProbablePrime(t)) {
      for (this.dAddOffset(2, 0); this.bitLength() > bits; ) {
        this.subTo(BigInteger.ONE.shiftLeft(bits - 1), this);
      }
    }
  }

}
$class(BigInteger, "com.hurlant.math.BigInteger", {
  fields(this: BigInteger) {
    this.t ??= 0;
    this.s ??= 0;
    this.a ??= null;
  },
  describe: "v:t:int",
});
$statics(BigInteger, ["DV","DM","FV","F1","F2","ZERO","ONE","lplim"], () => {
  BigInteger.DV = 1 << BigInteger.DB;
  BigInteger.DM = BigInteger.DV - 1;
  BigInteger.FV = Math.pow(2, BigInteger.BI_FP);
  BigInteger.F1 = BigInteger.BI_FP - BigInteger.DB;
  BigInteger.F2 = 2 * BigInteger.DB - BigInteger.BI_FP;
  BigInteger.ZERO = BigInteger.nbv(0);
  BigInteger.ONE = BigInteger.nbv(1);
  BigInteger.lplim = int((1 << 26) / BigInteger.lowprimes[BigInteger.lowprimes.length - 1]);
});
