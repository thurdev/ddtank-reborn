// Gerado de `room/view/roomView/ChallengeRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseRoomView } from "./BaseRoomView";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { RoomPlayerItem } from "../RoomPlayerItem";
import { RoomManager } from "../../RoomManager";
import { RoomPlayer } from "../../model/RoomPlayer";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ChallengeRoomSmallMapInfoPanel } from "../smallMapInfoPanel/ChallengeRoomSmallMapInfoPanel";
import type { SelfInfo } from "../../../ddt/data/player/SelfInfo";
import type { RoomInfo } from "../../model/RoomInfo";
import type { DefyAfficheViewFrame } from "../../../game/view/DefyAfficheViewFrame";
import type { RoomEvent } from "../../../ddt/events/RoomEvent";

export class ChallengeRoomView extends BaseRoomView {
  declare _bg: Bitmap;
  declare _btnSwitchTeam: BaseButton;
  declare _playerItemContainers: SimpleTileList[];
  declare _smallMapInfoPanel: ChallengeRoomSmallMapInfoPanel;
  declare _blueTeamBitmap: Bitmap;
  declare _redTeamBitmap: Bitmap;
  declare _self: SelfInfo;

  static readonly PLAYER_POS_CHANGE: string = "playerposchange";

  constructor(param1: RoomInfo) {
    super(param1);
  }

  dispose(): void {
    super.dispose();
    this._btnSwitchTeam.dispose();
    this._smallMapInfoPanel.dispose();
    this._bg = null;
    this._btnSwitchTeam = null;
    this._playerItemContainers = null;
    this._smallMapInfoPanel = null;
  }

  updateButtons(): void {
    var _loc4_: RoomPlayerItem = null;
    super.updateButtons();
    if (this._info.selfRoomPlayer.isViewer) {
      this._btnSwitchTeam.enable = false;
      return;
    }
    if (RoomManager.Instance.current.selfRoomPlayer.isHost) {
      this._btnSwitchTeam.enable = this._startBtn.visible;
      this._cancelBtn.visible = !this._startBtn.visible;
    }
    else {
      this._btnSwitchTeam.enable = this._prepareBtn.visible;
      this._cancelBtn.visible = !this._prepareBtn.visible;
    }
    var _loc1_: boolean = false;
    var _loc2_: boolean = false;
    var _loc3_: number = 0;
    while (_loc3_ < this._playerItems.length) {
      _loc4_ = $as(this._playerItems[_loc3_], RoomPlayerItem);
      if (_loc4_.info && _loc4_.info.team == RoomPlayer.BLUE_TEAM) {
        _loc1_ = true;
      }
      if (_loc4_.info && _loc4_.info.team == RoomPlayer.RED_TEAM) {
        _loc2_ = true;
      }
      _loc3_++;
    }
    if (!_loc1_ || !_loc2_) {
      this._startBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__startClick"));
      this._startBtn.filters = [ComponentFactory.Instance.model.getSet("grayFilter")];
      this._startBtn.gotoAndStop(1);
      this._startBtn.buttonMode = false;
    }
  }

  initEvents(): void {
    super.initEvents();
    this._btnSwitchTeam.addEventListener(MouseEvent.CLICK, $m(this, "__switchTeam"));
  }

  initTileList(): void {
    var _loc2_: RoomPlayerItem = null;
    var _loc3_: RoomPlayerItem = null;
    super.initTileList();
    this._playerItemContainers = [];
    this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1] = new SimpleTileList(2);
    this._playerItemContainers[RoomPlayer.RED_TEAM - 1] = new SimpleTileList(2);
    this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1].hSpace = this._playerItemContainers[RoomPlayer.RED_TEAM - 1].hSpace = 2;
    this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1].vSpace = this._playerItemContainers[RoomPlayer.RED_TEAM - 1].vSpace = 4;
    PositionUtils.setPos(this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1], "room.ChallengeBlueTeamPos");
    PositionUtils.setPos(this._playerItemContainers[RoomPlayer.RED_TEAM - 1], "room.ChallengeRedTeamPos");
    var _loc1_: number = 0;
    while (_loc1_ < 8) {
      _loc2_ = new RoomPlayerItem(_loc1_);
      this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1].addChild(_loc2_);
      this._playerItems.push(_loc2_);
      _loc3_ = new RoomPlayerItem(_loc1_ + 1);
      this._playerItemContainers[RoomPlayer.RED_TEAM - 1].addChild(_loc3_);
      this._playerItems.push(_loc3_);
      _loc1_ += 2;
    }
    this.addChild(this._playerItemContainers[RoomPlayer.BLUE_TEAM - 1]);
    this.addChild(this._playerItemContainers[RoomPlayer.RED_TEAM - 1]);
    PositionUtils.setPos(this._viewerItems[0], "asset.challengeroom.ViewerItemPos_0");
    PositionUtils.setPos(this._viewerItems[1], "asset.challengeroom.ViewerItemPos_1");
    this.addChild(this._viewerItems[0]);
    this.addChild(this._viewerItems[1]);
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.ChallengeRoomBg1");
    this._smallMapInfoPanel = ComponentFactory.Instance.creatCustomObject("room.challengeRoomSmallMapInfoPanel");
    this._btnSwitchTeam = ComponentFactory.Instance.creatComponentByStylename("asset.room.switchTeamBtn");
    this._blueTeamBitmap = ComponentFactory.Instance.creatBitmap("asset.room.BlueTeam");
    this._redTeamBitmap = ComponentFactory.Instance.creatBitmap("asset.room.RedTeam");
    this._smallMapInfoPanel.info = this._info;
    this._self = PlayerManager.Instance.Self;
    this.addChild(this._bg);
    this.addChild(this._blueTeamBitmap);
    this.addChild(this._redTeamBitmap);
    this.addChild(this._btnSwitchTeam);
    this.addChild(this._smallMapInfoPanel);
    super.initView();
    if (!this._info.selfRoomPlayer.isViewer) {
      this.openDefyAffiche();
    }
  }

  openDefyAffiche(): void {
    var _loc2_: DefyAfficheViewFrame = null;
    if (!this._info || !this._info.defyInfo) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ <= this._info.defyInfo[0].length) {
      if (this._self.NickName == this._info.defyInfo[0][_loc1_]) {
        if (this._info.defyInfo[1].length != 0) {
          _loc2_ = ComponentFactory.Instance.creatComponentByStylename("game.view.defyAfficheViewFrame");
          _loc2_.roomInfo = this._info;
          _loc2_.show();
        }
      }
      _loc1_++;
    }
  }

  __updatePlayerItems(param1: RoomEvent): void {
    this.initPlayerItems();
    this.updateButtons();
  }

  removeEvents(): void {
    super.removeEvents();
    this._btnSwitchTeam.removeEventListener(MouseEvent.CLICK, $m(this, "__switchTeam"));
  }

  __switchTeam(param1: MouseEvent): void {
    SoundManager.instance.play("012");
    if (!this._info.selfRoomPlayer.isReady || this._info.selfRoomPlayer.isHost) {
      GameInSocketOut.sendGameTeam(int(this._info.selfRoomPlayer.team == RoomPlayer.BLUE_TEAM ? RoomPlayer.RED_TEAM : RoomPlayer.BLUE_TEAM));
    }
  }

}
$class(ChallengeRoomView, "room.view.roomView.ChallengeRoomView", {
  implements: [Disposeable],
  fields(this: ChallengeRoomView) {
    this._bg ??= null;
    this._btnSwitchTeam ??= null;
    this._playerItemContainers ??= null;
    this._smallMapInfoPanel ??= null;
    this._blueTeamBitmap ??= null;
    this._redTeamBitmap ??= null;
    this._self ??= null;
  },
});
