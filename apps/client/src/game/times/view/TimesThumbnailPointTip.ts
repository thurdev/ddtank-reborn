// Gerado de `times/view/TimesThumbnailPointTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITip } from "../../com/pickgliss/ui/tip/ITip";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TimesThumbnailPointTip extends Sprite {
  declare _bg: Bitmap;
  declare _bitmap: Bitmap;
  declare _text: FilterFrameText;
  declare _isRevertTip: boolean;
  declare _offset: Point;
  declare _bitmapLoader: BitmapLoader;
  declare _bitmapDatas: any[];

  constructor() {
    super();
    $init(this);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__configPos"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeBitmap"));
    this._offset = ComponentFactory.Instance.creatCustomObject("times.PagePointTipOffset");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.times.ThumbnailZoomBg");
  }

  get tipData(): any {
    if (this._bitmap) {
      return this._bitmap.bitmapData;
    }
    return null;
  }

  set tipData(param1: any) {
    if (!param1) {
      return;
    }
    this._bitmapDatas = param1.bitmapDatas;
    if (this._bitmapDatas && this._bitmapDatas[param1.category] && this._bitmapDatas[param1.category][param1.page]) {
      this._bitmap = new Bitmap(this._bitmapDatas[param1.category][param1.page].bitmapData);
      this._isRevertTip = param1.isRevertTip;
      this._bitmap.x = 11;
      this._bitmap.y = 8;
      if (this._bg) {
        this.addChild(this._bg);
      }
      return;
    }
  }

  __configPos(param1: Event = null): void {
    this._bg.x = 0;
    if (this._isRevertTip) {
      this._bg.scaleX = -1;
      this._bg.x += this._bg.width - 3;
      this.x -= this._offset.x - 2;
    }
    else {
      this._bg.scaleX = 1;
      this.x += this._offset.y;
    }
    if (this._bitmap) {
      this._bitmap.x = 8;
      this._bitmap.y = 8;
    }
    if (this._bitmap) {
      this.addChild(this._bitmap);
    }
  }

  __removeBitmap(param1: Event): void {
    if (this._bitmap && this._bitmap.parent) {
      this._bitmap.parent.removeChild(this._bitmap);
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(TimesThumbnailPointTip, "times.view.TimesThumbnailPointTip", {
  implements: [ITip],
  fields(this: TimesThumbnailPointTip) {
    this._bg ??= null;
    this._bitmap ??= null;
    this._text ??= null;
    this._isRevertTip ??= false;
    this._offset ??= null;
    this._bitmapLoader ??= null;
    this._bitmapDatas ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
