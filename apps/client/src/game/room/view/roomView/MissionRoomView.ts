// Gerado de `room/view/roomView/MissionRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseRoomView } from "./BaseRoomView";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { SmallBoxButton } from "../../../ddt/view/bossbox/SmallBoxButton";
import { LimitAwardButton } from "../../../LimitAward/LimitAwardButton";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BossBoxManager } from "../../../ddt/manager/BossBoxManager";
import { CalendarManager } from "../../../calendar/CalendarManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MapManager } from "../../../ddt/manager/MapManager";
import { RoomPlayerItem } from "../RoomPlayerItem";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { TaskManager } from "../../../ddt/manager/TaskManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../RoomManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { MissionRoomBigMapInfoPanel } from "../bigMapInfoPanel/MissionRoomBigMapInfoPanel";
import type { MissionRoomSmallMapInfoPanel } from "../smallMapInfoPanel/MissionRoomSmallMapInfoPanel";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { RoomInfo } from "../../model/RoomInfo";
import type { DungeonInfo } from "../../../ddt/data/map/DungeonInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class MissionRoomView extends BaseRoomView {
  declare _bigMapInfoPanel: MissionRoomBigMapInfoPanel;
  declare _smallMapInfoPanel: MissionRoomSmallMapInfoPanel;
  declare _rightBg: Scale9CornerImage;
  declare _playerItemContainer: SimpleTileList;
  declare _boxButton: SmallBoxButton;
  declare _limitAwardButton: LimitAwardButton;
  declare _btnSwitchTeam: BaseButton;

  constructor(param1: RoomInfo) {
    super(param1);
    this._info.started = false;
  }

  initView(): void {
    this._rightBg = ComponentFactory.Instance.creatComponentByStylename("asset.room.roomBg");
    this.addChild(this._rightBg);
    this.initPanel();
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
  }

  checkCanStartGame(): boolean {
    var _loc1_: DungeonInfo = MapManager.getDungeonInfo(this._info.mapId);
    if (super.checkCanStartGame()) {
      if (_loc1_.Type == MapManager.PVE_ACADEMY_MAP && !super.academyDungeonAllow()) {
        return false;
      }
      return true;
    }
    return false;
  }

  initPanel(): void {
    this._bigMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.missionBigMapInfoPanel");
    this.addChild(this._bigMapInfoPanel);
    this._smallMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.missionSmallMapInfoPanel");
    this._smallMapInfoPanel.info = this._info;
    this.addChild(this._smallMapInfoPanel);
  }

  initTileList(): void {
    var _loc2_: Point = null;
    _loc2_ = null;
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
    PositionUtils.setPos(this._viewerItems[0], "asset.challengeroom.ViewerItemPos_0");
    PositionUtils.setPos(this._viewerItems[1], "asset.challengeroom.ViewerItemPos_1");
    this.addChild(this._viewerItems[0]);
    this.addChild(this._viewerItems[1]);
  }

  prepareGame(): void {
    GameInSocketOut.sendGameMissionPrepare(this._info.selfRoomPlayer.place, true);
    GameInSocketOut.sendPlayerState(1);
  }

  startGame(): void {
    GameInSocketOut.sendGameMissionStart(true);
  }

  __onHostTimer(param1: TimerEvent): void {
    if (this._info.selfRoomPlayer.isHost) {
      if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIMEIII && this._info.players.length - this._info.currentViewerCnt > 1) {
        this.kickHandler();
      }
      else if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIMEII && this._info.players.length - this._info.currentViewerCnt == 1) {
        this.kickHandler();
      }
      else if (this._hostTimer.currentCount >= BaseRoomView.KICK_TIME && this._info.players.length - this._info.currentViewerCnt > 1 && this._info.currentViewerCnt == 0 && this._info.isAllReady()) {
        this.kickHandler();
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
  }

  __cancelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!RoomManager.Instance.current.selfRoomPlayer.isHost) {
      GameInSocketOut.sendGameMissionPrepare(this._info.selfRoomPlayer.place, false);
      GameInSocketOut.sendPlayerState(0);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._limitAwardButton) {
      ObjectUtils.disposeObject(this._limitAwardButton);
    }
    this._limitAwardButton = null;
    this._bigMapInfoPanel.dispose();
    this._smallMapInfoPanel.dispose();
    this._rightBg.dispose();
    this._playerItemContainer.dispose();
    this._bigMapInfoPanel = null;
    this._smallMapInfoPanel = null;
    this._rightBg = null;
    this._playerItemContainer = null;
    if (this._boxButton) {
      BossBoxManager.instance.deleteBoxButton();
      ObjectUtils.disposeObject(this._boxButton);
    }
    this._boxButton = null;
  }

}
$class(MissionRoomView, "room.view.roomView.MissionRoomView", {
  fields(this: MissionRoomView) {
    this._bigMapInfoPanel ??= null;
    this._smallMapInfoPanel ??= null;
    this._rightBg ??= null;
    this._playerItemContainer ??= null;
    this._boxButton ??= null;
    this._limitAwardButton ??= null;
    this._btnSwitchTeam ??= null;
  },
});
