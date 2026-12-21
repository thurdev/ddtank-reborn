// Gerado de `room/view/smallMapInfoPanel/MatchRoomSmallMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseSmallMapInfoPanel } from "./BaseSmallMapInfoPanel";
import { RoomPlayerEvent } from "../../events/RoomPlayerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MatchRoomSetView } from "../chooseMap/MatchRoomSetView";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { RoomInfo } from "../../model/RoomInfo";

export class MatchRoomSmallMapInfoPanel extends BaseSmallMapInfoPanel {
  declare _teamPic: Bitmap;
  declare _btn$MatchRoomSmallMapInfoPanel: SimpleBitmapButton;
  declare _timeType: ScaleFrameImage;

  constructor() {
    super();
  }

  removeEvents(): void {
    this._info.selfRoomPlayer.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$MatchRoomSmallMapInfoPanel"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  initView(): void {
    super.initView();
    this._teamPic = ComponentFactory.Instance.creatBitmap("asset.room.view.smallMapInfoPanel.roomSmallMapInfoPanelTeamIconAsset");
    this.addChild(this._teamPic);
    this._timeType = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.smallMapInfoPanel.secondsAsset");
    this.addChild(this._timeType);
    this._timeType.setFrame(1);
    this._btn$MatchRoomSmallMapInfoPanel = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.smallMapInfoPanel.roomSmallMapInfoPanelButtton");
    this._btn$MatchRoomSmallMapInfoPanel.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIMapSet.room2");
    this.addChild(this._btn$MatchRoomSmallMapInfoPanel);
  }

  set info(param1: RoomInfo) {
    super.info = param1;
    if (this._info) {
      this._info.selfRoomPlayer.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$MatchRoomSmallMapInfoPanel"));
    }
    if (this._info && this._info.selfRoomPlayer.isHost) {
      this._btn$MatchRoomSmallMapInfoPanel.visible = this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this._btn$MatchRoomSmallMapInfoPanel.visible = this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  __update$MatchRoomSmallMapInfoPanel(param1: RoomPlayerEvent): void {
    if (this._info.selfRoomPlayer.isHost) {
      this._btn$MatchRoomSmallMapInfoPanel.visible = this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this._btn$MatchRoomSmallMapInfoPanel.visible = this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  set _actionStatus(param1: boolean) {
    if (param1) {
      this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: MatchRoomSetView = new MatchRoomSetView();
    _loc2_.showMatchRoomSetView();
  }

  dispose(): void {
    this.removeEvents();
    this._timeType.dispose();
    this._timeType = null;
    this.removeChild(this._teamPic);
    this._teamPic.bitmapData.dispose();
    this._teamPic = null;
    this._btn$MatchRoomSmallMapInfoPanel.dispose();
    this._btn$MatchRoomSmallMapInfoPanel = null;
    super.dispose();
  }

  updateView(): void {
    super.updateView();
    this._timeType.setFrame(!!Boolean(this._info) ? int(int(this._info.timeType)) : int(int(1)));
  }

}
$class(MatchRoomSmallMapInfoPanel, "room.view.smallMapInfoPanel.MatchRoomSmallMapInfoPanel", {
  fields(this: MatchRoomSmallMapInfoPanel) {
    this._teamPic ??= null;
    this._btn$MatchRoomSmallMapInfoPanel ??= null;
    this._timeType ??= null;
  },
  describe: "a:info:room.model::RoomInfo:writeonly;a:_actionStatus:Boolean:writeonly",
});
