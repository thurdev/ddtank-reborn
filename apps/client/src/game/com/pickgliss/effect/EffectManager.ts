// Gerado de `com/pickgliss/effect/EffectManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { EffectTypes } from "./EffectTypes";
import { AddMovieEffect } from "./AddMovieEffect";
import { ShinerAnimation } from "./ShinerAnimation";
import { AlphaShinerAnimation } from "./AlphaShinerAnimation";
import { LinearShinerAnimation } from "./LinearShinerAnimation";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { IEffect } from "./IEffect";

export class EffectManager {
  declare _effects: Dictionary;
  declare _effectIDCounter: number;

  static _instance: EffectManager = null;

  constructor() {
    $init(this);
    this._effects = new Dictionary();
  }

  static get Instance(): EffectManager {
    if (EffectManager._instance == null) {
      EffectManager._instance = new EffectManager();
    }
    return EffectManager._instance;
  }

  getEffectID(): number {
    return this._effectIDCounter++;
  }

  creatEffect(param1: number, param2: DisplayObject, ...rest: any[]): IEffect {
    param1 |= 0;
    var _loc4_: IEffect = this.creatEffectByEffectType(param1);
    _loc4_.initEffect(param2, rest);
    this._effects.set(_loc4_.id, _loc4_);
    return _loc4_;
  }

  getEffectByTarget(param1: DisplayObject): IEffect {
    var _loc2_: IEffect = null;
    for (_loc2_ of $each(this._effects)) {
      if (param1 == _loc2_.target) {
        return _loc2_;
      }
    }
    return null;
  }

  removeEffect(param1: IEffect): void {
    param1.dispose();
    this._effects.delete(param1.id);
  }

  creatEffectByEffectType(param1: number): IEffect {
    param1 |= 0;
    var _loc2_: IEffect = null;
    switch (param1) {
      case EffectTypes.ADD_MOVIE_EFFECT:
        _loc2_ = new AddMovieEffect(this.getEffectID());
        break;
      case EffectTypes.SHINER_ANIMATION:
        _loc2_ = new ShinerAnimation(this.getEffectID());
        break;
      case EffectTypes.ALPHA_SHINER_ANIMATION:
        _loc2_ = new AlphaShinerAnimation(this.getEffectID());
        break;
      case EffectTypes.Linear_SHINER_ANIMATION:
        _loc2_ = new LinearShinerAnimation(this.getEffectID());
    }
    return _loc2_;
  }

}
$class(EffectManager, "com.pickgliss.effect.EffectManager", {
  fields(this: EffectManager) {
    this._effects ??= null;
    this._effectIDCounter = 0;
  },
});
