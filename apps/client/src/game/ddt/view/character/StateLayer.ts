// Gerado de `ddt/view/character/StateLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre, uint } from "@ddt/flash/as3";
import { BaseLayer } from "./BaseLayer";
import { PathManager } from "../../manager/PathManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { Event } from "@ddt/flash/events/Event";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";

export class StateLayer extends BaseLayer {
  declare _stateType: number;
  declare _sex: boolean;

  constructor(param1: ItemTemplateInfo, param2: boolean, param3: string, param4: number = 1) {
    param4 |= 0;
    var $pre__stateType: number = 0;
    $pre__stateType = param4;
    var $pre__sex: boolean = false;
    $pre__sex = param2;
    super(...$pre(new.target, { "_stateType": $pre__stateType, "_sex": $pre__sex }, [param1, param3]) as [any, any]);
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.SITE_MAIN + "image/equip/effects/state/" + (!!this._sex ? "m/" : "f/") + this._stateType + "/show" + param1 + ".png";
  }

  initLoaders(): void {
    var _loc2_: string = null;
    var _loc3_: BitmapLoader = null;
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      _loc2_ = this.getUrl(_loc1_ + 1);
      _loc3_ = LoaderManager.Instance.creatLoader(_loc2_, BaseLoader.BITMAP_LOADER);
      this._queueLoader.addLoader(_loc3_);
      _loc1_++;
    }
    this._defaultLayer = 0;
    this._currentEdit = uint(this._queueLoader.length);
  }

  __loadComplete(param1: Event): void {
    this.reSetBitmap();
    this._queueLoader.removeEventListener(Event.COMPLETE, $m(this, "__loadComplete"));
    this._queueLoader.removeEvent();
    this.initColors(this._color);
    this.loadCompleteCallBack();
  }

}
$class(StateLayer, "ddt.view.character.StateLayer", {
  fields(this: StateLayer) {
    this._stateType ??= 0;
    this._sex ??= false;
  },
});
