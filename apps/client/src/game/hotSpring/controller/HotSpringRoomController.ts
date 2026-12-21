// Gerado de `hotSpring/controller/HotSpringRoomController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { HotSpringRoomModel } from "../model/HotSpringRoomModel";
import { HotSpringRoomView } from "../view/HotSpringRoomView";
import { HotSpringManager } from "../../ddt/manager/HotSpringManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";
import { PlayerVO } from "../vo/PlayerVO";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Point } from "@ddt/flash/geom/Point";
import { StateType } from "../../ddt/states/StateType";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class HotSpringRoomController extends BaseStateView {
  declare _model: HotSpringRoomModel;
  declare _view: HotSpringRoomView;
  declare _isActive: boolean;
  declare _messageTip: string;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    HotSpringManager.instance.removeLoadingEvent();
    this._model = HotSpringRoomModel.Instance;
    if (this._view) {
      this._view.hide();
      this._view.dispose();
    }
    this._view = null;
    this._view = new HotSpringRoomView(this, this._model);
    this._view.show();
    this.graphics.beginFill(0);
    this.graphics.drawRect(0, 0, 1000, 600);
    this.graphics.endFill();
    this.setEvent();
  }

  setEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ADD_OR_UPDATE, $m(this, "roomAddOrUpdate"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_ADD, $m(this, "roomPlayerAdd"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_REMOVE_NOTICE, $m(this, "roomPlayerRemoveNotice"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_TARGET_POINT, $m(this, "roomPlayerTargetPoint"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONTINU_BY_MONEY_SUCCESS, $m(this, "updateTime"));
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ADD_OR_UPDATE, $m(this, "roomAddOrUpdate"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_ADD, $m(this, "roomPlayerAdd"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_REMOVE_NOTICE, $m(this, "roomPlayerRemoveNotice"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_TARGET_POINT, $m(this, "roomPlayerTargetPoint"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CONTINU_BY_MONEY_SUCCESS, $m(this, "updateTime"));
    this.removeEventListener(Event.ACTIVATE, $m(this, "__activeChange"));
    this.removeEventListener(Event.DEACTIVATE, $m(this, "__activeChange"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__activeChange"));
  }

  updateTime(event: CrazyTankSocketEvent): void {
    this._view.updataRoomTime();
  }

  hotAddtime(): void {
    SocketManager.Instance.out.sendHotAddTime();
  }

  __activeChange(param1: Event): void {
    if (param1.type == Event.DEACTIVATE) {
      this._isActive = false;
    }
    else {
      this._isActive = true;
    }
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
    if (HotSpringManager.instance.roomCurrently && _loc3_.roomID == HotSpringManager.instance.roomCurrently.roomID) {
      HotSpringManager.instance.roomCurrently = _loc3_;
    }
  }

  roomPlayerAdd(param1: CrazyTankSocketEvent): void {
    var _loc4_: PlayerVO = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    if (_loc3_ == PlayerManager.Instance.Self.ID) {
      _loc4_ = this._model.selfVO;
    }
    else {
      _loc4_ = new PlayerVO();
    }
    var _loc5_: PlayerInfo = PlayerManager.Instance.findPlayer(_loc3_);
    _loc5_.beginChanges();
    _loc5_.Grade = _loc2_.readInt();
    _loc5_.Hide = _loc2_.readInt();
    _loc5_.Repute = _loc2_.readInt();
    _loc5_.NickName = _loc2_.readUTF();
    _loc5_.typeVIP = _loc2_.readByte();
    _loc5_.VIPLevel = _loc2_.readInt();
    _loc5_.Sex = _loc2_.readBoolean();
    _loc5_.Style = _loc2_.readUTF();
    _loc5_.Colors = _loc2_.readUTF();
    _loc5_.Skin = _loc2_.readUTF();
    var _loc6_: Point = new Point(_loc2_.readInt(), _loc2_.readInt());
    _loc5_.FightPower = _loc2_.readInt();
    _loc5_.WinCount = _loc2_.readInt();
    _loc5_.TotalCount = _loc2_.readInt();
    _loc4_.playerDirection = _loc2_.readInt();
    _loc5_.commitChanges();
    _loc4_.playerInfo = _loc5_;
    _loc4_.playerPos = _loc6_;
    if (_loc3_ == PlayerManager.Instance.Self.ID) {
      this._model.selfVO = _loc4_;
    }
    this._model.roomPlayerAddOrUpdate(_loc4_);
  }

  roomPlayerRemoveSend(param1: string = ""): void {
    HotSpringManager.instance.messageTip = param1;
    SocketManager.Instance.out.sendHotSpringRoomPlayerRemove();
  }

  roomPlayerRemoveNotice(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    this._model.roomPlayerRemove(_loc3_);
  }

  roomPlayerTargetPointSend(param1: PlayerVO): void {
    SocketManager.Instance.out.sendHotSpringRoomPlayerTargetPoint(param1);
  }

  roomPlayerTargetPoint(param1: CrazyTankSocketEvent): void {
    var _loc11_: Point = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: string = _loc2_.readUTF();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = _loc2_.readInt();
    var _loc6_: number = _loc2_.readInt();
    var _loc7_: any[] = _loc3_.split(",");
    var _loc8_: any[] = [];
    var _loc9_: number = 0;
    while (_loc9_ < _loc7_.length) {
      _loc11_ = new Point(_loc7_[_loc9_], _loc7_[_loc9_ + 1]);
      _loc8_.push(_loc11_);
      _loc9_ += 2;
    }
    var _loc10_: PlayerVO = $as(this._model.roomPlayerList.get(_loc4_), PlayerVO);
    if (!_loc10_) {
      return;
    }
    if (this._isActive) {
      _loc10_.currentWalkStartPoint = new Point(_loc5_, _loc6_);
      _loc10_.walkPath = _loc8_;
      this._model.roomPlayerAddOrUpdate(_loc10_);
    }
    else {
      _loc10_.playerPos = _loc8_.pop();
    }
  }

  roomRenewalFee(param1: HotSpringRoomInfo): void {
    SocketManager.Instance.out.sendHotSpringRoomRenewalFee(param1.roomID);
  }

  roomEdit(param1: HotSpringRoomInfo): void {
    SocketManager.Instance.out.sendHotSpringRoomEdit(param1);
  }

  roomPlayerContinue(param1: boolean): void {
    SocketManager.Instance.out.sendHotSpringRoomPlayerContinue(param1);
  }

  leaving(param1: BaseStateView): void {
    this.roomPlayerRemoveSend();
    this.dispose();
    super.leaving(param1);
  }

  getBackType(): string {
    return StateType.HOT_SPRING_ROOM_LIST;
  }

  getType(): string {
    return StateType.HOT_SPRING_ROOM;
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
$class(HotSpringRoomController, "hotSpring.controller.HotSpringRoomController", {
  fields(this: HotSpringRoomController) {
    this._model ??= null;
    this._view ??= null;
    this._isActive = true;
    this._messageTip ??= null;
  },
});
