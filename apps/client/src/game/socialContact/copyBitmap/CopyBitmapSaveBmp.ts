// Gerado de `socialContact/copyBitmap/CopyBitmapSaveBmp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { JPGEncoder } from "./JPGEncoder";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class CopyBitmapSaveBmp {
  declare _jpgEncder: JPGEncoder;
  declare _bitmapData: BitmapData;

  constructor() {
    $init(this);
  }

  copyBmp(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: BitmapData = new BitmapData(StageReferance.stage.stageWidth, StageReferance.stage.stageHeight);
    _loc5_.draw(StageReferance.stage);
    this._bitmapData = new BitmapData(Math.abs(param3 - param1), Math.abs(param4 - param2));
    var _loc6_: number = param1 < param3 ? int(int(param1)) : int(int(param3));
    var _loc7_: number = param2 < param4 ? int(int(param2)) : int(int(param4));
    this._bitmapData.copyPixels(_loc5_, new Rectangle(_loc6_, _loc7_, Math.abs(param3 - param1), Math.abs(param4 - param2)), new Point(0, 0));
    _loc5_.dispose();
    _loc5_ = null;
  }

  get bitmapData(): ByteArray {
    return this._jpgEncder.encode(this._bitmapData);
  }

}
$class(CopyBitmapSaveBmp, "socialContact.copyBitmap.CopyBitmapSaveBmp", {
  fields(this: CopyBitmapSaveBmp) {
    this._jpgEncder ??= null;
    this._bitmapData ??= null;
    this._jpgEncder = new JPGEncoder();
  },
  describe: "a:bitmapData:flash.utils::ByteArray:readonly",
});
