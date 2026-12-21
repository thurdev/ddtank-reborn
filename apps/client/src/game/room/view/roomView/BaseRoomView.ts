// Gerado de `room/view/roomView/BaseRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { RoomInfo } from "../../model/RoomInfo";
import { RoomViewerItem } from "../RoomViewerItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RoomPlayerItem } from "../RoomPlayerItem";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../RoomManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { UIModuleLoader } from "../../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../../com/pickgliss/events/UIModuleEvent";
import { UIModuleSmallLoading } from "../../../ddt/view/UIModuleSmallLoading";
import { UIModuleTypes } from "../../../ddt/data/UIModuleTypes";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { MainToolBar } from "../../../ddt/view/MainToolBar";
import { NewHandQueue } from "../../../trainer/controller/NewHandQueue";
import { RoomPlayer } from "../../model/RoomPlayer";
import { AcademyManager } from "../../../ddt/manager/AcademyManager";
import { TaskManager } from "../../../ddt/manager/TaskManager";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import type { RoomRightPropView } from "../RoomRightPropView";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { InviteFrame } from "../../../invite/InviteFrame";

export class BaseRoomView extends Sprite {
  declare _hostTimer: Timer;
  declare _normalTimer: Timer;
  declare _info: RoomInfo;
  declare _roomPropView: RoomRightPropView;
  declare _startBtn: MovieClip;
  declare _prepareBtn: MovieClip;
  declare _cancelBtn: SimpleBitmapButton;
  declare _inviteBtn: SimpleBitmapButton;
  declare _inviteFrame: InviteFrame;
  declare _startInvite: boolean;
  declare _playerItems: any[];
  declare _viewerItems: RoomViewerItem[];

  static readonly HURRY_UP_TIME: number = 30;
  static readonly KICK_TIME: number = 60;
  static readonly KICK_TIMEII: number = 300;
  static readonly KICK_TIMEIII: number = 1200;

  constructor(param1: RoomInfo) {
    super();
    $init(this);
    this._info = param1;
    this.initTimer();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._startBtn = ComponentFactory.Instance.creatCustomObject("room.startButton");
    this.addChild(this._startBtn);
    this._prepareBtn = ComponentFactory.Instance.creatCustomObject("room.prepButton");
    this.addChild(this._prepareBtn);
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.cancelButton");
    this.addChild(this._cancelBtn);
    this._inviteBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.inviteButton");
    this.addChild(this._inviteBtn);
    this._roomPropView = ComponentFactory.Instance.creatCustomObject("asset.room.roomPropView");
    this.addChild(this._roomPropView);
    this._prepareBtn.buttonMode = true;
    this._startBtn.buttonMode = true;
    this.initTileList();
    this.initPlayerItems();
    this.updateButtons();
  }

  initTimer(): void {
    this._hostTimer = new Timer(1000);
    this._normalTimer = new Timer(1000);
    if (!this._info || !this._info.selfRoomPlayer) {
      return;
    }
    if (!this._info.selfRoomPlayer.isHost) {
      this.startNormalTimer();
    }
    else if (this._info.isAllReady()) {
      this.startHostTimer();
    }
  }

  updateButtons(): void {
    this.updateTimer();
    this._startBtn.visible = this._info.selfRoomPlayer.isHost && !this._info.started;
    this._prepareBtn.visible = !this._info.selfRoomPlayer.isHost && !this._info.selfRoomPlayer.isReady;
    this._cancelBtn.visible = !!this._info.selfRoomPlayer.isHost ? Boolean(Boolean(this._info.started)) : Boolean(Boolean(this._info.selfRoomPlayer.isReady));
    this._cancelBtn.enable = this._info.selfRoomPlayer.isHost || !this._info.started;
    this._inviteBtn.enable = !this._info.started;
    if (this._info.isAllReady()) {
      this._startBtn.addEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
      this._startBtn.filters = null;
      this._startBtn.play();
      this._startBtn.buttonMode = true;
    }
    else {
      this._startBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
      this._startBtn.filters = [ComponentFactory.Instance.model.getSet("grayFilter")];
      this._startBtn.gotoAndStop(1);
      this._startBtn.buttonMode = false;
    }
    if (this._info.selfRoomPlayer.isViewer) {
      this._prepareBtn.visible = false;
      this._cancelBtn.visible = true;
      this._cancelBtn.enable = false;
    }
  }

  initTileList(): void {
    var _loc1_: number = 0;
    var _loc2_: RoomViewerItem = null;
    this._playerItems = [];
    if (this.isViewerRoom) {
      this._viewerItems = [];
      _loc1_ = 8;
      while (_loc1_ < 10) {
        if (this._info.type == RoomInfo.MATCH_ROOM) {
          _loc2_ = new RoomViewerItem(_loc1_);
        }
        else {
          _loc2_ = new RoomViewerItem(_loc1_, RoomViewerItem.SHORT);
        }
        this._viewerItems.push(_loc2_);
        _loc1_++;
      }
    }
  }

  get isViewerRoom(): boolean {
    return this._info.type == RoomInfo.CHALLENGE_ROOM || this._info.type == RoomInfo.MATCH_ROOM || this._info.type == RoomInfo.DUNGEON_ROOM || this._info.type == RoomInfo.ACADEMY_DUNGEON_ROOM || this._info.type == RoomInfo.ACTIVITY_DUNGEON_ROOM || this._info.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON || this._info.type == 47 || this._info.type == 48;
  }

  initPlayerItems(): void {
    var _loc2_: RoomPlayerItem = null;
    var _loc3_: RoomViewerItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._playerItems.length) {
      _loc2_ = $as(this._playerItems[_loc1_], RoomPlayerItem);
      _loc2_.info = this._info.findPlayerByPlace(_loc1_);
      _loc2_.opened = this._info.placesState[_loc1_] != 0;
      _loc1_++;
    }
    if (this.isViewerRoom) {
      _loc1_ = 0;
      while (_loc1_ < 2) {
        if (this._viewerItems && this._viewerItems[_loc1_]) {
          _loc3_ = $as(this._viewerItems[_loc1_], RoomViewerItem);
          _loc3_.info = this._info.findPlayerByPlace(_loc1_ + 8);
          _loc3_.opened = this._info.placesState[_loc1_ + 8] != 0;
        }
        _loc1_++;
      }
    }
  }

  initEvents(): void {
    var _loc1_: number = 0;
    var _loc2_: RoomViewerItem = null;
    this._inviteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__inviteClick"));
    this._info.addEventListener(RoomEvent.ROOMPLACE_CHANGED, $m(this, "__updatePlayerItems"));
    this._info.addEventListener(RoomEvent.PLAYER_STATE_CHANGED, $m(this, "__updateState"));
    this._info.addEventListener(RoomEvent.ADD_PLAYER, $m(this, "__addPlayer"));
    this._info.addEventListener(RoomEvent.REMOVE_PLAYER, $m(this, "__removePlayer"));
    this._info.addEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__startHandler"));
    this._startBtn.addEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancelClick"));
    this._prepareBtn.addEventListener(MouseEvent.CLICK, $m(this, "__prepareClick"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$BaseRoomView"));
    if (this.isViewerRoom) {
      _loc1_ = 0;
      while (_loc1_ < 2) {
        if (this._viewerItems && this._viewerItems[_loc1_]) {
          _loc2_ = this._viewerItems[_loc1_];
          this._viewerItems[_loc1_].addEventListener(RoomEvent.VIEWER_ITEM_INFO_SET, $m(this, "__switchClickEnabled"));
        }
        _loc1_++;
      }
    }
  }

  __switchClickEnabled(param1: RoomEvent): void {
    var _loc3_: RoomPlayerItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._playerItems.length) {
      _loc3_ = $as(this._playerItems[_loc2_], RoomPlayerItem);
      _loc3_.switchInEnabled = param1.params[0] == 1;
      _loc2_++;
    }
  }

  __loadWeakGuild$BaseRoomView(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$BaseRoomView"));
    if (PlayerManager.Instance.Self.Grade == 4 && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GET_ZXC_ITEM)) {
      NewHandContainer.Instance.clearArrowByID(-1);
      NewHandContainer.Instance.showArrow(ArrowType.GET_ZXC_ITEM, -45, "trainer.getZxcItemArrowPos", "asset.trainer.getZxcItemTipAsset", "trainer.getZxcItemTipPos", this);
      SocketManager.Instance.out.syncWeakStep(Step.GET_ZXC_ITEM);
    }
  }

  __inviteClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._inviteFrame != null) {
      this.__onInviteComplete(null);
    }
    else {
      if (RoomManager.Instance.current.placeCount < 1) {
        if (RoomManager.Instance.current.players.length > 1) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIIBGView.room"));
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIView2.noplacetoinvite"));
        }
        return;
      }
      this.startInvite();
    }
  }

  startInvite(): void {
    if (!this._startInvite && this._inviteFrame == null) {
      this._startInvite = true;
      this.loadInviteRes();
    }
  }

  loadInviteRes(): void {
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onInviteResComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onInviteResError"));
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.INVITE);
  }

  __onClose(param1: Event): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onInviteResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onInviteResError"));
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
  }

  __onInviteResComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.INVITE) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onInviteResComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onInviteResError"));
      if (this._startInvite && this._inviteFrame == null) {
        this._inviteFrame = ComponentFactory.Instance.creatComponentByStylename("InviteFrame");
        LayerManager.Instance.addToLayer(this._inviteFrame, LayerManager.GAME_BASE_LAYER);
        this._inviteFrame.addEventListener(Event.COMPLETE, $m(this, "__onInviteComplete"));
        this._startInvite = false;
      }
    }
  }

  __onInviteComplete(param1: Event): void {
    this._inviteFrame.removeEventListener(Event.COMPLETE, $m(this, "__onInviteComplete"));
    ObjectUtils.disposeObject(this._inviteFrame);
    this._inviteFrame = null;
  }

  __onInviteResError(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onInviteResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onInviteResError"));
  }

  removeEvents(): void {
    var _loc1_: number = 0;
    var _loc2_: RoomViewerItem = null;
    this._info.removeEventListener(RoomEvent.ROOMPLACE_CHANGED, $m(this, "__updatePlayerItems"));
    this._info.removeEventListener(RoomEvent.PLAYER_STATE_CHANGED, $m(this, "__updateState"));
    this._info.removeEventListener(RoomEvent.ADD_PLAYER, $m(this, "__addPlayer"));
    this._info.removeEventListener(RoomEvent.REMOVE_PLAYER, $m(this, "__removePlayer"));
    this._info.removeEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__startHandler"));
    this._startBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelClick"));
    this._hostTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onHostTimer"));
    this._normalTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimerII"));
    this._prepareBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__prepareClick"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$BaseRoomView"));
    if (this.isViewerRoom) {
      _loc1_ = 0;
      while (_loc1_ < 2) {
        if (this._viewerItems && this._viewerItems[_loc1_]) {
          _loc2_ = this._viewerItems[_loc1_];
          this._viewerItems[_loc1_].removeEventListener(RoomEvent.VIEWER_ITEM_INFO_SET, $m(this, "__switchClickEnabled"));
        }
        _loc1_++;
      }
    }
  }

  updateTimer(): void {
    if (this._info.selfRoomPlayer.isHost && this._startBtn.buttonMode == !this._info.isAllReady()) {
      this.resetHostTimer();
    }
    if (!this._info.selfRoomPlayer.isHost && this._prepareBtn.visible == this._info.selfRoomPlayer.isReady) {
      this.resetNormalTimer();
    }
  }

  __updatePlayerItems(param1: RoomEvent): void {
    var _loc3_: RoomPlayerItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._playerItems.length) {
      _loc3_ = $as(this._playerItems[_loc2_], RoomPlayerItem);
      _loc3_.opened = this._info.placesState[_loc2_] != 0;
      _loc2_++;
    }
    if (this.isViewerRoom) {
      if (this._viewerItems) {
        if (this._viewerItems[0]) {
          this._viewerItems[0].opened = this._info.placesState[8] != 0;
        }
        if (this._viewerItems[1]) {
          this._viewerItems[1].opened = this._info.placesState[9] != 0;
        }
      }
    }
    this.initPlayerItems();
    this.updateButtons();
  }

  __updateState(param1: RoomEvent): void {
    this.updateButtons();
    if (this._info.selfRoomPlayer.isHost) {
      this.startHostTimer();
      this.stopNormalTimer();
      if (!this._info.isAllReady() && this._info.started) {
        GameInSocketOut.sendCancelWait();
        this._info.started = false;
        SoundManager.instance.stop("007");
      }
      if (this._info.started) {
        MainToolBar.Instance.setRoomStartState();
      }
      else {
        MainToolBar.Instance.enableAll();
      }
    }
    else {
      this.stopHostTimer();
      this.startNormalTimer();
      if (this._info.selfRoomPlayer.isReady) {
        MainToolBar.Instance.setRoomStartState();
      }
      else if (!this._info.selfRoomPlayer.isViewer) {
        MainToolBar.Instance.enableAll();
      }
    }
  }

  disposeUserGuide(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.BAG_ROOM);
    NewHandQueue.Instance.dispose();
  }

  __addPlayer(param1: RoomEvent): void {
    var _loc2_: RoomPlayer = $as(param1.params[0], RoomPlayer);
    if (_loc2_.isFirstIn) {
      SoundManager.instance.play("158");
    }
    if (_loc2_.place >= 8) {
      this._viewerItems[_loc2_.place - 8].info = _loc2_;
    }
    else {
      this._playerItems[_loc2_.place].info = _loc2_;
    }
    this.updateButtons();
  }

  __removePlayer(param1: RoomEvent): void {
    var _loc2_: RoomPlayer = $as(param1.params[0], RoomPlayer);
    if (_loc2_.place >= 8) {
      this._viewerItems[_loc2_.place - 8].info = null;
    }
    else {
      this._playerItems[_loc2_.place].info = null;
    }
    _loc2_.dispose();
    this.updateButtons();
  }

  __startClick(param1: MouseEvent): void {
    if (!this._info.isAllReady()) {
      return;
    }
    SoundManager.instance.play("008");
    if (this.checkCanStartGame()) {
      this.startGame();
      this._info.started = true;
    }
  }

  __prepareClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      return;
    }
    this.prepareGame();
  }

  prepareGame(): void {
    GameInSocketOut.sendPlayerState(1);
  }

  startGame(): void {
    this._startInvite = false;
    GameInSocketOut.sendGameStart();
  }

  __cancelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._info.selfRoomPlayer.isHost) {
      GameInSocketOut.sendCancelWait();
    }
    else if (this._info.started) {
      GameInSocketOut.sendCancelWait();
    }
    else {
      GameInSocketOut.sendPlayerState(0);
    }
  }

  checkCanStartGame(): boolean {
    var _loc1_: boolean = true;
    if (this._info.selfRoomPlayer.isViewer) {
      return _loc1_;
    }
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      _loc1_ = false;
    }
    return _loc1_;
  }

  academyDungeonAllow(): boolean {
    var _loc2_: RoomPlayer = null;
    var _loc3_: RoomPlayer = null;
    var _loc1_: number = 0;
    if (RoomManager.Instance.current.players.length < 2) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.roomStart.academy.warning4"));
      return false;
    }
    for (_loc2_ of $each(RoomManager.Instance.current.players)) {
      if (_loc2_.playerInfo.apprenticeshipState == AcademyManager.NONE_STATE && !_loc2_.isViewer) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.roomStart.academy.warning1"));
        return false;
      }
      if ((_loc2_.playerInfo.apprenticeshipState == AcademyManager.MASTER_STATE || _loc2_.playerInfo.apprenticeshipState == AcademyManager.MASTER_FULL_STATE || _loc2_.playerInfo.apprenticeshipState == AcademyManager.APPRENTICE_STATE) && !_loc2_.isViewer) {
        _loc1_++;
      }
    }
    if (_loc1_ < 2) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.roomStart.academy.warning4"));
      return false;
    }
    _loc1_ = 0;
    for (_loc3_ of $each(RoomManager.Instance.current.players)) {
      if ((_loc3_.playerInfo.apprenticeshipState == AcademyManager.MASTER_STATE || _loc3_.playerInfo.apprenticeshipState == AcademyManager.MASTER_FULL_STATE) && !_loc3_.isViewer) {
        _loc1_++;
        if (_loc1_ > 1) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.roomStart.academy.warning3"));
          return false;
        }
      }
    }
    if (_loc1_ == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.roomStart.academy.warning2"));
      return false;
    }
    return true;
  }

  __startHandler(param1: RoomEvent): void {
    this.updateButtons();
    if (this._info.started) {
      this.stopHostTimer();
      MainToolBar.Instance.setRoomStartState();
      SoundManager.instance.stop("007");
    }
    else {
      if (this._info.selfRoomPlayer.isHost && this._info.isAllReady()) {
        this.startHostTimer();
      }
      if (this._info.selfRoomPlayer.isHost) {
        MainToolBar.Instance.enableAll();
      }
      else {
        if (this._info.selfRoomPlayer.isViewer) {
          MainToolBar.Instance.setRoomStartState();
          MainToolBar.Instance.setReturnEnable(true);
          return;
        }
        if (this._info.selfRoomPlayer.isReady) {
          MainToolBar.Instance.setRoomStartState();
        }
        else {
          MainToolBar.Instance.enableAll();
        }
      }
    }
  }

  startHostTimer(): void {
    if (!this._hostTimer.running) {
      this._hostTimer.start();
      this._hostTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onHostTimer"));
    }
  }

  startNormalTimer(): void {
    if (!this._normalTimer.running) {
      this._normalTimer.start();
      this._normalTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimerII"));
    }
  }

  stopHostTimer(): void {
    this._hostTimer.reset();
    this._hostTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onHostTimer"));
    SoundManager.instance.stop("007");
  }

  stopNormalTimer(): void {
    this._normalTimer.reset();
    this._normalTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimerII"));
    SoundManager.instance.stop("007");
  }

  resetHostTimer(): void {
    this.stopHostTimer();
    this.startHostTimer();
    SoundManager.instance.stop("007");
  }

  resetNormalTimer(): void {
    this.stopNormalTimer();
    this.startNormalTimer();
    SoundManager.instance.stop("007");
  }

  __onTimerII(param1: TimerEvent): void {
    if (!this._info.selfRoomPlayer.isHost && !this._info.selfRoomPlayer.isViewer) {
      if (this._normalTimer.currentCount >= BaseRoomView.HURRY_UP_TIME && !this._info.selfRoomPlayer.isReady) {
        if (!TaskManager.isShow) {
          if (!SoundManager.instance.isPlaying("007")) {
            SoundManager.instance.play("007", false, true);
          }
        }
        else {
          SoundManager.instance.stop("007");
        }
      }
    }
  }

  __onHostTimer(param1: TimerEvent): void {
    if (this._info.selfRoomPlayer.isHost && !this._info.isOpenBoss && this._info.mapId != 12016) {
      if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIMEIII && this._info.players.length - this._info.currentViewerCnt > 1) {
        this.kickHandler();
      }
      else if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIMEII && this._info.players.length - this._info.currentViewerCnt == 1) {
        this.kickHandler();
      }
      else if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIME && this._info.players.length - this._info.currentViewerCnt > 1 && this._info.currentViewerCnt == 0 && this._info.isAllReady()) {
        this.kickHandler();
      }
      else if (this._hostTimer.currentCount == BaseRoomView.KICK_TIMEIII - 30 && this._info.players.length - this._info.currentViewerCnt > 1 || this._hostTimer.currentCount == BaseRoomView.KICK_TIMEII - 30 && this._info.players.length - this._info.currentViewerCnt == 1 || this._hostTimer.currentCount == BaseRoomView.KICK_TIME - 30 && this._info.players.length - this._info.currentViewerCnt > 1 && this._info.currentViewerCnt == 0 && this._info.isAllReady()) {
        ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("BaseRoomView.getout.Timeout"));
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("BaseRoomView.getout.Timeout"));
      }
      else if (this._hostTimer.currentCount >= BaseRoomView.HURRY_UP_TIME && this._info.isAllReady()) {
        if (!TaskManager.isShow) {
          if (!SoundManager.instance.isPlaying("007")) {
            SoundManager.instance.play("007", false, true);
          }
        }
        else {
          SoundManager.instance.stop("007");
        }
      }
    }
  }

  kickHandler(): void {
    ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("tank.room.RoomIIView2.kick"));
    if (this._info.type == RoomInfo.DUNGEON_ROOM || this._info.type == RoomInfo.ACADEMY_DUNGEON_ROOM || this._info.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON) {
      StateManager.setState(StateType.DUNGEON_LIST);
    }
    else {
      StateManager.setState(StateType.ROOM_LIST);
    }
    PlayerManager.Instance.Self.unlockAllBag();
  }

  dispose(): void {
    var _loc1_: RoomPlayerItem = null;
    var _loc2_: RoomViewerItem = null;
    NewHandContainer.Instance.clearArrowByID(ArrowType.GET_ZXC_ITEM);
    this.removeEvents();
    this._roomPropView.dispose();
    this._roomPropView = null;
    if (this._startBtn.parent) {
      this._startBtn.parent.removeChild(this._startBtn);
    }
    this._startBtn.stop();
    this._startBtn = null;
    if (this._prepareBtn.parent) {
      this._prepareBtn.parent.removeChild(this._prepareBtn);
    }
    this._prepareBtn.stop();
    this._cancelBtn.dispose();
    this._cancelBtn = null;
    this._inviteBtn.dispose();
    this._inviteBtn = null;
    if (this._inviteFrame) {
      this._inviteFrame.dispose();
    }
    this._inviteFrame = null;
    if (this._viewerItems) {
      for (_loc2_ of $each(this._viewerItems)) {
        _loc2_.dispose();
        _loc2_ = null;
      }
    }
    this._viewerItems = null;
    for (_loc1_ of $each(this._playerItems)) {
      _loc1_.dispose();
    }
    this._playerItems = null;
    this._hostTimer.stop();
    this._hostTimer = null;
    this._normalTimer.stop();
    this._normalTimer = null;
    this._info = null;
    SoundManager.instance.stop("007");
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BaseRoomView, "room.view.roomView.BaseRoomView", {
  implements: [Disposeable],
  fields(this: BaseRoomView) {
    this._hostTimer ??= null;
    this._normalTimer ??= null;
    this._info ??= null;
    this._roomPropView ??= null;
    this._startBtn ??= null;
    this._prepareBtn ??= null;
    this._cancelBtn ??= null;
    this._inviteBtn ??= null;
    this._inviteFrame ??= null;
    this._startInvite = false;
    this._playerItems ??= null;
    this._viewerItems ??= null;
  },
});
