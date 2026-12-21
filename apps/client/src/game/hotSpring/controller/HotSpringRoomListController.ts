// Gerado de `hotSpring/controller/HotSpringRoomListController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { HotSpringMainView } from "../view/HotSpringMainView";
import { HotSpringRoomListModel } from "../model/HotSpringRoomListModel";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";
import { StateType } from "../../ddt/states/StateType";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class HotSpringRoomListController extends BaseStateView {
  declare _view: HotSpringMainView;
  declare _model: HotSpringRoomListModel;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this._model = HotSpringRoomListModel.Instance;
    if (this._view) {
      this._view.hide();
      this._view.dispose();
    }
    this._view = null;
    this._view = new HotSpringMainView(this, this._model);
    this.setEvent();
    this._view.show();
    MainToolBar.Instance.show();
  }

  setEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ADD_OR_UPDATE, $m(this, "roomAddOrUpdate"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_CREATE, $m(this, "roomCreateSucceed"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_LIST_GET, $m(this, "roomListGet"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_REMOVE, $m(this, "roomRemove"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_TIME_END, $m(this, "addTimeFrame"));
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ADD_OR_UPDATE, $m(this, "roomAddOrUpdate"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_CREATE, $m(this, "roomCreateSucceed"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_LIST_GET, $m(this, "roomListGet"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_REMOVE, $m(this, "roomRemove"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_TIME_END, $m(this, "addTimeFrame"));
  }

  addTimeFrame(event: CrazyTankSocketEvent): void {
    SoundManager.instance.play("008");
    var alert: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.hotSpring.continu"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
    alert.moveEnable = false;
    alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
  }

  __alertResponse(evt: FrameEvent): void {
    SoundManager.instance.play("008");
    var alert: BaseAlerFrame = $as(evt.currentTarget, BaseAlerFrame);
    ObjectUtils.disposeObject(alert);
    if (alert.parent) {
      alert.parent.removeChild(alert);
    }
    if (evt.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.addTime();
    }
  }

  addTime(): void {
    var alert: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Money < 100) {
      alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      alert.moveEnable = false;
      alert.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      return;
    }
    SocketManager.Instance.out.sendHotAddTime();
  }

  _responseI(evt: FrameEvent): void {
    ($as(evt.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (evt.responseCode == FrameEvent.SUBMIT_CLICK || evt.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(evt.currentTarget);
  }

  roomAddOrUpdate(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: HotSpringRoomInfo = new HotSpringRoomInfo();
    _loc3_.roomNumber = _loc2_.readInt();
    _loc3_.roomID = _loc2_.readInt();
    _loc3_.roomName = _loc2_.readUTF();
    _loc3_.roomPassword = _loc2_.readUTF();
    _loc3_.effectiveTime = _loc2_.readInt();
    _loc3_.curCount = _loc2_.readInt();
    _loc3_.playerID = _loc2_.readInt();
    _loc3_.playerName = _loc2_.readUTF();
    _loc3_.startTime = _loc2_.readDate();
    _loc3_.roomIntroduction = _loc2_.readUTF();
    _loc3_.roomType = _loc2_.readInt();
    _loc3_.maxCount = _loc2_.readInt();
    _loc3_.roomIsPassword = _loc3_.roomPassword != "" && _loc3_.roomPassword.length > 0;
    this._model.roomAddOrUpdate(_loc3_);
  }

  hotSpringEnter(): void {
    SocketManager.Instance.out.sendHotSpringEnter();
  }

  roomCreateSucceed(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (!_loc3_) {
      return;
    }
    var _loc4_: HotSpringRoomInfo = new HotSpringRoomInfo();
    _loc4_.roomID = _loc2_.readInt();
    _loc4_.roomName = _loc2_.readUTF();
    _loc4_.roomPassword = _loc2_.readUTF();
    _loc4_.effectiveTime = _loc2_.readInt();
    _loc4_.curCount = _loc2_.readInt();
    _loc4_.playerID = _loc2_.readInt();
    _loc4_.playerName = _loc2_.readUTF();
    _loc4_.startTime = _loc2_.readDate();
    _loc4_.roomIntroduction = _loc2_.readUTF();
    _loc4_.roomType = _loc2_.readInt();
    _loc4_.maxCount = _loc2_.readInt();
    if (_loc4_.roomPassword && _loc4_.roomPassword != "" && _loc4_.roomPassword.length > 0) {
      _loc4_.roomIsPassword = true;
    }
    else {
      _loc4_.roomIsPassword = false;
    }
    this._model.roomSelf = _loc4_;
  }

  roomListGet(param1: CrazyTankSocketEvent): void {
    var _loc2_: HotSpringRoomInfo = null;
    var _loc3_: PackageIn = param1.pkg;
    var _loc4_: number = _loc3_.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc2_ = new HotSpringRoomInfo();
      _loc2_.roomNumber = _loc3_.readInt();
      _loc2_.roomID = _loc3_.readInt();
      _loc2_.roomName = _loc3_.readUTF();
      _loc2_.roomPassword = _loc3_.readUTF();
      _loc2_.effectiveTime = _loc3_.readInt();
      _loc2_.curCount = _loc3_.readInt();
      _loc2_.playerID = _loc3_.readInt();
      _loc2_.playerName = _loc3_.readUTF();
      _loc2_.startTime = _loc3_.readDate();
      _loc2_.roomIntroduction = _loc3_.readUTF();
      _loc2_.roomType = _loc3_.readInt();
      _loc2_.maxCount = _loc3_.readInt();
      this._model.roomAddOrUpdate(_loc2_);
      _loc5_++;
    }
  }

  roomRemove(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    this._model.roomRemove(_loc3_);
  }

  roomEnterConfirm(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.sendHotSpringRoomEnterConfirm(param1);
  }

  roomEnter(param1: number, param2: string): void {
    param1 |= 0;
    SocketManager.Instance.out.sendHotSpringRoomEnter(param1, param2);
  }

  quickEnterRoom(): void {
    SocketManager.Instance.out.sendHotSpringRoomQuickEnter();
  }

  roomCreate(param1: HotSpringRoomInfo): void {
    SocketManager.Instance.out.sendHotSpringRoomCreate(param1);
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    MainToolBar.Instance.hide();
    this.dispose();
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.HOT_SPRING_ROOM_LIST;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    if (this._view) {
      this._view.hide();
      this._view.dispose();
    }
    this._view = null;
    if (this._model) {
      this._model.dispose();
    }
    this._model = null;
  }

}
$class(HotSpringRoomListController, "hotSpring.controller.HotSpringRoomListController", {
  fields(this: HotSpringRoomListController) {
    this._view ??= null;
    this._model ??= null;
  },
});
