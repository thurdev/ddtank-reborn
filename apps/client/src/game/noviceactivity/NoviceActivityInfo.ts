// Gerado de `noviceactivity/NoviceActivityInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class NoviceActivityInfo {
  declare activityType: number;
  declare awardList: any[];
  declare conditions: number;
  declare awardGot: number;

  constructor() {
    $init(this);
  }

}
$class(NoviceActivityInfo, "noviceactivity.NoviceActivityInfo", {
  fields(this: NoviceActivityInfo) {
    this.activityType ??= 0;
    this.awardList ??= null;
    this.conditions ??= 0;
    this.awardGot ??= 0;
  },
  describe: "v:activityType:int;v:awardList:Array;v:conditions:int;v:awardGot:int",
});
