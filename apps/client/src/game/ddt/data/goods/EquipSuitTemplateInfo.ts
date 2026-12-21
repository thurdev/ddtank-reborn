// Gerado de `ddt/data/goods/EquipSuitTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class EquipSuitTemplateInfo extends EventDispatcher {
  declare ID: string;
  declare PartName: string;
  declare ContainEquip: string;

  constructor() {
    super();
    $init(this);
  }

}
$class(EquipSuitTemplateInfo, "ddt.data.goods.EquipSuitTemplateInfo", {
  fields(this: EquipSuitTemplateInfo) {
    this.ID ??= null;
    this.PartName ??= null;
    this.ContainEquip ??= null;
  },
  describe: "v:ID:String;v:PartName:String;v:ContainEquip:String",
});
