// Gerado de `com/hurlant/crypto/prng/Random.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, int, uint } from "@ddt/flash/as3";
import { IPRNG } from "./IPRNG";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ARC4 } from "./ARC4";
import { Memory } from "../../util/Memory";
import { Font } from "@ddt/flash/text/Font";
import { System } from "@ddt/flash/system/System";
import { Capabilities } from "@ddt/flash/system/Capabilities";
import { getTimer } from "@ddt/flash/utils/functions";

export class Random {
  declare psize: number;
  declare ready: boolean;
  declare seeded: boolean;
  declare state: IPRNG;
  declare pool: ByteArray;
  declare pptr: number;

  constructor(prng: any = null) {
    $init(this);
    var t: number = 0;
    if (prng == null) {
      prng = ARC4;
    }
    this.state = $as(new prng(), IPRNG);
    this.psize = this.state.getPoolSize();
    this.pool = new ByteArray();
    this.pptr = 0;
    while (this.pptr < this.psize) {
      t = uint(65536 * Math.random());
      var _loc3_: any = this.pptr++;
      this.pool.$setAt(_loc3_, t >>> 8);
      var _loc4_: any = this.pptr++;
      this.pool.$setAt(_loc4_, t & 255);
    }
    this.pptr = 0;
    this.seed();
  }

  seed(x: number = 0): void {
    x |= 0;
    if (x == 0) {
      x = int(new Date().getTime());
    }
    var _loc2_: any = this.pptr++;
    this.pool.$setAt(_loc2_, this.pool.$get(_loc2_) ^ (x & 255));
    var _loc3_: any = this.pptr++;
    this.pool.$setAt(_loc3_, this.pool.$get(_loc2_) ^ x >> 8 & 255);
    var _loc4_: any = this.pptr++;
    this.pool.$setAt(_loc4_, this.pool.$get(_loc2_) ^ x >> 16 & 255);
    var _loc5_: any = this.pptr++;
    this.pool.$setAt(_loc5_, this.pool.$get(_loc2_) ^ x >> 24 & 255);
    this.pptr %= this.psize;
    this.seeded = true;
  }

  toString(): string {
    return "random-" + this.state.toString();
  }

  dispose(): void {
    var i: number = 0;
    for (i = 0; i < this.pool.length; i++) {
      this.pool.$setAt(i, Math.random() * 256);
    }
    this.pool.length = 0;
    this.pool = null;
    this.state.dispose();
    this.state = null;
    this.psize = 0;
    this.pptr = 0;
    Memory.gc();
  }

  autoSeed(): void {
    var b: ByteArray = null;
    var a: any[] = null;
    var f: Font = null;
    b = new ByteArray();
    b.writeUnsignedInt(System.totalMemory);
    b.writeUTF(Capabilities.serverString);
    b.writeUnsignedInt(getTimer());
    b.writeUnsignedInt(new Date().getTime());
    a = Font.enumerateFonts(true);
    for (f of $each(a)) {
      b.writeUTF(f.fontName);
      b.writeUTF(f.fontStyle);
      b.writeUTF(f.fontType);
    }
    b.position = 0;
    while (b.bytesAvailable >= 4) {
      this.seed(b.readUnsignedInt());
    }
  }

  nextByte(): number {
    if (!this.ready) {
      if (!this.seeded) {
        this.autoSeed();
      }
      this.state.init(this.pool);
      this.pool.length = 0;
      this.pptr = 0;
      this.ready = true;
    }
    return this.state.next();
  }

  nextBytes(buffer: ByteArray, length: number): void {
    length |= 0;
    while (length--) {
      buffer.writeByte(this.nextByte());
    }
  }

}
$class(Random, "com.hurlant.crypto.prng.Random", {
  fields(this: Random) {
    this.psize ??= 0;
    this.ready = false;
    this.seeded = false;
    this.state ??= null;
    this.pool ??= null;
    this.pptr ??= 0;
    this.ready = false;
    this.seeded = false;
  },
});
