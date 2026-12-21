// Gerado de `ddt/view/qqTips/QQTipsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class QQTipsInfo {
  declare title: string;
  declare content: string;
  declare maxLevel: number;
  declare minLevel: number;
  declare outInType: number;
  declare moduleType: number;
  declare inItemID: number;
  declare url: string;

  static readonly MODULE_TIMES: number = 1;
  static readonly MODULE_CALENDAR: number = 2;
  static readonly MODULE_SHOP: number = 3;

  constructor() {
    $init(this);
  }

}
$class(QQTipsInfo, "ddt.view.qqTips.QQTipsInfo", {
  fields(this: QQTipsInfo) {
    this.title ??= null;
    this.content ??= null;
    this.maxLevel ??= 0;
    this.minLevel ??= 0;
    this.outInType ??= 0;
    this.moduleType ??= 0;
    this.inItemID ??= 0;
    this.url ??= null;
  },
  describe: "v:title:String;v:content:String;v:maxLevel:int;v:minLevel:int;v:outInType:int;v:moduleType:int;v:inItemID:int;v:url:String",
});
