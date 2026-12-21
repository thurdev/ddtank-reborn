// Gerado de `ddt/view/character/IconLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int, uint } from "@ddt/flash/as3";
import { BaseLayer } from "./BaseLayer";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { PathManager } from "../../manager/PathManager";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";

export class IconLayer extends BaseLayer {
  constructor(param1: ItemTemplateInfo, param2: string = "", param3: boolean = false, param4: number = 1) {
    param4 |= 0;
    super(param1, param2, param3, param4);
  }

  initLoaders(): void {
    var _loc1_: string = null;
    var _loc2_: BitmapLoader = null;
    if (this._info != null) {
      _loc1_ = this.getUrl(1);
      _loc2_ = LoaderManager.Instance.creatLoader(_loc1_, BaseLoader.BITMAP_LOADER);
      this._queueLoader.addLoader(_loc2_);
      this._defaultLayer = 0;
      this._currentEdit = this._info.Property8 == null ? uint(uint(0)) : uint(uint(this._info.Property8.length));
    }
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.solveGoodsPath(this._info.CategoryID, this._info.Pic, this._info.NeedSex == 1, BaseLayer.ICON, this._hairType, String(param1), this._info.Level, this._gunBack, int(this._info.Property1));
  }

}
$class(IconLayer, "ddt.view.character.IconLayer");
