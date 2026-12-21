// Gerado de `com/hurlant/util/Memory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { LocalConnection } from "@ddt/flash/net/LocalConnection";
import { System } from "@ddt/flash/system/System";

export class Memory {
  constructor() {
    $init(this);
  }

  static gc(): void {
    try {
      new LocalConnection().connect("foo");
      new LocalConnection().connect("foo");
    } catch (e: any) {
    }
  }

  static get used(): number {
    return System.totalMemory;
  }

}
$class(Memory, "com.hurlant.util.Memory");
