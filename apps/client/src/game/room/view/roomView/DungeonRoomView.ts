// Gerado de `room/view/roomView/DungeonRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseRoomView } from "./BaseRoomView";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { SmallBoxButton } from "../../../ddt/view/bossbox/SmallBoxButton";
import { LimitAwardButton } from "../../../LimitAward/LimitAwardButton";
import { RoomInfo } from "../../model/RoomInfo";
import { QueueManager } from "../../../ddt/manager/QueueManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BossBoxManager } from "../../../ddt/manager/BossBoxManager";
import { CalendarManager } from "../../../calendar/CalendarManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { Event } from "@ddt/flash/events/Event";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { Step } from "../../../trainer/data/Step";
import { RoomPlayerItem } from "../RoomPlayerItem";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MapManager } from "../../../ddt/manager/MapManager";
import { RoomManager } from "../../RoomManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { DungeonBigMapInfoPanel } from "../bigMapInfoPanel/DungeonBigMapInfoPanel";
import type { DungeonSmallMapInfoPanel } from "../smallMapInfoPanel/DungeonSmallMapInfoPanel";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { VaneTipView } from "../../../trainer/view/VaneTipView";
import type { Point } from "@ddt/flash/geom/Point";
import type { DungeonChooseMapFrame } from "../chooseMap/DungeonChooseMapFrame";
import type { DungeonInfo } from "../../../ddt/data/map/DungeonInfo";
import type { RoomDupSimpleTipFram } from "../RoomDupSimpleTipFram";

export class DungeonRoomView extends BaseRoomView {
  declare _bigMapInfoPanel: DungeonBigMapInfoPanel;
  declare _smallMapInfoPanel: DungeonSmallMapInfoPanel;
  declare _rightBg: Scale9CornerImage;
  declare _playerItemContainer: SimpleTileList;
  declare _btnSwitchTeam: BaseButton;
  declare _boxButton: SmallBoxButton;
  declare _limitAwardButton: LimitAwardButton;
  declare _singleAlsert: BaseAlerFrame;

  constructor(param1: RoomInfo) {
    super(param1);
  }

  initView(): void {
    if (QueueManager.facebookResumeEnable) {
      QueueManager.resumeFaceBookFeed();
    }
    this._bigMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.dungeonBigMapInfoPanel");
    this.addChild(this._bigMapInfoPanel);
    this._smallMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.dungeonSmallMapInfoPanel");
    this._smallMapInfoPanel.info = this._info;
    this.addChild(this._smallMapInfoPanel);
    this._rightBg = ComponentFactory.Instance.creatComponentByStylename("asset.room.roomBg");
    this.addChild(this._rightBg);
    this._btnSwitchTeam = ComponentFactory.Instance.creatComponentByStylename("asset.room.switchTeamBtn");
    this.addChild(this._btnSwitchTeam);
    this._btnSwitchTeam.enable = false;
    if (BossBoxManager.instance.isShowBoxButton()) {
      this._boxButton = new SmallBoxButton(SmallBoxButton.PVP_ROOM_POINT);
      this.addChild(this._boxButton);
    }
    if (CalendarManager.getInstance().checkEventInfo() && PlayerManager.Instance.Self.Grade >= 8) {
      if (!this._limitAwardButton) {
        this._limitAwardButton = new LimitAwardButton(LimitAwardButton.PVP_ROOM_POINT);
        this.addChild(this._limitAwardButton);
      }
    }
    super.initView();
    this._showBoGuTip();
  }

  initEvents(): void {
    super.initEvents();
    this._bigMapInfoPanel.addEventListener(RoomEvent.OPEN_DUNGEON_CHOOSER, $m(this, "__onOpenMapChooser"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$DungeonRoomView"));
  }

  __prepareClick(param1: MouseEvent): void {
    super.__prepareClick(param1);
    if (PlayerManager.Instance.Self.dungeonFlag[this._info.mapId] && PlayerManager.Instance.Self.dungeonFlag[this._info.mapId] == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.reduceGains"));
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.room.RoomIIController.reduceGains"));
    }
  }

  removeEvents(): void {
    super.removeEvents();
    this._bigMapInfoPanel.removeEventListener(RoomEvent.OPEN_DUNGEON_CHOOSER, $m(this, "__onOpenMapChooser"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$DungeonRoomView"));
  }

  __loadWeakGuild$DungeonRoomView(param1: Event): void {
    var _loc2_: VaneTipView = null;
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__loadWeakGuild$DungeonRoomView"));
    if (!WeakGuildManager.Instance.switchUserGuide) {
      return;
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_TIP) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VANE_OPEN)) {
      _loc2_ = ComponentFactory.Instance.creat("trainer.vane.mainFrame");
      _loc2_.show();
    }
  }

  __onOpenMapChooser(param1: RoomEvent): void {
    this._smallMapInfoPanel.stopShine();
  }

  initTileList(): void {
    var _loc2_: Point = null;
    var _loc4_: RoomPlayerItem = null;
    super.initTileList();
    this._playerItemContainer = new SimpleTileList(2);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("room.dungeonRoom.listSpace");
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
      PositionUtils.setPos(this._viewerItems[0], "asset.challengeroom.ViewerItemPos_0");
      PositionUtils.setPos(this._viewerItems[1], "asset.challengeroom.ViewerItemPos_1");
      this.addChild(this._viewerItems[0]);
      this.addChild(this._viewerItems[1]);
    }
  }

  checkCanStartGame(): boolean {
    var _loc2_: DungeonChooseMapFrame = null;
    var _loc1_: DungeonInfo = MapManager.getDungeonInfo(this._info.mapId);
    if (super.checkCanStartGame()) {
      if (this._info.type == RoomInfo.FRESHMAN_ROOM) {
        return true;
      }
      if (this._info.mapId == 0 || this._info.mapId == 10000) {
        _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.room.dungeonChooseMapFrame");
        _loc2_.show();
        this.dispatchEvent(new RoomEvent(RoomEvent.OPEN_DUNGEON_CHOOSER));
        return false;
      }
      if (RoomManager.Instance.current.players.length - RoomManager.Instance.current.currentViewerCnt == 1 && _loc1_.Type != MapManager.PVE_ACADEMY_MAP) {
        this._singleAlsert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.room.RoomIIView2.clewContent"), "", LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
        this._singleAlsert.moveEnable = false;
        this._singleAlsert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
        return false;
      }
      if (_loc1_.Type == MapManager.PVE_ACADEMY_MAP && !super.academyDungeonAllow()) {
        return false;
      }
      return true;
    }
    return false;
  }

  __onResponse(param1: FrameEvent): void {
    this._singleAlsert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._singleAlsert.dispose();
    this._singleAlsert = null;
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.startGame();
    }
  }

  kickHandler(): void {
    GameInSocketOut.sendGameRoomSetUp(10000, RoomInfo.DUNGEON_ROOM, false, this._info.roomPass, this._info.roomName, 1, 0, 0, false, 0);
    super.kickHandler();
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
    if (this._singleAlsert) {
      this._singleAlsert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
      this._singleAlsert.dispose();
      this._singleAlsert = null;
    }
    this._boxButton = null;
    this._bigMapInfoPanel.dispose();
    this._bigMapInfoPanel = null;
    this._smallMapInfoPanel.dispose();
    this._smallMapInfoPanel = null;
    this._rightBg.dispose();
    this._rightBg = null;
    this._playerItemContainer.dispose();
    this._playerItemContainer = null;
    this._btnSwitchTeam.dispose();
    this._btnSwitchTeam = null;
  }

  sendStartGame(): void {
    this.__startClick(null);
    SoundManager.instance.play("008");
  }

  _showBoGuTip(): void {
    var _loc1_: RoomDupSimpleTipFram = null;
    if (PlayerManager.Instance.Self._isDupSimpleTip) {
      PlayerManager.Instance.Self._isDupSimpleTip = false;
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("room.RoomDupSimpleTipFram");
      _loc1_.show();
    }
  }

}
$class(DungeonRoomView, "room.view.roomView.DungeonRoomView", {
  fields(this: DungeonRoomView) {
    this._bigMapInfoPanel ??= null;
    this._smallMapInfoPanel ??= null;
    this._rightBg ??= null;
    this._playerItemContainer ??= null;
    this._btnSwitchTeam ??= null;
    this._boxButton ??= null;
    this._limitAwardButton ??= null;
    this._singleAlsert ??= null;
  },
});
