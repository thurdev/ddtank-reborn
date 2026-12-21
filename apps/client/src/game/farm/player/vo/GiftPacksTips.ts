// Gerado de `farm/player/vo/GiftPacksTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class GiftPacksTips extends Sprite {
  declare _btnBg: Bitmap;
  declare _tipMovie: MovieClip;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this.buttonMode = true;
    this._btnBg = ComponentFactory.Instance.creatBitmap("asset.farm.midautumnpacks");
    this.addChild(this._btnBg);
    this._tipMovie = ComponentFactory.Instance.creat("asset.farm.midautumnanimation");
    PositionUtils.setPos(this._tipMovie, "farm.midautumnanimation");
    this.addChild(this._tipMovie);
  }

  dispose(): void {
    if (this._btnBg) {
      this._btnBg.bitmapData.dispose();
      this._btnBg = null;
    }
  }

}
$class(GiftPacksTips, "farm.player.vo.GiftPacksTips", {
  fields(this: GiftPacksTips) {
    this._btnBg ??= null;
    this._tipMovie ??= null;
  },
});
