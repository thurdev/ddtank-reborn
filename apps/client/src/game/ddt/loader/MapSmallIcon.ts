// Gerado de `ddt/loader/MapSmallIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class MapSmallIcon extends Sprite {
  declare _loader: DisplayLoader;
  declare _icon: Bitmap;
  declare _mapID: number;

  constructor(param1: number = 9999999) {
    param1 |= 0;
    super();
    $init(this);
    this._mapID = param1;
  }

  startLoad(): void {
    this.loadIcon();
  }

  loadIcon(): void {
    if (this.id == 9999999) {
      return;
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveMapIconPath(this._mapID, 0), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __complete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    if (param1.loader.isSuccess) {
      this._icon = param1.loader.content;
      if (this._icon) {
        this.addChild(this._icon);
      }
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  set id(param1: number) {
    param1 |= 0;
    this._mapID = param1;
    this.loadIcon();
  }

  get id(): number {
    return this._mapID;
  }

  get icon(): Bitmap {
    return this._icon;
  }

  dispose(): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MapSmallIcon, "ddt.loader.MapSmallIcon", {
  implements: [Disposeable],
  fields(this: MapSmallIcon) {
    this._loader ??= null;
    this._icon ??= null;
    this._mapID = 0;
  },
  describe: "a:id:int:readwrite;a:icon:flash.display::Bitmap:readonly",
});
