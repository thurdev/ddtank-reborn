// Gerado de `com/pickgliss/utils/DisplayPool.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $keys, Class } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ObjectUtils } from "./ObjectUtils";
import { getQualifiedClassName, getDefinitionByName } from "@ddt/flash/utils/functions";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DisplayPool {
  declare _objects: Dictionary;

  static _instance: DisplayPool = null;

  constructor() {
    $init(this);
    this._objects = new Dictionary();
  }

  static get Instance(): DisplayPool {
    if (DisplayPool._instance == null) {
      DisplayPool._instance = new DisplayPool();
    }
    return DisplayPool._instance;
  }

  clearAll(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(this._objects)) {
      if (this._objects.get(_loc1_)) {
        while (this._objects.get(_loc1_).length > 0) {
          ObjectUtils.disposeObject(this._objects.get(_loc1_).shift());
        }
      }
      this._objects.delete(_loc1_);
    }
  }

  creat(param1: any): DisplayObject {
    var _loc2_: string = null;
    if ($is(param1, "String")) {
      _loc2_ = param1;
    }
    else {
      _loc2_ = getQualifiedClassName(param1);
    }
    if (this._objects.get(_loc2_) == null) {
      this._objects.set(_loc2_, []);
    }
    var _loc3_: DisplayObject[] = this._objects.get(_loc2_);
    return this.getFreeObject(_loc3_, _loc2_);
  }

  getFreeObject(param1: DisplayObject[], param2: string): DisplayObject {
    var _loc3_: number = param1.length;
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (param1[_loc4_].parent == null) {
        return param1[_loc4_];
      }
      _loc4_++;
    }
    var _loc5_: any = $as(getDefinitionByName(param2), "Class");
    var _loc6_: any = new _loc5_();
    param1.push(_loc6_);
    return _loc6_;
  }

}
$class(DisplayPool, "com.pickgliss.utils.DisplayPool", {
  fields(this: DisplayPool) {
    this._objects ??= null;
  },
});
