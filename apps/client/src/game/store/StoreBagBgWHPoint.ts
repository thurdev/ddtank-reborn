// Gerado de `store/StoreBagBgWHPoint.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class StoreBagBgWHPoint {
  declare sequencePoint: string;

  constructor() {
    $init(this);
  }

  get pointArr(): any[] {
    return this.sequencePoint.split(/,/g);
  }

}
$class(StoreBagBgWHPoint, "store.StoreBagBgWHPoint", {
  fields(this: StoreBagBgWHPoint) {
    this.sequencePoint ??= null;
  },
  describe: "v:sequencePoint:String;a:pointArr:Array:readonly",
});
