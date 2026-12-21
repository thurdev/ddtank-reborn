// Gerado de `farm/view/compose/vo/FoodComposeListTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class FoodComposeListTemplateInfo extends EventDispatcher {
  declare FoodID: number;
  declare VegetableID: number;
  declare NeedCount: number;

  constructor() {
    super();
    $init(this);
  }

}
$class(FoodComposeListTemplateInfo, "farm.view.compose.vo.FoodComposeListTemplateInfo", {
  fields(this: FoodComposeListTemplateInfo) {
    this.FoodID ??= 0;
    this.VegetableID ??= 0;
    this.NeedCount ??= 0;
  },
  describe: "v:FoodID:int;v:VegetableID:int;v:NeedCount:int",
});
