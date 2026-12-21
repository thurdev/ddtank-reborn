// Gerado de `ddt/view/character/SpecialEffectsLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { BaseLayer } from "./BaseLayer";
import { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import { PathManager } from "../../manager/PathManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";

export class SpecialEffectsLayer extends BaseLayer {
  declare _specialType: number;

  constructor(param1: number = 1) {
    param1 |= 0;
    var $pre__specialType: number = 0;
    $pre__specialType = param1;
    super(...$pre(new.target, { "_specialType": $pre__specialType }, [new ItemTemplateInfo()]) as [any]);
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.SITE_MAIN + "image/equip/effects/specialEffect/effect_" + param1 + ".png";
  }

  initLoaders(): void {
    var _loc1_: string = this.getUrl(this._specialType);
    var _loc2_: BitmapLoader = LoaderManager.Instance.creatLoader(_loc1_, BaseLoader.BITMAP_LOADER);
    this._queueLoader.addLoader(_loc2_);
  }

}
$class(SpecialEffectsLayer, "ddt.view.character.SpecialEffectsLayer", {
  fields(this: SpecialEffectsLayer) {
    this._specialType ??= 0;
  },
});
