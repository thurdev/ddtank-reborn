// Gerado de `roomList/pveRoomList/DungeonListController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DungeonListModel } from "./DungeonListModel";
import { DungeonListView } from "./DungeonListView";
import { RoomInfo } from "../../room/model/RoomInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerTipManager } from "../../ddt/manager/PlayerTipManager";
import { PlayerTip } from "../../ddt/view/tips/PlayerTip";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StatisticManager } from "../../ddt/manager/StatisticManager";
import { LookupEnumerate } from "../LookupEnumerate";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { EffortMovieClipManager } from "../../ddt/manager/EffortMovieClipManager";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../ddt/constants/CacheConsts";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { StateType } from "../../ddt/states/StateType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FriendListPlayer } from "../../ddt/data/player/FriendListPlayer";
import { RoomListCreateRoomView } from "../pvpRoomList/RoomListCreateRoomView";
import { RoomManager } from "../../room/RoomManager";
import { DungeonInfo } from "../../ddt/data/map/DungeonInfo";
import { MapManager } from "../../ddt/manager/MapManager";
import type { DungeonCreateRoomView } from "./DungeonCreateRoomView";
import type { PassInputFrame } from "../PassInputFrame";
import type { LookupRoomFrame } from "../LookupRoomFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Event } from "@ddt/flash/events/Event";

export class DungeonListController extends BaseStateView {
  declare _container$DungeonListController: Sprite;
  declare _model: DungeonListModel;
  declare _view: DungeonListView;
  declare _createview: DungeonCreateRoomView;
  declare _passinput: PassInputFrame;
  declare _findRoom: LookupRoomFrame;
  declare _defaluDungeonMapId_3: number;
  declare _defaluDungeonMapId_4: number;

  static isShowTutorial: boolean = false;

  constructor() {
    super();
    this.upMapId();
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
    this._model = new DungeonListModel();
    this._container$DungeonListController = new Sprite();
    this._container$DungeonListController.graphics.beginFill(0, 0);
    this._container$DungeonListController.graphics.drawRect(0, 0, 1000, 600);
    this._container$DungeonListController.graphics.endFill();
    this._view = new DungeonListView(this, this._model);
    this._container$DungeonListController.addChild(this._view);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_ROOMLIST_UPDATE, $m(this, "__addRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_ADD_USER, $m(this, "__addWaitingPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_REMOVE_USER, $m(this, "__removeWaitingPlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ROOMLIST_PASS, $m(this, "__roomListPass"));
    PlayerTipManager.instance.addEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
  }

  __addRoom(param1: CrazyTankSocketEvent): void {
    var _loc6_: number = 0;
    var _loc7_: RoomInfo = null;
    var _loc2_: any[] = [];
    var _loc3_: PackageIn = param1.pkg;
    this._model.roomTotal = _loc3_.readInt();
    var _loc4_: number = _loc3_.readInt();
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
      if (_loc7_.type != RoomInfo.FRESHMAN_ROOM) {
        _loc2_.push(_loc7_);
      }
      _loc5_++;
    }
    this.updataRoom(_loc2_);
  }

  updataRoom(param1: any[]): void {
    if (param1.length == 0) {
      this._model.updateRoom(param1);
      return;
    }
    if (($as(param1[0], RoomInfo)).type > 2) {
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
    SocketManager.Instance.out.sendSceneLogin(LookupEnumerate.DUNGEON_LIST);
    MainToolBar.Instance.show();
    EffortMovieClipManager.Instance.show();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_FIGHT, 1200);
    AcademyManager.Instance.showAlert();
    PlayerManager.Instance.Self.isUpGradeInGame = false;
  }

  leaving(param1: BaseStateView): void {
    this.dispose();
    GameInSocketOut.sendExitScene();
    MainToolBar.Instance.hide();
    super.leaving(param1);
  }

  getView(): DisplayObject {
    return this._container$DungeonListController;
  }

  getType(): string {
    return StateType.DUNGEON_LIST;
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
    GameInSocketOut.sendCreateRoom(RoomListCreateRoomView.PREWORD[_loc2_], 1, 2, "");
    RoomManager.Instance.tempInventPlayerID = int(PlayerTipManager.instance.info.ID);
    PlayerTipManager.instance.removeEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
  }

  upMapId(): void {
    var _loc1_: DungeonInfo = $as(MapManager.getListByType(3)[0], DungeonInfo);
    if (_loc1_) {
      this._defaluDungeonMapId_3 = _loc1_.ID;
    }
    var _loc2_: DungeonInfo = $as(MapManager.getListByType(4)[0], DungeonInfo);
    if (_loc2_) {
      this._defaluDungeonMapId_4 = _loc2_.ID;
    }
  }

  dispose(): void {
    PlayerTipManager.instance.removeEventListener(PlayerTip.CHALLENGE, $m(this, "__onChanllengeClick"));
    if (this._createview) {
      this._createview.dispose();
    }
    if (this._findRoom) {
      this._findRoom.dispose();
    }
    if (this._view) {
      this._view.dispose();
    }
    if (this._model) {
      this._model.dispose();
    }
    this._createview = null;
    this._findRoom = null;
    this._view = null;
    this._model = null;
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_ROOMLIST_UPDATE, $m(this, "__addRoom"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SCENE_ADD_USER, $m(this, "__addWaitingPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SCENE_REMOVE_USER, $m(this, "__removeWaitingPlayer"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ROOMLIST_PASS, $m(this, "__roomListPass"));
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  showCreateView(): void {
    if (this._createview != null) {
      this._createview.dispose();
    }
    this._createview = null;
    this._createview = ComponentFactory.Instance.creat("roomList.pveRoomList.DungeonCreateRoomView");
    LayerManager.Instance.addToLayer(this._createview, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
  }

}
$class(DungeonListController, "roomList.pveRoomList.DungeonListController", {
  fields(this: DungeonListController) {
    this._container$DungeonListController ??= null;
    this._model ??= null;
    this._view ??= null;
    this._createview ??= null;
    this._passinput ??= null;
    this._findRoom ??= null;
    this._defaluDungeonMapId_3 ??= 0;
    this._defaluDungeonMapId_4 ??= 0;
  },
});
