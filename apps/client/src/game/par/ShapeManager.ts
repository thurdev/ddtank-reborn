// Gerado de `par/ShapeManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $statics, Class } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ParticleManager } from "./ParticleManager";
import { Sprite } from "@ddt/flash/display/Sprite";
import { getQualifiedClassName } from "@ddt/flash/utils/functions";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShapeManager {
  static list: any[] = [];
  static _ready: boolean = false;
  declare static objects: Dictionary;

  constructor() {
    $init(this);
  }

  static get ready(): boolean {
    return ShapeManager._ready;
  }

  static clear(): void {
    ShapeManager.list = [];
    ShapeManager._ready = false;
    ShapeManager.objects = new Dictionary();
  }

  static setup(): void {
    var cls: any = null;
    try {
      cls = ParticleManager.Domain.getDefinition("ParticalShapLib");
      if (cls["data"]) {
        ShapeManager.list = cls["data"];
        ShapeManager._ready = true;
      }
      return;
    } catch (err: any) {
      return;
    }
  }

  static create(param1: number): DisplayObject {
    param1 >>>= 0;
    var _loc2_: Sprite = null;
    var _loc3_: any = null;
    if (param1 < 0 || param1 >= ShapeManager.list.length) {
      _loc2_ = new Sprite();
      _loc2_.graphics.beginFill(0);
      _loc2_.graphics.drawCircle(0, 0, 10);
      _loc2_.graphics.endFill();
      return _loc2_;
    }
    _loc3_ = ShapeManager.list[param1]["data"];
    return ShapeManager.creatShape(_loc3_);
  }

  static creatShape(param1: any): DisplayObject {
    var _loc2_: string = null;
    if ($is(param1, "String")) {
      _loc2_ = param1;
    }
    else {
      _loc2_ = getQualifiedClassName(param1);
    }
    if (ShapeManager.objects.get(_loc2_) == null) {
      ShapeManager.objects.set(_loc2_, []);
    }
    var _loc3_: DisplayObject[] = ShapeManager.objects.get(_loc2_);
    return ShapeManager.getFreeObject(_loc3_, _loc2_);
  }

  static getFreeObject(param1: DisplayObject[], param2: string): DisplayObject {
    var _loc3_: number = param1.length;
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (param1[_loc4_].parent == null) {
        return param1[_loc4_];
      }
      _loc4_++;
    }
    var _loc5_: any = $as(ParticleManager.Domain.getDefinition(param2), "Class");
    var _loc6_: any = new _loc5_();
    param1.push(_loc6_);
    return _loc6_;
  }

}
$class(ShapeManager, "par.ShapeManager");
$statics(ShapeManager, ["objects"], () => {
  ShapeManager.objects = new Dictionary();
});
