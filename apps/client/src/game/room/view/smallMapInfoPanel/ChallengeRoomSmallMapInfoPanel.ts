// Gerado de `room/view/smallMapInfoPanel/ChallengeRoomSmallMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { MatchRoomSmallMapInfoPanel } from "./MatchRoomSmallMapInfoPanel";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ChallengeChooseMapView } from "../chooseMap/ChallengeChooseMapView";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { RoomPlayerEvent } from "../../events/RoomPlayerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { PathManager } from "../../../ddt/manager/PathManager";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { RoomInfo } from "../../model/RoomInfo";

export class ChallengeRoomSmallMapInfoPanel extends MatchRoomSmallMapInfoPanel {
  declare _btn$ChallengeRoomSmallMapInfoPanel: SimpleBitmapButton;
  declare _roomType: Bitmap;
  declare _mapChooser: ChallengeChooseMapView;
  declare _titleLoader: DisplayLoader;
  declare _titleIconContainer: Sprite;

  constructor() {
    super();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this._titleIconContainer);
    this._info.selfRoomPlayer.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$ChallengeRoomSmallMapInfoPanel"));
    this.removeChild(this._roomType);
    this.removeChild(this._btn$ChallengeRoomSmallMapInfoPanel);
    this._btn$ChallengeRoomSmallMapInfoPanel.dispose();
    this._btn$ChallengeRoomSmallMapInfoPanel = null;
    this._roomType = null;
    if (this._mapChooser) {
      this._mapChooser.dispose();
      this._mapChooser = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set info(param1: RoomInfo) {
    super.info = param1;
    if (this._info) {
      this._info.selfRoomPlayer.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__update$ChallengeRoomSmallMapInfoPanel"));
    }
    if (this._info && this._info.selfRoomPlayer.isHost) {
      this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this.buttonMode = true;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    this.__update$ChallengeRoomSmallMapInfoPanel();
  }

  shine(): void {
  }

  stopShine(): void {
  }

  initView(): void {
    super.initView();
    this._mapChooser = new ChallengeChooseMapView();
    this._btn$ChallengeRoomSmallMapInfoPanel = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.smallMapInfoPanel.roomSmallMapInfoPanelButtton");
    this._roomType = ComponentFactory.Instance.creatBitmap("asset.room.view.smallMapInfoPanel.roomSmallMapInfoPanelTeamIconAsset");
    this._titleIconContainer = ComponentFactory.Instance.creatCustomObject("room.ChallengeMapSetPanelTitleSprite");
    this._timeType.setFrame(2);
    this._btn$ChallengeRoomSmallMapInfoPanel.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIMapSet.room2");
    this.addChild(this._roomType);
    this.addChild(this._btn$ChallengeRoomSmallMapInfoPanel);
    this.addChild(this._titleIconContainer);
    this._titleIconContainer.visible = false;
    this.buttonMode = true;
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("045");
    this._mapChooser.show();
  }

  __update$ChallengeRoomSmallMapInfoPanel(param1: RoomPlayerEvent = null): void {
    if (this._info.selfRoomPlayer.isHost) {
      this.buttonMode = this._btn$ChallengeRoomSmallMapInfoPanel.visible = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this.buttonMode = this._btn$ChallengeRoomSmallMapInfoPanel.visible = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  updateView(): void {
    this._titleIconContainer.visible = this._info.mapId != 0;
    super.updateView();
    if (this._titleLoader) {
      this._titleLoader = null;
    }
    this._titleLoader = LoaderManager.Instance.creatLoader(this.titlePath(), BaseLoader.BITMAP_LOADER);
    this._titleLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__titleCompleteHandler"));
    LoaderManager.Instance.startLoad(this._titleLoader);
  }

  __titleCompleteHandler(param1: LoaderEvent): void {
    ObjectUtils.disposeAllChildren(this._titleIconContainer);
    if (param1.loader.isSuccess) {
      param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__titleCompleteHandler"));
      this._titleIconContainer.addChild($as(param1.loader.content, Bitmap));
    }
  }

  titlePath(): string {
    if (this._info && this._info.mapId > 0) {
      return PathManager.SITE_MAIN + "image/map/" + this._info.mapId.toString() + "/icon.png";
    }
    return PathManager.SITE_MAIN + "image/map/0/icon.png";
  }

}
$class(ChallengeRoomSmallMapInfoPanel, "room.view.smallMapInfoPanel.ChallengeRoomSmallMapInfoPanel", {
  implements: [Disposeable],
  fields(this: ChallengeRoomSmallMapInfoPanel) {
    this._btn$ChallengeRoomSmallMapInfoPanel ??= null;
    this._roomType ??= null;
    this._mapChooser ??= null;
    this._titleLoader ??= null;
    this._titleIconContainer ??= null;
  },
  describe: "a:info:room.model::RoomInfo:writeonly",
});
