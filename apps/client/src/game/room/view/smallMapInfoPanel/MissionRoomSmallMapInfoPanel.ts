// Gerado de `room/view/smallMapInfoPanel/MissionRoomSmallMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseSmallMapInfoPanel } from "./BaseSmallMapInfoPanel";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PathManager } from "../../../ddt/manager/PathManager";
import { MapManager } from "../../../ddt/manager/MapManager";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class MissionRoomSmallMapInfoPanel extends BaseSmallMapInfoPanel {
  declare _modeTitle: Bitmap;
  declare _mode: Bitmap;
  declare _diffTitle: Bitmap;
  declare _diff: ScaleFrameImage;
  declare _levelRangeTitle: Bitmap;
  declare _levelRange: FilterFrameText;
  declare _titleLoader: DisplayLoader;
  declare _titleContainer: Sprite;

  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this._diffTitle = ComponentFactory.Instance.creatBitmap("asset.room.levelAsset");
    this.addChild(this._diffTitle);
    this._modeTitle = ComponentFactory.Instance.creatBitmap("asset.room.modeAsset");
    this.addChild(this._modeTitle);
    this._levelRangeTitle = ComponentFactory.Instance.creatBitmap("asset.room.levelRangeAsset");
    this.addChild(this._levelRangeTitle);
    this._mode = ComponentFactory.Instance.creatBitmap("asset.room.dungeonTxtAsset");
    this.addChild(this._mode);
    this._diff = ComponentFactory.Instance.creatComponentByStylename("asset.room.diffAsset");
    this.addChild(this._diff);
    this._levelRange = ComponentFactory.Instance.creatComponentByStylename("assest.room.levelRangeTxt");
    this.addChild(this._levelRange);
    this._titleContainer = ComponentFactory.Instance.creatCustomObject("asset.room.smallMapTitleContainer");
    this.addChild(this._titleContainer);
  }

  updateView(): void {
    super.updateView();
    this._levelRangeTitle.visible = this._modeTitle.visible = this._diffTitle.visible = this._levelRange.visible = this._mode.visible = this._diff.visible = this._info && this._info.mapId != 0 && this._info.mapId != 10000;
    this.solveLeveRange();
    this._diff.setFrame(this._info.hardLevel + 1);
    if (this._titleLoader) {
      this._titleLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__titleComplete"));
    }
    if (this._info && this._info.mapId > 0 && this._info.mapId != 10000) {
      this._titleLoader = LoaderManager.Instance.creatLoader(this.solveTitlePath(), BaseLoader.BITMAP_LOADER);
      this._titleLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__titleComplete"));
      LoaderManager.Instance.startLoad(this._titleLoader);
    }
    else {
      ObjectUtils.disposeAllChildren(this._titleContainer);
    }
  }

  __titleComplete(param1: LoaderEvent): void {
    this._titleLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__titleComplete"));
    ObjectUtils.disposeAllChildren(this._titleContainer);
    if (this._titleLoader.isSuccess) {
      this._titleContainer.addChild($as(this._titleLoader.content, Bitmap));
    }
  }

  solveTitlePath(): string {
    return PathManager.SITE_MAIN + "image/map/" + this._info.mapId.toString() + "/icon.png";
  }

  solveLeveRange(): void {
    var _loc2_: any[] = null;
    if (this._info == null || this._info.mapId == 0 || this._info.mapId == 10000) {
      return;
    }
    var _loc1_: string = MapManager.getDungeonInfo(this._info.mapId).AdviceTips;
    if (_loc1_) {
      _loc2_ = _loc1_.split("|");
      this._levelRange.text = "";
      if (this._info.hardLevel >= _loc2_.length) {
        return;
      }
      this._levelRange.text = _loc2_[this._info.hardLevel];
    }
  }

  dispose(): void {
    this.removeChild(this._modeTitle);
    this._modeTitle.bitmapData.dispose();
    this._modeTitle = null;
    if (this._mode) {
      if (this._mode.parent) {
        this._mode.parent.removeChild(this._mode);
      }
      this._mode.bitmapData.dispose();
      this._mode = null;
    }
    this.removeChild(this._diffTitle);
    this._diffTitle.bitmapData.dispose();
    this._diffTitle = null;
    this._diff.dispose();
    this._diff = null;
    this.removeChild(this._levelRangeTitle);
    this._levelRangeTitle.bitmapData.dispose();
    this._levelRangeTitle = null;
    this._levelRange.dispose();
    this._levelRange = null;
    ObjectUtils.disposeAllChildren(this._titleContainer);
    this.removeChild(this._titleContainer);
    this._titleContainer = null;
    if (this._titleLoader != null) {
      this._titleLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__titleComplete"));
    }
    this._titleLoader = null;
    super.dispose();
  }

}
$class(MissionRoomSmallMapInfoPanel, "room.view.smallMapInfoPanel.MissionRoomSmallMapInfoPanel", {
  fields(this: MissionRoomSmallMapInfoPanel) {
    this._modeTitle ??= null;
    this._mode ??= null;
    this._diffTitle ??= null;
    this._diff ??= null;
    this._levelRangeTitle ??= null;
    this._levelRange ??= null;
    this._titleLoader ??= null;
    this._titleContainer ??= null;
  },
});
