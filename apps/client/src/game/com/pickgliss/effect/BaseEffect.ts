// Gerado de `com/pickgliss/effect/BaseEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IEffect } from "./IEffect";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseEffect {
  declare _target: DisplayObject;
  declare _id: number;

  constructor(param1: number) {
    param1 |= 0;
    $init(this);
    this._id = param1;
  }

  dispose(): void {
    this._target = null;
  }

  get id(): number {
    return this._id;
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

  initEffect(param1: DisplayObject, param2: any[]): void {
    this._target = param1;
  }

  play(): void {
  }

  stop(): void {
  }

  get target(): DisplayObject {
    return this._target;
  }

}
$class(BaseEffect, "com.pickgliss.effect.BaseEffect", {
  implements: [IEffect],
  fields(this: BaseEffect) {
    this._target ??= null;
    this._id ??= 0;
  },
  describe: "a:id:int:readwrite;a:target:flash.display::DisplayObject:readonly",
});
