// Gerado de `ddt/view/sceneCharacter/SceneCharacterStateItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { SceneCharacterSynthesis } from "./SceneCharacterSynthesis";
import { SceneCharacterBase } from "./SceneCharacterBase";
import type { SceneCharacterSet } from "./SceneCharacterSet";
import type { SceneCharacterActionSet } from "./SceneCharacterActionSet";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SceneCharacterActionItem } from "./SceneCharacterActionItem";
import type { SceneCharacterDirection } from "./SceneCharacterDirection";

export class SceneCharacterStateItem {
  declare _type: string;
  declare _sceneCharacterSet: SceneCharacterSet;
  declare _sceneCharacterActionSet: SceneCharacterActionSet;
  declare _sceneCharacterSynthesis: SceneCharacterSynthesis;
  declare _sceneCharacterBase: SceneCharacterBase;
  declare _frameBitmap: Bitmap[];
  declare _sceneCharacterActionItem: SceneCharacterActionItem;
  declare _sceneCharacterDirection: SceneCharacterDirection;

  constructor(param1: string, param2: SceneCharacterSet, param3: SceneCharacterActionSet) {
    $init(this);
    this._type = param1;
    this._sceneCharacterSet = param2;
    this._sceneCharacterActionSet = param3;
  }

  update(): void {
    if (!this._sceneCharacterSet || !this._sceneCharacterActionSet) {
      return;
    }
    if (this._sceneCharacterSynthesis) {
      this._sceneCharacterSynthesis.dispose();
    }
    this._sceneCharacterSynthesis = null;
    this._sceneCharacterSynthesis = new SceneCharacterSynthesis(this._sceneCharacterSet, $m(this, "sceneCharacterSynthesisCallBack"));
  }

  sceneCharacterSynthesisCallBack(param1: Bitmap[]): void {
    this._frameBitmap = param1;
    if (this._sceneCharacterBase) {
      this._sceneCharacterBase.dispose();
    }
    this._sceneCharacterBase = null;
    this._sceneCharacterBase = new SceneCharacterBase(this._frameBitmap);
    this._sceneCharacterBase.sceneCharacterActionItem = this._sceneCharacterActionItem = this._sceneCharacterActionSet.dataSet[0];
  }

  set setSceneCharacterActionType(param1: string) {
    var _loc2_: SceneCharacterActionItem = this._sceneCharacterActionSet.getItem(param1);
    if (_loc2_) {
      this._sceneCharacterActionItem = _loc2_;
    }
    this._sceneCharacterBase.sceneCharacterActionItem = this._sceneCharacterActionItem;
  }

  get setSceneCharacterActionType(): string {
    return this._sceneCharacterActionItem.type;
  }

  set sceneCharacterDirection(param1: SceneCharacterDirection) {
    if (this._sceneCharacterDirection == param1) {
      return;
    }
    this._sceneCharacterDirection = param1;
  }

  get type(): string {
    return this._type;
  }

  set type(param1: string) {
    this._type = param1;
  }

  get sceneCharacterSet(): SceneCharacterSet {
    return this._sceneCharacterSet;
  }

  set sceneCharacterSet(param1: SceneCharacterSet) {
    this._sceneCharacterSet = param1;
  }

  get sceneCharacterBase(): SceneCharacterBase {
    return this._sceneCharacterBase;
  }

  dispose(): void {
    if (this._sceneCharacterSet) {
      this._sceneCharacterSet.dispose();
    }
    this._sceneCharacterSet = null;
    if (this._sceneCharacterActionSet) {
      this._sceneCharacterActionSet.dispose();
    }
    this._sceneCharacterActionSet = null;
    if (this._sceneCharacterSynthesis) {
      this._sceneCharacterSynthesis.dispose();
    }
    this._sceneCharacterSynthesis = null;
    if (this._sceneCharacterBase) {
      this._sceneCharacterBase.dispose();
    }
    this._sceneCharacterBase = null;
    if (this._sceneCharacterActionItem) {
      this._sceneCharacterActionItem.dispose();
    }
    this._sceneCharacterActionItem = null;
    this._sceneCharacterDirection = null;
    while (this._frameBitmap && this._frameBitmap.length > 0) {
      this._frameBitmap[0].bitmapData.dispose();
      this._frameBitmap[0].bitmapData = null;
      this._frameBitmap.shift();
    }
    this._frameBitmap = null;
  }

}
$class(SceneCharacterStateItem, "ddt.view.sceneCharacter.SceneCharacterStateItem", {
  fields(this: SceneCharacterStateItem) {
    this._type ??= null;
    this._sceneCharacterSet ??= null;
    this._sceneCharacterActionSet ??= null;
    this._sceneCharacterSynthesis ??= null;
    this._sceneCharacterBase ??= null;
    this._frameBitmap ??= null;
    this._sceneCharacterActionItem ??= null;
    this._sceneCharacterDirection ??= null;
  },
  describe: "a:setSceneCharacterActionType:String:readwrite;a:sceneCharacterDirection:ddt.view.sceneCharacter::SceneCharacterDirection:writeonly;a:type:String:readwrite;a:sceneCharacterSet:ddt.view.sceneCharacter::SceneCharacterSet:readwrite;a:sceneCharacterBase:ddt.view.sceneCharacter::SceneCharacterBase:readonly",
});
