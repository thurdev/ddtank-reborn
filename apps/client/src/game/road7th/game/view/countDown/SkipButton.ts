// Gerado de `road7th/game/view/countDown/SkipButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ClassUtils } from "../../../utils/ClassUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class SkipButton extends Sprite {
  declare _bg: Bitmap;
  declare _eff: Bitmap;

  constructor() {
    super();
    $init(this);
    this._init();
    this._addEvent();
  }

  _init(): void {
    this._bg = new Bitmap(ClassUtils.CreatInstance("asset.game.mark.SkipBack"));
    this._eff = new Bitmap(ClassUtils.CreatInstance("asset.game.mark.SkipShine"));
    this.addChild(this._bg);
    this.addChild(this._eff);
    this._bg.x = 4;
    this._bg.y = 4;
    this._eff.visible = false;
    this.buttonMode = true;
  }

  _addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_thisOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_thisOut"));
  }

  _thisOver(e: MouseEvent): void {
    this._eff.visible = true;
  }

  _thisOut(e: MouseEvent): void {
    this._eff.visible = false;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "_thisOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "_thisOut"));
    if (Boolean(this._bg.bitmapData)) {
      this._bg.bitmapData.dispose();
    }
    if (Boolean(this._eff.bitmapData)) {
      this._bg.bitmapData.dispose();
    }
    if (Boolean(this._bg.parent)) {
      this._bg.parent.removeChild(this._bg);
    }
    if (Boolean(this._eff.parent)) {
      this._eff.parent.removeChild(this._eff);
    }
    this._bg = null;
    this._eff = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(SkipButton, "road7th.game.view.countDown.SkipButton", {
  fields(this: SkipButton) {
    this._bg ??= null;
    this._eff ??= null;
  },
});
