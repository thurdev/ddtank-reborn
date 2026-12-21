// Gerado de `ddt/view/character/RoomLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseLayer } from "./BaseLayer";
import { PathManager } from "../../manager/PathManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";

export class RoomLayer extends BaseLayer {
  declare _clothType: number;

  constructor(param1: ItemTemplateInfo, param2: string = "", param3: boolean = false, param4: number = 1, param5: string = null, param6: number = 0) {
    param4 |= 0; param6 |= 0;
    super(param1, param2, param3, param4, param5);
    this._clothType = param6;
  }

  getUrl(param1: number): string {
    param1 |= 0;
    if (this._clothType == 0) {
      return PathManager.solveGoodsPath(this._info.CategoryID, this._pic, this._info.NeedSex == 1, BaseLayer.SHOW, this._hairType, String(param1), this._info.Level, this._gunBack, int(this._info.Property1));
    }
    return "normal.png";
  }

  initLoaders(): void {
    var _loc1_: string = null;
    var _loc2_: BitmapLoader = null;
    if (this._info) {
      _loc1_ = this.getUrl(0);
      _loc2_ = LoaderManager.Instance.creatLoader(_loc1_, BaseLoader.BITMAP_LOADER);
      this._queueLoader.addLoader(_loc2_);
    }
  }

  reSetBitmap(): void {
    var _loc1_: number = 0;
    this.clearBitmap();
    _loc1_ = 0;
    while (_loc1_ < this._queueLoader.loaders.length) {
      this._bitmaps.push(this._queueLoader.loaders[_loc1_].content);
      if (this._bitmaps[_loc1_]) {
        this._bitmaps[_loc1_].smoothing = true;
        this._bitmaps[_loc1_].visible = false;
        this.addChild(this._bitmaps[_loc1_]);
      }
      _loc1_++;
    }
  }

}
$class(RoomLayer, "ddt.view.character.RoomLayer", {
  fields(this: RoomLayer) {
    this._clothType = 0;
  },
});
