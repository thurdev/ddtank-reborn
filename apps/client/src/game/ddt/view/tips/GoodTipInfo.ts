// Gerado de `ddt/view/tips/GoodTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class GoodTipInfo {
  declare itemInfo: ItemTemplateInfo;
  declare typeIsSecond: boolean;
  declare isBalanceTip: boolean;
  declare latentEnergyItemId: number;
  declare beadName: string;
  declare suitIcon: boolean;

  constructor() {
    $init(this);
  }

}
$class(GoodTipInfo, "ddt.view.tips.GoodTipInfo", {
  fields(this: GoodTipInfo) {
    this.itemInfo ??= null;
    this.typeIsSecond = true;
    this.isBalanceTip ??= false;
    this.latentEnergyItemId ??= 0;
    this.beadName ??= null;
    this.suitIcon ??= false;
  },
  describe: "v:itemInfo:ddt.data.goods::ItemTemplateInfo;v:typeIsSecond:Boolean;v:isBalanceTip:Boolean;v:latentEnergyItemId:int;v:beadName:String;v:suitIcon:Boolean",
});
