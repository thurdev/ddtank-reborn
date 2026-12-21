// Gerado de `hotSpring/view/RoomListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomListItemView } from "./RoomListItemView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { HotSpringRoomListEvent } from "../event/HotSpringRoomListEvent";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { HotSpringRoomListController } from "../controller/HotSpringRoomListController";
import type { HotSpringRoomListModel } from "../model/HotSpringRoomListModel";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";

export class RoomListView extends Sprite {
  declare _controller: HotSpringRoomListController;
  declare _model: HotSpringRoomListModel;
  declare _roomListItem: RoomListItemView;
  declare _pageCount: number;
  declare _pageIndex: number;
  declare _pageSize: number;
  declare _list: VBox;

  constructor(param1: HotSpringRoomListController, param2: HotSpringRoomListModel, param3: number = 1, param4: number = 8) {
    param3 |= 0; param4 |= 0;
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this._pageIndex = param3;
    this._pageSize = param4;
    this.initialize();
  }

  initialize(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.roomListVBox");
    this.addChild(this._list);
    this.setRoomList();
    this.setEvent();
  }

  setEvent(): void {
    this._model.addEventListener(HotSpringRoomListEvent.ROOM_LIST_UPDATE, $m(this, "setRoomList"));
  }

  setRoomList(param1: HotSpringRoomListEvent = null): void {
    var _loc6_: BaseButton = null;
    var _loc4_: HotSpringRoomInfo = null;
    var _loc5_: RoomListItemView = null;
    _loc6_ = null;
    this.removeRoomList();
    if (!this._model.roomList || this._model.roomList.length <= 0) {
      return;
    }
    var _loc2_: any[] = this._model.roomList.list.slice(this._pageIndex * this._pageSize - this._pageSize, this._pageIndex * this._pageSize <= this._model.roomList.length ? this._pageIndex * this._pageSize : this._model.roomList.length);
    for (_loc4_ of $each(_loc2_)) {
      _loc5_ = new RoomListItemView(this._model, _loc4_);
      _loc6_ = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.roomListItemBtn");
      _loc6_.backgound = _loc5_;
      _loc6_.mouseChildren = true;
      _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "rootListItemClick"));
      this._list.addChild(_loc6_);
    }
    this._list.refreshChildPos();
    this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_LIST_UPDATE_VIEW));
  }

  rootListItemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HotSpringRoomInfo = param1.currentTarget.roomVO;
    if (_loc2_.roomType == 1 || _loc2_.roomType == 2) {
      this._controller.roomEnterConfirm(_loc2_.roomID);
    }
  }

  removeRoomList(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._list.numChildren) {
      ($as(this._list.getChildAt(_loc1_), BaseButton)).backgound.removeEventListener(MouseEvent.CLICK, $m(this, "rootListItemClick"));
      ($as(this._list.getChildAt(_loc1_), BaseButton)).dispose();
      _loc1_++;
    }
    this._list.disposeAllChildren();
  }

  get pageIndex(): number {
    return this._pageIndex;
  }

  set pageIndex(param1: number) {
    param1 |= 0;
    this._pageIndex = param1;
    this.setRoomList();
  }

  get pageCount(): number {
    this._pageCount = int(this._model.roomList.length / this._pageSize);
    if (this._model.roomList.length % this._pageSize > 0) {
      this._pageCount += 1;
    }
    return this._pageCount;
  }

  dispose(): void {
    this._model.removeEventListener(HotSpringRoomListEvent.ROOM_LIST_UPDATE, $m(this, "setRoomList"));
    this.removeRoomList();
    this._controller = null;
    this._model = null;
    if (this._list) {
      this._list.disposeAllChildren();
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListView, "hotSpring.view.RoomListView", {
  implements: [Disposeable],
  fields(this: RoomListView) {
    this._controller ??= null;
    this._model ??= null;
    this._roomListItem ??= null;
    this._pageCount ??= 0;
    this._pageIndex = 1;
    this._pageSize = 8;
    this._list ??= null;
  },
  describe: "a:pageIndex:int:readwrite;a:pageCount:int:readonly",
});
