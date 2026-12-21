// Gerado de `tofflist/data/TofflistListData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TofflistListData {
  declare list: any[];
  declare lastUpdateTime: string;

  constructor() {
    $init(this);
  }

}
$class(TofflistListData, "tofflist.data.TofflistListData", {
  fields(this: TofflistListData) {
    this.list ??= null;
    this.lastUpdateTime ??= null;
    this.list = new Array();
  },
  describe: "v:list:Array;v:lastUpdateTime:String",
});
