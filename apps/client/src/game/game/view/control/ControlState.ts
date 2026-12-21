// Gerado de `game/view/control/ControlState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ControlState extends Sprite {
  declare _self: LocalPlayer;
  declare _container: DisplayObjectContainer;
  declare _leavingFunc: Function;
  declare _background: DisplayObject;

  constructor(param1: LocalPlayer) {
    super();
    $init(this);
    this._self = param1;
    this.configUI();
  }

  configUI(): void {
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  enter(param1: DisplayObjectContainer): void {
    this._container = param1;
    this._container.addChild(this);
    this.addEvent();
    this.tweenIn();
  }

  tweenIn(): void {
    this.y = 600;
    TweenLite.to(this, 0.3, { "y": 600 - this.height, "onComplete": $m(this, "enterComplete") });
  }

  tweenOut(): void {
    TweenLite.to(this, 0.3, { "y": 600, "onComplete": $m(this, "leavingComplete") });
  }

  leaving(param1: Function = null): void {
    this._leavingFunc = param1;
    this.removeEvent();
    this.tweenOut();
  }

  enterComplete(): void {
  }

  leavingComplete(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._leavingFunc != null) {
      this._leavingFunc.apply(null);
    }
  }

  dispose(): void {
    this.removeEvent();
    TweenLite.killTweensOf(this);
    ObjectUtils.disposeObject(this._background);
    this._background = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ControlState, "game.view.control.ControlState", {
  implements: [Disposeable],
  fields(this: ControlState) {
    this._self ??= null;
    this._container ??= null;
    this._leavingFunc ??= null;
    this._background ??= null;
  },
});
