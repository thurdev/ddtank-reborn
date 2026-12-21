// Gerado de `church/controller/ChurchRoomListController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, uint } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { ChurchRoomListModel } from "../model/ChurchRoomListModel";
import { ChurchMainView } from "../view/ChurchMainView";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ChurchRoomInfo } from "../../ddt/data/ChurchRoomInfo";
import { PathManager } from "../../ddt/manager/PathManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ExternalInterfaceManager } from "../../ddt/manager/ExternalInterfaceManager";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { ChurchManager } from "../../ddt/manager/ChurchManager";
import { Event } from "@ddt/flash/events/Event";
import { StateType } from "../../ddt/states/StateType";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class ChurchRoomListController extends BaseStateView {
  declare _model: ChurchRoomListModel;
  declare _view: ChurchMainView;
  declare _mapSrcLoaded: boolean;
  declare _mapServerReady: boolean;

  static readonly UNMARRY: string = "unmarry";

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this.init();
    this.addEvent();
    MainToolBar.Instance.show();
    SoundManager.instance.playMusic("062");
  }

  init(): void {
    this._model = new ChurchRoomListModel();
    this._view = new ChurchMainView(this, this._model);
    this._view.show();
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_ROOM_CREATE, $m(this, "__addRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_ROOM_DISPOSE, $m(this, "__removeRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_ROOM_UPDATE, $m(this, "__updateRoom"));
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MARRY_ROOM_CREATE, $m(this, "__addRoom"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MARRY_ROOM_DISPOSE, $m(this, "__removeRoom"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MARRY_ROOM_UPDATE, $m(this, "__updateRoom"));
  }

  __addRoom(param1: CrazyTankSocketEvent): void {
    var _loc6_: SelfInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (!_loc3_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.weddingRoom.WeddingRoomControler.addRoom"));
      return;
    }
    var _loc4_: ChurchRoomInfo = new ChurchRoomInfo();
    _loc4_.id = _loc2_.readInt();
    _loc4_.isStarted = _loc2_.readBoolean();
    _loc4_.roomName = _loc2_.readUTF();
    _loc4_.isLocked = _loc2_.readBoolean();
    _loc4_.mapID = _loc2_.readInt();
    _loc4_.valideTimes = uint(_loc2_.readInt());
    _loc4_.currentNum = uint(_loc2_.readInt());
    _loc4_.createID = _loc2_.readInt();
    _loc4_.createName = _loc2_.readUTF();
    _loc4_.groomID = _loc2_.readInt();
    _loc4_.groomName = _loc2_.readUTF();
    _loc4_.brideID = _loc2_.readInt();
    _loc4_.brideName = _loc2_.readUTF();
    _loc4_.creactTime = _loc2_.readDate();
    var _loc5_: number = _loc2_.readByte();
    if (_loc5_ == 1) {
      _loc4_.status = ChurchRoomInfo.WEDDING_NONE;
    }
    else {
      _loc4_.status = ChurchRoomInfo.WEDDING_ING;
    }
    if (PathManager.solveExternalInterfaceEnabel()) {
      _loc6_ = PlayerManager.Instance.Self;
      ExternalInterfaceManager.sendToAgent(8, _loc6_.ID, _loc6_.NickName, ServerManager.Instance.zoneName, -1, "", _loc6_.SpouseName);
    }
    _loc4_.discription = _loc2_.readUTF();
    this._model.addRoom(_loc4_);
  }

  __removeRoom(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    this._model.removeRoom(_loc2_);
  }

  __updateRoom(param1: CrazyTankSocketEvent): void {
    var _loc4_: ChurchRoomInfo = null;
    var _loc5_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      _loc4_ = new ChurchRoomInfo();
      _loc4_.id = _loc2_.readInt();
      _loc4_.isStarted = _loc2_.readBoolean();
      _loc4_.roomName = _loc2_.readUTF();
      _loc4_.isLocked = _loc2_.readBoolean();
      _loc4_.mapID = _loc2_.readInt();
      _loc4_.valideTimes = uint(_loc2_.readInt());
      _loc4_.currentNum = uint(_loc2_.readInt());
      _loc4_.createID = _loc2_.readInt();
      _loc4_.createName = _loc2_.readUTF();
      _loc4_.groomID = _loc2_.readInt();
      _loc4_.groomName = _loc2_.readUTF();
      _loc4_.brideID = _loc2_.readInt();
      _loc4_.brideName = _loc2_.readUTF();
      _loc4_.creactTime = _loc2_.readDate();
      _loc5_ = _loc2_.readByte();
      if (_loc5_ == 1) {
        _loc4_.status = ChurchRoomInfo.WEDDING_NONE;
      }
      else {
        _loc4_.status = ChurchRoomInfo.WEDDING_ING;
      }
      _loc4_.discription = _loc2_.readUTF();
      this._model.updateRoom(_loc4_);
    }
  }

  createRoom(param1: ChurchRoomInfo): void {
    if (ChurchManager.instance.selfRoom) {
      SocketManager.Instance.out.sendEnterRoom(0, "");
    }
    SocketManager.Instance.out.sendCreateRoom(param1.roomName, !!Boolean(param1.password) ? param1.password : "", param1.mapID, param1.valideTimes, param1.canInvite, param1.discription);
  }

  unmarry(param1: boolean = false): void {
    if (ChurchManager.instance._selfRoom) {
      if (ChurchManager.instance._selfRoom.status == ChurchRoomInfo.WEDDING_ING) {
        SocketManager.Instance.out.sendUnmarry(true);
        SocketManager.Instance.out.sendUnmarry(param1);
        if (this._model && ChurchManager.instance._selfRoom) {
          this._model.removeRoom(ChurchManager.instance._selfRoom.id);
        }
        this.dispatchEvent(new Event(ChurchRoomListController.UNMARRY));
        return;
      }
    }
    SocketManager.Instance.out.sendUnmarry(param1);
    if (this._model && ChurchManager.instance._selfRoom) {
      this._model.removeRoom(ChurchManager.instance._selfRoom.id);
    }
    this.dispatchEvent(new Event(ChurchRoomListController.UNMARRY));
  }

  changeViewState(param1: string): void {
    this._view.changeState(param1);
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    SocketManager.Instance.out.sendExitMarryRoom();
    MainToolBar.Instance.backFunction = null;
    MainToolBar.Instance.hide();
    this.dispose();
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.CHURCH_ROOM_LIST;
  }

  dispose(): void {
    this.removeEvent();
    if (this._model) {
      this._model.dispose();
    }
    this._model = null;
    if (this._view) {
      if (this._view.parent) {
        this._view.parent.removeChild(this._view);
      }
      this._view.dispose();
    }
    this._view = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChurchRoomListController, "church.controller.ChurchRoomListController", {
  fields(this: ChurchRoomListController) {
    this._model ??= null;
    this._view ??= null;
    this._mapSrcLoaded = false;
    this._mapServerReady = false;
  },
});
