// Gerado de `ddt/display/BitmapObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { BitmapManager } from "../manager/BitmapManager";

export class BitmapObject extends BitmapData {
  declare linkName: string;
  declare linkCount: number;
  declare manager: BitmapManager;

  constructor(param1: number, param2: number, param3: boolean = true, param4: number = 4.294967295E9) {
    param1 |= 0; param2 |= 0; param4 >>>= 0;
    super(param1, param2, param3, param4);
    $init(this);
  }

  dispose(): void {
    --this.linkCount;
  }

  destory(): void {
    this.manager = null;
    super.dispose();
  }

}
$class(BitmapObject, "ddt.display.BitmapObject", {
  implements: [Disposeable],
  fields(this: BitmapObject) {
    this.linkName = "BitmapObject";
    this.linkCount = 0;
    this.manager ??= null;
  },
  describe: "v:linkName:String;v:linkCount:int;v:manager:ddt.manager::BitmapManager",
});
