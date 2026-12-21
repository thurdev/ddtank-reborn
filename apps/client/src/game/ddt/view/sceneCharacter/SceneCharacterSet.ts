// Gerado de `ddt/view/sceneCharacter/SceneCharacterSet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $sort, uint } from "@ddt/flash/as3";
import type { SceneCharacterItem } from "./SceneCharacterItem";

export class SceneCharacterSet {
  declare _dataSet: SceneCharacterItem[];

  constructor() {
    $init(this);
    this._dataSet = [];
  }

  push(param1: SceneCharacterItem): void {
    this._dataSet.push(param1);
  }

  get length(): number {
    return uint(this._dataSet.length);
  }

  get dataSet(): SceneCharacterItem[] {
    return $sort(this._dataSet, $m(this, "sortOn"));
  }

  sortOn(param1: SceneCharacterItem, param2: SceneCharacterItem): number {
    if (param1.sortOrder < param2.sortOrder) {
      return -1;
    }
    if (param1.sortOrder > param2.sortOrder) {
      return 1;
    }
    return 0;
  }

  dispose(): void {
    while (this._dataSet && this._dataSet.length > 0) {
      this._dataSet[0].dispose();
      this._dataSet.shift();
    }
    this._dataSet = null;
  }

}
$class(SceneCharacterSet, "ddt.view.sceneCharacter.SceneCharacterSet", {
  fields(this: SceneCharacterSet) {
    this._dataSet ??= null;
  },
  describe: "a:length:uint:readonly;a:dataSet:__AS3__.vec::Vector.<ddt.view.sceneCharacter::SceneCharacterItem>:readonly",
});
