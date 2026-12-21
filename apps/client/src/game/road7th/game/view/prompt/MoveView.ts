// Gerado de `road7th/game/view/prompt/MoveView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ClassUtils } from "../../../utils/ClassUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class MoveView extends Sprite {
  declare _bg: Bitmap;
  declare _tsMc: MovieClip;
  declare TS_LEFT: number;
  declare TS_RIGHT: number;

  constructor(num: number = 0) {
    num |= 0;
    super();
    $init(this);
    this._init(num);
  }

  _init(num: number = 0): void {
    num |= 0;
    this._bg = new Bitmap(ClassUtils.CreatInstance("asset.trainer.mcMoveBg"));
    if (num == this.TS_LEFT) {
      this._tsMc = ClassUtils.CreatInstance("asset.trainer.leftKeyShineAsset");
      this._tsMc.x = 58;
      this._tsMc.y = 45;
    }
    else if (num == this.TS_RIGHT) {
      this._tsMc = ClassUtils.CreatInstance("asset.trainer.rightKeyShineAsset");
      this._tsMc.x = 127;
      this._tsMc.y = 45;
    }
    this.addChild(this._bg);
    this.addChild(this._tsMc);
    this.x = 498 - this.width / 2;
    this.y = 390 - this.height;
  }

  dispose(): void {
    if (Boolean(this._bg) && Boolean(this._bg.bitmapData)) {
      this._bg.bitmapData.dispose();
    }
    if (Boolean(this._bg.parent)) {
      this._bg.parent.removeChild(this._bg);
    }
    if (Boolean(this._tsMc.parent)) {
      this._tsMc.parent.removeChild(this._tsMc);
    }
    this._bg = null;
    this._tsMc = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(MoveView, "road7th.game.view.prompt.MoveView", {
  fields(this: MoveView) {
    this._bg ??= null;
    this._tsMc ??= null;
    this.TS_LEFT = 0;
    this.TS_RIGHT = 1;
  },
});
