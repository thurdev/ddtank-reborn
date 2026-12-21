// Gerado de `par/renderer/DisplayObjectRenderer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IParticleRenderer } from "./IParticleRenderer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import type { Particle } from "../particals/Particle";

export class DisplayObjectRenderer extends Sprite {
  declare layers: Dictionary;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.layers = new Dictionary();
  }

  renderParticles(param1: Particle[]): void {
    var _loc2_: Particle = null;
    for (_loc2_ of $each(param1)) {
      _loc2_.image.transform.colorTransform = _loc2_.colorTransform;
      _loc2_.image.transform.matrix = _loc2_.matrixTransform;
    }
  }

  addParticle(param1: Particle): void {
    var _loc2_: Sprite = this.layers.get(param1.info);
    if (_loc2_ == null) {
      this.layers.set(param1.info, _loc2_ = new Sprite());
      _loc2_.blendMode = BlendMode.LAYER;
      this.addChild(_loc2_);
    }
    if (param1.info.keepOldFirst) {
      _loc2_.addChild(param1.image);
    }
    else {
      _loc2_.addChildAt(param1.image, 0);
    }
  }

  removeParticle(param1: Particle): void {
    var _loc2_: Sprite = this.layers.get(param1.info);
    if (_loc2_ && _loc2_.contains(param1.image)) {
      _loc2_.removeChild(param1.image);
    }
  }

  reset(): void {
    this.layers = new Dictionary();
    var _loc1_: number = this.numChildren;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this.removeChildAt(0);
      _loc2_++;
    }
  }

  dispose(): void {
  }

}
$class(DisplayObjectRenderer, "par.renderer.DisplayObjectRenderer", {
  implements: [IParticleRenderer],
  fields(this: DisplayObjectRenderer) {
    this.layers ??= null;
  },
});
