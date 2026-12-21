// Gerado de `ddt/data/box/BoxGoodsTempInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BoxGoodsTempInfo {
  declare TemplateId: number;
  declare StrengthenLevel: number;
  declare IsBind: boolean;
  declare ItemCount: number;
  declare LuckCompose: number;
  declare DefendCompose: number;
  declare AttackCompose: number;
  declare AgilityCompose: number;
  declare ItemValid: number;
  declare IsTips: number;

  constructor() {
    $init(this);
  }

}
$class(BoxGoodsTempInfo, "ddt.data.box.BoxGoodsTempInfo", {
  fields(this: BoxGoodsTempInfo) {
    this.TemplateId ??= 0;
    this.StrengthenLevel ??= 0;
    this.IsBind ??= false;
    this.ItemCount ??= 0;
    this.LuckCompose ??= 0;
    this.DefendCompose ??= 0;
    this.AttackCompose ??= 0;
    this.AgilityCompose ??= 0;
    this.ItemValid ??= 0;
    this.IsTips ??= 0;
  },
  describe: "v:TemplateId:int;v:StrengthenLevel:int;v:IsBind:Boolean;v:ItemCount:int;v:LuckCompose:int;v:DefendCompose:int;v:AttackCompose:int;v:AgilityCompose:int;v:ItemValid:int;v:IsTips:int",
});
