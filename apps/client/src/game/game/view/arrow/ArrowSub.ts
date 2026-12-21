// Gerado de `game/view/arrow/ArrowSub.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ArrowSub extends Sprite {
  declare _center: Bitmap;
  declare arrowChonghe_mc: Bitmap;
  declare arrow: Bitmap;
  declare arrowClone_mc: Bitmap;
  declare _halfRound: Bitmap;
  declare green_mc: Bitmap;
  declare circle_mc: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this.circle_mc = ComponentFactory.Instance.creatBitmap("asset.game.circleAsset");
    this.addChild(this.circle_mc);
    this.green_mc = ComponentFactory.Instance.creatBitmap("asset.game.greenAsset");
    this.addChild(this.green_mc);
    this._halfRound = ComponentFactory.Instance.creatBitmap("asset.game.angle.halfround");
    this.addChild(this._halfRound);
    this.arrowClone_mc = ComponentFactory.Instance.creatBitmap("asset.game.arrowCloneAsset");
    this.addChild(this.arrowClone_mc);
    this.arrow = ComponentFactory.Instance.creatBitmap("asset.game.handAsset");
    this.addChild(this.arrow);
    this.arrowChonghe_mc = ComponentFactory.Instance.creatBitmap("asset.game.chonghexianAsset");
    this.addChild(this.arrowChonghe_mc);
    this._center = ComponentFactory.Instance.creatBitmap("asset.game.arrowCenterAsset");
    this.addChild(this._center);
  }

  dispose(): void {
    this.removeChild(this.circle_mc);
    this.circle_mc.bitmapData.dispose();
    this.circle_mc = null;
    this.removeChild(this.green_mc);
    this.green_mc.bitmapData.dispose();
    this.green_mc = null;
    this.removeChild(this._halfRound);
    this._halfRound.bitmapData.dispose();
    this._halfRound = null;
    this.removeChild(this.arrowClone_mc);
    this.arrowClone_mc.bitmapData.dispose();
    this.arrowClone_mc = null;
    this.removeChild(this.arrow);
    this.arrow.bitmapData.dispose();
    this.arrow = null;
    this.removeChild(this.arrowChonghe_mc);
    this.arrowChonghe_mc.bitmapData.dispose();
    this.arrowChonghe_mc = null;
    this.removeChild(this._center);
    this._center.bitmapData.dispose();
    this._center = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ArrowSub, "game.view.arrow.ArrowSub", {
  implements: [Disposeable],
  fields(this: ArrowSub) {
    this._center ??= null;
    this.arrowChonghe_mc ??= null;
    this.arrow ??= null;
    this.arrowClone_mc ??= null;
    this._halfRound ??= null;
    this.green_mc ??= null;
    this.circle_mc ??= null;
  },
  describe: "v:arrowChonghe_mc:flash.display::Bitmap;v:arrow:flash.display::Bitmap;v:arrowClone_mc:flash.display::Bitmap;v:green_mc:flash.display::Bitmap;v:circle_mc:flash.display::Bitmap",
});
