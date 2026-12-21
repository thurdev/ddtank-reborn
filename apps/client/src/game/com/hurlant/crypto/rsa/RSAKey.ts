// Gerado de `com/hurlant/crypto/rsa/RSAKey.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int, trace, uint } from "@ddt/flash/as3";
import { BigInteger } from "../../math/BigInteger";
import { Random } from "../prng/Random";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Memory } from "../../util/Memory";

export class RSAKey {
  declare dmp1: BigInteger;
  declare canDecrypt: boolean;
  declare d: BigInteger;
  declare e: number;
  declare dmq1: BigInteger;
  declare n: BigInteger;
  declare p: BigInteger;
  declare q: BigInteger;
  declare canEncrypt: boolean;
  declare coeff: BigInteger;

  constructor(N: BigInteger, E: number, D: BigInteger = null, P: BigInteger = null, Q: BigInteger = null, DP: BigInteger = null, DQ: BigInteger = null, C: BigInteger = null) {
    E |= 0;
    $init(this);
    this.n = N;
    this.e = E;
    this.d = D;
    this.p = P;
    this.q = Q;
    this.dmp1 = DP;
    this.dmq1 = DQ;
    this.coeff = C;
    this.canEncrypt = this.n != null && this.e != 0;
    this.canDecrypt = this.canEncrypt && this.d != null;
  }

  static bigRandom(bits: number, rnd: Random): BigInteger {
    bits |= 0;
    var x: ByteArray = null;
    var b: BigInteger = null;
    if (bits < 2) {
      return BigInteger.nbv(1);
    }
    x = new ByteArray();
    rnd.nextBytes(x, bits >> 3);
    x.position = 0;
    b = new BigInteger(x);
    b.primify(bits, 1);
    return b;
  }

  static parsePublicKey(N: string, E: string): RSAKey {
    return new RSAKey(new BigInteger(N, 16), parseInt(E, 16));
  }

  static generate(B: number, E: string): RSAKey {
    B >>>= 0;
    var rng: Random = null;
    var qs: number = 0;
    var key: RSAKey = null;
    var ee: BigInteger = null;
    var p1: BigInteger = null;
    var q1: BigInteger = null;
    var phi: BigInteger = null;
    var t: BigInteger = null;
    rng = new Random();
    qs = uint(B >> 1);
    key = new RSAKey(null, 0, null);
    key.e = int(parseInt(E, 16));
    ee = new BigInteger(E, 16);
    do {
      do {
        key.p = RSAKey.bigRandom(B - qs, rng);
      }
      while (!(key.p.subtract(BigInteger.ONE).gcd(ee).compareTo(BigInteger.ONE) == 0 && key.p.isProbablePrime(10)));
      do {
        key.q = RSAKey.bigRandom(qs, rng);
      }
      while (!(key.q.subtract(BigInteger.ONE).gcd(ee).compareTo(BigInteger.ONE) == 0 && key.q.isProbablePrime(10)));
      if (key.p.compareTo(key.q) <= 0) {
        t = key.p;
        key.p = key.q;
        key.q = t;
      }
      p1 = key.p.subtract(BigInteger.ONE);
      q1 = key.q.subtract(BigInteger.ONE);
      phi = p1.multiply(q1);
    }
    while (phi.gcd(ee).compareTo(BigInteger.ONE) != 0);
    key.n = key.p.multiply(key.q);
    key.d = ee.modInverse(phi);
    key.dmp1 = key.d.mod(p1);
    key.dmq1 = key.d.mod(q1);
    key.coeff = key.q.modInverse(key.p);
    return key;
  }

  static parsePrivateKey(N: string, E: string, D: string, P: string = null, Q: string = null, DMP1: string = null, DMQ1: string = null, IQMP: string = null): RSAKey {
    if (P == null) {
      return new RSAKey(new BigInteger(N, 16), parseInt(E, 16), new BigInteger(D, 16));
    }
    return new RSAKey(new BigInteger(N, 16), parseInt(E, 16), new BigInteger(D, 16), new BigInteger(P, 16), new BigInteger(Q, 16), new BigInteger(DMP1, 16), new BigInteger(DMQ1), new BigInteger(IQMP));
  }

  verify(src: ByteArray, dst: ByteArray, length: number, pad: Function = null): void {
    length >>>= 0;
    this._decrypt($m(this, "doPublic"), src, dst, length, pad, 1);
  }

  dump(): string {
    var s: string = null;
    s = "N=" + this.n.toString(16) + "\n" + "E=" + this.e.toString(16) + "\n";
    if (this.canDecrypt) {
      s += "D=" + this.d.toString(16) + "\n";
      if (this.p != null && this.q != null) {
        s += "P=" + this.p.toString(16) + "\n";
        s += "Q=" + this.q.toString(16) + "\n";
        s += "DMP1=" + this.dmp1.toString(16) + "\n";
        s += "DMQ1=" + this.dmq1.toString(16) + "\n";
        s += "IQMP=" + this.coeff.toString(16) + "\n";
      }
    }
    return s;
  }

  doPrivate2(x: BigInteger): BigInteger {
    var xp: BigInteger = null;
    var xq: BigInteger = null;
    var r: BigInteger = null;
    if (this.p == null && this.q == null) {
      return x.modPow(this.d, this.n);
    }
    xp = x.mod(this.p).modPow(this.dmp1, this.p);
    xq = x.mod(this.q).modPow(this.dmq1, this.q);
    while (xp.compareTo(xq) < 0) {
      xp = xp.add(this.p);
    }
    return xp.subtract(xq).multiply(this.coeff).mod(this.p).multiply(this.q).add(xq);
  }

  decrypt(src: ByteArray, dst: ByteArray, length: number, pad: Function = null): void {
    length >>>= 0;
    this._decrypt($m(this, "doPrivate2"), src, dst, length, pad, 2);
  }

  _decrypt(op: Function, src: ByteArray, dst: ByteArray, length: number, pad: Function, padType: number): void {
    length >>>= 0; padType |= 0;
    var bl: number = 0;
    var end: number = 0;
    var block: BigInteger = null;
    var chunk: BigInteger = null;
    var b: ByteArray = null;
    if (pad == null) {
      pad = $m(this, "pkcs1unpad");
    }
    if (src.position >= src.length) {
      src.position = 0;
    }
    bl = this.getBlockSize();
    end = src.position + length;
    while (src.position < end) {
      block = new BigInteger(src, length);
      chunk = op(block);
      b = pad(chunk, bl);
      dst.writeBytes(b);
    }
  }

  doPublic(x: BigInteger): BigInteger {
    return x.modPowInt(this.e, this.n);
  }

  dispose(): void {
    this.e = 0;
    this.n.dispose();
    this.n = null;
    Memory.gc();
  }

  _encrypt(op: Function, src: ByteArray, dst: ByteArray, length: number, pad: Function, padType: number): void {
    length >>>= 0; padType |= 0;
    var bl: number = 0;
    var end: number = 0;
    var block: BigInteger = null;
    var chunk: BigInteger = null;
    if (pad == null) {
      pad = $m(this, "pkcs1pad");
    }
    if (src.position >= src.length) {
      src.position = 0;
    }
    bl = this.getBlockSize();
    end = src.position + length;
    while (src.position < end) {
      block = new BigInteger(pad(src, end, bl, padType), bl);
      chunk = op(block);
      chunk.toArray(dst);
    }
  }

  rawpad(src: ByteArray, end: number, n: number): ByteArray {
    end |= 0; n >>>= 0;
    return src;
  }

  encrypt(src: ByteArray, dst: ByteArray, length: number, pad: Function = null): void {
    length >>>= 0;
    this._encrypt($m(this, "doPublic"), src, dst, length, pad, 2);
  }

  pkcs1pad(src: ByteArray, end: number, n: number, type: number = 2): ByteArray {
    end |= 0; n >>>= 0; type >>>= 0;
    var out: ByteArray = null;
    var p: number = 0;
    var i: number = 0;
    var rng: Random = null;
    var x: number = 0;
    out = new ByteArray();
    p = src.position;
    end = int(Math.min(end, src.length, p + n - 11));
    src.position = uint(end);
    i = end - 1;
    while (i >= p && n > 11) {
      out.$setAt(--n, src.$get(i--));
    }
    out.$setAt(--n, 0);
    rng = new Random();
    while (n > 2) {
      for (x = 0; x == 0; ) {
        x = type == 2 ? int(rng.nextByte()) : int(255);
      }
      out.$setAt(--n, x);
    }
    out.$setAt(--n, type);
    var _loc12_: any = --n;
    out.$setAt(_loc12_, 0);
    return out;
  }

  pkcs1unpad(src: BigInteger, n: number, type: number = 2): ByteArray {
    n >>>= 0; type >>>= 0;
    var b: ByteArray = null;
    var out: ByteArray = null;
    var i: number = 0;
    b = src.toByteArray();
    out = new ByteArray();
    i = 0;
    while (i < b.length && b.$get(i) == 0) {
      i++;
    }
    if (b.length - i != n - 1 || b.$get(i) > 2) {
      trace("PKCS#1 unpad: i=" + i + ", expected b[i]==[0,1,2], got b[i]=" + b.$get(i).toString(16));
      return null;
    }
    i++;
    while (b.$get(i) != 0) {
      if (++i >= b.length) {
        trace("PKCS#1 unpad: i=" + i + ", b[i-1]!=0 (=" + b.$get(i - 1).toString(16) + ")");
        return null;
      }
    }
    while (++i < b.length) {
      out.writeByte(b.$get(i));
    }
    out.position = 0;
    return out;
  }

  getBlockSize(): number {
    return uint((this.n.bitLength() + 7) / 8);
  }

  toString(): string {
    return "rsa";
  }

  sign(src: ByteArray, dst: ByteArray, length: number, pad: Function = null): void {
    length >>>= 0;
    this._encrypt($m(this, "doPrivate2"), src, dst, length, pad, 1);
  }

  doPrivate(x: BigInteger): BigInteger {
    var xp: BigInteger = null;
    var xq: BigInteger = null;
    if (this.p == null || this.q == null) {
      return x.modPow(this.d, this.n);
    }
    xp = x.mod(this.p).modPow(this.dmp1, this.p);
    xq = x.mod(this.q).modPow(this.dmq1, this.q);
    while (xp.compareTo(xq) < 0) {
      xp = xp.add(this.p);
    }
    return xp.subtract(xq).multiply(this.coeff).mod(this.p).multiply(this.q).add(xq);
  }

}
$class(RSAKey, "com.hurlant.crypto.rsa.RSAKey", {
  fields(this: RSAKey) {
    this.dmp1 ??= null;
    this.canDecrypt ??= false;
    this.d ??= null;
    this.e ??= 0;
    this.dmq1 ??= null;
    this.n ??= null;
    this.p ??= null;
    this.q ??= null;
    this.canEncrypt ??= false;
    this.coeff ??= null;
  },
  describe: "v:dmp1:com.hurlant.math::BigInteger;v:d:com.hurlant.math::BigInteger;v:e:int;v:dmq1:com.hurlant.math::BigInteger;v:n:com.hurlant.math::BigInteger;v:p:com.hurlant.math::BigInteger;v:q:com.hurlant.math::BigInteger;v:coeff:com.hurlant.math::BigInteger",
});
