// Gerado de `roomLoading/view/RoomLoadingViewerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomViewerItem } from "../../room/view/RoomViewerItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { GameManager } from "../../game/GameManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { RoomPlayer } from "../../room/model/RoomPlayer";

export class RoomLoadingViewerItem extends Sprite {
  declare _bg: Bitmap;
  declare _viewerItems: RoomViewerItem[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc2_: number = 0;
    _loc2_ = 0;
    this._viewerItems = [];
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.ViewerItemBg");
    var _loc1_: RoomPlayer[] = this.findViewers();
    _loc2_ = 0;
    while (_loc2_ < _loc1_.length) {
      this._viewerItems.push(new RoomViewerItem(_loc1_[_loc2_].place));
      this._viewerItems[_loc2_].loadingMode = true;
      this._viewerItems[_loc2_].info = _loc1_[_loc2_];
      this._viewerItems[_loc2_].mouseChildren = false;
      this._viewerItems[_loc2_].mouseEnabled = false;
      PositionUtils.setPos(this._viewerItems[_loc2_], "asset.roomLoading.ViewerItemPos_" + String(_loc2_));
      this.addChild(this._viewerItems[_loc2_]);
      _loc2_++;
    }
    this.addChildAt(this._bg, 0);
  }

  findViewers(): RoomPlayer[] {
    var _loc3_: RoomPlayer = null;
    var _loc1_: any[] = GameManager.Instance.Current.roomPlayers;
    var _loc2_: RoomPlayer[] = [];
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.isViewer) {
        _loc2_.push(_loc3_);
      }
    }
    return _loc2_;
  }

  dispose(): void {
    var _loc1_: RoomViewerItem = null;
    if (this._bg) {
      this._bg.parent.removeChild(this._bg);
      this._bg.bitmapData.dispose();
      this._bg = null;
    }
    for (_loc1_ of $each(this._viewerItems)) {
      _loc1_.dispose();
      _loc1_ = null;
    }
    this._viewerItems = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingViewerItem, "roomLoading.view.RoomLoadingViewerItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingViewerItem) {
    this._bg ??= null;
    this._viewerItems ??= null;
  },
});
