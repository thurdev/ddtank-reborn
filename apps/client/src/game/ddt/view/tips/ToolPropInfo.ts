// Gerado de `ddt/view/tips/ToolPropInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class ToolPropInfo {
  declare showPrice: boolean;
  declare showCount: boolean;
  declare showThew: boolean;
  declare info: ItemTemplateInfo;
  declare count: number;
  declare valueType: string;
  declare value: number;
  declare shortcutKey: string;

  static readonly Psychic: string = "Psychic";
  static readonly Energy: string = "Energy";

  constructor() {
    $init(this);
  }

}
$class(ToolPropInfo, "ddt.view.tips.ToolPropInfo", {
  fields(this: ToolPropInfo) {
    this.showPrice ??= false;
    this.showCount ??= false;
    this.showThew ??= false;
    this.info ??= null;
    this.count ??= 0;
    this.valueType = "Energy";
    this.value ??= 0;
    this.shortcutKey ??= null;
  },
  describe: "v:showPrice:Boolean;v:showCount:Boolean;v:showThew:Boolean;v:info:ddt.data.goods::ItemTemplateInfo;v:count:int;v:valueType:String;v:value:int;v:shortcutKey:String",
});
