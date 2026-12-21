// Gerado de `game/model/WindPowerImgData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Loader } from "@ddt/flash/display/Loader";
import { Event } from "@ddt/flash/events/Event";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Point } from "@ddt/flash/geom/Point";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class WindPowerImgData extends EventDispatcher {
  declare _imgBitmapVec: BitmapData[];

  constructor() {
    super();
    $init(this);
    this._init();
  }

  _init(): void {
    var _loc1_: number = 0;
    var _loc2_: BitmapData = null;
    this._imgBitmapVec = [];
    while (_loc1_ < 11) {
      _loc2_ = new BitmapData(1, 1);
      this._imgBitmapVec.push(_loc2_);
      _loc1_++;
    }
  }

  refeshData(param1: ByteArray, param2: number): void {
    param2 |= 0;
    var imgLoad: Loader = null;
    var _imgLoadOk: Function = null;
    var bmpID: number = 0;
    imgLoad = null;
    _imgLoadOk = null;
    var bmpBytData: ByteArray = param1;
    bmpID = param2;
    _imgLoadOk = (param1: Event): void => {
      (this._imgBitmapVec[bmpID] as BitmapData).dispose();
      this._imgBitmapVec[bmpID] = (imgLoad.contentLoaderInfo.content as Bitmap).bitmapData;
      imgLoad.contentLoaderInfo.removeEventListener(Event.COMPLETE, _imgLoadOk);
      imgLoad.unload();
      imgLoad = null;
    };
    imgLoad = new Loader();
    imgLoad.contentLoaderInfo.addEventListener(Event.COMPLETE, _imgLoadOk);
    imgLoad.loadBytes(bmpBytData);
  }

  getImgBmp(param1: any[]): BitmapData {
    var _loc4_: number = 0;
    var _loc2_: BitmapData = new BitmapData(this._imgBitmapVec[param1[1]].width + this._imgBitmapVec[param1[2]].width + this._imgBitmapVec[param1[3]].width, this._imgBitmapVec[0].height);
    var _loc3_: number = 1;
    while (_loc3_ <= 3) {
      _loc4_ = 0;
      switch (_loc3_) {
        case 2:
          _loc4_ = this._imgBitmapVec[param1[1]].width;
          break;
        case 3:
          _loc4_ = this._imgBitmapVec[param1[1]].width + this._imgBitmapVec[param1[2]].width;
          break;
      }
      _loc2_.copyPixels(this._imgBitmapVec[param1[_loc3_]], this._imgBitmapVec[param1[_loc3_]].rect, new Point(_loc4_, 0));
      _loc3_++;
    }
    return _loc2_;
  }

  getImgBmpById(param1: number): BitmapData {
    param1 |= 0;
    return this._imgBitmapVec[param1];
  }

}
$class(WindPowerImgData, "game.model.WindPowerImgData", {
  fields(this: WindPowerImgData) {
    this._imgBitmapVec ??= null;
  },
});
