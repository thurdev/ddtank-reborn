// Gerado de `noviceactivity/NoviceActivityRightAwardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class NoviceActivityRightAwardInfo {
  declare index: number;
  declare subActivityType: number;
  declare condition: number;
  declare awardList: any[];

  constructor() {
    $init(this);
  }

}
$class(NoviceActivityRightAwardInfo, "noviceactivity.NoviceActivityRightAwardInfo", {
  fields(this: NoviceActivityRightAwardInfo) {
    this.index ??= 0;
    this.subActivityType ??= 0;
    this.condition ??= 0;
    this.awardList ??= null;
  },
  describe: "v:index:int;v:subActivityType:int;v:condition:int;v:awardList:Array",
});
