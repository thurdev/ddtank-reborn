// Gerado de `ddt/view/BackgoundView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BackgoundView extends Sprite {
  static _instance: BackgoundView = null;

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.initView();
  }

  static get Instance(): BackgoundView {
    if (BackgoundView._instance == null) {
      BackgoundView._instance = new BackgoundView();
    }
    return BackgoundView._instance;
  }

  hide(): void {
    if (this.parent != null) {
      this.parent.removeChild(this);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_BOTTOM_LAYER, false, 0, false);
  }

  initView(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.core.bg012");
    this.addChild(_loc1_);
  }

}
$class(BackgoundView, "ddt.view.BackgoundView");
