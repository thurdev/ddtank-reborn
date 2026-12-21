// Gerado de `auctionHouse/view/SimpleLoading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class SimpleLoading extends Sprite {
  declare _view: Sprite;

  static _instance: SimpleLoading = null;

  constructor() {
    super();
    $init(this);
    this._view = ComponentFactory.Instance.creat("asset.auctionHouse.simpleLoading");
    this.addChild(this._view);
  }

  static get instance(): SimpleLoading {
    if (SimpleLoading._instance == null) {
      SimpleLoading._instance = new SimpleLoading();
    }
    return SimpleLoading._instance;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.STAGE_DYANMIC_LAYER, true);
  }

  hide(): void {
    this.dispose();
  }

  dispose(): void {
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    if (SimpleLoading._instance) {
      SimpleLoading._instance = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SimpleLoading, "auctionHouse.view.SimpleLoading", {
  implements: [Disposeable],
  fields(this: SimpleLoading) {
    this._view ??= null;
  },
});
