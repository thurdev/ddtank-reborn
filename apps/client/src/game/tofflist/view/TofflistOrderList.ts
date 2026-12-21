// Gerado de `tofflist/view/TofflistOrderList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TofflistOrderItem } from "./TofflistOrderItem";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TofflistEvent } from "../TofflistEvent";
import { TofflistModel } from "../TofflistModel";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class TofflistOrderList extends Sprite {
  declare _currenItem: TofflistOrderItem;
  declare _items: TofflistOrderItem[];
  declare _list: VBox;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  dispose(): void {
    this.clearList();
    this._items = null;
    ObjectUtils.disposeObject(this._currenItem);
    this._currenItem = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
  }

  items(param1: any[], param2: number = 1): void {
    param2 |= 0;
    var _loc5_: TofflistOrderItem = null;
    var _loc6_: TofflistOrderItem = null;
    this.clearList();
    if (!param1 || param1.length == 0) {
      return;
    }
    var _loc3_: number = param1.length > param2 * 8 ? int(int(param2 * 8)) : int(int(param1.length));
    var _loc4_: number = (param2 - 1) * 8;
    while (_loc4_ < _loc3_) {
      _loc5_ = ComponentFactory.Instance.creatCustomObject("tofflist.orderItem");
      _loc5_.index = _loc4_ + 1;
      _loc5_.info = param1[_loc4_];
      this._list.addChild(_loc5_);
      this._items.push(_loc5_);
      _loc5_.addEventListener(TofflistEvent.TOFFLIST_ITEM_SELECT, $m(this, "__itemChange"));
      _loc4_++;
    }
    if ($is(this._list.getChildAt(0), TofflistOrderItem)) {
      _loc6_ = $as(this._list.getChildAt(0), TofflistOrderItem);
      _loc6_.isSelect = true;
    }
    else {
      TofflistModel.currentText = "";
      TofflistModel.currentIndex = 0;
      TofflistModel.currentPlayerInfo = null;
    }
  }

  __itemChange(param1: TofflistEvent): void {
    if (this._currenItem) {
      this._currenItem.isSelect = false;
    }
    this._currenItem = $as(param1.data, TofflistOrderItem);
    TofflistModel.currentConsortiaInfo = this._currenItem.consortiaInfo;
    TofflistModel.currentText = this._currenItem.currentText;
    TofflistModel.currentIndex = this._currenItem.index;
    TofflistModel.currentPlayerInfo = $as(this._currenItem.info, PlayerInfo);
  }

  addEvent(): void {
  }

  clearList(): void {
    var _loc2_: TofflistOrderItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      _loc2_ = $as(this._items[_loc1_], TofflistOrderItem);
      _loc2_.removeEventListener(TofflistEvent.TOFFLIST_ITEM_SELECT, $m(this, "__itemChange"));
      ObjectUtils.disposeObject(_loc2_);
      _loc2_ = null;
      _loc1_++;
    }
    this._items = [];
    this._currenItem = null;
    TofflistModel.currentText = "";
    TofflistModel.currentIndex = 0;
    TofflistModel.currentPlayerInfo = null;
  }

  init(): void {
    this._list = new VBox();
    this._list.spacing = -3.5;
    this.addChild(this._list);
    this._items = [];
  }

}
$class(TofflistOrderList, "tofflist.view.TofflistOrderList", {
  implements: [Disposeable],
  fields(this: TofflistOrderList) {
    this._currenItem ??= null;
    this._items ??= null;
    this._list ??= null;
  },
});
