// Gerado de `room/view/roomView/MatchRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseRoomView } from "./BaseRoomView";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { SmallBoxButton } from "../../../ddt/view/bossbox/SmallBoxButton";
import { LimitAwardButton } from "../../../LimitAward/LimitAwardButton";
import { Timer } from "@ddt/flash/utils/Timer";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { RoomInfo } from "../../model/RoomInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import { EliteGameController } from "../../../eliteGame/EliteGameController";
import { EliteGameEvent } from "../../../eliteGame/EliteGameEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { RoomManager } from "../../RoomManager";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { ChatData } from "../../../ddt/view/chat/ChatData";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { ChatInputView } from "../../../ddt/view/chat/ChatInputView";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { QueueManager } from "../../../ddt/manager/QueueManager";
import { BossBoxManager } from "../../../ddt/manager/BossBoxManager";
import { LeagueManager } from "../../../league/manager/LeagueManager";
import { CalendarManager } from "../../../calendar/CalendarManager";
import { RoomPlayerItem } from "../RoomPlayerItem";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { RoomPlayer } from "../../model/RoomPlayer";
import type { MatchRoomBigMapInfoPanel } from "../bigMapInfoPanel/MatchRoomBigMapInfoPanel";
import type { MatchRoomSmallMapInfoPanel } from "../smallMapInfoPanel/MatchRoomSmallMapInfoPanel";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { VaneTipView } from "../../../trainer/view/VaneTipView";
import type { Point } from "@ddt/flash/geom/Point";

export class MatchRoomView extends BaseRoomView {
  declare _bigMapInfoPanel: MatchRoomBigMapInfoPanel;
  declare _smallMapInfoPanel: MatchRoomSmallMapInfoPanel;
  declare _rightBg: Scale9CornerImage;
  declare _playerItemContainer: SimpleTileList;
  declare _crossZoneBtn: SelectedButton;
  declare _boxButton: SmallBoxButton;
  declare _limitAwardButton: LimitAwardButton;
  declare _timerII: Timer;
  declare _alert1: BaseAlerFrame;
  declare _alert2: BaseAlerFrame;
  declare _leagueTxt: FilterFrameText;

  static readonly MATCH_NPC: number = 40;
  static readonly BOTH_MODE_ALERT_TIME: number = 60;
  static readonly DISABLE_RETURN: number = 20;
  static readonly MATCH_NPC_ENABLE: boolean = false;

  constructor(param1: RoomInfo) {
    super(param1);
  }

  initEvents(): void {
    super.initEvents();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.FIGHT_NPC, $m(this, "__onFightNpc"));
    this._info.addEventListener(RoomEvent.ALLOW_CROSS_CHANGE, $m(this, "__crossZoneChangeHandler"));
    this._bigMapInfoPanel.addEventListener(RoomEvent.TWEENTY_SEC, $m(this, "__onTweentySec"));
    this._crossZoneBtn.addEventListener(MouseEvent.CLICK, $m(this, "__crossZoneClick"));
    this._timerII.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$MatchRoomView"));
    EliteGameController.Instance.addEventListener(EliteGameEvent.READY_TIME_OVER, $m(this, "__eliteTimeHandler"));
  }

  __eliteTimeHandler(param1: EliteGameEvent): void {
    this.__startClick(null);
  }

  removeEvents(): void {
    super.removeEvents();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.FIGHT_NPC, $m(this, "__onFightNpc"));
    this._info.removeEventListener(RoomEvent.ALLOW_CROSS_CHANGE, $m(this, "__crossZoneChangeHandler"));
    this._bigMapInfoPanel.removeEventListener(RoomEvent.TWEENTY_SEC, $m(this, "__onTweentySec"));
    this._crossZoneBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__crossZoneClick"));
    this._timerII.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$MatchRoomView"));
    EliteGameController.Instance.removeEventListener(EliteGameEvent.READY_TIME_OVER, $m(this, "__eliteTimeHandler"));
    if (this._alert1) {
      this._alert1.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
    if (this._alert2) {
      this._alert2.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponseII"));
    }
  }

  __loadWeakGuild$MatchRoomView(param1: Event): void {
    var _loc2_: VaneTipView = null;
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$MatchRoomView"));
    if (!WeakGuildManager.Instance.switchUserGuide) {
      return;
    }
    this.showStart();
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_TIP) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_OPEN)) {
      _loc2_ = ComponentFactory.Instance.creat("trainer.vane.mainFrame");
      _loc2_.show();
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHALLENGE_TIP) && PlayerManager.Instance.Self.Grade >= 12) {
      this.userGuideAlert(Step.CHALLENGE_TIP, "room.view.roomView.MatchRoomView.challengeTip");
    }
  }

  showStart(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.START_GAME_TIP)) {
      NewHandContainer.Instance.clearArrowByID(-1);
      NewHandContainer.Instance.showArrow(ArrowType.START_GAME, -45, "trainer.startGameArrowPos", "asset.trainer.startGameTipAsset", "trainer.startGameTipPos", this);
    }
  }

  showWait(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.START_GAME_TIP)) {
      NewHandContainer.Instance.clearArrowByID(-1);
      NewHandContainer.Instance.showArrow(ArrowType.WAIT_GAME, -45, "trainer.startGameArrowPos", "asset.trainer.txtWait", "trainer.startGameTipPos", this);
    }
  }

  userGuideAlert(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation(param2), "", "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseTip"));
    SocketManager.Instance.out.syncWeakStep(param1);
  }

  __responseTip(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseTip"));
    ObjectUtils.disposeObject(_loc2_);
  }

  __crossZoneChangeHandler(param1: RoomEvent): void {
    this._crossZoneBtn.selected = this._info.isCrossZone;
    if (this._info.isCrossZone) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIView.cross.kuaqu"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIView.cross.benqu"));
    }
  }

  __onTweentySec(param1: RoomEvent): void {
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      return;
    }
    this._cancelBtn.enable = true;
  }

  __onTimer(param1: TimerEvent): void {
    if (MatchRoomView.MATCH_NPC_ENABLE && this._timerII.currentCount == MatchRoomView.MATCH_NPC && this._info.selfRoomPlayer.isHost) {
      this.showMatchNpc();
    }
    if ((this._info.gameMode == RoomInfo.GUILD_MODE || this._info.gameMode == RoomInfo.GUILD_LEAGE_MODE) && this._timerII.currentCount == MatchRoomView.BOTH_MODE_ALERT_TIME && this._info.selfRoomPlayer.isHost) {
      this.showBothMode();
    }
  }

  showMatchNpc(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    _loc1_.data = LanguageMgr.GetTranslation("tank.room.PickupPanel.ChangeStyle");
    this._alert1 = AlertManager.Instance.alert("SimpleAlert", _loc1_, LayerManager.ALPHA_BLOCKGOUND);
    this._alert1.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    var _loc2_: ChatData = null;
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      GameInSocketOut.sendGameStyle(2);
      _loc2_ = new ChatData();
      _loc2_.channel = ChatInputView.SYS_TIP;
      _loc2_.msg = LanguageMgr.GetTranslation("tank.room.UpdateGameStyle");
      ChatManager.Instance.chat(_loc2_);
    }
    this._alert1.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._alert1.dispose();
  }

  __startHandler(param1: RoomEvent): void {
    super.__startHandler(param1);
    NewHandContainer.Instance.clearArrowByID(-1);
    if (this._info.started) {
      this._timerII.start();
      this.showWait();
    }
    else {
      this._timerII.stop();
      this._timerII.reset();
      this.showStart();
    }
  }

  showBothMode(): void {
    this._alert2 = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.room.PickupPanel.ChangeStyle"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    this._alert2.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponseII"));
  }

  __onResponseII(param1: FrameEvent): void {
    var _loc2_: ChatData = null;
    SoundManager.instance.play("008");
    this._alert2.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponseII"));
    this._alert2.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      GameInSocketOut.sendGameStyle(2);
      _loc2_ = new ChatData();
      _loc2_.channel = ChatInputView.SYS_TIP;
      _loc2_.msg = LanguageMgr.GetTranslation("tank.room.UpdateGameStyle");
      ChatManager.Instance.chat(_loc2_);
    }
  }

  __crossZoneClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameInSocketOut.sendGameRoomSetUp(this._info.mapId, this._info.type, false, this._info.roomPass, this._info.roomName, 3, 0, 0, !this._info.isCrossZone, 0);
    this._crossZoneBtn.selected = this._info.isCrossZone;
  }

  __onFightNpc(param1: CrazyTankSocketEvent): void {
    this.showMatchNpc();
  }

  updateButtons(): void {
    super.updateButtons();
    this._crossZoneBtn.enable = this._info.selfRoomPlayer.isHost && !this._info.started;
    this._smallMapInfoPanel._actionStatus = this._info.selfRoomPlayer.isHost && !this._info.started && this._info.type != RoomInfo.RANK_ROOM && this._info.type != RoomInfo.SCORE_ROOM;
    if (this._info.type == RoomInfo.SCORE_ROOM || this._info.type == RoomInfo.RANK_ROOM) {
      this._inviteBtn.enable = false;
      this._crossZoneBtn.enable = false;
    }
    if (this._info.type == RoomInfo.RANK_ROOM) {
      this._startBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
      this._startBtn.filters = [ComponentFactory.Instance.model.getSet("grayFilter")];
      this._startBtn.gotoAndStop(1);
      this._startBtn.buttonMode = false;
      this._prepareBtn.enabled = false;
      this._cancelBtn.enable = false;
    }
  }

  initView(): void {
    if (QueueManager.facebookResumeEnable) {
      QueueManager.resumeFaceBookFeed();
    }
    this._bigMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.matchRoomBigMapInfoPanel");
    this._bigMapInfoPanel.info = this._info;
    this.addChild(this._bigMapInfoPanel);
    this._smallMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.matchRoomSmallMapInfoPanel");
    this._smallMapInfoPanel.info = this._info;
    this.addChild(this._smallMapInfoPanel);
    this._rightBg = ComponentFactory.Instance.creatComponentByStylename("asset.room.roomBg");
    this.addChild(this._rightBg);
    this._crossZoneBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.crossZoneButton");
    this._crossZoneBtn.selected = this._info.isCrossZone;
    this.addChild(this._crossZoneBtn);
    if (BossBoxManager.instance.isShowBoxButton()) {
      this._boxButton = new SmallBoxButton(SmallBoxButton.PVP_ROOM_POINT);
      this.addChild(this._boxButton);
    }
    if (LeagueManager.instance.maxCount != -1 && PlayerManager.Instance.Self.Grade >= 20) {
      this._leagueTxt = ComponentFactory.Instance.creatComponentByStylename("league.restCount.tipTxt");
      this._leagueTxt.text = LanguageMgr.GetTranslation("ddt.league.restCountTipTxt", LeagueManager.instance.restCount.toString(), LeagueManager.instance.maxCount.toString());
      this.addChild(this._leagueTxt);
    }
    if (CalendarManager.getInstance().checkEventInfo() && PlayerManager.Instance.Self.Grade >= 8) {
      if (!this._limitAwardButton) {
        this._limitAwardButton = new LimitAwardButton(LimitAwardButton.PVP_ROOM_POINT);
        this.addChild(this._limitAwardButton);
      }
    }
    super.initView();
  }

  initTileList(): void {
    var _loc2_: Point = null;
    var _loc4_: RoomPlayerItem = null;
    super.initTileList();
    this._playerItemContainer = new SimpleTileList(2);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("room.matchRoom.listSpace");
    this._playerItemContainer.hSpace = _loc1_.x;
    this._playerItemContainer.vSpace = _loc1_.y;
    _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.room.playerListPos");
    this._playerItemContainer.x = this._rightBg.x + _loc2_.x;
    this._playerItemContainer.y = this._rightBg.y + _loc2_.y;
    var _loc3_: number = 0;
    while (_loc3_ < 4) {
      _loc4_ = new RoomPlayerItem(_loc3_);
      this._playerItemContainer.addChild(_loc4_);
      this._playerItems.push(_loc4_);
      _loc3_++;
    }
    this.addChild(this._playerItemContainer);
    if (this.isViewerRoom) {
      PositionUtils.setPos(this._viewerItems[0], "asset.matchroom.ViewerItemPos");
      this.addChild(this._viewerItems[0]);
    }
  }

  __addPlayer(param1: RoomEvent): void {
    var _loc2_: RoomPlayer = $as(param1.params[0], RoomPlayer);
    if (_loc2_.isFirstIn) {
      SoundManager.instance.play("158");
    }
    if (_loc2_.isViewer) {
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

  dispose(): void {
    super.dispose();
    if (this._boxButton) {
      BossBoxManager.instance.deleteBoxButton();
      ObjectUtils.disposeObject(this._boxButton);
    }
    if (this._limitAwardButton) {
      ObjectUtils.disposeObject(this._limitAwardButton);
    }
    this._limitAwardButton = null;
    this._boxButton = null;
    this._bigMapInfoPanel.dispose();
    this._bigMapInfoPanel = null;
    this._smallMapInfoPanel.dispose();
    this._smallMapInfoPanel = null;
    this._rightBg.dispose();
    this._rightBg = null;
    this._playerItemContainer.dispose();
    this._playerItemContainer = null;
    this._crossZoneBtn.dispose();
    this._crossZoneBtn = null;
    if (this._alert1) {
      this._alert1.dispose();
    }
    this._alert1 = null;
    if (this._alert2) {
      this._alert2.dispose();
    }
    this._alert2 = null;
    if (this._leagueTxt) {
      ObjectUtils.disposeObject(this._leagueTxt);
    }
    this._leagueTxt = null;
  }

}
$class(MatchRoomView, "room.view.roomView.MatchRoomView", {
  fields(this: MatchRoomView) {
    this._bigMapInfoPanel ??= null;
    this._smallMapInfoPanel ??= null;
    this._rightBg ??= null;
    this._playerItemContainer ??= null;
    this._crossZoneBtn ??= null;
    this._boxButton ??= null;
    this._limitAwardButton ??= null;
    this._timerII ??= null;
    this._alert1 ??= null;
    this._alert2 ??= null;
    this._leagueTxt ??= null;
    this._timerII = new Timer(1000);
  },
});
