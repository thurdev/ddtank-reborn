// Gerado de `ddt/view/sceneCharacter/SceneCharacterActionSet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import type { SceneCharacterActionItem } from "./SceneCharacterActionItem";

export class SceneCharacterActionSet {
  declare _dataSet: SceneCharacterActionItem[];

  constructor() {
    $init(this);
    this._dataSet = [];
  }

  push(param1: SceneCharacterActionItem): void {
    this._dataSet.push(param1);
  }

  get length(): number {
    return uint(this._dataSet.length);
  }

  get dataSet(): SceneCharacterActionItem[] {
    return this._dataSet;
  }

  getItem(param1: string): SceneCharacterActionItem {
    var _loc2_: number = 0;
    if (this._dataSet && this._dataSet.length > 0) {
      _loc2_ = 0;
      while (_loc2_ < this._dataSet.length) {
        if (this._dataSet[_loc2_].type == param1) {
          return this._dataSet[_loc2_];
        }
        _loc2_++;
      }
    }
    return null;
  }

  dispose(): void {
    while (this._dataSet && this._dataSet.length > 0) {
      this._dataSet[0].dispose();
      this._dataSet.shift();
    }
    this._dataSet = null;
  }

}
$class(SceneCharacterActionSet, "ddt.view.sceneCharacter.SceneCharacterActionSet", {
  fields(this: SceneCharacterActionSet) {
    this._dataSet ??= null;
  },
  describe: "a:length:uint:readonly;a:dataSet:__AS3__.vec::Vector.<ddt.view.sceneCharacter::SceneCharacterActionItem>:readonly",
});
