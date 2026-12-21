// Gerado de `AvatarCollection/view/AvatarCollectionItemListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AvatarCollectionItemCell } from "./AvatarCollectionItemCell";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AvatarCollectionItemVo } from "../data/AvatarCollectionItemVo";

export class AvatarCollectionItemListView extends Sprite {
  declare _itemList: AvatarCollectionItemCell[];
  declare _dataList: any[];

  constructor() {
    super();
    $init(this);
    this.x = 29;
    this.y = 25;
    this.initView();
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc2_: AvatarCollectionItemCell = null;
    this._itemList = [];
    _loc1_ = 0;
    while (_loc1_ < 12) {
      _loc2_ = new AvatarCollectionItemCell();
      _loc2_.x = _loc1_ % 6 * 84;
      _loc2_.y = int(_loc1_ / 6) * 87;
      this.addChild(_loc2_);
      this._itemList.push(_loc2_);
      _loc1_++;
    }
  }

  refreshView(param1: any[]): void {
    var _loc4_: AvatarCollectionItemVo = null;
    this._dataList = param1;
    var _loc2_: number = Boolean(this._dataList) ? int(this._dataList.length) : int(0);
    var _loc3_: number = 0;
    while (_loc3_ < 12) {
      _loc4_ = null;
      if (_loc3_ < _loc2_) {
        _loc4_ = this._dataList[_loc3_];
      }
      this._itemList[_loc3_].refreshView(_loc4_);
      _loc3_++;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._itemList = null;
    this._dataList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionItemListView, "AvatarCollection.view.AvatarCollectionItemListView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionItemListView) {
    this._itemList ??= null;
    this._dataList ??= null;
  },
});
