// Gerado de `vip/data/VipModelInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class VipModelInfo {
  declare maxExp: number;
  declare ExpForEachDay: number;
  declare ExpDecreaseForEachDay: number;
  declare upRuleDescription: string;
  declare RewardDescription: string;
  declare levelInfo: Dictionary;

  constructor() {
    $init(this);
  }

}
$class(VipModelInfo, "vip.data.VipModelInfo", {
  fields(this: VipModelInfo) {
    this.maxExp = 0;
    this.ExpForEachDay = 0;
    this.ExpDecreaseForEachDay = 0;
    this.upRuleDescription = "";
    this.RewardDescription = "";
    this.levelInfo ??= null;
    this.levelInfo = new Dictionary();
  },
  describe: "v:maxExp:int;v:ExpForEachDay:int;v:ExpDecreaseForEachDay:int;v:upRuleDescription:String;v:RewardDescription:String;v:levelInfo:flash.utils::Dictionary",
});
