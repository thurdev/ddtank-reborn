// Gerado de `effortView/rightView/AchievementPointView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class AchievementPointView extends Sprite {
  declare num_e0: number;
  declare num_e1: number;
  declare num_e0BG: ScaleFrameImage;
  declare num_e1BG: ScaleFrameImage;
  declare _bg: Bitmap;
  declare _value: number;
  declare _pos1: Point;
  declare _pos2: Point;
  declare _pos3: Point;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creat("asset.Effort.AchievementPointBG");
    this._bg.smoothing = true;
    this.addChild(this._bg);
    this.num_e0BG = ComponentFactory.Instance.creat("effortView.AchievementPointView.numBG");
    this.addChild(this.num_e0BG);
    this.num_e1BG = ComponentFactory.Instance.creat("effortView.AchievementPointView.numBG");
    this.addChild(this.num_e1BG);
    this._pos1 = ComponentFactory.Instance.creatCustomObject("effortView.EffortIconView.AchievementPointPos");
    this._pos2 = ComponentFactory.Instance.creatCustomObject("effortView.EffortIconView.AchievementPointPosII");
    this._pos3 = ComponentFactory.Instance.creatCustomObject("effortView.EffortIconView.AchievementPointPosIII");
  }

  set value(param1: number) {
    param1 |= 0;
    this._value = param1;
    if (this._value >= 10) {
      this.num_e0BG.visible = true;
      this.num_e1BG.visible = true;
      this.num_e1 = int(this._value / 10 % 10);
      this.num_e1BG.setFrame(this.num_e1);
      this.num_e0 = this._value - this.num_e1 * 10;
      if (this.num_e0 == 0) {
        this.num_e0BG.setFrame(10);
      }
      else {
        this.num_e0BG.setFrame(this.num_e0);
      }
      this.num_e0BG.x = this._pos1.x;
      this.num_e0BG.y = this._pos1.y;
      this.num_e1BG.x = this._pos2.x;
      this.num_e1BG.y = this._pos2.y;
    }
    else {
      this.num_e1BG.visible = false;
      this.num_e0 = this._value;
      if (this.num_e0 == 0) {
        this.num_e0BG.setFrame(10);
      }
      else {
        this.num_e0BG.setFrame(this.num_e0);
      }
      this.num_e0BG.x = this._pos3.x;
      this.num_e0BG.y = this._pos3.y;
    }
  }

  dispose(): void {
    if (this.num_e0BG) {
      this.num_e0BG.dispose();
    }
    this.num_e0BG = null;
    if (this.num_e1BG) {
      this.num_e1BG.dispose();
    }
    this.num_e1BG = null;
    if (this._bg && this._bg.bitmapData) {
      this._bg.bitmapData.dispose();
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AchievementPointView, "effortView.rightView.AchievementPointView", {
  implements: [Disposeable],
  fields(this: AchievementPointView) {
    this.num_e0 ??= 0;
    this.num_e1 ??= 0;
    this.num_e0BG ??= null;
    this.num_e1BG ??= null;
    this._bg ??= null;
    this._value ??= 0;
    this._pos1 ??= null;
    this._pos2 ??= null;
    this._pos3 ??= null;
  },
  describe: "a:value:int:writeonly",
});
