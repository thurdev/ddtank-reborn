// Gerado de `ddt/manager/HotSpringManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { HotSpringRoomInfo } from "../data/HotSpringRoomInfo";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { PlayerManager } from "./PlayerManager";
import { Experience } from "../data/Experience";
import { ChatManager } from "./ChatManager";
import { MessageTipManager } from "./MessageTipManager";
import { HotSpringRoomEvent } from "../../hotSpring/event/HotSpringRoomEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class HotSpringManager extends EventDispatcher {
  declare _roomCurrently: HotSpringRoomInfo;
  declare _playerEffectiveTime: number;
  declare _playerEnterRoomTime: Date;
  declare messageTip: string;
  declare _isRemoveLoading: boolean;

  static _instance: HotSpringManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): HotSpringManager {
    if (!HotSpringManager._instance) {
      HotSpringManager._instance = new HotSpringManager();
    }
    return HotSpringManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ENTER, $m(this, "roomEnterSucceed"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_PLAYER_REMOVE, $m(this, "roomPlayerRemove"));
  }

  roomPlayerRemove(param1: CrazyTankSocketEvent = null): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: string = _loc2_.readUTF();
    this.roomCurrently = null;
    if (PlayerManager.Instance.Self.Grade < Experience.MAX_LEVEL) {
      if (_loc3_ && _loc3_ != "" && _loc3_.length > 0) {
        ChatManager.Instance.sysChatYellow(_loc3_);
        MessageTipManager.getInstance().show(_loc3_);
      }
    }
    if (this.messageTip && this.messageTip != "" && this.messageTip.length > 0) {
      ChatManager.Instance.sysChatYellow(this.messageTip);
      MessageTipManager.getInstance().show(this.messageTip);
    }
    this.dispatchEvent(new HotSpringRoomEvent(HotSpringRoomEvent.ROOM_PLAYER_REMOVE, PlayerManager.Instance.Self.ID));
  }

  get roomCurrently(): HotSpringRoomInfo {
    return this._roomCurrently;
  }

  set roomCurrently(param1: HotSpringRoomInfo) {
    if (param1 && (!this._roomCurrently || this._roomCurrently.roomID != param1.roomID)) {
      this._roomCurrently = param1;
      this.roomEnter();
      return;
    }
    this._roomCurrently = param1;
  }

  roomEnterSucceed(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: HotSpringRoomInfo = new HotSpringRoomInfo();
    _loc3_.roomID = _loc2_.readInt();
    _loc3_.roomNumber = _loc2_.readInt();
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
    this._playerEnterRoomTime = _loc2_.readDate();
    this._playerEffectiveTime = _loc2_.readInt();
    this.roomCurrently = _loc3_;
  }

  roomEnter(): void {
    if (StateManager.getState(StateType.HOT_SPRING_ROOM) == null) {
      this._isRemoveLoading = false;
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    }
    StateManager.setState(StateType.HOT_SPRING_ROOM);
  }

  __loadingIsClose(param1: Event): void {
    this._isRemoveLoading = true;
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    SocketManager.Instance.out.sendHotSpringRoomPlayerRemove();
  }

  removeLoadingEvent(): void {
    if (!this._isRemoveLoading) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    }
  }

  get playerEffectiveTime(): number {
    return this._playerEffectiveTime;
  }

  set playerEffectiveTime(param1: number) {
    param1 |= 0;
    this._playerEffectiveTime = param1;
  }

  get playerEnterRoomTime(): Date {
    return this._playerEnterRoomTime;
  }

  set playerEnterRoomTime(param1: Date) {
    this._playerEnterRoomTime = param1;
  }

}
$class(HotSpringManager, "ddt.manager.HotSpringManager", {
  fields(this: HotSpringManager) {
    this._roomCurrently ??= null;
    this._playerEffectiveTime ??= 0;
    this._playerEnterRoomTime ??= null;
    this.messageTip ??= null;
    this._isRemoveLoading = true;
  },
  describe: "v:messageTip:String;a:roomCurrently:ddt.data::HotSpringRoomInfo:readwrite;a:playerEffectiveTime:int:readwrite;a:playerEnterRoomTime:Date:readwrite",
});
