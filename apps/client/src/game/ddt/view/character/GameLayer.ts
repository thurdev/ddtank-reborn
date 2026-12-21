// Gerado de `ddt/view/character/GameLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseLayer } from "./BaseLayer";
import { PathManager } from "../../manager/PathManager";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class GameLayer extends BaseLayer {
  declare _state: string;

  constructor(param1: ItemTemplateInfo, param2: string, param3: boolean = false, param4: number = 1, param5: string = null, param6: string = "") {
    param4 |= 0;
    super(param1, param2, param3, param4, param5);
    this._state = param6;
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.solveGoodsPath(this._info.CategoryID, this._pic, this._info.NeedSex == 1, BaseLayer.GAME, this._hairType, String(param1), this.info.Level, this._gunBack, int(this._info.Property1), this._state);
  }

}
$class(GameLayer, "ddt.view.character.GameLayer", {
  fields(this: GameLayer) {
    this._state = "";
  },
});
