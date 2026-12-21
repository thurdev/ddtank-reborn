// Gerado de `com/pickgliss/effect/LinearShinerAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { AlphaShinerAnimation } from "./AlphaShinerAnimation";
import { TweenMax } from "../../greensock/TweenMax";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { Sine } from "../../greensock/easing/Sine";

export class LinearShinerAnimation extends AlphaShinerAnimation {
  constructor(param1: number) {
    param1 |= 0;
    super(param1);
  }

  play(): void {
    if (TweenMax.isTweening(this._maskShape)) {
      return;
    }
    (this.target as DisplayObjectContainer).addChildAt(this._shineAnimationContainer, 0);
    if (this._isLoop) {
      TweenMax.to(this._maskShape, this._shineMoveSpeed, { "startAt": { "alpha": 0 }, "alpha": 1, "yoyo": true, "repeat": -1, "ease": $m(Sine, "easeOut") });
    }
    else {
      TweenMax.to(this._maskShape, this._shineMoveSpeed, { "startAt": { "alpha": 0 }, "alpha": 1, "ease": $m(Sine, "easeOut") });
    }
  }

}
$class(LinearShinerAnimation, "com.pickgliss.effect.LinearShinerAnimation");
