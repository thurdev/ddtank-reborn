// Gerado de `effortView/rightView/EffortIconView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortIconView extends Sprite {
  declare _loadingasset: MovieClip;
  declare _iconUrl: string;
  declare _icon: Bitmap;
  declare _loader: DisplayLoader;
  declare _bg: Bitmap;
  declare _iconPos: Point;
  declare _loadingPos: Point;

  static readonly ICON_SIZE: number = 50;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.Effort.iconBg");
    this._bg.smoothing = true;
    this.addChild(this._bg);
    this._loadingasset = ComponentFactory.Instance.creat("asset.core.cell.BaseCellLoadingAsset");
    this._loadingPos = ComponentFactory.Instance.creatCustomObject("effortView.EffortIconView.EffortIconLoadingassetPos");
    this._loadingasset.x = this._loadingPos.x;
    this._loadingasset.y = this._loadingPos.y;
    this._iconPos = ComponentFactory.Instance.creatCustomObject("effortView.EffortIconView.iconPos");
    this.addChild(this._loadingasset);
  }

  set iconUrl(param1: string) {
    if (this._iconUrl == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._icon);
    DisplayUtils.clearChildren(this);
    this.addChild(this._bg);
    this.addChild(this._loadingasset);
    this._iconUrl = param1;
    this.loadIcon();
  }

  loadIcon(): void {
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveEffortIconPath(this._iconUrl), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __complete(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    ObjectUtils.disposeObject(this._icon);
    if (param1.loader.isSuccess) {
      this._icon = $as(param1.loader.content, Bitmap);
      this._icon.x = this._iconPos.x;
      this._icon.y = this._iconPos.y;
      this._icon.smoothing = true;
      this.addChild(this._icon);
    }
    if (!this._icon) {
      return;
    }
    if (this._loadingasset.parent) {
      this.removeChild(this._loadingasset);
    }
    this._icon.scaleX = EffortIconView.ICON_SIZE / this._icon.width;
    this._icon.scaleY = EffortIconView.ICON_SIZE / this._icon.height;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._loadingasset);
    if (this._loadingasset) {
      ObjectUtils.disposeObject(this._loadingasset);
    }
    this._loadingasset = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    }
    this._loader = null;
    if (this._icon && this._icon.bitmapData) {
      this._icon.bitmapData.dispose();
    }
    this._icon = null;
    if (this._bg && this._bg.bitmapData) {
      this._bg.bitmapData.dispose();
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    DisplayUtils.clearChildren(this);
    this._loadingPos = null;
    this._iconPos = null;
    this._icon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortIconView, "effortView.rightView.EffortIconView", {
  implements: [Disposeable],
  fields(this: EffortIconView) {
    this._loadingasset ??= null;
    this._iconUrl ??= null;
    this._icon ??= null;
    this._loader ??= null;
    this._bg ??= null;
    this._iconPos ??= null;
    this._loadingPos ??= null;
  },
  describe: "a:iconUrl:String:writeonly",
});
