// Gerado de `giftSystem/view/GiftGoodsListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GiftGoodItem } from "../element/GiftGoodItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class GiftGoodsListView extends Sprite {
  declare _containerAll: VBox;
  declare _container: HBox[];

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._container = [];
    this._containerAll = ComponentFactory.Instance.creatComponentByStylename("GiftGoodsListView.containerAll");
    this.addChild(this._containerAll);
  }

  setList(param1: ShopItemInfo[]): void {
    var _loc5_: GiftGoodItem = null;
    this.clear();
    this._container = [];
    var _loc2_: number = 0;
    var _loc3_: number = param1.length < 6 ? int(int(param1.length)) : int(int(6));
    var _loc4_: number = 0;
    while (_loc4_ < 6) {
      if (_loc4_ % 2 == 0) {
        _loc2_ = int(_loc4_ / 2);
        this._container[_loc2_] = ComponentFactory.Instance.creatComponentByStylename("GiftGoodsListView.container");
        this._containerAll.addChild(this._container[_loc2_]);
      }
      _loc5_ = new GiftGoodItem();
      if (_loc4_ < _loc3_) {
        _loc5_.info = param1[_loc4_];
      }
      this._container[_loc2_].addChild(_loc5_);
      _loc4_++;
    }
  }

  clear(): void {
    var _loc1_: number = 0;
    ObjectUtils.disposeAllChildren(this._containerAll);
    if (this._container.length > 0) {
      _loc1_ = 0;
      while (_loc1_ < 3) {
        this._container[_loc1_] = null;
        _loc1_++;
      }
    }
    this._container = null;
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    this.clear();
    if (this._containerAll) {
      ObjectUtils.disposeObject(this._containerAll);
    }
    this._containerAll = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftGoodsListView, "giftSystem.view.GiftGoodsListView", {
  implements: [Disposeable],
  fields(this: GiftGoodsListView) {
    this._containerAll ??= null;
    this._container ??= null;
  },
});
