// Gerado de `farm/player/FarmSceneCharacterLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { BaseLayer } from "../../ddt/view/character/BaseLayer";
import { PathManager } from "../../ddt/manager/PathManager";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class FarmSceneCharacterLayer extends BaseLayer {
  declare _direction: number;
  declare _sceneCharacterLoaderPath: string;
  declare _sex: boolean;

  constructor(param1: ItemTemplateInfo, param2: string = "", param3: number = 1, param4: boolean = true, param5: string = "") {
    param3 |= 0;
    var $pre__direction: number = 0;
    $pre__direction = param3;
    var $pre__sex: boolean = false;
    $pre__sex = param4;
    var $pre__sceneCharacterLoaderPath: string = null;
    $pre__sceneCharacterLoaderPath = param5;
    super(...$pre(new.target, { "_direction": $pre__direction, "_sex": $pre__sex, "_sceneCharacterLoaderPath": $pre__sceneCharacterLoaderPath }, [param1, param2]) as [any, any]);
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.solveSceneCharacterLoaderPath(this._info.CategoryID, this._info.Pic, this._sex, this._info.NeedSex == 1, String(param1), this._direction, this._sceneCharacterLoaderPath);
  }

}
$class(FarmSceneCharacterLayer, "farm.player.FarmSceneCharacterLayer", {
  fields(this: FarmSceneCharacterLayer) {
    this._direction ??= 0;
    this._sceneCharacterLoaderPath ??= null;
    this._sex ??= false;
  },
});
