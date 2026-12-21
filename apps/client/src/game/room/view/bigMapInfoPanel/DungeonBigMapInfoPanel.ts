// Gerado de `room/view/bigMapInfoPanel/DungeonBigMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { MissionRoomBigMapInfoPanel } from "./MissionRoomBigMapInfoPanel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../RoomManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DropList } from "./DropList";
import { MainToolBar } from "../../../ddt/view/MainToolBar";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { PathManager } from "../../../ddt/manager/PathManager";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { DungeonChooseMapFrame } from "../chooseMap/DungeonChooseMapFrame";

export class DungeonBigMapInfoPanel extends MissionRoomBigMapInfoPanel {
  declare _chooseBtn: SimpleBitmapButton;

  constructor() {
    super();
  }

  initEvents(): void {
    super.initEvents();
    this._chooseBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._chooseBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._chooseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._info.addEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__onGameStarted"));
    this._info.addEventListener(RoomEvent.PLAYER_STATE_CHANGED, $m(this, "__playerStateChange"));
    this._info.addEventListener(RoomEvent.OPEN_BOSS_CHANGED, $m(this, "__openBossChange"));
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (RoomManager.Instance.current.isOpenBoss) {
      this._chooseBtn.visible = false;
      return;
    }
    var _loc2_: DungeonChooseMapFrame = ComponentFactory.Instance.creatCustomObject("asset.room.dungeonChooseMapFrame");
    _loc2_.show();
    this.dispatchEvent(new RoomEvent(RoomEvent.OPEN_DUNGEON_CHOOSER));
  }

  __outHandler(param1: MouseEvent): void {
    if (this._info.mapId != 0 && this._info.mapId != 10000) {
      this._chooseBtn.alpha = 0;
    }
    else {
      if (RoomManager.Instance.current.isOpenBoss) {
        this._chooseBtn.visible = false;
        return;
      }
      this._chooseBtn.alpha = 1;
    }
  }

  __overHandler(param1: MouseEvent): void {
    if (RoomManager.Instance.current.isOpenBoss) {
      this._chooseBtn.visible = false;
      return;
    }
    this._chooseBtn.alpha = 1;
  }

  removeEvents(): void {
    super.removeEvents();
    this._chooseBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._chooseBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._chooseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._info.removeEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__onGameStarted"));
    this._info.removeEventListener(RoomEvent.PLAYER_STATE_CHANGED, $m(this, "__playerStateChange"));
    this._info.removeEventListener(RoomEvent.OPEN_BOSS_CHANGED, $m(this, "__openBossChange"));
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.view.bigMapInfoPanel.mathRoomBigMapInfoPanelBgAsset");
    this.addChild(this._bg);
    this._mapShowContainer = ComponentFactory.Instance.creatCustomObject("asset.room.bigMapIconContainer");
    this.addChild(this._mapShowContainer);
    this._pos1 = ComponentFactory.Instance.creatCustomObject("room.dropListPos1");
    this._pos2 = ComponentFactory.Instance.creatCustomObject("room.dropListPos2");
    this._chooseBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.selectDungeonButton");
    this._chooseBtn.transparentEnable = true;
    this._chooseBtn.displacement = false;
    this._chooseBtn.visible = false;
    this.addChild(this._chooseBtn);
    this._dropList = new DropList();
    this._dropList.x = this._pos1.x;
    this._dropList.y = this._pos1.y;
    this.addChild(this._dropList);
    this._dropList.visible = true;
    this._info = RoomManager.Instance.current;
    if (this._info) {
      this._info.addEventListener(RoomEvent.MAP_CHANGED, $m(this, "__onMapChanged"));
      this._info.addEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__updateHard"));
      this.updateMap();
      this.updateDropList();
    }
    MainToolBar.Instance.backFunction = $m(this, "leaveAlert");
  }

  leaveAlert(): void {
    if ((RoomManager.Instance.current.isOpenBoss || RoomManager.Instance.current.mapId == 12016) && !RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this.showAlert();
    }
    else {
      StateManager.setState(StateType.DUNGEON_LIST);
    }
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

  __onGameStarted(param1: RoomEvent): void {
    this._chooseBtn.enable = !this._info.started;
  }

  __onMapChanged(param1: RoomEvent): void {
    super.__onMapChanged(param1);
    if (this._info.mapId == 12016) {
      this._chooseBtn.visible = false;
    }
    if (this._info.mapId != 0 && this._info.mapId != 10000) {
      this._chooseBtn.alpha = 0;
    }
    else {
      this._chooseBtn.alpha = 1;
    }
  }

  __playerStateChange(param1: RoomEvent): void {
    if (RoomManager.Instance.current.isOpenBoss || RoomManager.Instance.current.mapId == 12016) {
      this._chooseBtn.visible = false;
    }
    else {
      this._chooseBtn.visible = this._info.selfRoomPlayer.isHost;
    }
  }

  __openBossChange(param1: RoomEvent): void {
    this.updateMap();
    this.updateDropList();
  }

  updateMap(): void {
    super.updateMap();
    if (this._info.selfRoomPlayer && this._info.mapId != 12016) {
      this._chooseBtn.visible = this._info.selfRoomPlayer.isHost;
    }
  }

  solvePath(): string {
    var _loc1_: string = PathManager.SITE_MAIN + "image/map/";
    if (this._info && this._info.mapId > 0) {
      if (this._info.isOpenBoss) {
        if (this._info.pic && this._info.pic.length > 0) {
          _loc1_ += this._info.mapId + "/" + this._info.pic;
        }
      }
      else {
        _loc1_ += this._info.mapId + "/show1.jpg";
      }
    }
    else {
      _loc1_ += "10000/show1.jpg";
    }
    return _loc1_;
  }

  dispose(): void {
    super.dispose();
    this._chooseBtn.dispose();
    this._chooseBtn = null;
    MainToolBar.Instance.backFunction = null;
  }

}
$class(DungeonBigMapInfoPanel, "room.view.bigMapInfoPanel.DungeonBigMapInfoPanel", {
  fields(this: DungeonBigMapInfoPanel) {
    this._chooseBtn ??= null;
  },
});
