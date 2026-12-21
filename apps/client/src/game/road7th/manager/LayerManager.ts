// Gerado de `road7th/manager/LayerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LayerType } from "../display/LayerType";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LayerManager {
  static _gameLayer: Sprite = null;
  static _uiLayer: Sprite = null;
  static _topLayer: Sprite = null;

  constructor() {
    $init(this);
  }

  static initialize(mainStage: DisplayObjectContainer): void {
    LayerManager._gameLayer = new Sprite();
    mainStage.addChild(LayerManager._gameLayer);
    LayerManager._uiLayer = new Sprite();
    mainStage.addChild(LayerManager._uiLayer);
    LayerManager._topLayer = new Sprite();
    mainStage.addChild(LayerManager._topLayer);
  }

  static addToLayer(src: DisplayObject, layer: number): void {
    layer |= 0;
    switch (layer) {
      case LayerType.Game:
        LayerManager._gameLayer.addChild(src);
        break;
      case LayerType.UI:
        LayerManager._uiLayer.addChild(src);
        break;
      case LayerType.Top:
        LayerManager._topLayer.addChild(src);
    }
  }

}
$class(LayerManager, "road7th.manager.LayerManager");
