// Gerado de `room/view/smallMapInfoPanel/BaseSmallMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { PathManager } from "../../../ddt/manager/PathManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import type { RoomInfo } from "../../model/RoomInfo";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Event } from "@ddt/flash/events/Event";

export class BaseSmallMapInfoPanel extends Sprite {
  declare _info: RoomInfo;
  declare _bg: Bitmap;
  declare _smallMapIcon: Bitmap;
  declare _smallMapContainer: Sprite;
  declare _loader: DisplayLoader;

  static readonly DEFAULT_MAP_ID: string = "10000";

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.view.smallMapInfoPanel.roomSmallMapPanelBgAsset");
    this.addChild(this._bg);
    this._smallMapContainer = ComponentFactory.Instance.creatCustomObject("asset.room.view.smallMapInfoPanel.smallMapContainer");
    this.addChild(this._smallMapContainer);
    this._loader = LoaderManager.Instance.creatLoader(this.solvePath(), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__completeHandler"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  solvePath(): string {
    if (this._info && this._info.mapId > 0) {
      return PathManager.SITE_MAIN + "image/map/" + this._info.mapId.toString() + "/samll_map.png";
    }
    return PathManager.SITE_MAIN + "image/map/" + BaseSmallMapInfoPanel.DEFAULT_MAP_ID + "/samll_map.png";
  }

  __completeHandler(param1: LoaderEvent): void {
    var _loc2_: Rectangle = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__completeHandler"));
    }
    if (this._loader.isSuccess) {
      ObjectUtils.disposeAllChildren(this._smallMapContainer);
      this._smallMapIcon = $as(this._loader.content, Bitmap);
      _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.smallInfoPanel.imageRect");
      this._smallMapIcon.width = _loc2_.width;
      this._smallMapIcon.height = _loc2_.height;
      this._smallMapContainer.addChild(this._smallMapIcon);
    }
  }

  set info(param1: RoomInfo) {
    this._info = param1;
    this._info.addEventListener(RoomEvent.MAP_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    this._info.addEventListener(RoomEvent.MAP_TIME_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    this._info.addEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    this.updateView();
  }

  __update$BaseSmallMapInfoPanel(param1: Event): void {
    this.updateView();
  }

  updateView(): void {
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__completeHandler"));
      this._loader = null;
    }
    ObjectUtils.disposeAllChildren(this._smallMapContainer);
    this._loader = LoaderManager.Instance.creatLoader(this.solvePath(), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__completeHandler"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  dispose(): void {
    this._info.removeEventListener(RoomEvent.MAP_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    this._info.removeEventListener(RoomEvent.MAP_TIME_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    this._info.removeEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__update$BaseSmallMapInfoPanel"));
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__completeHandler"));
    }
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this._smallMapIcon = null;
    ObjectUtils.disposeAllChildren(this._smallMapContainer);
    this.removeChild(this._smallMapContainer);
    this._smallMapContainer = null;
    this._info = null;
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BaseSmallMapInfoPanel, "room.view.smallMapInfoPanel.BaseSmallMapInfoPanel", {
  implements: [Disposeable],
  fields(this: BaseSmallMapInfoPanel) {
    this._info ??= null;
    this._bg ??= null;
    this._smallMapIcon ??= null;
    this._smallMapContainer ??= null;
    this._loader ??= null;
  },
  describe: "a:info:room.model::RoomInfo:writeonly",
});
