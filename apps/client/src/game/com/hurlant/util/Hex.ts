// Gerado de `com/hurlant/util/Hex.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";

export class Hex {
  constructor() {
    $init(this);
  }

  static fromString(str: string, colons: boolean = false): string {
    var a: ByteArray = null;
    a = new ByteArray();
    a.writeUTFBytes(str);
    return Hex.fromArray(a, colons);
  }

  static toString(hex: string): string {
    var a: ByteArray = null;
    a = Hex.toArray(hex);
    return a.readUTFBytes(a.length);
  }

  static toArray(hex: string): ByteArray {
    var a: ByteArray = null;
    var i: number = 0;
    hex = hex.replace(/\s|:/gm, "");
    a = new ByteArray();
    if ((hex.length & 1) === 1) {
      hex = "0" + hex;
    }
    for (i = 0; i < hex.length; i += 2) {
      a.$setAt(i / 2, parseInt(hex.substr(i, 2), 16));
    }
    return a;
  }

  static fromArray(array: ByteArray, colons: boolean = false): string {
    var s: string = null;
    var i: number = 0;
    s = "";
    for (i = 0; i < array.length; i++) {
      s += ("0" + array.$get(i).toString(16)).substr(-2, 2);
      if (colons) {
        if (i < array.length - 1) {
          s += ":";
        }
      }
    }
    return s;
  }

}
$class(Hex, "com.hurlant.util.Hex");
