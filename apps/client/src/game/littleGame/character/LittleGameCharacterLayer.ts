// Gerado de `littleGame/character/LittleGameCharacterLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { BaseLayer } from "../../ddt/view/character/BaseLayer";
import { PathManager } from "../../ddt/manager/PathManager";
import { EquipType } from "../../ddt/data/EquipType";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class LittleGameCharacterLayer extends BaseLayer {
  declare _sex: boolean;
  declare _specialType: number;

  constructor(info: ItemTemplateInfo, color: string = "", sex: boolean = true, littleGameId: number = 1, specialType: number = 0, picId: number = 0) {
    littleGameId |= 0; specialType |= 0; picId |= 0;
    var $pre__sex: boolean = false;
    $pre__sex = sex;
    var $pre__specialType: number = 0;
    $pre__specialType = specialType;
    super(...$pre(new.target, { "_sex": $pre__sex, "_specialType": $pre__specialType }, [info, color, false, 1, String(picId)]) as [any, any, any, any, any]);
  }

  getUrl(layer: number): string {
    layer |= 0;
    if (this._specialType > 0) {
      return PathManager.solveLitteGameCharacterPath(this._specialType, this._sex, 1, layer, this._pic);
    }
    if (this._info.CategoryID != EquipType.CLOTH) {
      return PathManager.solveSceneCharacterLoaderPath(this._info.CategoryID, this._info.Pic, this._sex, this._info.NeedSex == 1, String(layer), 1, "");
    }
    return PathManager.solveLitteGameCharacterPath(this._info.CategoryID, this._sex, 1, layer, this._pic);
  }

}
$class(LittleGameCharacterLayer, "littleGame.character.LittleGameCharacterLayer", {
  fields(this: LittleGameCharacterLayer) {
    this._sex ??= false;
    this._specialType ??= 0;
  },
});
