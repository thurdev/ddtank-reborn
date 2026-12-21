// Gerado de `lanternriddles/data/LanternAwardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LanternAwardInfo {
  declare TempId: number;
  declare AwardNum: number;
  declare IsBind: boolean;
  declare ValidDate: number;

  constructor() {
    $init(this);
  }

}
$class(LanternAwardInfo, "lanternriddles.data.LanternAwardInfo", {
  fields(this: LanternAwardInfo) {
    this.TempId ??= 0;
    this.AwardNum ??= 0;
    this.IsBind ??= false;
    this.ValidDate ??= 0;
  },
  describe: "v:TempId:int;v:AwardNum:int;v:IsBind:Boolean;v:ValidDate:int",
});
