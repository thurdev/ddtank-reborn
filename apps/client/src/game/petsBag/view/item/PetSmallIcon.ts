// Gerado de `petsBag/view/item/PetSmallIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PetSmallIcon extends Sprite {
  declare _loader: DisplayLoader;
  declare _icon: Bitmap;
  declare _petPic: string;

  constructor(param1: string = "") {
    super();
    $init(this);
    this._petPic = !param1 || param1.length == 0 ? "1" : param1;
  }

  startLoad(): void {
    this.loadIcon();
  }

  loadIcon(): void {
    if (this._petPic.length == 0) {
      return;
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solvePetIconUrl(this._petPic), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __complete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    if (param1.loader.isSuccess) {
      this._icon = param1.loader.content;
      if (this._icon) {
        this.addChild(this._icon);
        this._icon.smoothing = true;
      }
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  get icon(): Bitmap {
    return this._icon;
  }

  dispose(): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    ObjectUtils.disposeObject(this._loader);
    this._loader = null;
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetSmallIcon, "petsBag.view.item.PetSmallIcon", {
  implements: [Disposeable],
  fields(this: PetSmallIcon) {
    this._loader ??= null;
    this._icon ??= null;
    this._petPic ??= null;
  },
  describe: "a:icon:flash.display::Bitmap:readonly",
});
