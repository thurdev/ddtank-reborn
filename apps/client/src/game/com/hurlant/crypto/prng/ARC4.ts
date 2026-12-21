// Gerado de `com/hurlant/crypto/prng/ARC4.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int, uint } from "@ddt/flash/as3";
import { IPRNG } from "./IPRNG";
import { IStreamCipher } from "../symmetric/IStreamCipher";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Memory } from "../../util/Memory";

export class ARC4 {
  declare S: ByteArray;
  declare i: number;
  declare j: number;
  declare psize: number;

  constructor(key: ByteArray = null) {
    $init(this);
    this.S = new ByteArray();
    if (key) {
      this.init(key);
    }
  }

  decrypt(block: ByteArray): void {
    this.encrypt(block);
  }

  init(key: ByteArray): void {
    var i: number = 0;
    var j: number = 0;
    var t: number = 0;
    for (i = 0; i < 256; i++) {
      this.S.$setAt(i, i);
    }
    j = 0;
    for (i = 0; i < 256; i++) {
      j = j + this.S.$get(i) + key.$get(i % key.length) & 255;
      t = int(this.S.$get(i));
      this.S.$setAt(i, this.S.$get(j));
      this.S.$setAt(j, t);
    }
    this.i = 0;
    this.j = 0;
  }

  dispose(): void {
    var i: number = 0;
    i = 0;
    if (this.S != null) {
      for (i = 0; i < this.S.length; i++) {
        this.S.$setAt(i, Math.random() * 256);
      }
      this.S.length = 0;
      this.S = null;
    }
    this.i = 0;
    this.j = 0;
    Memory.gc();
  }

  encrypt(block: ByteArray): void {
    var i: number = 0;
    i = 0;
    while (i < block.length) {
      var _loc3_: any = i++;
      block.$setAt(_loc3_, block.$get(i++) ^ this.next());
    }
  }

  next(): number {
    var t: number = 0;
    this.i = this.i + 1 & 255;
    this.j = this.j + this.S.$get(this.i) & 255;
    t = int(this.S.$get(this.i));
    this.S.$setAt(this.i, this.S.$get(this.j));
    this.S.$setAt(this.j, t);
    return uint(this.S.$get(t + this.S.$get(this.i) & 255));
  }

  getBlockSize(): number {
    return 1;
  }

  getPoolSize(): number {
    return this.psize;
  }

  toString(): string {
    return "rc4";
  }

}
$class(ARC4, "com.hurlant.crypto.prng.ARC4", {
  implements: [IPRNG, IStreamCipher],
  fields(this: ARC4) {
    this.S ??= null;
    this.i = 0;
    this.j = 0;
    this.psize = 256;
    this.i = 0;
    this.j = 0;
  },
});
