// Gerado de `roomList/pvpRoomList/RoomListController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { RoomListModel } from "./RoomListModel";
import { Sprite } from "@ddt/flash/display/Sprite";
import { RoomListView } from "./RoomListView";
import { RoomListCreateRoomView } from "./RoomListCreateRoomView";
import { RoomInfo } from "../../room/model/RoomInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerTipManager } from "../../ddt/manager/PlayerTipManager";
import { PlayerTip } from "../../ddt/view/tips/PlayerTip";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StatisticManager } from "../../ddt/manager/StatisticManager";
import { LookupEnumerate } from "../LookupEnumerate";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { ParticleManager } from "../../par/ParticleManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { EffortMovieClipManager } from "../../ddt/manager/EffortMovieClipManager";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../ddt/constants/CacheConsts";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { Step } from "../../trainer/data/Step";
import { ArrowType } from "../../trainer/data/ArrowType";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { StateType } from "../../ddt/states/StateType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FriendListPlayer } from "../../ddt/data/player/FriendListPlayer";
import { RoomManager } from "../../room/RoomManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { LookupRoomFrame } from "../LookupRoomFrame";
import type { PassInputFrame } from "../PassInputFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RoomListController extends BaseStateView {
  declare _model: RoomListModel;
  declare _container$RoomListController: Sprite;
  declare _view: RoomListView;
  declare _createRoomView: RoomListCreateRoomView;
  declare _findRoom: LookupRoomFrame;
  declare _passinput: PassInputFrame;

  static isShowTutorial: boolean = false;

  constructor() {
    super();
  }

  static disorder(param1: any[]): any[] {
    var _loc5_: number = 0;
    var _loc6_: RoomInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc5_ = int(Math.random() * 10000 % param1.length);
      _loc6_ = param1[_loc2_];
      param1[_loc2_] = param1[_loc5_];
      param1[_loc5_] = _loc6_;
      _loc2_++;
    }
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (!($as(param1[_loc4_], RoomInfo)).isPlaying) {
        _loc3_.push(param1[_loc4_]);
      }
      else {
        _loc3_.unshift(param1[_loc4_]);
      }
      _loc4_++;
    }
    return _loc3_;
  }

  init(): void {
    this._model = new RoomListModel();
    this._container$RoomListController = new Sprite();
    this._container$RoomListController.graphics.beginFill(0, 0);
    this._container$RoomListController.graphics.drawRect(0, 0, 1000, 600);
    this._container$RoomListController.graphics.endFill();
    this._view = new RoomListView(this, this._model);
    this._container$RoomListController.addChild(this._view);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_ROOMLIST_UPDATE, $m(this, "__addRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_ADD_USER, $m(this, "__addWaitingPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_REMOVE_USER, $m(this, "__removeWaitingPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ROOMLIST_PASS, $m(this, "__roomListPass"));
    this._container$RoomListController.addEventListener(MouseEvent.CLICK, $m(this, "__containerClick"));
    PlayerTipManager.instance.addEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
  }

  __addRoom(param1: CrazyTankSocketEvent): void {
    var _loc6_: number = 0;
    var _loc7_: RoomInfo = null;
    var _loc2_: any[] = [];
    var _loc3_: PackageIn = param1.pkg;
    this._model.roomTotal = _loc3_.readInt();
    var _loc4_: number = _loc3_.readInt();
    // room count per page
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = _loc3_.readInt();
      _loc7_ = this._model.getRoomById(_loc6_);
      if (_loc7_ == null) {
        _loc7_ = new RoomInfo();
      }
      _loc7_.ID = _loc6_;
      _loc7_.type = _loc3_.readByte();
      _loc7_.timeType = _loc3_.readByte();
      _loc7_.totalPlayer = _loc3_.readByte();
      _loc7_.viewerCnt = _loc3_.readByte();
      _loc7_.maxViewerCnt = _loc3_.readByte();
      _loc7_.placeCount = _loc3_.readByte();
      _loc7_.IsLocked = _loc3_.readBoolean();
      _loc7_.mapId = _loc3_.readInt();
      _loc7_.isPlaying = _loc3_.readBoolean();
      _loc7_.Name = _loc3_.readUTF();
      _loc7_.gameMode = _loc3_.readByte();
      _loc7_.hardLevel = _loc3_.readByte();
      _loc7_.levelLimits = _loc3_.readInt();
      _loc7_.isOpenBoss = _loc3_.readBoolean();
      _loc2_.push(_loc7_);
      _loc5_++;
    }
    this.updataRoom(_loc2_);
  }

  updataRoom(param1: any[]): void {
    if (param1.length == 0) {
      this._model.updateRoom(param1);
      return;
    }
    if (($as(param1[0], RoomInfo)).type <= 2) {
      this._model.updateRoom(param1);
    }
  }

  __addWaitingPlayer(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: PlayerInfo = PlayerManager.Instance.findPlayer(_loc2_.clientId);
    _loc3_.beginChanges();
    _loc3_.Grade = _loc2_.readInt();
    _loc3_.Sex = _loc2_.readBoolean();
    _loc3_.NickName = _loc2_.readUTF();
    _loc3_.IsVIP = _loc2_.readBoolean();
    _loc3_.VIPLevel = _loc2_.readInt();
    _loc3_.ConsortiaName = _loc2_.readUTF();
    _loc3_.Offer = _loc2_.readInt();
    _loc3_.WinCount = _loc2_.readInt();
    _loc3_.TotalCount = _loc2_.readInt();
    _loc3_.EscapeCount = _loc2_.readInt();
    _loc3_.ConsortiaID = _loc2_.readInt();
    _loc3_.Repute = _loc2_.readInt();
    _loc3_.IsMarried = _loc2_.readBoolean();
    if (_loc3_.IsMarried) {
      _loc3_.SpouseID = _loc2_.readInt();
      _loc3_.SpouseName = _loc2_.readUTF();
    }
    _loc3_.LoginName = _loc2_.readUTF();
    _loc3_.FightPower = _loc2_.readInt();
    _loc3_.apprenticeshipState = _loc2_.readInt();
    _loc3_.commitChanges();
    this._model.addWaitingPlayer(_loc3_);
  }

  __removeWaitingPlayer(param1: CrazyTankSocketEvent): void {
    this._model.removeWaitingPlayer(param1.pkg.clientId);
  }

  setRoomShowMode(param1: number): void {
    param1 |= 0;
    this._model.roomShowMode = param1;
  }

  __roomListPass(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    if (this._passinput) {
      this._passinput.dispose();
    }
    this._passinput = null;
    if (!this._passinput) {
      this._passinput = ComponentFactory.Instance.creat("roomList.RoomList.passInputFrame");
      LayerManager.Instance.addToLayer(this._passinput, LayerManager.GAME_DYNAMIC_LAYER);
    }
    this._passinput.ID = _loc2_;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    SoundManager.instance.playMusic("062");
    super.enter(param1, param2);
    ++StatisticManager.loginRoomListNum;
    SocketManager.Instance.out.sendCurrentState(1);
    this.init();
    this.initEvent();
    SocketManager.Instance.out.sendSceneLogin(LookupEnumerate.ROOM_LIST);
    MainToolBar.Instance.show();
    ParticleManager.initPartical(PathManager.FLASHSITE);
    EffortMovieClipManager.Instance.show();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_FIGHT, 1200);
    NewHandContainer.Instance.clearArrowByID(1);
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CREATE_ROOM_TIP)) {
      NewHandContainer.Instance.showArrow(ArrowType.CREAT_ROOM, 0, "trainer.creatRoomArrowPos", "asset.trainer.creatRoomTipAsset", "trainer.creatRoomTipPos");
    }
    AcademyManager.Instance.showAlert();
    PlayerManager.Instance.Self.isUpGradeInGame = false;
  }

  __modelCompleted(param1: Event): void {
  }

  leaving(param1: BaseStateView): void {
    this.dispose();
    GameInSocketOut.sendExitScene();
    MainToolBar.Instance.hide();
    super.leaving(param1);
  }

  getView(): DisplayObject {
    return this._container$RoomListController;
  }

  getType(): string {
    return StateType.ROOM_LIST;
  }

  sendGoIntoRoom(param1: RoomInfo): void {
  }

  showFindRoom(): void {
    if (this._findRoom) {
      this._findRoom.dispose();
    }
    this._findRoom = null;
    this._findRoom = ComponentFactory.Instance.creat("roomList.RoomList.lookupFrame");
    LayerManager.Instance.addToLayer(this._findRoom, LayerManager.GAME_DYNAMIC_LAYER);
  }

  __containerClick(param1: MouseEvent): void {
  }

  __onChanllengeClick(param1: Event): void {
    if (PlayerTipManager.instance.info.Grade < 4) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.cantBeChallenged"));
      return;
    }
    if (PlayerTipManager.instance.info.playerState.StateID == 0 && $is(param1.target.info, FriendListPlayer)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.friendOffline"));
      return;
    }
    var _loc2_: number = int(Math.random() * RoomListCreateRoomView.PREWORD.length);
    GameInSocketOut.sendCreateRoom(RoomListCreateRoomView.PREWORD[_loc2_], RoomInfo.CHALLENGE_ROOM, 2, "");
    RoomManager.Instance.tempInventPlayerID = int(PlayerTipManager.instance.info.ID);
    PlayerTipManager.instance.removeEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
  }

  dispose(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.CREAT_ROOM);
    PlayerTipManager.instance.removeEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
    if (this._createRoomView) {
      this._createRoomView.dispose();
    }
    if (this._findRoom) {
      this._findRoom.dispose();
    }
    if (this._model) {
      this._model.dispose();
    }
    this._createRoomView = null;
    this._view.dispose();
    this._view = null;
    this._model = null;
    this._findRoom = null;
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_ROOMLIST_UPDATE, $m(this, "__addRoom"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SCENE_ADD_USER, $m(this, "__addWaitingPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SCENE_REMOVE_USER, $m(this, "__removeWaitingPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ROOMLIST_PASS, $m(this, "__roomListPass"));
    this._container$RoomListController.removeEventListener(MouseEvent.CLICK, $m(this, "__containerClick"));
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  showCreateView(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.CREAT_ROOM);
    if (this._createRoomView != null) {
      this._createRoomView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
      this._createRoomView.dispose();
    }
    this._createRoomView = null;
    this._createRoomView = ComponentFactory.Instance.creat("roomList.pvpRoomList.RoomListCreateRoomView");
    LayerManager.Instance.addToLayer(this._createRoomView, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onRespose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CANCEL_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      if (PlayerManager.Instance.Self.Grade < 6) {
        NewHandContainer.Instance.showArrow(ArrowType.CREAT_ROOM, 0, "trainer.creatRoomArrowPos", "asset.trainer.creatRoomTipAsset", "trainer.creatRoomTipPos");
      }
    }
  }

}
$class(RoomListController, "roomList.pvpRoomList.RoomListController", {
  fields(this: RoomListController) {
    this._model ??= null;
    this._container$RoomListController ??= null;
    this._view ??= null;
    this._createRoomView ??= null;
    this._findRoom ??= null;
    this._passinput ??= null;
  },
});
