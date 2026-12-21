// Gerado de `church/controller/ChurchRoomController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int, uint } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { ChurchRoomModel } from "../model/ChurchRoomModel";
import { WeddingRoomView } from "../view/weddingRoom/WeddingRoomView";
import { Timer } from "@ddt/flash/utils/Timer";
import { StateType } from "../../ddt/states/StateType";
import { ChurchManager } from "../../ddt/manager/ChurchManager";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../ddt/constants/CacheConsts";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { ChatInputView } from "../../ddt/view/chat/ChatInputView";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { WeddingRoomEvent } from "../events/WeddingRoomEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { PlayerVO } from "../vo/PlayerVO";
import { Point } from "@ddt/flash/geom/Point";
import { StateManager } from "../../ddt/manager/StateManager";
import { ChurchRoomInfo } from "../../ddt/data/ChurchRoomInfo";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { WeddingRoomSwitchMovie } from "../view/weddingRoom/WeddingRoomSwitchMovie";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Event } from "@ddt/flash/events/Event";

export class ChurchRoomController extends BaseStateView {
  declare _sceneModel: ChurchRoomModel;
  declare _view: WeddingRoomView;
  declare timer: Timer;
  declare _baseAlerFrame: BaseAlerFrame;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  getBackType(): string {
    return StateType.CHURCH_ROOM_LIST;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    ChurchManager.instance.removeLoadingEvent();
    CacheSysManager.lock(CacheConsts.ALERT_IN_MARRY);
    super.enter(param1, param2);
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    SocketManager.Instance.out.sendCurrentState(0);
    MainToolBar.Instance.hide();
    this.init();
    this.addEvent();
  }

  init(): void {
    this._sceneModel = new ChurchRoomModel();
    this._view = new WeddingRoomView(this, this._sceneModel);
    this._view.show();
    this.resetTimer();
  }

  resetTimer(): void {
    var _loc1_: Date = null;
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
      _loc1_ = ChurchManager.instance.currentRoom.creactTime;
      _loc2_ = TimeManager.Instance.TotalDaysToNow(_loc1_) * 24;
      _loc3_ = (ChurchManager.instance.currentRoom.valideTimes - _loc2_) * 60;
      if (_loc3_ > 10) {
        this.stopTimer();
        this.timer = new Timer((_loc3_ - 10) * 60 * 1000, 1);
        this.timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
        this.timer.start();
      }
    }
  }

  __timerComplete(param1: TimerEvent): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneControler.timerComplete"));
    var _loc2_: ChatData = new ChatData();
    _loc2_.channel = ChatInputView.SYS_NOTICE;
    _loc2_.msg = LanguageMgr.GetTranslation("church.churchScene.SceneControler.timerComplete.msg");
    ChatManager.Instance.chat(_loc2_);
    this.stopTimer();
  }

  stopTimer(): void {
    if (this.timer) {
      this.timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this.timer = null;
    }
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_ENTER_MARRY_ROOM, $m(this, "__addPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_EXIT_MARRY_ROOM, $m(this, "__removePlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MOVE, $m(this, "__movePlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HYMENEAL, $m(this, "__startWedding"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONTINUATION, $m(this, "__continuation"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HYMENEAL_STOP, $m(this, "__stopWedding"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USEFIRECRACKERS, $m(this, "__onUseFire"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GUNSALUTE, $m(this, "__onUseSalute"));
    ChurchManager.instance.currentRoom.addEventListener(WeddingRoomEvent.WEDDING_STATUS_CHANGE, $m(this, "__updateWeddingStatus"));
    ChurchManager.instance.currentRoom.addEventListener(WeddingRoomEvent.ROOM_VALIDETIME_CHANGE, $m(this, "__updateValidTime"));
    ChurchManager.instance.addEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__sceneChange"));
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PLAYER_ENTER_MARRY_ROOM, $m(this, "__addPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PLAYER_EXIT_MARRY_ROOM, $m(this, "__removePlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MOVE, $m(this, "__movePlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HYMENEAL, $m(this, "__startWedding"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CONTINUATION, $m(this, "__continuation"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HYMENEAL_STOP, $m(this, "__stopWedding"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.USEFIRECRACKERS, $m(this, "__onUseFire"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GUNSALUTE, $m(this, "__onUseSalute"));
    ChurchManager.instance.currentRoom.removeEventListener(WeddingRoomEvent.WEDDING_STATUS_CHANGE, $m(this, "__updateWeddingStatus"));
    ChurchManager.instance.currentRoom.removeEventListener(WeddingRoomEvent.ROOM_VALIDETIME_CHANGE, $m(this, "__updateValidTime"));
    ChurchManager.instance.removeEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__sceneChange"));
  }

  __continuation(param1: CrazyTankSocketEvent): void {
    if (ChurchManager.instance.currentRoom) {
      ChurchManager.instance.currentRoom.valideTimes = uint(param1.pkg.readInt());
    }
  }

  __updateValidTime(param1: WeddingRoomEvent): void {
    this.resetTimer();
  }

  leaving(param1: BaseStateView): void {
    this.dispose();
    ChurchManager.instance.currentRoom = null;
    ChurchManager.instance.currentScene = false;
    SocketManager.Instance.out.sendExitRoom();
    super.leaving(param1);
  }

  getType(): string {
    return StateType.CHURCH_ROOM;
  }

  __addPlayer(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: PlayerInfo = new PlayerInfo();
    _loc3_.beginChanges();
    _loc3_.Grade = _loc2_.readInt();
    _loc3_.Hide = _loc2_.readInt();
    _loc3_.Repute = _loc2_.readInt();
    _loc3_.ID = _loc2_.readInt();
    _loc3_.NickName = _loc2_.readUTF();
    _loc3_.typeVIP = _loc2_.readByte();
    _loc3_.VIPLevel = _loc2_.readInt();
    _loc3_.Sex = _loc2_.readBoolean();
    _loc3_.Style = _loc2_.readUTF();
    _loc3_.Colors = _loc2_.readUTF();
    _loc3_.Skin = _loc2_.readUTF();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = _loc2_.readInt();
    _loc3_.FightPower = _loc2_.readInt();
    _loc3_.WinCount = _loc2_.readInt();
    _loc3_.TotalCount = _loc2_.readInt();
    _loc3_.Offer = _loc2_.readInt();
    _loc3_.commitChanges();
    var _loc6_: PlayerVO = new PlayerVO();
    _loc6_.playerInfo = _loc3_;
    _loc6_.playerPos = new Point(_loc4_, _loc5_);
    if (_loc3_.ID == PlayerManager.Instance.Self.ID) {
      return;
    }
    this._sceneModel.addPlayer(_loc6_);
  }

  __removePlayer(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.clientId;
    if (_loc2_ == PlayerManager.Instance.Self.ID) {
      StateManager.setState(StateType.CHURCH_ROOM_LIST);
    }
    else {
      if (ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_ING) {
        return;
      }
      this._sceneModel.removePlayer(_loc2_);
    }
  }

  __movePlayer(param1: CrazyTankSocketEvent): void {
    var _loc9_: Point = null;
    var _loc2_: number = param1.pkg.clientId;
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = param1.pkg.readInt();
    var _loc5_: string = param1.pkg.readUTF();
    if (ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_ING) {
      return;
    }
    if (_loc2_ == PlayerManager.Instance.Self.ID) {
      return;
    }
    var _loc6_: any[] = _loc5_.split(",");
    var _loc7_: any[] = [];
    var _loc8_: number = 0;
    while (_loc8_ < _loc6_.length) {
      _loc9_ = new Point(_loc6_[_loc8_], _loc6_[_loc8_ + 1]);
      _loc7_.push(_loc9_);
      _loc8_ += 2;
    }
    this._view.movePlayer(_loc2_, _loc7_);
  }

  __updateWeddingStatus(param1: WeddingRoomEvent): void {
    if (!ChurchManager.instance.currentScene) {
      this._view.switchWeddingView();
    }
  }

  playWeddingMovie(): void {
    this._view.playerWeddingMovie();
  }

  startWedding(): void {
    var _loc1_: Date = null;
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    var _loc4_: PlayerVO = null;
    if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self) && ChurchManager.instance.currentRoom.status != ChurchRoomInfo.WEDDING_ING) {
      _loc1_ = ChurchManager.instance.currentRoom.creactTime;
      _loc2_ = TimeManager.Instance.TotalDaysToNow(_loc1_) * 24;
      _loc3_ = (ChurchManager.instance.currentRoom.valideTimes - _loc2_) * 60;
      if (_loc3_ < 10) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneControler.startWedding.valid"));
        return;
      }
      _loc4_ = this._sceneModel.getPlayerFromID(PlayerManager.Instance.Self.SpouseID);
      if (!_loc4_) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneControler.startWedding.spouse"));
        return;
      }
      if (ChurchManager.instance.currentRoom.isStarted) {
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("church.churchScene.SceneControler.startWedding.isStarted"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
        return;
      }
      SocketManager.Instance.out.sendStartWedding();
    }
  }

  __frameEvent(param1: FrameEvent): void {
    var _loc2_: PlayerVO = null;
    if (this._baseAlerFrame) {
      this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
      this._baseAlerFrame.dispose();
      this._baseAlerFrame = null;
    }
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.Money < 999) {
          LeavePageManager.showFillFrame();
          return;
        }
        _loc2_ = this._sceneModel.getPlayerFromID(PlayerManager.Instance.Self.SpouseID);
        if (!_loc2_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.SceneControler.startWedding.spouse"));
          return;
        }
        SocketManager.Instance.out.sendStartWedding();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
    }
  }

  __startWedding(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: boolean = param1.pkg.readBoolean();
    if (_loc3_) {
      ChurchManager.instance.currentRoom.isStarted = true;
      ChurchManager.instance.currentRoom.status = ChurchRoomInfo.WEDDING_ING;
    }
  }

  __stopWedding(param1: CrazyTankSocketEvent): void {
    ChurchManager.instance.currentRoom.status = ChurchRoomInfo.WEDDING_NONE;
  }

  modifyDiscription(param1: string, param2: boolean, param3: string, param4: string): void {
    SocketManager.Instance.out.sendModifyChurchDiscription(param1, param2, param3, param4);
  }

  useFire(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._view.useFire(param1, param2);
  }

  __onUseFire(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = param1.pkg.readInt();
    this.useFire(_loc2_, _loc3_);
  }

  __onUseSalute(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    this.setSaulte(_loc2_);
  }

  setSaulte(param1: number): void {
    param1 |= 0;
    this._view.setSaulte(param1);
  }

  __sceneChange(param1: WeddingRoomEvent): void {
    this.readyEnterScene();
  }

  readyEnterScene(): void {
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    var _loc1_: WeddingRoomSwitchMovie = new WeddingRoomSwitchMovie(true, 0.06);
    this.addChild(_loc1_);
    _loc1_.playMovie();
    _loc1_.addEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__readyEnterOk"));
  }

  __readyEnterOk(param1: Event): void {
    param1.currentTarget.removeEventListener(WeddingRoomSwitchMovie.SWITCH_COMPLETE, $m(this, "__readyEnterOk"));
    this.enterScene();
  }

  enterScene(): void {
    var _loc1_: Point = null;
    this._sceneModel.reset();
    if (!ChurchManager.instance.currentScene) {
      _loc1_ = new Point(514, 637);
    }
    this._view.setMap(_loc1_);
    var _loc2_: number = !!ChurchManager.instance.currentScene ? int(int(2)) : int(int(1));
    SocketManager.Instance.out.sendSceneChange(_loc2_);
  }

  giftSubmit(param1: number): void {
    param1 >>>= 0;
    SocketManager.Instance.out.sendChurchLargess(param1);
  }

  roomContinuation(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.sendChurchContinuation(param1);
  }

  dispose(): void {
    this.removeEvent();
    this.stopTimer();
    if (this._sceneModel) {
      this._sceneModel.dispose();
    }
    this._sceneModel = null;
    if (this._view) {
      if (this._view.parent) {
        this._view.parent.removeChild(this._view);
      }
      this._view.dispose();
    }
    this._view = null;
    CacheSysManager.unlock(CacheConsts.ALERT_IN_MARRY);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_MARRY);
  }

}
$class(ChurchRoomController, "church.controller.ChurchRoomController", {
  fields(this: ChurchRoomController) {
    this._sceneModel ??= null;
    this._view ??= null;
    this.timer ??= null;
    this._baseAlerFrame ??= null;
  },
});
