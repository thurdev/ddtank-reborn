// Gerado de `ddt/view/sceneCharacter/SceneCharacterBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SceneCharacterActionItem } from "./SceneCharacterActionItem";

export class SceneCharacterBase extends Sprite {
  declare _frameBitmap: Bitmap[];
  declare _sceneCharacterActionItem: SceneCharacterActionItem;
  declare _frameIndex: number;

  constructor(param1: Bitmap[]) {
    super();
    $init(this);
    this._frameBitmap = param1;
    this.initialize();
  }

  initialize(): void {
  }

  update(): void {
    if (this._frameIndex < this._sceneCharacterActionItem.frames.length) {
      this.loadFrame(this._sceneCharacterActionItem.frames[this._frameIndex++]);
    }
    else if (this._sceneCharacterActionItem.repeat) {
      this._frameIndex = 0;
    }
  }

  loadFrame(param1: number): void {
    param1 |= 0;
    if (param1 >= this._frameBitmap.length) {
      param1 = this._frameBitmap.length - 1;
    }
    if (this._frameBitmap && this._frameBitmap[param1]) {
      if (this.numChildren > 0 && this.getChildAt(0)) {
        this.removeChildAt(0);
      }
      this.addChild(this._frameBitmap[param1]);
    }
  }

  set sceneCharacterActionItem(param1: SceneCharacterActionItem) {
    this._sceneCharacterActionItem = param1;
    this._frameIndex = 0;
  }

  get sceneCharacterActionItem(): SceneCharacterActionItem {
    return this._sceneCharacterActionItem;
  }

  dispose(): void {
    while (this.numChildren > 0) {
      this.removeChildAt(0);
    }
    while (this._frameBitmap && this._frameBitmap.length > 0) {
      this._frameBitmap[0].bitmapData.dispose();
      this._frameBitmap[0].bitmapData = null;
      this._frameBitmap.shift();
    }
    this._frameBitmap = null;
    if (this._sceneCharacterActionItem) {
      this._sceneCharacterActionItem.dispose();
    }
    this._sceneCharacterActionItem = null;
  }

}
$class(SceneCharacterBase, "ddt.view.sceneCharacter.SceneCharacterBase", {
  fields(this: SceneCharacterBase) {
    this._frameBitmap ??= null;
    this._sceneCharacterActionItem ??= null;
    this._frameIndex ??= 0;
    this._frameIndex = int(Math.random() * 7);
  },
  describe: "a:sceneCharacterActionItem:ddt.view.sceneCharacter::SceneCharacterActionItem:readwrite",
});
