// Gerado de `room/view/chooseMap/DungeonChooseMapFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MapManager } from "../../../ddt/manager/MapManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { RoomInfo } from "../../model/RoomInfo";
import { RoomManager } from "../../RoomManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import type { DungeonChooseMapView } from "./DungeonChooseMapView";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { DungeonInfo } from "../../../ddt/data/map/DungeonInfo";

export class DungeonChooseMapFrame extends Frame {
  declare _view: DungeonChooseMapView;
  declare _okBtn: TextButton;
  declare _alert: BaseAlerFrame;
  declare _voucherAlert: BaseAlerFrame;

  constructor() {
    super();
    this.escEnable = true;
    this._view = ComponentFactory.Instance.creatCustomObject("room.dungeonChooseMapView");
    this.addToContent(this._view);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.dungeonChooseMapButton");
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this.addToContent(this._okBtn);
    PositionUtils.setPos(this._okBtn, "asset.DungeonRoom.OkbtnPos");
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
    this.titleText = LanguageMgr.GetTranslation("tank.room.RoomIIMapSetPanel.room");
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responeHandler"));
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __okClick(param1: MouseEvent): void {
    var _loc2_: DungeonInfo = null;
    SoundManager.instance.play("008");
    if (this._view.checkState()) {
      _loc2_ = MapManager.getDungeonInfo(this._view.selectedMapID);
      if (this._view.select) {
        this.showAlert();
      }
      else {
        if (_loc2_.Type == MapManager.PVE_ACADEMY_MAP) {
          GameInSocketOut.sendGameRoomSetUp(this._view.selectedMapID, RoomInfo.ACADEMY_DUNGEON_ROOM, false, this._view._roomPass, this._view._roomName, 1, this._view.selectedLevel, 0, false, 0);
        }
        else if (_loc2_.Type == MapManager.PVE_ACTIVITY_MAP) {
          GameInSocketOut.sendGameRoomSetUp(this._view.selectedMapID, RoomInfo.ACTIVITY_DUNGEON_ROOM, false, this._view._roomPass, this._view._roomName, 1, this._view.selectedLevel, 0, false, 0);
        }
        else {
          GameInSocketOut.sendGameRoomSetUp(this._view.selectedMapID, RoomInfo.DUNGEON_ROOM, false, this._view._roomPass, this._view._roomName, 1, this._view.selectedLevel, 0, false, 0);
        }
        RoomManager.Instance.current.roomName = this._view._roomName;
        RoomManager.Instance.current.roomPass = this._view._roomPass;
        RoomManager.Instance.current.dungeonType = this._view.selectedDungeonType;
        this.dispose();
      }
    }
  }

  getPrice(): string {
    var _loc1_: any[] = [];
    var _loc2_: string = "";
    var _loc3_: string = MapManager.getDungeonInfo(this._view.selectedMapID).BossFightNeedMoney;
    if (_loc3_) {
      _loc1_ = _loc3_.split("|");
    }
    if (_loc1_ && _loc1_.length > 0) {
      switch (this._view.selectedLevel) {
        case RoomInfo.EASY:
          _loc2_ = _loc1_[0];
          break;
        case RoomInfo.NORMAL:
          _loc2_ = _loc1_[1];
          break;
        case RoomInfo.HARD:
          _loc2_ = _loc1_[2];
          break;
        case RoomInfo.HERO:
          _loc2_ = _loc1_[3];
      }
    }
    return _loc2_;
  }

  showAlert(): void {
    if (this._alert == null) {
      this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.room.openBossTip.text", this.getPrice()), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      this._alert.moveEnable = false;
      this._alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    }
  }

  disposeAlert(): void {
    if (this._alert) {
      this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
      ObjectUtils.disposeObject(this._alert);
      this._alert.dispose();
    }
    this._alert = null;
  }

  __alertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        if (PlayerManager.Instance.Self.Money < Number(this.getPrice())) {
          this.showVoucherAlert();
        }
        else {
          this.doOpenBossRoom();
        }
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.disposeAlert();
    }
  }

  showVoucherAlert(): void {
    if (this._voucherAlert == null) {
      this._voucherAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      this._voucherAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
    }
  }

  disposeVoucherAlert(): void {
    this.disposeAlert();
    if (this._voucherAlert) {
      this._voucherAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
      this._voucherAlert.disposeChildren = true;
      this._voucherAlert.dispose();
      this._voucherAlert = null;
    }
  }

  __onNoMoneyResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.disposeVoucherAlert();
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  __responeHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  doOpenBossRoom(): void {
    GameInSocketOut.sendGameRoomSetUp(this._view.selectedMapID, RoomInfo.DUNGEON_ROOM, true, this._view._roomPass, this._view._roomName, 1, this._view.selectedLevel, 0, false, this._view.selectedMapID);
    RoomManager.Instance.current.roomName = this._view._roomName;
    RoomManager.Instance.current.roomPass = this._view._roomPass;
    RoomManager.Instance.current.dungeonType = this._view.selectedDungeonType;
    this.dispose();
  }

  dispose(): void {
    this.disposeAlert();
    this.disposeVoucherAlert();
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responeHandler"));
    this._view.dispose();
    this._view = null;
    super.dispose();
  }

}
$class(DungeonChooseMapFrame, "room.view.chooseMap.DungeonChooseMapFrame", {
  fields(this: DungeonChooseMapFrame) {
    this._view ??= null;
    this._okBtn ??= null;
    this._alert ??= null;
    this._voucherAlert ??= null;
  },
});
