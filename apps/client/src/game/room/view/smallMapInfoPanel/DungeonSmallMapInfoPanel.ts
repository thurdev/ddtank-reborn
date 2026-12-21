// Gerado de `room/view/smallMapInfoPanel/DungeonSmallMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { MissionRoomSmallMapInfoPanel } from "./MissionRoomSmallMapInfoPanel";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { RoomPlayerEvent } from "../../events/RoomPlayerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../RoomManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DungeonChooseMapFrame } from "../chooseMap/DungeonChooseMapFrame";
import type { RoomInfo } from "../../model/RoomInfo";

export class DungeonSmallMapInfoPanel extends MissionRoomSmallMapInfoPanel {
  declare _btn: SimpleBitmapButton;
  declare _shineBg: Bitmap;
  declare _timer: Timer;

  constructor() {
    super();
    this._timer = new Timer(200);
    this.initEvents();
  }

  initEvents(): void {
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__ontimer"));
  }

  removeEvents(): void {
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__ontimer"));
    this._info.selfRoomPlayer.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$DungeonSmallMapInfoPanel"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  initView(): void {
    super.initView();
    this._shineBg = ComponentFactory.Instance.creatBitmap("asset.room.smallMapShineBgAsset");
    this.addChild(this._shineBg);
    this._shineBg.visible = false;
    this._btn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.smallMapInfoPanel.roomSmallMapInfoPanelButtton");
    this._btn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIMapSet.room2");
    this.addChild(this._btn);
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (RoomManager.Instance.current.isOpenBoss && !RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this.showAlert();
      return;
    }
    var _loc2_: DungeonChooseMapFrame = ComponentFactory.Instance.creatCustomObject("asset.room.dungeonChooseMapFrame");
    _loc2_.show();
    this.stopShine();
  }

  showAlert(): void {
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.missionsettle.dungeon.leaveConfirm.contents"), "", LanguageMgr.GetTranslation("cancel"), true, true, false, LayerManager.BLCAK_BLOCKGOUND);
    _loc1_.moveEnable = false;
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      StateManager.setState(StateType.DUNGEON_LIST);
    }
  }

  __ontimer(param1: TimerEvent): void {
    this._shineBg.visible = this._timer.currentCount % 2 == 1;
  }

  set info(param1: RoomInfo) {
    super.info = param1;
    if (this._info) {
      this._info.selfRoomPlayer.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$DungeonSmallMapInfoPanel"));
    }
    if (this._info && this._info.selfRoomPlayer.isHost && this._info.mapId != 12016) {
      this._btn.visible = this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this._btn.visible = this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  shine(): void {
    this._timer.start();
  }

  stopShine(): void {
    this._timer.stop();
    this._timer.reset();
    this._shineBg.visible = false;
  }

  __update$DungeonSmallMapInfoPanel(param1: RoomPlayerEvent): void {
    if (this._info.selfRoomPlayer.isHost && this._info.mapId != 12016) {
      this._btn.visible = this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this._btn.visible = this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  updateView(): void {
    super.updateView();
    if (this._info.selfRoomPlayer.isHost && this._info.mapId != 12016) {
      this._btn.visible = this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this._btn.visible = this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  dispose(): void {
    this.removeEvents();
    this._timer.stop();
    this._timer = null;
    this._btn.dispose();
    this._btn = null;
    this.removeChild(this._shineBg);
    this._shineBg.bitmapData.dispose();
    this._shineBg = null;
    super.dispose();
  }

}
$class(DungeonSmallMapInfoPanel, "room.view.smallMapInfoPanel.DungeonSmallMapInfoPanel", {
  fields(this: DungeonSmallMapInfoPanel) {
    this._btn ??= null;
    this._shineBg ??= null;
    this._timer ??= null;
  },
  describe: "a:info:room.model::RoomInfo:writeonly",
});
